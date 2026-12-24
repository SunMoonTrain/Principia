// 独立验算 physics.thermal-physics.ideal-gas-law 的 p1–p4（简单题、中等题）。
// 题面没给 R，按 CODATA 取精确值 R = N_A·k_B（N_A = 6.022 140 76×10^23 /mol，k_B = 1.380 649×10^-23 J/K，都是定义值）。
// 两套算法：一是讲解里的 pV = nRT 直接解出；二是换一条路——p1 拿玻意耳原表里那一行的总压强核对，再二分；
// p3 不用 1/T1 − 1/T2 的闭式，而是让温度一小步一小步升高、每步算出溢出球外的空气（对 dm/dT 做辛普森积分），
// 再和「先后两个状态的质量直接相减」核对；p4 不用 pV/T 的闭式，而是先由
// 地面上的半瓶空气数出分子数，再二分出「在高空的温度下，这些分子装满整瓶时压强多大」。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.ideal-gas-law.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const NA = 6.02214076e23; // mol^-1
const kB = 1.380649e-23; // J/K
const R = NA * kB; // J/(mol·K)

/** 理想气体的压强：n mol、体积 V（m³）、温度 T（K）。 */
const pressure = (n: number, V: number, T: number): number => (n * R * T) / V;
/** 分子数。 */
const molecules = (p: number, V: number, T: number): number => (p * V) / (kB * T);
/** 密度（kg/m³），M 是摩尔质量（kg/mol）。 */
const density = (p: number, T: number, M: number): number => (p * M) / (R * T);

/** 复合辛普森公式。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 2000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.ideal-gas-law',
  notes: {
    p1: '48 格 → 16 格，等温，压强变为 3 倍：x + 58.125 = 3x，x = 29.0625 英寸；和二分 x·48 = (x + 58.125)·16 核对；和玻意耳气压计上的 29 1/8 英寸相差 0.2%。',
    p2: 'A 取 1 mol、0.01 m³、300 K，体积变成 1/4、温度变成 600 K，压强之比 8（对）；B 各 1 g 的氢（2.016 g/mol）和氧（31.998 g/mol）在 300 K、10⁵ Pa 下体积之比 15.9，不等（错）；C 300 K、10⁵ Pa 下 2 L 氦和 1 L 氮的分子数之比 2，和气体种类无关（对）；D 300 K 下同一份气体压强加倍，密度也加倍，是正比不是反比（错）；E 1 mol 在 300 K、400 K 的两条等温线，在 V 从 10⁻⁶ 到 10³ m³ 的 20 万个点上压强差都大于 0，且等于 R·100/V，不相交（对）。',
    p3: '质量差 Δm = pVM/R·(1/280 − 1/350)，p = 1.0×10⁵ Pa、V = 2200 m³、M = 0.029 kg/mol，R 取 CODATA 精确值；和两条路核对：先后两个状态的质量直接相减，以及温度从 280 K 升到 350 K 时对 −dm/dT = pVM/(RT²) 做辛普森积分（球囊开口、压强不变，每升一点温度就有一点空气溢出）。得 548.098 kg（取 R = 8.31 得 548.39，也写成 548）。',
    p4: '同一份空气 pV/T 不变：p₁ = 76.0·(1/2)·(263.65/300.95) = 33.29 厘米；和「先数半瓶空气的分子 N = pV/(k_B T)、再二分装满整瓶时的压强」核对。漏掉温度得 38.0，换算取 273 也是 33.3。他记下的 32.88 厘米相差 1.2%。解答里的高度按 H = 8.3 km 的指数大气：38.0 厘米约 5.8 km，33.3 厘米约 6.8 km。',
  },
  compute() {
    // p1（英寸水银柱）
    const p1 = agree(bisect((x) => x * 48 - (x + 58.125) * 16, 1, 100), 58.125 / 2, 'p1 大气压', 1e-10);
    check(Math.abs(p1 - 29.125) / 29.125 < 5e-3, 'p1 和玻意耳量的 29 1/8 英寸合得上');

    // p2
    // A：一定质量的气体，体积变成 1/4，热力学温度变成 2 倍
    const pA1 = pressure(1, 0.01, 300);
    const pA2 = pressure(1, 0.01 / 4, 600);
    const optA = Math.abs(pA2 / pA1 - 8) < 1e-12;
    // B：同温同压下，质量相同的氢气和氧气的体积
    const T0 = 300;
    const p0 = 1.0e5;
    const VH2 = ((1e-3 / 2.016e-3) * R * T0) / p0;
    const VO2 = ((1e-3 / 31.998e-3) * R * T0) / p0;
    check(VH2 / VO2 > 15 && VH2 / VO2 < 16.5, 'p2 B 体积之比约 16');
    const optB = Math.abs(VH2 - VO2) < 1e-12 * VH2;
    // C：同温同压下，2 L 氦气和 1 L 氮气的分子数（理想气体的 N 只和 p、V、T 有关，和气体种类无关）
    const NHe = molecules(p0, 2e-3, T0);
    const NN2 = molecules(p0, 1e-3, T0);
    const optC = Math.abs(NHe / NN2 - 2) < 1e-12;
    // D：温度不变，同一份气体的密度和压强
    const rho1 = density(p0, T0, 0.029);
    const rho2 = density(2 * p0, T0, 0.029);
    check(Math.abs(rho2 / rho1 - 2) < 1e-12, 'p2 D 压强加倍，密度也加倍');
    const optD = Math.abs(rho2 / rho1 - 0.5) < 1e-12; // 反比要求压强加倍时密度减半
    // E：同一份气体（1 mol）在 300 K、400 K 的两条等温线
    let crosses = false;
    const steps = 200_000;
    for (let i = 0; i <= steps; i++) {
      const V = 10 ** (-6 + (9 * i) / steps);
      const diff = pressure(1, V, 400) - pressure(1, V, 300);
      if (!(diff > 0) || Math.abs(diff - (R * 100) / V) > 1e-9 * diff) crosses = true;
    }
    const optE = !crosses;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（kg）
    const V3 = 2200;
    const p3p = 1.0e5;
    const M3 = 0.029;
    const closed3 = ((p3p * V3 * M3) / R) * (1 / 280 - 1 / 350);
    const direct3 = density(p3p, 280, M3) * V3 - density(p3p, 350, M3) * V3;
    agree(direct3, closed3, 'p3 质量差（直接相减）', 1e-12);
    const integral3 = simpson((T) => (p3p * V3 * M3) / (R * T * T), 280, 350);
    const p3 = agree(integral3, closed3, 'p3 质量差（逐步加热积分）', 1e-10);
    console.log(`  p3：R 取精确值得 ${p3.toPrecision(6)} kg，取 8.31 得 ${(((p3p * V3 * M3) / 8.31) * (1 / 1400)).toPrecision(6)} kg`);

    // p4（厘米水银柱）：塞瓶子的地方的气压
    const cmHg = 1333.22; // Pa
    const [tHigh, tLow] = [273.15 - 9.5, 273.15 + 27.8];
    const closed4 = 76.0 * 0.5 * (tHigh / tLow);
    const N4 = molecules(76.0 * cmHg, 0.5, tLow); // 瓶子容积取 1 m³，地面上空气占一半
    const p4 = agree(bisect((p) => molecules(p * cmHg, 1, tHigh) / N4 - 1, 1, 76), closed4, 'p4 塞瓶子处的气压', 1e-9);
    check(Math.abs(p4 - 33.3) < 5e-3 * p4 && Math.abs(38.0 - p4) > 1, 'p4 填 33.3 判对，漏掉温度判错');
    check(Math.abs(p4 / 32.88 - 1) < 0.015, 'p4 和盖-吕萨克记下的 32.88 厘米差约百分之一');
    const H4 = (R * ((tHigh + tLow) / 2)) / (0.029 * 9.8) / 1000; // km
    check(Math.abs(H4 - 8.3) < 0.05, 'p4 解答里的 H');
    check(Math.abs(8.3 * Math.log(2) - 5.8) < 0.05 && Math.abs(8.3 * Math.log(76 / 33.3) - 6.8) < 0.05, 'p4 解答里的两个高度');

    // p8（没有标准答案，核对解答里的数）
    const abs8 = (187 * 283) / 295;
    check(Math.abs(abs8 - 101 - 78.4) < 0.05 && Math.abs((86 - (abs8 - 101)) / 86 - 0.088) < 5e-4, 'p8（1）');
    check(Math.abs(1 - 283 / 295 - 0.041) < 5e-4 && Math.abs(283 / 0.85 - 333) < 0.5, 'p8（2）错法');
    check(Math.abs((283 * 187) / (86 * 0.85 + 101) - 304) < 0.5, 'p8（2）正确的算法');
    // 维基百科转载的韦尔斯报告：11 只球、两只表的读数（psi），赛前 12.5 psi
    const g1 = [11.5, 10.85, 11.15, 10.7, 11.1, 11.6, 11.85, 11.1, 10.95, 10.5, 10.9];
    const g2 = [11.8, 11.2, 11.5, 11.0, 11.45, 11.95, 12.3, 11.55, 11.35, 10.9, 11.35];
    const drop = (g: number[]) => (12.5 - g.reduce((s, x) => s + x, 0) / g.length) * 6.894757;
    console.log(`  p8：两只表的平均数分别低 ${drop(g2).toFixed(1)}、${drop(g1).toFixed(1)} kPa，按（1）该低 ${(187 - abs8).toFixed(1)} kPa`);
    check(Math.round(drop(g2)) === 7 && Math.round(drop(g1)) === 10, 'p8（4）两只表的平均数');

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
