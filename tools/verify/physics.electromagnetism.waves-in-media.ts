// 独立验算 physics.electromagnetism.waves-in-media 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（v = c/n，λ = λ₀/n，频率不变，n = √(ε_rμ_r)）；
// 二是不用这些式子：由介质里的波动方程 k² = μεω²（ε = ε_rε₀、μ = μ_rμ₀，μ₀ε₀ = 1/c²）对给定的频率求 k，
// 再 v = ω/k、λ = 2π/k；p4 的折射率取 ck/ω。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.waves-in-media.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

/** 波动方程的色散关系：对 k 二分，使 k² = ε_rμ_rω²/c²。 */
function kOf(w: number, er: number, mr: number): number {
  return bisect((k) => k * k - (er * mr * w * w) / (C_GIVEN * C_GIVEN), 0, (10 * Math.sqrt(er * mr) * w) / C_GIVEN);
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.waves-in-media',
  notes: {
    p1: '2nL/c 和 nL；和色散关系核对：由 k² = n²ω²/c² 二分出 k，v = ω/k，按速度算光缆的时间，再对微波塔的路长二分，使两边的时间相等。',
    p2: '五种物质逐个算 √ε_r：和色散关系核对，对给定的 ω 二分出 k，n = ck/ω；(n算 − 1)/(n量 − 1) 和 1 相差不到 0.1 的只有钻石和空气，介电常量各上下挪 5% 结论不变。石蜡 √1.975 ≈ 1.405，按同一个标准也过得去。',
    p3: 'λ = λ₀/n，f = c/λ；和色散关系核对：ω = 2πc/λ₀ 二分出水里的 k，再对真空的频率二分，使真空里的 k 和它相等。',
    p4: 'n = √(ε_rμ_r)，λ = c/(nf)；和色散关系核对：k² = ε_rμ_rω²/c² 二分出 k，n = ck/ω，λ = 2π/k。',
  },
  compute() {
    // p1
    const n1 = 1.47;
    const w1 = 1.2e15;
    const vGlass = w1 / kOf(w1, n1 * n1, 1);
    const vAir = w1 / kOf(w1, 1, 1);
    const fibre = agree(((2 * 1331e3) / vGlass) * 1e3, ((2 * n1 * 1331e3) / C_GIVEN) * 1e3, 'p1 光缆', 1e-9);
    const detour = agree(bisect((L) => L / vAir - 1130e3 / vGlass, 1e5, 1e7) / 1e3, 1130 * n1, 'p1 打平的路长', 1e-9);
    check(detour > 1331, 'p1：沿光缆的弯路架塔也赢');

    // p2：[ε_r, 量到的 n]
    const w2 = 3.0e15;
    const samples: [number, number][] = [
      [24.3, 1.36],
      [5.9, 1.54],
      [5.7, 2.42],
      [7, 1.52],
      [1.00059, 1.000294],
    ];
    const close = (computed: number, n: number) => Math.abs((computed - 1) / (n - 1) - 1) < 0.1;
    const flags = samples.map(([er, n]) => close(agree((C_GIVEN * kOf(w2, er, 1)) / w2, Math.sqrt(er), 'p2 折射率', 1e-9), n));
    // 题面写「约」的四种，ε_r 上下挪 5% 判断不变
    for (const s of [0.95, 1.05]) {
      samples.slice(0, 4).forEach(([er, n], i) => check(close(Math.sqrt(er * s), n) === flags[i], `p2 第 ${i + 1} 种的余地`));
    }
    check(Math.abs(Math.sqrt(1.975) - 1.405) < 5e-4 && close(Math.sqrt(1.975), 1.422), 'p2 石蜡');
    check(flags.join() === 'false,false,true,false,true', 'p2');
    const p2 = chosen(flags);

    // p3
    const lam0 = 193e-9;
    const n3 = 1.44;
    const w3 = (2 * Math.PI * C_GIVEN) / lam0;
    const kWater = kOf(w3, n3 * n3, 1);
    const lam3 = agree(((2 * Math.PI) / kWater) * 1e9, (lam0 / n3) * 1e9, 'p3 波长', 1e-9);
    const wVac = bisect((w) => kOf(w, 1, 1) - kWater, w3, 3 * w3);
    const f3 = agree(wVac / (2 * Math.PI) / 1e12, (C_GIVEN * n3) / lam0 / 1e12, 'p3 频率', 1e-8);

    // p4
    const w4 = 2 * Math.PI * 1.0e6;
    const k4 = kOf(w4, 12, 1000);
    const n4 = agree((C_GIVEN * k4) / w4, Math.sqrt(12 * 1000), 'p4 折射率', 1e-9);
    const l4 = agree((2 * Math.PI) / k4, C_GIVEN / (Math.sqrt(12 * 1000) * 1.0e6), 'p4 波长', 1e-9);

    return {
      p1: { type: 'tuple', value: [fibre, detour] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [lam3, f3] },
      p4: { type: 'tuple', value: [n4, l4] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
