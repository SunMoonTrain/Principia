// 独立验算 math.statistics.sequential-testing 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// p1 枚举八种走法；p2 用二项分布逐项加，曾经到过 20 元的机会用逐步递推；p3、p4 直接算，再把常见的错答案过一遍判题规则。
// 单独运行：npx tsx tools/verify/math.statistics.sequential-testing.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const LF: number[] = [0];
for (let i = 1; i <= 2000; i++) LF.push(LF[i - 1] + Math.log(i));
/** P(B(n,p) = k)。 */
const binom = (n: number, p: number, k: number): number =>
  k < 0 || k > n ? 0 : Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/** p1：最多 cap 张，一旦领先就收工。枚举 2^cap 种等可能的对错，返回 [领先着收工的概率, 说对的张数 ÷ 翻过的张数]。 */
function rhine(cap: number): [number, number] {
  let ahead = 0;
  let hits = 0;
  let cards = 0;
  for (let w = 0; w < 1 << cap; w++) {
    let right = 0;
    let n = 0;
    while (n < cap) {
      if ((w >> n) & 1) right++;
      n++;
      if (2 * right > n) break;
    }
    if (2 * right > n) ahead++;
    hits += right;
    cards += n;
  }
  return [ahead / 2 ** cap, hits / cards];
}

/** p2：每次押一半，乘 1.5 或 0.5。返回押完 n 次时的平均数和手里不少于 1 元的概率。 */
function halfBet(n: number): { mean: number; atLeastOne: number } {
  let mean = 0;
  let atLeastOne = 0;
  for (let w = 0; w <= n; w++) {
    const logM = w * Math.log(1.5) + (n - w) * Math.log(0.5);
    const p = binom(n, 0.5, w);
    mean += p * Math.exp(logM);
    if (logM >= 0) atLeastOne += p;
  }
  return { mean, atLeastOne };
}
/** p2：n 次以内曾经不少于 target 元的概率，按猜对的次数逐步递推，到过线的取走。 */
function everReached(n: number, target: number): number {
  let row = new Map<number, number>([[0, 1]]);
  let hit = 0;
  for (let t = 1; t <= n; t++) {
    const next = new Map<number, number>();
    for (const [w, p] of row) {
      for (const up of [0, 1]) {
        const v = w + up;
        if (v * Math.log(1.5) + (t - v) * Math.log(0.5) >= Math.log(target)) hit += p / 2;
        else next.set(v, (next.get(v) ?? 0) + p / 2);
      }
    }
    row = next;
  }
  return hit;
}

/** p3：一处相同、一处不同各得几个分班。 */
const same = 10 * Math.log10(1 / 17 / (1 / 26));
const diff = 10 * Math.log10(16 / 17 / (25 / 26));
const p3score = 16 * same + 184 * diff;
const p3perLetter = same / 17 + (16 * diff) / 17;
const p3length = 17 / p3perLetter;

/** p4：[年份, 他签的, 该签的]。平均数是两倍对一倍，泊松似然比是 2^x e^{-λ}。 */
const shipman: [number, number, number][] = [
  [1977, 3, 2.44],
  [1978, 12, 4.87],
  [1979, 17, 5.68],
  [1980, 14, 5.68],
  [1981, 17, 4.33],
  [1982, 10, 3.79],
];
/** 泊松概率的对数。 */
const logPoisson = (x: number, m: number): number => x * Math.log(m) - m - LF[x];
function alarmYear(line: number, cumulative = true): number {
  let s = 0;
  for (const [year, x, m] of shipman) {
    const step = logPoisson(x, 2 * m) - logPoisson(x, m);
    s = cumulative ? s + step : step;
    if (s >= Math.log(line)) return year;
  }
  return NaN;
}

export const verification: Verification = {
  lesson: 'math.statistics.sequential-testing',
  notes: {
    p1: '枚举三张牌的 8 种对错，逐种照规矩走到收工：领先着收工 5/8；说对的张数、翻过的张数各自加起来相除得 1/2。三张都翻完才算（0.5）、每人自己的正确率再平均（2/3）这两种错答案都判错',
    p2: '猜对 w 次时本钱是 1.5^w·0.5^(100−w)，用二项分布逐项加：平均 1 元，押完还有 1 元或更多的约 0.33%；曾经到过 20 元的，一百次以内约 4.1%，两千次以内也是 4.1%，都不过 1/20',
    p3: '相同一处 10lg(26/17)，不同一处 10lg((16/17)/(25/26))，总分 12.42；真的对准时每处平均 0.02105，17 除以它是 807.4。用 12.4 和 810 过判题规则，判对；只加相同的 16 处（29.5）判错。中间量各留两位小数会算成约 710，判错，留三位（1.845、0.093）得 810，判对',
    p4: '逐年用两个泊松概率的对数相减，头四年年底的累计似然比是 0.70、21.9、9806、54.8 万：到 100 是 1979 年底，到 25000 是 1980 年底。单看一年、不累计，1979 年是 447，第（1）问碰巧同一个答案；到 25000 则六年里没有',
  },
  compute() {
    // ---- p1 ----
    const [aheadP, share] = rhine(3);
    if (judgedRight(0.5, aheadP, 0) || judgedRight(2 / 3, share, 0)) throw new Error('p1：常见的错答案会判对');

    // ---- p2 ----
    const h = halfBet(100);
    const ever100 = everReached(100, 20);
    const everLong = everReached(2000, 20);
    const holds = [
      Math.abs(h.mean - 1) < 1e-9 && h.atLeastOne < 0.01,
      Math.abs(h.atLeastOne - 0.5) < 0.1,
      h.mean < 1 - 1e-9,
      Math.abs(ever100 - 0.2) < 0.05,
      everLong > 0.999, // 维尔不等式：再长也不过 1/20
    ];
    const chosen = holds.flatMap((ok, i) => (ok ? [i + 1] : []));
    if (everLong > 1 / 20) throw new Error('p2：曾经到过 20 元的机会超过了 1/20');

    // ---- p3 ----
    if (!judgedRight(12.4, p3score, 0.05) || !judgedRight(810, p3length, 5)) throw new Error('p3：照题面位数填会判错');

    // ---- p4 ----
    const first = alarmYear(100);
    const second = alarmYear(25000);

    if (process.env.SHOW) {
      console.log({ aheadP, share, mean: h.mean, atLeastOne: h.atLeastOne, ever100, everLong, same, diff, p3perLetter, p3score, p3length });
      console.log({ single100: alarmYear(100, false), single25000: alarmYear(25000, false) });
      let s = 0;
      for (const [year, x, m] of shipman) console.log(year, Math.exp((s += logPoisson(x, 2 * m) - logPoisson(x, m))));
    }
    return {
      p1: { type: 'tuple', value: [aheadP, share] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3score, p3length] },
      p4: { type: 'tuple', value: [first, second] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
