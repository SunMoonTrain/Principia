// 独立验算 math.analysis.uniform-continuity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.uniform-continuity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { firstReach, grid, logGrid, modulus, seededRandom } from './math.analysis._numeric.ts';

/**
 * 「|x − y| < δ 时 |f(x) − f(y)| < ε 对区间里所有 x、y 成立」的最大的 δ。
 * 记 ω(t) 为相距恰好 t 的两点函数值之差的最大值（在格点 xs 上取）。ω 单调不减时，
 * δ 合格 ⟺ 所有 t < δ 都有 ω(t) < ε，所以最大的 δ 就是 ω 第一次达到 ε 的 t。先在一串 t 上核对 ω 确实单调不减。
 */
function largestDelta(f: (x: number) => number, xs: number[], hi: number, eps: number, tMax: number): number {
  // 区间右端是有限的数时，另加上右端那一对点 (hi − t, hi)，不受格点疏密影响
  const omega = (t: number): number => Math.max(modulus(f, xs, t, hi), Number.isFinite(hi) ? Math.abs(f(hi) - f(hi - t)) : 0);
  const om = grid(tMax / 100, tMax, 100).map(omega);
  if (om.some((v, i) => i > 0 && v < om[i - 1] - 1e-12)) throw new Error('ω 不是单调不减的');
  return firstReach(omega, eps, 1e-12, tMax);
}

/**
 * 由四处的位置（从滑州白马起往南）和影长（寸），能断定 δ 不超过多少里；没有量过的地方也算在内。
 * 上界：把某两处之间等分成 k 段，影长差满 k 寸时，总有一段两头差满一寸，所以 δ 不超过段长。取各对、各 k 里最小的。
 * 下界：造一个和四个数都合得上的影长，按步逐处核对，看差满一寸的两处最近相距多少。两边相等，就是答案。
 */
function shadowBound(junyi: number): number {
  const steps = [0, 198 * 300 + 179, 167 * 300 + 281, 160 * 300 + 110];
  const pos = steps.map((_, i) => steps.slice(0, i + 1).reduce((s, v) => s + v, 0));
  const total = pos[3];
  if (total !== 526 * 300 + 270) throw new Error('p1：三段之和和史书记的 526 里 270 步不符');
  const shadow = [15.7, junyi, 14.4, 13.65];
  let upper = Infinity;
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) {
      for (let k = 1; k <= Math.abs(shadow[i] - shadow[j]) + 1e-9; k++) upper = Math.min(upper, (pos[j] - pos[i]) / k);
    }
  }
  // 出了白马就是浚仪的数，过了正中间是 14.4，到上蔡才是 13.65
  const model = (s: number): number => (s === 0 ? 15.7 : s === total ? 13.65 : s < total / 2 ? junyi : 14.4);
  if (pos.some((s, i) => model(s) !== shadow[i])) throw new Error('p1：造的影长和表对不上');
  // model 分段是常数，对每个 x 只要看往南第一处差满一寸的 y
  let lower = Infinity;
  for (const x of [0, 1, pos[1], total / 2 - 1, total / 2, pos[2], total - 1]) {
    for (let y = x + 1; y <= total; y++) {
      if (Math.abs(model(x) - model(y)) >= 1) {
        lower = Math.min(lower, y - x);
        break;
      }
    }
  }
  if (lower !== upper) throw new Error(`p1：上界 ${upper} 步和下界 ${lower} 步不一致`);
  return upper / 300;
}

/** t^p 由 2nπ 走到 2nπ + π/2 用的时间，lnA = ln(2nπ)。用 log1p、expm1 避免大数相减。 */
function riseTime(p: number, lnA: number): number {
  const ratio = (Math.PI / 2) * Math.exp(-lnA);
  return Math.exp(lnA / p) * Math.expm1(Math.log1p(ratio) / p);
}

/** |f(x) − f(y)| ≤ K|x − y| 在 [0, 10⁴] 的随机点对（远的、近的都有）上成立。 */
function lipschitz(f: (x: number) => number, K: number): boolean {
  const rand = seededRandom(2026_12_24);
  for (let i = 0; i < 400_000; i++) {
    const x = 10 ** (6 * rand() - 2);
    const y = Math.max(0, x - 10 ** (5 * rand() - 5));
    if (Math.abs(f(x) - f(y)) > K * (x - y) + 1e-9) return false;
  }
  return true;
}

export const verification: Verification = {
  lesson: 'math.analysis.uniform-continuity',
  notes: {
    p1:
      '四处的位置按步累加（1 里 = 300 步）。上界：两处影长差满 k 寸，把中间等分成 k 段，总有一段差满一寸，δ 不超过段长，取最小的。' +
      '下界：造一个和表合得上的影长，逐步核对差满一寸的两处最近相距多少。两边相等。浚仪的「15 寸稍多」取 15.0 到 15.3 都算一遍。',
    p2:
      'D、E 在 [0, 10⁴] 的随机点对和格点上核对 |f(x) − f(y)| ≤ K|x − y|（K = 3、2）。A、C 取信号由 0 到 1 的两刻，用 log1p、expm1 算时间差，看它随 n 是否趋于 0；' +
      'B 在 t = 2nπ 之后固定的一小步里算信号升多高，看是否无限增大。',
    p3: 'ω(t) = 相距 t 的两点函数值之差的最大值；ω 单调不减，最大的 δ 是 ω 第一次达到 ε 的 t，用二分求。x 取 [0, 3] 的 2×10⁵ 等分格点（含两端），只取 x + t ≤ 3 的点对。',
    p4: '第一空：在 [5, 100] 上二分找省油量和甲家相等的车，另用整数算术核对 1/5 − 1/6 = 1/15 − 1/30。第二空：ω(t) 由 100/x 在 [5, 10⁴] 的格点上取相距 t 的两点函数值之差的最大值，二分求它第一次达到 1 的 t；另由 100/5 − 1 = 19 升直接解出每升的公里数，两者一致。',
  },
  compute() {
    // p1：由表能断定的 δ 的上限
    const p1 = shadowBound(15);
    for (const junyi of [15.1, 15.2, 15.3]) if (shadowBound(junyi) !== p1) throw new Error('p1：答案随「15 寸稍多」的取法变了');

    // p2：哪些信号在 [0, +∞) 上一致连续
    const lnA = [10, 100, 1000, 10_000].map((v) => v * Math.LN10); // 2nπ 约是 10^10、10^100……
    const shrinks = (p: number): boolean => {
      const t = [Math.log(1e3), Math.log(1e6), Math.log(1e12)].map((v) => riseTime(p, v));
      const direct = (1000 + Math.PI / 2) ** (1 / p) - 1000 ** (1 / p);
      if (Math.abs(direct - t[0]) > 1e-9) throw new Error('p2：时间差的两种算法不一致');
      // 再往后取对数算：ln(时间差) ≈ ln(π/(2p)) − (1 − 1/p)·ln(2nπ)
      const logs = lnA.map((v) => Math.log(Math.PI / (2 * p)) - (1 - 1 / p) * v);
      return t[0] > t[1] && t[1] > t[2] && logs.every((v, i) => i === 0 || v < logs[i - 1]) && logs[logs.length - 1] < Math.log(1e-6);
    };
    const swing = (n: number): number => Math.sqrt(2 * n * Math.PI + 0.01) * Math.sin(0.01);
    const swingGrows = swing(1e4) > 1 && swing(1e8) > 100 && swing(1e12) > 10_000;
    const p2 = [
      !shrinks(2),
      !swingGrows,
      !shrinks(1.01),
      lipschitz((t) => Math.sin(t * t) / (1 + t), 3),
      lipschitz((t) => t + Math.sin(t), 2),
    ].flatMap((v, i) => (v ? [i + 1] : []));

    // p3：x² 在 [0, 3] 上，ε = 0.59
    const p3 = largestDelta((x) => x * x, grid(0, 3, 200_000), 3, 0.59, 1);

    // p4：每升 x 公里的车每百公里烧 100/x 升。先求乙家的新车，再求 x ≥ 5、差 1 升时最大的 δ
    const perHundred = (x: number): number => 100 / x;
    let lo = 5;
    let hi = 100;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (perHundred(5) - perHundred(mid) < perHundred(15) - perHundred(30)) lo = mid;
      else hi = mid;
    }
    // 通分到 30：1/5 − 1/x = 1/15 − 1/30，即 30/x = 6 − (2 − 1)
    if (Math.abs(lo - 30 / (6 - (2 - 1))) > 1e-9) throw new Error('p4：乙家的新车，两种算法不一致');
    const delta = largestDelta(perHundred, [...grid(5, 50, 90_000), ...logGrid(5, 1e4, 10_000)], Infinity, 1, 1);
    if (Math.abs(delta - (100 / (100 / 5 - 1) - 5)) > 1e-9) throw new Error('p4：最大的 δ，两种算法不一致');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [lo, delta] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
