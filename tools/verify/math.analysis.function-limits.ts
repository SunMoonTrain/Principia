// 独立验算 math.analysis.function-limits 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.function-limits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, maxDelta } from './math.analysis._numeric.ts';

const same = (a: number[], b: number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i]);
const picked = (flags: boolean[]): number[] => flags.flatMap((ok, i) => (ok ? [i + 1] : []));

export const verification: Verification = {
  lesson: 'math.analysis.function-limits',
  notes: {
    p1: '坏点是 x ≠ 1 且 |(3x − 1) − 2| ≥ 0.03 的 x；在 1 的两边各用格点加二分找最近的坏点，δ 最大取到 1 到坏点集合的距离。',
    p2: '把 2 右边的点写成 2 + 1/m（m 是大整数，精确计算），m 取 10^j、10^j + 1（j ≤ 400）。办法一：对 k = 1…300，看离 2 不到 10^(−k) 的地方还有没有剩下的点。办法二：造一个函数，剩下的点处取 0，烧掉的点处取 1，看它离 2 足够近时是不是恒为 1（是就和恒为 0 的函数分不开）。两种办法结果相同。',
    p3: '坏点是 x ≠ 2 且 |x² − 4| ≥ 0.41 的 x；在 2 的两边找最近的坏点，取距离。',
    p4: '办法一：在 0 的去心邻域（δ = 10⁻²、10⁻⁴、10⁻⁶）里取格点，另加 ±1/(kπ/2)，看误差的最小值、最大值和函数值在 L 的哪一侧，按两种定义各判一次。办法二：直接写出函数在去心邻域里的值域，由值域判。两种办法结果相同。',
  },
  compute() {
    // p1：lim_{x→1}(3x − 1) = 2，ε = 0.03
    const p1 = maxDelta(1, (x) => x !== 1 && Math.abs(3 * x - 1 - 2) >= 0.03, 1, 1);

    // p2：五种残片，left(m) 表示 x = 2 + 1/m 处的点还在
    const HUGE = 10n ** 100n;
    const powers = new Set(Array.from({ length: 400 }, (_, j) => 10n ** BigInt(j + 1)));
    const left: ((m: bigint) => boolean)[] = [
      (m) => m <= HUGE, // |x − 2| ≥ 10^(−100)
      () => false, // 只剩 x = 2，去心邻域里没有
      (m) => m > HUGE, // 2 < x < 2 + 10^(−100)
      (m) => m >= 1n && m <= HUGE, // 2 + 1/n，n ≤ 10^100
      (m) => powers.has(m), // 2 + 1/10^n
    ];
    const ms = Array.from({ length: 401 }, (_, j) => 10n ** BigInt(j)).flatMap((m) => [m, m + 1n]);
    // 办法一：任意近的地方都还有剩下的点
    const p2 = picked(left.map((on) => Array.from({ length: 300 }, (_, k) => 10n ** BigInt(k + 1)).every((r) => ms.some((m) => m > r && on(m)))));
    // 办法二：烧掉的点补成 1，剩下的点取 0；离 2 足够近时恒为 1，极限就是 1，和恒为 0 的函数在残片上一样
    const p2b = picked(left.map((on) => !ms.filter((m) => m > 10n ** 300n).every((m) => (on(m) ? 0 : 1) === 1)));
    if (!same(p2, p2b)) throw new Error('p2：两种办法结果不同');

    // p3：lim_{x→2} x² = 4，ε = 0.41
    const p3 = maxDelta(2, (x) => x !== 2 && Math.abs(x * x - 4) >= 0.41, 2, 2);

    // p4：《百科全书》的说法和今天的定义，哪些判得相反
    const cases: { f: (x: number) => number; L: number }[] = [
      { f: (x) => x * x, L: 0 },
      { f: (x) => Math.abs(x) / x, L: 0 },
      { f: (x) => Math.cos(1 / x), L: 1 },
      { f: (x) => Math.cos(1 / x), L: 0 },
      { f: (x) => x, L: 0 },
    ];
    const special = Array.from({ length: 4000 }, (_, i) => 2 / ((i + 1) * Math.PI));
    const tiny = [1e-2, 1e-4, 1e-6].map((delta) => {
      const start = Math.ceil(2 / (delta * Math.PI)) + 1;
      const ks = Array.from({ length: 8 }, (_, i) => 2 / ((start + i) * Math.PI));
      return [...grid(-delta, delta, 20_001), ...special, ...ks, ...ks.map((x) => -x)].filter((x) => x !== 0 && Math.abs(x) < delta);
    });
    const p4 = picked(
      cases.map(({ f, L }) => {
        const errors = tiny.map((xs) => xs.map((x) => f(x) - L));
        const canApproach = errors.every((es) => es.some((e) => Math.abs(e) < 1e-4));
        const all = errors.flat();
        const oneSide = all.every((e) => e <= 1e-12) || all.every((e) => e >= -1e-12);
        const old = canApproach && oneSide;
        const now = errors[2].every((e) => Math.abs(e) < 1e-2);
        return old !== now;
      }),
    );
    // 办法二：去心邻域 0 < |x| < δ 里的值域，写成端点（闭包）加上是不是只有两个孤立的值
    const ranges: { lo: (d: number) => number; hi: (d: number) => number; two?: boolean; L: number }[] = [
      { lo: () => 0, hi: (d) => d * d, L: 0 },
      { lo: () => -1, hi: () => 1, two: true, L: 0 },
      { lo: () => -1, hi: () => 1, L: 1 },
      { lo: () => -1, hi: () => 1, L: 0 },
      { lo: (d) => -d, hi: (d) => d, L: 0 },
    ];
    const p4b = picked(
      ranges.map(({ lo, hi, two, L }) => {
        const d = 1e-9;
        const near = two ? L === lo(d) || L === hi(d) : lo(d) <= L && L <= hi(d);
        const old = near && (hi(1) <= L || lo(1) >= L);
        const now = Math.max(Math.abs(hi(d) - L), Math.abs(lo(d) - L)) < 1e-6;
        return old !== now;
      }),
    );
    if (!same(p4, p4b)) throw new Error('p4：两种办法结果不同');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
