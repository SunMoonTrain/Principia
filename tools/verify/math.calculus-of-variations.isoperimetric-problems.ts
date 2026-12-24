// 独立验算 math.calculus-of-variations.isoperimetric-problems 的 p1–p4（简单题、中等题）。
// 不用乘子法则：把泛函和积分约束都离散成节点值的函数，直接在约束下求极值（线性约束配拉格朗日乘子解线性方程组；
// 搜潜艇一题用贪心法一份一份地分），前者 N 和 2N 外推；另用里茨法或解析的条件各算一遍。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.isoperimetric-problems.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  bisect,
  chosen,
  derivative,
  discretize,
  integrate,
  quadraticStationary,
  richardson,
  type Vec,
} from './math.calculus-of-variations._variational.ts';

/** ∫₀¹ y′² 在 y(0) = y(1) = 0 和若干线性积分约束 ∫G_k y dx = c_k 下的极小（离散，N 段）。 */
function constrainedMin(N: number, weights: ((x: number) => number)[], values: number[]): number {
  const d = discretize((_x, _y, p) => p * p, 0, 1, N, 0, 0);
  const constraint = (k: number) => (u: Vec): number => {
    const y = d.nodes(u);
    let s = 0;
    for (let i = 0; i < N; i++) s += d.h * weights[k]((i + 0.5) * d.h) * ((y[i] + y[i + 1]) / 2);
    return s - values[k];
  };
  const u = quadraticStationary(d.J, d.count, weights.map((_, k) => constraint(k)));
  return d.J(u);
}

/** 里茨法：y = x(1 − x)·（多项式），在同样的约束下求 ∫ y′² 的极小。 */
function ritzMin(terms: number, weights: ((x: number) => number)[], values: number[]): number {
  const shape = (c: Vec) => (x: number): number => x * (1 - x) * c.reduce((s, ck, k) => s + ck * x ** k, 0);
  const J = (c: Vec): number => integrate((x) => derivative(shape(c), x) ** 2, 0, 1, 16);
  const cons = weights.map((w, k) => (c: Vec): number => integrate((x) => w(x) * shape(c)(x), 0, 1, 16) - values[k]);
  return J(quadraticStationary(J, terms, cons));
}

/** 搜潜艇：航道 [0, 2] 切成 n 小段，把总投入一份一份地分给此刻收益最大的那一段；返回各段每单位长度的投入和找到的机会。 */
function greedySearch(n: number, total: number, portions: number): { y: Vec; found: number } {
  const w = 2 / n;
  const k = 1 / (1 - Math.exp(-2));
  const prob = Array.from({ length: n }, (_, i) => k * Math.exp(-(i + 0.5) * w) * w);
  const y = new Array<number>(n).fill(0);
  const step = total / portions / w; // 一份投进一段，那里每单位长度多出的投入
  for (let t = 0; t < portions; t++) {
    let best = 0;
    let gain = -1;
    for (let i = 0; i < n; i++) {
      const g = prob[i] * Math.exp(-y[i]);
      if (g > gain) [best, gain] = [i, g];
    }
    y[best] += step;
  }
  return { y, found: prob.reduce((s, q, i) => s + q * (1 - Math.exp(-y[i])), 0) };
}

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.isoperimetric-problems',
  notes: {
    p1: '最省的开法：一是离散成节点值的二次函数，约束 ∫y = 1 也离散，配乘子解线性方程组（40 段、80 段外推）；二是里茨法，在 x(1 − x)·（二次多项式）里带约束求极小。两者核对。匀加速、匀减速的速度是三角形，由约束定高度，数值算 J。两个 J 相除，和 12/16 核对。',
    p2: '按定义逐条看约束：A、C、E 是「一个积分等于给定的值」（∫y²、π∫y²、∫xy）；B 是某一点的值，D 是处处成立的不等式，都不是积分约束。',
    p3: '一是不用乘子：航道切成 40 小段，总投入分成 40 万份，一份一份地投给此刻收益最大的一段（目标是凹的，贪心就是最优），由两头的小段线性外推到端点；二是由 k e^{−x−y} 处处相等和总投入二分出常数，算两端的投入。两者核对；和 3 核对。解答里三种分法找到的机会也核过。',
    p4: '同 p1 的两种算法（离散取 80 段、160 段外推），两个线性约束各配一个乘子；里茨法在 x(1 − x)·（一次多项式）里求极小。和 y = −60x(2x − 1)(x − 1)、J = 720 核对。',
  },
  compute() {
    // p1：∫y = 1
    const w1 = [(_x: number) => 1];
    const least = agree(richardson(constrainedMin(40, w1, [1]), constrainedMin(80, w1, [1])), ritzMin(3, w1, [1]), 'p1 两种算法', 1e-6);
    const peak = 1 / integrate((x) => 1 - Math.abs(2 * x - 1), 0, 1, 512); // 三角形的高
    const steady = (2 * peak) ** 2; // 加速度的大小处处是 peak ÷ ½
    const p1 = agree(least / steady, 12 / 16, 'p1 之比', 1e-4);
    agree(least, 12, 'p1 最省的 J');

    // p2：按约束的类型判断
    const kinds = ['integral', 'pointwise', 'integral', 'inequality', 'integral'];
    const p2 = chosen(kinds.map((k) => k === 'integral'));

    // p3：两头的投入之比
    const n3 = 40;
    const greedy = greedySearch(n3, 4, 400_000);
    const startEnd = [greedy.y[0] + (greedy.y[0] - greedy.y[1]) / 2, greedy.y[n3 - 1] - (greedy.y[n3 - 2] - greedy.y[n3 - 1]) / 2];
    // k e^{−x} e^{−y} = λ：对给定的 λ 逐点解出 y，再由总投入定 λ
    const kk = 1 / integrate((x) => Math.exp(-x), 0, 2);
    const effort = (lam: number) => (x: number): number => Math.log((kk * Math.exp(-x)) / lam);
    const lam3 = bisect((lam) => integrate(effort(lam), 0, 2) - 4, 1e-4, 0.15);
    const ratio = effort(lam3)(0) / effort(lam3)(2);
    agree(startEnd[0] / startEnd[1], ratio, 'p3 两种算法', 1e-3);
    const p3 = Math.round(agree(ratio, 3, 'p3 几倍'));
    const chance = (y: (x: number) => number): number => integrate((x) => kk * Math.exp(-x) * (1 - Math.exp(-y(x))), 0, 2);
    agree(greedy.found, chance(effort(lam3)), 'p3 找到的机会', 1e-3);
    agree(chance(effort(lam3)), 0.885, 'p3 最好', 5e-4);
    agree(chance((x) => 4 * kk * Math.exp(-x)), 0.869, 'p3 成正比', 5e-4);
    agree(chance(() => 2), 0.865, 'p3 平均', 5e-4);

    // p4：∫y = 0，∫xy = 1
    const w4 = [(_x: number) => 1, (x: number) => x];
    const p4 = agree(agree(richardson(constrainedMin(80, w4, [0, 1]), constrainedMin(160, w4, [0, 1])), ritzMin(2, w4, [0, 1]), 'p4 两种算法', 1e-6), 720, 'p4 最小值');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
