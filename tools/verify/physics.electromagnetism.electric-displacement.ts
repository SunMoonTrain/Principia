// 独立验算 physics.electromagnetism.electric-displacement 的 p1–p4（简单题、中等题）。
// 两套算法：一是电荷守恒加电容之比、讲解里的 P = ε₀χ_eE、并联与串联；二是从 D 和 E 出发：D 由自由电荷定、E = D/ε，沿电场线数值积分出电势差，
// 或者由切向电场连续求两半极板上的自由电荷。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.electric-displacement.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, agree, bisect, integrate, rk4 } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.electric-displacement',
  notes: {
    p1: '290f = 113(1 + k)、204kf = 118(1 + k) 相除，k = 290·118/(204·113)；和不用这两个式子的算法核对：两台球形电容器（虫胶那台一半立体角填介质）一边接通一边漏电，用龙格-库塔法积分，先由第一次的 113 度二分出漏电的快慢，再由第二次的 118 度二分出相对介电常量。',
    p2: 'P = ε₀χ_eE；和 P = D − ε₀E、D = ε₀(1 + χ_e)E 核对。',
    p3: '两半并联：ε₀(A/2)/d·(1 + ε_r)；和切向电场连续、两半里 E = Δφ/d，极板上的自由电荷 σ = D = εE 分两半相加求 Q/Δφ 核对。',
    p4: '两层球形电容器串联：1/C = (1/(4πε₀))[(1/a − 1/c)/ε_{r1} + (1/c − 1/b)/ε_{r2}]；和 D = Q/(4πr²)、E = D/(ε₀ε_r(r)) 从 a 到 b 数值积分出 Δφ 核对。',
  },
  compute() {
    // p1：两台都按空气时的电容为 1；虫胶那台有一半立体角填了相对介电常量 er 的介质，电容是 (1 + er)/2
    // 经一个电阻慢慢接通（取 R = 1），同时每台按各自电荷的 leak 倍漏掉；读到的是最后的电势
    const share = (va: number, vb: number, er: number, leak: number) => {
      const cb = (1 + er) / 2;
      const flow = (y: number[]) => y[0] - y[1] / cb;
      const q = rk4((_t, y) => [-flow(y) - leak * y[0], flow(y) - leak * y[1]], [va, vb * cb], 0, 40, 800);
      return q[0];
    };
    const leakOf = (er: number) => bisect((x) => share(290, 0, er, x) - 113, -0.02, 0.02);
    const erLac = bisect((er) => share(0, 204, er, leakOf(er)) - 118, 1.5, 2.5);
    const p1 = agree((1 + erLac) / 2, (290 * 118) / (204 * 113), 'p1', 1e-8);

    // p2
    const chi = 1.5;
    const E2 = 2.0e4;
    const p2 = agree(EPS0 * (1 + chi) * E2 - EPS0 * E2, EPS0 * chi * E2, 'p2', 1e-12);

    // p3
    const A3 = 1.0e-2;
    const d3 = 1.0e-3;
    const er3 = 3.0;
    const V = 1;
    const Eboth = V / d3;
    const Qfree = EPS0 * Eboth * (A3 / 2) + er3 * EPS0 * Eboth * (A3 / 2);
    const p3 = agree(Qfree / V / 1e-12, ((EPS0 * (A3 / 2)) / d3) * (1 + er3) / 1e-12, 'p3', 1e-12);

    // p4
    const a = 0.02;
    const c = 0.03;
    const b = 0.04;
    const Q4 = 1e-9;
    const Er = (r: number) => Q4 / (4 * Math.PI * r * r) / (EPS0 * (r < c ? 2.0 : 4.0));
    const dphi4 = integrate(Er, a, c, 64, 16) + integrate(Er, c, b, 64, 16);
    const inv = (1 / (4 * Math.PI * EPS0)) * ((1 / a - 1 / c) / 2.0 + (1 / c - 1 / b) / 4.0);
    const p4 = agree(Q4 / dphi4 / 1e-12, 1 / inv / 1e-12, 'p4', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
