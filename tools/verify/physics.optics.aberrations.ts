// 独立验算 physics.optics.aberrations 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（1/f = (n − 1)K、f_C − f_F ≈ f/V、消色差条件 Φ₁/V₁ + Φ₂/V₂ = 0）；
// 二是：p1、p3 对真实的球面用向量形式的折射定律精确追光线，量交轴点；
// p4 取具体的两种玻璃（各给 n_C、n_d、n_F），在火石玻璃的阿贝数上二分，使双透镜对 C、F 两线的焦距相等。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.aberrations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, axisCrossing, bisect, check, chosen, paraxialLimit, refractAt } from './physics.optics._op.ts';

/** 焦平面（镜后 f 处）上，沿和光轴夹 th 的方向射到抛物面镜 y² = 4fx 上、落点高 h 的光线，反射后到达的高度。 */
function parabolaSpot(f: number, h: number, th: number): number {
  const d: [number, number] = [-Math.cos(th), -Math.sin(th)];
  const k = Math.hypot(2 * f, h);
  const nrm: [number, number] = [(2 * f) / k, -h / k];
  const c = d[0] * nrm[0] + d[1] * nrm[1];
  const r = [d[0] - 2 * c * nrm[0], d[1] - 2 * c * nrm[1]];
  return h + ((f - (h * h) / (4 * f)) * r[1]) / r[0];
}

/** 双凸薄透镜（R₁ = 10、R₂ = −10，厚度为零），高度 h 的平行光折射后和光轴的交点。 */
const lensCross = (n: number, h: number): number => axisCrossing(refractAt(refractAt({ p: [-1, h], d: [1, 0] }, 0, 10, 1, n)!, 0, -10, n, 1)!);

export const verification: Verification = {
  lesson: 'physics.optics.aberrations',
  notes: {
    p1: 'f_蓝 − f_黄 = 300 × 0.517/0.527 − 300；和精确追光线核对：同一块双凸薄透镜（两面半径 ±310.2 mm，厚度为零），折射率换成 1.517、1.527，平行光逐面折射，外推到近轴，两个交轴点相减。用一阶近似 −f·Δn/(n − 1) 得 −5.80，也在容差以内。',
    p2: '逐条用例子：A n_C = 1.514、n_F = 1.522 的双凸透镜，屏在两个焦点以前，红光的光斑大，在两个焦点以后，蓝光的光斑大，另外给每种光加上同样大小的太阳像，大小次序不变（对）；B 抛物面镜 f = 1 m，正对着来的光，高 ±0.1、0.05 m 的光线到焦平面都在 0；斜 0.5° 来的光，同样几条光线的落点差约 0.06 mm（错）；C 蓝、绿、红三种光都能让黑白胶卷感光，焦点各不相同，屏放在绿光焦点处，蓝光、红光的光斑不为零（错）；D 红、绿焦点分别在视网膜处和前面，加负光焦度后两个焦点都后移，视网膜落到两者正中（对）；E 光圈减半，近轴焦距之差不变（错）。',
    p3: '4h²/f = f/V，直径 2h = 28/√60 = 3.615 m；另一种办法：颜色的错开用焦距对折射率的数值微分，在直径上二分到两种错开相等。再和精确追光线核对：n = 1.55 的平凸透镜（平面朝左、厚度为零），高 0.05 m 的平行光交轴点比近轴焦点近 3.97h²/f（题面取 4）；阿贝数 60 时，折射率在 d 线两边按 30%、70% 分开，直接算两个近轴焦点之差；在直径上二分，得 3.604 m，也在容差以内。解答里的 1300 倍、0.36 mm、牛顿的 5449 和 1200 一并核对。',
    p4: 'V₂ = 59.0 × (1 − 21/50)；和具体玻璃核对：冕牌 n_d = 1.52、火石 n_d = 1.62，由 f₁ = 21、总焦距 50 定出两块的形状因子，在火石的 n_F − n_C 上二分，使双透镜对 C、F 两线的光焦度相等，再换成阿贝数；火石的 n_d 换成 1.58 结果不变。',
  },
  compute() {
    // p1
    const p1Formula = (300 * 0.517) / 0.527 - 300;
    const R1 = 2 * 0.517 * 300;
    const focusOf = (n: number) =>
      paraxialLimit((e) => {
        const r = refractAt({ p: [-1, R1 * e], d: [1, 0] }, 0, R1, 1, n)!;
        return axisCrossing(refractAt(r, 0, -R1, n, 1)!);
      }, 1e-3);
    agree(focusOf(1.517), 300, 'p1 黄光焦距', 1e-7);
    const p1 = agree(focusOf(1.527) - focusOf(1.517), p1Formula, 'p1 银版要挪的距离', 1e-5);

    // p2
    const near = (n: number) => paraxialLimit((h) => lensCross(n, h), 1e-2);
    const [fR, fG, fB] = [near(1.514), near(1.518), near(1.522)];
    const blur = (f: number, screen: number, D = 1) => (D * Math.abs(screen - f)) / f;
    const sun = 0.009 * fG;
    const [before, after] = [fB - 0.3, fR + 0.3];
    const optA = blur(fR, before) + sun > blur(fB, before) + sun && blur(fB, after) + sun > blur(fR, after) + sun;
    const heights = [0.1, 0.05, -0.05, -0.1];
    const spread = (th: number) => {
      const y = heights.map((h) => parabolaSpot(1, h, th));
      return Math.max(...y) - Math.min(...y);
    };
    check(spread(0) < 1e-12, 'B：正对着来的光聚到一点');
    const optB = spread((0.5 * Math.PI) / 180) < 1e-9;
    const optC = blur(fR, fG) < 1e-9 && blur(fB, fG) < 1e-9;
    // D：眼睛的光焦度 60 D（红）、60.5 D（绿），视网膜正好在红光焦点处；加 −0.25 D，红光焦点移到视网膜后、绿光仍在前，两边一样远
    const retina = 1 / 60;
    const [r2, g2] = [1 / (60 - 0.25), 1 / (60.5 - 0.25)];
    check(1 / 60.5 < retina, 'D：绿光聚在视网膜前');
    const optD = r2 > retina && g2 < retina && Math.abs(60 - 0.25 - 60 + (60.5 - 0.25 - 60)) < 1e-12;
    const gap = (D: number) => paraxialLimit((h) => lensCross(1.514, h * D) - lensCross(1.522, h * D), 1e-2);
    const optE = gap(0.5) < gap(1) - 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const [f, V, h] = [28, 60, 0.05];
    const p3Formula = f / Math.sqrt(V);
    const cross = (n: number, hh: number) => axisCrossing(refractAt(refractAt({ p: [-1, hh], d: [1, 0] }, 0, Infinity, 1, n)!, 0, -(0.55 * f), n, 1)!);
    const focus3 = paraxialLimit((hh) => cross(1.55, hh), 0.02);
    const sph = (hh: number) => focus3 - cross(1.55, hh);
    check(Math.abs((sph(h) * f) / (h * h) - 3.97) < 0.02, 'p3 系数 3.97');
    const dn = 0.55 / V;
    const chro = paraxialLimit((hh) => cross(1.55 - 0.3 * dn, hh) - cross(1.55 + 0.7 * dn, hh), 0.02);
    const DTrace = bisect((D) => sph(D / 2) - chro, 0.1, 8);
    check(Math.abs(DTrace / p3Formula - 1) < 0.01, 'p3 照实追的直径');
    // 按题面的近似式另算一遍：颜色的错开用对折射率的数值微分，在直径上二分
    const fn = (n: number) => (0.55 * f) / (n - 1);
    const chroDiff = (Math.abs(fn(1.55 + 1e-6) - fn(1.55 - 1e-6)) / 2e-6) * dn;
    const p3 = agree(bisect((D) => (D * D) / f - chroDiff, 0.1, 8), p3Formula, 'p3 直径', 1e-7);
    // 解答里的数
    check(Math.abs(chroDiff / ((4 * h * h) / f) - 1307) < 1, 'p3 直径 10 cm 时约 1300 倍');
    check(Math.abs(((4 * h * h) / f) * 1000 - 0.36) < 0.005, 'p3 直径 10 cm 时球差 0.36 mm');
    const newton = 961 / 72000000; // 牛顿算的球差光斑，单位英寸；孔径 4 英寸
    check(Math.round(4 / 55 / newton) === 5449 && Math.abs(4 / 250 / newton - 1200) < 2, 'p3 牛顿的两个倍数');

    // p4
    const p4Formula = 59 * (1 - 21 / 50);
    const flintV = (nd2: number) => {
      const K1 = 1 / 21 / 0.52;
      const K2 = (1 / 50 - 1 / 21) / (nd2 - 1);
      const d1 = 0.52 / 59;
      const power = (d2: number, t: number) => (0.52 + t * d1) * K1 + (nd2 - 1 + t * d2) * K2;
      const d2 = bisect((x) => power(x, 0.7) - power(x, -0.3), 1e-4, 0.1);
      return (nd2 - 1) / d2;
    };
    agree(flintV(1.58), p4Formula, 'p4 换一种火石', 1e-7);
    const p4 = agree(flintV(1.62), p4Formula, 'p4 火石的阿贝数', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
