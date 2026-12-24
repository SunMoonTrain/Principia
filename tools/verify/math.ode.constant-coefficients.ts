// 独立验算 math.ode.constant-coefficients 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.constant-coefficients.ts
// 不用特征根写通解：p1 直接把选项里的函数求导三次，其余直接对方程做数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, rk4VecAccurate } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.constant-coefficients',
  notes: {
    p1:
      '把每个选项的函数求导六次（柯西积分公式，圆周上等距取点），在几个点上看第几次头一回变回自己，挑出正好三次的；' +
      '另对 y‴ = y 从选项函数的初值数值积分，看走出来的是不是它自己。E 由有没有别的选项成立判断。',
    p2: '四阶龙格-库塔法积 y″ = −4y，从 (0; 1, 2) 积到 π/2。',
    p3: '四阶龙格-库塔法积 y″ = −6y′ − 9y，从 (0; 0, 1) 积到 1。',
    p4: '积 y″ = −2y′ − 5y（(0; 0, 2)），y′ 由正变负的第一个点就是第一个极大值点：先在格点上找变号，再对 x 二分，每次重新积分到 x 读 y′。',
  },
  compute() {
    // p1
    // 函数写成 Re Σ c·e^{(a + bi)z}，能在复平面上取值，n 阶导数用柯西积分公式（圆周上等距取点）算
    type Term = [number, number, number];
    const s3 = Math.sqrt(3) / 2;
    const functions: Term[][] = [
      [[0.5, -0.5, s3], [0.5, -0.5, -s3]], // A
      [[1, -1, 0], [0.5, 0, 1], [0.5, 0, -1]], // B
      [[1, -1 / 3, 0]], // C
      [[0.5, 0.5, s3], [0.5, 0.5, -s3]], // D
    ];
    const at = (f: Term[], x: number, y: number): [number, number] =>
      f.reduce<[number, number]>(
        ([re, im], [c, a, b]) => {
          const m = c * Math.exp(a * x - b * y);
          return [re + m * Math.cos(a * y + b * x), im + m * Math.sin(a * y + b * x)];
        },
        [0, 0],
      );
    const deriv = (f: Term[], n: number, x: number): number => {
      const M = 64;
      let s = 0;
      for (let j = 0; j < M; j++) {
        const t = (2 * Math.PI * j) / M;
        const [re, im] = at(f, x + Math.cos(t), Math.sin(t));
        s += re * Math.cos(n * t) + im * Math.sin(n * t);
      }
      let fact = 1;
      for (let j = 2; j <= n; j++) fact *= j;
      return (s / M) * fact;
    };
    const firstReturn = (f: Term[]): number | null => {
      for (let n = 1; n <= 6; n++) if ([-1, 0.3, 2].every((x) => Math.abs(deriv(f, n, x) - at(f, x, 0)[0]) < 1e-9)) return n;
      return null;
    };
    const p1 = functions.flatMap((f, i) => (firstReturn(f) === 3 ? [i + 1] : []));
    // 另一种办法：y‴ = y 从同样的初值积到 2，只有求导三次变回自己的函数对得上
    const solves = functions.flatMap((f, i) => {
      const y2 = rk4VecAccurate((_, [y, v, w]) => [v, w, y], 0, [0, 1, 2].map((n) => deriv(f, n, 0)), 2, 4000)[0];
      return Math.abs(y2 - at(f, 2, 0)[0]) < 1e-9 ? [i + 1] : [];
    });
    if (p1.join() !== solves.join()) throw new Error('p1：两种办法挑出的选项不同');
    if (p1.length === 0) p1.push(5);

    // p2–p3
    const p2 = rk4VecAccurate((_, [y, v]) => [v, -4 * y], 0, [1, 2], Math.PI / 2)[0];
    const p3 = rk4VecAccurate((_, [y, v]) => [v, -6 * v - 9 * y], 0, [0, 1], 1)[0];

    // p4
    const F4 = (_: number, [y, v]: number[]): number[] => [v, -2 * v - 5 * y];
    const slope = (x: number): number => rk4VecAccurate(F4, 0, [0, 2], x, 4000)[1];
    let lo = 0.01;
    while (slope(lo + 0.01) > 0) lo += 0.01;
    const p4 = bisect(slope, lo, lo + 0.01);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
