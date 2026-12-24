// 独立验算 physics.newtonian-mechanics.gravitation 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（g = GM/R²、v = √(GM/r)、T = 2π√(r³/GM)）；二是不用这些式子：
// p1、p2、p4 用平方反比引力积分轨道（_nm.ts 的 keplerHalf），二分出圆轨道的速率、量出周期；p4 由周期和半径定出
// 卫星的速率（匀速圆周运动的运动学），再二分出让这个速率正好走圆轨道的 GM；p3 二分出 g 减半的高度。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.gravitation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, bisectN, check, chosen, circularPeriod, keplerHalf } from './physics.newtonian-mechanics._nm.ts';

const G = 6.67e-11;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.gravitation',
  notes: {
    p1: '10 × (5/3)^{3/2}；和轨道积分核对：GM 取 1，二分出 r = 3、5 的圆轨道速率，量出周期之比。',
    p2: '逐条用例子（被绕着转的天体当作不动）：A 月球受的引力除以它自己的质量，质量变为 2.36 倍时加速度不变，周期不变（错）；B 密度取 1，半径 1 和 7.85×10⁻⁵（直径 1 km 比地球直径）的球，贴着表面的轨道积分出的周期相同（对）；C 密度不变、半径加倍，GM/R² 变为 2 倍，变重（错）；D 半径减半，积分出的周期是 0.354 倍，约 9.7 天（错）；E GM 变为 4 倍、半径不变，积分出的周期减半（对）。',
    p3: '(R/(R + h))² = 1/2，h = (√2 − 1)R；和二分核对：GM/(R + h)² − GM/(2R²) 的零点。',
    p4: 'M = 4π²r³/(GT²)；和轨道积分核对：卫星的速率 v = 2πr/T，二分出让它从 (r, 0) 以 v 出发、转过半圈时仍在 r 处的 GM。',
  },
  compute() {
    // p1（小时）
    const p1 = agree((10 * circularPeriod(1, 5)) / circularPeriod(1, 3), 10 * (5 / 3) ** 1.5, 'p1 外面那颗卫星的周期', 1e-8);

    // p2
    const accel = (m: number) => (5.97e24 * G * m) / 3.84e8 ** 2 / m;
    const optA = accel(2.36) > accel(1) * (1 + 1e-9);
    const vol = (R0: number) => (4 / 3) * Math.PI * R0 ** 3;
    const optB = Math.abs(circularPeriod(vol(7.85e-5), 7.85e-5) / circularPeriod(vol(1), 1) - 1) < 1e-7;
    const gSurf = (R0: number) => vol(R0) / (R0 * R0);
    const optC = gSurf(2) < gSurf(1);
    const tHalf = circularPeriod(1, 0.5) / circularPeriod(1, 1);
    const optD = Math.abs(tHalf - 0.5) < 1e-3;
    check(Math.abs(27.3 * tHalf - 9.65) < 0.01, 'p2 D 约 9.7 天');
    const optE = Math.abs(circularPeriod(4, 1) / circularPeriod(1, 1) - 0.5) < 1e-8;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（km）
    const R = 6.37e6;
    const hNum = bisect((h) => 1 / ((R + h) * (R + h)) - 1 / (2 * R * R), 0, 10 * R);
    const p3 = agree(hNum / 1000, ((Math.SQRT2 - 1) * R) / 1000, 'p3 g 减半的高度', 1e-9);

    // p4（kg）
    const r4 = 9.38e6;
    const T4 = 7.65 * 3600;
    const v4 = (2 * Math.PI * r4) / T4;
    const guess = (v4 * v4 * r4) / G;
    const GMnum = bisectN((gm) => keplerHalf(gm, r4, v4, 4000).r - r4, 0.7 * G * guess, 1.4 * G * guess);
    const half = keplerHalf(GMnum, r4, v4);
    check(Math.abs(2 * half.t - T4) < 1e-6 * T4, 'p4 二分出的 GM 下积出的周期就是 7.65 h');
    const p4 = agree(GMnum / G, (4 * Math.PI * Math.PI * r4 ** 3) / (G * T4 * T4), 'p4 火星的质量', 1e-8);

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
