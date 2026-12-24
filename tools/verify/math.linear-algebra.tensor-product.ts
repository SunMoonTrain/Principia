// 独立验算 math.linear-algebra.tensor-product 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.tensor-product.ts
// 张量的系数排成矩阵，v ⊗ w 的系数是 x_i y_j；p4 不用换基公式 T' = QTQᵀ，先把 e₁、e₂ 用新基展开，再按双线性乘开。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { det, fromColumns, rng, rref, solve, type Mat, type Vec } from './math.linear-algebra._la.ts';

/** v ⊗ w 的系数矩阵：第 i 行第 j 列是 v_i w_j。 */
const outer = (v: Vec, w: Vec): Mat => v.map((x) => w.map((y) => x * y));

export const verification: Verification = {
  lesson: 'math.linear-algebra.tensor-product',
  notes: {
    p1: '先解「三阶矩阵对称」的方程组，数自由变量得 dim S = 6；再把 f 的 36 个值当未知数，列出 f(b_i, b_j) = f(b_j, b_i)，数自由变量。另一种办法直接在三阶对称矩阵上随机取 60 个 E，把 E 的坐标两两相乘的向量排成行求秩（能量 f(E, E) 能分辨出几个数），核对相同。',
    p2: '令行列式为零，解一次方程。另一种办法：先定 v₁ = 1，由第一行得 w，由第一列得 v₂，乘出第四个数，核对相同。',
    p3: 'F 在 e_i ⊗ e_j 上的值是 f(e_i, e_j)，按 T 的系数线性相加；再随机取 20 对 u、v 核对 F(u ⊗ v) = f(u, v)。',
    p4: '解方程组把 e₁、e₂ 写成 b₁′、b₂′ 的组合，e₁ ⊗ e₂ 按双线性乘开得 t′_kl；再把 Σ t′_kl b′_k ⊗ b′_l 换回标准系数，核对正是 e₁ ⊗ e₂。',
  },
  compute() {
    // p1
    const e2 = [
      [1, 0],
      [0, 1],
    ];
    /** n 阶表满足 t_ij = t_ji 时，还有几个数可以自己定：n² 减去方程组的主元个数。 */
    const symmetricFree = (n: number): number => {
      const rows: Mat = [];
      for (let i = 0; i < n; i++)
        for (let j = 0; j < i; j++) {
          const row = Array.from({ length: n * n }, () => 0);
          row[i * n + j] = 1;
          row[j * n + i] = -1;
          rows.push(row);
        }
      return n * n - rref(rows).pivots.length;
    };
    const dimS = symmetricFree(3);
    const p1 = symmetricFree(dimS);
    const rand1 = rng(908);
    const monomials = Array.from({ length: 60 }, () => {
      const x = Array.from({ length: dimS }, () => rand1() * 2 - 1);
      return x.flatMap((a, i) => x.slice(i).map((b) => a * b));
    });
    if (rref(monomials).pivots.length !== p1) throw new Error('p1：两种办法结果不同');

    // p2：未知的 t_22 满足 0.83·t − 0.63·0.67 = 0
    const table = (t: number): Mat => [
      [0.83, 0.63],
      [0.67, t],
    ];
    const p2 = -det(table(0)) / (det(table(1)) - det(table(0)));
    const vG = [1, 0.67 / 0.83];
    const wG = [0.83, 0.63];
    if (Math.abs(outer(vG, wG)[1][1] - p2) > 1e-12) throw new Error('p2：两种办法结果不同');

    // p3
    const f = (u: Vec, v: Vec): number => 2 * u[0] * v[0] + u[0] * v[1] - 3 * u[1] * v[1];
    const F = (t: Mat): number => t.reduce((s, row, i) => s + row.reduce((s2, tij, j) => s2 + tij * f(e2[i], e2[j]), 0), 0);
    const T3 = [
      [0, 1],
      [2, -1],
    ];
    const p3 = F(T3);
    const rand = rng(61);
    for (let trial = 0; trial < 20; trial++) {
      const u = [rand() * 4 - 2, rand() * 4 - 2];
      const v = [rand() * 4 - 2, rand() * 4 - 2];
      if (Math.abs(F(outer(u, v)) - f(u, v)) > 1e-9) throw new Error('p3：F(u ⊗ v) ≠ f(u, v)');
    }

    // p4
    const B = fromColumns([
      [1, 1],
      [0, 1],
    ]);
    const a = solve(B, [1, 0]);
    const c = solve(B, [0, 1]);
    const tNew = outer(a, c);
    const newBasis = [
      [1, 1],
      [0, 1],
    ];
    const back = [0, 1].map((i) => [0, 1].map((j) => tNew.reduce((s, row, k) => s + row.reduce((s2, t, l) => s2 + t * outer(newBasis[k], newBasis[l])[i][j], 0), 0)));
    if (back.flat().some((x, i) => Math.abs(x - [0, 1, 0, 0][i]) > 1e-12)) throw new Error('p4：换回去不是 e₁ ⊗ e₂');

    return {
      p1: { type: 'number', value: p1, exact: true },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: tNew.flat() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
