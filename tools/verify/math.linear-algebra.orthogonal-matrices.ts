// 独立验算 math.linear-algebra.orthogonal-matrices 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.orthogonal-matrices.ts
// 正交矩阵按定义 QᵀQ = I 判断；p2 造一批满足条件的矩阵逐条试；p3 在单位圆上找和第一列正交、行列式为 −1 的向量；p4 按「入射角等于反射角」逐次追光线。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, det, dot, matMul, matVec, norm, orthonormalize, rng, scale, sub, transpose, type Mat, type Vec } from './math.linear-algebra._la.ts';

const isOrthogonal = (Q: Mat): boolean => matMul(transpose(Q), Q).every((row, i) => row.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < 1e-12));

export const verification: Verification = {
  lesson: 'math.linear-algebra.orthogonal-matrices',
  notes: {
    p1: '逐个乘出 QᵀQ，看是不是单位矩阵。',
    p2: '欧拉的矩阵先核对四行两两正交、平方和都是 8515。再随机造 200 个满足条件的矩阵（随机向量正交规范化，各行乘 √8515），加上欧拉的和 √8515·I，五条逐个试，都成立的才算一定成立；对的两条另由 (1/8515)AᵀA = I 和 AAᵀ = 8515·I 核对。',
    p3: '第二列 w = (cos t, sin t)：在 [0, 2π) 上扫 t，找使 |c₁·w| + |det(c₁ w) + 1| 最小的 t，再细化；核对结果正交、行列式为 −1。',
    p4: '光线按法向反射 d − 2(d·n)n 追一次、两次，比较仪器歪 3° 前后出来的方向；几组镜子和入射方向都试，结果相同。另用方向角 γ → 2φ − γ 核对。',
  },
  compute() {
    // p1
    const s = 1 / Math.sqrt(2);
    const options: Mat[] = [
      [
        [0, 1],
        [1, 0],
      ],
      [
        [1, 1],
        [-1, 1],
      ],
      [
        [s, s],
        [-s, s],
      ],
      [
        [1, 0],
        [0, -1],
      ],
      [
        [0.6, 0.8],
        [0.8, 0.6],
      ],
    ];
    const p1 = options.flatMap((Q, k) => (isOrthogonal(Q) ? [k + 1] : []));

    // p2
    const euler: Mat = [
      [68, -29, 41, -37],
      [-17, 31, 79, 32],
      [59, 28, -23, 61],
      [-11, -77, 8, 49],
    ];
    const S = 8515;
    const near = (x: number, y: number): boolean => Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y));
    const rowsOk = (A: Mat): boolean => matMul(A, transpose(A)).every((row, i) => row.every((x, j) => Math.abs(x - (i === j ? S : 0)) < 1e-6));
    const rand = rng(1770);
    const samples: Mat[] = [euler, [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (i === j ? Math.sqrt(S) : 0)))];
    while (samples.length < 202) {
      const rows = orthonormalize([0, 1, 2, 3].map(() => [0, 1, 2, 3].map(() => rand() - 0.5)));
      if (rows.length === 4) samples.push(rows.map((r) => scale(Math.sqrt(S), r)));
    }
    if (!samples.every(rowsOk)) throw new Error('p2：样本不满足条件');
    const sq = (v: Vec): number => dot(v, v);
    const claims: ((A: Mat) => boolean)[] = [
      (A) => near(sq(A.map((r, i) => r[i])), S) && near(sq(A.map((r, i) => r[3 - i])), S),
      (A) => transpose(A).every((c) => near(sq(c), S)),
      (A) => near(det(A), S),
      (A) => near(norm(matVec(A, [1, 2, 3, 4])), norm([1, 2, 3, 4])),
      (A) => matVec(A, A[0]).every((x, i) => Math.abs(x - (i === 0 ? S : 0)) < 1e-6),
    ];
    const p2 = claims.flatMap((claim, i) => (samples.every(claim) ? [i + 1] : []));
    if (!claims[0](euler)) throw new Error('p2：欧拉方阵的对角线不对');
    if (!isOrthogonal(euler.map((r) => scale(1 / Math.sqrt(S), r)))) throw new Error('p2：欧拉的矩阵除以 √8515 不是正交矩阵');

    // p3
    const c1 = [5 / 13, 12 / 13];
    const badness = (t: number): number => {
      const w = [Math.cos(t), Math.sin(t)];
      return Math.abs(dot(c1, w)) + Math.abs(c1[0] * w[1] - c1[1] * w[0] + 1);
    };
    const steps = 36000;
    let best = 0;
    for (let k = 1; k < steps; k++) if (badness((2 * Math.PI * k) / steps) < badness((2 * Math.PI * best) / steps)) best = k;
    const h = (2 * Math.PI) / steps;
    const t3 = argMin(badness, best * h - h, best * h + h);
    const p3 = [Math.cos(t3), Math.sin(t3)];
    if (badness(t3) > 1e-9) throw new Error('p3：没找到满足条件的第二列');
    if (!isOrthogonal([
      [c1[0], p3[0]],
      [c1[1], p3[1]],
    ])) throw new Error('p3：不是正交矩阵');

    // p4
    const rad = Math.PI / 180;
    const reflect = (d: Vec, phi: number): Vec => {
      const n = [-Math.sin(phi * rad), Math.cos(phi * rad)];
      return sub(d, scale(2 * dot(d, n), n));
    };
    const turned = (u: Vec, v: Vec): number => Math.abs(Math.atan2(u[0] * v[1] - u[1] * v[0], dot(u, v))) / rad;
    const results = [
      [20, 55, 200],
      [71, 12, 245],
      [-33, 5, 310],
    ].map(([m1, m2, sun]) => {
      const d = [Math.cos(sun * rad), Math.sin(sun * rad)];
      const one = turned(reflect(d, m1), reflect(d, m1 + 3));
      const two = turned(reflect(reflect(d, m1), m2), reflect(reflect(d, m1 + 3), m2 + 3));
      const angle = (g: number, tilt: number): number[] => [2 * (m1 + tilt) - g, 2 * (m2 + tilt) - (2 * (m1 + tilt) - g)];
      const before = angle(sun, 0);
      const after = angle(sun, 3);
      if (Math.abs(after[0] - before[0] - one) > 1e-9 || Math.abs(after[1] - before[1] - two) > 1e-9) throw new Error('p4：两种办法不一致');
      return [one, two];
    });
    if (results.some((r) => Math.abs(r[0] - results[0][0]) + Math.abs(r[1] - results[0][1]) > 1e-9)) throw new Error('p4：和镜子的位置有关');
    const p4 = results[0];

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
