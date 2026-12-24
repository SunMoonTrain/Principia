// 独立验算 math.analysis.differentiability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.differentiability.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, richardson } from './math.analysis._numeric.ts';

/** 差商 (f(a + h) − f(a))/h 在 h → 0 时的极限：Richardson 外推（只适用于光滑的函数）。side = −1 时只看左侧。 */
function derivative(f: (x: number) => number, a: number, side: 1 | -1 = 1): number {
  return richardson((n) => (f(a + side / n) - f(a)) * (n * side), 1000);
}

/**
 * 在 a 处可导：差商 (f(a + h) − f(a))/h 在 0 < |h| < δ 的格点上的振幅（最大减最小），
 * δ 取 10⁻²、10⁻⁴、10⁻⁶ 时一路缩小、最后小于 10⁻²（差商的极限存在的柯西准则）。
 */
function differentiableAt(f: (x: number) => number, a: number): boolean {
  const amps = [1e-2, 1e-4, 1e-6].map((delta) => {
    let lo = Infinity;
    let hi = -Infinity;
    for (const h of grid(-delta, delta, 200_001)) {
      if (h === 0) continue;
      const q = (f(a + h) - f(a)) / h;
      lo = Math.min(lo, q);
      hi = Math.max(hi, q);
    }
    return hi - lo;
  });
  return amps.every((v, i) => i === 0 || v <= amps[i - 1] + 1e-12) && amps[amps.length - 1] < 1e-2;
}

/** 两种办法的结果要一致。 */
function same(label: string, a: number, b: number, tol = 1e-9): number {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${label}：两种办法不一致：${a}，${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.analysis.differentiability',
  notes: {
    p1: '差商在 h → 0 时的极限用 Richardson 外推求出 A；再直接算 r(0.1)/0.1 = (f(1.1) − f(1) − 0.1A)/0.1。',
    p2: '办法一：h = 1/1024，把 T(h) 的前 60 项直接加起来（都是二进制有限小数，浮点没有误差），除以 h。办法二：由 T(x/2) = x/2 + T(x)/2（0 ≤ x ≤ 1），从 T(1) = 0 起减半 10 次。',
    p3: '数值求出左侧那一段在 1 处的值和左导数；连续要求右边那一段在 1 处的极限等于 f(1)，可导要求斜率 a 等于左导数，由此定出 a、b，再用 p2 的办法核对拼起来的函数在 1 处确实可导。',
    p4: '办法一：曲线升高 √(4·1.21) − 2，切线斜率用 Richardson 外推，代进 S = 2h/k。办法二：由 4Δy + Δy² = 4h 解出 Δy；切线斜率取「过 (1, 2) 的直线和抛物线只有一个交点」的那个，再求它和 x 轴的交点到 x = 1 的距离。',
  },
  compute() {
    // p1：f(x) = x³ − x，a = 1
    const f1 = (x: number): number => x ** 3 - x;
    const A = derivative(f1, 1);
    const ratio = (f1(1.1) - f1(1) - 0.1 * A) / 0.1;

    // p2：T(x) = Σ s(2ⁿx)/2ⁿ，h = 1/1024 处的差商
    const s = (x: number): number => Math.abs(x - Math.round(x));
    const h2 = 1 / 1024;
    let direct = 0;
    for (let n = 0; n < 60; n++) direct += s(2 ** n * h2) / 2 ** n;
    let x2 = 1;
    let T2 = 0;
    for (let k = 0; k < 10; k++) {
      T2 = x2 / 2 + T2 / 2;
      x2 /= 2;
    }
    const p2 = same('p2', direct / h2, T2 / x2);

    // p3：x ≤ 1 时 x²，x > 1 时 ax + b
    const left = (x: number): number => x * x;
    const slope = derivative(left, 1, -1);
    const a3 = slope;
    const b3 = left(1) - a3;
    const glued = (x: number): number => (x <= 1 ? left(x) : a3 * x + b3);
    if (!differentiableAt(glued, 1)) throw new Error('p3：定出的 a、b 拼起来在 1 处不可导');

    // p4：y² = 4x，P(1, 2)，h = 0.21，S = 2h/k
    const h4 = 0.21;
    const curve = (x: number): number => Math.sqrt(4 * x);
    const rise = curve(1 + h4) - curve(1);
    const tangentRise = derivative(curve, 1) * h4;
    // 办法二：Δy 是 u² + 4u − 4h = 0 的正根
    const rise2 = -2 + Math.sqrt(4 + 4 * h4);
    // 过 (1, 2)、斜率 m 的直线代进 y² = 4x 得 y² − 4y/m + 8/m − 4 = 0，判别式的一半的一半是 (2/m − 2)²，在 m ∈ [0.1, 10] 上三分求它的最小值点
    const disc = (m: number): number => (4 / m) ** 2 - 4 * (8 / m - 4);
    let lo4 = 0.1;
    let hi4 = 10;
    for (let k = 0; k < 200; k++) {
      const m1 = lo4 + (hi4 - lo4) / 3;
      const m2 = hi4 - (hi4 - lo4) / 3;
      if (disc(m1) < disc(m2)) hi4 = m2;
      else lo4 = m1;
    }
    const subtangent = 2 / ((lo4 + hi4) / 2);
    const p4 = [same('p4 第一问', (2 * h4) / rise, (2 * h4) / rise2), same('p4 第二问', (2 * h4) / tangentRise, subtangent, 1e-6)];

    return {
      p1: { type: 'tuple', value: [A, ratio] },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: [a3, b3] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
