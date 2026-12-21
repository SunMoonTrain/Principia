// 独立验算 math.probability.multivariate-normal 的 p1–p4（简单题、中等题），另核讲解、例题、图、第 6、8 题里的数。
// 2026-12-21 拆节以后改：p3 换成车道判断（原 p3 的孔和轴改写成例 2，在下面「例 2」处另核），
//   原例 2 的误差圆现在是例 1；另加第 6 题的「60 个读数抵几个独立读数」。
// 2026-12-21 拆节以后的修订：另核例 2 新白话里的标准差和「几个标准差」，第 6 题提示新写的精确值（16.0σ²、3.75、0.52）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.multivariate-normal.ts
//
// 不套讲解的「线性组合的方差 bᵀΣb」「q(X) = |Z|²」「P(R ≤ r) = 1 − e^{−r²/2}」：
//   一律直接写出二元正态的联合密度 f(x, y)（Σ 的逆、行列式按定义手算），
//   在题目要的区域上做二重积分。外层对 x 用复合辛普森，内层对 y 在「x 固定时区域的那一段」上用复合辛普森。
//   椭圆区域的外层换成 x = a·sin t，去掉端点处的根号奇点。
//   Φ 只用 φ 的复合辛普森积分（不用 erf）。数值题每道算两遍：甲按题面给的 Φ 值，乙按积分出来的精确值，
//   两遍照题面位数四舍五入后要相同才交出（交出乙）。
// 选择题 p2：在 8 组 (σ1, σ2, ρ, μ1, μ2) 上逐个选项用数值积分判真假，参数含 ρ = 0、ρ < 0、ρ 接近 ±1、
//   σ 很不相等的情形。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (t: number): number => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI);

function simpson(f: (t: number) => number, a: number, b: number, n = 2000): number {
  if (b <= a) return 0;
  if (n % 2 === 1) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 1 ? 4 : 2);
  return (s * h) / 3;
}

const Phi = (z: number): number => 0.5 + (z >= 0 ? simpson(phi, 0, z, 20_000) : -simpson(phi, z, 0, 20_000));

const round = (x: number, d: number): number => Math.round(x * 10 ** d) / 10 ** d;
function same(name: string, a: number, b: number, d: number): void {
  if (round(a, d) !== round(b, d)) throw new Error(`${name}：按给定 Φ 值和按精确值四舍五入后不同，${a} 和 ${b}`);
}

/** 二元正态：均值 (m1, m2)，协方差矩阵 [[a, b], [b, c]]（要求可逆）。密度照定义写，逆矩阵手算。 */
interface BVN {
  m1: number;
  m2: number;
  a: number;
  b: number;
  c: number;
}
function density(g: BVN): (x: number, y: number) => number {
  const det = g.a * g.c - g.b * g.b;
  if (!(det > 0)) throw new Error('Σ 不可逆');
  // Σ^{-1} = (1/det) [[c, −b], [−b, a]]
  const i11 = g.c / det;
  const i12 = -g.b / det;
  const i22 = g.a / det;
  const k = 1 / (2 * Math.PI * Math.sqrt(det));
  return (x, y) => {
    const u = x - g.m1;
    const v = y - g.m2;
    return k * Math.exp(-(i11 * u * u + 2 * i12 * u * v + i22 * v * v) / 2);
  };
}

/** ∫∫ f 在 {(x, y): x ∈ [m1 ± 12σ1], y ∈ seg(x)} 上；seg(x) 返回 y 的一段（可能为空）。 */
function integrate2(g: BVN, seg: (x: number) => [number, number] | null, nOut = 1200, nIn = 1200): number {
  const f = density(g);
  const s1 = Math.sqrt(g.a);
  const s2 = Math.sqrt(g.c);
  const yLo = g.m2 - 14 * s2;
  const yHi = g.m2 + 14 * s2;
  return simpson(
    (x) => {
      const r = seg(x);
      if (!r) return 0;
      const lo = Math.max(r[0], yLo);
      const hi = Math.min(r[1], yHi);
      return simpson((y) => f(x, y), lo, hi, nIn);
    },
    g.m1 - 12 * s1,
    g.m1 + 12 * s1,
    nOut,
  );
}

/** 均值为 0 时落在椭圆 {xᵀΣ^{-1}x ≤ k²} 里的概率：外层 x = xm·sin t，内层在 y 的两根之间。 */
function ellipseProb(g: BVN, k: number): number {
  const f = density(g);
  const det = g.a * g.c - g.b * g.b;
  const i11 = g.c / det;
  const i12 = -g.b / det;
  const i22 = g.a / det;
  // 对固定 x：i22 y² + 2 i12 x y + i11 x² − k² ≤ 0；判别式 ≥ 0 ⇔ x² ≤ k² i22 / (i11 i22 − i12²)
  const xm = Math.sqrt((k * k * i22) / (i11 * i22 - i12 * i12));
  return simpson(
    (t) => {
      const x = xm * Math.sin(t);
      const disc = Math.max(0, (i12 * x) ** 2 - i22 * (i11 * x * x - k * k));
      const y1 = (-i12 * x - Math.sqrt(disc)) / i22;
      const y2 = (-i12 * x + Math.sqrt(disc)) / i22;
      return simpson((y) => f(x, y), y1, y2, 600) * xm * Math.cos(t);
    },
    -Math.PI / 2,
    Math.PI / 2,
    1200,
  );
}

/** 一维正态的 CDF，由 Φ 得到（只用在核 p2 的选项 B、E：比对的是二重积分算出的边缘）。 */
const normCdf = (m: number, v: number, t: number): number => Phi((t - m) / Math.sqrt(v));

export const verification: Verification = {
  lesson: 'math.probability.multivariate-normal',
  notes: {
    p1: 'ρ = 1.5/(2×3) = 0.25；P(X1+X2 > 6) 直接对二元密度在半平面 x+y > 6 上做二重积分得 0.226627，照题面 1 − 0.7734 = 0.2266，都保留成 0.2266',
    p2: '在 8 组参数上逐个判：A 的 (Σ^{-1})11 = 1/(σ1²(1−ρ²))，ρ ≠ 0 即反例，假；B 对 y 积分得到的边缘 CDF 和 N(μ1, σ1²) 处处一致，真；C 只在 ρ = 0 的两组上有前提，两组都分得开，真；D 在 ρ ≠ 0 时 f ≠ f1·f2，假；E 由二重积分算出 X1−2X2 的 CDF 在 7 个点上和同均值同方差的正态一致，真',
    p3: '路沿东北—西南走向时垂直方向是 (1,−1)/√2，西北—东南走向时是 (1,1)/√2；对二元密度在带子 |垂直分量| ≤ 1.75 上做二重积分取补，得 0.080118、0.381574，照题面 2(1−0.9599) = 0.0802、2(1−0.8092) = 0.3816，都保留成 0.080、0.382。另直接求二阶矩：垂直分量方差 1、4，标准差 1、2，落在东 √3、北 √2 之外，「总在两者之间」不对。试判：(0.080, 0.382) 对；对调的 (0.382, 0.080)、方向不化单位的 (0.216, 0.536)、只算一边的 (0.040, 0.191) 错',
    p4: '在 4 个不同的可逆 Σ 上对密度在椭圆 xᵀΣ^{-1}x ≤ 1 上积分，都是 0.393469（≈ 1 − e^{−1/2}），保留成 0.3935；对 k 二分使椭圆里的概率是 0.95，得 2.447747（≈ √(2 ln 20)），保留成 2.448',
  },
  compute() {
    // ---- p1 ----
    const g1: BVN = { m1: 1, m2: 2, a: 4, b: 1.5, c: 9 };
    const rho1 = g1.b / Math.sqrt(g1.a * g1.c);
    const p1Exact = integrate2(g1, (x) => [6 - x, Infinity]);
    same('p1', 1 - 0.7734, p1Exact, 4);

    // ---- p2 ----
    const params: BVN[] = [
      { m1: 0, m2: 0, a: 1, b: 0, c: 1 },
      { m1: 1, m2: -2, a: 4, b: 0, c: 0.25 },
      { m1: 0, m2: 0, a: 1, b: 0.5, c: 1 },
      { m1: 3, m2: 1, a: 4, b: -2.4, c: 9 },
      { m1: 0, m2: 0, a: 1, b: 0.99, c: 1 },
      { m1: -1, m2: 2, a: 0.09, b: -0.29, c: 1 },
      { m1: 0, m2: 5, a: 100, b: 1, c: 0.04 },
      { m1: 2, m2: 2, a: 2, b: 1.3, c: 1 },
    ];
    const truth = (opt: number): boolean =>
      params.every((g) => {
        const det = g.a * g.c - g.b * g.b;
        const f = density(g);
        const s1 = Math.sqrt(g.a);
        const s2 = Math.sqrt(g.c);
        const f1 = (x: number) => phi((x - g.m1) / s1) / s1;
        const f2 = (y: number) => phi((y - g.m2) / s2) / s2;
        switch (opt) {
          case 1:
            return Math.abs(g.c / det - 1 / g.a) < 1e-12;
          case 2:
            // 边缘：P(X1 ≤ t) 由二重积分（外层积到 t），和 N(μ1, σ1²) 比
            return [-1.5, -0.3, 0, 0.8, 2].every((z) => {
              const t = g.m1 + z * s1;
              const p = simpson((x) => simpson((y) => f(x, y), g.m2 - 14 * s2, g.m2 + 14 * s2, 800), g.m1 - 12 * s1, t, 1600);
              return Math.abs(p - normCdf(g.m1, g.a, t)) < 1e-7;
            });
          case 3:
            if (g.b !== 0) return true; // 前提不成立
            return [
              [0.3, -1],
              [-2, 0.5],
              [1.1, 1.7],
            ].every(([u, v]) => {
              const x = g.m1 + u * s1;
              const y = g.m2 + v * s2;
              return Math.abs(f(x, y) - f1(x) * f2(y)) < 1e-12 * f(x, y);
            });
          case 4:
            return [
              [0.3, -1],
              [-2, 0.5],
              [1.1, 1.7],
            ].every(([u, v]) => {
              const x = g.m1 + u * s1;
              const y = g.m2 + v * s2;
              return Math.abs(f(x, y) - f1(x) * f2(y)) < 1e-9 * f(x, y);
            });
          case 5: {
            // W = X1 − 2X2：先用二重积分求 E(W)、E(W²)，再在 7 个点上比 P(W ≤ t) 和同均值同方差的正态
            const ew = integrate2(g, () => [-Infinity, Infinity], 400, 400); // 总质量
            if (Math.abs(ew - 1) > 1e-8) throw new Error('总质量不是 1');
            const mom = (h: (x: number, y: number) => number) =>
              simpson((x) => simpson((y) => h(x, y) * f(x, y), g.m2 - 14 * s2, g.m2 + 14 * s2, 600), g.m1 - 12 * s1, g.m1 + 12 * s1, 1200);
            const m = mom((x, y) => x - 2 * y);
            const v = mom((x, y) => (x - 2 * y - m) ** 2);
            const sw = Math.sqrt(v);
            return [-2, -1, -0.4, 0, 0.5, 1.2, 2.5].every((z) => {
              const t = m + z * sw;
              // {x − 2y ≤ t} ⇔ y ≥ (x − t)/2
              const p = integrate2(g, (x) => [(x - t) / 2, Infinity]);
              return Math.abs(p - normCdf(m, v, t)) < 1e-6;
            });
          }
          default:
            throw new Error('选项越界');
        }
      });
    const chosen = [1, 2, 3, 4, 5].filter(truth);

    // ---- p3 ----
    // 误差 (x, y) = (东, 北)。路沿东北—西南走向时，垂直于路的单位方向是 (1, −1)/√2，
    //   垂直分量的绝对值 ≤ 1.75 ⇔ |x − y| ≤ 1.75√2 ⇔ y ∈ [x − 1.75√2, x + 1.75√2]。
    // 路沿西北—东南走向时，垂直方向是 (1, 1)/√2：y ∈ [−x − 1.75√2, −x + 1.75√2]。
    // 不用 bᵀΣb：直接对二元密度在这条带子上做二重积分，取 1 减去它。
    const g3: BVN = { m1: 0, m2: 0, a: 3, b: 1.5, c: 2 };
    const w3 = 1.75 * Math.SQRT2;
    const p3a = 1 - integrate2(g3, (x) => [x - w3, x + w3], 1600, 1600);
    const p3b = 1 - integrate2(g3, (x) => [-x - w3, -x + w3], 1600, 1600);
    same('p3（1）', 2 * (1 - 0.9599), p3a, 3);
    same('p3（2）', 2 * (1 - 0.8092), p3b, 3);
    // 题面另问「垂直于路的误差，标准差总在东、北两个标准差之间」：对二元密度直接求两个方向上分量的二阶矩，
    //   得 1、4（标准差 1、2），东、北的标准差 √3 ≈ 1.732、√2 ≈ 1.414：两个都落在外面，说法不对。
    const f3 = density(g3);
    const mom3 = (h: (x: number, y: number) => number) =>
      simpson((x) => simpson((y) => h(x, y) * f3(x, y), -14 * Math.SQRT2, 14 * Math.SQRT2, 800), -12 * Math.sqrt(3), 12 * Math.sqrt(3), 1200);
    const vPerp1 = mom3((x, y) => ((x - y) / Math.SQRT2) ** 2);
    const vPerp2 = mom3((x, y) => ((x + y) / Math.SQRT2) ** 2);
    if (Math.abs(vPerp1 - 1) > 1e-6 || Math.abs(vPerp2 - 4) > 1e-6) throw new Error(`p3：垂直分量的方差 ${vPerp1}、${vPerp2}`);
    if (!(Math.sqrt(vPerp1) < Math.sqrt(2) && Math.sqrt(vPerp2) > Math.sqrt(3))) throw new Error('p3：标准差落在东、北之间');
    // 常见错法：把两条路的方向弄反，答案顺序对调成 (0.382, 0.080)；方向向量不化成单位向量，方差算成 2、8。
    //   这两种照题面的容差都判错（用 shared/judge.ts 的 judgeNumeric 另外试过，结果记在 notes 里）。

    // ---- 例 2（孔和轴，由原第 3 题改写）：不交给比对，只在这里核 ----
    const sH = 0.03;
    const sS = 0.04;
    const r3 = 0.375;
    // 设 E(H) = 0.09、E(S) = 0（只有差有意义）
    const gEx2a: BVN = { m1: 0.09, m2: 0, a: sH * sH, b: r3 * sH * sS, c: sS * sS };
    const gEx2b: BVN = { ...gEx2a, b: 0 };
    const ex2a = integrate2(gEx2a, (h) => [h, Infinity]);
    const ex2b = integrate2(gEx2b, (h) => [h, Infinity]);
    same('例 2 成对配装', 1 - 0.9878, ex2a, 4);
    same('例 2 随便配装', 1 - 0.9641, ex2b, 4);
    if (round(ex2a, 4) !== 0.0122 || round(ex2b, 4) !== 0.0359) throw new Error(`例 2：${ex2a}、${ex2b}`);
    if (Math.abs(ex2b / ex2a - 3) > 0.1) throw new Error(`例 2：「约三倍」，实为 ${ex2b / ex2a}`);
    // 例 2 的白话（修订改写）：标准差只从 0.04 变成 0.05，0 离平均间隙从 2.25 个标准差缩到 1.8 个。
    //   标准差直接由二元密度求 H − S 的二阶中心矩，不用 bᵀΣb。
    const sdGap = (g: BVN): number => {
      const f = density(g);
      const m = 0.09;
      return Math.sqrt(
        simpson((h) => simpson((s) => (h - s - m) ** 2 * f(h, s), -14 * sS, 14 * sS, 800), 0.09 - 12 * sH, 0.09 + 12 * sH, 1200),
      );
    };
    const sdA = sdGap(gEx2a);
    const sdB = sdGap(gEx2b);
    if (round(sdA, 4) !== 0.04 || round(sdB, 4) !== 0.05) throw new Error(`例 2：标准差 ${sdA}、${sdB}`);
    if (round(0.09 / sdA, 2) !== 2.25 || round(0.09 / sdB, 2) !== 1.8) throw new Error('例 2：离平均间隙几个标准差');

    // ---- p4 ----
    const sigmas: BVN[] = [
      { m1: 0, m2: 0, a: 1, b: 0, c: 1 },
      { m1: 0, m2: 0, a: 4, b: 1.5, c: 9 },
      { m1: 0, m2: 0, a: 25, b: -18, c: 16 },
      { m1: 0, m2: 0, a: 0.3, b: 0.29, c: 0.3 },
    ];
    const p4a = sigmas.map((g) => ellipseProb(g, 1));
    for (const v of p4a) if (Math.abs(v - p4a[0]) > 1e-8) throw new Error(`p4：不同的 Σ 给出不同的概率 ${p4a}`);
    let lo = 1;
    let hi = 4;
    for (let i = 0; i < 60; i++) {
      const m = (lo + hi) / 2;
      if (ellipseProb(sigmas[1], m) < 0.95) lo = m;
      else hi = m;
    }
    const k95 = (lo + hi) / 2;

    // ---- 讲解、例题、图里的数（不交给比对，只在这里核） ----
    // 例 1（手机定位的误差圆）：圆概率误差 r/σ 使 P(R ≤ r) = 1/2；直接对独立的 N(0,1)×N(0,1) 在圆盘上积分、二分
    const circ = (r: number) => ellipseProb({ m1: 0, m2: 0, a: 1, b: 0, c: 1 }, r);
    let a = 0.5;
    let b = 2;
    for (let i = 0; i < 60; i++) {
      const m = (a + b) / 2;
      if (circ(m) < 0.5) a = m;
      else b = m;
    }
    if (round((a + b) / 2, 3) !== 1.177) throw new Error(`例 1：圆概率误差是 ${(a + b) / 2}σ`);
    // 图：ρ = 0.6、σ = 1 时 q = 1 的半轴 √1.6 ≈ 1.26、√0.4 ≈ 0.63，比 2
    if (round(Math.sqrt(1.6), 2) !== 1.26 || round(Math.sqrt(0.4), 2) !== 0.63) throw new Error('图的半轴');
    // 第 8 题：|X| ≤ c 时 Y = X、|X| > c 时 Y = −X，Cov(X, Y) = E(X²; |X| ≤ c) − E(X²; |X| > c) = 0
    //   ⇔ ∫_0^c t²φ = 1/4。二分求 c。
    const half = (c: number) => simpson((t) => t * t * phi(t), 0, c, 20_000);
    let c1 = 1;
    let c2 = 2;
    for (let i = 0; i < 60; i++) {
      const m = (c1 + c2) / 2;
      if (half(m) < 0.25) c1 = m;
      else c2 = m;
    }
    const c8 = (c1 + c2) / 2;
    if (round(c8, 3) !== 1.538) throw new Error(`第 8 题：c = ${c8}`);
    // 误区 1：象限上的 2φ(x)φ(y)，对 y 积分得到 φ(x)（x > 0 时只在 y > 0 上有密度）
    for (const x of [-1.7, -0.2, 0.4, 2.1]) {
      const m = x > 0 ? simpson((y) => 2 * phi(x) * phi(y), 0, 12, 4000) : simpson((y) => 2 * phi(x) * phi(y), -12, 0, 4000);
      if (Math.abs(m - phi(x)) > 1e-12) throw new Error('误区 1 的边缘');
    }
    // 第 6 题（ρ = 0.9）：不用题面的 v_n 式子，直接照递推算协方差矩阵（Cov(X_{k+1}, X_j) = ρ Cov(X_k, X_j)，
    //   方差递推 ρ²v + (1 − ρ²)），把全部元素加起来除以 n²。
    const r6 = 0.9;
    const varOfMean = (n: number): number => {
      const C: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
      C[0][0] = 1;
      for (let k = 0; k + 1 < n; k++) {
        for (let j = 0; j <= k; j++) C[k + 1][j] = C[j][k + 1] = r6 * C[k][j];
        C[k + 1][k + 1] = r6 * r6 * C[k][k] + (1 - r6 * r6);
      }
      let s = 0;
      for (const row of C) for (const x of row) s += x;
      return s / (n * n);
    };
    const v60 = varOfMean(60);
    if (Math.abs(v60 - 0.26676) > 5e-6) throw new Error(`第 6 题：v_60 = ${v60}`);
    // n v_n 趋于 19：差 19 − n v_n 约按 1/n 变小（n = 1000、2000 时乘上 n 都约是 2ρ/(1−ρ)² = 180）
    for (const n of [1000, 2000]) {
      const gap = 19 - n * varOfMean(n);
      if (!(gap > 0 && Math.abs(gap * n - 180) < 1)) throw new Error(`第 6 题：n = ${n} 时 19 − n v_n = ${gap}`);
    }
    if (round(60 / 19, 1) !== 3.2 || round(Math.sqrt(19 / 60), 2) !== 0.56 || round(1 / Math.sqrt(60), 2) !== 0.13) throw new Error('第 6 题的估算');
    if (round(r6 ** 15, 1) !== 0.2) throw new Error('第 6 题：0.9^15');
    // 第 6 题第 3 级提示（修订补的）：n = 60 时 n v_n 的精确值约 16.0σ²（极限值 19σ²），
    //   精确地抵得上 1/v_60 ≈ 3.75 个独立读数，标准差约 √v_60 ≈ 0.52 倍。
    if (round(60 * v60, 1) !== 16.0) throw new Error(`第 6 题：60 v_60 = ${60 * v60}`);
    if (round(1 / v60, 2) !== 3.75 || round(Math.sqrt(v60), 2) !== 0.52) throw new Error(`第 6 题：精确的等效个数 ${1 / v60}、标准差 ${Math.sqrt(v60)}`);

    return {
      p1: { type: 'tuple', value: [rho1, p1Exact] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: [p4a[0], k95] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
