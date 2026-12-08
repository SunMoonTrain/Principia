// 独立验算 math.probability.continuous-distributions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.continuous-distributions.ts
//
// 数值题每题走两三条路，都对上才交出答案：
//   甲：手推的原函数代上下限，用有理数（BigInt 分子分母）算，不经浮点；
//   乙：直接对密度做数值积分（复合辛普森，在密度的间断点、折点处分段），不用甲的原函数；
//   丙：造一个服从这个分布的随机变量再数样本点：Ω 取 (0, 1) 里 N 个等距的中点、等可能，
//       X(ω) = F^{-1}(ω)（F 由乙的数值积分得到，再二分求逆），数事件里的样本点、求 |X| 的平均。
// 选择题 p2 逐个选项数值地查「处处非负」和「积分为 1」：非负在支撑上的细格点上查，
// 积分对有限区间用辛普森，对 [c, +∞) 换元 x = c/t 变成 (0, 1] 上的积分再用中点公式，
// 并核对截断积分 ∫_c^R 随 R 增大单调地趋于同一个值。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数 ----

class Frac {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error('分母为 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n < 0n ? -n : n, d);
    this.n = g === 0n ? 0n : n / g;
    this.d = g === 0n ? 1n : d / g;
  }
  add(o: Frac): Frac {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  sub(o: Frac): Frac {
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  pow(k: number): Frac {
    let r = new Frac(1n);
    for (let i = 0; i < k; i++) r = r.mul(this);
    return r;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  toNumber(): number {
    return Number(this.n) / Number(this.d);
  }
  toString(): string {
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }
}
function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
const Q = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));

// ---- 数值积分 ----

/** 复合辛普森，[a, b] 分成 n（偶数）段。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 20_000): number {
  if (n % 2) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** 在若干分段点处分开做辛普森：pts 从小到大，含两端。 */
function simpsonPieces(f: (x: number) => number, pts: number[], n = 20_000): number {
  let s = 0;
  for (let i = 0; i + 1 < pts.length; i++) s += simpson(f, pts[i], pts[i + 1], n);
  return s;
}

/** ∫_c^{+∞} f：换元 x = c/t（c > 0），变成 ∫_0^1 f(c/t)·c/t² dt，用中点公式（不取 t = 0）。 */
function tailIntegral(f: (x: number) => number, c: number, n = 200_000): number {
  let s = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    s += (f(c / t) * c) / (t * t);
  }
  return s / n;
}

// ---- 丙：按分布函数的逆造随机变量 ----

/** F 在 [lo, hi] 上连续、单调不减，F(lo)=0、F(hi)=1；返回 Ω = {(i+½)/N} 上 X = F^{-1}(ω) 的值。 */
function sampleByInverse(F: (x: number) => number, lo: number, hi: number, N: number): Float64Array {
  const xs = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) / N;
    let a = lo;
    let b = hi;
    for (let k = 0; k < 80; k++) {
      const m = (a + b) / 2;
      if (F(m) >= u) b = m;
      else a = m;
    }
    xs[i] = (a + b) / 2;
  }
  return xs;
}

function closeTo(name: string, exact: number, other: number, tol: number): void {
  if (!(Math.abs(exact - other) <= tol)) throw new Error(`${name}：两条路对不上，${exact} 和 ${other}`);
}

// ---- p1：[0,1] 上 f = 4x³，求 P(X > ½) ----

const f1 = (x: number): number => (x >= 0 && x <= 1 ? 4 * x ** 3 : 0);

// ---- p2：五个候选函数（只写一段，其余处为 0） ----

interface Candidate {
  f: (x: number) => number;
  /** 支撑：有限区间 [lo, hi]，或 [lo, +∞)（hi = Infinity）。 */
  lo: number;
  hi: number;
}
const P2: Candidate[] = [
  // A 在复核时照修订后的选项改（原来是 2x，0 ≤ x ≤ 1）
  { f: (x) => 1.5 * x * x, lo: -1, hi: 1 },
  { f: (x) => 1 - Math.abs(x), lo: -1, hi: 1 },
  { f: (x) => Math.sin(x), lo: 0, hi: (3 * Math.PI) / 2 },
  { f: (x) => 1 / (x * x), lo: 2, hi: Infinity },
  { f: (x) => 1 / (x * x), lo: 1, hi: Infinity },
];

interface P2Check {
  minValue: number;
  integral: number;
}
function checkCandidate(c: Candidate): P2Check {
  // 非负：支撑上的细格点（有限区间 20 万格；无穷区间查到 10^6）
  let minValue = Infinity;
  const top = Number.isFinite(c.hi) ? c.hi : 1e6;
  const N = 200_000;
  for (let i = 0; i <= N; i++) {
    const x = Number.isFinite(c.hi) ? c.lo + ((c.hi - c.lo) * i) / N : c.lo * Math.pow(top / c.lo, i / N);
    minValue = Math.min(minValue, c.f(x));
  }
  let integral: number;
  if (Number.isFinite(c.hi)) {
    // 在 0 处分段（|x| 的折点）
    const pts = c.lo < 0 && c.hi > 0 ? [c.lo, 0, c.hi] : [c.lo, c.hi];
    integral = simpsonPieces(c.f, pts);
  } else {
    integral = tailIntegral(c.f, c.lo);
    // 截断积分 ∫_c^R 随 R 增大单调趋于同一个值
    let prev = -Infinity;
    for (const R of [10, 100, 1000, 1e4, 1e5]) {
      const partial = simpsonPieces(c.f, [c.lo, Math.min(R, 10), R].filter((v, i, a) => i === 0 || v > a[i - 1]), 200_000);
      if (!(partial > prev)) throw new Error('p2：截断积分不单调');
      if (!(partial <= integral + 1e-9)) throw new Error('p2：截断积分超过了换元算出的值');
      prev = partial;
    }
    if (Math.abs(prev - integral) > 2 / 1e5) throw new Error('p2：截断积分没有趋于换元算出的值');
  }
  return { minValue, integral };
}

// ---- p3：[a,b] 上均匀分布，E = 5、Var = 3 ----

/** 乙：对密度 1/(b−a) 数值积分求 E、Var，不用公式。 */
function uniformMoments(a: number, b: number): { mean: number; variance: number } {
  const dens = 1 / (b - a);
  const mean = simpson((x) => x * dens, a, b, 2000);
  const second = simpson((x) => x * x * dens, a, b, 2000);
  return { mean, variance: second - mean * mean };
}

/** 牛顿法解 E(a,b)=5、Var(a,b)=3，雅可比用差商；从给定的初值出发。 */
function newtonP3(a0: number, b0: number): [number, number] {
  let a = a0;
  let b = b0;
  for (let it = 0; it < 60; it++) {
    const m = uniformMoments(a, b);
    const r1 = m.mean - 5;
    const r2 = m.variance - 3;
    if (Math.abs(r1) < 1e-13 && Math.abs(r2) < 1e-13) break;
    const h = 1e-6;
    const ma = uniformMoments(a + h, b);
    const mb = uniformMoments(a, b + h);
    const j11 = (ma.mean - m.mean) / h;
    const j12 = (mb.mean - m.mean) / h;
    const j21 = (ma.variance - m.variance) / h;
    const j22 = (mb.variance - m.variance) / h;
    const det = j11 * j22 - j12 * j21;
    a -= (r1 * j22 - r2 * j12) / det;
    b -= (j11 * r2 - j21 * r1) / det;
  }
  return [a, b];
}

// ---- p4：[-1,2] 上均匀分布，求 E(|X|) ----

export const verification: Verification = {
  lesson: 'math.probability.continuous-distributions',
  notes: {
    p1:
      '甲：原函数 x⁴，P(X>½) = 1⁴ − (½)⁴ = 15/16，用分数算；先核对 ∫₀¹4x³ = 1、f ≥ 0，确是密度。' +
      '乙：对 4x³ 在 [½,1] 上做辛普森。丙：F(x) 由乙的数值积分得到（不用 x⁴）再二分求逆，Ω 取 (0,1) 里 2 万个中点，数 X>½ 的样本点占多少，差不过 1e-4。',
    p2:
      '五个选项逐个查：在支撑上 20 万个格点查 f ≥ 0（[c,+∞) 上按几何间隔查到 10⁶），再求 ∫f。' +
      '有限区间用辛普森（A、B 在 0 处分段）；[c,+∞) 换元 x = c/t 后用中点公式，并核对截断积分 ∫_c^R（R = 10 到 10⁵）单调地趋于它。' +
      'A 是复核时照修订后的选项改的（3x²/2，−1 ≤ x ≤ 1），另用分数核 x³/2 在 ±1 处的差是 1，并查出它在 |x| > √(2/3) 处大于 1。' +
      '结果：A ∫ = 1、非负；B ∫ = 1、非负；C ∫ = 1，可在 (π, 3π/2) 上取负值（最小值 −1），不是密度；D ∫ = ½，不是；E ∫ = 1、非负。所以 A、B、E。',
    p3:
      '甲：均匀分布 E = (a+b)/2、Var = (b−a)²/12（讲解给的公式），解 a+b = 10、(b−a)² = 36、b>a，得 a = 2、b = 8，用分数核。' +
      '乙：不用公式，对密度 1/(b−a) 数值积分求 E、Var，用牛顿法（差商雅可比）从 (0,10)、(4,4.5)、(−3,20) 三个初值解两个方程，都收敛到 (2, 8)；' +
      '再沿 E = 5 的一族 [5−h, 5+h] 扫 h，Var 随 h 严格增，只在 h = 3 处等于 3，解唯一。',
    p4:
      '甲：密度 1/3，E(|X|) = (1/3)(∫_{−1}^0(−x)dx + ∫_0^2 x dx) = (1/3)(½ + 2) = 5/6，用分数算。' +
      '乙：|x|/3 在 [−1,0]、[0,2] 上分段做辛普森。丙：X = −1 + 3ω，Ω 取 (0,1) 里 20 万个中点，求 |X| 的平均。三者差不过 1e-6。',
  },
  compute() {
    // ---- p1 ----
    const F1exact = (x: Frac): Frac => x.pow(4);
    const total1 = F1exact(Q(1)).sub(F1exact(Q(0)));
    if (!total1.eq(Q(1))) throw new Error('p1：4x³ 在 [0,1] 上积分不是 1');
    const p1 = F1exact(Q(1)).sub(F1exact(Q(1, 2)));
    closeTo('p1 甲、乙', p1.toNumber(), simpson(f1, 0.5, 1), 1e-12);
    closeTo('p1 归一（乙）', 1, simpson(f1, 0, 1), 1e-12);
    {
      const F = (x: number): number => (x <= 0 ? 0 : x >= 1 ? 1 : simpson(f1, 0, x, 200));
      const xs = sampleByInverse(F, 0, 1, 20_000);
      let c = 0;
      for (const x of xs) if (x > 0.5) c++;
      closeTo('p1 甲、丙', p1.toNumber(), c / xs.length, 1e-4);
    }

    // ---- p2 ----
    const checks = P2.map(checkCandidate);
    const chosen = checks.flatMap((c, i) => (c.minValue >= 0 && Math.abs(c.integral - 1) < 1e-6 ? [i + 1] : []));
    // A：原函数 x³/2 用分数算，在 −1、1 处的差是 1；最大值 3/2 > 1（密度的值可以大于 1）
    {
      const FA = (x: Frac): Frac => Q(1, 2).mul(x.pow(3));
      if (!FA(Q(1)).sub(FA(Q(-1))).eq(Q(1))) throw new Error('p2：A 的原函数算出的积分不是 1');
      closeTo('p2 A 甲、乙', 1, checks[0].integral, 1e-9);
      if (!(P2[0].f(1) > 1 && P2[0].f(Math.sqrt(2 / 3) - 1e-9) <= 1)) throw new Error('p2：A 大于 1 的范围没查对');
    }
    // 手算的判断：C 积分是 1 但有负值，D 积分是 ½；脚本查出的毛病要和它一致
    if (!(checks[2].minValue < -0.99 && Math.abs(checks[2].integral - 1) < 1e-6)) throw new Error('p2：C 的毛病没查对');
    if (!(Math.abs(checks[3].integral - 0.5) < 1e-6 && checks[3].minValue >= 0)) throw new Error('p2：D 的毛病没查对');

    // ---- p3 ----
    // 甲：a + b = 10，(b − a)² = 36，b > a
    const sum = Q(10);
    const width = Q(6); // √36，取正
    const a3 = sum.sub(width).div(Q(2));
    const b3 = sum.add(width).div(Q(2));
    if (!a3.add(b3).div(Q(2)).eq(Q(5)) || !b3.sub(a3).pow(2).div(Q(12)).eq(Q(3))) throw new Error('p3：甲解出的 a、b 不满足条件');
    // 乙：数值积分 + 牛顿法，三个初值
    for (const [a0, b0] of [
      [0, 10],
      [4, 4.5],
      [-3, 20],
    ]) {
      const [a, b] = newtonP3(a0, b0);
      closeTo(`p3 a（初值 ${a0},${b0}）`, a3.toNumber(), a, 1e-7);
      closeTo(`p3 b（初值 ${a0},${b0}）`, b3.toNumber(), b, 1e-7);
    }
    {
      // 沿 E = 5 的一族扫：Var 严格增，只穿过 3 一次
      let prev = -Infinity;
      let crossings = 0;
      let lastSign = 0;
      for (let h = 0.01; h <= 20; h += 0.01) {
        const v = uniformMoments(5 - h, 5 + h).variance;
        if (!(v > prev)) throw new Error('p3：Var 不是随 h 严格增');
        prev = v;
        const sign = Math.sign(v - 3);
        if (lastSign !== 0 && sign !== lastSign) crossings++;
        lastSign = sign;
      }
      if (crossings !== 1) throw new Error(`p3：Var = 3 有 ${crossings} 个解`);
    }

    // ---- p4 ----
    const third = Q(1, 3);
    const p4 = third.mul(Q(1, 2).add(Q(2))); // ∫_{−1}^0 (−x) = ½，∫_0^2 x = 2
    const g4 = (x: number): number => Math.abs(x) / 3;
    closeTo('p4 甲、乙', p4.toNumber(), simpsonPieces(g4, [-1, 0, 2]), 1e-12);
    {
      const N = 200_000;
      let s = 0;
      for (let i = 0; i < N; i++) s += Math.abs(-1 + (3 * (i + 0.5)) / N);
      closeTo('p4 甲、丙', p4.toNumber(), s / N, 1e-6);
    }

    return {
      p1: { type: 'number', value: p1.toNumber() },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [a3.toNumber(), b3.toNumber()] },
      p4: { type: 'number', value: p4.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
