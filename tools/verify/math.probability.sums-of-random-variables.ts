// 独立验算 math.probability.sums-of-random-variables 的 p1–p4（简单题、中等题），另核讲解、例题、图、难题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.sums-of-random-variables.ts
//
// 不套讲解的卷积公式和它的推论：
//   离散的，在两个随机变量的乘积样本空间上逐格枚举（精确的用有理数 BigInt），按 X+Y 的值归类相加；
//   连续的，在平面上用中点法二重求和照「区域上的积分」直接算概率，不先求和的密度；另用固定种子的模拟核对。
//   p4 直接枚举前 k 次抽查的 2^k 种合格/不合格序列。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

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
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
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
const F = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const ZERO = F(0);

/** 分布列：取值 → 概率。 */
type Pmf = Map<number, Frac>;
/** 两个独立的离散随机变量：在乘积样本空间上逐格枚举，按 x + y 归类。 */
function sumByEnumeration(a: Pmf, b: Pmf): Pmf {
  const out: Pmf = new Map();
  for (const [x, px] of a)
    for (const [y, py] of b) {
      const s = x + y;
      out.set(s, (out.get(s) ?? ZERO).add(px.mul(py)));
    }
  return out;
}
function binomPmf(n: number, p: Frac): Pmf {
  // 逐个两点分布枚举 2^n 个结果（n 小），不用组合数公式
  let pmf: Pmf = new Map([[0, F(1)]]);
  const q = F(1).add(new Frac(-p.n, p.d));
  for (let i = 0; i < n; i++)
    pmf = sumByEnumeration(
      pmf,
      new Map([
        [0, q],
        [1, p],
      ]),
    );
  return pmf;
}

/** 固定种子的伪随机数（mulberry32）。 */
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

// ---- p1：甲线 0,1,2 件 0.2,0.5,0.3；乙线 0,1 件 0.7,0.3 ----
function p1Value(): [Frac, Frac] {
  const a: Pmf = new Map([
    [0, F(2, 10)],
    [1, F(5, 10)],
    [2, F(3, 10)],
  ]);
  const b: Pmf = new Map([
    [0, F(7, 10)],
    [1, F(3, 10)],
  ]);
  const s = sumByEnumeration(a, b);
  return [s.get(2) ?? ZERO, s.get(3) ?? ZERO];
}

// ---- p2：五个选项 ----
type Opt = { label: string; holds: boolean; why: string };
/** 一个有限分布列是不是某个 B(N, r)：N 只能是最大取值（取值从 0 起连续），r 由 P(N) 和 P(0) 定，逐项比。 */
function isBinomial(pmf: Map<number, number>): boolean {
  const keys = [...pmf.entries()].filter(([, p]) => p > 1e-15).map(([k]) => k);
  const N = Math.max(...keys);
  if (Math.min(...keys) < 0) return false;
  if (N === 0) return true;
  const p0 = pmf.get(0) ?? 0;
  const r = 1 - Math.pow(p0, 1 / N);
  let c = 1;
  for (let k = 0; k <= N; k++) {
    if (k > 0) c = (c * (N - k + 1)) / k;
    const want = c * r ** k * (1 - r) ** (N - k);
    if (Math.abs(want - (pmf.get(k) ?? 0)) > 1e-9) return false;
  }
  return true;
}
function p2Check(): Opt[] {
  const out: Opt[] = [];
  // A：在 n, m ∈ {1,2,3}、p ≠ q 取 0.05 的网格（开区间里）上逐个枚举和的分布列，看是不是二项分布
  {
    let tried = 0;
    let binom = 0;
    let example = '';
    for (const n of [1, 2, 3])
      for (const m of [1, 2, 3])
        for (let i = 1; i < 20; i++)
          for (let j = 1; j < 20; j++) {
            if (i === j) continue;
            tried++;
            const s = sumByEnumeration(binomPmf(n, F(i, 20)), binomPmf(m, F(j, 20)));
            const num = new Map([...s].map(([k, v]) => [k, v.toNumber()]));
            if (isBinomial(num)) binom++;
            else if (!example) example = `n = ${n}, m = ${m}, p = ${i / 20}, q = ${j / 20}`;
          }
    // 端点 p = 0 时 B(n, 0) 恒为 0，和就是 B(m, q)：题面写「在 0 和 1 之间」，含不含端点不影响 A 错
    const edge = isBinomial(new Map([...sumByEnumeration(binomPmf(2, F(0)), binomPmf(3, F(1, 4)))].map(([k, v]) => [k, v.toNumber()])));
    out.push({
      label: 'A p ≠ q 时 B(n,p) + B(m,q) 总服从二项分布',
      holds: binom === tried,
      why: `${tried} 组里是二项分布的 ${binom} 组；反例 ${example}；另：端点 p = 0 时是二项分布 ${edge}`,
    });
  }
  // B：X、Y 独立同服从参数 λ 的指数分布。在平面上中点法二重求和直接算 P(X+Y ≤ a)、P(a < X+Y ≤ 2a)
  {
    const lam = 1;
    const prob = (lo: number, hi: number): number => {
      const N = 1600;
      const L = hi;
      const h = L / N;
      let s = 0;
      for (let i = 0; i < N; i++) {
        const x = (i + 0.5) * h;
        for (let j = 0; j < N; j++) {
          const y = (j + 0.5) * h;
          const z = x + y;
          if (z > lo && z <= hi) s += lam * Math.exp(-lam * x) * lam * Math.exp(-lam * y) * h * h;
        }
      }
      return s;
    };
    const rows: string[] = [];
    let holds = true;
    for (const a of [0.2, 0.5, 1, 1.5, 2, 3]) {
      const p1 = prob(0, a);
      const p2 = prob(a, 2 * a);
      rows.push(`a = ${a}：${p1.toFixed(4)} 对 ${p2.toFixed(4)}`);
      if (!(p1 > p2)) holds = false;
    }
    out.push({ label: 'B 对每个 a > 0，P(和 ∈ [0,a]) > P(和 ∈ [a,2a])', holds, why: `λ = 1，二重中点和：${rows.join('；')}` });
  }
  // C：n, m ∈ {1..4}，p ∈ {1/5, 1/3, 1/2, 3/4}，逐格枚举和，和 n+m 次两点分布的枚举比
  {
    let ok = true;
    for (const n of [1, 2, 3, 4])
      for (const m of [1, 2, 3, 4])
        for (const p of [F(1, 5), F(1, 3), F(1, 2), F(3, 4)]) {
          const s = sumByEnumeration(binomPmf(n, p), binomPmf(m, p));
          const t = binomPmf(n + m, p);
          for (let k = 0; k <= n + m; k++) if (!(s.get(k) ?? ZERO).eq(t.get(k) ?? ZERO)) ok = false;
        }
    out.push({ label: 'C B(n,p) + B(m,p) 服从 B(n+m,p)', holds: ok, why: '64 组精确枚举都相等' });
  }
  // D：独立时联合分布列是边缘之积，和的分布列由逐格相加定出。拿 2000 组随机分布列核：
  // 两种「看起来不同」的算法（先枚举乘积空间、按 x+y 归类；按 y 先归类再按 x）结果一样，说明由两个分布列唯一定出。
  {
    const r = rng(20261221);
    let ok = true;
    for (let it = 0; it < 2000; it++) {
      const mk = (): Pmf => {
        const k = 1 + Math.floor(r() * 4);
        const w = Array.from({ length: k }, () => 1 + Math.floor(r() * 9));
        const tot = w.reduce((s, v) => s + v, 0);
        const m: Pmf = new Map();
        w.forEach((wi) => {
          const x = Math.floor(r() * 7) - 3;
          m.set(x, (m.get(x) ?? ZERO).add(F(wi, tot)));
        });
        return m;
      };
      const a = mk();
      const b = mk();
      const s1 = sumByEnumeration(a, b);
      const s2 = sumByEnumeration(b, a);
      for (const [k, v] of s1) if (!v.eq(s2.get(k) ?? ZERO)) ok = false;
    }
    out.push({
      label: 'D 知道两个独立离散随机变量各自的分布列，还定不出和的分布列',
      holds: !ok,
      why: '独立时联合分布列逐格等于边缘之积，和的分布列逐格相加就定了（2000 组随机分布列上两种归类次序结果一致）；D 错',
    });
  }
  // E：X、Y 独立、取非负整数：{X+Y=0} = {X=0, Y=0}。随机分布列上逐格核
  {
    const r = rng(7);
    let ok = true;
    for (let it = 0; it < 2000; it++) {
      const mk = (): Pmf => {
        const m: Pmf = new Map();
        const k = 1 + Math.floor(r() * 4);
        const w = Array.from({ length: k }, () => 1 + Math.floor(r() * 9));
        const tot = w.reduce((s, v) => s + v, 0);
        w.forEach((wi) => {
          const x = Math.floor(r() * 4);
          m.set(x, (m.get(x) ?? ZERO).add(F(wi, tot)));
        });
        return m;
      };
      const a = mk();
      const b = mk();
      const lhs = sumByEnumeration(a, b).get(0) ?? ZERO;
      const rhs = (a.get(0) ?? ZERO).mul(b.get(0) ?? ZERO);
      if (!lhs.eq(rhs)) ok = false;
    }
    out.push({ label: 'E P(X+Y=0) = P(X=0)P(Y=0)', holds: ok, why: '2000 组非负整数值的随机分布列上都成立' });
  }
  return out;
}

// ---- p3：碱性 平均 10 小时，碳性 平均 5 小时，独立，指数分布；P(X + Y < 10) ----
// 在平面上中点法二重求和（不先求和的密度），另用模拟核
function p3Value(): { v: number; mc: number } {
  const l1 = 1 / 10;
  const l2 = 1 / 5;
  const N = 4000;
  const h = 10 / N;
  let s = 0;
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) * h;
    // 对 y 在 [0, 10 − x] 上积 l2 e^{−l2 y}：再用中点法，不用原函数
    const M = 400;
    const top = 10 - x;
    const k = top / M;
    let inner = 0;
    for (let j = 0; j < M; j++) inner += l2 * Math.exp(-l2 * (j + 0.5) * k) * k;
    s += l1 * Math.exp(-l1 * x) * inner * h;
  }
  const r = rng(31);
  let c = 0;
  const T = 2_000_000;
  for (let t = 0; t < T; t++) {
    const x = -Math.log(1 - r()) / l1;
    const y = -Math.log(1 - r()) / l2;
    if (x + y < 10) c++;
  }
  return { v: s, mc: c / T };
}

// ---- p4：每个电话不合格的概率 0.3，独立；抽到第二个不合格就停。枚举 2^k 种序列求「恰在第 k 个停」 ----
function p4Dist(K = 18): number[] {
  const out: number[] = [0, 0];
  for (let k = 2; k <= K; k++) {
    let s = 0;
    for (let mask = 0; mask < 1 << k; mask++) {
      // 第 i 位为 1 表示第 i+1 个不合格
      let bad = 0;
      let p = 1;
      let stopAt = -1;
      for (let i = 0; i < k; i++) {
        const b = (mask >> i) & 1;
        p *= b ? 0.3 : 0.7;
        if (b) {
          bad++;
          if (bad === 2 && stopAt < 0) stopAt = i + 1;
        }
      }
      if (stopAt === k) s += p;
    }
    out.push(s);
  }
  return out;
}
function p4Value(): { k: number; p: number; dist: number[] } {
  const d = p4Dist();
  let k = 2;
  for (let i = 2; i < d.length; i++) if (d[i] > d[k]) k = i;
  return { k, p: d[k], dist: d };
}

// ---- 讲解、例题、图、难题里的数 ----
function lessonNumbers(): string[] {
  const out: string[] = [];
  // 例 1：东区泊松 2、西区泊松 3，独立；逐格枚举 a + b ≥ 7 的补
  {
    const pois = (l: number, k: number): number => {
      let v = Math.exp(-l);
      for (let i = 1; i <= k; i++) v *= l / i;
      return v;
    };
    let le6 = 0;
    let cells = 0;
    for (let a = 0; a <= 6; a++)
      for (let b = 0; a + b <= 6; b++) {
        le6 += pois(2, a) * pois(3, b);
        cells++;
      }
    let p0 = pois(2, 0) * pois(3, 0);
    out.push(`例 1：P(合计 ≤ 6) = ${le6.toFixed(6)}，P(≥ 7) = ${(1 - le6).toFixed(6)}，分法 ${cells} 种；（决定稿原例 P(0) = ${p0.toFixed(5)}）`);
  }
  // 例 2：平均 10 小时，两节独立；对 x 中点法、对 y 在 [max(0, 20 − x), 400] 上再中点法，直接求 P(X+Y ≥ 20)；
  // E(X+Y) 同样在平面上逐格求（截到 400 小时，余项约 e^-40）
  {
    const l = 0.1;
    const N = 4000;
    const L = 400;
    const h = L / N;
    let pr = 0;
    let mean = 0;
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) * h;
      const fx = l * Math.exp(-l * x);
      const lo = Math.max(0, 20 - x);
      const M = 2000;
      const k = (L - lo) / M;
      let inner = 0;
      for (let j = 0; j < M; j++) inner += l * Math.exp(-l * (lo + (j + 0.5) * k)) * k;
      pr += fx * inner * h;
      const k2 = L / M;
      let im = 0;
      for (let j = 0; j < M; j++) {
        const y = (j + 0.5) * k2;
        im += (x + y) * l * Math.exp(-l * y) * k2;
      }
      mean += fx * im * h;
    }
    out.push(`例 2：P(两节合计 ≥ 20) = ${pr.toFixed(5)}（3e^-2 = ${(3 * Math.exp(-2)).toFixed(5)}），E(X+Y) = ${mean.toFixed(3)}；平均 20 的一节 P(≥ 20) = e^-1 = ${Math.exp(-1).toFixed(5)}`);
  }
  // 讲解：两个 [−5,5] 上均匀之和，数值卷积（中点法）在几点的值，和三角形比；图里 h(3)
  {
    const f = (x: number): number => (x >= -5 && x <= 5 ? 0.1 : 0);
    const conv = (z: number): number => {
      const N = 20000;
      const h = 30 / N;
      let s = 0;
      for (let i = 0; i < N; i++) {
        const x = -15 + (i + 0.5) * h;
        s += f(x) * f(z - x) * h;
      }
      return s;
    };
    const pts = [-10, -7, -3, 0, 3, 6, 9.5, 11].map((z) => `h(${z}) = ${conv(z).toFixed(4)}`);
    out.push(`讲解三角形：${pts.join('，')}；直线 x+y=3 与 [−5,5]² 的交：x 从 ${Math.max(-5, 3 - 5)} 到 ${Math.min(5, 3 + 5)}`);
  }
  // 边界情况：X 取 0、1 各 1/2，Y = 1 − X：照卷积公式算 P(X+Y=1)
  out.push(`讲解边界情况：卷积公式给的 P(X+Y=1) = ${(0.5 * 0.5 + 0.5 * 0.5).toFixed(2)}，实际为 1`);
  // 误区 1：f(z)g(z) 的总积分
  out.push(`误区 1：∫ f(z)g(z) dz = 10 × 1/100 = ${(10 / 100).toFixed(2)}`);
  return out;
}

/** 难题、思考题里的数：p5 的伽马密度（数值卷积递推），p6 三个均匀之和，p7 十二个均匀之和。 */
function hardNumbers(): string[] {
  const out: string[] = [];
  // p5：λ = 1.3，n 个指数分布的和：在节点 t_i = i·h 上用梯形法数值卷积 n − 1 次，和 λ^n t^{n−1} e^{−λt}/(n−1)! 比；总积分
  {
    const lam = 1.3;
    const N = 6000;
    const L = 30;
    const h = L / N;
    const base = Array.from({ length: N + 1 }, (_, i) => lam * Math.exp(-lam * i * h));
    let cur = base.slice();
    const rows: string[] = [];
    for (let n = 2; n <= 4; n++) {
      const next = new Array(N + 1).fill(0);
      for (let i = 1; i <= N; i++) {
        let s = 0;
        for (let j = 0; j <= i; j++) s += (j === 0 || j === i ? 0.5 : 1) * cur[j] * base[i - j];
        next[i] = s * h;
      }
      cur = next;
      let fact = 1;
      for (let k = 2; k < n; k++) fact *= k;
      const t = 2.0;
      const i = Math.round(t / h);
      const want = (lam ** n * t ** (n - 1) * Math.exp(-lam * t)) / fact;
      const tot = cur.reduce((s0, v, k) => s0 + (k === 0 || k === N ? 0.5 : 1) * v * h, 0);
      rows.push(`n = ${n}：数值 ${cur[i].toFixed(5)}、式子 ${want.toFixed(5)}，总积分 ${tot.toFixed(5)}`);
    }
    out.push(`p5（λ = 1.3，t = 2）：${rows.join('；')}`);
  }
  // p6：三件商品逐件四舍五入，误差独立同服从 [−5,5] 上的均匀分布：模拟 P(|和| ≤ 5) 等；密度分段式在几点
  {
    const r = rng(99);
    const T = 2_000_000;
    let in5 = 0;
    let near0 = 0;
    let near10 = 0;
    for (let t = 0; t < T; t++) {
      const s = (r() - 0.5) * 10 + (r() - 0.5) * 10 + (r() - 0.5) * 10;
      if (Math.abs(s) <= 5) in5++;
      if (Math.abs(s) <= 0.5) near0++;
      if (Math.abs(s - 10) <= 0.5) near10++;
    }
    out.push(`p6 模拟：P(|三件误差之和| ≤ 5) ≈ ${(in5 / T).toFixed(4)}（2/3 = 0.6667）；密度在 0 处 ≈ ${(near0 / T).toFixed(4)}（3/40 = 0.075）、10 处 ≈ ${(near10 / T).toFixed(4)}（1/80 = 0.0125）`);
  }
  // p7：十二个 [0,1) 均匀之和减 6：模拟期望、方差、|值| > 3 的频率，和标准正态比
  {
    const r = rng(12);
    const T = 2_000_000;
    let s1 = 0;
    let s2 = 0;
    let s4 = 0;
    let gt3 = 0;
    for (let t = 0; t < T; t++) {
      let s = -6;
      for (let k = 0; k < 12; k++) s += r();
      s1 += s;
      s2 += s * s;
      s4 += s ** 4;
      if (Math.abs(s) > 3) gt3++;
    }
    const m = s1 / T;
    out.push(`p7 模拟：期望 ${m.toFixed(4)}，方差 ${(s2 / T - m * m).toFixed(4)}，四阶矩 ${(s4 / T).toFixed(4)}（正态 3），P(|值| > 3) ≈ ${(gt3 / T).toExponential(3)}（正态 0.0027）`);
  }
  return out;
}

/** 图：读 square.svg 里的坐标，按注释里的比例尺换回数学坐标。 */
function figureCheck(): string[] {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/probability/sums-of-random-variables/square.svg'), 'utf8');
  const out: string[] = [];
  const line = /<line x1="120" y1="50" x2="260" y2="190"/.test(svg);
  const toL = (px: number, py: number): string => `(${(px - 160) / 20}, ${(150 - py) / 20})`;
  out.push(`左图直线端点 ${toL(120, 50)}、${toL(260, 190)}（应为 (−2,5)、(5,−2)）：在文件里 ${line}`);
  const tri = /M380 250 L500 100 L620 250/.test(svg);
  const toR = (px: number, py: number): string => `(${(px - 500) / 12}, ${((250 - py) / 150) * 0.1})`;
  out.push(`右图三角形 ${toR(380, 250)} ${toR(500, 100)} ${toR(620, 250)}，竖线顶 ${toR(536, 145)}：在文件里 ${tri}`);
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.sums-of-random-variables',
  notes: {
    p1: '在两条线的乘积样本空间上逐格枚举（有理数），按合计件数归类：恰 2 件 = 0.3·0.7 + 0.5·0.3 = 9/25，恰 3 件 = 0.3·0.3 = 9/100。',
    p2:
      'A：n, m ∈ {1,2,3}、p ≠ q 在 0.05 的网格上枚举和的分布列，没有一组是二项分布（n = m = 1 时 P(0)P(2) = pq(1−p)(1−q) 要等于 ((P(1)/2))² 只在 p = q 时成立）；端点 p = 0 时是二项分布，也不影响「总」字错。' +
      'B：λ = 1 时二重中点和，a = 0.2、0.5 时 [a,2a] 的概率更大，B 错。C：64 组精确枚举相等。D：独立时逐格乘积定出联合分布列，D 错。E：{X+Y=0} = {X=0}∩{Y=0}，2000 组随机分布列核过。选 C、E。',
    p3: '平面上中点法二重求和（4000 × 400，不用原函数）直接求 P(X+Y < 10)，X 速率 0.1、Y 速率 0.2；另 200 万次模拟。精确值 1 − 2/e + 1/e² ≈ 0.399576。',
    p4: '枚举前 k 次（k ≤ 18）的 2^k 种合格/不合格序列，求恰在第 k 个停下的概率：k = 2..6 依次 0.09、0.126、0.1323、0.12348、0.108045，最大在第 4 个，没有并列。',
  },
  compute() {
    const [a, b] = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'tuple', value: [a.toNumber(), b.toNumber()] },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'number', value: r3.v },
      p4: { type: 'tuple', value: [r4.k, r4.p] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [a, b] = p1Value();
  console.log(`p1 恰 2 件 ${a}，恰 3 件 ${b}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不成立'}；${o.why}`);
  const r3 = p3Value();
  console.log(`p3 二重求和 ${r3.v.toFixed(6)}，模拟 ${r3.mc.toFixed(4)}，(1 − 1/e)² = ${((1 - Math.exp(-1)) ** 2).toFixed(6)}`);
  const r4 = p4Value();
  console.log(`p4 最可能第 ${r4.k} 个，概率 ${r4.p.toFixed(6)}；分布 ${r4.dist.slice(2, 9).map((v, i) => `${i + 2}:${v.toFixed(5)}`).join(' ')}`);
  for (const l of lessonNumbers()) console.log(l);
  for (const l of hardNumbers()) console.log(l);
  for (const l of figureCheck()) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
