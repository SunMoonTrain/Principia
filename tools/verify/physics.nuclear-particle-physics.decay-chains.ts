// 独立验算 physics.nuclear-particle-physics.decay-chains 的 p1–p4（简单题、中等题）。
// 都从题干的过程正着模拟，不套讲解里的式子：
//   p1 按小时步进「造 r 个、每个以固定机会衰变」的两种核，把每个选项改写成模拟能判的一句话，逐条判；
//   p2 用五个读数里的前三个定出「一份不变 + 一份逐小时按同一比例减少」，拿后两个核对，再数到第 14 小时；
//   p3 把铅-210 的个数从炼铅那天往后积 300 年，二分出发时的值，使今天正好是 8.5；再只积 31 年；
//   p4 逐年累加氩-40，二分年纪；第（3）（4）问让困住的气的比值也成为未知数，两口同岁时定下来。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.decay-chains.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4 } from './physics.newtonian-mechanics._nm.ts';

/** 钍盐里的钍 X：每天造 make(t) 个，每个的半衰期 half 天。从 start 个出发，返回 t 天后的个数。 */
function saltAfter(days: number, start: number, make: number, half: number): number {
  const steps = Math.round(days * 2000);
  const h = days / steps;
  const keep = 0.5 ** (h / half);
  let n = start;
  // 一步里新造的平均活半步
  for (let i = 0; i < steps; i++) n = n * keep + make * h * Math.sqrt(keep);
  return n;
}

/** 从零长到长满的一半要几天。make 是钍每天造几个。 */
function timeToHalf(make: number): number {
  const full = saltAfter(200, 0, make, 4);
  return bisect((d) => saltAfter(d, 0, make, 4) - full / 2, 0.5, 30);
}

/** 只有两种核的计数：一种不变（stay），一种每小时变成 keep 倍。 */
interface Mix {
  stay: number;
  quick: number;
  keep: number;
}

/** 由头三个读数定出 Mix：试 stay，要后两步减少的比例相同。 */
function unmix([a, b, c]: number[]): Mix {
  const stay = bisect((s) => (b - s) / (a - s) - (c - s) / (b - s), 0, 0.99 * c);
  return { stay, quick: a - stay, keep: (b - stay) / (a - stay) };
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.decay-chains',
  notes: {
    p1: '逐步模拟钍盐里的钍 X，五个选项各改写成一句能算的话来判；D 真的一次次分干净，累加 32 天；钍的半衰期加倍当成每天造的个数减半',
    p2: '（1）找头两个数对应的半衰期；（2）前三个读数定出不变的一份，后两个核对；（3）逐小时减到第 14 小时',
    p3: '把铅-210 的方程（含镭的补给）往后积 300 年和 31 年，二分出发时的活度；再除以每克铀的活度',
    p4: '逐年往困住的气里加氩-40，二分年纪；两口同岁定出年纪和气的比值，再核对年纪和公元 79 年接得上',
  },
  compute() {
    // ---------- p1 ----------
    // 长满时每天造 1 个；钍的半衰期 1.4e10 年，几天里造的快慢不变
    const full = saltAfter(200, 0, 1, 4);
    for (const d of [0.5, 2, 4, 8, 20]) agree(saltAfter(d, 0, 1, 4) + full * 0.5 ** (d / 4), full, 'p1：两边加起来是一整份', 1e-5);
    agree(timeToHalf(1), 4, 'p1：约四天长回一半', 1e-4);
    const thoriumLossInMonth = 1 - 0.5 ** (30 / 365.25 / 1.4e10);
    const A = thoriumLossInMonth < 1e-10; // 造的快慢只看钍有多少，钍没有少
    const B = Math.abs(saltAfter(4, 0, 1, 4) / full - 0.5) > 1e-3; // 造的快慢不变时要是长不成那样，才轮得到「造得更快」
    const C = Math.abs(timeToHalf(0.5) - 8) < 1;
    /** 分干净以后，32 天里每隔 gap 天分一次，总共拿到几个。 */
    const milked = (gap: number): number => {
      let got = 0;
      for (let day = gap; day <= 32; day += gap) got += saltAfter(gap, 0, 1, 4);
      return got;
    };
    const daily = milked(1) / full;
    const weekly = milked(8) / full;
    const D = daily < weekly;
    agree(daily, 32 * (1 - 2 ** -0.25), 'p1D：每天分一次，总共约 5.1 份', 1e-4);
    agree(weekly, 3, 'p1D：八天分一次，总共 3 份', 1e-4);
    const second = saltAfter(8, 0, 1, 4) / full;
    const E = Math.abs(second - 0.75) < 0.01;
    agree(timeToHalf(0.5), 4, 'p1C：长得少一半，快慢却一样', 1e-4);

    // ---------- p2 ----------
    const counts = [1000, 600, 400, 300, 250];
    const naive = bisect((h) => 1000 * 0.5 ** (60 / h) - 600, 10, 600);
    const mix = unmix(counts);
    counts.forEach((c, k) => agree(mix.stay + mix.quick * mix.keep ** k, c, `p2：第 ${k} 小时的读数`, 1e-6));
    const short = bisect((h) => 0.5 ** (60 / h) - mix.keep, 10, 600);
    let quick = mix.quick;
    for (let k = 0; k < 14; k++) quick *= mix.keep;
    const late = mix.stay + quick;
    check(Math.abs(late - 1000 * 0.6 ** 14) > 100, 'p2：只当一种核算到第 14 小时，差得远');

    // ---------- p3 ----------
    const radium = 0.8;
    const perYear = Math.LN2 / 22.3;
    const today = (start: number, years: number): number => rk4((_t, [a]) => [perYear * (radium - a)], [start], 0, years, 6000)[0];
    const smelted = (years: number): number => bisect((a) => today(a, years) - 8.5, 1, 1e6);
    const atSmelting = smelted(300);
    const milligrams = (1e5 * smelted(31)) / 7.46e5;
    check(today(10, 300) < 1, 'p3：真有三百年的铅白，铅-210 该和镭差不多');
    const uranium = (100 * atSmelting) / 7.46e5;
    // 题面的铀活度：4.468e9 年、238.05 克每摩尔
    agree((Math.LN2 / (4.468e9 * 365.25 * 1440)) * (6.02214e23 / 238.05), 7.46e5, 'p3：1 克铀每分钟的个数', 2e-3);

    // ---------- p4 ----------
    const chance = 5.81e-11;
    const rows = [
      { k: 2.0e8, ar: 329.2 },
      { k: 1.0e9, ar: 418.4 },
    ];
    /** t 年后氩-40 比氩-36。 */
    const argon = (k: number, trapped: number, t: number): number => {
      let r = trapped;
      const whole = Math.floor(t);
      for (let i = 0; i < whole; i++) r += k * chance;
      return r + (t - whole) * k * chance;
    };
    const age = (row: { k: number; ar: number }, trapped: number): number => bisect((t) => argon(row.k, trapped, t) - row.ar, 0, 20000);
    const air = rows.map((r) => age(r, 295.5));
    const trapped = bisect((q) => age(rows[0], q) - age(rows[1], q), 200, 329);
    const truth = age(rows[0], trapped);
    agree(truth, 1997 - 79, 'p4：两口同岁时正是 1997 年和 79 年差的年数', 2e-3);
    if (process.argv.includes('--show')) console.log({ second, naive, mix, short, late, daily, weekly, atSmelting, uranium, milligrams, air, trapped, truth });

    return {
      p1: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p2: { type: 'tuple', value: [naive, short, late] },
      p3: { type: 'tuple', value: [atSmelting / 1e4, uranium, milligrams] },
      p4: { type: 'tuple', value: [air[0], air[1], truth, trapped] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
