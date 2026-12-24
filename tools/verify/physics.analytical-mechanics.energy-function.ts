// 独立验算 physics.analytical-mechanics.energy-function 的 p1–p4（简单题、中等题）。
// 拉格朗日量由各质点在惯性系里的直角坐标数值地算出，能量函数 h = Σ q̇ ∂L/∂q̇ − L 用数值求导；
// 「守不守恒」直接积分一段运动看 h 变没变；需要运动过程的按达朗贝尔原理数值解、RK4 积分，再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.energy-function.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  along,
  chosen,
  derivative,
  integrateTo,
  integrateUntil,
  kinetic,
  lagrangian,
  systemDerivative,
  type System,
  type Vec,
} from './physics.analytical-mechanics._mech.ts';

const g = 9.8;

/** 能量函数 h = Σ q̇_j ∂L/∂q̇_j − L，L 由质点的直角坐标数值地算出。 */
function energyFunction(sys: System, q: Vec, qd: Vec, t: number): number {
  // Σ q̇_j ∂L/∂q̇_j 就是 L(q, (1+s) q̇) 在 s = 0 处对 s 的导数
  return derivative((s) => lagrangian(sys, q, along(qd, qd, s), t), 0) - lagrangian(sys, q, qd, t);
}

/** 积分一段运动，h 的相对变化。 */
function drift(sys: System, q: Vec, qd: Vec): number {
  const n = q.length;
  const end = integrateTo(systemDerivative(sys), [...q, ...qd], 0, 2, 1e-3);
  const h0 = energyFunction(sys, q, qd, 0);
  const h1 = energyFunction(sys, Array.from(end.subarray(0, n)), Array.from(end.subarray(n)), 2);
  return Math.abs(h1 - h0) / Math.max(1, Math.abs(h0));
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.energy-function',
  notes: {
    p1: '取 GM = ω = 1、木星质量取太阳的 1/1047。对每一组 (E, L_z)，在近日点取位置和速度，换到转动坐标，由质点的直角坐标数值地算 h，和 E − L_z 核对，再看它和 1943 年的差是否不到百分之一。另外从选项 C 的轨道的近日点出发，带着木星的引力积分，贴近木星又离开以后 h 不变，E、L_z 正好变成 1943 年的那两个数上下。',
    p2: '四个系统都由质点的直角坐标写出 L，积分 2 秒，看 h 的变化：固定抛物线和匀速转动的斜铁丝不变，摆长变化的单摆和 V(x, t) 的振子在变。',
    p3: '取 R = 1、ω² = 2g，珠子 (sinθ cos ωt, sinθ sin ωt, −cosθ)，从 θ = 10⁻⁴ 静止出发积分，定位 θ̇ 由正变负的时刻，读出最大的 θ。',
    p4: '珠子 (s cos ωt, s sin ωt)，从 s = 0.1 m 相对静止出发积分到 s = 1 m；铁丝做的功等于惯性系里动能的增加。',
  },
  compute() {
    // p1：GM = 1、木星在 (cos t, sin t)，转动坐标 (x′, y′)，木星停在 (1, 0)
    const rotating = (mu: number): System => ({
      masses: [1],
      positions: ([x, y], t) => [[x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)]],
      potential: ([x, y]) => -1 / Math.hypot(x, y) - mu / Math.hypot(x - 1, y),
    });
    const hOf = (E: number, Lz: number): number => {
      const e = Math.sqrt(1 + 2 * E * Lz * Lz);
      const r = (Lz * Lz) / (1 + e); // 近日点，t = 0 时在 x 轴上
      return agree(energyFunction(rotating(0), [r, 0], [0, Lz / r - r], 0), E - Lz, 'p1 h = E − L_z');
    };
    const h1943 = hOf(-0.65, 0.867);
    const orbits = [
      [-0.65, 0.61],
      [-0.377, 0.867],
      [-0.377, 1.137],
      [-0.42, 0.637],
      [-0.361, 1.143],
    ];
    const p1 = chosen(orbits.map(([E, Lz]) => Math.abs(hOf(E, Lz) / h1943 - 1) < 0.01));
    // 贴近木星的一次：选项 C 的轨道，近日点的方位比木星超前 184°（试出来的）
    const near = rotating(1 / 1047);
    const inertial = (y: ArrayLike<number>): number[] => {
      const [vx, vy] = [y[2] - y[1], y[3] + y[0]];
      return [0.5 * (vx * vx + vy * vy) - 1 / Math.hypot(y[0], y[1]), y[0] * vy - y[1] * vx];
    };
    const [E0, Lz0] = orbits[2];
    const rp = Lz0 ** 2 / (1 + Math.sqrt(1 + 2 * E0 * Lz0 ** 2));
    const phase = (184 * Math.PI) / 180;
    const slip = Lz0 / rp - rp; // 转动坐标里近日点的切向速度
    const start = [rp * Math.cos(phase), rp * Math.sin(phase), -slip * Math.sin(phase), slip * Math.cos(phase)];
    const stop = integrateTo(systemDerivative(near), start, 0, 18, 2.5e-4);
    const h0 = energyFunction(near, start.slice(0, 2), start.slice(2), 0);
    agree(energyFunction(near, [stop[0], stop[1]], [stop[2], stop[3]], 18), h0, 'p1 贴近木星前后的 h', 1e-5);
    const after = inertial(stop);
    if (Math.abs(after[0] + 0.65) > 0.03 || Math.abs(after[1] - 0.867) > 0.03) throw new Error(`p1 贴近木星以后 E、L_z 是 ${after}`);

    // p2：哪些系统的 h 守恒
    const parabola: System = { masses: [1], positions: ([x]) => [[x, 0.8 * x * x]], potential: ([x]) => g * 0.8 * x * x };
    const beta = 0.5;
    const cone: System = {
      masses: [1],
      positions: ([s], t) => [[s * Math.sin(beta) * Math.cos(1.5 * t), s * Math.sin(beta) * Math.sin(1.5 * t), s * Math.cos(beta)]],
      potential: ([s]) => g * s * Math.cos(beta),
    };
    const growing: System = {
      masses: [1],
      positions: ([th], t) => [[(1 + 0.3 * t) * Math.sin(th), -(1 + 0.3 * t) * Math.cos(th)]],
      potential: ([th], t) => -g * (1 + 0.3 * t) * Math.cos(th),
    };
    const pumped: System = {
      masses: [1],
      positions: ([x]) => [[x]],
      potential: ([x], t) => 0.5 * 4 * x * x * Math.cos(1.7 * t) ** 2,
    };
    const p2 = chosen([
      drift(parabola, [0.5], [0.3]) < 1e-8,
      drift(cone, [1.2], [0.4]) < 1e-8,
      drift(growing, [0.6], [0]) < 1e-8,
      drift(pumped, [1], [0]) < 1e-8,
    ]);

    // p3：转动圆环，ω² = 2g/R，从最低点附近静止出发
    const omega = Math.sqrt(2 * g);
    const hoop: System = {
      masses: [1],
      positions: ([th], t) => [[Math.sin(th) * Math.cos(omega * t), Math.sin(th) * Math.sin(omega * t), -Math.cos(th)]],
      potential: ([th]) => -g * Math.cos(th),
    };
    const top = integrateUntil(systemDerivative(hoop), [1e-4, 0], 0, 1e-3, 30, (_t, y) => y[1])!;
    const p3 = agree(top.y[0], Math.PI / 2, 'p3 θmax');

    // p4：ω = 2、m = 0.5，从 s0 = 0.1 相对静止到 s = 1
    const wire: System = { masses: [0.5], positions: ([s], t) => [[s * Math.cos(2 * t), s * Math.sin(2 * t)]] };
    const out = integrateUntil(systemDerivative(wire), [0.1, 0], 0, 1e-3, 10, (_t, y) => y[0] - 1)!;
    const work = kinetic(wire, [out.y[0]], [out.y[1]], out.t) - kinetic(wire, [0.1], [0], 0);
    const p4 = agree(work, 0.5 * 4 * (1 - 0.01), 'p4 功');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
