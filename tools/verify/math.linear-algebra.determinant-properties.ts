// 独立验算 math.linear-algebra.determinant-properties 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.determinant-properties.ts
// 行列式一律按排列展开（莱布尼茨公式）直接算，不用三角形、展开定理、乘积公式这些要验的性质；消元算的只作核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { det, identity, inverse, matMul, permDet, rng, scale, transpose, type Mat } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.determinant-properties',
  notes: {
    p1: '每种挪法随机取 5 个同阶矩阵，按排列展开算挪前挪后的行列式，5 次都不变的才选；再把挪法写成乘在左边的矩阵，用消元算它的行列式是不是 1 核对。卡罗尔的五阶例子挪前挪后也都算一遍，都是 36。',
    p2: '随机取 5 个行列式为 3 的三阶矩阵（随机矩阵第一行乘上 3 / det，再按排列展开核对确实是 3），对每个 A 直接算 2A、Aᵀ、A⁻¹（消元求逆）、A·A 的行列式，核对 5 次结果相同。',
    p3: '按排列展开（24 项），再用消元核对。',
    p4: '按排列展开（6 项），不用按行展开；再用消元核对。',
  },
  compute() {
    const check = (A: Mat, name: string): number => {
      const d = permDet(A);
      if (Math.abs(d - det(A)) > 1e-9) throw new Error(`${name}：两种算法不一致`);
      return d;
    };

    // p1
    const rand1 = rng(11);
    const down = (k: number) => (r: Mat): Mat => [...r.slice(k), ...r.slice(0, k)];
    const moves: [number, (r: Mat) => Mat][] = [
      [4, down(1)],
      [6, down(1)],
      [7, down(1)],
      [6, down(2)],
      [5, (r) => [r[4], r[1], r[2], r[3], r[0]]],
    ];
    const carroll: Mat = [
      [2, -1, 2, 1, -3],
      [1, 2, 1, -1, 2],
      [1, -1, -2, -1, -1],
      [2, 1, -1, -2, -1],
      [1, -2, -1, -1, 2],
    ];
    if (check(carroll, 'p1') !== 36 || check(down(1)(carroll), 'p1') !== 36) throw new Error('p1：卡罗尔的例子不是 36');
    const p1 = moves.flatMap(([n, f], i) => {
      const samples = Array.from({ length: 5 }, () => Array.from({ length: n }, () => Array.from({ length: n }, () => rand1() * 4 - 2)));
      const same = samples.every((A) => Math.abs(permDet(f(A)) - permDet(A)) < 1e-8);
      if (same !== Math.abs(det(f(identity(n))) - 1) < 1e-9) throw new Error('p1：两种算法不一致');
      return same ? [i + 1] : [];
    });

    // p2
    const rand = rng(20);
    let p2: number[] | null = null;
    for (let trial = 0; trial < 5; trial++) {
      const B = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => rand() * 4 - 2));
      const f = 3 / permDet(B);
      const A = [scale(f, B[0]), B[1], B[2]];
      if (Math.abs(permDet(A) - 3) > 1e-9) throw new Error('p2：没造出行列式为 3 的矩阵');
      const values = [permDet(A.map((row) => scale(2, row))), permDet(transpose(A)), permDet(inverse(A)), permDet(matMul(A, A))];
      if (p2 && values.some((x, i) => Math.abs(x - (p2 as number[])[i]) > 1e-8)) throw new Error('p2：不同的 A 结果不同');
      p2 = values;
    }

    // p3
    const p3 = check(
      [
        [1, 1, 2, 1],
        [2, 3, 5, 2],
        [1, 2, 6, 3],
        [3, 3, 6, 5],
      ],
      'p3',
    );

    // p4
    const p4 = check(
      [
        [2, 1, 3],
        [0, 4, 1],
        [5, 2, 6],
      ],
      'p4',
    );

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 as number[] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
