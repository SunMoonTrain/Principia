// 独立验算 physics.special-relativity.mass-energy 的 p1–p4（简单题、中等题）。
// 速率由动能二分求（γ_u 取光钟读数比的倒数）。p1 另用爱因斯坦的两束光（换一个惯性系比动能）算质量；
// p4 另按一个一个氦原子数，用原子质量单位折成的 MeV 算。都和讲解里的公式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.mass-energy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, boostAlong, check, chosen, clockRate, dot4, type Four } from './physics.special-relativity._relativity.ts';

const gammaOp = (u: number): number => 1 / clockRate(u, 1);

export const verification: Verification = {
  lesson: 'physics.special-relativity.mass-energy',
  notes: {
    p1: '一年放的热 ÷ c²；另把热当作两束反向的光，换到以 0.6c 运动的惯性系，两束光的能量之和减去 ΔE 是动能的减少，再除以 (γ − 1)c²；6.5 毫克除以它。另查 6.5 毫克和 1911 年的 163 立方毫米对得上，比值和今天的核数据（四个 α、约 27 MeV）相差不到一成。',
    p2: 'A：水结冰放出熔化热 3.3×10⁵ J/kg，质量减少，不是不变；B、C：把陀螺当成两个反向运动的质点、把光当成两束反向的光，四维动量相加后求 √(P·P)，都比原来大；D：子弹的四维动量推进后 √(P·P) 不变；E：充进 15 Wh，质量增加约 6×10⁻¹³ kg，不是不变。',
    p3: '对 u 二分，使 (γ_u − 1)·0.511 = 1（γ_u 取光钟读数比的倒数）；和 √(1 − (0.511/1.511)²) 核对。',
    p4: '5% 的氢按 1.008 份质量折成原子数，每 4 个放出 0.032 × 931.494 MeV，除以光度和一年的秒数；和「少掉的质量比例 × mc² ÷ 光度」核对（原子质量单位的 MeV 值取 c = 3.00×10⁸ 时的）。',
  },
  compute() {
    // p1
    const c = 3.0e8;
    const dE = 30240 * 4.19 * 24 * 365;
    const beams: Four[] = [
      [dE / 2, dE / 2, 0, 0],
      [dE / 2, -dE / 2, 0, 0],
    ];
    const seen = beams.map((q) => boostAlong(Math.atanh(0.6), [1, 0, 0], q)[0]).reduce((a, b) => a + b, 0);
    const lost = agree((seen - dE) / (gammaOp(0.6) - 1) / c ** 2, dE / c ** 2, 'p1：热带走的质量');
    const helium = 6.5e-6;
    // 每年每克镭 163 立方毫米氦，0 °C、1 大气压下 1 摩尔 22.414 升、4.0026 克
    const fromVolume = ((225 * 163e-6) / 22.414) * 4.0026e-3;
    check(Math.abs(fromVolume / helium - 1) < 0.01, 'p1：6.5 毫克和 163 立方毫米对得上');
    // 第三条路：每次衰变链放 4 个 α，共约 27 MeV 留成热，和 4 个氦原子的静能比
    const chain = (4 * 3728.4) / 27;
    check(Math.abs(chain / (helium / lost) - 1) < 0.1, 'p1：今天的核数据给出的比值相差不到一成');
    const p1 = agree(helium / ((seen - dE) / (gammaOp(0.6) - 1) / c ** 2), (helium * c ** 2) / dE, 'p1');

    // p2：整体的质量是 √(P·P)
    const massOf = (parts: Four[]): number => {
      const sum = parts.reduce((s, q) => s.map((v, i) => v + q[i]) as Four, [0, 0, 0, 0] as Four);
      return Math.sqrt(dot4(sum, sum));
    };
    const moving = (u: number, m: number): Four => [gammaOp(Math.abs(u)) * m, gammaOp(Math.abs(u)) * m * u, 0, 0];
    const A2 = 3.3e5 / c ** 2 === 0;
    const B2 = massOf([moving(0.1, 1), moving(-0.1, 1)]) > 2 + 1e-6;
    const C2 =
      massOf([
        [1, 0, 0, 0],
        [0.01, 0.01, 0, 0],
        [0.01, -0.01, 0, 0],
      ]) >
      1 + 1e-6;
    const D2 = massOf([moving(0.5, 1)]) > massOf([moving(0.1, 1)]) + 1e-9;
    const gain = (15 * 3600) / c ** 2;
    check(gain > 0 && gain < 1e-12, 'p2 E：充满以后重了不到十亿分之一克');
    const E2 = gain === 0;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3（MeV）
    const me = 0.511;
    const u3 = bisect((v) => (gammaOp(v) - 1) * me - 1, 0, 0.999999);
    const p3 = agree(u3, Math.sqrt(1 - (me / (1 + me)) ** 2), 'p3');

    // p4
    const sun = 2.0e30;
    const light = 3.8e26;
    const year = 3.16e7;
    const u = 1.66053907e-27; // 1 原子质量单位，kg
    const mevPerU = (u * c * c) / 1.602176634e-13;
    const atoms = (0.05 * sun) / (1.008 * u);
    const joules = (atoms / 4) * 0.032 * mevPerU * 1.602176634e-13;
    const p4 = agree(joules / light / year / 1e8, (0.05 * sun * (0.032 / 4.032) * c * c) / light / year / 1e8, 'p4');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
