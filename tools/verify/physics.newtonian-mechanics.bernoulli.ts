// 独立验算 physics.newtonian-mechanics.bernoulli 的 p1–p4（简单题、中等题）。
// 两套算法：一是连续性方程、伯努利方程的公式；二是 p1 用运动方程积水面上一小块水的下滑，p2 用运动方程积分各预言一次，p3 用 RK4 积分射出的水的平抛运动
// （初速度由伯努利方程定），p4 用「压力做的功等于一小块水机械能的增加」逐项算。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.bernoulli.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const rho = 1.0e3;
/** 伯努利方程：已知点 1 的 p、v、z，求点 2 的压强。 */
const bernoulliP2 = (p1: number, v1: number, z1: number, v2: number, z2: number, r = rho) => p1 + 0.5 * r * (v1 * v1 - v2 * v2) + r * g * (z1 - z2);

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.bernoulli',
  notes: {
    p1: '((4607/3312)² − 1)·v1²/(2g)，v1 = 1.0 m/s；和数值核对：水面上的一小块水两端压强相同，只受重力，沿一条平缓的坡用运动方程从 1.0 m/s 往下积，积到截面积（取水口的流量除以流速）缩到 3312 时停下，读出下降的高度。漏掉 v1² 会得 9.87 cm，容差分得开。',
    p2: '深 h 处小孔的速率，托里拆利是 √(2gh)，牛顿第一版是 √(gh)，各实验照两个速率各预言一次，结果不同才能分出对错：A 竖直上抛积到最高点，升到 h 和 h/2（能）；B 平抛积到落地，距离差 √2 倍（能）；C 换水银，两种说法都不变（不能）；D 深度 4 倍，两种说法都是 2 倍（不能）；E 水箱粗一倍，两种说法都不变（不能）。',
    p3: '水平射程 √(2gh)·√(2H/g) = 2√(hH)；和用 RK4 积分平抛运动、在落地时停下核对。',
    p4: 'p2 = p1 + ½ρ(v1² − v2²) − ρg·12，v2 = 2v1；和逐项算「一小块体积 ΔV 的水：压力做的功 (p1 − p2)ΔV = 动能增加 + 重力势能增加」核对。',
  },
  compute() {
    // p1（cm）：水面上的一小块水沿坡度 sinθ 的水面往下滑，两端压强相同，沿坡的加速度是 g·sinθ；截面积 = 流量 / 流速
    const Sin = 4607;
    const Sout = 3312;
    const v1 = 1.0;
    const flow = Sin * v1;
    const slope = 0.002;
    const slide = rk4Until((_t, s) => [s[1], g * slope], [0, v1], 0, 1e-2, 1e6, (_t, s) => Sout - flow / s[1]);
    const byBernoulli = ((Sin / Sout) ** 2 - 1) * (v1 * v1) / (2 * g);
    const p1 = agree(slide.y[0] * slope * 100, byBernoulli * 100, 'p1 水面低下去的高度', 1e-8);

    // p2：两种说法各预言一次
    type Law = (depth: number, density: number, tankArea: number) => number;
    // 托里拆利：由伯努利方程；牛顿第一版：从一半深度落下的速率，用运动方程积出来
    const torricelli: Law = (depth, density) => Math.sqrt((2 * (bernoulliP2(1.0e5, 0, depth, 0, 0, density) - 1.0e5)) / density);
    const newton1687: Law = (depth) => rk4Until((_t, s) => [s[1], g], [0, 0], 0, 1e-3, 1e6, (_t, s) => s[0] - depth / 2).y[1];
    const differs = (f: (law: Law) => number) => Math.abs(f(torricelli) - f(newton1687)) > 1e-6;
    const rise = (law: Law) => rk4Until((_t, s) => [s[1], -g], [0, law(0.5, 1e3, 1)], 0, 1e-3, 1e6, (_t, s) => -s[1]).y[0];
    const reach = (law: Law) => rk4Until((_t, s) => [s[2], s[3], 0, -g], [0, 0.6, law(0.5, 1e3, 1), 0], 0, 1e-3, 1e6, (_t, s) => -s[1]).y[0];
    check(Math.abs(rise(torricelli) - 0.5) < 1e-6 && Math.abs(rise(newton1687) - 0.25) < 1e-6, 'p2 A 升到 h 和 h/2');
    check(Math.abs(reach(torricelli) / reach(newton1687) - Math.SQRT2) < 1e-6, 'p2 B 距离差 √2 倍');
    const optA = differs(rise);
    const optB = differs(reach);
    const optC = differs((law) => law(0.5, 13.6e3, 1) / law(0.5, 1e3, 1));
    const optD = differs((law) => law(2.0, 1e3, 1) / law(0.5, 1e3, 1));
    const optE = differs((law) => law(0.5, 1e3, 4) / law(0.5, 1e3, 1));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m）
    const h = 0.45;
    const H = 0.8;
    const v0 = Math.sqrt(2 * g * h);
    const land = rk4Until((_t, s) => [s[2], s[3], 0, -g], [0, H, v0, 0], 0, 1e-4, 1e7, (_t, s) => -s[1]);
    const p3 = agree(land.y[0], 2 * Math.sqrt(h * H), 'p3 水平射程', 1e-9);

    // p4（Pa）
    const pA = 3.0e5;
    const vA = 1.0;
    const vB = 2 * vA; // 截面减半
    const dV = 1e-6;
    const work = (pB: number) => (pA - pB) * dV;
    const dE = 0.5 * rho * dV * (vB * vB - vA * vA) + rho * dV * g * 12;
    const pBfromWork = pA - dE / dV;
    check(Math.abs(work(pBfromWork) - dE) < 1e-12, 'p4 功能关系');
    const p4 = agree(pBfromWork, bernoulliP2(pA, vA, 0, vB, 12), 'p4 五楼的压强', 1e-12);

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
