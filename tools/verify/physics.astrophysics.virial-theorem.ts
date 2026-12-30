// 独立验算 physics.astrophysics.virial-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.virial-theorem.ts
// 不套讲解的式子：引力势能一层一层加起来；总能量是气体的热加引力势能，热由每一层托住上面各层所需的压强积分得到；
// 收缩的快慢由总能量对半径的数值导数得到；胀缩的周期由气体球一胀一缩的运动方程一步步积分得到。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const G = 6.674e-11;
const M_SUN = 1.989e30;
const R_SUN = 6.957e8;
const L_SUN = 3.828e26;
const YEAR = 3.156e7;
const KB = 1.380649e-23;
const U = 1.66053907e-27;

type Density = (s: number) => number;

interface Ball {
  /** 引力势能（取大小） */
  gravity: number;
  /** 压强对体积的积分 */
  pressure: number;
}

/** 质量 mass、半径 radius 的静止流体球，密度的分布是 shape（自变量是 r/R）；分成 n 层，从外往里积压强。 */
function ball(mass: number, radius: number, shape: Density, n: number): Ball {
  const h = radius / n;
  const vol = Array.from({ length: n }, (_, i) => (4 / 3) * Math.PI * (((i + 1) * h) ** 3 - (i * h) ** 3));
  const raw = vol.map((v, i) => v * shape((i + 0.5) / n));
  const scale = mass / raw.reduce((a, b) => a + b, 0);
  const dm = raw.map((m) => m * scale);
  let inside = mass;
  let above = 0;
  let gravity = 0;
  let pressure = 0;
  for (let i = n - 1; i >= 0; i--) {
    inside -= dm[i];
    const mid = (i + 0.5) * h;
    const here = inside + dm[i] / 2;
    const drop = (G * here * (dm[i] / vol[i]) * h) / mid ** 2;
    pressure += (above + drop / 2) * vol[i];
    above += drop;
    gravity += (G * here * dm[i]) / mid;
  }
  return { gravity, pressure };
}

const flat: Density = () => 1;

/** 均匀球两个积分的系数（以 GM²/R 为单位），用两种层数外推。 */
function uniform(): { gravity: number; pressure: number } {
  const unit = (n: number): Ball => ball(1, 1, flat, n);
  const [a, b] = [unit(2000), unit(4000)];
  return { gravity: (4 * b.gravity - a.gravity) / 3 / G, pressure: (4 * b.pressure - a.pressure) / 3 / G };
}

const BALL = uniform();

/** 平衡的均匀单原子气体球的总能量：每一处单位体积的热是压强的 3/2。 */
function total(mass: number, radius: number): number {
  return (1.5 * BALL.pressure - BALL.gravity) * ((G * mass ** 2) / radius);
}

/** 每秒放出 power 焦耳时，半径每秒缩短多少米（总能量对半径的数值导数）。 */
function shrink(mass: number, radius: number, power: number): number {
  const d = 1e-4 * radius;
  return (power * 2 * d) / (total(mass, radius + d) - total(mass, radius - d));
}

/**
 * 均匀气体球一胀一缩的周期（秒）：表面的一点受引力 GM/R²，绝热时压强的一项按 R 的 −(3γ−2) 次方变，平衡半径处两者相抵。
 * 从偏离 1e-5 处放手，一步步积分，量回到原处的时间。
 */
function period(mass: number, radius: number, gamma = 5 / 3): number {
  const pull = G * mass;
  const push = (r: number): number => (pull / radius ** 2) * (radius / r) ** (3 * gamma - 2);
  const acc = (r: number): number => push(r) - pull / r ** 2;
  const dt = Math.sqrt(radius ** 3 / pull) / 2000;
  let r = radius * (1 + 1e-5);
  let v = 0;
  let t = 0;
  let turns = 0;
  for (;;) {
    const a = acc(r);
    const half = v + (a * dt) / 2;
    const next = r + half * dt;
    const nv = half + (acc(next) * dt) / 2;
    if (v !== 0 && v * nv <= 0) {
      turns++;
      if (turns === 2) return t + (dt * v) / (v - nv);
    }
    r = next;
    v = nv;
    t += dt;
  }
}

/** 离心率 e 的椭圆轨道一整圈里 2K 的平均除以 |U| 的平均，直接积分牛顿方程（步长随距离缩短）。 */
function keplerRatio(e: number): number {
  let [x, y, vx, vy] = [1 - e, 0, 0, Math.sqrt((1 + e) / (1 - e))];
  let [t, twoK, pot] = [0, 0, 0];
  const f = (s: number[]): number[] => {
    const r3 = Math.hypot(s[0], s[1]) ** 3;
    return [s[2], s[3], -s[0] / r3, -s[1] / r3];
  };
  while (t < 2 * Math.PI) {
    const r = Math.hypot(x, y);
    const dt = Math.min(2e-4 * r ** 1.5, 2 * Math.PI - t + 1e-15);
    const s = [x, y, vx, vy];
    const add = (k: number[], c: number): number[] => s.map((q, i) => q + c * k[i]);
    const k1 = f(s);
    const k2 = f(add(k1, dt / 2));
    const k3 = f(add(k2, dt / 2));
    const k4 = f(add(k3, dt));
    const n = s.map((q, i) => q + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    twoK += (dt * (vx ** 2 + vy ** 2 + n[2] ** 2 + n[3] ** 2)) / 2;
    pot += (dt * (1 / r + 1 / Math.hypot(n[0], n[1]))) / 2;
    [x, y, vx, vy] = n;
    t += dt;
  }
  return twoK / pot;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.virial-theorem',
  notes: {
    p1: '均匀单原子气体球的胀缩方程各自积分出两颗星的周期，只取两者之比乘 5.37 天；γ 换成 1.4、1.5 再算，比值不变。',
    p2:
      'A 匀速散开的一团，动能远大于引力势能的大小；B 直接积分离心率 0.967 的椭圆轨道一整圈；C 总能量加一份，解出新的半径，平均温度降低；' +
      'D 铁核、岩石地幔两层密度的球逐层积压强，另用均匀、中心很密两种分布核对；E 照式子估出约四万开，和地球里面的几百到六千开比。',
    p3: '总能量由逐层积分得到，对半径求数值导数。',
    p4: '一年里半径缩短多少由总能量的数值导数得到，周期随半径怎样变由积分胀缩方程得到，指数取 1.5 时和数值差在 1e-5 以内才采用。',
  },
  compute() {
    check(Math.abs(BALL.gravity - 0.6) < 1e-6, '均匀球引力势能的系数 3/5');
    check(Math.abs(3 * BALL.pressure - BALL.gravity) < 1e-6, '压强的积分乘 3 等于引力势能的大小');

    // p1
    const rDelta = 44 * R_SUN;
    const rMira = 370 * R_SUN;
    const ratio = (gamma: number): number => period(M_SUN, rMira, gamma) / period(5 * M_SUN, rDelta, gamma);
    const p1 = 5.37 * ratio(5 / 3);
    check([1.4, 1.5].every((g) => Math.abs((5.37 * ratio(g)) / p1 - 1) < 1e-6), 'p1 比值和绝热指数无关');

    // p2
    // A：蟹状星云，取几个太阳质量、1500 千米每秒、半径 1.7 秒差距
    const crabK = 0.5 * 5 * M_SUN * 1.5e6 ** 2;
    const crabU = (0.6 * G * (5 * M_SUN) ** 2) / (1.7 * 3.086e16);
    const optA = Math.abs((2 * crabK) / crabU - 1) < 0.5;
    check(crabK / crabU > 1e3, 'p2 A 干净地错');
    const optB = Math.abs(keplerRatio(0.967) - 1) < 1e-5;
    // C：总能量抬高百分之一，解出新的平衡半径；平均温度正比于压强的积分
    const before = total(M_SUN, R_SUN);
    let [lo, hi] = [0.5 * R_SUN, 2 * R_SUN];
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2;
      if (total(M_SUN, m) < before + 0.01 * Math.abs(before)) lo = m;
      else hi = m;
    }
    const heat = (r: number): number => BALL.pressure / r;
    const optC = heat(lo) > heat(R_SUN);
    const earthLike: Density = (s) => (s < 0.546 ? 11 : 4.45);
    const peaked: Density = (s) => 1 / (0.01 + s ** 2);
    const optD = [earthLike, flat, peaked].every((shape) => {
      const b = ball(5.97e24, 6.371e6, shape, 20000);
      return Math.abs((3 * b.pressure) / b.gravity - 1) < 1e-4;
    });
    // E：地球的平均原子量约 27，里面的温度从几百到约六千开
    const guess = (G * 5.97e24 * 27 * U) / (5 * KB * 6.371e6);
    const optE = guess / 6000 < 5;
    const p2 = [optA, optB, optC, optD, optE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const century = 100 * YEAR;
    const need = ((shrink(M_SUN, R_SUN, L_SUN) * century) / R_SUN) * 1919;
    const p3 = [need, 2 / need];

    // p4
    const mass = 5 * M_SUN;
    const lost = (shrink(mass, rDelta, 2000 * L_SUN) * YEAR) / rDelta;
    const slope = Math.log(period(mass, rDelta * 1.001) / period(mass, rDelta * 0.999)) / Math.log(1.001 / 0.999);
    check(Math.abs(slope - 1.5) < 1e-5, '周期按半径的 3/2 次方变');
    const p4 = 5.366 * 86400 * 1.5 * lost;
    const finite = 5.366 * 86400 * (1 - (1 - lost) ** 1.5);
    check(Math.abs(finite / p4 - 1) < 1e-3, '缩一年真的短多少，和按快慢算的差不到千分之一');

    if (process.env.VT_DEBUG) console.log({ BALL, p1, guess, crab: crabK / crabU, p3, p4, finite, slope, days: period(5 * M_SUN, rDelta) / 86400 });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
