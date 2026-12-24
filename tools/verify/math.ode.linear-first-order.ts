// 独立验算 math.ode.linear-first-order 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.linear-first-order.ts
// 不用积分因子的公式，直接对方程做数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, rk4Accurate } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.linear-first-order',
  notes: {
    p1: '四阶龙格-库塔法积 7700w′ = 100 − 22w，分别积到 t = 365 和 3650，相减；另外一天一天地记账（每天的亏空除以 7700），把第 366 到 3650 天瘦掉的加起来，两种结果相差不到 0.005。',
    p2:
      '取 5 组咖啡、奶、室温、k 和分量，两杯都用龙格-库塔法积 10 分钟，加奶按分量取平均，比谁更热；' +
      '另用差的公式 (1 − α)(Tₐ − 奶温)(1 − e^{−10k}) 核对。每句话在全部组里都对才选。',
    p3:
      '按题意列盐量 S 的变化率：流进 5 升/分 × 2 克/升，流出 5 升/分 × S/100 克/升（箱里一直是 100 升）。' +
      '对 t 二分，每次用龙格-库塔法积到 t，找 S(t) = 100 的时刻。',
    p4: '四阶龙格-库塔法积 y′ = x² − y/x，从 x = 1 到 2。',
  },
  compute() {
    const lost = (days: number): number => rk4Accurate((_, w) => (100 - 22 * w) / 7700, 0, 0, days);
    const p1 = lost(3650) - lost(365);
    let ledger = 0;
    let later = 0;
    for (let day = 1; day <= 3650; day++) {
      const step = (100 - 22 * ledger) / 7700;
      ledger += step;
      if (day > 365) later += step;
    }
    if (Math.abs(later - p1) > 5e-3) throw new Error('p1：一天天记账和积分对不上');

    // p2：返回第一杯（先加奶）比第二杯高多少度
    const cups = [
      { coffee: 90, room: 20, k: 0.07, share: 0.8, chill: 15 },
      { coffee: 80, room: 25, k: 0.03, share: 0.9, chill: 20 },
      { coffee: 95, room: 10, k: 0.2, share: 0.5, chill: 6 },
      { coffee: 60, room: 30, k: 0.01, share: 0.7, chill: 26 },
      { coffee: 85, room: 22, k: 0.05, share: 0.6, chill: 18 },
    ];
    const lead = (c: (typeof cups)[number], chill: number): number => {
      const milk = c.room - chill;
      const cool = (T0: number): number => rk4Accurate((_, T) => -c.k * (T - c.room), 0, T0, 10, 2000);
      const mix = (T: number): number => c.share * T + (1 - c.share) * milk;
      const gap = cool(mix(c.coffee)) - mix(cool(c.coffee));
      if (Math.abs(gap - (1 - c.share) * chill * (1 - Math.exp(-10 * c.k))) > 1e-8) throw new Error('p2：和差的公式对不上');
      return gap;
    };
    const cold = cups.map((c) => lead(c, c.chill));
    const same = cups.map((c) => lead(c, 0));
    const said = [
      cold.every((g) => g < -1e-6), // A
      same.every((g) => g > 1e-6), // B
      same.every((g) => Math.abs(g) < 1e-6), // C
      same.every((g) => g < -1e-6), // D
      cold.every((g) => g > 1e-6), // E
    ];
    const p2 = said.flatMap((ok, i) => (ok ? [i + 1] : []));
    const salt = (t: number): number => rk4Accurate((_, S) => 5 * 2 - 5 * (S / 100), 0, 0, t, 4000);
    const p3 = bisect((t) => salt(t) - 100, 0.1, 200);
    const p4 = rk4Accurate((x, y) => x * x - y / x, 1, 1, 2);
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
