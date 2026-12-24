// 独立验算 math.ode.lyapunov-stability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.lyapunov-stability.ts
// V̇ 都用中心差分求梯度再点乘右边；p2 对每个选项的例子数值积分，按定义判断稳定、渐近稳定。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, rk4Vec } from './math.ode._numeric.ts';

const grad = (V: (x: number[]) => number, x: number[], h = 1e-5): number[] =>
  x.map((_, j) => (V(x.map((v, k) => (k === j ? v + h : v))) - V(x.map((v, k) => (k === j ? v - h : v)))) / (2 * h));
const vdot = (V: (x: number[]) => number, f: (x: number[]) => number[], x: number[]): number => {
  const g = grad(V, x);
  return f(x).reduce((s, fi, i) => s + fi * g[i], 0);
};

/**
 * 按定义判断平衡点 x* 的稳定性：从离它 δ = 10⁻³ 的 8 个方向（一维时 2 个）出发积到 T = 40，
 * 一路上最远不超过 10δ 算稳定，最后离它不到 δ/100 算趋于它。
 */
const classify = (f: (x: number[]) => number[], xs: number[]): { stable: boolean; attracting: boolean } => {
  const d = 1e-3;
  const dirs = xs.length === 1 ? [[1], [-1]] : Array.from({ length: 8 }, (_, k) => [Math.cos((k * Math.PI) / 4 + 0.1), Math.sin((k * Math.PI) / 4 + 0.1)]);
  let stable = true;
  let attracting = true;
  for (const u of dirs) {
    let x = xs.map((v, i) => v + d * u[i]);
    let far = 0;
    for (let k = 0; k < 400; k++) {
      x = rk4Vec((_, y) => f(y), 0, x, 0.1, 20);
      far = Math.max(far, Math.hypot(...x.map((v, i) => v - xs[i])));
    }
    if (!(far <= 10 * d)) stable = false;
    if (!(Math.hypot(...x.map((v, i) => v - xs[i])) < d / 100)) attracting = false;
  }
  return { stable, attracting };
};

export const verification: Verification = {
  lesson: 'math.ode.lyapunov-stability',
  notes: {
    p1:
      '坡顶在 1/|x| = π/4 + 2nπ。用逐次缩小的窗口（半宽是各道坡顶的位置）按定义逐条查。极小点、李雅普诺夫函数：窗口里取样，看 U 和 E 有没有负的；再用找到的坑底另查一遍。' +
      '别的平衡点：在窗口里找 U′ 变号的地方；再核对 tan(1/|x|) = 1。稳定、渐近稳定：能量低于坡顶的几个初值积分很久，看出不出窗口、离 0 趋不趋于零；' +
      '再用能量守恒核对，两侧坡顶处 U 大于出发时的能量。两种办法要一致。',
    p2:
      '对每个选项给的方程组，按定义数值判断原点（从 δ = 10⁻³ 处 8 个方向出发积到 t = 40，最远不超过 10δ 算稳定，最后不到 δ/100 算趋于它）：' +
      'A 是 x′ = v、v′ = −4x；B 是 x′ = v、v′ = −4x − v；C 是 x′ = y、y′ = x；D 是 x′ = 0、y′ = −y。选「稳定且不趋于它」的选项。',
    p3: 'V̇ 是二次型，xy 项的系数等于 (V̇(1, 1) − V̇(1, −1))/2；对 c 在 (0, 10] 上找它的零点。',
    p4:
      '取 p = 1，m、k 任取两组。对 c 二分，使 N = 166 时 Ė = 0；再对 c₁ 二分，使 N = 700 时的 Ė 等于 N = 0、阻尼 c 时的 Ė（几个状态都查）。' +
      '另一种办法：直接积分两个振子，对 c₁ 二分，使过一段时间剩下的能量一样多。',
  },
  compute() {
    // p1
    const U = (x: number): number => (x === 0 ? 0 : Math.exp(-1 / Math.abs(x)) * Math.sin(1 / Math.abs(x)));
    // U′(x) = e^(−s)(sin s − cos s)·s²·sgn x，s = 1/|x|；先用中心差分核对一遍
    const dU = (x: number): number => {
      if (x === 0) return 0;
      const s = 1 / Math.abs(x);
      return Math.exp(-s) * (Math.sin(s) - Math.cos(s)) * s * s * Math.sign(x);
    };
    for (const x of [0.4, 0.15, -0.09, 0.07]) if (Math.abs((U(x + 1e-6) - U(x - 1e-6)) / 2e-6 / dU(x) - 1) > 1e-4) throw new Error('p1：U′ 不对');

    // [极小点, 渐近稳定, E 是李雅普诺夫函数, 稳定, 附近总有别的平衡点]
    const bySampling = [true, true, true, true, true];
    const byStructure = [true, true, true, true, true];
    for (const n of [0, 1, 2]) {
      const top = 1 / (Math.PI / 4 + 2 * Math.PI * (n + 1)); // 窗口的半宽
      const xs = Array.from({ length: 4000 }, (_, i) => (top * (i + 1)) / 4001);
      // 取样
      if (xs.some((x) => U(x) < 0 || U(-x) < 0)) bySampling[0] = false;
      if (xs.some((x) => [0, 1e-9].some((v) => 0.5 * v * v + U(x) < 0))) bySampling[2] = false;
      const flips = xs.slice(1).filter((x, i) => x > top / 8 && dU(x) * dU(xs[i]) < 0);
      if (flips.length === 0) bySampling[4] = false;
      // 坑底：对 U′ 二分
      const s = 1 / top + Math.PI;
      const pit = bisect(dU, 1 / (s + 0.5), 1 / (s - 0.5));
      if (Math.abs(Math.tan(1 / pit) - 1) > 1e-6 || !(pit < top)) byStructure[4] = false;
      if (U(pit) < 0) byStructure[0] = byStructure[2] = false;
      // 从坑底、坑底旁边和 0 旁边出发，能量都低于坡顶
      const h = U(top);
      for (const [x0, v0] of [
        [pit, 0],
        [pit * 1.05, 0],
        [-pit * 0.97, 0.3 * Math.sqrt(2 * h)],
        [top / 50, 0.9 * Math.sqrt(2 * h)],
        [0, -0.9 * Math.sqrt(2 * h)],
      ]) {
        const E0 = 0.5 * v0 * v0 + U(x0);
        if (!(E0 < h && Math.abs(x0) < top && U(-top) === h)) byStructure[3] = false;
        let y = [x0, v0];
        let far = 0;
        let late = 0;
        const span = (40 * top) / Math.sqrt(2 * h);
        for (let k = 0; k < 400; k++) {
          y = rk4Vec((_, [x, v]) => [v, -dU(x)], 0, y, span / 400, 200);
          far = Math.max(far, Math.abs(y[0]));
          if (k >= 200) late = Math.max(late, Math.abs(y[0]));
        }
        if (!(far < top)) bySampling[3] = false;
        if (late > top / 20) bySampling[1] = false;
        if (E0 !== 0) byStructure[1] = false; // E 守恒，又在 0 处为零，E₀ ≠ 0 的解到不了 (0, 0)
      }
    }
    if (bySampling.some((b, i) => b !== byStructure[i])) throw new Error('p1：两种办法对不上 ' + bySampling + ' / ' + byStructure);
    const p1 = bySampling.flatMap((b, i) => (b ? [i + 1] : []));

    // p2
    const options: ((x: number[]) => number[])[] = [
      ([x, v]) => [v, -4 * x],
      ([x, v]) => [v, -4 * x - v],
      ([x, y]) => [y, x],
      ([, y]) => [0, -y],
    ];
    const chosen: number[] = [];
    options.forEach((f, k) => {
      const v = classify(f, [0, 0]);
      if (v.stable && !v.attracting) chosen.push(k + 1);
    });

    // p3
    const xyCoef = (c: number): number => {
      const V = ([x, y]: number[]): number => x * x + c * y * y;
      const f = ([x, y]: number[]): number[] => [-x + 2 * y, -x - y];
      return (vdot(V, f, [1, 1]) - vdot(V, f, [1, -1])) / 2;
    };
    const r3 = rootsOf(xyCoef, 0.0123, 10.0057, 4000);
    if (r3.length !== 1) throw new Error('p3：零点不唯一');

    // p4
    const ratios: number[] = [];
    for (const [m, kk] of [
      [100, 4000],
      [700, 900],
    ]) {
      const E = ([x, v]: number[]): number => 0.5 * m * v * v + 0.5 * kk * x * x;
      const f =
        (c: number, N: number) =>
        ([x, v]: number[]): number[] => [v, (-c * v - kk * x + N * v) / m];
      const at = [0.3, 0.7];
      const c = bisect((z) => vdot(E, f(z, 166), at), 1, 1000);
      const empty = vdot(E, f(c, 0), at);
      const c1 = bisect((z) => vdot(E, f(z, 700), at) - empty, 1, 5000);
      for (const st of [
        [1, -0.4],
        [-0.2, 1.3],
      ])
        if (Math.abs(vdot(E, f(c1, 700), st) - vdot(E, f(c, 0), st)) > 1e-4) throw new Error('p4：换一个状态就不一样');
      const left = (z: number, N: number): number => E(rk4Vec((_, y) => f(z, N)(y), 0, [0.1, 0], 1.5, 1500));
      const c1b = bisect((z) => left(z, 700) - left(c, 0), 750, 1000);
      if (Math.abs(c1b - c1) > 1e-3) throw new Error('p4：两种办法对不上');
      ratios.push(c1 / c);
    }
    if (Math.abs(ratios[0] - ratios[1]) > 1e-6) throw new Error('p4：和 m、k 有关');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: r3[0] },
      p4: { type: 'number', value: ratios[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
