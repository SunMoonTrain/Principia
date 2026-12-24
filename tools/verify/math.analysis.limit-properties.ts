// 独立验算 math.analysis.limit-properties 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.limit-properties.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const M = 1_000_000;

/** 有理数，写成 [分子, 分母]，分母是正数。 */
type Rational = [bigint, bigint];
const gcd = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b));
const reduce = ([a, b]: Rational): Rational => [a / gcd(a, b), b / gcd(a, b)];

/** Richardson 外推：a_n = L + c₁/n + c₂/n² + … 时，用 a(n₀)、a(2n₀)、a(4n₀)… 逐级消去 1/n 的各次项。 */
function richardson(a: (n: number) => number, n0 = 1000, levels = 5): number {
  let row = Array.from({ length: levels }, (_, i) => a(n0 * 2 ** i));
  for (let k = 1; k < levels; k++) {
    const f = 2 ** k;
    row = row.slice(1).map((v, i) => (f * v - row[i]) / (f - 1));
  }
  return row[0];
}

export const verification: Verification = {
  lesson: 'math.analysis.limit-properties',
  notes: {
    p1: '办法一：在 8 条收敛数列（用有理数精确写出）里，找满足线索、第 300 到 400 项却还在变的，找到了就说明线索不够。办法二：看线索允许的取值里，不同的两个数能不能在极限附近任意靠近，不能就足够。两种办法结果相同。',
    p2: '办法一：对 n = 1, 2, …，把 a_n 的候选值按 10⁻⁵ 的步长从 2 扫到 2.01，用整数判断有没有一个让两个保证都成立，第一个找不到的 n 就是答案。办法二：两个开区间 (2 − 5/n, 2 + 5/n)、(2.01 − 5/n, 2.01 + 5/n) 有公共部分当且仅当 2.01 − 5/n < 2 + 5/n。',
    p3: '算前 100 万项的 |a_n| 最大值，确认它出现在最前面，而且后面的项都在 (−1, 1) 里、单调增向 1。',
    p4: '对上下两个界分别做 Richardson 外推求极限，两者相等，a_n 被夹在中间，所以极限就是它。',
  },
  compute() {
    // p1 办法一：收敛数列（通项、极限），逐条线索找反例
    const T = 400;
    const sequences: { a: (n: number) => Rational; L: Rational }[] = [
      { a: (n) => [1n, 10n ** BigInt(n)], L: [0n, 1n] },
      { a: (n) => (n % 2 === 1 ? [1n, 1n] : [BigInt(n / 2 + 1), BigInt(n / 2)]), L: [1n, 1n] }, // 1, 2, 1, 3/2, 1, 4/3, …
      { a: (n) => [1n, BigInt(n)], L: [0n, 1n] },
      { a: () => [3n, 1n], L: [3n, 1n] },
      { a: (n) => [BigInt(Math.min(n, 50)), 1n], L: [50n, 1n] },
      { a: (n) => [BigInt(7 + Math.floor(20 / n)), 1n], L: [7n, 1n] },
      { a: (n) => [1n, BigInt(Math.min(n, 100))], L: [1n, 100n] },
      { a: (n) => [BigInt(n), BigInt(n + 1)], L: [1n, 1n] },
    ];
    const key = (r: Rational): string => reduce(r).join('/');
    const clues: ((v: Rational[], L: Rational) => boolean)[] = [
      (v) =>
        v.every((r) => {
          let b = reduce(r)[1];
          while (b % 2n === 0n) b /= 2n;
          while (b % 5n === 0n) b /= 5n;
          return b === 1n;
        }),
      (v, L) => v.every((r, i) => i === 0 || key(r) === key(L) || key(v[i - 1]) === key(L)),
      (v) => v.every((r) => reduce(r)[0] === 1n),
      (v) => v.every((r) => reduce(r)[1] === 1n),
      (v) => new Set(v.map(key)).size <= 100,
    ];
    const samples = sequences.map(({ a, L }) => {
      const v = Array.from({ length: T }, (_, i) => a(i + 1));
      return { v, L, settled: new Set(v.slice(300).map(key)).size === 1 };
    });
    const p1 = clues.flatMap((c, i) => (samples.every((s) => !c(s.v, s.L) || s.settled) ? [i + 1] : []));
    // p1 办法二：线索允许的取值里，不同两数的最小距离（E 随机取 100 个数，B 只管住一半的项，另一半随便取）
    const minGap = (xs: number[]): number => {
      const s = [...xs].sort((x, y) => x - y);
      return Math.min(...s.slice(1).map((x, i) => x - s[i]));
    };
    const allowed: number[][] = [
      [1e-6, 1e-7, 1e-8],
      [1, 1 + 1e-7],
      [1 / 1e5, 1 / (1e5 + 1)],
      Array.from({ length: 2001 }, (_, i) => i - 1000),
      Array.from({ length: 100 }, (_, i) => Math.sin(i + 1)),
    ];
    const bySeparation = allowed.flatMap((xs, i) => (minGap(xs) > 1e-6 ? [i + 1] : []));
    if (bySeparation.join() !== p1.join()) throw new Error('p1：两种办法结果不同');

    // p2 办法一：a_n = 2 + j/100000，两个保证是 |j|/100000 < 5/n、|j − 1000|/100000 < 5/n
    const bothHold = (n: number): boolean => {
      for (let j = 0; j <= 1000; j++) if (j * n < 500_000 && (1000 - j) * n < 500_000) return true;
      return false;
    };
    let p2 = 1;
    while (bothHold(p2)) p2++;
    // p2 办法二：2.01 − 5/n < 2 + 5/n，乘 100n 得 n < 1000
    let n2 = 1;
    while (201 * n2 - 500 < 200 * n2 + 500) n2++;
    if (n2 !== p2) throw new Error('p2：两种办法结果不同');

    // p3：a_n = (n² − 6n)/(n² + 1)，求 sup |a_n|
    const a3 = (n: number): number => (n * n - 6 * n) / (n * n + 1);
    let max3 = -Infinity;
    let argmax3 = 0;
    for (let n = 1; n <= M; n++) {
      const v = Math.abs(a3(n));
      if (v > max3) [max3, argmax3] = [v, n];
    }
    if (argmax3 > 100) throw new Error('最大值不在最前面，要另想办法');
    for (let n = 7; n < M; n++) {
      if (!(a3(n) > -1 && a3(n) < 1 && a3(n + 1) > a3(n))) throw new Error(`第 ${n} 项以后不再单调地落在 (−1, 1) 里`);
    }

    // p4：(3n² − 1)/(n² + n) ≤ a_n ≤ (3n + 2)/n
    const lower = richardson((n) => (3 * n * n - 1) / (n * n + n));
    const upper = richardson((n) => (3 * n + 2) / n);
    if (Math.abs(lower - upper) > 1e-9) throw new Error('上下界的极限不相等，夹不出来');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: max3 },
      p4: { type: 'number', value: (lower + upper) / 2 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
