// 独立验算 math.analysis.weierstrass-approximation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.weierstrass-approximation.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { chebyshevInterpolant, grid, logGrid, supAbs } from './math.analysis._numeric.ts';

/** 二项式系数 C(n, k)。 */
function binomial(n: number, k: number): number {
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return c;
}

/** 第 n 个伯恩斯坦多项式在 x 处的值：Σ f(k/n) C(n, k) xᵏ(1 − x)ⁿ⁻ᵏ。 */
function bernstein(f: (x: number) => number, n: number, x: number): number {
  let s = 0;
  for (let k = 0; k <= n; k++) s += f(k / n) * binomial(n, k) * x ** k * (1 - x) ** (n - k);
  return s;
}

/** 参数 t 处的贝塞尔曲线上的点，德卡斯特里奥算法：相邻两点反复按 t 分。 */
function deCasteljau(points: [number, number][], t: number): [number, number] {
  let row = points;
  while (row.length > 1) {
    row = row.slice(1).map((p, i): [number, number] => [(1 - t) * row[i][0] + t * p[0], (1 - t) * row[i][1] + t * p[1]]);
  }
  return row[0];
}

export const verification: Verification = {
  lesson: 'math.analysis.weierstrass-approximation',
  notes: {
    p1: '按伯恩斯坦多项式的定义 Σ f(k/n) C(n, k) xᵏ(1 − x)ⁿ⁻ᵏ 直接算。',
    p2:
      '两种办法。一，套明茨定理：留得下常数项、系数正负不限时，能逼近 ⟺ 许用的次数的倒数和发散（看 10³、10⁵、10⁷ 以内的部分和还涨不涨）；没有常数项的，在 0 处取 0，不行；系数不许为负的，只升不降，不行。' +
      '二，直接量误差。A、B、E 算出误差的正下界：A 用 103 个切比雪夫极值点上的交错和（它对次数不超过 101 的多项式恒为 0；f 关于 1/2 对称，点数取偶数时交错和自己消掉，所以多取一个），B 用 f(0)，E 用 (f(0) − f(1/2))/2。' +
      'C 和 D 把 100 换成 2、3、4，对 g(t) = f(t^(1/m)) 做 10、40、160、640 次切比雪夫插值，误差一路变小；100 本身因为 t^(1/100) 在 0 附近太陡，数值上做不动，换元的论证另外手推过。',
    p3: '按伯恩斯坦多项式的定义 Σ f(k/n) C(n, k) xᵏ(1 − x)ⁿ⁻ᵏ 直接算。',
    p4:
      '两种办法：用德卡斯特里奥算法画出 t = 1/2 的点，在 k ∈ (0, 5) 里找它到原点的距离等于 1 的 k；用权重 1/8、3/8、3/8、1/8 解一次方程。' +
      '另外核对解答：整条曲线到原点的距离在 1 和 1.000273 之间。',
  },
  compute() {
    const f = (x: number): number => Math.abs(x - 0.5);

    // p1：|x − 1/2| 的第 2 个伯恩斯坦多项式在 1/2 处
    const B1 = bernstein(f, 2, 0.5);

    // p2，办法一：明茨定理
    const rules: { constant: boolean; signed: boolean; allowed: (n: number) => boolean }[] = [
      { constant: true, signed: true, allowed: (n) => n <= 100 },
      { constant: false, signed: true, allowed: () => true },
      { constant: true, signed: true, allowed: (n) => n % 100 === 0 },
      { constant: true, signed: true, allowed: (n) => n >= 100 },
      { constant: true, signed: false, allowed: () => true },
    ];
    const reciprocal = (allowed: (n: number) => boolean, N: number): number => {
      let s = 0;
      for (let n = 1; n <= N; n++) if (allowed(n)) s += 1 / n;
      return s;
    };
    const byMuntz = rules.flatMap((r, i) => {
      const [s1, s2, s3] = [1e3, 1e5, 1e7].map((N) => reciprocal(r.allowed, N));
      // 发散时每扩大 100 倍，部分和都再涨差不多同样多
      const diverges = s2 - s1 > 1e-3 && s3 - s2 > 0.9 * (s2 - s1);
      return r.constant && r.signed && diverges ? [i + 1] : [];
    });

    // p2，办法二：误差的正下界，或者误差一路变小
    const alternating = Array.from({ length: 103 }, (_, j) => ({
      x: (1 + Math.cos((Math.PI * j) / 102)) / 2,
      w: (j % 2 === 0 ? 1 : -1) * (j === 0 || j === 102 ? 0.5 : 1),
    }));
    for (const deg of [0, 1, 7, 50, 100, 101]) {
      // 对切比雪夫多项式 T_deg(2x − 1) 应该是 0
      const s = alternating.reduce((acc, { x, w }) => acc + w * Math.cos(deg * Math.acos(2 * x - 1)), 0);
      if (Math.abs(s) > 1e-9) throw new Error('p2：交错和没有消掉低次多项式');
    }
    const lowerA =
      Math.abs(alternating.reduce((acc, { x, w }) => acc + w * f(x), 0)) / alternating.reduce((acc, { w }) => acc + Math.abs(w), 0);
    const lower: (number | null)[] = [lowerA, Math.abs(f(0)), null, null, (f(0) - f(0.5)) / 2];
    const xs = [...logGrid(1e-12, 1e-3, 2000), ...grid(0, 1, 20_000)].sort((p, q) => p - q);
    const shrinking = [2, 3, 4].every((m) => {
      const g = (t: number): number => f(t ** (1 / m));
      const e = [10, 40, 160, 640].map((k) => {
        const p = chebyshevInterpolant(g, 0, 1, k);
        return supAbs((t) => p(t) - g(t), xs);
      });
      return e.every((v, i) => i === 0 || v < 0.7 * e[i - 1]);
    });
    const byError = lower.flatMap((v, i) => (v === null ? (shrinking ? [i + 1] : []) : v > 1e-6 ? [] : [i + 1]));
    if (byMuntz.join() !== byError.join()) throw new Error(`p2：两种办法不一致：${byMuntz.join()} 和 ${byError.join()}`);

    // p3：f(x) = x³，B₅f(1/2)
    const d3 = bernstein((x) => x ** 3, 5, 0.5);

    // p4：四分之一圆的贝塞尔曲线
    const quarter = (k: number): [number, number][] => [[1, 0], [1, k], [k, 1], [0, 1]];
    const radius = (k: number, t: number): number => Math.hypot(...deCasteljau(quarter(k), t));
    const roots = rootsOf((k) => radius(k, 0.5) - 1, 1e-6, 5);
    if (roots.length !== 1) throw new Error(`p4：正的 k 不止一个：${roots.join(', ')}`);
    const linear = (Math.SQRT1_2 - 1 / 8 - 3 / 8) / (3 / 8);
    if (Math.abs(roots[0] - linear) > 1e-9) throw new Error('p4：两种办法不一致');
    const radii = grid(0, 1, 100_000).map((t) => radius(linear, t));
    const top = radii.reduce((a, b) => Math.max(a, b), 0);
    const bottom = radii.reduce((a, b) => Math.min(a, b), 9);
    if (top > 1.000273 || top < 1.00027 || bottom < 1 - 1e-12) throw new Error('p4：解答里的偏差不对');

    return {
      p1: { type: 'number', value: B1 },
      p2: { type: 'choice', value: byMuntz },
      p3: { type: 'number', value: d3 },
      p4: { type: 'number', value: linear },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
