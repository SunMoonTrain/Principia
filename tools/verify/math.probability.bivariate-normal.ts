// 独立验算 math.probability.bivariate-normal 的 p1–p4（简单题、中等题），另核讲解、例题、图里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.bivariate-normal.ts
//
// 不套讲解的「条件分布是 N(μ2 + ρσ2/σ1·(x − μ1), σ2²(1 − ρ²))」：
//   一律直接写出二元正态的联合密度 f(x, y)（Σ 的逆、行列式按定义手算），
//   给定 X = x 时的量都由 f(x, ·) 对 y 的一维积分算：f_X(x) = ∫f(x, y)dy，
//   E(Y | X = x) = ∫y f(x, y)dy / f_X(x)，条件方差、条件概率同样（复合辛普森）。
//   无条件的概率对 f 做二重积分。不用 Φ、erf：精确值全由密度的数值积分得到。
//   数值题每道算两遍：甲按题面给的 Φ 值，乙按积分出来的精确值，两遍照题面位数四舍五入后比一比
//   （不同时不报错，只在 notes 里写明，交出乙）。
// 选择题 p2：在 8 组 (μ1, μ2, σ1, σ2, ρ) 上逐个选项用数值积分判真假，参数含 ρ = 0、ρ < 0、ρ 接近 ±1、
//   σ 很不相等、σ1 = σ2 的情形；每组在 9 个 x 上看（含 x = μ1 和离 μ1 六个 σ1 的点）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function simpson(f: (t: number) => number, a: number, b: number, n = 2000): number {
  if (b <= a) return 0;
  if (n % 2 === 1) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 1 ? 4 : 2);
  return (s * h) / 3;
}

const round = (x: number, d: number): number => Math.round(x * 10 ** d) / 10 ** d;

/** 二元正态：均值 (m1, m2)，标准差 s1、s2，相关系数 r（|r| < 1）。 */
interface G {
  m1: number;
  m2: number;
  s1: number;
  s2: number;
  r: number;
}
function density(g: G): (x: number, y: number) => number {
  const a = g.s1 * g.s1;
  const c = g.s2 * g.s2;
  const b = g.r * g.s1 * g.s2;
  const det = a * c - b * b;
  if (!(det > 0)) throw new Error('Σ 不可逆');
  const i11 = c / det;
  const i12 = -b / det;
  const i22 = a / det;
  const k = 1 / (2 * Math.PI * Math.sqrt(det));
  return (x, y) => {
    const u = x - g.m1;
    const v = y - g.m2;
    return k * Math.exp(-(i11 * u * u + 2 * i12 * u * v + i22 * v * v) / 2);
  };
}

/** 固定 x，对 y 积分：返回 f_X(x)、条件均值、条件方差、条件下 y 落在 [lo, hi] 的概率的函数。 */
function slice(g: G, x: number) {
  const f = density(g);
  // 积分范围取得足够宽：条件分布的中心不超出 m2 ± 14σ2 内很多
  const lo = g.m2 - 16 * g.s2 - Math.abs(x - g.m1) * (g.s2 / g.s1);
  const hi = g.m2 + 16 * g.s2 + Math.abs(x - g.m1) * (g.s2 / g.s1);
  const n = 8000;
  const fx = simpson((y) => f(x, y), lo, hi, n);
  const mean = simpson((y) => y * f(x, y), lo, hi, n) / fx;
  const vr = simpson((y) => (y - mean) ** 2 * f(x, y), lo, hi, n) / fx;
  const prob = (a: number, b: number) => simpson((y) => f(x, y), Math.max(a, lo), Math.min(b, hi), n) / fx;
  return { fx, mean, vr, prob };
}

/** 无条件：P(Y ∈ [a, b]) 由二重积分。 */
function probY(g: G, a: number, b: number): number {
  const f = density(g);
  return simpson(
    (x) => simpson((y) => f(x, y), Math.max(a, g.m2 - 14 * g.s2), Math.min(b, g.m2 + 14 * g.s2), 1200),
    g.m1 - 12 * g.s1,
    g.m1 + 12 * g.s1,
    1200,
  );
}

const notesOut: string[] = [];

export const verification: Verification = {
  lesson: 'math.probability.bivariate-normal',
  notes: {
    p1: '对 f(13, y) 关于 y 积分：条件均值 45.500000，条件标准差 4.000000',
    p2: '8 组参数逐项判：A 条件方差在 9 个 x 上相同（差 < 1e-9），假；B 由两个 x 处的条件均值求出斜率 ρσ2/σ1，σ1 ≠ σ2 且 ρ ≠ 0 的组即反例，假；C 9 个 x 上逐个比，处处一致，真；D 左边由条件密度积分、右边由二重积分，ρ = 0 时相等、ρ ≠ 0 时左边更大，假；E f_X(x) 在 9 个 x（含离 μ1 六个 σ1）上都为正，假（f 处处为正，积分处处为正）',
    p3: '（1）由「条件均值 = μ + 6」二分 ρ，得 0.75；（2）对 f(μ+8, y) 在 y ≥ μ+8 上积分得 0.224846，照题面 1 − 0.7752 = 0.2248，都是 0.2248',
    p4: '公式给 183；对 f(183, s) 关于 s 积分：条件均值 180.250000，P(S > 183 | M = 183) = 0.298320，四舍五入 0.2983；照题面给的 Φ(0.529) ≈ 0.7016 算是 0.2984，差一个末位（容差要放得下）',
  },
  compute() {
    // ---- p1 ----
    const g1: G = { m1: 10, m2: 50, s1: 2, s2: 5, r: -0.6 };
    const s1 = slice(g1, 13);
    const p1 = [s1.mean, Math.sqrt(s1.vr)];

    // ---- p2 ----
    const params: G[] = [
      { m1: 0, m2: 0, s1: 1, s2: 1, r: 0 },
      { m1: 1, m2: -2, s1: 2, s2: 0.5, r: 0 },
      { m1: 0, m2: 0, s1: 1, s2: 1, r: 0.5 },
      { m1: 3, m2: 1, s1: 2, s2: 3, r: -0.4 },
      { m1: 0, m2: 0, s1: 1, s2: 1, r: 0.99 },
      { m1: -1, m2: 2, s1: 0.3, s2: 1, r: -0.97 },
      { m1: 0, m2: 5, s1: 10, s2: 0.2, r: 0.05 },
      { m1: 2, m2: 2, s1: 1.4, s2: 1, r: 0.9 },
    ];
    const zs = [-6, -2.5, -1, -0.3, 0, 0.4, 1.2, 3, 6];
    const truth = (opt: number): boolean =>
      params.every((g) => {
        const xs = zs.map((z) => g.m1 + z * g.s1);
        const sl = xs.map((x) => slice(g, x));
        switch (opt) {
          case 1: {
            // 方差随 |x − μ1| 增大而增大：找一对 |x − μ1| 更大、方差却不更大的
            for (let i = 0; i < xs.length; i++)
              for (let j = 0; j < xs.length; j++)
                if (Math.abs(xs[i] - g.m1) < Math.abs(xs[j] - g.m1) && !(sl[j].vr > sl[i].vr + 1e-9)) return false;
            return true;
          }
          case 2: {
            const slope = (sl[6].mean - sl[2].mean) / (xs[6] - xs[2]);
            return Math.abs(slope - g.r) < 1e-6;
          }
          case 3:
            return xs.every((x, i) => {
              const p = sl[i].prob(g.m2, Infinity);
              const lhs = p > 0.5 + 1e-9;
              const rhs = g.r * (x - g.m1) > 0;
              return lhs === rhs;
            });
          case 4: {
            const rhs = probY(g, g.m2 - g.s2, g.m2 + g.s2);
            return sl.every((s) => s.prob(s.mean - g.s2, s.mean + g.s2) < rhs - 1e-9);
          }
          case 5:
            // 「有的 x 处没有定义」：f_X(x) = 0 的 x
            return sl.some((s) => !(s.fx > 0));
          default:
            throw new Error('选项越界');
        }
      });
    const chosen = [1, 2, 3, 4, 5].filter(truth);

    // ---- p3 ----
    // 均值取 μ = 0（只有离平均的量有意义），标准差 4；由「x = 8 时条件均值 = 6」二分 ρ
    let lo = 0;
    let hi = 0.999;
    for (let i = 0; i < 50; i++) {
      const m = (lo + hi) / 2;
      if (slice({ m1: 0, m2: 0, s1: 4, s2: 4, r: m }, 8).mean < 6) lo = m;
      else hi = m;
    }
    const r3 = (lo + hi) / 2;
    const g3: G = { m1: 0, m2: 0, s1: 4, s2: 4, r: r3 };
    const p3b = slice(g3, 8).prob(8, Infinity);
    const p3given = 1 - 0.7752;
    if (round(p3b, 4) !== round(p3given, 4)) notesOut.push(`p3（2）：精确 ${p3b}，照给的 Φ ${p3given}`);

    // ---- p4 ----
    const M = (185 + 168 + 13) / 2;
    const g4: G = { m1: 172, m2: 172, s1: 4, s2: 6, r: 0.5 };
    const s4 = slice(g4, M);
    const p4b = s4.prob(M, Infinity);
    const p4given = 1 - 0.7016;
    if (round(p4b, 4) !== round(p4given, 4)) notesOut.push(`p4（2）：精确 ${p4b}（四舍五入 ${round(p4b, 4)}），照给的 Φ ${p4given}`);
    // 照给的 Φ 算出的 0.2984 要判对：判题按 |x − a| ≤ max(abs, rel·|a|)，这里只是在脚本里打印出来

    // ---- 讲解、例题、图里的数（不交给比对，只在这里核） ----
    const check = (name: string, ok: boolean) => {
      if (!ok) throw new Error(name);
    };
    // 讲解：标准化、ρ = 0.6 时，最好的直线 y = ρx：对 b 网格搜 E((Y − bX)²) 的最小点（二重积分）
    {
      const g: G = { m1: 0, m2: 0, s1: 1, s2: 1, r: 0.6 };
      const f = density(g);
      const mse = (b: number) =>
        simpson((x) => simpson((y) => (y - b * x) ** 2 * f(x, y), -12, 12, 400), -12, 12, 400);
      let a = 0;
      let c = 1.2;
      for (let i = 0; i < 40; i++) {
        const m1 = a + (c - a) / 3;
        const m2 = c - (c - a) / 3;
        if (mse(m1) < mse(m2)) c = m2;
        else a = m1;
      }
      check('最好的直线斜率', Math.abs((a + c) / 2 - 0.6) < 1e-4);
      check('最小平均平方误差 1 − ρ²', Math.abs(mse(0.6) - 0.64) < 1e-6);
    }
    // 例 1：ρ = 2/3 × 1.8/2.5 = 0.48；中亲高 3 英寸时子女条件均值高 2，条件标准差 2.19
    {
      const r = (2 / 3) * (1.8 / 2.5);
      check('例 1 ρ', Math.abs(r - 0.48) < 1e-12);
      const s = slice({ m1: 0, m2: 0, s1: 1.8, s2: 2.5, r }, 3);
      check('例 1 条件均值', Math.abs(s.mean - 2) < 1e-6);
      check('例 1 条件标准差', round(Math.sqrt(s.vr), 2) === 2.19);
      check('例 1 折成标准差', round(3 / 1.8, 2) === 1.67 && round(2 / 2.5 / (3 / 1.8), 2) === 0.48);
    }
    // 讲解「向平均回归」的边界情况：ρ = 0.48、σ1 = 1.8、σ2 = 4 时回归线斜率约 1.07 > 1，
    //   按原来的单位条件期望离平均更远，按各自的标准差量仍是 0.48 倍（由 f(x, ·) 的积分求条件均值）
    {
      const g: G = { m1: 0, m2: 0, s1: 1.8, s2: 4, r: 0.48 };
      const x = 3;
      const m = slice(g, x).mean;
      check('边界情况：斜率约 1.07', round(m / x, 2) === 1.07);
      check('边界情况：按原单位更远', Math.abs(m) > Math.abs(x));
      check('边界情况：按标准差 0.48 倍', Math.abs(m / g.s2 / (x / g.s1) - 0.48) < 1e-6);
    }
    // 例 2：Y = μ + ρ(X − μ) + σ√(1 − ρ²)V，取 μ = 170、σ = 7、ρ = 0.5 模拟一百万次：Y 的方差 ≈ σ²
    {
      let seed = 12345;
      const rnd = () => {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return (seed + 0.5) / 2147483648;
      };
      const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
      const mu = 170;
      const sg = 7;
      const r = 0.5;
      let s = 0;
      let s2 = 0;
      const N = 1_000_000;
      for (let i = 0; i < N; i++) {
        const X = mu + sg * gauss();
        const Y = mu + r * (X - mu) + sg * Math.sqrt(1 - r * r) * gauss();
        s += Y;
        s2 += Y * Y;
      }
      const v = s2 / N - (s / N) ** 2;
      check('例 2 儿子身高的方差', Math.abs(v / (sg * sg) - 1) < 0.01);
    }
    // 图：ρ = 0.6，q = k² 的椭圆上切线竖直的点在 x = ±k（k = 1, 2），纵坐标 0.6x；
    //   主轴半轴 k√1.6、k√0.4；条件密度在 x = −1.5、0、1.5 处中心 −0.9、0、0.9，标准差 0.8
    {
      const r = 0.6;
      for (const k of [1, 2]) {
        // 固定 x，q(x, y) = (x² − 2rxy + y²)/(1 − r²) = k² 对 y 有解 ⇔ x² ≤ k²
        const xmax = k;
        const disc = (x: number) => (r * x) ** 2 - (x * x - k * k * (1 - r * r));
        check('图：切线竖直处', Math.abs(disc(xmax)) < 1e-12 && disc(xmax * 1.0001) < 0);
      }
      const g: G = { m1: 0, m2: 0, s1: 1, s2: 1, r };
      for (const x of [-1.5, 0, 1.5]) {
        const s = slice(g, x);
        check('图：条件中心', Math.abs(s.mean - r * x) < 1e-6);
        check('图：条件标准差', Math.abs(Math.sqrt(s.vr) - 0.8) < 1e-6);
      }
    }
    if (notesOut.length) console.log('    ' + notesOut.join('\n    '));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [r3, p3b] },
      p4: { type: 'tuple', value: [s4.mean, p4b] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
