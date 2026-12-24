// 独立验算 math.ode.exact-equations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.exact-equations.ts
// 「恰当」不用判别法 M_y = N_x 判断，而用它的定义的推论：M dx + N dy 沿任何闭合曲线的积分是 0。
// 解初值问题不求势函数，直接对 y′ = −M/N 做数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { rk4Accurate } from './math.ode._numeric.ts';

type Form = { M: (x: number, y: number) => number; N: (x: number, y: number) => number };

/** M dx + N dy 沿圆 (cx + r cos θ, cy + r sin θ) 逆时针积一圈（周期函数用等距求和，收敛极快）。 */
function circulation({ M, N }: Form, cx: number, cy: number, r: number, n = 4000): number {
  let s = 0;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n;
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    s += M(x, y) * (-r * Math.sin(t)) + N(x, y) * (r * Math.cos(t));
  }
  return (s * 2 * Math.PI) / n;
}

const circles: [number, number, number][] = [
  [0.5, 0.3, 1],
  [-2, 1.5, 0.7],
  [3, -1, 2],
  [-0.4, -2.2, 1.3],
];

export const verification: Verification = {
  lesson: 'math.ode.exact-equations',
  notes: {
    p1:
      '恰当用两种办法判。一是 M dx + N dy 沿闭合曲线积分为 0，取 x > 0、y > 0 里的 3 个圆；二是中心差分求偏导数，在 3 个点上核对 M_y = N_x。两种结论要一致。' +
      '有没有对数，看势函数沿坐标方向的增量：从 (1, 1) 出发把一个坐标乘 2，再乘 2，对数的两次增量相等，幂函数的不等。增量由辛普森法积 M 或 N 得到。',
    p2: '四阶龙格-库塔法积 y′ = −(2x + y)/(x + 2y)，从 x = 1 往回积到 0（沿途 x + 2y 不为 0）。',
    p3: '四阶龙格-库塔法积 y′ = −(3xy + y²)/(x² + xy)，从 x = 1 积到 2；不用题目说的积分因子。',
    p4: '整个平面上恰当 ⟺ 沿任何闭合曲线的积分为 0。在 4 个不同的圆上算积分，全是 0 的才选；不是 0 的那些，积分值远大于误差。',
  },
  compute() {
    // p1
    const factors: ((x: number, y: number) => number)[] = [
      (x, y) => 1 / (x * y),
      (x, y) => y / x,
      (x) => 1 / x ** 2,
      (_, y) => 1 / y ** 4,
      (x) => x ** (-4 / 3),
    ];
    const simpson = (f: (t: number) => number, a: number, b: number, n = 2000): number => {
      const h = (b - a) / n;
      let s = f(a) + f(b);
      for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
      return (s * h) / 3;
    };
    /** g 的原函数在 1 → 2 和 2 → 4 上的增量相等（且不为 0），就含对数。 */
    const hasLog = (g: (t: number) => number): boolean => {
      const first = simpson(g, 1, 2);
      return Math.abs(first) > 1e-6 && Math.abs(simpson(g, 2, 4) - first) < 1e-8;
    };
    const p1: number[] = [];
    factors.forEach((mu, i) => {
      const form: Form = { M: (x, y) => -y * mu(x, y), N: (x, y) => 3 * x * mu(x, y) };
      const { M, N } = form;
      const closed = [[2, 2, 1], [3, 1, 0.8], [1.5, 4, 1.2]].every(([cx, cy, r]) => Math.abs(circulation(form, cx, cy, r)) < 1e-7);
      const h = 1e-4;
      const equal = [[1, 2], [3, 0.7], [0.6, 1.4]].every(
        ([x, y]) => Math.abs((M(x, y + h) - M(x, y - h)) / (2 * h) - (N(x + h, y) - N(x - h, y)) / (2 * h)) < 1e-4,
      );
      if (closed !== equal) throw new Error(`p1：选项 ${i + 1} 两种办法判得不一样`);
      if (closed && !hasLog((x) => M(x, 1)) && !hasLog((y) => N(1, y))) p1.push(i + 1);
    });

    // p2、p3
    const p2 = rk4Accurate((x, y) => -(2 * x + y) / (x + 2 * y), 1, 1, 0);
    const p3 = rk4Accurate((x, y) => -(3 * x * y + y * y) / (x * x + x * y), 1, 1, 2);

    // p4
    const options: Form[] = [
      { M: (x, y) => y * Math.cos(x) + 2 * x, N: (x) => Math.sin(x) },
      { M: (x, y) => x * x * y, N: (x, y) => x * y * y },
      { M: (_, y) => Math.exp(y), N: (x, y) => x * Math.exp(y) + 2 * y },
      { M: (_, y) => 1 + 2 * y, N: (x) => x + 1 },
    ];
    const p4: number[] = [];
    options.forEach((form, i) => {
      const values = circles.map(([cx, cy, r]) => Math.abs(circulation(form, cx, cy, r)));
      if (values.every((v) => v < 1e-8)) p4.push(i + 1);
      else if (values.every((v) => v < 1e-3)) throw new Error(`p4：选项 ${i + 1} 的积分很小却不为 0，分不清`);
    });

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
