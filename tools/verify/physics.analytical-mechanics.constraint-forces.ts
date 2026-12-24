// 独立验算 physics.analytical-mechanics.constraint-forces 的 p1–p4（简单题、中等题）。
// 约束力都在直角坐标里配乘子数值地解（不用讲解里的极坐标公式），需要运动过程的用 RK4 积分，
// 约束力变号的时刻用事件定位（对那一步的步长二分）求出；再和手推的公式核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.constraint-forces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  chosen,
  constrained,
  constrainedDerivative,
  dot,
  integrateTo,
  integrateUntil,
  type ConstrainedSystem,
} from './physics.analytical-mechanics._mech.ts';

const g = 9.8;

/** 半径 1、圆心在原点的光滑圆环（或圆柱面）上，受重力的质点。 */
const ring = (mass: number): ConstrainedSystem => ({
  masses: [mass, mass],
  force: () => [0, -mass * g],
  constraints: [(x) => x[0] * x[0] + x[1] * x[1] - 1],
});

/** 约束力沿半径向外的分量。 */
function outwardForce(sys: ConstrainedSystem, y: Float64Array): number {
  const x = [y[0], y[1]];
  const r = constrained(sys, x, [y[2], y[3]], 0)!;
  return dot(r.constraintForces[0], x) / Math.hypot(x[0], x[1]);
}

/** 二分到 1e-7 就够（每次求值要积分一遍）。 */
function bisectCoarse(f: (x: number) => number, lo: number, hi: number): number {
  const s = Math.sign(f(lo));
  while (hi - lo > 1e-7) {
    const mid = (lo + hi) / 2;
    if (Math.sign(f(mid)) === s) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.constraint-forces',
  notes: {
    p1: '直角坐标里配乘子、RK4 积分一瓶水的摆动，二分摆角让最小拉力是重力的 0.80 倍，读出整个来回里最大的拉力；再用 3 − 2 × 0.80 核对。',
    p2: '两块的位置配乘子（约束 x1 + x2 − l = 0）数值地解，由两块的加速度反推每段绳子的拉力，和 (m1 + m2)g 比，并看两个方程右边的乘子项同不同号、滑轮受的力是不是 −2λ；几组质量都算。',
    p3: '直角坐标里配乘子、RK4 积分珠子从环顶附近滑下，记下两颗珠子对圆环向上的合力的最大值，由它求 m/M；再在 cosθ 上细分格点，直接取 2(2 − 3u)u 的最大值核对。',
    p4: '同上，质点从球顶以 v0² = gR/2 出发，定位球面向外的推力减到零的时刻，读出 cosθ。',
  },
  compute() {
    // p1：m = 1、l = 1，从 θ0 处由静止放开；拉力以 mg 为单位
    const swing = (th0: number): { min: number; max: number } => {
      const sys = ring(1);
      const f = constrainedDerivative(sys);
      let y: Float64Array = Float64Array.from([Math.sin(th0), -Math.cos(th0), 0, 0]);
      let min = Infinity;
      let max = -Infinity;
      for (let i = 0; i <= 300; i++) {
        const pull = -outwardForce(sys, y) / g;
        min = Math.min(min, pull);
        max = Math.max(max, pull);
        y = integrateTo(f, Array.from(y), 0, 0.01, 2.5e-3);
      }
      return { min, max };
    };
    const amplitude = bisectCoarse((th) => swing(th).min - 0.8, 0.2, 1.2);
    // 最大值取在离散的时刻上，和真正的最大值差在二阶，所以容差放到 1e-4
    const p1 = agree(swing(amplitude).max, 3 - 2 * 0.8, 'p1 最大读数', 1e-4);

    // p2：阿特伍德机，x1、x2 从滑轮向下量，约束 x1 + x2 − l = 0
    const cases = [
      [3, 1],
      [2, 1.9],
      [10, 0.3],
    ].map(([m1, m2]) => {
      const atwood: ConstrainedSystem = { masses: [m1, m2], force: () => [m1 * g, m2 * g], constraints: [(x) => x[0] + x[1] - 2] };
      const r = constrained(atwood, [1, 1], [0, 0], 0)!;
      // 拉力由每一块自己的加速度反推（向下为正：m a = m g − 拉力）
      const pulls = [m1 * (g - r.a[0]), m2 * (g - r.a[1])];
      const onPulley = pulls[0] + pulls[1];
      agree(onPulley, (4 * m1 * m2 * g) / (m1 + m2), 'p2 滑轮受的力');
      const terms = [r.constraintForces[0][0], r.constraintForces[0][1]];
      return {
        change: onPulley - (m1 + m2) * g,
        opposite: terms[0] * terms[1] < 0,
        minusTwoLambda: Math.abs(onPulley + 2 * r.lambda[0]) < 1e-6,
      };
    });
    const p2 = chosen([
      cases.every((c) => Math.abs(c.change) < 1e-9),
      cases.every((c) => c.change > 1e-9),
      cases.every((c) => c.change < -1e-9),
      cases.every((c) => c.opposite),
      cases.every((c) => c.minusTwoLambda),
    ]);

    // p3：R = 1、m = 1，珠子从环顶附近（偏开 1e-3）由静止滑下；两颗对称，向上的合力是一颗的两倍
    const sys3 = ring(1);
    const f3 = constrainedDerivative(sys3);
    let y3: Float64Array = Float64Array.from([Math.sin(1e-3), Math.cos(1e-3), 0, 0]);
    let lift = -Infinity;
    for (let i = 0; i < 6000 && y3[1] > -0.9; i++) {
      y3 = integrateTo(f3, Array.from(y3), 0, 1e-3, 1e-3);
      const r = constrained(sys3, [y3[0], y3[1]], [y3[2], y3[3]], 0)!;
      lift = Math.max(lift, (-2 * r.constraintForces[0][1]) / g);
    }
    let lift2 = -Infinity;
    for (let i = 0; i <= 30000; i++) {
      const u = i / 30000;
      lift2 = Math.max(lift2, 2 * (2 - 3 * u) * u);
    }
    agree(1 / lift2, 3 / 2, 'p3 格点上的最大值');
    const p3 = agree(1 / lift, 3 / 2, 'p3 质量之比', 1e-4);

    // p4：光滑半球（R = 1）顶点出发，v0² = gR/2；θ 从竖直向上量起
    const sys4 = ring(1);
    const hit4 = integrateUntil(constrainedDerivative(sys4), [0, 1, Math.sqrt(g / 2), 0], 0, 1e-3, 5, (_t, y) =>
      outwardForce(sys4, y),
    )!;
    const p4 = agree(hit4.y[1], 5 / 6, 'p4 cosθ');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
