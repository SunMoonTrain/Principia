// 独立验算 math.linear-algebra.svd 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.svd.ts
// 不用 AᵀA 的特征值：奇异值是 A 把单位圆拉成的椭圆的半轴，即 |Ax|（|x| = 1）的最大值和最小值；再和 AᵀA 的特征值核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { charPoly, circleMinMax, inverse, matMul, matVec, norm, polyRoots, transpose, type Mat } from './math.linear-algebra._la.ts';

/** 2 阶以下的列数：在单位圆上求 |Ax|² 的最大值、最小值。 */
const stretch2 = (A: Mat): [number, number] => circleMinMax((x) => norm(matVec(A, x)) ** 2);

const eigAtA = (A: Mat): number[] =>
  polyRoots(charPoly(matMul(transpose(A), A)))
    .map(([re]) => re)
    .sort((a, b) => b - a);

export const verification: Verification = {
  lesson: 'math.linear-algebra.svd',
  notes: {
    p1: '在单位圆上直接量椭圆的长宽之比，二分找出比是 1.56 的 k；另一种办法：由 AᵀA 的行列式、迹解出 k，再核对特征值。',
    p2: '比较各矩阵的 MMᵀ 和 AAᵀ；另一种办法：把 M 画出的椭圆上的点用 A⁻¹ 送回去，看是不是都在单位圆上。',
    p3: '单位圆上 |Ax|² 的最大值、最小值；再和 AᵀA 的特征值核对。',
    p4: '不用平方和：把半轴 95、40 的椭圆转到离一面墙正好 80，读出 A 另一行的长度；再在桌边上取二十万个点，直接找最靠近两面墙的点核对。',
  },
  compute() {
    // p1
    const shear = (k: number): Mat => [
      [1, k],
      [0, 1],
    ];
    // 不用行列式和迹：k 越大椭圆越扁，二分找长宽之比正好是 1.56 的 k
    const flat = (k: number): number => {
      const [min, max] = stretch2(shear(k));
      return Math.sqrt(max / min);
    };
    let k0 = 0;
    let k1 = 2;
    for (let i = 0; i < 60; i++) {
      const mid = (k0 + k1) / 2;
      if (flat(mid) < 1.56) k0 = mid;
      else k1 = mid;
    }
    const p1 = 100 * k0;
    // 另一种办法：λ₁λ₂ = 1、λ₁/λ₂ = 1.56² 定出 λ₁，由迹 2 + k² 解出 k，再拿 AᵀA 的特征值核对
    const l1 = Math.sqrt(1.56 ** 2);
    const kTrace = Math.sqrt(l1 + 1 / l1 - 2);
    const e1 = eigAtA(shear(kTrace));
    if (Math.abs(100 * kTrace - p1) > 1e-5 || Math.abs(e1[0] - l1) > 1e-9 || Math.abs(e1[1] - 1 / l1) > 1e-9) throw new Error('p1：两种办法对不上');

    // p2
    const A2 = [
      [5, 0],
      [5, 10],
    ];
    const guesses: Mat[] = [
      [
        [5, 5],
        [0, 10],
      ],
      [
        [0, 5],
        [10, 5],
      ],
      [
        [5, 10],
        [5, 0],
      ],
      [
        [5, 0],
        [-5, -10],
      ],
      [
        [3, -4],
        [11, 2],
      ],
    ];
    const gram = (M: Mat): number[] => matMul(M, transpose(M)).flat();
    const p2 = guesses.flatMap((M, k) => (gram(M).every((x, i) => Math.abs(x - gram(A2)[i]) < 1e-12) ? [k + 1] : []));
    // 另一种办法：把猜的矩阵画出来的点用 A⁻¹ 送回去，看是不是都落在单位圆上
    const back = inverse(A2);
    const p2Check = guesses.flatMap((M, k) =>
      Array.from({ length: 97 }, (_, j) => (2 * Math.PI * j) / 97).every((t) => Math.abs(norm(matVec(back, matVec(M, [Math.cos(t), Math.sin(t)]))) - 1) < 1e-10) ? [k + 1] : [],
    );
    if (p2.join() !== p2Check.join()) throw new Error('p2：两种办法对不上');

    // p3
    const A3 = [
      [2, 2],
      [-1, 1],
    ];
    const [min3, max3] = stretch2(A3);
    const e3 = eigAtA(A3);
    if (Math.abs(e3[0] - max3) > 1e-8 || Math.abs(e3[1] - min3) > 1e-8) throw new Error('p3：和 AᵀA 的特征值对不上');

    // p4
    // 把半轴 95、40 的椭圆转 t，A = R(t)·diag(95, 40)，两行的长度是中心到两面墙的距离；二分找第一行长 80 的 t
    const table = (t: number): Mat => [
      [95 * Math.cos(t), -40 * Math.sin(t)],
      [95 * Math.sin(t), 40 * Math.cos(t)],
    ];
    let lo = 0;
    let hi = Math.PI / 2;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (norm(table(mid)[0]) > 80) lo = mid;
      else hi = mid;
    }
    const p4 = norm(table(lo)[1]);
    // 另一种办法：直接在这张桌子的边上取点，找横坐标、纵坐标最大的点
    const edge = Array.from({ length: 200000 }, (_, k) => matVec(table(lo), [Math.cos((Math.PI * k) / 100000), Math.sin((Math.PI * k) / 100000)]));
    const right = edge.reduce((m, [x]) => Math.max(m, x), 0);
    const top = edge.reduce((m, [, y]) => Math.max(m, y), 0);
    if (Math.abs(right - 80) > 1e-6 || Math.abs(top - p4) > 1e-6) throw new Error('p4：和桌边上直接找的最远点对不上');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [max3, min3] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
