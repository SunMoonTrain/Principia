// 独立验算 math.probability.moment-generating-functions 的 p1–p4（简单题、中等题），另核讲解、例题、图、难题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.moment-generating-functions.ts
//
// 不套讲解的定理 2、定理 3 和推论：
//   p1 把 (0.3 + 0.7e^t)^5 按 e^{kt} 展开读出分布列（有理数 BigInt 精确），再照方差的定义从分布列算；另用差商求 M 的导数核对。
//   p3 不用「正态之和是正态」，在平面上对两个正态密度做中点法二重求和，直接求 P(X + Y ≤ 26.5)；另用固定种子的模拟核对。
//   p4 在平面上对 e^{-x-y} 做二重求和，直接求 E(D²)、E(D⁴)；另用 E(X^k) = k! 展开 (X − Y)^4 精确核对。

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
function gaussian(r: () => number): () => number {
  return () => {
    const u = 1 - r();
    const v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
}

/** 一元积分：复合辛普森。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 20000): number {
  if (n % 2) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}
const phi = (z: number): number => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
const normalPdf = (mu: number, sd: number) => (x: number): number => phi((x - mu) / sd) / sd;
/** 标准正态分布函数：直接对密度做辛普森积分。 */
const Phi = (z: number): number => 0.5 + Math.sign(z) * simpson(phi, 0, Math.abs(z), 20000);

// ---- p1：M_X(t) = (0.3 + 0.7e^t)^5 ----
/** 把 (q + p e^t)^n 当成 e^t 的多项式乘开：第 k 项系数就是 P(X = k)。 */
function p1Pmf(): Frac[] {
  let poly: Frac[] = [F(1)];
  const factor = [F(3, 10), F(7, 10)];
  for (let i = 0; i < 5; i++) {
    const next: Frac[] = Array.from({ length: poly.length + 1 }, () => F(0));
    poly.forEach((c, j) => factor.forEach((f, k) => (next[j + k] = next[j + k].add(c.mul(f)))));
    poly = next;
  }
  return poly;
}
function p1Value(): { varExact: Frac; varNum: number } {
  const pmf = p1Pmf();
  let m1 = F(0);
  let m2 = F(0);
  pmf.forEach((p, k) => {
    m1 = m1.add(p.mul(F(k)));
    m2 = m2.add(p.mul(F(k * k)));
  });
  const varExact = m2.sub(m1.mul(m1));
  // 差商核对：M'(0)、M''(0)
  const M = (t: number): number => (0.3 + 0.7 * Math.exp(t)) ** 5;
  const h = 1e-4;
  const d1 = (M(h) - M(-h)) / (2 * h);
  const d2 = (M(h) - 2 * M(0) + M(-h)) / (h * h);
  return { varExact, varNum: d2 - d1 * d1 };
}

// ---- p2：五个选项 ----
type Opt = { label: string; holds: boolean; why: string };
/** 有密度的 X：在 [a, b] 上数值求 E(e^{tX})（尾巴截掉，只用来比大小）。 */
function mgfDensity(f: (x: number) => number, a: number, b: number, t: number): number {
  return simpson((x) => Math.exp(t * x) * f(x), a, b, 40000);
}
function p2Check(): Opt[] {
  const r = rng(29017);
  // A：随机的有限分布列，t 取到 ±50 都是有限和
  let aOk = true;
  for (let i = 0; i < 500; i++) {
    const n = 1 + Math.floor(r() * 6);
    const xs = Array.from({ length: n }, () => (r() - 0.5) * 20);
    const ws = Array.from({ length: n }, () => r());
    const s = ws.reduce((u, v) => u + v, 0);
    for (let t = -50; t <= 50; t += 5) {
      const m = xs.reduce((acc, x, j) => acc + Math.exp(t * x) * (ws[j] / s), 0);
      if (!Number.isFinite(m)) aOk = false; // e^{500} 也还在双精度范围里
    }
  }
  // B：X 取 0、1 各一半，t = 1：M(1)M(−1) = (1+e)(1+1/e)/4 ≠ 1；标准正态 e^{t²}；常数时才是 1
  const mb = ((1 + Math.E) / 2) * ((1 + 1 / Math.E) / 2);
  const mz = Math.exp(0.5) * Math.exp(0.5);
  // C：X ≥ 0 的几个例子，t ≤ 0 时 M(t) ≤ 1（含没有矩母函数的密度 1/x²，x ≥ 1）
  // 密度 1/x²（x ≥ 1）：换元 u = 1/x，E(e^{tX}) = ∫_0^1 e^{t/u} du（t ≤ 0 时被积函数有界）
  const pareto = (t: number): number => simpson((u) => (u === 0 ? (t === 0 ? 1 : 0) : Math.exp(t / u)), 0, 1, 40000);
  const cases: [string, (t: number) => number][] = [
    ['参数 1 的指数分布', (t) => mgfDensity((x) => Math.exp(-x), 0, 60, t)],
    ['[0,1] 上均匀', (t) => mgfDensity(() => 1, 0, 1, t)],
    ['密度 1/x²（x ≥ 1）', pareto],
  ];
  let cOk = true;
  const cLog: string[] = [];
  for (const [name, mt] of cases)
    for (const t of [0, -0.1, -1, -5]) {
      const m = mt(t);
      if (m > 1 + 1e-6) cOk = false;
      if (t === -1) cLog.push(`${name} M(−1) ≈ ${m.toFixed(4)}`);
    }
  // 泊松(3)：t ≤ 0 时 e^{3(e^t−1)} ≤ 1，直接按分布列求和
  for (const t of [-0.5, -3]) {
    let s = 0;
    let p = Math.exp(-3);
    for (let k = 0; k < 200; k++) {
      s += Math.exp(t * k) * p;
      p *= 3 / (k + 1);
    }
    if (s > 1 + 1e-12) cOk = false;
  }
  // D：X ≡ −1 时 M(t) = e^{−t} 递减；标准正态的 e^{t²/2} 在 t < 0 上递减
  const dCounter = Math.exp(-1 * 1) < Math.exp(-1 * 0);
  const zDec = mgfDensity(phi, -40, 40, -1) > mgfDensity(phi, -40, 40, -0.5);
  // E：有矩母函数（|t| < s 有定义）时 x² ≤ (2/s²)(e^{sx} + e^{−sx})，逐点核这个不等式
  let eOk = true;
  for (const s of [0.01, 0.5, 2])
    for (let x = -60; x <= 60; x += 0.01) if (x * x > (2 / (s * s)) * (Math.exp(s * x) + Math.exp(-s * x)) + 1e-9) eOk = false;
  return [
    { label: 'A', holds: aOk, why: '有限个值时 M(t) 是有限和；500 组随机分布列、t 到 ±50 都有限' },
    { label: 'B', holds: false, why: `X 取 0、1 各一半：M(1)M(−1) ≈ ${mb.toFixed(4)}；标准正态 M(1)M(−1) = e ≈ ${mz.toFixed(4)}；只有常数时等于 1` },
    { label: 'C', holds: cOk, why: `X ≥ 0 时 e^{tX} ≤ 1；${cLog.join('，')}；泊松(3) t = −0.5、−3 也 ≤ 1` },
    { label: 'D', holds: false, why: `X ≡ −1：M(t) = e^{−t} 递减（${dCounter}）；标准正态 M(−1) > M(−0.5)（${zDec}）` },
    { label: 'E', holds: eOk, why: 'x² ≤ (2/s²)(e^{sx} + e^{−sx}) 在 s = 0.01、0.5、2 上逐点成立，所以 E(X²) 有限' },
  ];
}

// ---- p3：两道工序 N(10, 4)、N(12, 5)，求 P(X + Y ≤ 26.5) ----
function p3Value(): { v: number; mc: number; naive: number; given: number } {
  // 不用正态之和是正态：对 x 做辛普森，内层 P(Y ≤ 26.5 − x) 用 Y 的密度直接积分
  const fx = normalPdf(10, 2);
  const sdY = Math.sqrt(5);
  const FY = (y: number): number => Phi((y - 12) / sdY);
  const v = simpson((x) => fx(x) * FY(26.5 - x), 10 - 16, 10 + 16, 4000);
  const r = gaussian(rng(4242));
  const T = 2_000_000;
  let c = 0;
  for (let i = 0; i < T; i++) if (10 + 2 * r() + 12 + sdY * r() <= 26.5) c++;
  const naive = Phi(4.5 / (2 + sdY));
  return { v, mc: c / T, naive, given: Phi(1.5) };
}
/**
 * p3 题面给的一小张 Φ 表（0.5、0.7、1.5 三处，各四位小数）：逐个核对；
 * 再照判题规则 |x − a| ≤ max(abs, rel·|a|)（题目写的 abs = 1e-4，默认 rel = 1e-3）试几种填法：
 * 正确答案照四位小数取整要判对；把方差 9 当标准差（z = 0.5）、把 N(10, 4) 的 4 当标准差（方差 16 + 25，z ≈ 0.70）、工艺员的 0.856 要判错。
 */
function p3Grading(v: number): string[] {
  const out: string[] = [];
  const table: [number, number][] = [
    [0.5, 0.6915],
    [0.7, 0.758],
    [1.5, 0.9332],
  ];
  for (const [z, given] of table) {
    const real = Phi(z);
    out.push(`p3 题面 Φ(${z}) ≈ ${given.toFixed(4)}：独立算 ${real.toFixed(6)}，四位小数 ${real.toFixed(4)}，${real.toFixed(4) === given.toFixed(4) ? '一致' : '不一致'}`);
  }
  const zWrong = 4.5 / Math.sqrt(16 + 25);
  const accept = (x: number): boolean => Math.abs(x - v) <= Math.max(1e-4, 1e-3 * Math.abs(v));
  const tries: [string, number][] = [
    ['照四位小数取整的正确答案', Number(v.toFixed(4))],
    ['差一个末位 0.9331', 0.9331],
    ['差一个末位 0.9333', 0.9333],
    ['方差 9 当标准差，Φ(0.5)', 0.6915],
    [`把 4、5 当标准差，z ≈ ${zWrong.toFixed(3)}，Φ(0.7)`, 0.758],
    ['工艺员的 0.856', 0.856],
  ];
  for (const [name, x] of tries) out.push(`p3 填 ${x}（${name}）：${accept(x) ? '判对' : '判错'}`);
  return out;
}

// ---- p4：X、Y 独立，参数 1 的指数分布，D = X − Y ----
function p4Value(): { var: number; m4: number; var2d: number; m42d: number } {
  // 精确：E(X^k) = k!（第 k 阶矩直接对 x^k e^{−x} 积分核过），展开 (X − Y)^n，交叉项用独立时的乘积
  const fact = [1, 1, 2, 6, 24];
  const mom = (k: number): number => simpson((x) => x ** k * Math.exp(-x), 0, 80, 40000);
  for (let k = 0; k <= 4; k++) if (Math.abs(mom(k) - fact[k]) > 1e-8) throw new Error(`E(X^${k}) 不是 ${k}!`);
  const binom = (n: number, k: number): number => fact[n] / (fact[k] * fact[n - k]);
  const ED = (n: number): number => {
    let s = 0;
    for (let j = 0; j <= n; j++) s += binom(n, j) * (-1) ** j * fact[n - j] * fact[j];
    return s;
  };
  // 二重中点和：在 [0, L]² 上直接对 (x − y)^n e^{−x−y} 求和，不展开
  const L = 40;
  const N = 2000;
  const h = L / N;
  let s1 = 0;
  let s2 = 0;
  let s4 = 0;
  for (let i = 0; i < N; i++) {
    const x = (i + 0.5) * h;
    const ex = Math.exp(-x);
    for (let j = 0; j < N; j++) {
      const y = (j + 0.5) * h;
      const w = ex * Math.exp(-y) * h * h;
      const d = x - y;
      s1 += d * w;
      s2 += d * d * w;
      s4 += d ** 4 * w;
    }
  }
  return { var: ED(2) - ED(1) ** 2, m4: ED(4), var2d: s2 - s1 * s1, m42d: s4 };
}

// ---- 讲解、例题、误区、图里的数 ----
function lessonNumbers(): string[] {
  const out: string[] = [];
  // 定理 1：直接积分 e^{tx} 乘正态密度
  for (const [mu, sd, t] of [
    [0, 1, 1],
    [1.5, 0.7, -2],
    [-3, 2, 0.6],
  ]) {
    const num = simpson((x) => Math.exp(t * x) * normalPdf(mu, sd)(x), mu - 40 * sd - Math.abs(t) * sd * sd * 3, mu + 40 * sd + Math.abs(t) * sd * sd * 3, 60000);
    out.push(`定理 1：μ=${mu}, σ=${sd}, t=${t}：积分 ${num.toFixed(8)}，e^{μt+σ²t²/2} = ${Math.exp(mu * t + (sd * sd * t * t) / 2).toFixed(8)}`);
  }
  // 指数分布 λ = 2：t = 1 时 λ/(λ−t) = 2
  out.push(`指数 λ=2，t=1：积分 ${simpson((x) => Math.exp(x) * 2 * Math.exp(-2 * x), 0, 60, 40000).toFixed(6)}（λ/(λ−t) = 2）`);
  // 2/x³ 的一阶矩；二阶矩部分积分随上限对数增长
  const m1 = simpson((x) => x * 2 / x ** 3, 1, 1e4, 400000) + 2 / 1e4;
  out.push(`密度 2/x³：一阶矩 ≈ ${m1.toFixed(4)}；∫_1^R 2/x dx 在 R = 1e2、1e4 时 ${(2 * Math.log(1e2)).toFixed(3)}、${(2 * Math.log(1e4)).toFixed(3)}（发散）`);
  // 泊松：M'(0)、M''(0)
  const lam = 3;
  const Mp = (t: number): number => Math.exp(lam * (Math.exp(t) - 1));
  const h = 1e-4;
  out.push(`泊松 λ=3：差商 M'(0) ≈ ${((Mp(h) - Mp(-h)) / (2 * h)).toFixed(5)}，M''(0) ≈ ${((Mp(h) - 2 + Mp(-h)) / (h * h)).toFixed(4)}（λ + λ² = 12）`);
  // 为什么要独立的那个等式
  let maxErr = 0;
  for (let t = -3; t <= 3; t += 0.01) maxErr = Math.max(maxErr, Math.abs(((1 + Math.exp(t)) / 2) ** 2 - (Math.exp(t) + ((1 - Math.exp(t)) / 2) ** 2)));
  out.push(`((1+e^t)/2)² = e^t + ((1−e^t)/2)²：最大误差 ${maxErr.toExponential(2)}`);
  // 例 1：直接积分标准正态的四阶、六阶矩
  out.push(`例 1：∫z⁴φ = ${simpson((z) => z ** 4 * phi(z), -40, 40, 40000).toFixed(8)}，∫z⁶φ = ${simpson((z) => z ** 6 * phi(z), -40, 40, 40000).toFixed(8)}`);
  // 例 2：模拟一万份保单 2000 年
  const r = rng(7);
  const years = 2000;
  let sum = 0;
  let sq = 0;
  for (let y = 0; y < years; y++) {
    let n = 0;
    for (let i = 0; i < 10000; i++) {
      // 泊松(0.02) 的逆变换
      let u = r();
      let k = 0;
      let p = Math.exp(-0.02);
      while (u > p) {
        u -= p;
        k++;
        p *= 0.02 / k;
      }
      n += k;
    }
    sum += n;
    sq += n * n;
  }
  const mean = sum / years;
  out.push(`例 2：模拟 ${years} 年，总次数平均 ${mean.toFixed(2)}，标准差 ${Math.sqrt(sq / years - mean * mean).toFixed(2)}（√200 = ${Math.sqrt(200).toFixed(3)}）`);
  out.push(`例 2：一份 √0.02/0.02 = ${(Math.sqrt(0.02) / 0.02).toFixed(4)}，合起来 √200/200 = ${(Math.sqrt(200) / 200).toFixed(5)}；一份保单不出险的概率 e^{−0.02} = ${Math.exp(-0.02).toFixed(4)}`);
  // 误区 2
  out.push(`误区：cosh 1 = ${Math.cosh(1).toFixed(4)}，e^{1/2} = ${Math.exp(0.5).toFixed(4)}`);
  // 图：μ = 0.5、σ = 1 的默认画面，t ∈ [−2, 2] 上三条线的最大值（y 轴上限 4）
  const m = 0.5;
  const s = 1;
  let top = 0;
  for (let t = -2; t <= 2; t += 0.001) top = Math.max(top, Math.exp(m * t + (s * s * t * t) / 2));
  out.push(`图默认画面：蓝线在 t ∈ [−2,2] 上最大 ${top.toFixed(3)}，y 轴上限 4，${top > 4 ? '右端出画面' : '全在画面里'}`);
  return out;
}

// ---- 难题、思考题里的数 ----
function hardNumbers(): string[] {
  const out: string[] = [];
  // p5：泊松(200) 的尾巴，用对数逐项算，不用正态近似
  const lam = 200;
  const logp: number[] = [];
  let lp = -lam;
  for (let k = 0; k <= 2000; k++) {
    logp.push(lp);
    lp += Math.log(lam) - Math.log(k + 1);
  }
  const tail = (a: number): number => logp.slice(a).reduce((s, l) => s + Math.exp(l), 0);
  const bound = (a: number): number => Math.exp(-lam + a * (Math.log(lam) + 1 - Math.log(a)));
  // 直接在 t 上数值求 e^{-ta} M(t) 的最小值，和闭式比
  const numMin = (a: number): number => {
    let best = Infinity;
    for (let t = 0.0001; t < 2; t += 0.0001) best = Math.min(best, Math.exp(-t * a + lam * (Math.exp(t) - 1)));
    return best;
  };
  out.push(`p5：P(N ≥ 250) = ${tail(250).toExponential(4)}；界 ${bound(250).toExponential(4)}（数值求最小 ${numMin(250).toExponential(4)}），比值 ${(bound(250) / tail(250)).toFixed(2)}；马尔可夫 200/250 = ${(200 / 250).toFixed(2)}`);
  let aMin = 201;
  while (bound(aMin) > 0.001) aMin++;
  let aReal = 201;
  while (tail(aReal) > 0.001) aReal++;
  out.push(`p5：界 ≤ 0.001 的最小 a = ${aMin}（a−1 时 ${bound(aMin - 1).toExponential(4)}，a 时 ${bound(aMin).toExponential(4)}）；实际 P(N ≥ a) ≤ 0.001 的最小 a = ${aReal}（P(N≥${aReal}) = ${tail(aReal).toExponential(4)}，P(N≥${aReal - 1}) = ${tail(aReal - 1).toExponential(4)}）；多备 ${(((aMin - aReal) / aReal) * 100).toFixed(2)}%`);
  // p7：随机几组能级，热容 dE/dT（差商）和 Var/(kT²) 比；k 取 1
  const r = rng(77);
  let worst = 0;
  for (let c = 0; c < 20; c++) {
    const E = Array.from({ length: 2 + Math.floor(r() * 5) }, () => r() * 5);
    const T = 0.3 + r() * 3;
    const mean = (TT: number): number => {
      const w = E.map((e) => Math.exp(-e / TT));
      const Z = w.reduce((a, b) => a + b, 0);
      return E.reduce((s, e, i) => s + (e * w[i]) / Z, 0);
    };
    const w = E.map((e) => Math.exp(-e / T));
    const Z = w.reduce((a, b) => a + b, 0);
    const m = mean(T);
    const v = E.reduce((s, e, i) => s + ((e - m) ** 2 * w[i]) / Z, 0);
    const h = 1e-5;
    const C = (mean(T + h) - mean(T - h)) / (2 * h);
    worst = Math.max(worst, Math.abs(C - v / (T * T)));
  }
  out.push(`p7：20 组随机能级，dE/dT 与 Var/(k T²) 的最大差 ${worst.toExponential(2)}`);
  // p8：E(W'^k) 与 e^{k²/2} 直接数值积分比；附加项的积分
  for (const k of [1, 2, 3]) {
    const lo = k - 14;
    const hi = k + 14;
    const plain = simpson((z) => Math.exp(k * z) * phi(z), lo, hi, 200000);
    const pert = simpson((z) => Math.exp(k * z) * phi(z) * (1 + Math.sin(2 * Math.PI * z)), lo, hi, 200000);
    out.push(`p8：k = ${k}：E(W^k) ≈ ${plain.toPrecision(10)}，E(W'^k) ≈ ${pert.toPrecision(10)}，e^{k²/2} = ${Math.exp((k * k) / 2).toPrecision(10)}`);
  }
  out.push(`p8：z = 1/4 处 φ(z)sin(2πz) = ${(phi(0.25) * Math.sin(Math.PI / 2)).toFixed(4)}；1 + sin 最小值 0，密度不取负值`);
  // p8（3）：e^{k²/2} s^k / k! 对 s = 0.1 也终将趋于无穷
  const term = (k: number, s: number): number => (k * k) / 2 + k * Math.log(s) - logFact(k);
  out.push(`p8：ln(e^{k²/2}·0.1^k/k!) 在 k = 5、20、50 时 ${[5, 20, 50].map((k) => term(k, 0.1).toFixed(1)).join('、')}`);
  return out;
}
function logFact(k: number): number {
  let s = 0;
  for (let i = 2; i <= k; i++) s += Math.log(i);
  return s;
}

export const verification: Verification = {
  lesson: 'math.probability.moment-generating-functions',
  notes: {
    p1: '把 (0.3 + 0.7e^t)^5 当成 e^t 的多项式乘开，读出分布列（有理数），照方差的定义算 E(X²) − (E X)² = 21/20；另用差商求 M′(0)、M″(0) 核对。',
    p2:
      'A：500 组随机有限分布列、t 到 ±50 都是有限和。B：X 取 0、1 各一半时 M(1)M(−1) ≈ 1.2715，标准正态是 e，错。' +
      'C：指数、均匀、密度 1/x²（x ≥ 1，没有矩母函数）、泊松在 t = 0、−0.1、−1、−5 上数值积分都不超过 1。' +
      'D：X ≡ −1 时 M(t) = e^{−t} 递减，错。E：x² ≤ (2/s²)(e^{sx}+e^{−sx}) 逐点核过。选 A、C、E。',
    p3: '不用正态之和的推论：对两个正态密度做二重积分（外层辛普森，内层 Y 的分布函数也由密度积分得到）求 P(X + Y ≤ 26.5)；另 200 万次模拟。题面给的 0.856、Φ 表的三个值（0.5、0.7、1.5）也核过；单独运行时照判题规则试填正确答案的四位小数（判对）和三种错法 0.6915、0.758、0.856（判错）。',
    p4: '二重中点和（[0,40]²，2000 × 2000）直接求 E(D)、E(D²)、E(D⁴)；另由 E(X^k) = k!（数值积分核过）展开 (X − Y)^n 精确得 (2, 24)。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'number', value: r1.varExact.toNumber() },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'number', value: r3.v },
      p4: { type: 'tuple', value: [r4.var, r4.m4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 分布列 ${p1Pmf().map((p) => p.toString()).join(', ')}；方差 ${r1.varExact}，差商 ${r1.varNum.toFixed(6)}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不成立'}；${o.why}`);
  const r3 = p3Value();
  console.log(`p3 二重积分 ${r3.v.toFixed(9)}，模拟 ${r3.mc.toFixed(4)}，Φ(1.5) = ${r3.given.toFixed(9)}；工艺员的 Φ(4.5/(2+√5)) = ${r3.naive.toFixed(4)}`);
  for (const l of p3Grading(r3.v)) console.log(l);
  const r4 = p4Value();
  console.log(`p4 精确 (Var D, E D⁴) = (${r4.var}, ${r4.m4})；二重中点和 (${r4.var2d.toFixed(5)}, ${r4.m42d.toFixed(4)})`);
  for (const l of lessonNumbers()) console.log(l);
  for (const l of hardNumbers()) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
