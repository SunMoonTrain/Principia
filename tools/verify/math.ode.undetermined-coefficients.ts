// 独立验算 math.ode.undetermined-coefficients 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.undetermined-coefficients.ts
// 把题目给的试探解代进方程，导数用差分算，残差对待定系数是线性的，在几个点上令残差为零解出系数，再在别的点核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { d1, d2, solveLinear } from './math.ode._numeric.ts';

/** 试探解 y = Σ c_k φ_k 代入 y″ + a y′ + b y − g，在点 xs 上令残差为零，解出 c。 */
function fit(basis: ((x: number) => number)[], a: number, b: number, g: (x: number) => number, xs: number[], check: number[]): number[] {
  const L = (y: (x: number) => number, x: number): number => d2(y, x, 1e-3) + a * d1(y, x, 1e-3) + b * y(x);
  const A = xs.map((x) => basis.map((phi) => L(phi, x)));
  const c = solveLinear(
    A,
    xs.map((x) => g(x)),
  );
  const y = (x: number): number => basis.reduce((s, phi, k) => s + c[k] * phi(x), 0);
  for (const x of check) if (Math.abs(L(y, x) - g(x)) > 1e-6 * Math.max(1, Math.abs(g(x)))) throw new Error('试探解在别的点上不满足方程');
  return c;
}

export const verification: Verification = {
  lesson: 'math.ode.undetermined-coefficients',
  notes: {
    p1: '办法一：e^{3x}、xe^{3x} 都要是齐次方程的解（二重根），用差分代进去，得 a、b 的两个一次方程，解出来。办法二：在 a、b ∈ [−20, 20] 的整数格点上，直接照定理数 3 是几重根，只有一格是二重。再核对 x²(Ax + B)e^{3x} 代进去是一次多项式乘 e^{3x}。',
    p2: '办法一：试探解 A cos ωt，差分代入方程，在一点解出 A，再核对别处。办法二：正余弦都写上，两个未知数一起解，正弦的系数应当是 0。',
    p3: '办法一：取 δ = 1，四阶龙格-库塔法直接积方程 30 分钟，在每个半来回里找 |y| 的最大，得包络的峰的时刻和高低。办法二：和差化积后的包络，峰在 (ω₀ − ω)t = π，高 2/(1 − (ω/ω₀)²)。',
    p4: '试探解 Ax² + Bx + C，代入 y″ + 4y = 8x²，在 x = −1、0.5、2 处解出 A、B、C，再核对 x = 3.7 处。',
  },
  compute() {
    // p1
    const homo = [(x: number) => Math.exp(3 * x), (x: number) => x * Math.exp(3 * x)];
    const x0 = 0.3;
    const p1 = solveLinear(
      homo.map((u) => [d1(u, x0, 1e-3), u(x0)]),
      homo.map((u) => -d2(u, x0, 1e-3)),
    );
    const doubles: number[][] = [];
    for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if (9 + 3 * a + b === 0 && 2 * 3 + a === 0) doubles.push([a, b]);
    if (doubles.length !== 1 || doubles[0].some((v, i) => Math.abs(v - p1[i]) > 1e-6)) throw new Error('p1：两种办法对不上');
    // x²(2x − 5)e^{3x} 代进去除以 e^{3x}，应当是一次多项式：等距四点的二阶差分为零
    const yp = (x: number): number => x * x * (2 * x - 5) * Math.exp(3 * x);
    const q = [0, 0.5, 1, 1.5].map((x) => (d2(yp, x, 1e-3) + doubles[0][0] * d1(yp, x, 1e-3) + doubles[0][1] * yp(x)) / Math.exp(3 * x));
    if (Math.abs(q[0] - 2 * q[1] + q[2]) > 1e-5 || Math.abs(q[1] - 2 * q[2] + q[3]) > 1e-5) throw new Error('p1：右边不是一次多项式乘 e^{3x}');

    // p2：时间以小时计，H = 1
    const [w0, w] = [(2 * Math.PI) / 28, (2 * Math.PI) / 12.4];
    const tide = (t: number): number => w0 * w0 * Math.cos(w * t);
    const p2 = fit([(t) => Math.cos(w * t)], 0, w0 * w0, tide, [0.3], [5, 20])[0];
    const both = fit([(t) => Math.cos(w * t), (t) => Math.sin(w * t)], 0, w0 * w0, tide, [0.3, 2], [5, 20]);
    if (Math.abs(both[0] - p2) > 1e-6 || Math.abs(both[1]) > 1e-6) throw new Error('p2：两种办法对不上');

    // p3：时间以秒计，δ = 1
    const wd = Math.PI;
    const wn = (Math.PI * (86400 + 96)) / 86400;
    const h = 0.004;
    let [t, y, v, peak, when] = [0, 0, 0, 0, 0];
    const acc = (tt: number, yy: number): number => wn * wn * (Math.cos(wd * tt) - yy);
    while (t < 1800) {
      const k1 = acc(t, y);
      const k2 = acc(t + h / 2, y + (h / 2) * v);
      const k3 = acc(t + h / 2, y + (h / 2) * v + ((h * h) / 4) * k1);
      const k4 = acc(t + h, y + h * v + ((h * h) / 2) * k2);
      y += h * v + ((h * h) / 6) * (k1 + k2 + k3);
      v += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      t += h;
      if (Math.abs(y) > peak) [peak, when] = [Math.abs(y), t];
    }
    const minutes = Math.PI / (wn - wd) / 60;
    const gain = 2 / (1 - (wd / wn) ** 2);
    if (Math.abs(when / 60 - minutes) > 0.05 || Math.abs(peak / gain - 1) > 1e-4) throw new Error('p3：两种办法对不上');
    const p3 = [minutes, ((65 / 60) * (Math.PI / 180) * 1000) / gain];
    const p4 = fit([(x) => x * x, (x) => x, () => 1], 0, 4, (x) => 8 * x * x, [-1, 0.5, 2], [3.7]);
    return {
      p1: { type: 'tuple', value: doubles[0] },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
