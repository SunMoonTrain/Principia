// 独立验算 math.linear-algebra.basis-dimension 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.basis-dimension.ts
// 维数用施密特正交化数个数，解集的维数用「和各行都正交的向量」的正交基数个数，都不用消元、不数主元。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { dot, fromColumns, orthogonalComplement, rng, solve, spanDim, triple } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.basis-dimension',
  notes: {
    p1: '在头两个数取 (1,0)、(0,1) 的两串上，逐个位置试整数倍数，留下两串都对的；再用 200 对随机的头两个数直接加出总和核对，别的位置、倍数（1 到 100）都有反例。',
    p2: '两个基向量互相正交，坐标就是 v·b_i / |b_i|²；再解方程组 a b1 + b b2 = v 核对。',
    p3: '取满足条件的五个随机向量（任意三个混合积不为零）。五个等式各由四个向量的混合积写出系数（克拉默），正交化数独立的个数；再用「和三个方程的行都正交的向量」的个数核对。另外用麦克斯韦的两个等式消去绿，核对解答里写的四个系数。',
    p4: '不是基 ⟺ 三个向量共面 ⟺ 混合积为零：对 k 找零点，核对只有一个，并且这时正交化后只剩 2 个向量。',
  },
  compute() {
    // p1
    const ten = (a: number, b: number): number[] => {
      const r = [a, b];
      while (r.length < 10) r.push(r[r.length - 1] + r[r.length - 2]);
      return r;
    };
    const total = (r: number[]): number => r.reduce((t, x) => t + x, 0);
    const works = (starts: [number, number][]): [number, number][] => {
      const found: [number, number][] = [];
      for (let m = 1; m <= 10; m++) for (let c = 1; c <= 100; c++) if (starts.every(([a, b]) => total(ten(a, b)) === c * ten(a, b)[m - 1])) found.push([m, c]);
      return found;
    };
    const p1 = works([
      [1, 0],
      [0, 1],
    ]);
    const rand = rng(7);
    const viaRandom = works(Array.from({ length: 200 }, () => [Math.floor(rand() * 199) - 99, Math.floor(rand() * 199) - 99]));
    if (p1.length !== 1 || viaRandom.length !== 1 || p1[0].join() !== viaRandom[0].join()) throw new Error('p1：两种算法不一致');

    // p2
    const b1 = [1, 1];
    const b2 = [1, -1];
    const v = [5, 1];
    if (Math.abs(dot(b1, b2)) > 1e-12) throw new Error('p2：基不正交');
    const p2 = [dot(v, b1) / dot(b1, b1), dot(v, b2) / dot(b2, b2)];
    const viaSolve = solve(fromColumns([b1, b2]), v);
    if (viaSolve.some((x, i) => Math.abs(x - p2[i]) > 1e-12)) throw new Error('p2：两种算法不一致');

    // p3
    let p3 = -1;
    for (let trial = 0; trial < 20; trial++) {
      const w = Array.from({ length: 5 }, () => [rand(), rand(), rand()]);
      const relations = w.map((_, omit) => {
        const idx = [0, 1, 2, 3, 4].filter((i) => i !== omit);
        const row = [0, 0, 0, 0, 0];
        idx.forEach((i, k) => {
          const [a, b, c] = idx.filter((j) => j !== i);
          row[i] = (k % 2 ? -1 : 1) * triple(w[a], w[b], w[c]);
        });
        if (row.some((x, i) => i !== omit && Math.abs(x) < 1e-6)) return null;
        for (let k = 0; k < 3; k++) if (Math.abs(row.reduce((t, x, i) => t + x * w[i][k], 0)) > 1e-12) throw new Error('p3：等式不成立');
        return row.map((x) => x / Math.max(...row.map(Math.abs)));
      });
      if (relations.some((r) => r === null)) continue;
      const count = spanDim(relations as number[][]);
      const viaComplement = orthogonalComplement([0, 1, 2].map((k) => w.map((v) => v[k])), 5).length;
      if (count !== viaComplement || (p3 !== -1 && p3 !== count)) throw new Error('p3：两种算法不一致');
      p3 = count;
    }
    // 麦克斯韦 1855 年论文附注 II 的等式 (1)、(2)，次序是红、绿、蓝、黄、白，移到左边
    const m1 = [0.449, 0.299, 0.252, 0, -0.224];
    const m2 = [0.696, 0.304, -0.181, -0.327, 0];
    const m3 = m1.map((x, i) => m2[1] * x - m1[1] * m2[i]);
    const f = m3[2] + m3[3];
    [-0.313, 0, 0.573, 0.427, -0.297].forEach((x, i) => {
      if (Math.abs(m3[i] / f - x) > 0.0015) throw new Error('p3：消去绿以后和解答里的系数对不上');
    });

    // p4
    const ks = rootsOf((k) => triple([1, 2, 0], [0, 1, k], [1, 0, 1]), -10.0123, 9.9871, 4000);
    if (ks.length !== 1) throw new Error('p4：k 不唯一');
    if (spanDim([
      [1, 2, 0],
      [0, 1, ks[0]],
      [1, 0, 1],
    ]) !== 2) throw new Error('p4：没有共面');

    return {
      p1: { type: 'tuple', value: p1[0] },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: ks[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
