// 独立验算 math.linear-algebra.similarity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.similarity.ts
// 按定义算：算子作用在每个基向量上，再解方程组求像在这组基下的坐标，排成各列；p2 按反射的定义找不动和反向的向量，p4 另用投影直接算 T(e₁)、T(e₂)。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, fromColumns, inverse, matMul, matVec, polyAdd, polyDeriv, polyMul, polyPad, polyScale, scale, solve, transpose, type Mat, type Vec } from './math.linear-algebra._la.ts';

/** 把 x 换成 x + 1：Σ a_k (x + 1)^k。 */
function shift(p: number[]): number[] {
  let result: number[] = [0];
  let power: number[] = [1];
  for (const a of p) {
    result = polyAdd(result, polyScale(a, power));
    power = polyMul(power, [1, 1]);
  }
  return result;
}

/** 一组多项式基下的坐标：解「基的系数排成各列」的方程组。 */
const coordsIn = (basis: number[][], p: number[], n: number): Vec => solve(transpose(basis.map((b) => polyPad(b, n))), polyPad(p, n));

const flat = (M: Mat): number[] => M.flat();

export const verification: Verification = {
  lesson: 'math.linear-algebra.similarity',
  notes: {
    p1: '把 x 换成 x + 1 作用在 1、x 上，像在 1、x 下的坐标排成各列。',
    p2: '办法一：反射的平方是 I、本身不是 ±I；满足这两条的才可能对。办法二：照定义找，坐标是 −6 到 6 的整数的向量里，找一个不动的和一个变成相反向量的，凑得成一组基才可能对（用它们作 P，验算 P⁻¹AP 是对角元 1、−1 的对角矩阵）。两种办法挑出的写错的人相同。',
    p3: '基 1、x + 1、(x + 1)² 按系数写出，T 作用后解方程组求像在这组基下的坐标，排成各列；再核对 [T]_C 乘任意坐标、换回多项式，和直接作用 T 一样。',
    p4: '办法一：P 的两列取 (2, 1)、(−1, 2)，算 P·diag(1/5, 1)·P⁻¹。办法二：不换基，对 e₁、e₂ 各减去它在 (2, 1) 方向上投影的 4/5，排成两列；再核对「先拉长到 5 倍、再乘这个矩阵」回到原处。',
  },
  compute() {
    // p1
    const basis1 = [[1], [0, 1]];
    const p1 = flat(fromColumns(basis1.map((b) => coordsIn(basis1, shift(b), 2))));

    // p2
    const written: Mat[] = [
      [[3, -4], [2, -3]],
      [[0, -1], [1, 0]],
      [[1, 5], [0, -1]],
      [[-1, 0], [0, -1]],
      [[0, 2], [0.5, 0]],
    ];
    const same = (A: Mat, B: Mat): boolean => A.flat().every((x, i) => Math.abs(x - B.flat()[i]) < 1e-9);
    const I2 = [[1, 0], [0, 1]];
    const minusI = [[-1, 0], [0, -1]];
    const wrong1 = written.flatMap((A, k) => (same(matMul(A, A), I2) && !same(A, I2) && !same(A, minusI) ? [] : [k + 1]));
    // 在整数坐标的方向里找不动的向量、变成相反向量的向量
    const wrong2 = written.flatMap((A, k) => {
      const grid: Vec[] = [];
      for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) if (x !== 0 || y !== 0) grid.push([x, y]);
      const image = (v: Vec): Vec => matVec(A, v);
      const kept = grid.filter((v) => image(v).every((x, i) => Math.abs(x - v[i]) < 1e-9));
      const flipped = grid.filter((v) => image(v).every((x, i) => Math.abs(x + v[i]) < 1e-9));
      if (kept.length === 0 || flipped.length === 0) return [k + 1];
      const P = fromColumns([kept[0], flipped[0]]);
      if (!same(matMul(inverse(P), matMul(A, P)), [[1, 0], [0, -1]])) throw new Error('p2：P⁻¹AP 不是反射');
      return [];
    });
    if (wrong1.join() !== wrong2.join()) throw new Error('p2：两种办法不一致');

    // p3
    const T3 = (p: number[]): number[] => polyMul([1, 1], polyDeriv(p));
    const C3 = [[1], [1, 1], [1, 2, 1]];
    const M3 = fromColumns(C3.map((b) => coordsIn(C3, T3(b), 3)));
    const toPoly = (c: Vec): number[] => C3.reduce((s, b, i) => polyAdd(s, polyScale(c[i], b)), [0]);
    for (const c of [
      [2, -1, 3],
      [0.5, 4, -2],
    ]) {
      const direct = polyPad(T3(toPoly(c)), 3);
      const viaMatrix = polyPad(toPoly(matVec(M3, c)), 3);
      if (direct.some((x, i) => Math.abs(x - viaMatrix[i]) > 1e-9)) throw new Error('p3：矩阵不对');
    }

    // p4
    const dir: Vec = [2, 1];
    const Pc = fromColumns([dir, [-1, 2]]);
    const std = matMul(Pc, matMul([[0.2, 0], [0, 1]], inverse(Pc)));
    const along = (v: Vec): number => (v[0] * dir[0] + v[1] * dir[1]) / (dir[0] ** 2 + dir[1] ** 2);
    const shrink = (v: Vec): Vec => add(v, scale(-0.8 * along(v), dir));
    const direct = fromColumns([shrink([1, 0]), shrink([0, 1])]);
    if (!same(std, direct)) throw new Error('p4：两种办法不一致');
    const stretch = (v: Vec): Vec => add(v, scale(4 * along(v), dir));
    for (const v of [[1, 0], [0, 1], [3, -7]]) {
      if (matVec(std, stretch(v)).some((x, i) => Math.abs(x - v[i]) > 1e-9)) throw new Error('p4：没有还原');
    }

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: wrong1 },
      p3: { type: 'tuple', value: flat(M3) },
      p4: { type: 'tuple', value: flat(std) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
