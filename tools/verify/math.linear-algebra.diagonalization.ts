// 独立验算 math.linear-algebra.diagonalization 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.diagonalization.ts
// 矩阵乘法、求逆直接算；特征向量用正交补；能不能对角化按「特征向量够不够」数正交补的维数，再用数值积分看振动会不会越摆越大。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, charPoly, dot, inverse, matMul, matVec, orthogonalComplement, polyRoots, rng, scale, spanDim, trace, type Mat, type Vec } from './math.linear-algebra._la.ts';

const minus = (A: Mat, l: number): Mat => A.map((row, i) => row.map((a, j) => a - (i === j ? l : 0)));

/** 实特征值（四舍五入到整数，题里的特征值都是整数）和它们在特征多项式里的重数。 */
function integerEigenvalues(A: Mat): Map<number, number> {
  const counts = new Map<number, number>();
  for (const [re, im] of polyRoots(charPoly(A))) {
    const l = Math.round(re);
    if (Math.abs(im) > 1e-3 || Math.abs(re - l) > 1e-3) throw new Error('p4：特征值不是整数');
    counts.set(l, (counts.get(l) ?? 0) + 1);
  }
  return counts;
}

/** 把各特征值的特征空间（正交补）拼起来数维数，等于阶数就能对角化。 */
const diagonalizable = (A: Mat): boolean =>
  spanDim([...integerEigenvalues(A).keys()].flatMap((l) => orthogonalComplement(minus(A, l), A.length))) === A.length;

/** x″ = −Kx 用四阶龙格-库塔法积到 t = 400：后 100 秒的最大位移和前 100 秒的比。 */
function growth(K: Mat, x0: Vec): number {
  const n = K.length;
  const h = 0.01;
  const rhs = (s: Vec): Vec => [...s.slice(n), ...matVec(K, s.slice(0, n)).map((x) => -x)];
  let s: Vec = [...x0, ...new Array<number>(n).fill(0)];
  let early = 0;
  let late = 0;
  for (let step = 1; step <= 40000; step++) {
    const k1 = rhs(s);
    const k2 = rhs(add(s, scale(h / 2, k1)));
    const k3 = rhs(add(s, scale(h / 2, k2)));
    const k4 = rhs(add(s, scale(h, k3)));
    s = s.map((x, i) => x + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    const size = Math.max(...s.slice(0, n).map(Math.abs));
    if (step <= 10000) early = Math.max(early, size);
    if (step > 30000) late = Math.max(late, size);
  }
  return late / early;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.diagonalization',
  notes: {
    p1: '办法一：BA 的迹是 1 + 2cosθ，解出 θ。办法二：解 (BA − I)n = 0 找转轴，取一个垂直于轴的向量，量它和像的夹角；再核对 BA 自己不是 I，连乘两次是 I，转轴平行于 (0, 1, −1)。',
    p2: '办法一：在半年矩阵的两个比例上逐格试（每格 0.001），找出平方等于 M 的。办法二：用消元求 P⁻¹，把 D 的对角元开平方再乘回去。两种办法得到同一对数，而且只有一对。',
    p3: '属于 1、3 的特征向量分别是 A − I、A − 3I 各行的正交补：把第一个分量缩放成 1 排成 P，再核对 PDP⁻¹ 正是 A。',
    p4: '办法一：对每个 K 求特征多项式的根，把各特征空间（正交补）拼起来数维数，等于阶数就能对角化。办法二：不看特征向量，从随机起点按 x″ = −Kx 数值积分到 t = 400，看后一段的最大位移比前一段大多少；不增长的正是能对角化的。另核对每个 K 都有重根、特征值都为正。',
  },
  compute() {
    // p1
    const A1 = [
      [1, 0, 0],
      [0, 0, -1],
      [0, 1, 0],
    ];
    const B1 = [
      [-1, 0, 0],
      [0, 1, 0],
      [0, 0, -1],
    ];
    const R1 = matMul(B1, A1);
    const p1 = (Math.acos((trace(R1) - 1) / 2) * 180) / Math.PI;
    const axis = orthogonalComplement(minus(R1, 1), 3);
    if (axis.length !== 1) throw new Error('p1：转轴不是一条');
    const perp = orthogonalComplement(axis, 3)[0];
    const turned = (Math.acos(dot(perp, matVec(R1, perp)) / dot(perp, perp)) * 180) / Math.PI;
    if (Math.abs(turned - p1) > 1e-6) throw new Error('p1：两种办法不一致');
    if (minus(matMul(R1, R1), 1).flat().some((x) => Math.abs(x) > 1e-12)) throw new Error('p1：连做两组没有回到原样');
    if (Math.abs(axis[0][0]) > 1e-9 || Math.abs(axis[0][1] + axis[0][2]) > 1e-9) throw new Error('p1：转轴不是 (0, 1, −1)');

    // p2
    const M2 = [
      [0.73, 0.09],
      [0.27, 0.91],
    ];
    const found: number[][] = [];
    for (let i = 0; i <= 1000; i++) {
      for (let j = 0; j <= 1000; j++) {
        const [p, q] = [i / 1000, j / 1000];
        const H = [
          [1 - p, q],
          [p, 1 - q],
        ];
        if (matMul(H, H).flat().every((x, k) => Math.abs(x - M2.flat()[k]) < 1e-9)) found.push([100 * p, 100 * q]);
      }
    }
    if (found.length !== 1) throw new Error('p2：不是恰好一对');
    const P2 = [
      [1, 1],
      [3, -1],
    ];
    const H2 = matMul(P2, matMul([[1, 0], [0, Math.sqrt(0.64)]], inverse(P2)));
    if (Math.abs(100 * H2[1][0] - found[0][0]) > 1e-6 || Math.abs(100 * H2[0][1] - found[0][1]) > 1e-6) throw new Error('p2：两种办法不一致');

    // p3
    const A3 = [
      [5, -2],
      [4, -1],
    ];
    const eigvec = (l: number): Vec => {
      const ker = orthogonalComplement(minus(A3, l), 2);
      if (ker.length !== 1) throw new Error('p3：特征空间不是一维');
      return scale(1 / ker[0][0], ker[0]);
    };
    const [u, w] = [eigvec(1), eigvec(3)];
    const P3 = [
      [u[0], w[0]],
      [u[1], w[1]],
    ];
    const back = matMul(P3, matMul([[1, 0], [0, 3]], inverse(P3)));
    if (back.flat().some((x, i) => Math.abs(x - A3.flat()[i]) > 1e-9)) throw new Error('p3：PDP⁻¹ ≠ A');

    // p4
    const rand = rng(41);
    const Ks: Mat[] = [
      [[2, 1, 0], [0, 2, 0], [0, 0, 3]],
      [[3, -1, -1], [-1, 3, -1], [-1, -1, 3]],
      [[1, 2, 0], [0, 1, 0], [0, 3, 4]],
      [[5, 1], [-1, 3]],
      [[2, 0, 0], [3, 5, 3], [0, 0, 2]],
    ];
    const p4 = Ks.flatMap((K, k) => {
      const eig = integerEigenvalues(K);
      if ([...eig.keys()].some((l) => l <= 0) || ![...eig.values()].some((m) => m >= 2)) throw new Error('p4：题面说的条件不成立');
      const ok = diagonalizable(K);
      const g = growth(K, K.map(() => 1 + rand()));
      if (ok !== g < 1.2 || (!ok && g < 2)) throw new Error(`p4：第 ${k + 1} 个，两种办法不一致（${g}）`);
      return ok ? [k + 1] : [];
    });

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: found[0] },
      p3: { type: 'tuple', value: [u[1], w[1]] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
