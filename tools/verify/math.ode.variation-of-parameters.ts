// 独立验算 math.ode.variation-of-parameters 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.variation-of-parameters.ts
// p1、p4 直接对运动方程做数值积分，再用 u₁′、u₂′ 的方程组核对；p2 打靶找不倒的起点，再用 u₁′、u₂′ 的方程组核对；p3 数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, d1, rk4Vec, rk4VecAccurate, simpson, solveLinear } from './math.ode._numeric.ts';

/** 在点 x 解 u₁′y₁ + u₂′y₂ = 0、u₁′y₁′ + u₂′y₂′ = g，导数用差分算。 */
function uPrime(y1: (x: number) => number, y2: (x: number) => number, g: (x: number) => number, x: number): number[] {
  return solveLinear(
    [
      [y1(x), y2(x)],
      [d1(y1, x, 1e-3), d1(y2, x, 1e-3)],
    ],
    [0, g(x)],
  );
}

export const verification: Verification = {
  lesson: 'math.ode.variation-of-parameters',
  notes: {
    p1: '每种风：从静止用龙格-库塔法积 y″ = −y + g(x) 到 2π，看 (y, y′) 是不是回到 (0, 0)；再由 u₁′、u₂′ 的方程组（逐点消元）积出 u₁、u₂，核对两者说法一致。',
    p2:
      '打靶：从 (a, 0) 出发用龙格-库塔法积 y″ = 4y + g（头 1 秒 g = −100，以后 0），看 10 秒时往前倒还是往后倒，二分 a。' +
      '另由 u₁′、u₂′ 的方程组（逐点消元）积出头 1 秒里 u₁ 减少多少，令 1 秒以后 u₁ = 0，核对 a。',
    p3: '四阶龙格-库塔法积 y″ = −y + sec x，从 (0; 0, 0) 积到 π/4。',
    p4:
      '推一下当作 t = 0.4 处速度的突变 J：由「推过以后按 cos πt、sin πt 展开时 cos πt 的系数是 1.001」定 J，再数值积分到 y 变号，看过零的时刻比 0.5 早多少，乘 86400。' +
      '另把推力换成 [0.4 − ε/2, 0.4 + ε/2] 上的矩形，用 u₁′、u₂′ 的方程组积分，ε 很小时核对。',
  },
  compute() {
    // p1
    const sec = (x: number): number => 1 / Math.cos(x);
    const winds: ((x: number) => number)[] = [Math.cos, () => 1, (x) => x, (x) => 1 + Math.sin(x), (x) => Math.cos(2 * x)];
    const p1: number[] = [];
    winds.forEach((g, i) => {
      const [y, v] = rk4VecAccurate((x, [a, b]) => [b, -a + g(x)], 0, [0, 0], 2 * Math.PI, 4000);
      const still = Math.hypot(y, v) < 1e-6;
      const u = [0, 1].map((k) => simpson((x) => uPrime(Math.cos, Math.sin, g, x)[k], 0, 2 * Math.PI, 2000));
      if (Math.hypot(u[0], u[1]) < 1e-6 !== still) throw new Error('p1：两种办法对不上');
      if (still) p1.push(i + 1);
    });

    // p2
    // 甲：打靶。从 (a, 0) 出发分两段直接积方程，看 10 秒时往前倒还是往后倒，二分 a
    const later = (a: number): number => {
      const atOne = rk4VecAccurate((_, [y, v]) => [v, 4 * y - 100], 0, [a, 0], 1, 1000);
      return rk4VecAccurate((_, [y, v]) => [v, 4 * y], 1, atOne, 10, 4000)[0];
    };
    const p2 = bisect(later, 0, 50);
    // 乙：1 秒以后 u₁ 要是 0。u₁(0) 由 y(0) = a、y′(0) = 0 解出，正比于 a；u₁′ 由方程组逐点消元，再积分
    const grow = (t: number): number => Math.exp(2 * t);
    const decay = (t: number): number => Math.exp(-2 * t);
    const perCm = solveLinear(
      [
        [1, 1],
        [2, -2],
      ],
      [1, 0],
    )[0];
    const drop = simpson((t) => uPrime(grow, decay, () => -100, t)[0], 0, 1, 2000);
    if (Math.abs(-drop / perCm - p2) > 1e-4) throw new Error('p2：两种办法对不上');

    // p3
    const p3 = rk4VecAccurate((x, [y, v]) => [v, -y + sec(x)], 0, [0, 0], Math.PI / 4)[0];

    // p4
    const W = Math.PI;
    const before = [Math.cos(0.4 * W), -W * Math.sin(0.4 * W)];
    // 状态 (y, v) 在 t = 0.4 处按 a·cos πt + b·sin πt 展开的系数
    const coeffs = (y: number, v: number): number[] =>
      solveLinear(
        [
          [Math.cos(0.4 * W), Math.sin(0.4 * W)],
          [-W * Math.sin(0.4 * W), W * Math.cos(0.4 * W)],
        ],
        [y, v],
      );
    // 冲量每增加 1，cos πt 的系数增加多少（线性）
    const slope = coeffs(before[0], before[1] + 1)[0] - 1;
    const J = 0.001 / slope;
    if (J >= 0) throw new Error('p4：推的方向应当和运动方向相同');
    let Y = [before[0], before[1] + J];
    const h = 1e-4;
    let t = 0.4;
    while (Y[0] > 0) {
      const next = rk4Vec((_, [y, v]) => [v, -W * W * y], 0, Y, h, 1);
      if (next[0] <= 0) {
        // 最后不到一步，用牛顿迭代找过零的时刻
        let d = Y[0] / -Y[1];
        for (let k = 0; k < 5; k++) {
          const z = rk4Vec((_, [y, v]) => [v, -W * W * y], 0, Y, d, 1);
          d -= z[0] / z[1];
        }
        t += d;
        break;
      }
      Y = next;
      t += h;
    }
    const p4 = (0.5 - t) * 86400;
    // 核对：短矩形推力，用 u₁′、u₂′ 的方程组
    const eps = 1e-4;
    const du = [0, 1].map((k) =>
      simpson((x) => uPrime((s) => Math.cos(W * s), (s) => Math.sin(W * s), () => 1, x)[k], 0.4 - eps / 2, 0.4 + eps / 2, 20),
    );
    const f = 0.001 / du[0];
    const phase = Math.atan2(-f * du[1], 1.001);
    if (Math.abs((phase / W) * 86400 - p4) > 1e-3) throw new Error('p4：两种办法对不上');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
