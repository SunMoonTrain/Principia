// 独立验算 math.ode.eigen-solutions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.eigen-solutions.ts
// 不用特征值写通解：p1 用活度平衡和数值积分两种办法，p3 数值积分，p4 对 det(A − λI) 数值求根。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, det, rk4VecAccurate, solveLinear } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.eigen-solutions',
  notes: {
    p1:
      '设铀的半衰期是 T，比 r = x₂/x₁ 满足 r′ = λ₁ − (λ₂ − λ₁)r，令 r′ = 0 对 T 二分，使不变的比等于 3.6×10⁻⁷。' +
      '再把算出的 T 代回方程组，从没有镭开始隐式地积 10 万年，核对比确实稳定在 3.6×10⁻⁷。',
    p2: '解 c₁(1, 1) + c₂(1, −2) = (2, −1)，代进通解的第一个分量，t = ln 2。',
    p3: '四阶龙格-库塔法积 x₁′ = −3x₁ + x₂、x₂′ = x₁ − 3x₂，从 (0; 2, 0) 积到 1。',
    p4: '用高斯消元算 det(A − λI)，在 [−10, 10] 上粗扫变号再二分，求出全部实根（三个，正好是三阶多项式的全部根）。',
  },
  compute() {
    // p1
    const s1 = 3.6e-7;
    const l2 = Math.log(2) / 1600;
    const T1 = bisect((T) => Math.log(2) / T - (l2 - Math.log(2) / T) * s1, 1e8, 1e11, 200);
    {
      const l1 = Math.log(2) / T1;
      let [u, r] = [1, 0];
      const h = 1;
      for (let i = 0; i < 100_000; i++) {
        // 梯形法：每步解一次线性方程
        const u1 = (u * (1 - (h * l1) / 2)) / (1 + (h * l1) / 2);
        r = (r * (1 - (h * l2) / 2) + (h * l1 * (u + u1)) / 2) / (1 + (h * l2) / 2);
        u = u1;
      }
      if (Math.abs(r / u / s1 - 1) > 1e-6) throw new Error('p1：积分出来的比不是 3.6e-7');
    }

    // p2
    const [c1, c2] = solveLinear(
      [
        [1, 1],
        [1, -2],
      ],
      [2, -1],
    );
    const t2 = Math.log(2);
    const p2 = c1 * Math.exp(t2) + c2 * Math.exp(-2 * t2);

    // p3
    const p3 = rk4VecAccurate((_, [a, b]) => [-3 * a + b, a - 3 * b], 0, [2, 0], 1)[0];

    // p4
    const A4 = [
      [0, 1, 0],
      [0, 0, 1],
      [6, -11, 6],
    ];
    const charPoly = (l: number): number => det(A4.map((row, i) => row.map((a, j) => (i === j ? a - l : a))));
    const p4 = rootsOf(charPoly, -10.0123, 9.9871, 4000);
    if (p4.length !== 3) throw new Error('p4：实根不是三个');

    return {
      p1: { type: 'number', value: T1 / 1e8 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'set', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
