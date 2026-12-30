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
    p3: '(1) 2^-82；(2) 每年男孩多的概率：题面的 Φ(3.36)、自己积的 Φ、加连续性修正、二项分布逐项加，四种算法的 82 次方都约是 0.97。男女一样多（各 5500）不算男孩多；算进去也不变',
    p4: '照讲解的近似式求一家的功效，两头都算和只算一头差不到 0.0001；票数用二项分布逐项加。照题面给的 Φ(0.13) 算和自己积的 Φ 算都判对。另把 50 人对 50 人的二项分布逐项加出一家的功效作对照',
  },
  compute() {
    if (Math.abs(Phi(3.36) - 0.99961) > 5e-6) throw new Error('题面的 Φ(3.36) 不对');
    if (Math.abs(Phi(0.13) - 0.552) > 5e-4) throw new Error('题面的 Φ(0.13) 不对');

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
    const mean = 11000 * 0.516;
    const sd = Math.sqrt(11000 * 0.516 * 0.484);
    const p3b = Phi((mean - 5500) / sd) ** 82;
    const others = [0.99961 ** 82, Phi((mean - 5500.5) / sd) ** 82, binomAtLeast(11000, 0.516, 5501) ** 82, binomAtLeast(11000, 0.516, 5500) ** 82];
    for (const v of others) if (v.toFixed(2) !== '0.97') throw new Error(`p3：另一种算法得 ${v}`);
    for (const wrong of [0.99961, 0.516 ** 82, 1 - p3b]) if (judgedRight(wrong, p3b, 0.0055)) throw new Error(`p3：错答案 ${wrong} 会判对`);

    // ---- p4 ----
    const [q1, q2, n] = [0.3, 0.15, 50];
    const shift = (q1 - q2) / Math.sqrt((q1 * (1 - q1) + q2 * (1 - q2)) / n);
    const power = Phi(shift - 1.96);
    if (Phi(-shift - 1.96) > 1e-3) throw new Error('p4：另一头不能略去');
    const vote = (miss: number): number => binomAtLeast(10, miss, 6);
    const p4a = 10 * (1 - power);
    const p4b = vote(1 - power);
    if (Phi(shift * Math.sqrt(10) - 1.96) <= 0.999) throw new Error('p4：合起来的功效不到 99.9%');
    if (!judgedRight(5.52, p4a, 0.04) || Math.abs(vote(0.552) - p4b) > 0.005) throw new Error('p4：用题面给的 Φ 值算，差得太多');
    // 一家的功效，逐项加（v 用两组各自的死亡率估；两组都没有死人或都死光时不拒绝）
    let exact = 0;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const [a, b] = [i / n, j / n];
      if (Math.abs(a - b) > 1.96 * Math.sqrt((a * (1 - a) + b * (1 - b)) / n)) exact += binom(n, q1, i) * binom(n, q2, j);
    }
    if (Math.abs(exact - power) > 0.03) throw new Error(`p4：逐项加的功效 ${exact} 离近似值太远`);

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
