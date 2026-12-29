// 独立验算 physics.quantum-field-theory.electroweak-theory 的 p1–p4（简单题、中等题）。
// 第 1 题不用「G_F 只看 v」：由 g、g′、v 排出四种规范粒子的质量平方矩阵，数值求本征值得 m_W，
//   再由交换一个很重的 W 的振幅 g²/m_W² 得反应率；乙的世界里反解混合角使 e 不变。
//   太阳的半径用对分从「放热 = 漏光」解出来，不用 1/7 次方。
// 第 2 题沿混合角扫描，每个角由 e 定 g、g′，对角化质量矩阵，找 W、Z 各自的最小值。
// 第 3 题（2）（3）不用加权平均的公式：数值找让 χ² 最小的那个值，由 χ² 升高 1 得误差，χ² 的最小值开方得倍数。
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
    p1: '16、1、1.486。乙的世界里 sinθ_W 从 0.481 变成 0.962，还不到 1，所以办得到；g 减得再多一点（到 0.48 倍以下）e 就保不住了。照题面填 1.49 判对；第一个数填 4（只算 G_F）、第二个填 1/16 判错；第三个数把 7 次方写成 4 次方得 2。',
    p2: '37.28、74.56、52.72 GeV。W 的下界取不到（那要 θ_W = π/2，g′ 无穷大），Z 的取得到（θ_W = 45°）。',
    p3: '5.843、28.51、34.81。',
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

    // p2
    const at = (theta: number): { w: number; z: number } => masses(e / Math.sin(theta), e / Math.cos(theta), v);
    const right = Math.PI / 2;
    const wLeast = at(right - 1e-7).w;
    for (let i = 1; i < 2000; i++) check(at((right * i) / 2000).w > wLeast, 'p2：W 总比下界重');
    const best = lowest((t) => at(t).z, 0.05, right - 0.05);

    // p3
    const data: [number, number][] = [[80433.5, 9.4], [80362.5, 7.7]];
    const chi = (x: number): number => data.reduce((s, [m, d]) => s + ((x - m) / d) ** 2, 0);
    const mean = lowest(chi, 80300, 80500);
    const least = chi(mean);
    const spread = bisect((x) => chi(mean + x) - least - 1, 0, 100);
    const apart = Math.sqrt(least);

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
      p1: { type: 'tuple', value: [first, second, radius] },
      p2: { type: 'tuple', value: [wLeast, at(best).z, at(best).w] },
      p3: { type: 'tuple', value: [apart, mean - 80362.5, spread * apart] },
      p4: { type: 'tuple', value: [kaon * 1e9 / 1e12, w, path] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
