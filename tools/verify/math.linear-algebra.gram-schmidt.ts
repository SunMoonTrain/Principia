// 独立验算 math.linear-algebra.gram-schmidt 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.gram-schmidt.ts
// 施密特正交化照定义写成通用的函数（内积作参数）；函数的内积用辛普森公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { det, dot, fromColumns, inverse, matMul, matVec, scale, simpson, sub, transpose, type Mat, type Vec } from './math.linear-algebra._la.ts';

/** 施密特正交化（不单位化）：u_j = a_j − Σ_{i<j} ⟨a_j,u_i⟩/⟨u_i,u_i⟩ u_i。 */
function gramSchmidt(ip: (a: Vec, b: Vec) => number, as: Vec[]): Vec[] {
  const us: Vec[] = [];
  for (const a of as) us.push(us.reduce((w, u) => sub(w, scale(ip(a, u) / ip(u, u), u)), a));
  return us;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.gram-schmidt',
  notes: {
    p1: '去掉一颗星，看剩下三颗两两的内积新旧是否全同，只有去掉动过的那颗才行。另一种办法不用内积：由剩下三颗的新旧坐标解出换坐标的矩阵，看它是不是正交矩阵，核对同一颗。',
    p2: '照定义写的施密特正交化（点积），看 u₂ 哪几格不是 0。另一种办法：在 0 到 5 之间一点一点试倍数 c，使 a₂ − c·a₁ 的平方和最小，核对剩下的八个数相同。',
    p3: '各列做施密特正交化再单位化得 Q，R = QᵀA；核对 QR = A、QᵀQ = I、R 的左下角为 0、对角元为正。',
    p4: '多项式按系数表示，C[0,1] 的内积用辛普森公式；对 1、x 做施密特正交化，a² = 1/‖u₂‖²，并核对 u₂ = x − 1/2。',
  },
  compute() {
    // p1
    const oldStars = [
      [1, 2, 2],
      [-2, 1, 2],
      [2, 1, 2],
      [2, 2, 1],
    ];
    const newStars = [
      [2, 1, 2],
      [-2, 1, 2],
      [2, 2, 1],
      [1, 2, 2],
    ];
    if ([...oldStars, ...newStars].some((s) => dot(s, s) !== 9)) throw new Error('p1：箭头长度不是 3');
    const others = (skip: number): number[] => [0, 1, 2, 3].filter((i) => i !== skip);
    const sameGram = (skip: number): boolean => others(skip).every((i) => others(skip).every((j) => dot(oldStars[i], oldStars[j]) === dot(newStars[i], newStars[j])));
    const isRotation = (skip: number): boolean => {
      const Q: Mat = matMul(fromColumns(others(skip).map((i) => newStars[i])), inverse(fromColumns(others(skip).map((i) => oldStars[i]))));
      const QtQ = matMul(transpose(Q), Q);
      if (matVec(Q, oldStars[skip]).every((x, k) => Math.abs(x - newStars[skip][k]) < 1e-9)) throw new Error('p1：四颗星都没有动');
      return Math.abs(det(Q) - 1) < 1e-9 && QtQ.every((row, i) => row.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < 1e-9));
    };
    if ([0, 1, 2, 3].some((i) => sameGram(i) !== isRotation(i))) throw new Error('p1：两种办法结果不同');
    const p1 = [0, 1, 2, 3].filter(sameGram).map((i) => i + 1);

    // p2
    const chest = [0, 1, 0, 0, 5, -1, 0, 2];
    const belly = [0, 3, 0, 0, 10, -1, 0, 4];
    const fetus = gramSchmidt(dot, [chest, belly])[1];
    let bestC = 0;
    for (let k = 0; k <= 5000; k++) {
      const rest = (c: number): number => dot(sub(belly, scale(c, chest)), sub(belly, scale(c, chest)));
      if (rest(k / 1000) < rest(bestC)) bestC = k / 1000;
    }
    const beats = (v: Vec): number[] => v.flatMap((x, i) => (Math.abs(x) > 1e-9 ? [i + 1] : []));
    const p2 = beats(fetus);
    if (sub(belly, scale(bestC, chest)).some((x, i) => Math.abs(x - fetus[i]) > 1e-9)) throw new Error('p2：两种办法结果不同');
    if (p2.length !== 2) throw new Error('p2：胎儿的心跳不是两下');

    // p3
    const A = [
      [3, 1],
      [4, 2],
    ];
    const cols = transpose(A);
    const qs = gramSchmidt(dot, cols).map((u) => scale(1 / Math.sqrt(dot(u, u)), u));
    const Q = fromColumns(qs);
    const R = matMul(transpose(Q), A);
    const QR = matMul(Q, R);
    const QtQ = matMul(transpose(Q), Q);
    if (QR.some((row, i) => row.some((x, j) => Math.abs(x - A[i][j]) > 1e-12))) throw new Error('p3：QR ≠ A');
    if (QtQ.some((row, i) => row.some((x, j) => Math.abs(x - (i === j ? 1 : 0)) > 1e-12))) throw new Error('p3：Q 的列不正交规范');
    if (Math.abs(R[1][0]) > 1e-12 || R[0][0] <= 0 || R[1][1] <= 0) throw new Error('p3：R 的形状不对');

    // p4
    const poly = (p: Vec) => (x: number) => p.reduce((s, a, i) => s + a * x ** i, 0);
    const ip = (p: Vec, q: Vec): number => simpson((x) => poly(p)(x) * poly(q)(x), 0, 1);
    const [, u2] = gramSchmidt(ip, [
      [1, 0],
      [0, 1],
    ]);
    if (Math.abs(u2[0] + 0.5) > 1e-12 || Math.abs(u2[1] - 1) > 1e-12) throw new Error('p4：u₂ 不是 x − 1/2');
    const p4 = 1 / ip(u2, u2);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: [R[0][0], R[0][1], R[1][1]] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
