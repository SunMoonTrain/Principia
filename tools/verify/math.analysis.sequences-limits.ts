// 独立验算 math.analysis.sequences-limits 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.sequences-limits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const M = 1_000_000;

/** 前 M 项里最后一个「不满足」的 n（都满足时为 0）；后一半里还有不满足的就报错，说明尾部还没稳定。 */
function lastFailure(fails: (n: number) => boolean): number {
  let last = 0;
  for (let n = 1; n <= M; n++) if (fails(n)) last = n;
  if (last > M / 2) throw new Error('后一半里还有不满足的项，增大 M');
  return last;
}

/** p2：1/n 的五种改法，返回新数列的第 n 项。C 用两种具体的打乱次序来代表。 */
const isqrt = (n: number): number => Math.floor(Math.sqrt(n));
const block = (n: number): number => 2 ** Math.floor(Math.log2(n));
const changed: ((n: number) => number)[][] = [
  [(n) => 1 / n + 1e-8],
  [(n) => (/^10*$/.test(String(n)) ? 1 : 1 / n)],
  [
    // 每一段 [2^j, 2^(j+1)) 里倒过来排
    (n) => 1 / (3 * block(n) - 1 - n),
    // 奇数分母的项推迟到第 1、4、9、16… 位，偶数分母的项依次填其余的位置
    (n) => (isqrt(n) ** 2 === n ? 1 / (2 * isqrt(n) - 1) : 1 / (2 * (n - isqrt(n)))),
  ],
  [
    (n) => {
      let s = 0;
      for (let k = n; k < 2 * n; k++) s += 1 / k;
      return s;
    },
  ],
  [
    // 前 k 个数一共抄了 10 + 10² + … + 10^k 遍
    (n) => {
      let k = 1;
      for (let end = 10; end < n; end += 10 ** k) k++;
      return 1 / k;
    },
  ],
];

/** 尾部振幅：n ∈ [m, 2m] 上 a_n 的最大值减最小值。 */
function spread(a: (n: number) => number, m: number): number {
  let max = -Infinity;
  let min = Infinity;
  for (let n = m; n <= 2 * m; n++) {
    const v = a(n);
    if (v > max) max = v;
    if (v < min) min = v;
  }
  return max - min;
}

/** 判收敛：m 从 10³ 到 10⁶，尾部振幅一路缩小（或一直是 0），最后小于 10⁻²。 */
function converges(a: (n: number) => number): boolean {
  const s = [1e3, 1e4, 1e5, 1e6].map((m) => spread(a, m));
  return s.every((v, i) => i === 0 || v < s[i - 1] || v === 0) && s[s.length - 1] < 1e-2;
}

const sign = (n: number): number => (n % 2 === 0 ? 1 : -1);

export const verification: Verification = {
  lesson: 'math.analysis.sequences-limits',
  notes: {
    p1: '逐项用整数精确比较 100·|2n − 2(n+1)| < n+1（即 |a_n − 2| < 1/100），取前 100 万项里最后一个不满足的 n。',
    p2: '办法一：数前 H 项里不小于 ε 的有几项，H 增大时不再增加就是只有有限项。办法二：对 C、E 写出 N(ε)，核对它后面的项都小于 ε；对 A、B、D 写出固定的距离 δ 和一串越来越靠后的位置，核对那里的项都不小于 δ。两种办法结果相同。',
    p3: 'L：分子有理化后在 n = 10³⁰ 处算（约 5×10⁻¹⁶），取到 10⁻⁹ 得 0；N：前 100 万项里最后一个 |a_n − L| ≥ 0.1 的 n。',
    p4: '看 n ∈ [m, 2m] 上的振幅，m 从 10³ 到 10⁶ 一路缩小到 10⁻² 以下的算收敛。',
  },
  compute() {
    // p1：a_n = 2n/(n+1)，ε = 0.01
    const p1 = lastFailure((n) => !(100 * Math.abs(2 * n - 2 * (n + 1)) < n + 1));

    // p2 办法一：不小于 ε 的项数，在前 H 项里数，H 增大时是否停住
    const countAtLeast = (a: (n: number) => number, eps: number, H: number): number => {
      let c = 0;
      for (let n = 1; n <= H; n++) if (a(n) >= eps) c++;
      return c;
    };
    const finite = (a: (n: number) => number, eps: number, H1: number, H2: number): boolean =>
      countAtLeast(a, eps, H1) === countAtLeast(a, eps, H2);
    const p2 = changed.flatMap((perms, i) => {
      const ok = perms.every((a) =>
        // D 的每一项要加 n 次，窗口取小些；A 的 1e-8 要用同样小的 ε 才看得出来
        i === 3 ? finite(a, 0.5, 500, 2000) : (i === 0 ? [0.5, 1e-8] : [0.5, 0.2]).every((eps) => finite(a, eps, 200_000, 1_000_000)),
      );
      return ok ? [i + 1] : [];
    });
    // p2 办法二：C、E 的 N(ε)，A、B、D 的 δ 和位置
    const goodN: Record<number, (K: number) => number> = {
      2: (K) => (K + 1) ** 2, // K = 1/ε；两种打乱次序里，分母不超过 K 的项都排在第 (K+1)² 位以前
      4: (K) => (10 ** (K + 1) - 10) / 9,
    };
    const badDelta: Record<number, number> = { 0: 1e-8, 1: 1, 3: 0.5 };
    const byWitness = changed.flatMap((perms, i) => {
      if (i in goodN) {
        for (const a of perms)
          for (const K of [2, 5]) for (let n = goodN[i](K) + 1; n <= 1_000_000; n++) if (!(a(n) < 1 / K)) throw new Error('p2：N(ε) 不够用');
        return [i + 1];
      }
      for (let j = 1; j <= 6; j++) if (!(perms[0](10 ** j) >= badDelta[i])) throw new Error('p2：δ 取得不对');
      return [];
    });
    if (byWitness.join() !== p2.join()) throw new Error('p2：两种办法结果不同');

    // p3：a_n = √(n+1) − √n，ε = 0.1
    const big = 1e30;
    const L3 = Math.round((1 / (Math.sqrt(big + 1) + Math.sqrt(big))) * 1e9) / 1e9;
    const N3 = lastFailure((n) => !(Math.abs(Math.sqrt(n + 1) - Math.sqrt(n) - L3) < 0.1));

    // p4：四个数列哪些收敛
    const seqs: ((n: number) => number)[] = [
      (n) => sign(n) / n,
      (n) => Math.sin((n * Math.PI) / 2),
      (n) => (1 + sign(n)) / Math.sqrt(n),
      (n) => n ** sign(n),
    ];
    const p4 = seqs.flatMap((a, i) => (converges(a) ? [i + 1] : []));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [L3, N3] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
