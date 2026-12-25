// 独立验算 physics.condensed-matter.landau-theory 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.landau-theory.ts
// 不套讲解的结论：平衡值由自由能逐点找最低，倒数由加外场前后的差算，散射由关联函数数值积分，分界由起伏和次序直接比。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const near = (a: number, b: number, rel: number): boolean => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b));

/** f 在 [a, b] 上变号一次，二分求零点。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** 辛普森积分，n 为偶数。 */
function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 1 ? 4 : 2);
  return (s * h) / 3;
}

// ---------- p1 ----------
/** f = r m²/2 + m⁴/4 − h m 在 m ≥ 0 的最低处：先粗扫，再对导数二分。 */
function minimum(r: number, h: number): number {
  const f = (m: number): number => (r * m * m) / 2 + m ** 4 / 4 - h * m;
  let best = 0;
  for (let i = 0; i <= 60000; i++) if (f(i * 1e-4) < f(best)) best = i * 1e-4;
  const d = (m: number): number => r * m + m ** 3 - h;
  if (best === 0) return h === 0 ? 0 : bisect(d, 0, 1e-4);
  return bisect(d, Math.max(best - 2e-4, 1e-12), best + 2e-4);
}
/** 外场除以多出的平均自旋。 */
const inverse = (r: number): number => 1e-6 / (minimum(r, 1e-6) - minimum(r, 0));

function solveP1(): number[] {
  const data: [number, number][] = [
    [16, 2],
    [6, 9],
    [12, 3],
    [20, 10],
    [9, 6],
  ];
  // r = 每格的变化 k（带正负号）乘（刻度 − 临界刻度）。k 和临界刻度逐个试，留下五个数都对上的。
  const fits: { k: number; x0: number }[] = [];
  const cache = new Map<number, number>();
  const inv = (r: number): number => {
    const key = Math.round(r * 1e6);
    if (!cache.has(key)) cache.set(key, inverse(key / 1e6));
    return cache.get(key) as number;
  };
  for (let k10 = -30; k10 <= 30; k10++) {
    if (k10 === 0) continue;
    for (let x4 = 20; x4 <= 84; x4++) {
      const [k, x0] = [k10 / 10, x4 / 4];
      if (data.some(([x]) => x === x0)) continue;
      if (data.every(([x, y]) => near(inv(k * (x - x0)), y, 1e-3))) fits.push({ k, x0 });
    }
  }
  check(fits.length === 1, `p1 只有一种读法，找到 ${fits.length} 种`);
  const { k, x0 } = fits[0];
  return data.flatMap(([x], i) => (minimum(k * (x - x0), 0) > 0 ? [i + 1] : []));
}

// ---------- p2 ----------
const xlogx = (p: number): number => (p <= 0 ? 0 : p * Math.log(p));
/** 二元混合的熵（每个格点，以 k_B 为单位）。 */
const mix = (p: number): number => -xlogx(p) - xlogx(1 - p);

/** 平均值取定为 x 时，朝向分布能有的最大熵。w(u) 是 u = cosθ 的函数，u 在 [−1, 1] 上均匀。 */
function orientEntropy(w: (u: number) => number, x: number): number {
  const z = (l: number): number => simpson((u) => Math.exp(l * w(u)), -1, 1, 400) / 2;
  const avg = (l: number): number => simpson((u) => w(u) * Math.exp(l * w(u)), -1, 1, 400) / 2 / z(l);
  const l = bisect((y) => avg(y) - x, -30, 30);
  return Math.log(z(l)) - l * x;
}

/**
 * 每种序的最简单的平均场自由能（序参量为 x）：能量里 x² 的一份对 ±x 相同，差别只看熵和能量里其余的份。
 * x 和 −x 处不相等，且差按 x³ 变，就是有三次项。
 */
function solveP2(): number[] {
  const f: ((x: number) => number)[] = [
    // A：两套格子，份额 1/2 ± x
    (x) => -(mix(0.5 + x) + mix(0.5 - x)) / 2 - 0.7 * x * x,
    // B：两套格点，平均自旋 x 和 −x
    (x) => -(mix((1 + x) / 2) + mix((1 - x) / 2)) / 2 - 0.3 * x * x,
    // C：四套格子，一套 1/4 + x，另三套各 1/4 − x/3；相邻一对来自不同两套，能量和份额的乘积成正比
    (x) => {
      const p = [0.25 + x, 0.25 - x / 3, 0.25 - x / 3, 0.25 - x / 3];
      let e = 0;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) e += p[i] * p[j];
      return 0.4 * e - p.reduce((s, q) => s + mix(q), 0) / 4;
    },
    // D：磁矩朝空间任何方向，沿轴的平均是 x
    (x) => -orientEntropy((u) => u, x) - 0.8 * x * x,
    // E：法线朝向，P₂ 的平均是 x
    (x) => -orientEntropy((u) => (3 * u * u - 1) / 2, x) - 0.8 * x * x,
  ];
  return f.flatMap((g, i) => {
    const odd = (x: number): number => (g(x) - g(-x)) / 2;
    const [o1, o2] = [odd(0.02), odd(0.04)];
    if (Math.abs(o2) < 1e-9) return [];
    check(near(o2 / o1, 8, 0.05), `p2 第 ${i + 1} 项的奇次部分按三次方变，没有一次项`);
    return [i + 1];
  });
}

// ---------- p3 ----------
/** 关联函数 e^{−r/ξ}/r 对整个空间的傅里叶积分（长度以 1/q 为单位），直接数值积分。 */
function structure(qxi: number): number {
  const top = 45 * qxi;
  const n = 2 * Math.ceil(top * 40);
  return simpson((r) => Math.exp(-r / qxi) * Math.sin(r), 0, top, n);
}
function solveP3(): [number, number] {
  const [blue, red, qBlue] = [450, 650, 2.2e7];
  const ratio = (xi: number): number => {
    const intensity = (lambda: number): number => {
      const q = (qBlue * blue) / lambda;
      return (structure(q * xi) / q ** 2) * (blue / lambda) ** 4;
    };
    return intensity(blue) / intensity(red);
  };
  // 临界点上：ξ 取得很大，看趋于多少
  const atCritical = ratio(200 / qBlue);
  check(near(atCritical, ratio(400 / qBlue), 2e-4), 'p3 临界点上的比已经不再变');
  const xi = bisect((x) => ratio(x) - 3.0, 0.05 / qBlue, 50 / qBlue);
  // 外推掉 ξ 有限的一点误差：误差和 ξ⁻² 成正比
  return [(4 * ratio(400 / qBlue) - atCritical) / 3, xi * 1e9];
}

// ---------- p4 ----------
function solveP4(): [number, number] {
  const kB = 1.381e-23;
  const nAl = ((2.21e-3 / 1.0e-5) * (1.6e-6) ** 3) / kB;
  // 液氦：挑一组朗道系数，让热容的跳跃和 ξ₀ 都对上，再比冷的一侧的 m² 和热的一侧一块（边长 ξ）里的起伏
  const [Tc, xi0] = [2.17, 0.3e-9];
  const jump = 5.2 * 0.146e6; // J/(m³·K)
  const a = 1; // m 的单位可以随便取
  const f = (T: number, c: number): number => {
    const m2 = (a * (Tc - T)) / c;
    return (a / 2) * (T - Tc) * m2 + (c / 4) * m2 * m2;
  };
  const heat = (c: number): number => (-Tc * (f(Tc - 0.02, c) - 2 * f(Tc - 0.01, c) + f(Tc, c))) / 1e-4;
  const c = bisect((x) => heat(x) - jump, 1e-9, 1e-3);
  const g = a * Tc * xi0 * xi0;
  const excess = (d: number): number => {
    const block = Math.sqrt(g / (a * d)) ** 3;
    // 一块的自由能是 (a d/2) m² 乘体积，按玻尔兹曼因子求 m² 的平均
    const s = Math.sqrt((kB * Tc) / (a * d * block));
    const w = (m: number): number => Math.exp((-a * d * m * m * block) / (2 * kB * Tc));
    const m2 = simpson((m) => m * m * w(m), -12 * s, 12 * s, 2000) / simpson(w, -12 * s, 12 * s, 2000);
    return Math.log(m2 / ((a * d) / c));
  };
  return [nAl / 1e7, bisect(excess, 1e-6, 50)];
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.landau-theory',
  notes: {
    p1:
      '自由能 r m²/2 + m⁴/4 − hm 逐点找最低处，加一个 10⁻⁶ 的外场看多出多少。每格变多少（−3 到 3，隔 0.1）、' +
      '临界刻度（5 到 21，隔 0.25）逐个试，五个数都对上的只有一种，再看哪几个刻度的平衡值不是 0。',
    p2:
      '每种序写一个最简单的平均场自由能，A、B、C 用混合熵，D、E 用平均值取定时朝向分布的最大熵，比 x 和 −x 处的值。' +
      '差为 0 的没有奇次项；差不为 0 的，验过它按 x³ 变。',
    p3: '强度由 e^{−r/ξ}/r 的傅里叶积分数值算出；临界点上取 qξ = 200、400 看它趋于多少，再外推；3.0 倍用二分法解。',
    p4:
      'N 直接换算单位。液氦挑一组朗道系数使热容跳跃和 ξ₀ 都对上（热容由自由能的数值二阶差分算），' +
      '边长 ξ 的一块里 m² 的平均按玻尔兹曼因子数值积分，和冷侧的 m² 相等处就是分界。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: solveP1() },
      p2: { type: 'choice', value: solveP2() },
      p3: { type: 'tuple', value: solveP3() },
      p4: { type: 'tuple', value: solveP4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
