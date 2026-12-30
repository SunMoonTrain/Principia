// 独立验算 math.statistics.bayesian-inference 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// p1 把平铺的量切成等宽小格数格子，再用长度之比对一遍；p2 对两种说法逐次飞行更新；p3 和 p4 第一空直接对「平的先验 × 逐次开出的机会」做数值积分，不用贝塔分布的公式；p4 第二空把全部策略列出来比，二分找分界，再用倒推的递归对一遍。常见的错答案过一遍判题规则。
// 单独运行：npx tsx tools/verify/math.statistics.bayesian-inference.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/** 中点法。 */
function integrate(f: (x: number) => number, a: number, b: number, n = 20000): number {
  const h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h);
  return s * h;
}

/** p1：某个量在 [lo, hi] 上平铺，数「水不超过酒的 1.25 倍」的格子占几成。ratio 把这个量换成「水是酒的几倍」。 */
function flat(lo: number, hi: number, ratio: (u: number) => number): number {
  const n = 2_400_000;
  let yes = 0;
  for (let i = 0; i < n; i++) if (ratio(lo + ((i + 0.5) * (hi - lo)) / n) <= 1.25) yes++;
  return yes / n;
}

/** p2：逐次飞行更新两种说法的机会。crash 是每次出没出事，prior 是事先给工程师的机会。返回工程师的机会。 */
function engineer(crash: boolean[], prior: number): number {
  let e = prior;
  let m = 1 - prior;
  for (const c of crash) {
    e *= c ? 0.01 : 0.99;
    m *= c ? 1e-5 : 1 - 1e-5;
    const t = e + m;
    e /= t;
    m /= t;
  }
  return e;
}

/** 平的先验乘「blank 张空签、prize 张中签」的机会，除以峰值防下溢。 */
function flatPosterior(blank: number, prize: number): (t: number) => number {
  const top = blank / (blank + prize);
  const peak = blank * Math.log(top) + prize * Math.log(1 - top);
  return (t) => Math.exp(blank * Math.log(t) + prize * Math.log(1 - t) - peak);
}
function mass(blank: number, prize: number, lo: number, hi: number): number {
  const f = flatPosterior(blank, prize);
  return integrate(f, lo, hi) / integrate(f, 0, 1, 200000);
}

/** 标准正态分布函数，数值积分。 */
const Phi = (z: number): number => 0.5 + integrate((x) => Math.exp((-x * x) / 2), 0, z, 4000) / Math.sqrt(2 * Math.PI);

/** p4 第一空：甲、乙各取平的先验，返回甲比乙大的把握。 */
function better(a: [number, number], b: [number, number]): number {
  const n = 40000;
  const fa = flatPosterior(...a);
  const fb = flatPosterior(...b);
  let za = 0;
  let zb = 0;
  let win = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const pa = fa(t);
    const pb = fb(t);
    win += pa * (zb + pb / 2);
    za += pa;
    zb += pb;
  }
  return win / (za * zb);
}

/** p4 第二空：两个病人，新药的机会 θ 平铺。策略是（头一个用不用新药，好了以后第二个用不用，没好以后用不用），逐条对 θ 积分求平均治好几个，返回头一个用新药、用老药各自最好的数。 */
function bestOfTwo(c: number): { fresh: number; old: number } {
  const best = { fresh: 0, old: 0 };
  for (const first of [true, false]) {
    for (const afterCure of [true, false]) {
      for (const afterFail of [true, false]) {
        const mean = integrate((t) => {
          const p = first ? t : c;
          return p * (1 + (afterCure ? t : c)) + (1 - p) * (afterFail ? t : c);
        }, 0, 1, 2000);
        if (first) best.fresh = Math.max(best.fresh, mean);
        else best.old = Math.max(best.old, mean);
      }
    }
  }
  return best;
}

/** 还有 left 个病人，新药好过 k 次、没好 m 次，往后平均最多治好几个。返回 [这一个用新药, 这一个用老药]。 */
function ahead(k: number, m: number, left: number, c: number): [number, number] {
  if (left === 0) return [0, 0];
  const p = (k + 1) / (k + m + 2);
  return [p * (1 + Math.max(...ahead(k + 1, m, left - 1, c))) + (1 - p) * Math.max(...ahead(k, m + 1, left - 1, c)), c + Math.max(...ahead(k, m, left - 1, c))];
}

/** 头一个仍然值得用新药的最大的 c。 */
function threshold(worth: (c: number) => boolean): number {
  let lo = 0.3;
  let hi = 0.99;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (worth(mid)) lo = mid;
    else hi = mid;
  }
  return lo;
}

export const verification: Verification = {
  lesson: 'math.statistics.bayesian-inference',
  notes: {
    p1: '三种平铺各切 240 万格数格子，甲 25 元、乙 40 元、丙 33.33 元，和长度之比相同。三个人两两买卖，最多稳赚 15 元（向甲买、卖给乙）。只看甲、丙得 8.33 元，丙按 0 到 1 平铺得 55.56 元，都判错',
    p2: '逐次更新：24 次平安后管理层对工程师 1.27 比 1；25 次以后工程师 786 比 1，下一次的机会 0.009987；工程师事先千分之一时，管理层仍领先 1.27 比 1；真相是七十分之一时，逐次抽样 20 万次飞行，工程师的把握冲到 1，不会显出两种说法都不对。所以 B、D',
    p3: '（1）对 θ^10(1-θ) 数值积分，7.70%。（2）正态近似用峰的位置 10/11 和标准差 0.00867，66.2%；用题面两位的 Φ 值得 66.1%；不用近似、直接积分得 66.3%。三样取整都是 66。忘了平的先验那个 1（7.0）、标准差里的次数写成 1000（64）都判错',
    p4: '（1）两块后验在 4 万格上逐格相加，甲比乙大的把握 0.897（准确值 113/126）。（2）8 条策略逐条积分、二分找分界，得 0.5556；用倒推的递归再算一遍，相同，就是 5/9。解答里十个、一百个病人的 0.70、0.87 是同一个递归（记住算过的格子）另算的。只看头一个（0.50）、拿 2/3 当分界（0.67）都判错',
  },
  compute() {
    // ---- p1 ----
    const wine = [flat(1, 2, (u) => u), flat(1 / 2, 1, (u) => 1 / u), flat(1 / 3, 1 / 2, (u) => (1 - u) / u)];
    const lengths = [(1.25 - 1) / (2 - 1), (1 - 4 / 5) / (1 - 1 / 2), (1 / 2 - 4 / 9) / (1 / 2 - 1 / 3)];
    if (wine.some((w, i) => Math.abs(w - lengths[i]) > 2e-6)) throw new Error('p1：两种算法对不上');

    const prices = lengths.map((w) => 100 * w);
    let sure = 0;
    for (const buy of prices) for (const sell of prices) sure = Math.max(sure, sell - buy);
    const wineAnswer = [prices[0], prices[2], sure];
    if (![25, 33.33, 15].every((x, i) => judgedRight(x, wineAnswer[i], 0.006))) throw new Error('p1：照题面位数填会判错');
    if (judgedRight(prices[2] - prices[0], sure, 0.006) || judgedRight(100 * (1 - 4 / 9), prices[2], 0.006)) throw new Error('p1：常见的错答案会判对');

    // ---- p2 ----
    const calm = Array<boolean>(24).fill(false);
    const after24 = engineer(calm, 0.5);
    const after25 = engineer([...calm, true], 0.5);
    const sceptic = engineer([...calm, true], 0.001);
    // 真相是七十分之一：固定种子抽 20 万次飞行，看工程师的把握（用赔率的对数累加，免得溢出）。
    let seed = 20260;
    let logOdds = 0;
    for (let i = 0; i < 200_000; i++) {
      seed = (seed * 48271) % 2147483647;
      logOdds += seed / 2147483647 < 1 / 70 ? Math.log(1000) : Math.log(0.99 / 0.99999);
    }
    const neitherWins = Math.abs(logOdds) < 3;
    const next = after25 * 0.01 + (1 - after25) * 1e-5;
    const truth = [
      (1 - after24) / after24 > 2,
      after25 / (1 - after25) > 700,
      Math.abs(next - 1 / 25) < 0.005,
      sceptic < 0.5 && (1 - sceptic) / sceptic < 2,
      neitherWins,
    ];

    // ---- p3 ----
    const small = 100 * mass(10, 1, 9 / 10, 11 / 12);
    const p = 1000 / 1100;
    const sd = Math.sqrt((p * (1 - p)) / 1100);
    const normal = 100 * (Phi((11 / 12 - p) / sd) - Phi((9 / 10 - p) / sd));
    const exact = 100 * mass(1000, 100, 9 / 10, 11 / 12);
    const fromTable = 100 * (0.808 + 0.853 - 1);
    if (Math.round(normal) !== Math.round(exact) || Math.round(normal) !== Math.round(fromTable)) throw new Error('p3：几种算法取整不一样');

    if (!judgedRight(7.7, small, 0, 0.008) || !judgedRight(66, normal, 0, 0.008)) throw new Error('p3：照题面位数填会判错');
    const forgotOne = 100 * ((11 / 12) ** 10 - 0.9 ** 10);
    const sd1000 = Math.sqrt((p * (1 - p)) / 1000);
    const wrongN = 100 * (Phi((11 / 12 - p) / sd1000) - Phi((9 / 10 - p) / sd1000));
    if (judgedRight(forgotOne, small, 0, 0.008) || judgedRight(wrongN, normal, 0, 0.008)) throw new Error('p3：常见的错答案会判对');

    // ---- p4 ----
    const sureA = better([3, 1], [1, 3]);
    if (Math.abs(sureA - 113 / 126) > 1e-6) throw new Error('p4：两种算法对不上');

    const cut = threshold((c) => bestOfTwo(c).fresh >= bestOfTwo(c).old);
    const cutAgain = threshold((c) => {
      const [fresh, old] = ahead(0, 0, 2, c);
      return fresh >= old;
    });
    if (Math.abs(cut - cutAgain) > 1e-6) throw new Error('p4：两种算法对不上');
    if (!judgedRight(0.9, sureA, 0.0055) || !judgedRight(0.56, cut, 0.0055)) throw new Error('p4：照题面位数填会判错');
    if ([1 / 2, 2 / 3].some((x) => judgedRight(x, cut, 0.0055))) throw new Error('p4：常见的错答案会判对');

    if (process.env.SHOW) {
      console.log({ wine, after24odds: (1 - after24) / after24, after25odds: after25 / (1 - after25), next, sceptic: (1 - sceptic) / sceptic, logOdds, after25, truth });
      console.log({ small, normal, exact, fromTable, sd, forgotOne, wrongN });
      console.log({ sureA, cut, cutAgain });
    }
    return {
      p1: { type: 'tuple', value: wineAnswer },
      p2: { type: 'choice', value: truth.flatMap((t, i) => (t ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [small, normal] },
      p4: { type: 'tuple', value: [sureA, cut] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
