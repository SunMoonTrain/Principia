// 独立验算 math.ode.matrix-exponential 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.matrix-exponential.ts
// 矩阵指数都按定义的级数直接求和，不用若尔当形的公式；p3 对方程组数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, expmSeries, maxOnGrid, rk4VecAccurate } from './math.ode._numeric.ts';

const scale = (A: number[][], t: number): number[][] => A.map((r) => r.map((x) => t * x));

export const verification: Verification = {
  lesson: 'math.ode.matrix-exponential',
  notes: {
    p1: '级数 Σ D^k / k! 直接求和，乘以 (0, 0, 1)；再把 x² 当函数，求 f(0)、f(1)、f(−1) 往左挪一格以后的值，插值出三个系数核对。',
    p2: '级数 Σ N^k / k! 直接求和。',
    p3: '四阶龙格-库塔法积 x₁′ = 2x₁ + x₂、x₂′ = −x₁，从 (0; 1, 0) 积到 1/2；再用级数算 e^{A/2}(1, 0) 核对。',
    p4: '对 n = 2 到 6 逐个试：用级数算 e^{tA} 的第一列，二分找使第 10 小时流量最大的 k，算第 20 小时和第 10 小时之比，挑出四舍五入是 0.54 的。每个 n 都用龙格-库塔法积方程组核对比值，并核对比值随 n 减小。',
  },
  compute() {
    // p1
    const p1 = expmSeries([
      [0, 1, 0],
      [0, 0, 2],
      [0, 0, 0],
    ]).map((row) => row[2]);
    {
      const f = (x: number): number => (x + 1) ** 2;
      const byShift = [f(0), (f(1) - f(-1)) / 2, (f(1) + f(-1)) / 2 - f(0)];
      if (byShift.some((v, i) => Math.abs(v - p1[i]) > 1e-12)) throw new Error('p1：和平移对不上');
    }

    // p2
    const p2 = expmSeries([
      [2, -4],
      [1, -2],
    ]).flat();

    // p3
    const A3 = [
      [2, 1],
      [-1, 0],
    ];
    const p3 = rk4VecAccurate((_, [a, b]) => [2 * a + b, -a], 0, [1, 0], 0.5)[0];
    if (Math.abs(expmSeries(scale(A3, 0.5))[0][0] - p3) > 1e-9) throw new Error('p3：积分和级数对不上');

    // p4
    // n 座、比例系数 k 时，t 时刻各座的存水
    const chain = (n: number, k: number, t: number): number[] =>
      expmSeries(Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => t * (i === j ? -k : i === j + 1 ? k : 0)))).map(
        (row) => row[0],
      );
    const fits: number[][] = [];
    let previous = Infinity;
    for (let n = 2; n <= 6; n++) {
      // 第 10 小时最大：那时 x_n 的变化率 k(x_{n−1} − x_n) 为零
      const k = bisect(
        (c) => {
          const x = chain(n, c, 10);
          return x[n - 2] - x[n - 1];
        },
        0.01,
        1.5,
        100,
      );
      const last = (t: number): number => chain(n, k, t)[n - 1];
      if (Math.abs(maxOnGrid(last, 0, 30, 300) - last(10)) > 1e-9) throw new Error('p4：第 10 小时不是最大');
      const ratio = last(20) / last(10);
      if (ratio >= previous) throw new Error('p4：比值没有随 n 减小');
      previous = ratio;
      const run = (t: number): number =>
        rk4VecAccurate((_, x) => x.map((v, i) => k * ((i > 0 ? x[i - 1] : 0) - v)), 0, Array.from({ length: n }, (_, i) => (i === 0 ? 1 : 0)), t)[n - 1];
      if (Math.abs(run(20) / run(10) - ratio) > 1e-8) throw new Error('p4：积分和级数对不上');
      if (Math.abs(ratio - 0.54) < 0.005) fits.push([n, k]);
    }
    if (fits.length !== 1) throw new Error('p4：座数不唯一');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: fits[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
