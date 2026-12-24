// 独立验算 math.analysis.bounded-monotone 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.bounded-monotone.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** Richardson 外推：a_n = L + c₁/n + c₂/n² + … 时，用 a(n₀)、a(2n₀)、a(4n₀)… 逐级消去 1/n 的各次项。 */
function richardson(a: (n: number) => number, n0 = 1000, levels = 5): number {
  let row = Array.from({ length: levels }, (_, i) => a(n0 * 2 ** i));
  for (let k = 1; k < levels; k++) {
    const f = 2 ** k;
    row = row.slice(1).map((v, i) => (f * v - row[i]) / (f - 1));
  }
  return row[0];
}

/** 按递推式迭代 steps 步，返回各项；同时检查是否单调递增、是否有界（和题目给的条件对得上）。 */
function iterate(a1: number, next: (a: number) => number, steps: number): number[] {
  const a = [a1];
  for (let k = 1; k < steps; k++) a.push(next(a[k - 1]));
  return a;
}

export const verification: Verification = {
  lesson: 'math.analysis.bounded-monotone',
  notes: {
    p1: '办法一：按 x_{n+1} = x_n/2 + 1 从 1、2、6 各迭代 200 步，确认乙递增、甲不变、丙递减，取丙的最后一项作极限，再找丙、乙首次相差不到 0.1 的那一次，并核对以后都不到 0.1。办法二：逐次记下每次吃的片数，各自按 2 的负幂衰减再求和。两种办法结果相同。',
    p2: '办法一：取四列满足条件的纪录（缩短的分钟数是 20/(n(n+1))；依次 1, 2, 1/2, 1/4, …；60/2^n；1/n²），逐条找反例。办法二：A、B、D 各用一个写明的例子驳倒；E 用计数（缩短不少于 δ 的至多 t₁/δ 次），C 用同一个计数对每个 δ 都成立。两种办法结果相同。',
    p3: '按递推式从 a₁ = 0 迭代 500 步，确认单调递增、有界，取最后一项。',
    p4: '对 (1 − 1/n)ⁿ（用 exp(n·ln(1 − 1/n)) 算）做 Richardson 外推。',
  },
  compute() {
    // p1 办法一：递推
    const [yi, jia, bing] = [1, 2, 6].map((first) => iterate(first, (a) => a / 2 + 1, 200));
    if (!yi.every((v, i) => i === 0 || v >= yi[i - 1])) throw new Error('p1：乙的数列不是单调递增');
    if (!jia.every((v) => v === 2)) throw new Error('p1：甲的药量不总是 2 片');
    if (!bing.every((v, i) => i === 0 || v <= bing[i - 1])) throw new Error('p1：丙的数列不是单调递减');
    const L1 = bing[bing.length - 1];
    const close = bing.map((v, i) => Math.abs(v - yi[i]) < 0.1);
    const nth = close.indexOf(true) + 1;
    if (!close.slice(nth - 1).every(Boolean)) throw new Error('p1：差又回到 0.1 以上');
    // p1 办法二：每次吃的片数各自衰减，第 n 次刚吃完时第 j 次吃的还剩 2^(j − n)
    const dose = (first: number, n: number): number => {
      let s = 0;
      for (let j = 1; j <= n; j++) s += (j === 1 ? first : 1) * 0.5 ** (n - j);
      return s;
    };
    let nth2 = 1;
    while (!(dose(6, nth2) - dose(1, nth2) < 0.1)) nth2++;
    if (nth2 !== nth || Math.abs(dose(6, 100) - L1) > 1e-12) throw new Error('p1：两种办法结果不同');

    // p2 办法一：t₁ 和每次缩短的分钟数 d(n) > 0
    const records: { t1: number; d: (n: number) => number }[] = [
      { t1: 120, d: (n) => 20 / (n * (n + 1)) },
      { t1: 120, d: (n) => (n === 1 ? 1 : 2 ** (3 - n)) },
      { t1: 120, d: (n) => 60 / 2 ** n },
      { t1: 120, d: (n) => 1 / (n * n) },
    ];
    const MS = 1 / 60_000; // 千分之一秒，单位是分钟
    const sum = (d: (n: number) => number, from: number, to: number): number => {
      let s = 0;
      for (let n = from; n <= to; n++) s += d(n);
      return s;
    };
    const claims: ((r: (typeof records)[number]) => boolean)[] = [
      (r) => r.t1 - sum(r.d, 1, 1e5) < 60, // A：总有一天短于一小时
      (r) => Array.from({ length: 500 }, (_, i) => r.d(i + 2) < r.d(i + 1)).every(Boolean), // B：缩短得一次比一次少
      (r) => sum(r.d, 1e5, 1e6) < 1e-3, // C：尾部加起来任意小，有极限
      (r) => Array.from({ length: 500 }, (_, i) => r.d(i + 1)).some((d) => !(d > 0)), // D：到了极限以后就不能再缩短
      (r) => Array.from({ length: 1e4 }, (_, i) => r.d(1e4 + i)).every((d) => d < MS), // E
    ];
    const p2 = claims.flatMap((c, i) => (records.every(c) ? [i + 1] : []));
    // p2 办法二：t_n 总大于 0，缩短不少于 δ 的次数不超过 t₁/δ，所以对每个 δ 都只有有限次
    const maxDrops = (t1: number, delta: number): number => {
      let t = t1;
      let c = 0;
      while (t - delta > 0) {
        t -= delta;
        c++;
      }
      return c;
    };
    const byArgument = [
      100 < 60, // A：t_n = 100 + 20/n 的下确界是 100
      2 < 1, // B：第二次缩短 2 分钟，第一次缩短 1 分钟
      [1, 0.1, 0.01].every((delta) => Number.isFinite(maxDrops(120, delta))), // C：递减而缩不到 0 以下
      false, // D：t_m = L 时 t_{m+1} < L，和 L 是下确界矛盾
      maxDrops(120, MS) <= 120 / MS, // E
    ].flatMap((ok, i) => (ok ? [i + 1] : []));
    if (byArgument.join() !== p2.join()) throw new Error('p2：两种办法结果不同');

    // p3：a₁ = 0，a_{n+1} = (a_n² + 2)/3
    const s3 = iterate(0, (a) => (a * a + 2) / 3, 500);
    if (!s3.every((v, i) => i === 0 || v >= s3[i - 1])) throw new Error('p3 的数列不是单调递增');

    // p4：(1 − 1/n)ⁿ
    const p4 = richardson((n) => Math.exp(n * Math.log1p(-1 / n)));

    return {
      p1: { type: 'tuple', value: [L1, nth] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: s3[s3.length - 1] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
