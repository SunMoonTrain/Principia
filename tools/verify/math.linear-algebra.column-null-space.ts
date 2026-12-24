// 独立验算 math.linear-algebra.column-null-space 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.column-null-space.ts
// 零空间是和各行都正交的向量，用正交补求；列空间用施密特正交化和投影判断，不找主元列；p1 另用消元核对一遍。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { cross, dot, matVec, norm, orthogonalComplement, orthonormalize, rref, scale, solve, spanDim, sub, transpose, triple, type Mat, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.column-null-space',
  notes: {
    p1: '写出九个数到六个合计的 6×9 矩阵，零空间是和各行都正交的向量，用正交补数个数；再化成行阶梯形，数没有主元的列，核对相同。',
    p2: '两列张成的平面的法向量是两列的叉积，(1, k, 3) 在列空间里 ⟺ 和法向量正交：对 k 找零点，核对只有一个；再解出组合系数核对。',
    p3: '三行的混合积为零时零空间不只有零向量：对 k 找零点，核对只有一个；这时用正交补求零空间，把基向量放大成最小的正整数。再换一种算法：三种兑换各试 1 到 12 次，记账挑出一分银、小判都持平的最少做法，由洋银持平倒推 k，核对相同。',
    p4: '对每个选项：所选的列正交化后一个都不丢（线性无关），并且 A 的每一列减去在所选列张成的空间上的投影后为零（张成 C(A)），两条都满足才是基。',
  },
  compute() {
    // p1
    const sums: Mat = [
      ...[0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => (Math.floor(i / 3) === r ? 1 : 0))),
      ...[0, 1, 2].map((c) => Array.from({ length: 9 }, (_, i) => (i % 3 === c ? 1 : 0))),
    ];
    const p1 = orthogonalComplement(sums, 9).length;
    if (9 - rref(sums).pivots.length !== p1) throw new Error('p1：两种算法不一致');

    // p2
    const a1 = [1, 1, 1];
    const a2 = [0, 1, 2];
    const n = cross(a1, a2);
    const ks = rootsOf((k) => dot([1, k, 3], n), -10.0123, 9.9871, 4000);
    if (ks.length !== 1) throw new Error('p2：k 不唯一');
    const w = [1, ks[0], 3];
    const [x1, x2] = solve(
      [
        [a1[0], a2[0]],
        [a1[1], a2[1]],
      ],
      [w[0], w[1]],
    );
    if (Math.abs(x1 * a1[2] + x2 * a2[2] - w[2]) > 1e-9) throw new Error('p2：不在列空间里');

    // p3
    const exchange = (k: number): [Vec, Vec, Vec] => [
      [-1, 0, k],
      [3, -4, 0],
      [0, 1, -1],
    ];
    const prices = rootsOf((k) => triple(...exchange(k)), -10.0123, 9.9871, 4000);
    if (prices.length !== 1) throw new Error('p3：k 不唯一');
    const kernel = orthogonalComplement(exchange(prices[0]), 3);
    if (kernel.length !== 1) throw new Error('p3：零空间不是 1 维的');
    // 把基向量的第三个分量依次放大成 1、2、3……，第一次三个数都是整数时停下
    const multiple = Array.from({ length: 50 }, (_, i) => scale((i + 1) / kernel[0][2], kernel[0])).find((v) => v.every((x) => Math.abs(x - Math.round(x)) < 1e-9));
    if (!multiple) throw new Error('p3：找不到整数解');
    const counts = multiple.map((x) => Math.round(x));
    // 换一种算法：真的记账。三种兑换各做 1 到 12 次，挑出一分银、小判都不增不减、总次数最少的做法，再由洋银持平倒推 k
    const ledgers: number[][] = [];
    for (let a = 1; a <= 12; a++) for (let b = 1; b <= 12; b++) for (let c = 1; c <= 12; c++) if (3 * a === 4 * b && b === c) ledgers.push([a, b, c]);
    ledgers.sort((u, v) => u[0] + u[1] + u[2] - (v[0] + v[1] + v[2]));
    const best = ledgers[0];
    if (best.some((x, i) => x !== counts[i]) || Math.abs(best[0] / best[2] - prices[0]) > 1e-9) throw new Error('p3：两种算法不一致');
    if (norm(matVec(exchange(prices[0]), counts)) > 1e-9) throw new Error('p3：次数不在零空间里');
    // 解答里说的另外两处：1 枚洋银只换 1 枚一分银，或者 1 枚小判抵 12 枚一分银，k = 4 时也正好堵住
    for (const [p, q] of [
      [1, 4],
      [3, 12],
    ]) {
      if (Math.abs(triple([-1, 0, 4], [p, -q, 0], [0, 1, -1])) > 1e-9) throw new Error('p3：另外两种堵法不对');
    }

    // p4
    const A4: Mat = [
      [1, 2, 1, 1],
      [0, 0, 1, 2],
      [1, 2, 2, 3],
    ];
    const cols = transpose(A4);
    const choices = [
      [0, 1],
      [0, 2],
      [1, 3],
      [0, 1, 2],
      [2, 3],
    ];
    const p4 = choices.flatMap((idx, i) => {
      const chosen = idx.map((j) => cols[j]);
      const independent = spanDim(chosen) === chosen.length;
      const q = orthonormalize(chosen);
      const spans = cols.every((col) => norm(q.reduce((r: Vec, u) => sub(r, scale(dot(r, u), u)), col)) < 1e-9);
      return independent && spans ? [i + 1] : [];
    });

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: ks[0] },
      p3: { type: 'tuple', value: [prices[0], ...counts] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
