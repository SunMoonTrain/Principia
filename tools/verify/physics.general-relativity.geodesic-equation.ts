// 独立验算 physics.general-relativity.geodesic-equation 的 p1–p4（简单题、中等题）。
// 不用克里斯托费尔符号和讲解里的分量式：
// p1 退回远处的惯性系，球在那里走直线，换成火箭坐标以后对球的固有时做数值二阶差分；
// p2 逐个情形写出机器的加速度，读数 = |加速度 − 重力加速度|，用数代；
// p3 退回地面系，球在水平方向走直线，再在转动的系里用离心力、科里奥利力积分核一遍；
// p4 不用近似式，用加速火箭度规的准确固有时积分（差只有 10⁻¹⁷ 的量级，写成 q/(1+√(1+q)) 免得丢位），
//    高度 H 用数值找最大；竖直上抛换成惯性系里两个事件之间的直线，固有时是 (2c/α)·sinh(αT/2c)。
// 单独运行：npx tsx tools/verify/physics.general-relativity.geodesic-equation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate, rk4Until } from './physics.newtonian-mechanics._nm.ts';

/** p1：取 c = 1、α = 1。火箭坐标 ρ = 1 + x = √(X² − T²)。返回 |d²x/dτ²|，单位 α。 */
function fallInRocket(n0: number, dxdtau: number, h: number): number {
  const gamma = Math.sqrt(1 + dxdtau * dxdtau); // t = 0 时坐标轴和惯性系重合，U^X = dx/dτ
  const rho = (tau: number): number => {
    const X = n0 + dxdtau * tau;
    const T = gamma * tau;
    return Math.sqrt(X * X - T * T);
  };
  const second = (s: number): number => (rho(s) - 2 * rho(0) + rho(-s)) / (s * s);
  return Math.abs((4 * second(h / 2) - second(h)) / 3);
}

/** p3：返回 [沿 A 点半径往外偏, 往转动反方向偏]，米。 */
function dropInertial(rpm: number, r: number, h: number, g: number): [number, number] {
  const w = (rpm * 2 * Math.PI) / 60;
  const t = Math.sqrt((2 * h) / g);
  const ball = [r, w * r * t];
  const a = [Math.cos(w * t), Math.sin(w * t)];
  const along = ball[0] * a[0] + ball[1] * a[1];
  const forward = -ball[0] * a[1] + ball[1] * a[0];
  return [along - r, -forward];
}

function dropRotating(rpm: number, r: number, h: number, g: number): [number, number] {
  const w = (rpm * 2 * Math.PI) / 60;
  // 状态 x, y, z, vx, vy, vz（跟着房间转的坐标，逆时针）
  const rhs = (_t: number, s: number[]): number[] => [s[3], s[4], s[5], w * w * s[0] + 2 * w * s[4], w * w * s[1] - 2 * w * s[3], -g];
  const e = rk4Until(rhs, [r, 0, h, 0, 0, 0], 0, 1e-4, 100000, (_t, s) => -s[2]);
  return [e.y[0] - r, -e.y[1]];
}

const c = 2.998e8;

/** p4：分段匀速飞到 H、停、落回来，比地面的钟多走多少（准确的度规积分），秒。 */
function threeLegs(H: number, T: number, alpha: number): number {
  const v = (3 * H) / T;
  const excess = (x: number, u: number): number => {
    const e = (alpha * x) / (c * c);
    const q = 2 * e + e * e - (u * u) / (c * c);
    return q / (1 + Math.sqrt(1 + q));
  };
  return 2 * integrate((t) => excess(v * t, v), 0, T / 3, 8, 8) + (excess(H, 0) * T) / 3;
}

/** 三点抛物线内插找最大（函数在最大附近是二次的），逐次缩小。 */
function maximize(f: (x: number) => number, lo: number, hi: number): number {
  let m = (lo + hi) / 2;
  let w = (hi - lo) / 4;
  for (let k = 0; k < 12; k++) {
    const a = f(m - w);
    const b = f(m);
    const d = f(m + w);
    m -= (w * (d - a)) / (2 * (d - 2 * b + a));
    w = Math.max(w / 2, 50);
  }
  return m;
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.geodesic-equation',
  notes: {
    p1: '惯性系里球走直线 X = 5/4 + 3τ/2、T = √13 τ/2（以 c²/α 为单位），ρ = √(X² − T²)，对 τ 数值求二阶导数。',
    p2: '取 g = 9.8：A 加速度 (0,−g)；B 加速度 0；C 加速度等于当地引力加速度；D 斜面倾角取 10°、30°、60°，加速度沿斜面 g·sinθ；E 加速度 0。读数 |a − g| 为零的是 A、C。',
    p3: '地面系里球水平方向走直线 (r, ωrt)，投影到 A 点此刻的半径上；转动系里用离心力、科里奥利力积分到落地再算一遍。',
    p4: '准确的度规积分，H 数值找最大；上抛是惯性系里两事件之间的直线，多走 (2c/α)(sinh u − u)，u = αT/2c。',
  },
  compute() {
    // p1
    const p1 = agree(fallInRocket(1.25, 1.5, 2e-3), fallInRocket(1.25, 1.5, 4e-3), 'p1 两种步长', 1e-8);

    // p2：二维（x 水平，y 竖直向上）
    const g = 9.8;
    const reading = (a: [number, number], field: [number, number]): number => Math.hypot(a[0] - field[0], a[1] - field[1]);
    const down: [number, number] = [0, -g];
    const slope = [10, 30, 60].map((d) => {
      const th = (d * Math.PI) / 180;
      return reading([g * Math.sin(th) * Math.cos(th), -g * Math.sin(th) ** 2], down);
    });
    check(slope.every((r) => r > 1), 'p2 D 三个倾角读数都不是零');
    const sun: [number, number] = [-150, 80]; // 太阳近旁任取一个引力加速度，探测器的加速度就是它
    const p2 = chosen([
      reading(down, down) < 1e-12,
      reading([0, 0], down) < 1e-12,
      reading(sun, sun) < 1e-12,
      slope[1] < 1e-12,
      reading([0, 0], down) < 1e-12,
    ]);

    // p3（厘米）
    const a = dropInertial(10, 1.5, 1.5, 9.8);
    const b = dropRotating(10, 1.5, 1.5, 9.8);
    const p3 = a.map((x, i) => 100 * agree(x, b[i], `p3 第 ${i + 1} 个数，两个参考系`, 1e-8));

    // p4
    const T = 100;
    const H = maximize((h) => threeLegs(h, T, 9.8), 2000, 30000);
    const u = (9.8 * T) / (2 * c);
    const toss = ((2 * c) / 9.8) * (u ** 3 / 6 + u ** 5 / 120);
    const p4 = [H / 1000, threeLegs(H, T, 9.8) / toss];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
