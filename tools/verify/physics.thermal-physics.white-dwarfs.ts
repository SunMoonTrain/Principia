// 独立验算 physics.thermal-physics.white-dwarfs 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.white-dwarfs.ts
// 不靠讲解给的半径、上限的式子：球的引力势能一层一层加起来；电子的能量对动量球做数值积分，动能用完整的 √(p²c²+m²c⁴)−mc²；
// 平衡的半径是总能量对半径的导数的零点；质量的上限是「还找得到平衡处」的最大质量，用二分法找。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const HBAR = 1.054571817e-34;
const C = 2.99792458e8;
const ME = 9.1093837e-31;
const MU = 1.66053907e-27;
const G = 6.6743e-11;
const SUN = 1.98841e30;

interface World {
  g: number;
  me: number;
  /** 每个电子摊到几个核子 */
  nucleons: number;
}
const CARBON: World = { g: G, me: ME, nucleons: 2 };

/** ∫₀¹ f(s) ds，辛普森法。 */
function simpson(f: (s: number) => number, steps = 400): number {
  let sum = f(0) + f(1);
  for (let i = 1; i < steps; i++) sum += (i % 2 ? 4 : 2) * f(i / steps);
  return sum / (3 * steps);
}

/** 均匀球一层一层搬到一起，引力势能是 −c·GM²/R，返回 c。 */
const SHELLS = simpson((s) => s ** 3 * 3 * s ** 2 * (1 / Math.max(s, 1e-300)));

/** 波数平方是 π²(n1²+n2²+n3²) 的立方盒里放 count 个电子（每个空间状态两个），返回最高的波数除以 count^{1/3}。 */
function topWave(count: number): number {
  const cap = Math.ceil(1.35 * ((3 * count) / Math.PI) ** (1 / 3)) + 4;
  const shell = new Float64Array(3 * cap * cap + 1);
  for (let i = 1; i <= cap; i++) for (let j = 1; j <= cap; j++) for (let k = 1; k <= cap; k++) shell[i * i + j * j + k * k] += 2;
  let left = count;
  for (let s = 3; s < cap * cap; s++) {
    left -= shell[s];
    if (left <= 0) return (Math.PI * Math.sqrt(s)) / count ** (1 / 3);
  }
  throw new Error('盒子取得不够大');
}

/** 总能量对半径的导数乘 R，除以电子数。slow 为真时动能取 p²/2m。 */
function slope(w: World, mass: number, radius: number, slow: boolean): number {
  const electrons = mass / (w.nucleons * MU);
  const volume = (4 / 3) * Math.PI * radius ** 3;
  const pF = HBAR * (3 * Math.PI ** 2 * (electrons / volume)) ** (1 / 3);
  // 每个电子的平均动能是 3∫s²ε(s·pF)ds；pF 反比于 R，R·d/dR 就是 −3∫s²·(p·ε′(p))ds
  const squeeze = 3 * simpson((s) => {
    const p = s * pF;
    const pv = slow ? p ** 2 / w.me : (p * C) ** 2 / Math.hypot(p * C, w.me * C ** 2);
    return s ** 2 * pv;
  });
  const pull = (SHELLS * w.g * mass ** 2) / radius / electrons;
  return pull - squeeze;
}

/** 平衡的半径（米）；从 1 米到 10¹⁰ 米找不到就返回 null。 */
function balance(w: World, mass: number, slow: boolean, from = 1): number | null {
  let lo = Math.log(from);
  let hi = Math.log(1e10);
  if (!(slope(w, mass, Math.exp(lo), slow) < 0)) return null; // 压到最小仍往里缩
  check(slope(w, mass, Math.exp(hi), slow) > 0, '摊得很开时往里缩');
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (slope(w, mass, Math.exp(m), slow) < 0) lo = m;
    else hi = m;
  }
  return Math.exp((lo + hi) / 2);
}

/** 还停得住的最大质量（千克）。 */
function limit(w: World): number {
  let [lo, hi] = [0.01 * SUN, 1000 * SUN];
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (balance(w, m, false) !== null) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.white-dwarfs',
  notes: {
    p1: '动能取 p²/2m，两个质量各自数值求总能量最低的半径，再比平均密度。',
    p2:
      'A 在平衡处数值积分动能，和引力势能比（和是引力势能的一半，不是 0）；B 质量 0.05、0.1 与 0.3、0.6 倍太阳质量各比一次半径；' +
      'C、D 改电子质量、改 G 后重新用二分法找上限；E 每个电子摊到的核子数同为 2，三个质量下半径逐个相同（完整的动能）。',
    p3: '最高的波数由立方盒里逐个数状态外推核对，能量用完整的 √(p²c²+m²c⁴)−mc²，照题面给的 ħc、静能算。',
    p4: '两种成分各自用二分法找「1 米以外还有平衡处」的最大质量，再相比；半径取到 1 米时电子的动量是 mc 的百万倍以上，和极限的差远小于 1e-6。',
  },
  compute() {
    check(Math.abs(SHELLS - 0.6) < 1e-9, '均匀球的引力势能系数 3/5');
    const counted = 2 * topWave(3200000) - topWave(400000);
    check(Math.abs(counted / (3 * Math.PI ** 2) ** (1 / 3) - 1) < 1e-3, '数状态得到的费米波数');

    // p1
    const need = (r: number | null): number => {
      if (r === null) throw new Error('没有平衡处');
      return r;
    };
    const density = (m: number): number => m / need(balance(CARBON, m * SUN, true)) ** 3;
    const p1 = density(0.6) / density(0.4);

    // p2
    const radius = need(balance(CARBON, 0.3 * SUN, true));
    const electrons = (0.3 * SUN) / (2 * MU);
    const pF = HBAR * ((3 * Math.PI ** 2 * electrons) / ((4 / 3) * Math.PI * radius ** 3)) ** (1 / 3);
    const kinetic = electrons * 3 * simpson((s) => s ** 2 * ((s * pF) ** 2 / (2 * ME)));
    const gravity = (-SHELLS * G * (0.3 * SUN) ** 2) / radius;
    const optA = Math.abs(kinetic + gravity) < 0.01 * kinetic;
    check(Math.abs(kinetic / -gravity - 0.5) < 1e-6, 'p2 A 干净地错：动能是引力势能大小的一半');
    const half = [0.05, 0.3].map((m) => need(balance(CARBON, 2 * m * SUN, true)) / need(balance(CARBON, m * SUN, true)));
    const optB = half.every((r) => Math.abs(r - 0.5) < 0.01);
    check(half.every((r) => r > 0.75), 'p2 B 干净地错：约 0.794');
    const base = limit(CARBON);
    const optC = Math.abs(limit({ ...CARBON, me: 2 * ME }) / base - 1) > 1e-4;
    const optD = Math.abs(limit({ ...CARBON, g: G / 4 }) / base - 8) < 1e-4;
    const helium: World = { ...CARBON, nucleons: 4 / 2 };
    const optE = [0.3, 0.8, 1.5].every((m) => Math.abs(need(balance(helium, m * SUN, false)) / need(balance(CARBON, m * SUN, false)) - 1) < 1e-9);
    const p2 = [optA, optB, optC, optD, optE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const pc = 1.973e-10 * (3 * Math.PI ** 2 * 8.3e35) ** (1 / 3);
    const p3 = Math.hypot(pc, 511) - 511;

    // p4
    const p4 = limit({ ...CARBON, nucleons: 56 / 26 }) / base;

    if (process.env.WD_DEBUG) console.log({ base: base / SUN, half, p3, pc, slowP3: pc ** 2 / 1022, p4, counted });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
