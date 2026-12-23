// 独立验算 physics.quantum-mechanics.partial-waves 的 p1–p4（简单题、中等题）。
// 不直接套讲解的截面式子：
// p1 先由相移拼出 f(θ)，再在球面上把 |f|² 加起来；p2 在具体的势能上积径向方程、由 j_l、n_l 的递推接出相移，逐条找反例；
// p3 由加权的总截面二分出单态的散射长度；p4 把平面波对方向取平均、拆出往里收的球面波，数它带来多少粒子。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.partial-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const abs2 = (a: C) => a[0] ** 2 + a[1] ** 2;
const rad = (x: number) => (x * Math.PI) / 180;

/** 勒让德多项式（三项递推）。 */
function legendre(l: number, x: number): number {
  let [a, b] = [1, x];
  if (l === 0) return 1;
  for (let n = 1; n < l; n++) [a, b] = [b, ((2 * n + 1) * x * b - n * a) / (n + 1)];
  return b;
}

/** 由一组相移拼出的散射振幅。 */
function amplitude(deltas: number[], k: number, cos: number): C {
  let [re, im] = [0, 0];
  deltas.forEach((d, l) => {
    const w = ((2 * l + 1) * Math.sin(d) * legendre(l, cos)) / k;
    re += w * Math.cos(d);
    im += w * Math.sin(d);
  });
  return [re, im];
}

const sphere = (g: (cos: number) => number) => 2 * Math.PI * integrate(g, -1, 1);
const total = (deltas: number[], k: number) => sphere((c) => abs2(amplitude(deltas, k, c)));

/** j_l：级数（自变量不大时用）；n_l：由 n_0、n_1 往上递推。 */
function jl(l: number, x: number): number {
  let term = 1;
  for (let i = 1; i <= l; i++) term *= x / (2 * i + 1);
  let sum = 0;
  for (let m = 0; m < 200; m++) {
    sum += term;
    term *= (-x * x) / (2 * (m + 1) * (2 * m + 2 * l + 3));
    if (Math.abs(term) < 1e-18 * Math.abs(sum)) break;
  }
  return sum;
}
function nl(l: number, x: number): number {
  let a = -Math.cos(x) / x;
  if (l === 0) return a;
  let b = -Math.cos(x) / (x * x) - Math.sin(x) / x;
  for (let n = 1; n < l; n++) [a, b] = [b, ((2 * n + 1) / x) * b - a];
  return b;
}

/**
 * 半径 1 以外恰为 0 的势能 V = −(ħ²/2μ)·depth(r) 的相移：u″ = (l(l+1)/r² − depth − k²) u 从原点附近积到 r = 1，
 * 再接上 r(cosδ j_l − sinδ n_l)。返回 (−π/2, π/2] 里的值。
 */
function phase(l: number, k: number, depth: (r: number) => number): number {
  const n = 4000;
  const r0 = 1e-3;
  const h = (1 - r0) / n;
  const acc = (r: number, u: number) => ((l * (l + 1)) / (r * r) - depth(r) - k * k) * u;
  let r = r0;
  let u = 1;
  let v = (l + 1) / r0;
  for (let i = 0; i < n; i++) {
    const k1u = v;
    const k1v = acc(r, u);
    const k2u = v + (h / 2) * k1v;
    const k2v = acc(r + h / 2, u + (h / 2) * k1u);
    const k3u = v + (h / 2) * k2v;
    const k3v = acc(r + h / 2, u + (h / 2) * k2u);
    const k4u = v + h * k3v;
    const k4v = acc(r + h, u + h * k3u);
    u += (h / 6) * (k1u + 2 * k2u + 2 * k3u + k4u);
    v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    r += h;
  }
  const beta = v / u - 1; // r R′/R 在 r = 1
  // x j′ = l j − x j_{l+1}，n 同样
  const dj = l * jl(l, k) - k * jl(l + 1, k);
  const dn = l * nl(l, k) - k * nl(l + 1, k);
  return Math.atan((beta * jl(l, k) - dj) / (beta * nl(l, k) - dn));
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.partial-waves',
  notes: {
    p1: '球面上积分 |f(θ)|²。填 48.2。常见的错：漏 2l+1 得 37.7；丢 p 波得 32.5；都判错。',
    p2: 'A 只有 δ₀ 和只有 δ₁ 的两组相移，总截面相等而 0° 处不等（错）；B 方阱 depth=4 的 p 波截面随 k 减小而减小（错）；C δ₀=0.3、δ₁=−0.1，去掉 p 波后 |f(0)|² 由约 0 变大（错）；D 由一批随机相移核对 4πIm f(0)/k 等于球面积分、每项不为负（对）；E 三种截断势能，k 减半时 l≥1 的占比约降到 1/16（对）。',
    p3: '由加权平均的总截面二分，23.69，填 23.7。常见的错：权重颠倒得 14.4；忘了除以四分之一得 11.8；都判错。',
    p4: '平面波对方向平均后拆出往里收的球面波，数每秒带来的粒子。照中子的波长、核当作不动：2.58、0.897。核能动时质心系的 k 小 1/136，第一空成 2.62。',
  },
  compute() {
    // ---------- p1（fm²）----------
    const p1 = total([rad(-40), rad(15)], 0.4);

    // ---------- p2 ----------
    // A：只有 s 波 δ₀，和只有 p 波、总截面相等的 δ₁
    const d0 = 0.9;
    const d1 = Math.asin(Math.sin(d0) / Math.sqrt(3));
    agree(total([d0], 1), total([0, d1], 1), 'p2 A：两组总截面相等', 1e-9);
    const optA = Math.abs(abs2(amplitude([d0], 1, 1)) - abs2(amplitude([0, d1], 1, 1))) < 1e-6;
    // B：方阱
    const well = (d: number) => () => d;
    const share = (l: number, k: number, depth: (r: number) => number) =>
      ((4 * Math.PI) / (k * k)) * (2 * l + 1) * Math.sin(phase(l, k, depth)) ** 2;
    const optB = share(1, 0.1, well(4)) > share(1, 0.2, well(4)) && share(1, 0.2, well(4)) > share(1, 0.4, well(4));
    // C
    const optC = [
      [0.3, -0.1],
      [0.5, 0.4],
    ].every((d) => abs2(amplitude([d[0]], 1, 1)) < abs2(amplitude(d, 1, 1)));
    // D：Im f(0) 是各分波截面之和乘 k/4π，每份不为负，和为 0 只能全为 0
    let optD = true;
    for (let i = 1; i <= 50; i++) {
      const d = [0, 1, 2, 3, 4].map((l) => ((i * (l + 2) * 0.6180339887) % 1) * Math.PI - Math.PI / 2);
      const s = total(d, 1.3);
      if (Math.abs((4 * Math.PI * amplitude(d, 1.3, 1)[1]) / 1.3 - s) > 1e-8 * s || s <= 0) optD = false;
    }
    // E：方阱、排斥的小丘、中间凹的，半径 1 以外都恰为 0
    const others = (k: number, depth: (r: number) => number) =>
      [1, 2, 3, 4].reduce((s, l) => s + share(l, k, depth), 0) / share(0, k, depth);
    const optE = [well(4), (r: number) => -30 * (1 - r * r), (r: number) => 10 * Math.sin(3 * r)].every((v) => {
      const [a, b] = [others(0.1, v), others(0.05, v)];
      return a < 0.01 && Math.abs(a / b - 16) < 1.5;
    });
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（fm）----------
    const p3 = bisectN((a) => 0.75 * 4 * Math.PI * 5.42 ** 2 + 0.25 * 4 * Math.PI * a * a - 2040, 1, 100);

    // ---------- p4 ----------
    const k = (2 * Math.PI) / 0.18e-9;
    // e^{ikz} 对方向取平均：s(r) = ½∫e^{ikrc}dc；r·s = A e^{ikr} + B e^{−ikr}，由两处的值解出 B
    const avg = (x: number): C => [integrate((c) => Math.cos(x * c) / 2, -1, 1), integrate((c) => Math.sin(x * c) / 2, -1, 1)];
    const [x1, x2] = [10, 11];
    const [s1, s2] = [avg(x1)[0] * x1, avg(x2)[0] * x2]; // 实的：= (A+B)cos x + i(A−B) sin x
    const det = Math.cos(x1) * Math.sin(x2) - Math.cos(x2) * Math.sin(x1);
    const p = (s1 * Math.sin(x2) - s2 * Math.sin(x1)) / det;
    const q = (Math.cos(x1) * s2 - Math.cos(x2) * s1) / det; // k r s = p cos + q sin
    const inward = (p * p + q * q) / 4; // |B|²（以 1/k 为单位）
    const cap = (4 * Math.PI * inward) / (k * k); // 每秒收进来的粒子除以入射通量
    const left = 1 - (2.65e6 * 1e-28) / cap;
    check(Math.abs((1 - 2.65 / 25.8) - left) < 5e-4, 'p4：先舍入第一空再算第二空也一样');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [cap / 1e-28 / 1e7, left] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
