// 独立验算 physics.newtonian-mechanics.two-body-problem 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（μ = m₁m₂/(m₁ + m₂)、T² = 4π²a³/[G(m₁ + m₂)]）；二是不用这些式子：
// 两个质点各自按牛顿第二定律积分（_nm.ts 的 twoBodyHalf），二分出让两者的距离保持不变的相对速率（圆轨道），
// 周期是连线转过半圈用的时间的两倍；p1 的相对加速度由放开后的一小段下落量出。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.two-body-problem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, rk4, twoBodyHalf } from './physics.newtonian-mechanics._nm.ts';

const G = 6.67e-11;

/** 两个质点相距 d、只受彼此的引力时，引力的大小除以两者的相对加速度（各自 a = F/m，方向相反）。 */
const forceOverRelAccel = (g: number, m1: number, m2: number, d: number) => {
  const F = (g * m1 * m2) / (d * d);
  return F / (F / m1 + F / m2);
};
/** 二分出让两者距离保持 d 的相对速率（转过半圈时距离仍是 d）。 */
const circularVrel = (g: number, m1: number, m2: number, d: number) => {
  const guess = Math.sqrt((g * (m1 + m2)) / d);
  return bisectN((v) => twoBodyHalf(g, m1, m2, d, v, 4000).d - d, 0.7 * guess, 1.3 * guess, 55);
};

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.two-body-problem',
  notes: {
    p1: '相对加速度 F/μ = G(m₁ + m₂)/r²，两次的比是 1 + m_月/m_地；和数值核对：月球、石子（1 g）从 3.84e8 m 由静止放开，两个物体各自按牛顿第二定律积分 100 s，比较两次距离缩短的量。',
    p2: '逐条用例子（G = 1）：A、E 质量 2 和 1 的两个质点，二分出圆轨道后积分，转过半圈时到质心的距离 1/3、2/3，质量大的离质心近、绕质心的速率小（A 对、E 错）；B 质量 1、4 时引力 ÷ 相对加速度 = 0.8（对）；C G 加倍、引力加倍时这个比值不变（错）；D 太阳质量 1、行星 0.001 和 0.1，相对距离都是 1 的圆轨道，积出的周期 6.280、5.991，行星重的周期短（对）。',
    p3: 'm₁ + m₂ = v³T/(2πG)，v 不变时和 T 成正比，40×20.5/104；和数值核对：v = 160.9 km/s，两个周期各由 d = vT/(2π) 定出距离，二分出让两颗星保持相距 d 的总质量，再求两个总质量之比（104 天那次约 45 倍太阳，和当年说的约 40 倍同一量级）。',
    p4: 'T = 2π√(d³/[G(m₁ + m₂)])；和数值核对：两个质点各自积分，二分出圆轨道的相对速率，周期是连线转过半圈用的时间的两倍。',
  },
  compute() {
    // p1
    const mE = 5.97e24;
    const mM = 7.35e22;
    // 由静止放开，各自积分；直接跟踪两者各自的位移，免得大数相减丢精度
    const closing = (m2: number) => {
      const d0 = 3.84e8;
      const rhs = (_t: number, s: number[]) => {
        const d = d0 - s[0] - s[2];
        return [s[1], (G * m2) / (d * d), s[3], (G * mE) / (d * d)];
      };
      const s = rk4(rhs, [0, 0, 0, 0], 0, 100, 1000);
      return s[0] + s[2];
    };
    const p1 = agree(closing(mM) / closing(1e-3), 1 + mM / mE, 'p1 两次相对加速度之比', 1e-8);

    // p2
    const v21 = circularVrel(1, 2, 1, 1);
    const h21 = twoBodyHalf(1, 2, 1, 1, v21);
    const T21 = 2 * h21.t;
    const speed1 = (2 * Math.PI * h21.r1) / T21;
    const speed2 = (2 * Math.PI * h21.r2) / T21;
    const optA = speed1 < speed2;
    const optE = h21.r1 > h21.r2;
    const optB = Math.abs(forceOverRelAccel(1, 1, 4, 1) - 0.8) < 1e-12;
    const optC = Math.abs(forceOverRelAccel(2, 1, 4, 1) - 2 * forceOverRelAccel(1, 1, 4, 1)) < 1e-12;
    const period = (m: number) => 2 * twoBodyHalf(1, 1, m, 1, circularVrel(1, 1, m, 1)).t;
    const optD = period(0.1) < period(0.001);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（太阳质量的倍数）
    const v3 = 100 * 1609;
    const massFor = (days: number, share: number) => {
      const d = (v3 * days * 86400) / (2 * Math.PI);
      const guess = (v3 * v3 * d) / G;
      return bisectN((M) => twoBodyHalf(G, share * M, (1 - share) * M, d, v3, 4000).d - d, 0.7 * guess, 1.4 * guess, 55);
    };
    agree(massFor(104, 0.5), massFor(104, 0.8), 'p3 两种质量分配', 1e-9);
    const M104 = massFor(104, 0.5);
    check(M104 / 1.99e30 > 40 && M104 / 1.99e30 < 50, 'p3 照每秒 100 英里、104 天直接算约 45 倍太阳');
    const p3 = agree((40 * massFor(20.5, 0.5)) / M104, (40 * 20.5) / 104, 'p3 改正后的总质量', 1e-8);

    // p4（天）
    const mP = 1.3e22;
    const mC = 1.59e21;
    const d4 = 1.96e7;
    const v4 = circularVrel(G, mP, mC, d4);
    const half4 = twoBodyHalf(G, mP, mC, d4, v4);
    check(Math.abs(half4.d - d4) < 1e-9 * d4, 'p4 圆轨道');
    const p4 = agree((2 * half4.t) / 86400, (2 * Math.PI * Math.sqrt(d4 ** 3 / (G * (mP + mC)))) / 86400, 'p4 卡戎的周期', 1e-8);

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
