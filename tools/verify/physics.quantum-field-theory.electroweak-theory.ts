// 独立验算 physics.quantum-field-theory.electroweak-theory 的 p1–p4（简单题、中等题）。
// 第 1 题不用「G_F 只看 v」：由 g、g′、v 排出四种规范粒子的质量平方矩阵，数值求本征值得 m_W，
//   再由交换一个很重的 W 的振幅 g²/m_W² 得反应率；乙的世界里反解混合角使 e 不变。
//   太阳的半径用对分从「放热 = 漏光」解出来，不用 1/7 次方；表面温度再用对分从「漏光不变」解出来。
// 第 2 题沿混合角扫描，每个角由 e 定 g、g′，对角化质量矩阵；数出 Z 不到 80 的角占多少，再用对分定两头，不用反正弦。
// 第 3 题（2）不用加权平均的公式：数值找让 χ² 最小的那个值，由 χ² 升高 1 得误差，χ² 的最小值开方得倍数。
//   （3）从自旋 1 的矩阵和真空 (0, u, 0) 算三重态给 W、Z 添的质量平方，再对分 u，不用开方的公式。
// 第 4 题用四维动量：对分反中微子的能量，使总的不变质量等于 W 的质量；再由 W 自己的速度和时间变慢算路程。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.electroweak-theory.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

/** 实对称 2×2 矩阵的两个本征值，小的在前。 */
function pair(a: number, b: number, d: number): [number, number] {
  const mean = (a + d) / 2;
  const half = Math.hypot((a - d) / 2, b);
  return [mean - half, mean + half];
}

/** 由 g、g′、v 得 W、Z、光子的质量。标量场谷底取 (0, v/√2)，W³ 和 B 在上面的作用是 −g/2 和 g′/2。 */
function masses(g: number, gp: number, v: number): { w: number; z: number; photon: number } {
  const unit = (v * v) / 4;
  const [low, high] = pair(unit * g * g, -unit * g * gp, unit * gp * gp);
  return { w: Math.sqrt(unit * g * g), z: Math.sqrt(high), photon: Math.sqrt(Math.max(0, low)) };
}

/** 光子耦合的强弱：和零质量的组合配对的那一份。1/e² = 1/g² + 1/g′²。 */
const charge = (g: number, gp: number): number => 1 / Math.sqrt(1 / (g * g) + 1 / (gp * gp));

function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  const sign = Math.sign(f(a));
  for (let i = 0; i < 200; i++) {
    const mid = (a + b) / 2;
    if (Math.sign(f(mid)) === sign) a = mid;
    else b = mid;
  }
  return (a + b) / 2;
}

/** 三分法找单谷函数的最低点。 */
function lowest(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 300; i++) {
    const p = a + (b - a) / 3;
    const q = b - (b - a) / 3;
    if (f(p) < f(q)) b = q;
    else a = p;
  }
  return (a + b) / 2;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.electroweak-theory',
  notes: {
    p1: '16、1、0.6730、4735。乙的世界里 sinθ_W 从 0.481 变成 0.962，还不到 1，所以办得到；g 减得再多一点（到 0.48 倍以下）e 就保不住了。照题面填 0.673、4730 判对；第一个数填 4（只算 G_F）、第二个填 1/16 判错；第三个数填 1.49（半径）判错；当成每立方米的热、又多乘体积，得 0.5，错。',
    p2: '21.25 度（34.375 到 55.625）。填 21.2、21.3 都判对；只量到 45 度的一半 10.6 判错。Z 最轻 74.56，28.7 度那里（sin² = 0.2312）是 88.43，和题解一致。',
    p3: '5.843、34.81、5.176。第三个数忘了 4 倍（把 4u² 当 u²）得 10.35，错。',
    p4: '0.2388（10¹² eV）、80.24 GeV、7.224（10⁻¹² m）。第三个数若不用 6.3×10¹⁵ eV、改由 80.4 GeV 反推共振能量，得 7.253。',
  },
  compute() {
    // p1
    const v = 246.22;
    const e = Math.sqrt((4 * Math.PI) / 137.036);
    const sin = Math.sqrt(0.2312);
    const g = e / sin;
    const gp = e / Math.sqrt(1 - 0.2312);
    const speed = (gg: number, ggp: number, vv: number): number => {
      const m = masses(gg, ggp, vv);
      check(m.photon < 1e-5, 'p1：有一种没有质量');
      return (gg ** 2 / m.w ** 2) ** 2;
    };
    const now = speed(g, gp, v);
    const first = speed(g, gp, v / 2) / now;
    const newGp = bisect((x) => charge(g / 2, x) - e, 0.01, 1000);
    agree(charge(g / 2, newGp), e, 'p1：乙的 e 不变', 1e-9);
    agree(masses(g / 2, newGp, v).w, masses(g, gp, v).w / 2, 'p1：乙的 W 减半', 1e-9);
    agree(masses(g, gp, v / 2).w, masses(g, gp, v).w / 2, 'p1：甲的 W 减半', 1e-9);
    const second = speed(g / 2, newGp, v) / now;
    const radius = bisect((r) => first * r ** -3 * (1 / r) ** 4 - 1, 0.1, 10);
    const surface = bisect((t) => radius ** 2 * (t / 5772) ** 4 - 1, 1000, 10000);

    // p2
    const at = (theta: number): { w: number; z: number } => masses(e / Math.sin(theta), e / Math.cos(theta), v);
    const right = Math.PI / 2;
    const best = lowest((t) => at(t).z, 0.05, right - 0.05);
    agree(at(best).z, e * v, 'p2：Z 最轻是 ev', 1e-9);
    check(Math.abs(at(best).z - 74.56) < 0.005, 'p2：Z 最轻 74.56');
    const from = bisect((t) => at(t).z - 80, 0.05, best);
    const to = bisect((t) => at(t).z - 80, best, right - 0.05);
    const width = ((to - from) * 180) / Math.PI;
    let light = 0;
    const steps = 90000;
    for (let i = 0; i < steps; i++) if (at((right * (i + 0.5)) / steps).z < 80) light++;
    check(Math.abs((light / steps) * 90 - width) < 0.003, 'p2：逐个角数出来的宽度一样');
    check(Math.abs(at(Math.asin(sin)).z - 88.43) < 0.01, 'p2：老天挑的角，Z 约 88.4');

    // p3
    const data: [number, number][] = [[80433.5, 9.4], [80362.5, 7.7]];
    const chi = (x: number): number => data.reduce((s, [m, d]) => s + ((x - m) / d) ** 2, 0);
    const mean = lowest(chi, 80300, 80500);
    const least = chi(mean);
    const spread = bisect((x) => chi(mean + x) - least - 1, 0, 100);
    const apart = Math.sqrt(least);
    // 三重态：T₁、T₂、T₃ 作用在 (0, u, 0) 上，实标量场的质量项是 ½|gW^aT_a φ|²，质量平方是 g²|T_a φ|²
    const r = Math.SQRT1_2;
    const generators = [
      [[0, r, 0], [r, 0, r], [0, r, 0]],
      [[0, -r, 0], [r, 0, -r], [0, r, 0]], // T₂ 差一个 i，不改模
      [[1, 0, 0], [0, 0, 0], [0, 0, -1]],
    ];
    const extra = (u: number): number[] =>
      generators.map((t) => t.reduce((sum, row) => sum + (row[1]! * u) ** 2, 0));
    check(extra(1)[2] === 0, 'p3：三重态不给 W³ 添重，所以 Z 不变');
    agree(extra(1)[0]!, extra(1)[1]!, 'p3：W¹、W² 添得一样多', 1e-12);
    const coupling = (2 * 80.3625) / v;
    const heavier = (u: number): number => Math.sqrt(masses(coupling, 0.35, v).w ** 2 + coupling ** 2 * extra(u)[0]!);
    const vev = bisect((u) => heavier(u) - 80.4335, 0, 50);

    // p4，单位 GeV
    const me = 0.511e-3;
    // 总的不变质量平方里去掉电子自己的质量平方。留着它，三个数只在第六、七位上变
    const invariant = (energy: number): number => Math.sqrt((energy + me) ** 2 - energy ** 2 - me ** 2);
    const kaon = bisect((x) => invariant(x) - 0.494, 1e-3, 1e6);
    agree(kaon, (0.494 ** 2 - me ** 2) / (2 * me), 'p4：留不留电子质量的平方，差百万分之一', 1e-5);
    const energy = 6.3e6;
    const w = invariant(energy);
    const flight = (E: number): number => {
      const p = Math.sqrt(E * E - 80.4 ** 2);
      return (p / E) * (E / 80.4) * (1.973e-16 / 2.14); // 速度 × 变慢的倍数 × 寿命
    };
    const path = flight(energy) * 1e12;
    const path2 = flight(80.4 ** 2 / (2 * me)) * 1e12;
    check(Math.abs(path2 / path - 1) < 5e-3, 'p4：两种取法差不到千分之五');

    return {
      p1: { type: 'tuple', value: [first, second, 1 / radius, surface] },
      p2: { type: 'number', value: width },
      p3: { type: 'tuple', value: [apart, spread * apart, vev] },
      p4: { type: 'tuple', value: [kaon * 1e9 / 1e12, w, path] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
