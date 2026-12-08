// 独立验算 math.topology.open-closed-sets 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.open-closed-sets.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有理数（BigInt 分子、分母，分母为正）----

interface Frac {
  n: bigint;
  d: bigint;
}

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y) [x, y] = [y, x % y];
  return x;
}

function fr(n: bigint | number, d: bigint | number = 1n): Frac {
  let N = BigInt(n);
  let D = BigInt(d);
  if (D === 0n) throw new Error('分母为 0');
  if (D < 0n) {
    N = -N;
    D = -D;
  }
  const g = gcd(N, D) || 1n;
  return { n: N / g, d: D / g };
}

const fadd = (a: Frac, b: Frac): Frac => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const fsub = (a: Frac, b: Frac): Frac => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const fmul = (a: Frac, b: Frac): Frac => fr(a.n * b.n, a.d * b.d);
const fsign = (a: Frac): number => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);

// ---- ℚ(√2)：a + b√2，a、b 有理；比较大小全用整数运算，不用浮点 ----

interface Q2 {
  a: Frac;
  b: Frac;
}

const ZERO = fr(0);
const q2 = (a: Frac, b: Frac = ZERO): Q2 => ({ a, b });
const add2 = (x: Q2, y: Q2): Q2 => q2(fadd(x.a, y.a), fadd(x.b, y.b));
const sub2 = (x: Q2, y: Q2): Q2 => q2(fsub(x.a, y.a), fsub(x.b, y.b));
const mul2 = (x: Q2, y: Q2): Q2 =>
  q2(fadd(fmul(x.a, y.a), fmul(fr(2), fmul(x.b, y.b))), fadd(fmul(x.a, y.b), fmul(x.b, y.a)));
const scale2 = (x: Q2, c: Frac): Q2 => q2(fmul(x.a, c), fmul(x.b, c));

/** a + b√2 的符号：a、b 异号时比较 a² 与 2b²（√2 是无理数，两者不会相等）。 */
function sign2(x: Q2): number {
  const sa = fsign(x.a);
  const sb = fsign(x.b);
  if (sb === 0) return sa;
  if (sa === 0) return sb;
  if (sa === sb) return sa;
  const diff = fsub(fmul(x.a, x.a), fmul(fr(2), fmul(x.b, x.b)));
  return fsign(diff) > 0 ? sa : sb;
}

const lt2 = (x: Q2, y: Q2): boolean => sign2(sub2(x, y)) < 0;
const isRational = (x: Q2): boolean => x.b.n === 0n;
const isInteger = (x: Q2): boolean => isRational(x) && x.a.d === 1n;
const ONE = q2(fr(1));

// ---- p1：五个 ℝ 的子集，按开集的定义在检验点上判断 ----

const p1Sets: ((x: Q2) => boolean)[] = [
  // A. ⋃_{n≥1} (n − 1/n, n + 1/n)：检验点都在 [−3, 14] 里，n ≥ 16 时 n − 1/n > 15，只查 n ≤ 20 不会漏
  (x) => {
    for (let n = 1; n <= 20; n++) {
      const lo = q2(fr(n * n - 1, n));
      const hi = q2(fr(n * n + 1, n));
      if (lt2(lo, x) && lt2(x, hi)) return true;
    }
    return false;
  },
  // B. ℚ
  (x) => isRational(x),
  // C. {x : x² ≥ 1}
  (x) => sign2(sub2(mul2(x, x), ONE)) >= 0,
  // D. ℝ \ ℤ
  (x) => !isInteger(x),
  // E. {x : x³ > x}
  (x) => sign2(sub2(mul2(mul2(x, x), x), x)) > 0,
];

/** 检验点：[−3, 13] 里分母不超过 12 的既约分数，再加上这些数加 √2/16（无理数）。 */
function p1Samples(): Q2[] {
  const out: Q2[] = [];
  const seen = new Set<string>();
  for (let q = 1; q <= 12; q++) {
    for (let p = -3 * q; p <= 13 * q; p++) {
      const f = fr(p, q);
      const key = `${f.n}/${f.d}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(q2(f));
      out.push(q2(f, fr(1, 16)));
    }
  }
  return out;
}

/** 开球 (x − ε, x + ε) 里的探测点：x + εt，t 取 ±j/16 和 ±(j/16)·(√2/2)，j = 1…15，|t| < 1。 */
const probeOffsets: Q2[] = (() => {
  const ts: Q2[] = [];
  for (let j = 1; j <= 15; j++) {
    ts.push(q2(fr(j, 16)), q2(fr(-j, 16)));
    ts.push(q2(ZERO, fr(j, 32)), q2(ZERO, fr(-j, 32)));
  }
  return ts;
})();

/**
 * 在检验点上按定义判断开不开：对集合里的每个检验点 x，找 ε = 2^−k（k = 0…40）使开球里的探测点全在集合里。
 * 有一个检验点对所有 ε 都找不到，就记下它作为「不是开集」的见证。
 */
function opennessOnSamples(member: (x: Q2) => boolean, samples: Q2[]): { open: boolean; witness?: string } {
  for (const x of samples) {
    if (!member(x)) continue;
    let found = false;
    for (let k = 0; k <= 40 && !found; k++) {
      const eps = fr(1n, 1n << BigInt(k));
      if (probeOffsets.every((t) => member(add2(x, scale2(t, eps))))) found = true;
    }
    if (!found) {
      const show = isRational(x) ? `${x.a.n}/${x.a.d}` : `${x.a.n}/${x.a.d} + (${x.b.n}/${x.b.d})√2`;
      return { open: false, witness: show };
    }
  }
  return { open: true };
}

// ---- p2、p3：平面上开球装进由线性不等式给出的开集，半径最大是多少 ----

type Vec = [number, number];

/** 三种度量的单位球面上的点：d₁ 的菱形、d₂ 的圆周、d∞ 的正方形，多边形的顶点都取到。 */
function unitSphere(metric: 'd1' | 'd2' | 'dinf', N = 40000): Vec[] {
  const pts: Vec[] = [];
  if (metric === 'd2') {
    for (let k = 0; k < N; k++) {
      const th = (2 * Math.PI * k) / N;
      pts.push([Math.cos(th), Math.sin(th)]);
    }
    return pts;
  }
  for (let k = 0; k < N; k++) {
    const s = k / N;
    if (metric === 'd1') pts.push([1 - s, s], [-s, 1 - s], [-1 + s, -s], [s, -1 + s]);
    else pts.push([1, -1 + 2 * s], [1 - 2 * s, 1], [-1, 1 - 2 * s], [-1 + 2 * s, -1]);
  }
  return pts;
}

/** 约束 ℓ·q < c（开半平面）的交；p 在里面。沿单位球面上每个方向 u，p + tu 留在闭半平面里的最大 t，取最小的。 */
function maxRadius(p: Vec, constraints: { l: Vec; c: number }[], metric: 'd1' | 'd2' | 'dinf'): number {
  let best = Infinity;
  for (const u of unitSphere(metric)) {
    for (const { l, c } of constraints) {
      const slack = c - (l[0] * p[0] + l[1] * p[1]);
      if (slack <= 0) throw new Error('p 不在开集里');
      const rate = l[0] * u[0] + l[1] * u[1];
      if (rate > 0) best = Math.min(best, slack / rate);
    }
  }
  return best;
}

function dist(metric: 'd1' | 'd2' | 'dinf', a: Vec, b: Vec): number {
  const dx = Math.abs(a[0] - b[0]);
  const dy = Math.abs(a[1] - b[1]);
  return metric === 'd1' ? dx + dy : metric === 'd2' ? Math.hypot(dx, dy) : Math.max(dx, dy);
}

/**
 * 核对 ε 取得到、再大就不行：开球 B(p, ε) 里的随机点都满足严格不等式；B(p, ε(1 + 10⁻⁴)) 里能找到不满足的点。
 * 用确定的伪随机数，结果可重复。
 */
function checkRadius(p: Vec, constraints: { l: Vec; c: number }[], metric: 'd1' | 'd2' | 'dinf', eps: number): void {
  let seed = 12345;
  const rnd = (): number => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const inside = (q: Vec): boolean => constraints.every(({ l, c }) => l[0] * q[0] + l[1] * q[1] < c);
  for (let i = 0; i < 200000; i++) {
    const q: Vec = [p[0] + (2 * rnd() - 1) * eps, p[1] + (2 * rnd() - 1) * eps];
    if (dist(metric, p, q) < eps && !inside(q)) throw new Error(`B(p, ${eps}) 里有点不在集合里（${metric}）`);
  }
  const big = eps * (1 + 1e-4);
  let escaped = false;
  for (const u of unitSphere(metric, 4000)) {
    const q: Vec = [p[0] + big * (1 - 1e-6) * u[0], p[1] + big * (1 - 1e-6) * u[1]];
    if (!inside(q)) {
      escaped = true;
      break;
    }
  }
  if (!escaped) throw new Error(`B(p, ${big}) 竟然还装得下（${metric}）`);
}

// ---- p4：哪些说法对任意度量空间都成立 ----

// ℝ 的「格点—开格」模型：取格点 −1、0、1，把 ℝ 切成 7 块：(−∞,−1)、{−1}、(−1,0)、{0}、(0,1)、{1}、(1,+∞)。
// 下标为奇数的是格点，偶数的是开格。由这些块并成的集合共 2⁷ 个；这样的集合是开集，当且仅当
// 它含的每个格点，左右两个开格也都在里面（开格里的点在开格里就有开球；格点的开球伸进两侧的开格）。
const SITES = 7;
type SiteSet = number; // 7 位掩码

const has = (S: SiteSet, i: number): boolean => ((S >> i) & 1) === 1;
const FULL = (1 << SITES) - 1;
const isPointSite = (i: number): boolean => i % 2 === 1;

function siteOpen(S: SiteSet): boolean {
  for (let i = 1; i < SITES; i += 2) if (has(S, i) && !(has(S, i - 1) && has(S, i + 1))) return false;
  return true;
}
const siteClosed = (S: SiteSet): boolean => siteOpen(FULL & ~S);

/** F 是不是一些闭球 [c − r, c + r]（r > 0）的并：开格里的点放进开格里的小闭区间；格点要旁边至少一个开格也在 F 里。 */
function siteUnionOfClosedBalls(F: SiteSet): boolean {
  for (let i = 1; i < SITES; i += 2) if (has(F, i) && !has(F, i - 1) && !has(F, i + 1)) return false;
  return true;
}

/** 有限度量空间：随机取平面上的有限点集，配 d₁、d₂、d∞ 或离散度量。返回距离矩阵。 */
function finiteSpaces(): number[][][] {
  const spaces: number[][][] = [];
  let seed = 2027;
  const rnd = (): number => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let s = 0; s < 40; s++) {
    const n = 2 + (s % 5);
    const pts: Vec[] = [];
    for (let i = 0; i < n; i++) pts.push([Math.round(rnd() * 8) / 2, Math.round(rnd() * 8) / 2]);
    // 去掉重复点
    const uniq = pts.filter((p, i) => pts.findIndex((q) => q[0] === p[0] && q[1] === p[1]) === i);
    for (const m of ['d1', 'd2', 'dinf'] as const) spaces.push(uniq.map((a) => uniq.map((b) => dist(m, a, b))));
    spaces.push(uniq.map((_, i) => uniq.map((__, j) => (i === j ? 0 : 1))));
  }
  return spaces;
}

/** 有限度量空间里按定义判断开集：每一点 x ∈ S 有 ε > 0 使 B(x, ε) ⊆ S；有限空间取 ε = 到别的点的最小距离就够了，这里逐个试 ε。 */
function finiteOpen(D: number[][], S: boolean[]): boolean {
  const n = D.length;
  for (let x = 0; x < n; x++) {
    if (!S[x]) continue;
    const radii = D[x].filter((r) => r > 0).concat([1e9]);
    const ok = radii.some((eps) => D[x].every((dxy, y) => dxy >= eps || S[y]));
    if (!ok) return false;
  }
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.open-closed-sets',
  notes: {
    p1:
      '五个集合都写成 ℚ(√2) 上的判别式（a + b√2 的符号用整数比较 a² 与 2b²，不用浮点），按开集的定义在检验点上判断：' +
      '检验点是 [−3, 13] 里分母 ≤ 12 的既约分数和它们加 √2/16 的无理数；对集合里的每个检验点 x，试 ε = 2^−k（k = 0…40），' +
      '看 x + εt（t = ±j/16、±(j/16)(√2/2)，j = 1…15）是否全在集合里。A 的并只查 n ≤ 20（检验点 ≤ 14，n ≥ 16 时区间已在 15 右边）。' +
      'B 在每个有理检验点（第一个是 −3，另核对了 0）处，每个 ε 都有无理的探测点不在 ℚ 里；C 在 x = −1 处每个 ε 都有探测点落进 (−1, 0)；' +
      'A、D、E 每个检验点都找得到 ε，答案 A、D、E。',
    p2:
      'ℝ² 不加说明取 d₂（metric-spaces 讲解）。沿单位圆上 4 万个方向 u 求 p + tu 留在闭矩形 |x| ≤ 5、|y| ≤ 4 里的最大 t，取最小的；' +
      '再用 20 万个随机点核对 B(p, ε) 里的点都在开矩形里、B(p, ε(1 + 10⁻⁴)) 里有点出界。另用 d₁ 的菱形、d∞ 的正方形算了一遍，也是同一个数' +
      '（矩形的边平行于坐标轴，三种开球在 x 方向伸出的都是 ε）。',
    p3:
      '同 p2 的办法：d₁ 沿菱形（含 4 个顶点）、d₂ 沿圆周（4 万个方向）、d∞ 沿正方形（含 4 个顶点）的单位球面，求 p + tu 留在闭半平面 x + 2y ≤ 10 里的最大 t，取最小的；' +
      '随机点核对取得到、再大一点就出界。和对偶范数的公式核对：ε = (10 − 5)/‖(1, 2)‖*，‖·‖* 依次是 max = 2、√5、和 = 3。',
    p4:
      'A：ℝ 的格点—开格模型（格点 −1、0、1 把 ℝ 切成 7 块，2⁷ 个集合）里枚举 A₁、A₂，找到并是开集、两个都不是开集的一对，如 (−1, 0] 与 [0, 1)。' +
      'B：同一模型里枚举全部开集 U、闭集 F，U \\ F 都是开集；40 组有限度量空间（平面上 2–6 个点配 d₁、d₂、d∞、离散度量）里每个子集都开，也成立。' +
      'C、E：模型里单点、有限个格点组成的集合都是闭集，有限度量空间里每个子集都闭；一般的度量空间由「单点是闭集」（y ≠ x 时 B(y, d(x, y)) 不含 x）' +
      '和闭集的有限并是闭集得到 C，子集是其中各点的单点集之并得到 E（∅ 是空并，也是闭集）。' +
      'D：闭球要 r > 0（讲解的定义）。模型里枚举非空闭集，找到 {0} 这类单点：ℝ 的闭球 [c − r, c + r] 有正的长度，含于 {0} 的闭球一个也没有，并不出 {0}。',
  },
  compute() {
    // ---- p1 ----
    const samples = p1Samples();
    const res1 = p1Sets.map((member) => opennessOnSamples(member, samples));
    const p1 = res1.flatMap((r, i) => (r.open ? [i + 1] : []));
    // 见证要和 notes 一致：B 在第一个有理检验点 −3、C 在 −1
    if (res1[1].open || res1[1].witness !== '-3/1') throw new Error(`p1：ℚ 的见证应是 −3，算得 ${res1[1].witness}`);
    if (!opennessOnSamples(p1Sets[1], [q2(ZERO)]).witness) throw new Error('p1：0 也应是 ℚ 不开的见证');
    if (res1[2].open) throw new Error('p1：{x² ≥ 1} 不应当是开集');
    if (!['-1/1', '1/1'].includes(res1[2].witness ?? '')) throw new Error(`p1：C 的见证应是 ±1，算得 ${res1[2].witness}`);

    // ---- p2 ----
    const rect = [
      { l: [1, 0] as Vec, c: 5 },
      { l: [-1, 0] as Vec, c: 5 },
      { l: [0, 1] as Vec, c: 4 },
      { l: [0, -1] as Vec, c: 4 },
    ];
    const p2pt: Vec = [3, 1];
    const radii2 = (['d2', 'd1', 'dinf'] as const).map((m) => {
      const r = maxRadius(p2pt, rect, m);
      checkRadius(p2pt, rect, m, r);
      return r;
    });
    if (Math.max(...radii2) - Math.min(...radii2) > 1e-9) throw new Error(`p2：三种度量的半径不一致 ${radii2.join(', ')}`);
    const p2 = radii2[0];

    // ---- p3 ----
    const half = [{ l: [1, 2] as Vec, c: 10 }];
    const p3pt: Vec = [1, 2];
    const p3 = (['d1', 'd2', 'dinf'] as const).map((m) => {
      const r = maxRadius(p3pt, half, m);
      checkRadius(p3pt, half, m, r);
      return r;
    });
    const dual = [2, Math.sqrt(5), 3].map((nrm) => 5 / nrm);
    p3.forEach((r, i) => {
      if (Math.abs(r - dual[i]) > 1e-6) throw new Error(`p3：第 ${i + 1} 个半径 ${r} 和对偶范数公式 ${dual[i]} 对不上`);
    });

    // ---- p4 ----
    const all: SiteSet[] = [];
    for (let S = 0; S <= FULL; S++) all.push(S);
    // A：找并是开集、两个都不是开集的一对
    let witnessA: [SiteSet, SiteSet] | null = null;
    for (const A1 of all) {
      for (const A2 of all) {
        if (siteOpen(A1 | A2) && !siteOpen(A1) && !siteOpen(A2)) {
          witnessA = [A1, A2];
          break;
        }
      }
      if (witnessA) break;
    }
    const truthA = witnessA === null;
    // 和 notes 里写的例子核对：(−1, 0] 是块 2、3，[0, 1) 是块 3、4，并 (−1, 1) 是块 2、3、4
    const leftHalf = (1 << 2) | (1 << 3);
    const rightHalf = (1 << 3) | (1 << 4);
    if (!(siteOpen(leftHalf | rightHalf) && !siteOpen(leftHalf) && !siteOpen(rightHalf))) throw new Error('p4 A：(−1, 0]、[0, 1) 应是反例');

    // B：U 开、F 闭，U \ F 开
    let truthB = true;
    for (const U of all) {
      if (!siteOpen(U)) continue;
      for (const F of all) {
        if (!siteClosed(F)) continue;
        if (!siteOpen(U & ~F & FULL)) truthB = false;
      }
    }
    const spaces = finiteSpaces();
    for (const D of spaces) {
      const n = D.length;
      for (let mU = 0; mU < 1 << n; mU++) {
        for (let mF = 0; mF < 1 << n; mF++) {
          const U = D.map((_, i) => ((mU >> i) & 1) === 1);
          const F = D.map((_, i) => ((mF >> i) & 1) === 1);
          const Fc = F.map((b) => !b);
          if (!finiteOpen(D, U) || !finiteOpen(D, Fc)) continue;
          if (!finiteOpen(D, U.map((b, i) => b && !F[i]))) truthB = false;
        }
      }
    }

    // C：有限集是闭集。模型里只由格点组成的集合（含 ∅）；有限度量空间里每个子集
    let truthC = true;
    for (const S of all) {
      const onlyPoints = [...Array(SITES).keys()].every((i) => !has(S, i) || isPointSite(i));
      if (onlyPoints && !siteClosed(S)) truthC = false;
    }
    for (const D of spaces) {
      const n = D.length;
      for (let m = 0; m < 1 << n; m++) {
        const S = D.map((_, i) => ((m >> i) & 1) === 1);
        if (!finiteOpen(D, S.map((b) => !b))) truthC = false;
      }
    }
    // 一般度量空间的关键一步：y ≠ x 时 B(y, d(x, y)) 不含 x。在平面上随机点、三种度量下核对
    {
      let seed = 99;
      const rnd = (): number => {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return seed / 2147483648;
      };
      for (let i = 0; i < 20000; i++) {
        const x: Vec = [rnd() * 10 - 5, rnd() * 10 - 5];
        const y: Vec = [rnd() * 10 - 5, rnd() * 10 - 5];
        for (const m of ['d1', 'd2', 'dinf'] as const) {
          const r = dist(m, x, y);
          if (r > 0 && dist(m, y, x) < r) truthC = false;
        }
      }
    }

    // D：非空闭集都是闭球的并？
    let witnessD: SiteSet | null = null;
    for (const F of all) {
      if (F === 0 || !siteClosed(F)) continue;
      if (!siteUnionOfClosedBalls(F)) {
        witnessD = F;
        break;
      }
    }
    const truthD = witnessD === null;
    if (siteUnionOfClosedBalls(1 << 3)) throw new Error('p4 D：{0} 应是反例');

    // E：每个子集都是闭集的并。单点是闭集（模型里的格点单点；有限空间里每个单点），子集是它的点的单点集之并
    let truthE = true;
    for (let i = 1; i < SITES; i += 2) if (!siteClosed(1 << i)) truthE = false;
    for (const D of spaces) {
      const n = D.length;
      for (let x = 0; x < n; x++) {
        const single = D.map((_, i) => i === x);
        if (!finiteOpen(D, single.map((b) => !b))) truthE = false;
      }
    }
    if (!truthC) truthE = false; // 两条靠同一个事实：单点是闭集

    const p4 = [truthA, truthB, truthC, truthD, truthE].flatMap((t, i) => (t ? [i + 1] : []));

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
