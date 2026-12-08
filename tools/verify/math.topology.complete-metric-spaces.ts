// 独立验算 math.topology.complete-metric-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.complete-metric-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

function range(lo: number, hi: number): number[] {
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
}

/** 在 [lo, hi] 上 K 等分取样求 |g| 的最大值：只是上确界的下界。 */
function sampledSup(g: (x: number) => number, lo: number, hi: number, K: number): number {
  let best = 0;
  for (let i = 0; i <= K; i++) {
    const v = Math.abs(g(lo + ((hi - lo) * i) / K));
    if (v > best) best = v;
  }
  return best;
}

// ---- 柯西列的数值判据（p1、p2、p3 共用） ----

const WINDOWS = [10, 100, 1000, 10_000, 100_000];

/** 窗口 [M, 2M] 里取的下标：M 到 2M 的 41 个点，再加 M + 1（免得取到的下标奇偶相同）。 */
function windowIndices(M: number): number[] {
  return [...range(0, 40).map((i) => M + Math.round((M * i) / 40)), M + 1];
}

interface PairBounds {
  /** d(x_m, x_n) 的上界（算得出精确值时就是精确值）。 */
  upper(m: number, n: number): number;
  /** d(x_m, x_n) 的下界（取样求上确界得到的，或精确值）。 */
  lower(m: number, n: number): number;
}

function exact(d: (m: number, n: number) => number): PairBounds {
  return { upper: d, lower: d };
}

/**
 * 柯西列：窗口 [M, 2M] 里两两距离的上界随 M = 10, …, 10⁵ 一路不增，最后小于 10⁻³。
 * 不是柯西列：每个窗口里都有一对 (M, n) 的距离下界至少 1/2。两样都不满足（或都满足）就报错。
 */
function isCauchy(b: PairBounds, label: string): boolean {
  const up = WINDOWS.map((M) => {
    const idx = windowIndices(M);
    let best = 0;
    for (const m of idx) for (const n of idx) best = Math.max(best, b.upper(m, n));
    return best;
  });
  const low = WINDOWS.map((M) => Math.max(...windowIndices(M).map((n) => b.lower(M, n))));
  low.forEach((v, i) => {
    if (v > up[i] + 1e-9) throw new Error(`${label}：取样的下界比上界还大`);
  });
  const cauchy = up.every((v, i) => i === 0 || v <= up[i - 1] * 1.0001 + 1e-15) && up[up.length - 1] < 1e-3;
  const notCauchy = low.every((v) => v >= 0.5);
  if (cauchy === notCauchy) throw new Error(`${label}：判不出是不是柯西列`);
  return cauchy;
}

/**
 * 不完备的见证：一列点每一项都在集合里，是外面那个完备空间（ℝ 或函数空间）的柯西列，
 * 外面的极限不在集合里。由极限唯一，它在集合里不收敛。
 */
function escapes(label: string, cauchy: PairBounds, termInSet: (n: number) => boolean, limitInSet: boolean): boolean {
  for (const n of range(1, 100_000)) if (!termInSet(n)) throw new Error(`${label}：第 ${n} 项不在集合里`);
  if (!isCauchy(cauchy, label)) throw new Error(`${label}：见证的点列不是柯西列`);
  return !limitInSet;
}

// ---- p1：ℝ 的子集当作子空间完备 ⟺ 它是 ℝ 的闭集（ℝ 完备，本节完备与闭的定理） ----

function p1(): number[] {
  // A：{x : x² ≥ 2}。补集 (−√2, √2) 是开集：p 在里面时，(p − r, p + r)（r = √2 − |p|）里的 y 都满足 |y| < √2。
  for (let i = -999; i <= 999; i++) {
    const p = (Math.SQRT2 * i) / 1000;
    const r = Math.SQRT2 - Math.abs(p);
    for (let j = -20; j <= 20; j++) {
      const y = p + (r * j) / 20.0001;
      if (y * y >= 2) throw new Error('p1 A：补集的开球碰到了集合');
    }
  }
  const aComplete = true;

  // B：{(−1)ⁿ/n}。点列 (−1)ⁿ/n 本身是 ℝ 的柯西列（|aₘ − aₙ| ≤ 1/m + 1/n），极限 0 不是集合的元素（元素的绝对值都是 1/n > 0）。
  const bComplete = !escapes(
    'p1 B',
    exact((m, n) => Math.abs((-1) ** m / m - (-1) ** n / n)),
    () => true,
    false,
  );

  // C：{x : x² ≠ 2}。xₙ = √2 + 1/n 满足 xₙ² = 2 + 2√2/n + 1/n² > 2，极限 √2 不在集合里。
  const cComplete = !escapes(
    'p1 C',
    exact((m, n) => Math.abs(1 / m - 1 / n)),
    (n) => (Math.SQRT2 + 1 / n) ** 2 - 2 > 1 / n, // 精确值是 2√2/n + 1/n² > 1/n
    false,
  );

  // D：{√n : n ∈ N⁺}。柯西列有界，落在某个 [0, R] 里；集合在 [0, R] 里只有有限个点，相邻两点的间隔有正的最小值 δ_R，
  // 取 ε = δ_R，柯西列从某项起是常数，收敛于集合里的点。这里算出 R = 10、100、1000 时的 δ_R。
  for (const R of [10, 100, 1000]) {
    let gap = Infinity;
    for (let n = 1; n < R * R; n++) gap = Math.min(gap, Math.sqrt(n + 1) - Math.sqrt(n));
    if (!(gap > 0) || Math.abs(gap - 1 / (R + Math.sqrt(R * R - 1))) > 1e-12) throw new Error('p1 D：最小间隔不对');
  }
  const dComplete = true;

  // E：⋃[1/(2n), 1/(2n−1)]。xₙ = 1/(2n) 是第 n 个区间的左端点，极限 0 不在任何一个区间里（区间的点都 ≥ 1/(2n) > 0）。
  const eComplete = !escapes(
    'p1 E',
    exact((m, n) => Math.abs(1 / (2 * m) - 1 / (2 * n))),
    (n) => 1 / (2 * n) <= 1 / (2 * n - 1),
    false,
  );

  return trueOptions([aComplete, bComplete, cComplete, dComplete, eComplete]);
}

// ---- p2：点列是不是柯西列 ----

const TWO_PI = 2 * Math.PI;
const sign = (k: number): number => (k % 2 === 0 ? 1 : -1);
/** 例 1 的 h(x) = x/(1 + |x|)；例 1 的度量是 d(x, y) = |h(x) − h(y)|。 */
const h = (x: number): number => x / (1 + Math.abs(x));

function p2(): number[] {
  // D 的相邻两项：h(xₙ) = (−1)ⁿ·n/(n+1) 一正一负，d(xₙ, xₙ₊₁) = n/(n+1) + (n+1)/(n+2) ≥ 1/2 + 2/3 > 1
  for (const n of range(1, 100_000)) {
    const d = Math.abs(h(sign(n) * n) - h(sign(n + 1) * (n + 1)));
    const closed = n / (n + 1) + (n + 1) / (n + 2);
    if (Math.abs(d - closed) > 1e-12 || !(closed >= 1 / 2 + 2 / 3 - 1e-15) || !(d > 1))
      throw new Error(`p2 D：第 ${n}、${n + 1} 项的距离不对`);
  }
  const options: [string, PairBounds][] = [
    // A：ℝ² 里 (1/k, (−1)ᵏ)，相邻两项的第二个坐标差 2
    ['p2 A', exact((m, n) => Math.hypot(1 / m - 1 / n, sign(m) - sign(n)))],
    // B：sin(nx)/n，上确界度量；上界 1/m + 1/n，下界在 [0, 2π] 上取样
    [
      'p2 B',
      {
        upper: (m, n) => (m === n ? 0 : 1 / m + 1 / n),
        lower: (m, n) => sampledSup((x) => Math.sin(m * x) / m - Math.sin(n * x) / n, 0, TWO_PI, 4000),
      },
    ],
    // C：sin(x/n)，上确界度量；上界 2，下界在 [0, 4π·max(m, n)] 上取样（(M, 2M) 一对约 1.76）
    [
      'p2 C',
      {
        upper: (m, n) => (m === n ? 0 : 2),
        lower: (m, n) => sampledSup((x) => Math.sin(x / m) - Math.sin(x / n), 0, 2 * TWO_PI * Math.max(m, n), 4000),
      },
    ],
    // D：ℝ 配例 1 的度量 d(x, y) = |h(x) − h(y)|，xₙ = (−1)ⁿn
    ['p2 D', exact((m, n) => Math.abs(h(sign(m) * m) - h(sign(n) * n)))],
    // E：(0, +∞) 上 d(x, y) = |ln x − ln y|，xₙ = 1/n
    ['p2 E', exact((m, n) => Math.abs(Math.log(1 / m) - Math.log(1 / n)))],
  ];
  return trueOptions(options.map(([label, b]) => isCauchy(b, label)));
}

// ---- p3：哪些度量空间完备 ----

/** 简单的伪随机数（线性同余），让取样可重复。 */
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

function factorial(k: number): number {
  if (k > 170) return Infinity; // 171! 已超出双精度
  let f = 1;
  for (let i = 2; i <= k; i++) f *= i;
  return f;
}

function p3(): number[] {
  const rand = lcg(20261208);

  // A：ℝ 上 d(x, y) = min{|x − y|, 1}。0 < ε ≤ 1 时 d(x, y) < ε ⟺ |x − y| < ε，
  // 所以柯西列、收敛点列都和通常的度量一样，ℝ 完备，它也完备。这里在随机的点对上核对这个等价。
  for (let i = 0; i < 100_000; i++) {
    const x = (rand() - 0.5) * 10;
    const y = x + (rand() - 0.5) * 4;
    const eps = rand();
    const d = Math.min(Math.abs(x - y), 1);
    if (d < eps !== Math.abs(x - y) < eps) throw new Error('p3 A：小于 ε 的点对不一样');
  }
  const aComplete = true;

  // B：无理数全体。xₙ = √2/n 都是无理数（√2/n = q 有理则 √2 = nq 有理），是 ℝ 的柯西列，极限 0 是有理数。
  const bComplete = !escapes(
    'p3 B',
    exact((m, n) => Math.abs(Math.SQRT2 / m - Math.SQRT2 / n)),
    () => true,
    false,
  );

  // C：双曲线 xy = 1。柯西列有界：坐标的绝对值都 ≤ M，于是 |x| = 1/|y| ≥ 1/M，极限 (a, b) 满足 |a| ≥ 1/M，
  // 并且 xₖyₖ → ab，ab = 1，极限还在双曲线上；它是 ℝ² 的闭集，ℝ² 完备，所以它完备。
  // 这里核对：双曲线上 |x|、|y| 都 ≤ M 的点 |x| ≥ 1/M；往渐近线跑的点列 (1/k, k) 不是柯西列。
  for (const M of [2, 10, 1000]) {
    for (let i = 0; i < 10_000; i++) {
      const x = (1 / M) * (M * M) ** rand(); // |x| 取遍 [1/M, M]
      if (1 / x > M * (1 + 1e-12) || x < (1 / M) * (1 - 1e-12)) throw new Error('p3 C：有界的点离不开轴');
    }
  }
  if (isCauchy(exact((m, n) => Math.hypot(1 / m - 1 / n, m - n)), 'p3 C 往渐近线跑')) throw new Error('p3 C：往渐近线跑的点列成了柯西列');
  const cComplete = true;

  // D：[0, 1] 上的多项式，上确界度量。泰勒多项式 Tₙ(x) = Σ_{k≤n} xᵏ/k!：
  // d(Tₘ, Tₙ) = Σ_{k=n+1}^{m} 1/k!（各项非负，在 x = 1 取到），是柯西列；|eˣ − Tₙ(x)| ≤ e/(n+1)!，一致收敛于 eˣ；
  // 次数 ≤ D 的多项式的 D + 1 阶差分是 0，eˣ 的（步长 h）是 eˣ(eʰ − 1)^{D+1} > 0，eˣ 不是多项式。
  // 极限唯一（在有界函数的空间里），所以 {Tₙ} 在多项式的空间里不收敛。
  const taylor = (n: number, x: number): number => range(0, n).reduce((s, k) => s + x ** k / factorial(k), 0);
  for (const n of [5, 10, 15]) {
    const err = sampledSup((x) => Math.exp(x) - taylor(n, x), 0, 1, 2000);
    if (err > Math.E / factorial(n + 1)) throw new Error('p3 D：泰勒多项式的误差超过界');
  }
  for (const D of range(1, 6)) {
    // 在 [0, 1] 的 D + 2 个等分点上做 D + 1 阶差分；D 再大，相消的舍入误差会盖过 (eʰ − 1)^{D+1}
    const h = 1 / (D + 1);
    let diff = 0;
    for (let j = 0; j <= D + 1; j++) diff += (-1) ** (D + 1 - j) * binom(D + 1, j) * Math.exp(j * h);
    const closed = (Math.exp(h) - 1) ** (D + 1);
    if (!(diff > 0) || Math.abs(diff - closed) > 1e-6 * closed) throw new Error(`p3 D：eˣ 的 ${D + 1} 阶差分不是 (eʰ − 1)^${D + 1}`);
  }
  const dTaylor: PairBounds = exact((m, n) => {
    const [lo, hi] = m < n ? [m, n] : [n, m];
    let s = 0;
    for (let k = lo + 1; k <= Math.min(hi, lo + 40); k++) s += 1 / factorial(k);
    return s;
  });
  const dComplete = !escapes('p3 D', dTaylor, () => true, false);

  // E：[0, 1] 上满足 |f(x) − f(y)| ≤ |x − y| 的函数，上确界度量。它们有界（|f(x)| ≤ |f(0)| + 1），
  // 在「[0, 1] 上像集有上界也有下界的实函数」的完备空间里；对 m 取极限，|fₘ(x) − fₘ(y)| ≤ |x − y| 保留下来，是闭集，所以完备。
  // 这里拿 fₙ(x) = Σ_{k≤n} sin(2ᵏx)/4ᵏ（导数的绝对值 < 1）核对：极限（取 n = 40）在格点上仍满足这个不等式。
  const f = (n: number, x: number): number => range(1, n).reduce((s, k) => s + Math.sin(2 ** k * x) / 4 ** k, 0);
  const xs = range(0, 400).map((i) => i / 400);
  const lim = xs.map((x) => f(40, x));
  for (let i = 0; i < xs.length; i++)
    for (let j = i + 1; j < xs.length; j++) if (Math.abs(lim[i] - lim[j]) > xs[j] - xs[i] + 1e-12) throw new Error('p3 E：极限不满足不等式');
  const eComplete = true;

  return trueOptions([aComplete, bComplete, cComplete, dComplete, eComplete]);
}

function binom(n: number, k: number): number {
  return factorial(n) / (factorial(k) * factorial(n - k));
}

// ---- p4：d∞(f_N, f)，f_N(x) = Σ_{k≤N} cos(3ᵏx)/3ᵏ ----

function p4(): number {
  const K = 40; // 3⁻⁴⁰ ≈ 8×10⁻²⁰，截掉的部分可以不计
  const tail = (N: number, x: number): number => {
    let s = 0;
    for (let k = N + 1; k <= K; k++) s += Math.cos(3 ** k * x) / 3 ** k;
    return s;
  };
  // 上界：|tail| ≤ Σ_{k>N} 3⁻ᵏ = 3⁻ᴺ/2；x = 0 时每一项都是 3⁻ᵏ，取到上界。f 以 2π 为周期，再在 [0, 2π] 上取样核对没有更大的。
  const dist = (N: number): number => {
    const atZero = Math.abs(tail(N, 0));
    const sampled = sampledSup((x) => tail(N, x), 0, TWO_PI, 20_000);
    const bound = 3 ** -N / 2;
    if (sampled > bound + 1e-15 || Math.abs(atZero - bound) > 1e-15) throw new Error(`p4：N = ${N} 时上确界不是 3^(−N)/2`);
    return Math.max(atZero, sampled);
  };
  let N = 1;
  while (!(dist(N) < 1e-3)) N++;
  return N;
}

export const verification: Verification = {
  lesson: 'math.topology.complete-metric-spaces',
  notes: {
    p1:
      'ℝ 完备，由本节完备与闭的定理，ℝ 的子集当作子空间完备当且仅当是 ℝ 的闭集。B、C、E 各给一个见证：B 取 (−1)ⁿ/n 本身（极限 0），' +
      'C 取 √2 + 1/n（极限 √2），E 取左端点 1/(2n)（极限 0），每项都在集合里、是 ℝ 的柯西列（窗口 [M, 2M] 的距离一路缩小），极限不在集合里。' +
      'A 的补集 (−√2, √2) 是开集（在 2000 个点的开球里取样核对）；D 的柯西列有界，[0, R] 里只有有限个 √n、最小间隔 1/(R + √(R² − 1)) > 0，柯西列从某项起是常数。',
    p2:
      '在窗口 [M, 2M]（M = 10…10⁵）里算两两距离：A、D、E 用精确的距离（D 是例 1 的 |h(x) − h(y)|，h(x) = x/(1 + |x|)）；B 用上界 1/m + 1/n；C 在 [0, 4π·max(m, n)] 上取样求 |sin(x/m) − sin(x/n)| 的上确界，' +
      '(M, 2M) 一对约 1.76。上界一路缩小到 10⁻³ 以下的是柯西列（只有 B），每个窗口都有一对距离 ≥ 1/2 的不是（A 相邻两项差 2，C 约 1.76，D 的 (M, M+1) 约 2，E 的 (M, 2M) 是 ln 2）。' +
      '另对 n = 1…10⁵ 核对 D 相邻两项的距离等于 n/(n+1) + (n+1)/(n+2)，都大于 1。',
    p3:
      'A：0 < ε ≤ 1 时 min{|x − y|, 1} < ε ⟺ |x − y| < ε（10⁵ 对随机点核对），柯西列、收敛都和通常一样，完备。B：√2/n 是无理数，极限 0 是有理数，不完备。' +
      'C：双曲线上有界的点 |x| ≥ 1/M，柯西列的极限 (a, b) 有 ab = 1，是 ℝ² 的闭集，完备；往渐近线跑的 (1/k, k) 不是柯西列。' +
      'D：泰勒多项式 Tₙ 是柯西列、一致收敛于 eˣ；次数 ≤ D 的多项式的 D + 1 阶差分是 0，eˣ 的是 eˣ(eʰ − 1)^{D+1} > 0（D = 1…6 数值核对），不是多项式，不完备。' +
      'E：满足 |f(x) − f(y)| ≤ |x − y| 的函数有界，这个不等式取极限保留，是完备的函数空间里的闭集，完备；拿 Σ sin(2ᵏx)/4ᵏ 的极限在 401 个格点上核对。',
    p4:
      '|f(x) − f_N(x)| ≤ Σ_{k>N} 3⁻ᵏ = 3⁻ᴺ/2，x = 0 时每项都是 3⁻ᵏ，取到上界，所以 d∞(f_N, f) = 3⁻ᴺ/2（求和截到 k = 40，再在 [0, 2π] 上取 2×10⁴ 个点核对没有更大的）；' +
      '从 N = 1 起找第一个小于 10⁻³ 的：3⁵ = 243 时是 1/486，3⁶ = 729 时是 1/1458。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'choice', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
