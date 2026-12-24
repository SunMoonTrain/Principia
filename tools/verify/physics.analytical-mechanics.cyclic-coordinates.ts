// 独立验算 physics.analytical-mechanics.cyclic-coordinates 的 p1–p4（简单题、中等题）。
// 拉格朗日量都由各质点的直角坐标数值地算出（T 用惯性系里的速度），广义动量、∂L/∂q 用数值求导；
// 需要运动过程的按达朗贝尔原理数值解、RK4 积分，再和手推的守恒量结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.cyclic-coordinates.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  chosen,
  derivative,
  integrateTo,
  integrateUntil,
  lagrangian,
  partial,
  random,
  systemDerivative,
  velocities,
  type System,
  type Vec,
} from './physics.analytical-mechanics._mech.ts';

const g = 9.8;
const rnd = random(42);

/** 在几个随机状态上（n 个广义坐标），L 对第 k 个坐标的偏导数是否都为零。 */
function isCyclic(sys: System, n: number, k: number): boolean {
  return Array.from({ length: 5 }, () => {
    const q = Array.from({ length: n }, () => 3 * rnd() + 0.5);
    const qd = Array.from({ length: n }, () => 2 * rnd() - 1);
    return Math.abs(partial((x) => lagrangian(sys, x, qd, 0), q, k));
  }).every((d) => d < 1e-8);
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.cyclic-coordinates',
  notes: {
    p1: '每个轮圈用 24 个质点代替，位置由车的位置 x 按不打滑给出，推力写成势能 −Fx，按达朗贝尔原理从静止积分同样长的时间，割线法求乙要减多少才和甲一样快；再用数值求导的 p_x（两辆车相等）和 2 × 0.50 核对。',
    p2: '势能取 −k/r 加各种不圆的项，按达朗贝尔原理积分倾角约 65° 的轨道，看绕地轴的角动量变不变：A 只有赤道鼓包（同时核对轨道平面真的向西转）；B 加南北不对称的一项；C 加跟着地球转的压扁的赤道；E 加一个绕行的月亮。另外数值地看 ∂L/∂φ 是不是零，两种判法要一致。D 在只有鼓包的轨道上找离地心更近而 φ̇ 更小的一对时刻。',
    p3: '在直角坐标里按 −(g/R)(x, y) 用 RK4 积分石头的运动，找第一次 ṙ = 0 时到地心的距离；再用守恒量推出的 Rω√(R/g) 核对。',
    p4: '斜面 (X, 0)、滑块 (X + s cosα, −s sinα)，按达朗贝尔原理从静止积分到 s = 1 m，读出 X。',
  },
  compute() {
    // p1：轮边原来一共 2.0 kg（两个轮子），其余连人 80 kg；答案和这两个数、轮半径、推力、时间都无关，各取两组
    const spokes = 24;
    const bike = (rest: number, rim: number, wheelR: number, push: number): System => ({
      masses: [rest, ...Array.from({ length: 2 * spokes }, () => rim / 2 / spokes)],
      positions: ([x]) => [
        [x, 1],
        ...[0, 1].flatMap((axle) =>
          Array.from({ length: spokes }, (_, i) => {
            const a = (2 * Math.PI * i) / spokes - x / wheelR; // 往前滚，顺时针转
            return [x + axle + wheelR * Math.cos(a), wheelR + wheelR * Math.sin(a)];
          }),
        ),
      ],
      potential: ([x]) => -push * x,
    });
    const cuts = [
      [80, 2, 0.34, 30, 2],
      [62, 3.1, 0.31, 55, 1.4],
    ].map(([rest, rim, wheelR, push, time]) => {
      const speed = (sys: System): number => integrateTo(systemDerivative(sys), [0, 0], 0, time, time / 20)[1];
      const target = speed(bike(rest, rim - 0.5, wheelR, push));
      const gap = (cut: number): number => speed(bike(rest - cut, rim, wheelR, push)) - target;
      let [a, b] = [0.2, 2];
      for (let i = 0; i < 6 && Math.abs(gap(b) - gap(a)) > 1e-12; i++) [a, b] = [b, b - (gap(b) * (b - a)) / (gap(b) - gap(a))];
      // 最后的 p_x：两辆车相等，都是推力乘时间
      const px = (sys: System): number => derivative((s) => lagrangian(sys, [0.3], [target + s], 0), 0);
      agree(px(bike(rest, rim - 0.5, wheelR, push)), push * time, 'p1 甲的 p_x', 1e-6);
      agree(px(bike(rest - b, rim, wheelR, push)), push * time, 'p1 乙的 p_x', 1e-6);
      return agree(b, 2 * 0.5, 'p1 乙要减的质量', 1e-6);
    });
    const p1 = agree(cuts[0], cuts[1], 'p1 两组数', 1e-6);

    // p2：r、θ、φ；单位取成 GM = 1、轨道大小约 1，各项都取得比真的大，好让变化明显
    type Extra = (r: number, th: number, ph: number, t: number) => number;
    const around = (...extras: Extra[]): System => ({
      masses: [1],
      positions: ([r, th, ph]) => [
        [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)],
      ],
      potential: ([r, th, ph], t) => extras.reduce((s, e) => s + e(r, th, ph, t), -1 / r),
    });
    const bulge: Extra = (r, th) => (5e-3 * (3 * Math.cos(th) ** 2 - 1)) / r ** 3;
    const pear: Extra = (r, th) => (5e-3 * (5 * Math.cos(th) ** 3 - 3 * Math.cos(th))) / r ** 4;
    const squashed: Extra = (r, th, ph, t) => (-5e-3 * Math.sin(th) ** 2 * Math.cos(2 * (ph - 0.06 * t))) / r ** 3;
    // 月亮在距离 8 处慢慢绕行；地心也被它拉着走，所以减去地心处的那一份
    const moon: Extra = (r, th, ph, t) => {
      const cosAngle = Math.sin(th) * Math.cos(ph - 0.05 * t);
      return -0.5 * (1 / Math.sqrt(r * r + 64 - 16 * r * cosAngle) - (r * cosAngle) / 64);
    };
    const incl = (65 * Math.PI) / 180;
    const v0 = 1.05; // 从赤道上近地点出发，速度和赤道面成 65°
    interface Sample { r: number; phDot: number; Lz: number; node: number }
    const fly = (sys: System, steps: number): Sample[] => {
      const f2 = systemDerivative(sys);
      const samples: Sample[] = [];
      let y2: Vec = [1, Math.PI / 2, 0.4, 0, -v0 * Math.sin(incl), v0 * Math.cos(incl)];
      for (let i = 0; i < steps; i++) {
        const q = y2.slice(0, 3);
        const qd = y2.slice(3);
        const [x, y, z] = sys.positions(q, 0)[0];
        const [vx, vy, vz] = velocities(sys, q, qd, 0);
        samples.push({ r: q[0], phDot: qd[2], Lz: x * vy - y * vx, node: Math.atan2(y * vz - z * vy, x * vz - z * vx) });
        y2 = Array.from(integrateTo(f2, y2, 0.03 * i, 0.03 * (i + 1), 0.005));
      }
      return samples;
    };
    const changes = (sys: System, path: Sample[]): boolean => {
      const byOrbit = Math.max(...path.map((o) => Math.abs(o.Lz - path[0].Lz))) > 1e-5;
      if (byOrbit === isCyclic(sys, 3, 2)) throw new Error('p2：轨道和 ∂L/∂φ 两种判法不一致');
      return byOrbit;
    };
    const orbit = fly(around(bulge), 700);
    const nodeShift = orbit[orbit.length - 1].node - orbit[0].node;
    if (!(nodeShift < -0.02)) throw new Error(`p2：轨道平面没有向西转（${nodeShift}）`);
    const added = (extra: Extra): boolean => {
      const sys = around(bulge, extra);
      return changes(sys, fly(sys, 250));
    };
    const p2 = chosen([
      changes(around(bulge), orbit),
      added(pear),
      added(squashed),
      !orbit.some((a) => orbit.some((b) => a.r < b.r - 0.02 && a.phDot < b.phDot - 0.02)),
      added(moon),
    ]);

    // p3：直角坐标（以地球半径为长度单位）里直接积分
    const Rkm = 6370;
    const spin = 7.29e-5;
    const k3 = g / (Rkm * 1000);
    const fall = integrateUntil(
      (_t, s, out) => {
        out[0] = s[2];
        out[1] = s[3];
        out[2] = -k3 * s[0];
        out[3] = -k3 * s[1];
      },
      [1, 0, 0, spin],
      0,
      1,
      5000,
      (_t, s) => s[0] * s[2] + s[1] * s[3],
    )!;
    const p3 = agree(Math.hypot(fall.y[0], fall.y[1]) * Rkm, Rkm * spin * Math.sqrt((Rkm * 1000) / g), 'p3 离地心最近');

    // p4：M = 3m、α = π/3，从静止释放，滑块沿斜面滑下 1 m
    const a4 = Math.PI / 3;
    const wedge4: System = {
      masses: [3, 1],
      positions: ([X, s]) => [
        [X, 0],
        [X + s * Math.cos(a4), -s * Math.sin(a4)],
      ],
      potential: ([, s]) => -g * s * Math.sin(a4),
    };
    const hit = integrateUntil(systemDerivative(wedge4), [0, 0, 0, 0], 0, 1e-3, 10, (_t, yy) => yy[1] - 1)!;
    const p4 = agree(Math.abs(hit.y[0]), (1 * Math.cos(a4)) / (3 + 1), 'p4 斜面移动的距离');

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
