// 独立验算 math.statistics.confidence-intervals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：上限用二分法解「全平安的机会正好 5%」，不用反解的公式。第 2 题：两次平均的差直接做二重积分。
// 第 3 题：下端照「离得不超过 1.96 个自己的标准差就留下」二分去找，不套区间的公式。第 4 题：正态近似算出答案，再用二项分布逐项加核对。
// 单独运行：npx tsx tools/verify/math.statistics.confidence-intervals.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (z: number): number => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** 标准正态分布的分布函数：从 0 积到 |x|，辛普森公式。 */
function Phi(x: number): number {
  const a = Math.abs(x);
  const m = 400;
  const h = a / m;
  let s = phi(0) + phi(a);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * phi(i * h);
  const half = (s * h) / 3;
  return x >= 0 ? 0.5 + half : 0.5 - half;
}

/** 在 [lo, hi] 上找 good 由假变真的分界（lo 处为假，hi 处为真）。 */
function boundary(good: (x: number) => boolean, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (good(m)) b = m;
    else a = m;
  }
  return (a + b) / 2;
}

/** n 次都平安的机会：一次一次乘（n 很大时用平方法）。 */
function allSafe(p: number, n: number): number {
  let r = 1;
  let base = 1 - p;
  for (let k = n; k > 0; k = Math.floor(k / 2)) {
    if (k % 2 === 1) r *= base;
    base *= base;
  }
  return r;
}

/** B(n, p) 取各个值的概率，从众数往两边递推再归一。 */
function binomialRow(n: number, p: number): Float64Array {
  const q = new Float64Array(n + 1);
  const mode = Math.min(n, Math.floor((n + 1) * p));
  q[mode] = 1;
  for (let k = mode; k < n; k++) q[k + 1] = q[k] * ((n - k) / (k + 1)) * (p / (1 - p));
  for (let k = mode; k > 0; k--) q[k - 1] = q[k] * (k / (n - k + 1)) * ((1 - p) / p);
  const total = q.reduce((s, x) => s + x, 0);
  return q.map((x) => x / total);
}

/** 整个教科书区间在 0.5 上方的机会，由二项分布逐项加。trueSe：标准误差用 p̂ 算；否则一律 1/(2√n)。 */
function detect(n: number, p: number, trueSe: boolean): number {
  const row = binomialRow(n, p);
  let s = 0;
  for (let k = 0; k <= n; k++) {
    const h = k / n;
    const se = trueSe ? Math.sqrt((h * (1 - h)) / n) : 0.5 / Math.sqrt(n);
    if (h - 1.96 * se > 0.5) s += row[k];
  }
  return s;
}

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.statistics.confidence-intervals',
  notes: {
    p1: '0.99 连乘 24 次；上限用二分法解「24 次全平安的机会 = 5%」；次数在十万分之一处用平方法连乘，二分找到第一个使机会不超过 5% 的次数 299572，除以 365 得 820.7 年。用三的规则近似是 12.5%、822 年，把握 90% 是 9.1%、631 年，威尔逊的上端是 13.8%',
    p2: '两次平均各自标准正态，对第一次的位置积分「第二次落在左右 1.96 以内」的机会，得 0.8342；错答案 0.95、0.67（用了 Φ(0.98)）都判错',
    p3: '对每家店二分找最小的、离好评率不超过 1.96 个自己标准差的 p：甲 0.438、乙 0.865、丙 0.910；五个选项里只有丙、乙、甲相合。把 1.96 换成 1.645、2.576 次序不变',
    p4: '1 − Φ(1.96 − 1.6) 和 ((1.96 + 1.645)/0.016)²。二项分布逐项加，抛一万次得 0.363（标准误差用 p̂）和 0.356（一律取 1/(2√n)），抛 50766 次得 0.950；错答案 0.95（只看 1.6）、4.23 万（1.96 错用成 1.645）、1.5 万（只让半宽等于 0.008）都判错',
  },
  compute() {
    for (const [z, given] of [[0.98, 0.8365], [1.386, 0.9171], [1.96, 0.975], [0.36, 0.641], [1.6, 0.945], [1.645, 0.95]]) {
      if (Math.abs(Phi(z) - given) > (given > 0.96 || z === 0.98 || z === 1.386 ? 6e-5 : 6e-4)) throw new Error(`题面的 Φ(${z}) 不对：${Phi(z)}`);
    }

    // ---- p1 ----
    const engineer = 100 * allSafe(0.01, 24);
    const limit = 100 * boundary((p) => allSafe(p, 24) <= 0.05, 0, 1);
    let lo = 0;
    let hi = 1e7;
    while (hi - lo > 1) {
      const m = Math.floor((lo + hi) / 2);
      if (allSafe(1e-5, m) <= 0.05) hi = m;
      else lo = m;
    }
    const years = hi / 365;

    // ---- p2：Z1、Z2 独立标准正态，P(|Z2 − Z1| ≤ 1.96) ----
    let land = 0;
    const h2 = 0.01;
    for (let i = -900; i <= 900; i++) {
      const z = i * h2;
      land += phi(z) * (Phi(z + 1.96) - Phi(z - 1.96)) * h2;
    }

    // ---- p3 ----
    const lower = (k: number, n: number, z: number): number => {
      const hat = k / n;
      return boundary((p) => Math.abs(hat - p) <= z * Math.sqrt((p * (1 - p)) / n), 1e-9, hat - (hat === 1 ? 1e-9 : 0));
    };
    const shops: [string, number, number][] = [['甲', 3, 3], ['乙', 48, 50], ['丙', 190, 200]];
    const order = (z: number): string => [...shops].sort((a, b) => lower(b[1], b[2], z) - lower(a[1], a[2], z)).map((s) => s[0]).join('');
    const options = ['甲乙丙', '甲丙乙', '乙丙甲', '丙乙甲', '乙甲丙'];
    if (order(1.645) !== order(1.96) || order(2.576) !== order(1.96)) throw new Error('p3：换把握次序变了');

    // ---- p4 ----
    const found = 1 - Phi(1.96 - 0.008 * 2 * Math.sqrt(10000));
    // 题面给了 Φ(1.645)≈0.950，照题面的值算；用更准的 1.64485 得 5.0762 万，填进去一样判对
    const need = ((1.96 + 1.645) / 0.016) ** 2;
    const exact = ((1.96 + boundary((z) => Phi(z) >= 0.95, 0, 5)) / 0.016) ** 2;
    if (Math.round(exact / 100) !== Math.round(need / 100)) throw new Error('p4：用准的分位数，两位小数就变了');
    for (const trueSe of [true, false]) {
      if (Math.abs(detect(10000, 0.508, trueSe) - found) > 0.005) throw new Error('p4：二项分布和正态近似差得多');
      if (Math.abs(detect(Math.round(need), 0.508, trueSe) - 0.95) > 0.002) throw new Error('p4：5.08 万次够不到 95%');
    }

    // 照题面的位数填，都该判对；常见的错答案都该判错（容差照题面位数的半个到一个末位试）
    const checks: [string, number, number, number, number[]][] = [
      ['p1 一', 79, engineer, 0.5, [76, 24, 21]],
      ['p1 二', 11.7, limit, 0.05, [12.5, 9.1, 13.8]],
      ['p1 三', 821, years, 0.5, [822, 300, 631]],
      ['p2', 0.83, land, 0.005, [0.95, 0.67, 0.92]],
      ['p4 一', 0.36, found, 0.005, [0.64, 0.95, 0.5]],
      ['p4 二', 5.08, need / 1e4, 0.005, [4.23, 1.5, 1.06]],
    ];
    for (const [name, right, value, abs, wrong] of checks) {
      if (!judgedRight(right, value, abs)) throw new Error(`${name}：照题面位数填 ${right} 会判错（${value}）`);
      for (const w of wrong) if (judgedRight(w, value, abs)) throw new Error(`${name}：错答案 ${w} 会判对`);
    }

    return {
      p1: { type: 'tuple', value: [engineer, limit, years] },
      p2: { type: 'number', value: land },
      p3: { type: 'choice', value: [options.indexOf(order(1.96)) + 1] },
      p4: { type: 'tuple', value: [found, need / 1e4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
