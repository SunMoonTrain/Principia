// 独立验算 math.statistics.hypothesis-tests 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// p1、p2 逐种情形数；p3、p4 的 Φ 自己积，另用二项分布逐项加核对近似，再把常见的错答案过一遍判题规则。
// 单独运行：npx tsx tools/verify/math.statistics.hypothesis-tests.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (z: number): number => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** 标准正态分布的分布函数：从 0 积到 |x|，辛普森公式。 */
function Phi(x: number): number {
  const a = Math.abs(x);
  const m = 2000;
  const h = a / m;
  let s = phi(0) + phi(a);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * phi(i * h);
  const half = (s * h) / 3;
  return x >= 0 ? 0.5 + half : 0.5 - half;
}

const LF: number[] = [0];
for (let i = 1; i <= 20000; i++) LF.push(LF[i - 1] + Math.log(i));
/** P(B(n,p) = k)。 */
const binom = (n: number, p: number, k: number): number =>
  k < 0 || k > n ? 0 : Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));
/** P(B(n,p) ≥ k)。 */
function binomAtLeast(n: number, p: number, k: number): number {
  let s = 0;
  for (let i = k; i <= n; i++) s += binom(n, p, i);
  return s;
}

const popcount = (x: number): number => {
  let c = 0;
  for (let y = x; y; y &= y - 1) c++;
  return c;
};

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/** p1 摆法一：n 杯里前一半是先奶的，枚举所有「挑一半」的挑法，数认反不超过一对的占几分之几。 */
function pickHalf(n: number): number {
  const half = n / 2;
  const milk = (1 << half) - 1;
  let all = 0;
  let good = 0;
  for (let pick = 0; pick < 1 << n; pick++) {
    if (popcount(pick) !== half) continue;
    all++;
    if (half - popcount(pick & milk) <= 1) good++;
  }
  return good / all;
}
/** p1 摆法二：n 杯各抛硬币，枚举所有答法，数说错不超过一杯的占几分之几。 */
function coinEach(n: number): number {
  let good = 0;
  for (let e = 0; e < 1 << n; e++) if (popcount(e) <= 1) good++;
  return good / 2 ** n;
}

export const verification: Verification = {
  lesson: 'math.statistics.hypothesis-tests',
  notes: {
    p1: '两种摆法都把瞎猜的各种结果枚举出来数。摆法一 10 杯 26/252=10.3%、12 杯 37/924=4.0%；摆法二 7 杯 8/128=6.25%、8 杯 9/256=3.5%；再往上几档都不回到 5% 以上',
    p2: '枚举两颗骰子的 36 种（整数权重，长骰子 1:2:5 的份数、好骰子各 1 份），11 种和的似然比用整数交叉相乘比大小；5 和 9 都是 0.625，不只在五个选项里最小，在 11 种和里也最小；7 是 1.125，挑「7」的错答案会判错',
    p3: '(1) 2^-82；(2) 用二分法解「一年里男孩多的概率的 82 次方是一半」：自己积的 Φ、题面的 Φ(2.39)、二项分布逐项加（男女一样多不算男孩多），三种算法都约是 51.1%。解答里 0.516 时的 97% 也逐项加过',
    p4: '一家看不出的机会照题面取 0.552，十家、一百家的票数用二项分布逐项加；一百家另用题面说的正态近似核对。用自己积的 Φ、或把 0.552 舍成 0.55 往下算，也都判对。另把 50 人对 50 人的二项分布逐项加出一家看不出的机会 0.536，核对解答末段',
  },
  compute() {
    if (Math.abs(Phi(2.39) - 0.9916) > 5e-5) throw new Error('题面的 Φ(2.39) 不对');
    if (Math.abs(Phi(0.13) - 0.552) > 5e-4) throw new Error('题面的 Φ(0.13) 不对');
    for (const [z, given] of [[0.85, 0.802], [0.95, 0.829], [1.05, 0.853]]) {
      if (Math.abs(Phi(z) - given) > 5.1e-4) throw new Error(`题面的 Φ(${z}) 不对`);
    }

    // ---- p1 ----
    let first = 0;
    for (let n = 2; n <= 20; n += 2) {
      const ok = pickHalf(n) <= 0.05;
      if (ok && !first) first = n;
      if (!ok && first) throw new Error(`p1：摆法一 ${n} 杯又超过 5%`);
    }
    let second = 0;
    for (let n = 1; n <= 20; n++) {
      const ok = coinEach(n) <= 0.05;
      if (ok && !second) second = n;
      if (!ok && second) throw new Error(`p1：摆法二 ${n} 杯又超过 5%`);
    }

    // ---- p2：长骰子 3、4 各 2/24，其余各 5/24；好骰子各 4/24 ----
    const long = [5, 5, 2, 2, 5, 5];
    if (long.reduce((s, w) => s + w, 0) !== 24) throw new Error('p2：概率加起来不是 1');
    const num = new Array<number>(13).fill(0);
    const den = new Array<number>(13).fill(0);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      num[i + j + 2] += long[i] * long[j];
      den[i + j + 2] += 16;
    }
    const sums = [5, 6, 7, 8, 9];
    const notBigger = (s: number, t: number): boolean => num[s] * den[t] <= num[t] * den[s];
    const last = sums.filter((s) => sums.every((t) => notBigger(s, t)));
    for (let t = 2; t <= 12; t++) if (!last.every((s) => notBigger(s, t))) throw new Error(`p2：和是 ${t} 的似然比更小`);
    const chosen = last.map((s) => sums.indexOf(s) + 1);

    // ---- p3 ----
    const p3a = 2 ** -82 * 1e25;
    const solve = (f: (p: number) => number, target: number): number => {
      let [lo, hi] = [0.5, 0.6];
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (f(mid) < target) lo = mid;
        else hi = mid;
      }
      return (lo + hi) / 2;
    };
    const lift = (p: number): number => (p - 0.5) * Math.sqrt(11000 / (p * (1 - p)));
    const p3b = 100 * solve((p) => Phi(lift(p)) ** 82, 0.5);
    const others = [100 * solve(lift, 2.39), 100 * solve((p) => binomAtLeast(11000, p, 5501) ** 82, 0.5)];
    for (const v of others) if (v.toFixed(1) !== '51.1') throw new Error(`p3：另一种算法得 ${v}`);
    if (!judgedRight(51.1, p3b, 0.055) || !judgedRight(2.07, p3a, 0.055)) throw new Error('p3：照题面位数填会判错');
    for (const wrong of [50, 51.6, 51, 52]) if (judgedRight(wrong, p3b, 0.055)) throw new Error(`p3：错答案 ${wrong} 会判对`);
    if ((binomAtLeast(11000, 0.516, 5501) ** 82).toFixed(2) !== '0.97') throw new Error('p3：解答里的 97% 不对');

    // ---- p4 ----
    const [q1, q2, n] = [0.3, 0.15, 50];
    const shift = (q1 - q2) / Math.sqrt((q1 * (1 - q1) + q2 * (1 - q2)) / n);
    const power = Phi(shift - 1.96);
    if (Phi(-shift - 1.96) > 1e-3) throw new Error('p4：另一头不能略去');
    const vote = (hospitals: number, miss: number): number => binomAtLeast(hospitals, miss, Math.floor(hospitals / 2) + 1);
    const p4a = vote(10, 0.552);
    const p4b = vote(100, 0.552);
    const approx = Phi((55.2 - 50.5) / Math.sqrt(100 * 0.552 * 0.448));
    if (Math.abs(approx - p4b) > 0.001) throw new Error('p4：正态近似和逐项加差得太多');
    if (Phi(shift * Math.sqrt(10) - 1.96) <= 0.999) throw new Error('p4：合起来的功效不到 99.9%');
    if (vote(1000, 0.552) <= 0.999) throw new Error('p4：一千家投错的机会不到 99.9%');
    for (const miss of [1 - power, 0.55]) {
      if (!judgedRight(Number(vote(10, miss).toFixed(2)), p4a, 0.015)) throw new Error(`p4：一家取 ${miss}，十家会判错`);
      if (!judgedRight(Number(vote(100, miss).toFixed(2)), p4b, 0.015)) throw new Error(`p4：一家取 ${miss}，一百家会判错`);
    }
    if (judgedRight(0.55, p4a, 0.015) || judgedRight(0.55, p4b, 0.015)) throw new Error('p4：把一家的 0.55 当答案会判对');
    // 忘了取 50.5（把界线当成 51 或 50）得到的、方向弄反得到的，都应判错
    for (const wrong of [0.8, 0.802, 0.85, 0.853, 0.17]) if (judgedRight(wrong, p4b, 0.015)) throw new Error(`p4：错答案 ${wrong} 会判对`);
    // 一家的功效，逐项加（v 用两组各自的死亡率估；两组都没有死人或都死光时不拒绝）
    let exact = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const [a, b] = [i / n, j / n];
      if (Math.abs(a - b) > 1.96 * Math.sqrt((a * (1 - a) + b * (1 - b)) / n)) exact += binom(n, q1, i) * binom(n, q2, j);
    }
    if (Math.abs(exact - power) > 0.03) throw new Error(`p4：逐项加的功效 ${exact} 离近似值太远`);
    const told = [10, 100, 1000].map((h) => vote(h, 1 - exact).toFixed(2)).join('、');
    if (told !== '0.47、0.73、0.99') throw new Error(`p4：解答末段的三个数应是 ${told}`);

    return {
      p1: { type: 'tuple', value: [first, second] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: [p4a, p4b] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
