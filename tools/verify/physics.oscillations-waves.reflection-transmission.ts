// 独立验算 physics.oscillations-waves.reflection-transmission 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的阻抗 Z = √(Tμ)、r = (Z1 − Z2)/(Z1 + Z2)、τ = 2Z1/(Z1 + Z2)；二是不用这些式子，把两根弦分成
// 很多小段、对每个节点列牛顿第二定律（连接处的节点各分两边半格的质量），让一个高斯脉冲从弦 1 射来，蛙跳法积分，
// 直接量反射、透射脉冲的高度、位置（pulseAtJunction）；第 4 题二分弦 2 的线密度，使量出的反射脉冲高度是 −0.70。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.reflection-transmission.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, impedance, pulseAtJunction, runString, stringSim, type StringSim } from './physics.oscillations-waves._ow.ts';

const rFormula = (mu1: number, mu2: number) => (impedance(1, mu1) - impedance(1, mu2)) / (impedance(1, mu1) + impedance(1, mu2));
const tauFormula = (mu1: number, mu2: number) => (2 * impedance(1, mu1)) / (impedance(1, mu1) + impedance(1, mu2));

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.reflection-transmission',
  notes: {
    p1: '直接接：Z 之比 4:1，τ = 8/5；中间加一段：两个结都是 2:1，(4/3)² = 16/9。和数值模拟：μ = 16 接 1，量过到细绳上的脉冲高度；再模拟 μ = 16、4、1 三段，量头一个到细绳上的脉冲高度（第二个晚到，还没进细绳）。',
    p2: '公式：第一个回声 −9/27 给出 Z2 = 2Z1；第二个回声 8 = 27·τ12·r23·τ21 给出 r23 = 1/3、Z3 = Z1，钻出右头的高 27·τ12·τ23 = 24。和数值模拟：三段绳子（墙里一段比脉冲长得多），先二分 μ2 使第一个回声是 −9，再二分 μ3 使第二个回声是 +8，得 μ2 = 4μ1（E 对）、μ3 = μ1（C 对，A、B 错）；再量右头第一个脉冲的高度是 24，不是 10（D 错）。',
    p3: '倒着放：过到重绳上的是 8.0 − 4.8 = 3.2，所以送 +3.2，离开的是 +8.0；用 r、τ 核对。和数值模拟：先单独从轻绳、单独从重绳各送一个高 1 的脉冲，量四个高度，由「重绳上离开的是零」解出送来的高度；再把朝下的 4.8 和朝上的 3.2 放进同一次模拟（时间剖面一样、同时到结），量重绳上剩下的接近 0、轻绳上的是 8。',
    p4: 'Z2/Z1 = 1.7/0.3，μ2 = 2.0 × (1.7/0.3)² g/m；和二分 μ2：数值模拟量出的反射脉冲高度等于 −0.70。',
  },
  compute() {
    // p1
    const s1 = pulseAtJunction({ mu1: 16, mu2: 1, L: 3 });
    check(Math.abs(s1.sim.energy() - s1.e0) < 1e-8 * s1.e0 && Math.abs(s1.eLeft + s1.eRight - s1.e0) < 1e-3 * s1.e0, 'p1 模拟的能量守恒');
    const direct = agree(s1.right, tauFormula(16, 1), 'p1 直接接的高度', 1e-3);
    const maxOn = (sim: StringSim, lo: number, hi: number) => {
      let best = 0;
      for (let j = 0; j < sim.x.length; j++) if (sim.x[j] > lo && sim.x[j] < hi && Math.abs(sim.y[j]) > Math.abs(best)) best = sim.y[j];
      return best;
    };
    const w1 = 0.05;
    const g1 = (x: number) => Math.exp(-(((x - 0.6) / w1) ** 2));
    // 粗绳 0–1（v = 1/4）、中间 1–2（v = 1/2）、细绳 2–4.5（v = 1）；峰在 t = 1.6、3.6 过两个结，t = 4.6 时在 x = 3
    const tri = stringSim({ L: 4.5, n: 9000, T: 1, mu: (x) => (x < 1 ? 16 : x < 2 ? 4 : 1), y0: g1, v0: (x) => ((2 * 0.25 * (x - 0.6)) / (w1 * w1)) * g1(x) });
    runString(tri, 4.6);
    const p1: number[] = [direct, agree(maxOn(tri, 2.2, 4.5), tauFormula(16, 4) * tauFormula(4, 1), 'p1 中间加一段的高度', 1e-3)];
    check(p1[1] > p1[0], 'p1 加一段反而更高');

    // p2（cm）
    const zMid = (1 + 9 / 27) / (1 - 9 / 27); // Z2/Z1
    const rBack = 8 / (27 * tauFormula(1, zMid ** 2) * tauFormula(zMid ** 2, 1)); // 第二个结上的 r
    const zEnd = (zMid * (1 - rBack)) / (1 + rBack); // Z3/Z1
    // 左头 0–3、墙里 3–4、右头 4–5，左头的 v = 1；脉冲从 x = 2.5 出发，t = 0.5 到第一个结
    const w2 = 0.05;
    const g2 = (x: number) => 27 * Math.exp(-(((x - 2.5) / w2) ** 2));
    const wall = (mu2: number, mu3: number, n: number) => stringSim({ L: 5, n, T: 1, mu: (x) => (x < 3 ? 1 : x < 4 ? mu2 : mu3), y0: g2, v0: (x) => ((2 * (x - 2.5)) / (w2 * w2)) * g2(x) });
    const firstEcho = (mu2: number) => maxOn(runString(wall(mu2, 1, 5000), 0.9), 1.5, 2.95);
    const mu2p2 = bisect((m) => firstEcho(m) + 9, 1.5, 12);
    // 第二个回声在 t = 0.5 + 2√μ2 回到第一个结，再过 0.3 时在 x = 2.7；这时第一个回声从固定的左端弹回来，才走到 x ≈ 1.3，不在量的范围里
    const secondEcho = (mu3: number) => maxOn(runString(wall(mu2p2, mu3, 5000), 0.5 + 2 * Math.sqrt(mu2p2) + 0.3), 2.45, 2.95);
    const mu3p2 = bisect((m) => secondEcho(m) - 8, 0.3, 3);
    check(Math.abs(agree(mu2p2, zMid ** 2, 'p2 墙里那段的线密度', 5e-3) - 4) < 0.03, 'p2 墙里那段是 4 倍');
    check(Math.abs(agree(mu3p2, zEnd ** 2, 'p2 右头的线密度', 1e-2) - 1) < 0.01, 'p2 右头和左头一样');
    // 右头第一个脉冲在 t = 0.5 + 2 = 2.5 钻出来，t = 3 时在 x = 4.5
    const out2 = agree(maxOn(runString(wall(4, 1, 10000), 3), 4.05, 5), 27 * tauFormula(1, 4) * tauFormula(4, 1), 'p2 右头第一个鼓包的高度', 1e-3);
    const p2 = chosen([mu3p2 > 1.02, mu3p2 < 0.98, Math.abs(mu3p2 - 1) < 0.02, Math.abs(out2 - 10) < 0.5, Math.abs(mu2p2 - 4) < 0.05]);

    // p3（cm）
    const mu3 = 16;
    check(Math.abs(rFormula(1, mu3) + 4.8 / 8) < 1e-12, 'p3 阻抗之比是 4');
    const fromLight = pulseAtJunction({ mu1: 1, mu2: mu3 });
    const fromHeavy = pulseAtJunction({ mu1: mu3, mu2: 1, L: 3 });
    check(Math.abs(fromLight.left + 4.8 / 8) < 2e-3, 'p3 回声朝下、高 4.8');
    const hSim = (4.8 * fromLight.right) / fromHeavy.left; // 重绳上离开的是零
    const outSim = -4.8 * fromLight.left + hSim * fromHeavy.right;
    const p3: number[] = [agree(hSim, 8 - 4.8, 'p3 送来的高度', 2e-3), agree(outSim, 8, 'p3 离开的高度', 2e-3)];
    check(Math.abs(-4.8 * tauFormula(1, mu3) + 3.2 * rFormula(mu3, 1)) < 1e-12, 'p3 公式：重绳上正好抵消');
    // 同一次模拟里两头一起送：轻绳 0–1（v = 1）、重绳 1–2（v = 1/4），两个峰都在 t = 0.5 到结
    const sL = 0.04;
    const yL = (x: number) => -4.8 * Math.exp(-(((x - 0.5) / sL) ** 2));
    const yR = (x: number) => 3.2 * Math.exp(-(((x - 1.125) / (sL / 4)) ** 2));
    const both = stringSim({
      L: 2,
      n: 16000,
      T: 1,
      mu: (x) => (x < 1 ? 1 : mu3),
      y0: (x) => yL(x) + yR(x),
      v0: (x) => ((2 * (x - 0.5)) / (sL * sL)) * yL(x) - ((2 * 0.25 * (x - 1.125)) / ((sL / 4) ** 2)) * yR(x),
    });
    runString(both, 0.8);
    check(Math.abs(maxOn(both, 1.01, 1.5)) < 0.02, 'p3 重绳上什么也没有离开');
    check(Math.abs(maxOn(both, 0.3, 0.98) - 8) < 0.02, 'p3 沿轻绳离开的高 8');

    // p4（g/m）
    const mu2Sim = bisect((m2) => pulseAtJunction({ mu1: 1, mu2: m2, n: 3000, s: 0.06 }).left + 0.7, 2, 100);
    const p4 = agree(2.0 * mu2Sim, 2.0 * (1.7 / 0.3) ** 2, 'p4 弦 2 的线密度', 5e-3);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
