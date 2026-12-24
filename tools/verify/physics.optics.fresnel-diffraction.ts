// 独立验算 physics.optics.fresnel-diffraction 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（r_m ≈ √(mλL)、露出的半波带数 N = a²/(λL)、奇亮偶暗、I = 4I₀sin²(Nπ/2)）；
// 二是不用这些式子：按惠更斯-菲涅耳原理把孔里的次波直接积分。p1 用 r²/(L + √(L² + r²)) = λ/2 二分（避免大数相减）；
// p3 点光源照圆孔，按整条路的精确长度积分次波，从远处往近处找光强的第一个极小；
// p4 按题意不计倾斜：∫₀^a e^{−iπr²/(λL)} r dr，不加遮挡时的振幅用收敛因子 e^{−εr²} 算到 ε → 0（理查森外推）。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.fresnel-diffraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen } from './physics.optics._op.ts';
import { integrate } from './physics.electromagnetism._es.ts';

/** 复数积分 ∫ f(x) e^{iφ(x)} dx（实部、虚部分开，用高斯-勒让德）。 */
function cint(f: (x: number) => number, ph: (x: number) => number, a: number, b: number, panels = 400): [number, number] {
  return [integrate((x) => f(x) * Math.cos(ph(x)), a, b, panels, 16), integrate((x) => f(x) * Math.sin(ph(x)), a, b, panels, 16)];
}
const abs2 = (z: [number, number]) => z[0] * z[0] + z[1] * z[1];

/** 点光源在孔前 R0、观察点在孔后 L：按整条路的精确长度（减去沿轴的 R0 + L）积分孔里的次波，不用半波带数的式子。 */
function pointSourceAperture(a: number, R0: number, L: number, lambda: number): [number, number] {
  const k = (2 * Math.PI) / lambda;
  const extra = (r: number, d: number) => (r * r) / (d + Math.sqrt(d * d + r * r));
  return cint(
    (r) => (r * (1 + L / Math.hypot(L, r))) / 2 / (Math.hypot(R0, r) * Math.hypot(L, r)),
    (r) => -k * (extra(r, R0) + extra(r, L)),
    0,
    a,
    200,
  );
}
/** 不计倾斜时，半径 a 的孔里次波在轴上 L 处的振幅（傍轴相位）。 */
function paraxialAperture(a: number, L: number, lambda: number): [number, number] {
  return cint((r) => r, (r) => (-Math.PI * r * r) / (lambda * L), 0, a, 400);
}
/** 不加遮挡、不计倾斜的振幅：加收敛因子 e^{−εr²}，对两个 ε 做理查森外推到 ε → 0。 */
function paraxialOpen(L: number, lambda: number): number {
  const amp = (eps: number) => {
    const rMax = Math.sqrt(40 / eps);
    return abs2(cint((r) => r * Math.exp(-eps * r * r), (r) => (-Math.PI * r * r) / (lambda * L), 0, rMax, 4000));
  };
  const e0 = Math.PI / (lambda * L) / 50; // 衰减比相位慢 50 倍
  return (4 * amp(e0 / 2) - amp(e0)) / 3;
}

export const verification: Verification = {
  lesson: 'physics.optics.fresnel-diffraction',
  notes: {
    p1: '时间 = 2(√(λL) + a)/v = 0.21995 s；和精确距离核对：二分 √(L² + r²) − L = λ/2 得第一个半波带的半径，再让石头以 1 毫秒一步横穿，用两圆重叠与否二分出碰到和离开的时刻。另核：把石头的次波从不加遮挡的光里扣掉，正中间的光强是 1.00 倍，400 到 700 nm 平均后最暗约 0.66 倍，在偏开约 1.2 km 处；起伏到 3.5 km 外才小于 5%，按 23 km/s 合 0.3 秒。',
    p2: '逐条用不计倾斜的次波积分（波带片 40 圈，r₁ = 0.5 mm，λ = 500 nm）：A 涂黑的圈换成晚半个周期的膜，透过的光 2 倍，主焦点的光强 4 倍（错）；B 膜让光晚整整一个周期，主焦点的光强不到涂黑时的百万分之一（错）；C 露出 2 个半波带时约 0，里面一个反相后约 16 倍（对）；D 膜贴在另一半圈上，在 0.2 到 2 m 上积分找最亮点，位置和光强都和原来一样（对）。',
    p3: 'N = (a²/λ)(1/R₀ + 1/L) = 2 解出 L = 0.98684 m；和次波积分核对：点光源、精确路程、带倾斜因子，从 60 m 往近处扫，光强第一个极小在同一处，几乎全暗。菲涅耳记下的是 987 mm。另核：那里 440 nm 的光约 3.9 倍，638 nm 约 0。',
    p4: 'I/I₀ = 4sin²(Nπ/2)，N = a²/(λL)；和次波积分核对：∫₀^a e^{−iπr²/(λL)} r dr 的模平方除以不加遮挡时的（收敛因子外推）。',
  },
  compute() {
    // p1（s）
    const lam1 = 600e-9;
    const L1 = 6.73e12;
    const a1 = 520;
    const v1 = 23e3;
    const formula1 = (2 * (Math.sqrt(lam1 * L1) + a1)) / v1;
    const r1st = bisect((r) => (r * r) / (L1 + Math.sqrt(L1 * L1 + r * r)) - lam1 / 2, 1, 1e5);
    // t = 0 时石头在正中间；两圆有没有公共部分，看圆心距和半径之和
    const overlap = (t: number) => Math.abs(v1 * t) < r1st + a1;
    let touch = -1;
    while (!overlap(touch)) touch += 1e-3;
    let leave = touch;
    while (overlap(leave)) leave += 1e-3;
    const edge = (inside: number, outside: number) => {
      let [p, q] = [inside, outside];
      for (let i = 0; i < 60; i++) {
        const m = (p + q) / 2;
        if (overlap(m)) p = m;
        else q = m;
      }
      return p;
    };
    const p1 = agree(edge(leave - 1e-3, leave) - edge(touch, touch - 1e-3), formula1, 'p1 石头经过第一个半波带的时间', 1e-6);
    // 石头偏开 x 时的光强：不加遮挡的 1，扣掉石头挡住的次波 ∬e^{iπd²/(λL)}/(iλL)
    const dimmed = (x: number, lam: number) => {
      const [nr, nt] = [60, 60];
      let re = 0;
      let im = 0;
      for (let i = 0; i < nr; i++) {
        const r = ((i + 0.5) * a1) / nr;
        for (let j = 0; j < nt; j++) {
          const d2 = r * r + x * x - 2 * r * x * Math.cos((2 * Math.PI * (j + 0.5)) / nt);
          const w = (r * (a1 / nr) * ((2 * Math.PI) / nt)) / (lam * L1);
          re += w * Math.cos((Math.PI * d2) / (lam * L1));
          im += w * Math.sin((Math.PI * d2) / (lam * L1));
        }
      }
      return (1 - im) ** 2 + re ** 2;
    };
    const white = (x: number) => {
      let s = 0;
      for (let l = 400; l <= 700; l += 20) s += dimmed(x, l * 1e-9) / 16;
      return s;
    };
    const xs = Array.from({ length: 61 }, (_, i) => i * 100);
    const curve = xs.map(white);
    const low = Math.min(...curve);
    const lowAt = xs[curve.indexOf(low)];
    check(Math.abs(curve[0] - 1) < 0.01, 'p1 正中间和没有石头时一样亮');
    check(low > 0.62 && low < 0.7 && lowAt >= 1000 && lowAt <= 1500, 'p1 最暗处少约三分之一，偏开一公里多');
    const last = Math.max(...xs.filter((_, i) => Math.abs(curve[i] - 1) > 0.05));
    check((2 * last) / v1 > 0.25 && (2 * last) / v1 < 0.35, 'p1 起伏的总长约 0.3 秒');

    // p2
    const ratio = (a: number, L: number, lam: number) => abs2(paraxialAperture(a, L, lam)) / paraxialOpen(L, lam);
    // 半径从 b 到 c 的圆环里次波的振幅
    const ring = (b: number, c: number, L: number, lam: number) => cint((r) => r, (r) => (-Math.PI * r * r) / (lam * L), b, c, 200);
    const lam2 = 500e-9;
    const zr = (m: number) => Math.sqrt(m * lam2 * 1); // L = 1 m 处第 m 个半波带的外半径
    // 波带片 r_m = √m·r₁，r₁ = 0.5 mm，f = r₁²/λ = 0.5 m，一共 40 圈；odd、even 是奇、偶数圈透过去的复振幅
    type C = [number, number];
    const r1 = 0.5e-3;
    const film = (cycles: number): C => [Math.cos(2 * Math.PI * cycles), Math.sin(2 * Math.PI * cycles)];
    const clear: C = [1, 0];
    const black: C = [0, 0];
    const plate = (odd: C, even: C) => (L: number) => {
      let re = 0;
      let im = 0;
      for (let m = 1; m <= 40; m++) {
        const w = m % 2 === 1 ? odd : even;
        const z = cint((r) => r, (r) => (-Math.PI * r * r) / (lam2 * L), Math.sqrt(m - 1) * r1, Math.sqrt(m) * r1, 8);
        re += w[0] * z[0] - w[1] * z[1];
        im += w[0] * z[1] + w[1] * z[0];
      }
      return re * re + im * im;
    };
    const f2 = (r1 * r1) / lam2;
    const old = plate(clear, black)(f2);
    // A：透过的光按面积算是 2 倍，光强呢？
    const gain = plate(clear, film(0.5))(f2) / old;
    check(Math.abs(gain - 4) < 1e-6, 'A：4 倍');
    const optA = gain <= 2 + 1e-6;
    // 径直穿过去（不会聚）的光占透过的光几分之几：|各圈透过率的平均|² ÷ |透过率|² 的平均（奇、偶圈面积各半）
    const straight = (odd: C, even: C) => abs2([(odd[0] + even[0]) / 2, (odd[1] + even[1]) / 2]) / ((abs2(odd) + abs2(even)) / 2);
    check(Math.abs(straight(clear, black) - 0.5) < 1e-12 && straight(clear, film(0.5)) < 1e-12, 'A：涂黑时一半径直穿过，贴膜后没有');
    // B：晚整整一个周期
    const thick = plate(clear, film(1))(f2) / old;
    check(thick < 1e-6, 'B：不会聚');
    const optB = thick > 0.01;
    // C：两个半波带，里面一个贴膜
    check(ratio(zr(2), 1, lam2) < 1e-3, 'C：露出 2 个时几乎全暗');
    const inner = ring(0, zr(1), 1, lam2);
    const outer = ring(zr(1), zr(2), 1, lam2);
    const flipped = abs2([outer[0] - inner[0], outer[1] - inner[1]]) / paraxialOpen(1, lam2);
    const optC = Math.abs(flipped - 16) < 0.05;
    // D：膜贴在另一半圈上
    const best = (g: (L: number) => number) => {
      let bestL = 0.2;
      for (let L = 0.2; L <= 2; L += 0.005) if (g(L) > g(bestL)) bestL = L;
      return argmax(g, bestL - 0.005, bestL + 0.005);
    };
    const right = plate(clear, film(0.5));
    const wrong = plate(film(0.5), clear);
    const [fR, fW] = [best(right), best(wrong)];
    // 圈数有限，振幅前的因子 ∝ L 让最亮点比 f 远万分之几
    check(Math.abs(fR - f2) < 2e-3, 'D：做对的片子在 0.5 m 附近');
    const optD = Math.abs(fR - fW) < 1e-4 && Math.abs(wrong(fW) / right(fR) - 1) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD]);

    // p3（m）
    const lam3 = 638e-9;
    const a3 = 1.005e-3;
    const R0 = 4;
    const formula3 = 1 / ((2 * lam3) / (a3 * a3) - 1 / R0);
    const I3 = (L: number, lam = lam3) => abs2(pointSourceAperture(a3, R0, L, lam)) * (R0 + L) ** 2;
    // 从远处往近处走（步子按 1%），找第一个极小
    let far = 60;
    while (!(I3(far / 1.01) < I3(far) && I3(far / 1.01) < I3(far / 1.01 ** 2))) far /= 1.01;
    const Lmin = argmax((L) => -I3(L), far / 1.01 ** 2, far);
    check(I3(Lmin) < 1e-3 * I3(2.62), 'p3 那里几乎全暗');
    check(I3(Lmin, 440e-9) / 440 ** 2 > 0.9 * (I3(2.62) / 638 ** 2), 'p3 换成 440 nm 很亮');
    const p3 = agree(Lmin, formula3, 'p3 第一次全黑的地方', 1e-4);

    // p4
    const lam4 = 520e-9;
    const a4 = 0.8e-3;
    const L4 = 1;
    const N4 = (a4 * a4) / (lam4 * L4);
    const formula4 = 4 * Math.sin((N4 * Math.PI) / 2) ** 2;
    const p4 = agree(ratio(a4, L4, lam4), formula4, 'p4 光强是不加遮挡时的倍数', 1e-6);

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
