// 独立验算 math.probability.continuous-distributions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.continuous-distributions.ts
//
// 数值题每题走两三条路，都对上才交出答案：
//   甲：手推的原函数代上下限，用有理数（BigInt 分子分母）算，不经浮点；
//   乙：直接对密度做数值积分（复合辛普森，在密度的间断点、折点处分段），不用甲的原函数；
//   丙：照题意造出随机变量再数：p1 的 Ω 取 (0, 1) 里 N 个等距的中点、等可能，数事件里的样本点；
//       p3 用固定种子的伪随机数一次次地抹掉尾数、四舍五入，看总数；
//       p4 不用题面给的密度，直接在空间里取随机方向，量两条垂线的夹角。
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

function closeTo(name: string, exact: number, other: number, tol: number): void {
  if (!(Math.abs(exact - other) <= tol)) throw new Error(`${name}：两条路对不上，${exact} 和 ${other}`);
}

// ---- p1：墙立了 8 年，U = 8/一生 在 [0,1] 上均匀；还能再立 T = 8/U − 8 年，求 P(8/3 < T < 24)、P(T > 20) ----

/** T 的密度（由 P(T > t) = P(U < 8/(t+8)) 求导），只用在乙里。 */
const fT = (t: number): number => 8 / (t + 8) ** 2;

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

// ---- p3：温哥华指数：每次抹掉的点数在 [0, 0.001] 上均匀，由少掉的 574.081 点求次数；改成四舍五入时总误差的标准差 ----

/** 乙：对密度 1/(b−a) 数值积分求 E、Var，不用公式。 */
function uniformMoments(a: number, b: number): { mean: number; variance: number } {
  const dens = 1 / (b - a);
  const mean = simpson((x) => x * dens, a, b, 2000);
  const second = simpson((x) => x * x * dens, a, b, 2000);
  return { mean, variance: second - mean * mean };
}

/** 固定种子的伪随机数（mulberry32），结果可以重跑。 */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- p4：彗星轨道面和地球轨道面的夹角，密度 c·sin x（0 ≤ x ≤ π/2），求 P(X < 45°) 和平均夹角（度） ----

export const verification: Verification = {
  lesson: 'math.probability.continuous-distributions',
  notes: {
    p1:
      '甲：再立 t 年对应 U = 8/(t+8)，均匀分布的概率是区间长，用分数算出 3/4 − 1/4 = 1/2 和 8/28 = 2/7。' +
      '乙：对 T 的密度 8/(t+8)² 数值积分：[8/3, 24] 用辛普森，[20, +∞) 换元后用中点公式。丙：U 取 (0,1) 里 20 万个中点，直接算 T = 8/U − 8，数落在范围里的占多少，差不过 1e-5。',
    p2:
      '五个选项逐个查：在支撑上 20 万个格点查 f ≥ 0（[c,+∞) 上按几何间隔查到 10⁶），再求 ∫f。' +
      '有限区间用辛普森（A、B 在 0 处分段）；[c,+∞) 换元 x = c/t 后用中点公式，并核对截断积分 ∫_c^R（R = 10 到 10⁵）单调地趋于它。' +
      'A 是复核时照修订后的选项改的（3x²/2，−1 ≤ x ≤ 1），另用分数核 x³/2 在 ±1 处的差是 1，并查出它在 |x| > √(2/3) 处大于 1。' +
      '结果：A ∫ = 1、非负；B ∫ = 1、非负；C ∫ = 1，可在 (π, 3π/2) 上取负值（最小值 −1），不是密度；D ∫ = ½，不是；E ∫ = 1、非负。所以 A、B、E。',
    p3:
      '甲：定理 2 给出每次平均抹掉 0.0005、每次误差的方差 0.001²/12；(1098.892 − 524.811)/0.0005 = 1148162 次，用分数算，标准差是 0.001·√(1148162/12)。' +
      '乙：不用公式，对密度数值积分求期望、方差，再算一遍。' +
      '丙：固定种子照题意模拟：115 万次抹掉的点数加起来约 574；四舍五入的总误差模拟 60 轮，均方根和甲相差在 4 个标准误以内。',
    p4:
      '甲：原函数 −cos x、sin x − x·cos x 代上下限，c = 1，P(X < π/4) = 1 − √2/2，E(X) = 1 弧度 = 180/π 度；两个原函数用差商核过。' +
      '乙：不用原函数，对 sin x、x·sin x 做辛普森，先求 c 再求概率和期望。' +
      '丙：不用题面的密度，固定种子在立方体里取点、舍掉球外的，得 200 万个均匀的方向，直接量它和竖直轴的锐角，数小于 45° 的比例、求平均，和甲相差在 4 个标准误以内。' +
      '解答里的数也核了：E(X²) = π − 2，标准差 √(π − 3) 弧度 ≈ 21.6°，63 颗平均的标准差 ≈ 2.7°，46°16′ 比 57.3° 低约 4 个标准差。',
  },
  compute() {
    // ---- p1 ----
    const uAt = (t: Frac): Frac => Q(8).div(t.add(Q(8))); // 再立 t 年时 U 的值
    const p1hit = uAt(Q(8, 3)).sub(uAt(Q(24)));
    const p1long = uAt(Q(20));
    closeTo('p1 说中 甲、乙', p1hit.toNumber(), simpson(fT, 8 / 3, 24), 1e-10);
    closeTo('p1 再立 20 年以上 甲、乙', p1long.toNumber(), tailIntegral(fT, 20), 1e-9);
    {
      const N = 200_000;
      let hit = 0;
      let long = 0;
      for (let i = 0; i < N; i++) {
        const t = 8 / ((i + 0.5) / N) - 8;
        if (t > 8 / 3 && t < 24) hit++;
        if (t > 20) long++;
      }
      closeTo('p1 说中 甲、丙', p1hit.toNumber(), hit / N, 1e-5);
      closeTo('p1 再立 20 年以上 甲、丙', p1long.toNumber(), long / N, 1e-5);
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
    // 甲：定理 2 的公式，次数用分数算
    const lost = Q(1098892, 1000).sub(Q(524811, 1000));
    const times = lost.div(Q(1, 2000)); // 平均每次抹掉 0.001/2
    if (!times.eq(Q(1148162))) throw new Error(`p3：次数是 ${times}`);
    const n3 = times.toNumber();
    const sd3 = 0.001 * Math.sqrt(n3 / 12);
    // 乙：对密度数值积分
    {
      const cut = uniformMoments(0, 0.001);
      const round = uniformMoments(-0.0005, 0.0005);
      closeTo('p3 次数 甲、乙', n3, lost.toNumber() / cut.mean, 1e-3);
      closeTo('p3 标准差 甲、乙', sd3, Math.sqrt(n3 * round.variance), 1e-9);
      closeTo('p3 四舍五入的期望', 0, round.mean, 1e-15);
    }
    // 丙：照题意模拟
    {
      const r = rng(19831125);
      let cutSum = 0;
      for (let i = 0; i < n3; i++) cutSum += 0.001 * r();
      closeTo('p3 抹掉的总点数 甲、丙', lost.toNumber(), cutSum, 4 * sd3);
      const rounds = 60;
      let sq = 0;
      for (let k = 0; k < rounds; k++) {
        let e = 0;
        for (let i = 0; i < n3; i++) e += 0.001 * r() - 0.0005;
        sq += e * e;
      }
      closeTo('p3 标准差 甲、丙', sd3, Math.sqrt(sq / rounds), (4 * sd3) / Math.sqrt(2 * rounds));
    }

    // ---- p4 ----
    const deg = 180 / Math.PI;
    // 甲：原函数代上下限
    const S4 = (x: number): number => -Math.cos(x); // sin x 的原函数
    const M4 = (x: number): number => Math.sin(x) - x * Math.cos(x); // x·sin x 的原函数
    for (const x of [0.2, 0.7, 1.1, 1.5]) {
      const d = 1e-5;
      closeTo('p4 原函数 S', Math.sin(x), (S4(x + d) - S4(x - d)) / (2 * d), 1e-8);
      closeTo('p4 原函数 M', x * Math.sin(x), (M4(x + d) - M4(x - d)) / (2 * d), 1e-8);
    }
    const top4 = Math.PI / 2;
    const c4 = 1 / (S4(top4) - S4(0));
    const p4low = c4 * (S4(Math.PI / 4) - S4(0));
    const p4mean = c4 * (M4(top4) - M4(0)) * deg;
    // 乙：数值积分
    const cNum = 1 / simpson(Math.sin, 0, top4);
    closeTo('p4 概率 甲、乙', p4low, cNum * simpson(Math.sin, 0, Math.PI / 4), 1e-12);
    closeTo('p4 平均 甲、乙', p4mean, cNum * simpson((x) => x * Math.sin(x), 0, top4) * deg, 1e-10);
    // 解答里的标准差
    const second4 = cNum * simpson((x) => x * x * Math.sin(x), 0, top4);
    closeTo('p4 E(X²)', Math.PI - 2, second4, 1e-12);
    const sd4 = Math.sqrt(second4 - 1) * deg;
    closeTo('p4 标准差', 21.6, sd4, 0.05);
    closeTo('p4 63 颗平均的标准差', 2.7, sd4 / Math.sqrt(63), 0.05);
    closeTo('p4 低了几个标准差', 4, (p4mean - (46 + 16 / 60)) / (sd4 / Math.sqrt(63)), 0.1);
    // 丙：均匀的随机方向，不用密度
    {
      const r = rng(1776);
      const N = 2_000_000;
      let got = 0;
      let low = 0;
      let sum = 0;
      while (got < N) {
        const x = 2 * r() - 1;
        const y = 2 * r() - 1;
        const z = 2 * r() - 1;
        const len = Math.hypot(x, y, z);
        if (len > 1 || len < 1e-6) continue;
        const ang = Math.acos(Math.abs(z) / len); // 垂线不分两头，取锐角
        got++;
        sum += ang;
        if (ang < Math.PI / 4) low++;
      }
      closeTo('p4 概率 甲、丙', p4low, low / N, 4 * Math.sqrt((p4low * (1 - p4low)) / N));
      closeTo('p4 平均 甲、丙', p4mean, (sum / N) * deg, (4 * sd4) / Math.sqrt(N));
    }

    return {
      p1: { type: 'tuple', value: [p1hit.toNumber(), p1long.toNumber()] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [n3 / 10000, sd3] },
      p4: { type: 'tuple', value: [p4low, p4mean] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
