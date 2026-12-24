// 独立验算 physics.newtonian-mechanics.rotation-law 的 p1–p4（简单题、中等题）。
// 两套算法：一是转动定律 τ = Iα 的公式；二是 p1 用 RK4 分两段积分 dω/dt = τ/I，p3 用 RK4 积分线轴的转动、看线放出 0.80 m 要多久，
// p4 分别积分钟和小球（各摆各的，不设两者在一条线上），二分出两者始终同步的距离。选择题把杆分成小段，直接算推一下以后各处的速度。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.rotation-law.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, rk4, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.rotation-law',
  notes: {
    p1: '0.20 + 1.5 × 0.20；和取双子座自己的 I = 4.0×10³ kg·m²，先用 RK4 带着 1.5I 积 50 秒，二分出转到每秒 0.20 圈所要的力矩，再用同一个力矩、只剩 I，接着积 50 秒核对。另验换一个 I，结果不变。',
    p2: '杆的质量、长、力、时间都取 1，分成 20000 小段数值求转动惯量，力矩 F·x 除以它得 α。推中间：质心速度 1，手走 1/2；推一头：质心速度 1，没推的那一头速度 −2，手走 2。所以 A 错、B 对、C 错（−2 不是 0）、D 错（没有力矩，α = 0）、E 对。',
    p3: '手的加速度 2g，t = √(2·0.80/2g)；和取 M = 0.30 kg、R = 0.025 m，RK4 积分 dω/dt = MgR/I、放线速度 Rω，到放出 0.80 m 为止核对。',
    p4: 'x = I/(Mh)；和用 RK4 分别积分钟（θ″ = −Mgh sinθ/I）与悬在转轴下 x 处、自由摆的小球（φ″ = −g sinφ/x），都从 40° 放开，二分出 0.5 s 时角度相同的 x 核对，再验 25°、70° 放开、0.9 s 时也同步。',
  },
  compute() {
    // p1（圈每秒）
    const stage = (tau: number, I: number, w0: number) => rk4((_t, _s) => [tau / I], [w0], 0, 50, 1000)[0];
    const afterUndocking = (I: number) => {
      const wUndock = 0.2 * 2 * Math.PI;
      const tau = bisectN((x) => stage(x, 1.5 * I, 0) - wUndock, 0, 1000, 200);
      return stage(tau, I, stage(tau, 1.5 * I, 0)) / (2 * Math.PI);
    };
    check(Math.abs(afterUndocking(3.0e3) - afterUndocking(5.0e3)) < 1e-9, 'p1 结果和转动惯量的大小无关');
    const p1 = agree(afterUndocking(4.0e3), 0.2 + 1.5 * 0.2, 'p1 脱开 50 秒后的转速', 1e-9);

    // p2：x 是离杆中点的距离，推在 +1/2 端或中点
    const n = 20000;
    let Irod = 0;
    for (let i = 0; i < n; i++) Irod += (-0.5 + (i + 0.5) / n) ** 2 / n;
    const push = (at: number) => {
      const alpha = (1 * at) / Irod;
      const aAt = (x: number) => 1 + alpha * x;
      return { vC: aAt(0) * 1, vFar: aAt(-0.5) * 1, hand: 0.5 * aAt(at) * 1, omega: alpha * 1 };
    };
    const jia = push(0);
    const yi = push(0.5);
    const optA = yi.vC < jia.vC - 1e-9;
    const optB = Math.abs(yi.vC - jia.vC) < 1e-9;
    const optC = Math.abs(yi.vFar) < 1e-6;
    const later = rk4((_t, _s) => [0 / Irod], [yi.omega], 0, 10, 100)[0];
    const optD = later < yi.omega - 1e-9;
    const optE = yi.hand > jia.hand + 1e-9;
    check(Math.abs(yi.hand / jia.hand - 4) < 1e-6 && Math.abs(yi.vFar + 2) < 1e-6, 'p2 四倍路程、另一头往后退');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（s）
    const M3 = 0.3;
    const R3 = 0.025;
    const I3 = 0.5 * M3 * R3 * R3;
    const reel = rk4Until((_t, s) => [(M3 * g * R3) / I3, R3 * s[0]], [0, 0], 0, 1e-4, 1e6, (_t, s) => s[1] - 0.8);
    const p3 = agree(reel.t, Math.sqrt((2 * 0.8) / (2 * g)), 'p3 悬停的时间', 1e-9);

    // p4（m）
    const M4 = 2.7e4;
    const h4 = 1.2;
    const I4 = 8.4e4;
    const swing = (k: number, deg0: number, t: number) => rk4((_t, s) => [s[1], -k * Math.sin(s[0])], [(deg0 * Math.PI) / 180, 0], 0, t, 2000)[0];
    const bell = (deg0: number, t: number) => swing((M4 * g * h4) / I4, deg0, t);
    const ball = (x: number, deg0: number, t: number) => swing(g / x, deg0, t);
    const xNum = bisectN((x) => ball(x, 40, 0.5) - bell(40, 0.5), 1, 8, 100);
    check(Math.abs(ball(xNum, 25, 0.9) - bell(25, 0.9)) < 1e-9 && Math.abs(ball(xNum, 70, 0.9) - bell(70, 0.9)) < 1e-9, 'p4 换角度、换时刻仍同步');
    const p4 = agree(xNum, I4 / (M4 * h4), 'p4 小球离转轴的距离', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
