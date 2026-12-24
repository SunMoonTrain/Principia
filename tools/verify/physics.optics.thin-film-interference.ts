// 独立验算 physics.optics.thin-film-interference 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（半波损失按「两次反射里恰有一次才加 λ/2」、增透膜 t = λ/(4n)、劈尖条纹间距 λ/(2θ)、牛顿环 r² ∝ λR/n）；
// 二是不用半波损失的规则：垂直入射时每个界面的振幅反射系数用 (n₁ − n₂)/(n₁ + n₂)（符号自带相位），
// 膜里多次反射的光直接相加（膜的反射振幅 (r₁ + r₂e^{iδ})/(1 + r₁r₂e^{iδ})），p1 在厚度上做黄金分割求反射最小，
// p4 在半径上找第 m 个暗环；p3 数条纹：楔形空气层沿长度 L 一共有 L/间距 个间隔，每个间隔厚度变 λ/2。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.thin-film-interference.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, check, chosen } from './physics.optics._op.ts';

const rCoef = (n1: number, n2: number) => (n1 - n2) / (n1 + n2);

/** 折射率 n0 | 膜 nf（厚 t）| 基底 ns，垂直入射，真空波长 lambda：反射率（膜里多次反射全部相加）。 */
function filmR(n0: number, nf: number, ns: number, t: number, lambda: number): number {
  const r1 = rCoef(n0, nf);
  const r2 = rCoef(nf, ns);
  const d = (4 * Math.PI * nf * t) / lambda;
  const numRe = r1 + r2 * Math.cos(d);
  const numIm = r2 * Math.sin(d);
  const denRe = 1 + r1 * r2 * Math.cos(d);
  const denIm = r1 * r2 * Math.sin(d);
  return (numRe * numRe + numIm * numIm) / (denRe * denRe + denIm * denIm);
}

/** 竖直的肥皂膜，高度 z（0 底、1 顶）处的膜厚，单位 nm；factor 是流薄以后剩下的倍数。 */
const factorThickness = (z: number, factor: number) => factor * (1000 - 800 * z);

export const verification: Verification = {
  lesson: 'physics.optics.thin-film-interference',
  notes: {
    p1: '两次反射都有半波损失，2nt = λ/2，t = λ/(4n) = 110 nm，除以 40 层；和不用半波损失规则的算法核对：空气 | 膜 1.25 | 玻璃 1.52，振幅反射系数带符号，膜里多次反射相加，膜厚写成 40h，调 h 使反射率第一次到最小，并核对这时反射率不到 0.03%（光玻璃是 4.3%）。',
    p2: '空气 | 1.33 | 空气，膜里多次反射全部相加：A 厚 5 nm 时 400–700 nm 各波长反射率都不到最强时的 5%（对）；B 膜厚随高度线性减小，整体变薄后，同一厚度的位置变低（错）；C 对 532 nm 反射最强的 100 nm 加倍到 200 nm，反射率降到 0（错）；D 5 nm 的水膜在玻璃 1.5 上，反射率和光玻璃的 4.0% 几乎一样（错）；E 厚 λ/(4n) 时，在 0–λ/(2n) 里反射率正好最大（对）。',
    p3: '间距 0.250 mm，θ = λ/(2 × 间距)，D = Lθ；和数条纹核对：6.00 cm 里有 240 个间隔，每个间隔空气层厚度变 λ/2，丝径 = 240 × λ/2。',
    p4: '暗环 2nt = mλ，r ∝ 1/√n，1/√1.33；和直接相加核对：透镜和平板都是 1.52，中间空气或水，厚度 t = r²/(2R)（R = 1 m），两束反射光振幅带符号相加，在半径上找第 5 个暗环，两种情形的半径相除。',
  },
  compute() {
    // p1（nm）
    const formula1 = 550 / (4 * 1.25) / 40;
    // 膜厚 = 40h，反射率对 h 求最小（只扫到第二个极小以前）
    const hMin = argmax((h) => -filmR(1, 1.25, 1.52, 40 * h * 1e-9, 550e-9), 1, 5);
    const p1 = agree(hMin, formula1, 'p1 一层的高度', 1e-6);
    const thinner = Array.from({ length: 40 }, (_, k) => filmR(1, 1.25, 1.52, (k + 1) * hMin * 1e-9, 550e-9));
    check(thinner.every((R, k, a) => k === 0 || R < a[k - 1]), 'p1 更薄的膜反射都更多');
    check(thinner[39] < 3e-4 && Math.abs(rCoef(1, 1.52) ** 2 - 0.0426) < 1e-4, 'p1 几乎不反射');

    // p2
    const soap = (t: number, l: number) => filmR(1, 1.33, 1, t * 1e-9, l * 1e-9);
    const optA = [400, 500, 600, 700].every((l) => soap(5, l) < 0.05 * soap(l / (4 * 1.33), l));
    // 高度 z（0 底、1 顶），膜厚 = 流薄的倍数 × (1000 − 800z) nm；厚 400 nm 的带子在哪里
    const band = (factor: number) => (1000 - 400 / factor) / 800;
    check(Math.abs(factorThickness(band(0.8), 0.8) - 400) < 1e-9, 'B：带子处膜厚 400 nm');
    const optB = band(0.8) > band(1);
    const optC = soap(200, 532) > 0.9 * soap(100, 532);
    const onGlass = filmR(1, 1.33, 1.5, 5e-9, 550e-9);
    check(Math.abs(onGlass - 0.04) < 0.001, 'D：贴在玻璃上反射率约 4.0%');
    const optD = onGlass < 0.002;
    const tBest = argmax((t) => soap(t, 550), 1, 550 / (2 * 1.33) - 1);
    const optE = Math.abs(tBest - 550 / (4 * 1.33)) < 1e-3;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（μm）
    const lam = 589e-9;
    const sp = 2.5e-3 / 10;
    const formula3 = 0.06 * (lam / (2 * sp)) * 1e6;
    const counted = (0.06 / sp) * (lam / 2) * 1e6;
    const p3 = agree(counted, formula3, 'p3 丝径', 1e-12);

    // p4：在半径上找第 m 个暗环（反射率的极小）
    const R = 1;
    const darkRing = (nMid: number, m: number) => {
      // 第 m 个暗环附近：t ≈ mλ/(2n)；先粗扫找反射率极小所在的格子，再黄金分割
      const rOf = (r: number) => filmR(1.52, nMid, 1.52, (r * r) / (2 * R), lam);
      const guess = Math.sqrt((2 * R * m * lam) / (2 * nMid));
      return argmax((r) => -rOf(r), guess * 0.9, guess * 1.1);
    };
    const formula4 = 1 / Math.sqrt(1.33);
    const p4 = agree(darkRing(1.33, 5) / darkRing(1, 5), formula4, 'p4 半径之比', 1e-6);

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
