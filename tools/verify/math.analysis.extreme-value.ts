// 独立验算 math.analysis.extreme-value 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.extreme-value.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid } from './math.analysis._numeric.ts';

/**
 * 最大值取不取得到：在越来越密的格点（都在定义域里）上取最大值。
 * 格点加密以后最大值不再变（差不超过 10⁻¹²），就是某个格点上的函数值，算取到；一直变大，算取不到。
 */
function attainsMax(f: (x: number) => number, points: (K: number) => number[]): boolean {
  const maxes = [1e3, 1e4, 1e5, 1e6].map((K) => maxOf(points(K).map(f)));
  return maxes.every((m) => Math.abs(m - maxes[0]) <= 1e-12);
}

/** 数组的最大值（数组很长时不能用 Math.max(...xs)）。 */
function maxOf(xs: number[]): number {
  let best = -Infinity;
  for (const x of xs) if (x > best) best = x;
  return best;
}

/** [a, b] 上的最大值、最小值：10⁶ 等分的格点上取最值，再在最值点两边的格子里三分细化。 */
function extremes(f: (x: number) => number, a: number, b: number): [number, number] {
  const xs = grid(a, b, 1_000_000);
  const refine = (i: number, sign: 1 | -1): number => {
    let l = xs[Math.max(i - 1, 0)];
    let r = xs[Math.min(i + 1, xs.length - 1)];
    for (let k = 0; k < 200; k++) {
      const m1 = l + (r - l) / 3;
      const m2 = r - (r - l) / 3;
      if (sign * f(m1) > sign * f(m2)) r = m2;
      else l = m1;
    }
    return Math.max(sign * f((l + r) / 2), sign * f(xs[i])) * sign;
  };
  let iMax = 0;
  let iMin = 0;
  xs.forEach((x, i) => {
    if (f(x) > f(xs[iMax])) iMax = i;
    if (f(x) < f(xs[iMin])) iMin = i;
  });
  return [refine(iMax, 1), refine(iMin, -1)];
}

export const verification: Verification = {
  lesson: 'math.analysis.extreme-value',
  notes: {
    p1:
      '办法一：最大值取不到时，每个点都改进得了，随便哪个点都能冒充 x₀；所以每一类取几个函数，在格点上看最大值取不取得到，全都取得到才算靠得住。' +
      '办法二：对靠不住的三类，直接拿一个 x₀，核对别的格点都有改进的办法 y（f(y) > f(x)，y 在定义域里），而 f(x₀) 不是最大。',
    p2: '办法一：q(t) = (1 + t/2)/√(1 + t²) 在 [0, 1] 的 10⁵ 等分格点上取最大值，再三分细化。办法二：让方向角从 0° 走到 90°（步长 0.001°），照游戏的办法「长的加短的的一半」除以真实距离，取最大的一个方向。办法三：长的、短的写成单位矢量 (a, b)，比就是 (a, b)·(1, 1/2)，由柯西不等式最大是 |(1, 1/2)|，在 (a, b) 和 (1, 1/2) 同向时取到，不靠格点。',
    p3: '在 [−2, 3/2] 的 10⁶ 等分格点上取最大值、最小值，再在最值点两边三分细化。',
    p4: '对每个 t，在 [0, 1] 的 10⁵ 等分格点上取 |x² − tx| 的最大值得 g(t)；g 是一族凸函数的最大值，也是凸的，在 t ∈ [−1, 2] 上三分 200 次求最小值。',
  },
  compute() {
    // p1：哪几类里「别的点都能改进，所以 x₀ 最大」靠得住
    const halfOpenBoth = (K: number): number[] => grid(0, 1, K).slice(1, -1); // (0, 1)
    const closed01 = (K: number): number[] => grid(0, 1, K);
    const line = (K: number): number[] => grid(-K, K, 2 * K); // ℝ：范围和格点一起变大
    const finite = (): number[] => [0, 1, 2, 3, 4, 5, 6];
    const classes: { fs: ((x: number) => number)[]; points: (K: number) => number[] }[] = [
      { fs: [(x) => x, (x) => x * (1 - x)], points: halfOpenBoth },
      { fs: [(x) => x, (x) => x * (1 - x), (x) => Math.abs(x - 0.5), (x) => Math.round(1e6 * Math.exp(-x)) / 1e6], points: closed01 },
      { fs: [(x) => (x < 1 ? x : 0), (x) => x * (1 - x)], points: closed01 },
      { fs: [(x) => (x * x) / (1 + x * x), (x) => 1 / (1 + x * x)], points: line },
      { fs: [(x) => (x * 5) % 7, (x) => Math.sin(x), (x) => -x], points: finite },
    ];
    const p1 = classes.flatMap(({ fs, points }, i) => (fs.every((f) => attainsMax(f, points)) ? [i + 1] : []));
    // 办法二：[f, x₀, 改进的办法, 定义域里的检验点, 在不在定义域]
    const fakes: [(x: number) => number, number, (x: number) => number, number[], (y: number) => boolean][] = [
      [(x) => x, 0.5, (x) => (x + 1) / 2, halfOpenBoth(1000), (y) => y > 0 && y < 1],
      [(x) => (x < 1 ? x : 0), 1, (x) => (x + 1) / 2, closed01(1000), (y) => y >= 0 && y <= 1],
      [(x) => (x * x) / (1 + x * x), 0, (x) => 2 * x, line(1000), () => true],
    ];
    const unreliable = fakes.map(([f, x0, better, pts, inD]) => {
      for (const x of pts) if (x !== x0 && !(inD(better(x)) && f(better(x)) > f(x))) throw new Error('p1：反例不满足前提');
      if (!pts.some((x) => f(x) > f(x0))) throw new Error('p1：反例的 x₀ 竟是最大值点');
      return true;
    });
    if (unreliable.length + p1.length !== 5) throw new Error('p1：两种办法不一致');

    // p2：程序算的距离和真实距离之比
    const q2 = (t: number): number => (1 + t / 2) / Math.sqrt(1 + t * t);
    const ts = grid(0, 1, 100_000);
    let i2 = 0;
    ts.forEach((t, i) => {
      if (q2(t) > q2(ts[i2])) i2 = i;
    });
    let lo2 = ts[Math.max(i2 - 1, 0)];
    let hi2 = ts[Math.min(i2 + 1, ts.length - 1)];
    for (let k = 0; k < 60; k++) {
      const m1 = lo2 + (hi2 - lo2) / 3;
      const m2 = hi2 - (hi2 - lo2) / 3;
      if (q2(m1) < q2(m2)) lo2 = m1;
      else hi2 = m2;
    }
    let bestRatio = 0;
    let bestT = 0;
    for (let k = 0; k <= 90_000; k++) {
      const angle = (k * Math.PI) / 180_000;
      const dx = Math.cos(angle);
      const dy = Math.sin(angle);
      const ratio = dx < dy ? dx + dy - dx / 2 : dx + dy - dy / 2; // 真实距离是 1
      if (ratio > bestRatio) {
        bestRatio = ratio;
        bestT = Math.min(dx, dy) / Math.max(dx, dy);
      }
    }
    const t2 = Math.round(((lo2 + hi2) / 2) * 1e6) / 1e6; // 最大值附近很平，t 只准到 10⁻⁷ 左右
    const p2 = [t2, q2((lo2 + hi2) / 2)];
    if (Math.abs(bestT - p2[0]) > 1e-4 || Math.abs(bestRatio - p2[1]) > 1e-8) throw new Error('p2：两种办法不一致');
    if (Math.abs(p2[0] - 0.5 / 1) > 1e-6 || Math.abs(p2[1] - Math.hypot(1, 0.5)) > 1e-12) throw new Error('p2：和柯西不等式的结果不一致');

    // p3：x³ − 3x 在 [−2, 3/2] 上
    const p3 = extremes((x) => x ** 3 - 3 * x, -2, 1.5);

    // p4：g(t) = max_{x∈[0,1]} |x² − tx|，求 min_t g(t)
    const xs = grid(0, 1, 100_000);
    const g = (t: number): number => {
      let best = 0;
      for (const x of xs) best = Math.max(best, Math.abs(x * x - t * x));
      return best;
    };
    let l = -1;
    let r = 2;
    for (let k = 0; k < 200; k++) {
      const m1 = l + (r - l) / 3;
      const m2 = r - (r - l) / 3;
      if (g(m1) < g(m2)) r = m2;
      else l = m1;
    }
    const p4 = g((l + r) / 2);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
