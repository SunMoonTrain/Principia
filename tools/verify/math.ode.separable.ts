// 独立验算 math.ode.separable 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.separable.ts
// 不用分离变量的公式，直接对方程做数值积分；p1、p2、p4 再用另一种办法核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, d1, rk4Accurate, simpson } from './math.ode._numeric.ts';

/** 两种办法算出的数要一致。 */
const agree = (name: string, a: number, b: number, eps = 1e-6): void => {
  if (!(Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)))) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
};

export const verification: Verification = {
  lesson: 'math.ode.separable',
  notes: {
    p1:
      '把 (x²g)′ = 2xg′ 写成 g′ = 2xg/(2x − x²)，四阶龙格-库塔法从 x = 10⁻³ 积到 1，再按线性比例折回 g(0) = 1；' +
      '另由级数 g = Σ cₙxⁿ 比较系数，2n·cₙ = (n + 1)cₙ₋₁，求和到 x = 1。最后用差分把 (x²g)′ 和 2x·g′ 在几个点上比一比。',
    p2: '对每个新碳比例，把老碳用龙格-库塔法衰变 1958 年再混合，二分找使混合后是 0.92 的比例；k 也由数值积分二分得到。另直接按比例混合求解。',
    p3: '四阶龙格-库塔法从 x = 0 积到 1。',
    p4:
      '从一台（y = 1/360000）起用龙格-库塔法积 y′ = ry(1 − y)，二分找 y = 0.01 和 0.99 的时刻，两者相除，r 取 1.8 和 1 各算一次；' +
      '另令 u = ln y，用辛普森公式积 du/(1 − eᵘ) 得两段时间。',
  },
  compute() {
    // p1：方程在 x = 0 处要约去 x 才有定义，从 x = 10⁻³ 起积；往左积回 10⁻⁹ 得到 g(0)
    const F1 = (x: number, g: number): number => (2 * x * g) / (2 * x - x * x);
    const p1 = rk4Accurate(F1, 1e-3, 1, 1) / rk4Accurate(F1, 1e-3, 1, 1e-9);
    // 级数：(x²g)′ 的 xⁿ⁺¹ 系数是 (n + 2)cₙ，2xg′ 的 xⁿ⁺¹ 系数是 2(n + 1)cₙ₊₁
    const c = [1];
    for (let n = 0; n < 400; n++) c.push(((n + 2) * c[n]) / (2 * (n + 1)));
    const g1 = (x: number): number => c.reduceRight((s, a) => s * x + a, 0);
    agree('p1', p1, g1(1));
    for (const x of [-0.5, 0.3, 0.8]) agree('p1 验证', d1((t) => t * t * g1(t), x, 1e-3), 2 * x * d1(g1, x, 1e-3), 1e-7);

    // p2
    const k = bisect((q) => rk4Accurate((_, m) => -q * m, 0, 1, 5730, 2000) - 0.5, 1e-5, 1e-3);
    const old = rk4Accurate((_, m) => -k * m, 0, 1, 1958, 2000);
    const p2 = 100 * bisect((x) => x + (1 - x) * old - 0.92, 0, 1);
    const direct = 2 ** (-1958 / 5730);
    agree('p2', p2, (100 * (0.92 - direct)) / (1 - direct));

    const p3 = rk4Accurate((x, y) => x * (1 + y * y), 0, 0, 1);
    // p4
    const y4 = 1 / 360_000;
    const share = (r: number): number => {
      const reach = (goal: number): number =>
        bisect((t) => rk4Accurate((_, y) => r * y * (1 - y), 0, y4, t, 4000) - goal, 0.1, 40 / r, 60);
      return (100 * reach(0.01)) / reach(0.99);
    };
    const p4 = share(1.8);
    agree('p4 换一个 r', p4, share(1));
    const span = (goal: number): number => simpson((u) => 1 / (1 - Math.exp(u)), Math.log(y4), Math.log(goal), 200_000);
    agree('p4', p4, (100 * span(0.01)) / span(0.99));
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
