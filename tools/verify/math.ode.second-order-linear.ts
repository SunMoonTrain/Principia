// 独立验算 math.ode.second-order-linear 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.second-order-linear.ts
// 解初值问题都直接对方程做数值积分；朗斯基行列式由数值解或差分求导算，不用阿贝尔公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { rk4VecAccurate } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.second-order-linear',
  notes: {
    p1:
      '两种办法。一是对 y″ = −π²y 从 (1, 0) 数值积到 τ，得到剪口处的位移和速度，算开头那一刻的朗斯基行列式，不为 0 的选中。' +
      '二是不用行列式：拿 (0, 1) 起动的摆动当目标，在 t = 0、0.1、…、4 处用最小二乘找两段录像的系数，看残差是不是 0。两种办法选出的要一样。',
    p2: '四阶龙格-库塔法积 y″ = y，从 (0; 3, 1) 积到 ln 2。',
    p3:
      '数值积出两个解：x = 1 处 (y, y′) 分别取 (1, 0)、(0, 1)，它们在 1 处的朗斯基行列式是 1；' +
      '积到 x = 3 算出那里的行列式，再乘 6（同一个方程的两组解，行列式差一个常数倍：两组解之间是一个常数矩阵）。',
    p4: '四阶龙格-库塔法积 y″ = (xy′ − y)/x²，从 x = 1 处 (0, 1) 积到 e。',
  },
  compute() {
    // p1
    const taus = [1, 2, 0.5, 1.3, 3];
    const swing = (start: number[], t: number): number[] => (t === 0 ? start : rk4VecAccurate((_, [y, v]) => [v, -Math.PI * Math.PI * y], 0, start, t, 2000));
    const p1 = taus.flatMap((tau, i) => (Math.abs(swing([1, 0], tau)[1]) > 1e-6 ? [i + 1] : []));
    const bySpan = taus.flatMap((tau, i) => {
      const ts = Array.from({ length: 41 }, (_, j) => j / 10);
      const a = ts.map((t) => swing([1, 0], t)[0]);
      const b = ts.map((t) => swing([1, 0], t + tau)[0]);
      const g = ts.map((t) => swing([0, 1], t)[0]);
      const dot = (u: number[], v: number[]): number => u.reduce((s, x, j) => s + x * v[j], 0);
      // 先去掉 a 方向，再去掉 b 剩下的方向
      const strip = (u: number[], w: number[]): number[] => {
        const n = dot(w, w);
        return n < 1e-12 ? u : u.map((x, j) => x - (dot(u, w) / n) * w[j]);
      };
      const rest = strip(strip(g, a), strip(b, a));
      return dot(rest, rest) < 1e-10 ? [i + 1] : [];
    });
    if (p1.join() !== bySpan.join()) throw new Error('p1：两种办法选出的不一样');

    // p2
    const p2 = rk4VecAccurate((_, [y, v]) => [v, y], 0, [3, 1], Math.log(2))[0];

    // p3
    const F3 = (x: number, [y, v]: number[]): number[] => [v, (y - x * v) / (x * x)];
    const [a, ap] = rk4VecAccurate(F3, 1, [1, 0], 3);
    const [b, bp] = rk4VecAccurate(F3, 1, [0, 1], 3);
    const p3 = 6 * (a * bp - ap * b);

    // p4
    const p4 = rk4VecAccurate((x, [y, v]) => [v, (x * v - y) / (x * x)], 1, [0, 1], Math.E)[0];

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
