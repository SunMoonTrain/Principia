// 独立验算 math.statistics.bayesian-inference 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// p1 把平铺的量切成等宽小格数格子，再用长度之比对一遍；p2 对两种说法逐次飞行更新；p3、p4 直接对「平的先验 × 逐次开出的机会」做数值积分，不用贝塔分布的公式。常见的错答案过一遍判题规则。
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

/** p1：某个量在 [lo, hi] 上平铺，数「酒不超过水的两倍」的格子占几成。ratio 把这个量换成「酒是水的几倍」。 */
function flat(lo: number, hi: number, ratio: (u: number) => number): number {
  const n = 2_400_000;
  let yes = 0;
  for (let i = 0; i < n; i++) if (ratio(lo + ((i + 0.5) * (hi - lo)) / n) <= 2) yes++;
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

/** p4：甲、乙各取平的先验，返回 [甲比乙大的把握, 照把握抽签时下一个人治好的机会, 一半一半分, 全用甲]。 */
function thompson(a: [number, number], b: [number, number]): [number, number, number, number] {
  const n = 40000;
  const fa = flatPosterior(...a);
  const fb = flatPosterior(...b);
  let za = 0;
  let zb = 0;
  let ma = 0;
  let mb = 0;
  let win = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const pa = fa(t);
    const pb = fb(t);
    win += pa * (zb + pb / 2);
    za += pa;
    zb += pb;
    ma += pa * t;
    mb += pb * t;
  }
  const w = win / (za * zb);
  const meanA = ma / za;
  const meanB = mb / zb;
  return [w, w * meanA + (1 - w) * meanB, (meanA + meanB) / 2, meanA];
}

export const verification: Verification = {
  lesson: 'math.statistics.bayesian-inference',
  notes: {
    p1: '三种平铺各切 240 万格数格子，得 0.625、0.9375、0.8333，和长度之比相同。甲乙填反、丙按 0 到 1 平铺（2/3）都判错',
    p2: '逐次更新：24 次平安后管理层对工程师 1.27 比 1；25 次以后工程师 786 比 1，下一次的机会 0.009987；工程师事先千分之一时，管理层仍领先 1.27 比 1；头一次就出事，赔率和最后一次出事一模一样。所以 B、D',
    p3: '（1）对 θ^10(1-θ) 数值积分，7.70%。（2）正态近似用峰的位置 10/11 和标准差 0.00867，66.2%；用题面两位的 Φ 值得 66.1%；不用近似、直接积分得 66.3%。三样取整都是 66。忘了平的先验那个 1（7.0）、标准差里的次数写成 1000（64）都判错',
    p4: '两块后验在 4 万格上逐格相加，甲比乙大的把握 0.897（把两个多项式乘开积分，准确值 113/126），下一个人治好的机会 0.632。一半一半分得 0.50、全用甲得 0.67、直接用 3/4 和 1/4 得 0.69，都判错',
  },
  compute() {
    // ---- p1 ----
    const wine = [flat(1 / 3, 3, (u) => u), flat(1 / 3, 3, (u) => 1 / u), flat(1 / 4, 3 / 4, (u) => u / (1 - u))];
    const lengths = [(2 - 1 / 3) / (3 - 1 / 3), (3 - 1 / 2) / (3 - 1 / 3), (2 / 3 - 1 / 4) / (1 / 2)];
    if (wine.some((w, i) => Math.abs(w - lengths[i]) > 2e-6)) throw new Error('p1：两种算法对不上');

    if (judgedRight(0.938, lengths[0], 0.0006) || judgedRight(2 / 3, lengths[2], 0.0006)) throw new Error('p1：常见的错答案会判对');
    if (![0.625, 0.938, 0.833].every((x, i) => judgedRight(x, lengths[i], 0.0006))) throw new Error('p1：照题面位数填会判错');

    // ---- p2 ----
    const calm = Array<boolean>(24).fill(false);
    const after24 = engineer(calm, 0.5);
    const after25 = engineer([...calm, true], 0.5);
    const sceptic = engineer([...calm, true], 0.001);
    const crashFirst = engineer([true, ...calm], 0.5);
    const next = after25 * 0.01 + (1 - after25) * 1e-5;
    const truth = [
      (1 - after24) / after24 > 2,
      after25 / (1 - after25) > 700,
      Math.abs(next - 1 / 25) < 0.005,
      sceptic < 0.5 && (1 - sceptic) / sceptic < 2,
      crashFirst > after25 * (1 + 1e-9),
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
    const [better, cured, half, allA] = thompson([3, 1], [1, 3]);
    if (Math.abs(better - 113 / 126) > 1e-6) throw new Error('p4：两种算法对不上');

    if (!judgedRight(0.9, better, 0.0055) || !judgedRight(0.63, cured, 0.0055)) throw new Error('p4：照题面位数填会判错');
    if ([half, allA, better * 0.75 + (1 - better) * 0.25].some((x) => judgedRight(x, cured, 0.0055))) throw new Error('p4：常见的错答案会判对');

    if (process.env.SHOW) {
      console.log({ wine, after24odds: (1 - after24) / after24, after25odds: after25 / (1 - after25), next, sceptic: (1 - sceptic) / sceptic, crashFirst, after25, truth });
      console.log({ small, normal, exact, fromTable, sd, forgotOne, wrongN });
      console.log({ better, cured, half, allA });
    }
    return {
      p1: { type: 'tuple', value: lengths },
      p2: { type: 'choice', value: truth.flatMap((t, i) => (t ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [small, normal] },
      p4: { type: 'tuple', value: [better, cured] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
