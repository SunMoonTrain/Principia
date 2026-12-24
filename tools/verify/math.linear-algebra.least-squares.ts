// 独立验算 math.linear-algebra.least-squares 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.least-squares.ts
// 解法方程 AᵀAx = Aᵀb；再直接按定义核对：随机挪动解，误差的平方和都不更小，残差和各列正交。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, dot, matMul, matVec, norm, rng, solve, sub, transpose, type Mat, type Vec } from './math.linear-algebra._la.ts';

/** 解法方程，再核对它确实让 |Ax − b| 最小、残差和各列正交。 */
function leastSquares(A: Mat, b: Vec, rand: () => number): Vec {
  const At = transpose(A);
  const x = solve(matMul(At, A), matVec(At, b));
  const sse = (y: Vec): number => norm(sub(matVec(A, y), b)) ** 2;
  for (let t = 0; t < 200; t++) {
    const y = x.map((xi) => xi + (rand() - 0.5) * 2);
    if (sse(y) < sse(x) - 1e-12) throw new Error('找到误差更小的解');
  }
  const r = sub(b, matVec(A, x));
  for (const col of At) if (Math.abs(dot(col, r)) > 1e-10) throw new Error('残差和某一列不正交');
  return x;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.least-squares',
  notes: {
    p1: '直接把 (c − 2)² + (c − 3)² + (c − 7)² 当作 c 的函数，用黄金分割法在 [−10, 10] 上求最小值点。',
    p2: '每个选项当作四枚钉子的高度，作拟合直线：真能当残差的，拟合直线就是 y = 0，残差是它自己。另一种办法直接查合力和绕 t = 0 的力矩是不是 0。',
    p3: '以 sin²φ 为横坐标解法方程（含随机挪动的核对），求 3c₀/c₁；再用「斜率 = 协方差 / 方差、过平均点」算一遍；纬度直接算 sin²φ 再做一遍，核对四舍五入仍是同一个整数。',
    p4: '同 p3：解法方程，核对没有更好的解、残差和两列正交。',
  },
  compute() {
    const rand = rng(31);

    // p1
    const p1 = argMin((c) => (c - 2) ** 2 + (c - 3) ** 2 + (c - 7) ** 2, -10, 10);

    // p2
    const t2 = [0, 1, 2, 4];
    const pulls = [
      [1, -1, 1, -1],
      [3, -4, 0, 1],
      [0, -2, 1, 0],
      [-3, 1, 1, 1],
      [-1, 2, -1, 0],
    ];
    const p2 = pulls.flatMap((f, i) => {
      const asResidual = norm(leastSquares(t2.map((t) => [1, t]), f, rand)) < 1e-10;
      const balanced = f.reduce((a, b) => a + b, 0) === 0 && dot(f, t2) === 0;
      if (asResidual !== balanced) throw new Error('p2：两种办法不一致');
      return asResidual ? [i + 1] : [];
    });

    // p3
    const len = [56751, 57037, 56979, 57074, 57422];
    const s2 = [0, 0.301, 0.465, 0.576, 0.839];
    // 减去 56700 再解，免得随机挪动时舍入误差太大。
    const flat = (t: number[]): number => {
      const [c0, c1] = leastSquares(t.map((x) => [1, x]), len.map((y) => y - 56700), rand);
      return (3 * (c0 + 56700)) / c1;
    };
    const p3 = flat(s2);
    const tm = s2.reduce((a, b) => a + b, 0) / 5;
    const ym = len.reduce((a, b) => a + b, 0) / 5;
    const slope = s2.reduce((a, t, i) => a + (t - tm) * (len[i] - ym), 0) / s2.reduce((a, t) => a + (t - tm) ** 2, 0);
    if (Math.abs((3 * (ym - slope * tm)) / slope - p3) > 1e-6) throw new Error('p3：两种办法不一致');
    const exact = [0, 33 + 18 / 60, 42 + 59 / 60, 49 + 23 / 60, 66 + 19 / 60].map((d) => Math.sin((d * Math.PI) / 180) ** 2);
    if (exact.some((x, i) => Math.abs(x - s2[i]) > 0.00051)) throw new Error('p3：sin² 抄错了');
    if (Math.round(flat(exact)) !== Math.round(p3)) throw new Error('p3：整数靠不住');

    // p4
    const p4 = leastSquares(
      [
        [1, 1],
        [1, -1],
        [2, 1],
      ],
      [2, 0, 4],
      rand,
    );

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
