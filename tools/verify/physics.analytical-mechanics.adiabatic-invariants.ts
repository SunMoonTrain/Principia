// 独立验算 physics.analytical-mechanics.adiabatic-invariants 的 p1–p4（简单题、中等题）。
// 直接模拟参数变化的过程：缓慢变化的那几题，参数按 tanh 平滑地从初值变到终值（_hamilton.ts 的 ramp，ε = 0.02 或 0.05），
// 运动按正则方程（偏导数数值求）或牛顿定律用 RK4 积分；变完以后读出能量、高度，
// 和由作用量变量不变手推的结果核对（容差 1e-5，余下的差是积分误差，步长减半时跟着变小）。
// p1 另外直接积分带电粒子在越来越强的磁场里的运动；p2 逐个模拟五件事，看 I 前后之比。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.adiabatic-invariants.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, integrateTo, integrateUntil } from './physics.analytical-mechanics._mech.ts';
import { canonical, ramp } from './physics.analytical-mechanics._hamilton.ts';

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.adiabatic-invariants',
  notes: {
    p1: '直接按 v̇ = v × B 积分粒子在轴对称磁场 B_z = 1 + z²、B_r = −rz 里的运动（回旋半径约 0.002），从 z = 0 以 30° 出发，读出 v_z 变成零处的磁场，约是 4（容差 1%）；另外把谐振子的 ω 从 1 缓慢变到 4，能量变成 4 倍，和 1/sin²30° 核对。',
    p2: '各取 8 个起始相位，模拟到参数变完，算 I 前后之比，最多偏离不到 2% 才算「几乎不变」。A：摆长比 1 长、短各 0.5%，往外荡时短、往回荡时长，一百个来回。B：摆长在 200 个周期里长 1%（比题里的变化快得多）。C：g = 9.8，67 米在 1 秒里收短 10 米。D：GM 从 4π² 在 10 年里减到一半，半长轴 17.9 AU、离心率 0.967，I_r = GM/√(−2E) − L，飞走的也算变了。E：频率在 440 个周期里升到 2^{1/12} 倍。另外用谐振子的一阶公式算 ln I 最多改变多少，也以 0.02 为界，两种判法核对（D 不是谐振子，只作量级的估计）。',
    p3: '取 g₀ = 1、最大高度 1，g 从 1 缓慢变到 8（ε = 0.02），积分竖直上抛、落地时速度反向，变完读出最大高度 v²/(2g)；和 E^{3/2}/g 不变推出的 8^{−1/3} 核对。',
    p4: '取 m = 1，λ 从 1 缓慢变到 8（ε = 0.02），H = p²/2 + λq⁴，从能量 1 出发积分，变完读出能量；和 E^{3/4}λ^{−1/4} 不变推出的 8^{1/3} 核对。',
  },
  compute() {
    // p1：磁镜，再用缓慢变频的谐振子核对
    const rho = 0.002;
    const v = rho / Math.sin(Math.PI / 6); // 垂直的速率是 ρ，z = 0 处 ω = 1，回旋半径正好是 ρ
    const mirror: Derivative = (_t, s, out) => {
      const B = [-s[0] * s[2], -s[1] * s[2], 1 + s[2] ** 2];
      out[0] = s[3];
      out[1] = s[4];
      out[2] = s[5];
      out[3] = s[4] * B[2] - s[5] * B[1];
      out[4] = s[5] * B[0] - s[3] * B[2];
      out[5] = s[3] * B[1] - s[4] * B[0];
    };
    const turned = integrateUntil(mirror, [rho, 0, 0, 0, -rho, v * Math.cos(Math.PI / 6)], 0, 0.02, 5000, (_t, s) => s[5])!;
    const Bturn = 1 + turned.y[2] ** 2;
    if (Math.abs(Bturn / 4 - 1) > 0.01) throw new Error(`p1 折回处的磁场是 ${Bturn}`);
    const r1 = ramp(1, 4, 0.02);
    const y1 = integrateTo(canonical((q, p, t) => p[0] ** 2 / 2 + 0.5 * r1.lambda(t) ** 2 * q[0] ** 2), [0, Math.sqrt(2)], 0, r1.end, 0.0025);
    const p1 = agree(y1[1] ** 2 / 2 + 0.5 * 16 * y1[0] ** 2, 1 / Math.sin(Math.PI / 6) ** 2, 'p1 能量之比', 1e-5);

    // p2：小角度的摆 θ̇ = J/l²、J̇ = −g l θ，I = E/ω（ml² 当质量、mgl 当劲度系数，m = 1）
    const phases = Array.from({ length: 8 }, (_, i) => (2 * Math.PI * (i + 0.37)) / 8);
    const pendI = (y: ArrayLike<number>, l: number, g: number): number => (y[1] ** 2 / (2 * l * l) + 0.5 * g * l * y[0] ** 2) / Math.sqrt(g / l);
    const pendRatio = (g: number, l: (t: number, y: ArrayLike<number>) => number, lEnd: number, T: number, dt: number): number[] =>
      phases.map((ph) => {
        const l0 = l(0, [0, 0]);
        const y0 = [Math.cos(ph), l0 * l0 * Math.sqrt(g / l0) * Math.sin(ph)];
        const end = integrateTo(
          (t, y, out) => {
            const now = l(t, y);
            out[0] = y[1] / (now * now);
            out[1] = -g * now * y[0];
          },
          y0,
          0,
          T,
          dt,
        );
        return pendI(end, lEnd, g) / pendI(y0, l0, g);
      });
    const swing = pendRatio(1, (_t, y) => (y[0] * y[1] > 0 ? 0.995 : y[0] * y[1] < 0 ? 1.005 : 1), 1, 200 * Math.PI, 0.005);
    const clock = pendRatio(1, (t) => 1 + (0.01 * t) / (400 * Math.PI), 1.01, 400 * Math.PI, 0.01);
    const long = pendRatio(9.8, (t) => 67 - 10 * t, 57, 1, 1e-3);
    const string = phases.map((ph) => {
      const T = 440 * 2 * Math.PI;
      const w = (t: number): number => 1 + ((2 ** (1 / 12) - 1) * t) / T;
      const end = integrateTo(
        (t, y, out) => {
          out[0] = y[1];
          out[1] = -(w(t) ** 2) * y[0];
        },
        [Math.cos(ph), Math.sin(ph)],
        0,
        T,
        0.01,
      );
      return (end[1] ** 2 / 2 + 0.5 * w(T) ** 2 * end[0] ** 2) / w(T) / 0.5;
    });
    const GM = 4 * Math.PI ** 2;
    const a2 = 76 ** (2 / 3);
    const e2 = 0.967;
    const L2 = Math.sqrt(GM * a2 * (1 - e2 * e2));
    const comet: Derivative = (t, y, out) => {
      out[0] = y[1];
      out[1] = (L2 * L2) / y[0] ** 3 - (GM * Math.max(0.5, 1 - t / 20)) / y[0] ** 2;
    };
    const fixed: Derivative = (_t, y, out) => comet(0, y, out);
    const cometI = (y: ArrayLike<number>, gm: number): number => {
      const E = y[1] ** 2 / 2 + (L2 * L2) / (2 * y[0] ** 2) - gm / y[0];
      return E < 0 ? gm / Math.sqrt(-2 * E) - L2 : Infinity;
    };
    const cometRatio = phases.map((_, i) => {
      const y0 = Array.from(integrateTo(fixed, [a2 * (1 - e2), 0], 0, (76 * (i + 0.37)) / 8, 1e-3));
      return cometI(integrateTo(comet, y0, 0, 10, 1e-3), GM / 2) / cometI(y0, GM);
    });
    const steady = (r: number[]): boolean => r.every((x) => Math.abs(x - 1) < 0.02);
    if (!swing.every((x) => x > 5)) throw new Error(`p2 A 的 I 应当一直增大：${swing}`);
    // 另一种判法：谐振子的一阶公式，ln I 最多改变 |∫ e^{2iφ} d ln Z|，摆的 Z ∝ l^{−3/2}，弦的 Z ∝ 1/ω，φ 是走过的相位
    const kick = (lnZ: (t: number) => number, omega: (t: number) => number, T: number): number => {
      const n = 100000;
      let [c, d, phase] = [0, 0, 0];
      for (let i = 0; i < n; i++) {
        const dz = lnZ(((i + 1) * T) / n) - lnZ((i * T) / n);
        phase += (omega(((i + 0.5) * T) / n) * T) / n;
        c += dz * Math.cos(2 * phase);
        d += dz * Math.sin(2 * phase);
      }
      return Math.hypot(c, d);
    };
    const day = 200 * 2 * Math.PI;
    const tuning = 440 * 2 * Math.PI;
    const semitone = (t: number): number => 1 + ((2 ** (1 / 12) - 1) * t) / tuning;
    const kicks = [
      // 每四分之一个来回换一次摆长，四次的改变同号
      kick((t) => -1.5 * Math.log(Math.floor(t / (Math.PI / 2)) % 2 ? 1.005 : 0.995), () => 1, 200 * Math.PI),
      kick((t) => -1.5 * Math.log(1 + (0.01 * t) / day), (t) => (1 + (0.01 * t) / day) ** -0.5, day),
      kick((t) => -1.5 * Math.log(67 - 10 * t), (t) => Math.sqrt(9.8 / (67 - 10 * t)), 1),
      // 彗星不是谐振子，只看走过的相位：十年是 2π·10/76，引力减半
      kick((t) => Math.log(1 - t / 20), () => (2 * Math.PI) / 76, 10),
      kick((t) => -Math.log(semitone(t)), semitone, tuning),
    ];
    const verdicts = [swing, clock, long, cometRatio, string].map(steady);
    kicks.forEach((k, i) => {
      if (k < 0.02 !== verdicts[i]) throw new Error(`p2 第 ${i + 1} 项两种判法不一致：${k}`);
    });
    const p2 = chosen(verdicts);

    // p3：弹跳小球，g 从 1 变到 8，开始时最大高度 1
    const r3 = ramp(1, 8, 0.02);
    const fall: Derivative = (t, y, out) => {
      out[0] = y[1];
      out[1] = -r3.lambda(t);
    };
    let t3 = 0;
    let state = [0, Math.sqrt(2)];
    while (t3 < r3.end) {
      // 先离开地面一小段再找落地，免得把出发点当成一次落地
      const away = integrateTo(fall, state, t3, t3 + 1e-3, 1e-3);
      const hit = integrateUntil(fall, Array.from(away), t3 + 1e-3, 1e-3, r3.end + 100, (_t, y) => y[0])!;
      t3 = hit.t;
      state = [0, -hit.y[1]];
    }
    const p3 = agree(state[1] ** 2 / (2 * 8), 8 ** (-1 / 3), 'p3 最大高度之比', 1e-5);

    // p4：λ 从 1 变到 8，E₀ = 1
    const r4 = ramp(1, 8, 0.02);
    const y4 = integrateTo(canonical((q, p, t) => p[0] ** 2 / 2 + r4.lambda(t) * q[0] ** 4), [0, Math.sqrt(2)], 0, r4.end, 0.005);
    const p4 = agree(y4[1] ** 2 / 2 + 8 * y4[0] ** 4, 8 ** (1 / 3), 'p4 末能量', 1e-5);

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
