// 独立验算 math.analysis.intermediate-value 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.intermediate-value.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { grid, modulus } from './math.analysis._numeric.ts';

/** 在 [a, b] 上连续：格点（K = 2×10⁵，含两端）上的连续模 ω(h)，h = 10⁻³、10⁻⁵、10⁻⁷ 时一路缩小，最后小于 10⁻²。 */
function continuousOn(f: (x: number) => number, a: number, b: number): boolean {
  const xs = grid(a, b, 200_000);
  const om = [1e-3, 1e-5, 1e-7].map((h) => modulus(f, xs, h, b));
  return om.every((v, i) => i === 0 || v <= om[i - 1] + 1e-15) && om[om.length - 1] < 1e-2;
}

/** 在 [a, b] 上有零点：格点上恰好为 0，或者相邻格点变号。 */
function hasRoot(f: (x: number) => number, a: number, b: number): boolean {
  const xs = grid(a, b, 200_000);
  return xs.some((x, i) => f(x) === 0 || (i > 0 && f(xs[i - 1]) * f(x) < 0));
}

export const verification: Verification = {
  lesson: 'math.analysis.intermediate-value',
  notes: {
    p1: '数相邻已知点之间的变号次数（每个变号的区间里由零点定理至少有一个根，区间互不重叠）；再用经过这四点的折线核对这个数取得到（折线恰好这么多个根）。',
    p2: '逐个检查零点定理的两个条件：在闭区间上连续（格点上的连续模缩小到 10⁻² 以下），两端函数值异号。',
    p3: '造三个满足全部条件的函数，核对条件后直接读 f(500)；再在 [999, 1000] 上二分找 f(a) = 500 的 a，由条件算 1/f(a)。两种办法、三个函数都要一致。',
    p4:
      'A 用一笔 200 元的存款跳过去。B、C、D 把罚球不超过 200 次的情形全部试一遍，看一球能不能跳过门槛，再用整数 pn − qk 的变化量另判一次。' +
      'E 看两端的差是不是异号，再用 16 种连续的长法找相等的时刻。',
  },
  compute() {
    // p1：f(0) = 2，f(1) = −1，f(2) = 1，f(3) = −2
    const known = [2, -1, 1, -2];
    let changes = 0;
    for (let i = 1; i < known.length; i++) if (known[i - 1] * known[i] < 0) changes++;
    const piecewise = (x: number): number => {
      const i = Math.min(Math.floor(x), 2);
      return known[i] + (known[i + 1] - known[i]) * (x - i);
    };
    if (rootsOf(piecewise, 0, 3, 3001).length !== changes) throw new Error('p1：折线的根数和变号次数对不上');

    // p2：零点定理的条件
    const fs: { f: (x: number) => number; a: number; b: number }[] = [
      { f: (x) => (x === 0 ? 0 : 1 / x), a: -1, b: 1 },
      { f: (x) => x ** 3 - x - 1, a: 1, b: 2 },
      { f: (x) => x * x - 1, a: -2, b: 2 },
      { f: (x) => Math.sqrt(Math.max(x, 0)) - 0.5, a: 0, b: 1 },
    ];
    const p2 = fs.flatMap(({ f, a, b }, i) => (continuousOn(f, a, b) && f(a) * f(b) < 0 ? [i + 1] : []));

    // p3：f 连续，f(x)·f(f(x)) = 1，f(1000) = 999，求 f(500)
    // 办法一：造几个满足全部条件的 f，直接读 f(500)。值都在 [1/999, 999] 里，在这一段上等于 1/x，(999, 1000] 上用三种不同的连续曲线接到 999
    const M = 999;
    const joins: ((s: number) => number)[] = [(s) => s, (s) => s * s, (s) => Math.sin((Math.PI * s) / 2) ** 3];
    const candidates = joins.map((g) => (x: number): number => {
      if (x < 1 / M || x > M + 1) return M;
      return x <= M ? 1 / x : 1 / M + (M - 1 / M) * g(x - M);
    });
    // 1/999 附近的斜率约 10⁶，整段用 continuousOn 的等距格点看不清。陡的两段另铺细格，h 取到 10⁻⁹，连续模一路缩小到 10⁻² 以下
    const steepParts = [grid(-2, M + 3, 20_000), grid(0, 0.01, 50_000), grid(M - 0.5, M + 1.5, 50_000)];
    const continuousSteep = (f: (x: number) => number): boolean =>
      steepParts.every((xs) => {
        const om = [1e-5, 1e-7, 1e-9].map((h) => modulus(f, xs, h, M + 3));
        return om[2] <= om[1] && om[1] <= om[0] && om[2] < 1e-2;
      });
    for (const f of candidates) {
      if (!continuousSteep(f) || Math.abs(f(1000) - 999) > 1e-9) throw new Error('p3：造的函数不连续，或者 f(1000) 不是 999');
      if (!steepParts.every((xs) => xs.every((x) => Math.abs(f(x) * f(f(x)) - 1) < 1e-6))) throw new Error('p3：造的函数不满足条件');
    }
    const direct = candidates.map((f) => f(500));
    // 办法二：只用条件。由 x = 1000 得 f(999) = 1/f(1000)；在 [999, 1000] 上二分找 f(a) = 500 的 a，f(500) = f(f(a)) = 1/f(a)
    const derived = candidates.map((f) => {
      if (Math.abs(f(999) - 1 / f(1000)) > 1e-12) throw new Error('p3：f(999) 不对');
      const roots = rootsOf((x) => f(x) - 500, 999, 1000, 997);
      if (roots.length === 0) throw new Error('p3：[999, 1000] 上没找到 f(a) = 500');
      return 1 / f(roots[0]);
    });
    const p3 = direct[0];
    if (![...direct, ...derived].every((v) => Math.abs(v - p3) < 1e-9)) throw new Error('p3：几种算法对不上');

    // p4
    const p4: number[] = [];
    // A：余额一笔一笔地变，900 直接到 1100
    const balance = [900, 1100];
    if (balance.some((v) => v === 1000)) p4.push(1);
    // B、C、D：命中率从门槛 p/q 的一侧变到另一侧，能不能一球就跳过去
    // 办法一：罚球次数不超过 200 的情形全部试一遍（整数比较）。办法二：看 d = pn − qk，进一球变成 d − (q − p)，不进变成 d + p，
    // p、q 互素时 d 能取到每个整数，所以往上跳得过去当且仅当 q − p > 1，往下跳得过去当且仅当 p > 1
    const canSkip = (p: number, q: number, up: boolean): boolean => {
      let found = false;
      for (let n = 1; n <= 200 && !found; n++) {
        for (let k = 0; k <= n; k++) {
          const before = Math.sign(q * k - p * n);
          const after = Math.sign(q * (up ? k + 1 : k) - p * (n + 1));
          if (up ? before < 0 && after > 0 : before > 0 && after < 0) found = true;
        }
      }
      if (found !== (up ? q - p > 1 : p > 1)) throw new Error('p4：命中率的两种算法对不上');
      return found;
    };
    if (!canSkip(4, 5, false)) p4.push(2);
    if (!canSkip(4, 5, true)) p4.push(3);
    if (!canSkip(3, 5, true)) p4.push(4);
    // E：两个量都连续。先看差在两端是不是异号，再拿几种连续的长法（体重中途还可以升降）试，看是不是都有相等的时刻
    const growth: ((t: number) => number)[] = [(t) => t, (t) => t * t, (t) => Math.sqrt(t), (t) => t + 0.4 * Math.sin(3 * Math.PI * t) * t * (1 - t)];
    const signsDiffer = (7 - 20) * (140 - 67) < 0;
    const allMeet = growth.every((w) => growth.every((h) => hasRoot((t) => 7 + 133 * w(t) - (20 + 47 * h(t)), 0, 1)));
    if (signsDiffer !== allMeet) throw new Error('p4 E：两种算法对不上');
    if (allMeet) p4.push(5);

    return {
      p1: { type: 'number', value: changes },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
