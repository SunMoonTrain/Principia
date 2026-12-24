// 独立验算 math.calculus-of-variations.multivariable-functionals 的 p1–p4（简单题、中等题）。
// 偏导数、拉普拉斯算子都数值地求；二重积分用高斯-勒让德公式。最后一题不用欧拉-拉格朗日方程：
// 一是把 J 离散到网格上直接求极小（共轭梯度），二是在 x(1 − x)y(1 − y)·（二次多项式）里求极小（里茨法）。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.multivariable-functionals.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, derivative, integrate2, quadraticStationary, type Vec } from './math.calculus-of-variations._variational.ts';

type Field = (x: number, y: number) => number;

const dx = (f: Field) => (x: number, y: number): number => derivative((s) => f(x + s, y), 0);
const dy = (f: Field) => (x: number, y: number): number => derivative((s) => f(x, y + s), 0);
const laplacian = (f: Field, x: number, y: number): number => dx(dx(f))(x, y) + dy(dy(f))(x, y);

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.multivariable-functionals',
  notes: {
    p1: '取一轮圆月（边缘磨光滑，天空 20、最亮 150）当 g，在 48 × 48 的网格上求 Σ(Δ(u − g))² 的极小：u 在边上取 90，逐点松弛到收敛，读月亮最亮处的 u；另由 u = g + 70 算 220，并用数值的欧拉-拉格朗日方程核对 g + 70 的余项为零。',
    p2: '在 (0.3, 0.7)、(1.1, −0.4)、(−0.8, 0.5) 三点数值求拉普拉斯算子，三点都小于 10⁻⁶ 的才算满足方程：A、C、E。',
    p3: '一是对给定的 k₁/k₂，数值求 k₁u_xx + k₂u_yy 在 u = ln q 上几个点的余项，二分使它为零的比值，各点一致；二是不用 q：在网格上解 k₁u_xx + k₂u_yy = 0（中心一格保持 1，四周保持 0），k₁/k₂ = 1.31² 时量等温线和两轴的交点，长短之比和 1.31 相差不到 0.02。',
    p4: '一是在 64 × 64 的网格上把 J 离散成节点值的二次函数（梯度按离散的和直接写出），共轭梯度法求极小；二是里茨法，在 x(1 − x)y(1 − y)·（二次多项式）里求极小。两者核对；和 u = x(1 − x)y(1 − y)、u(½, ½) = 1/16 核对。',
  },
  compute() {
    // p1：g 是天空 20、月亮最亮 150 的光滑函数
    const moon: Field = (x, y) => 20 + 130 * Math.exp(-(((x - 0.5) ** 2 + (y - 0.5) ** 2) / 0.006));
    const M1 = 48;
    const g1 = Array.from({ length: M1 + 1 }, (_, i) => Array.from({ length: M1 + 1 }, (_, j) => (i % M1 === 0 || j % M1 === 0 ? 20 : moon(i / M1, j / M1))));
    const u1 = g1.map((row, i) => row.map((v, j) => (i % M1 === 0 || j % M1 === 0 ? 90 : v)));
    const omega = 2 / (1 + Math.sin(Math.PI / M1));
    for (let it = 0; it < 600; it++)
      for (let i = 1; i < M1; i++)
        for (let j = 1; j < M1; j++) {
          // 只变 u_ij，四条边上 (Δu − Δg)² 之和最小
          const best = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as const).reduce((s, [a, b]) => s + u1[i + a][j + b] + g1[i][j] - g1[i + a][j + b], 0) / 4;
          u1[i][j] += omega * (best - u1[i][j]);
        }
    const pasted: Field = (x, y) => moon(x, y) + 70;
    const F1 = (x: number, y: number, p: number, q: number): number => (p - dx(moon)(x, y)) ** 2 + (q - dy(moon)(x, y)) ** 2;
    const residual1 = (x: number, y: number): number => {
      const Fp: Field = (a, b) => derivative((s) => F1(a, b, dx(pasted)(a, b) + s, dy(pasted)(a, b)), 0);
      const Fq: Field = (a, b) => derivative((s) => F1(a, b, dx(pasted)(a, b), dy(pasted)(a, b) + s), 0);
      return -dx(Fp)(x, y) - dy(Fq)(x, y);
    };
    if (Math.abs(residual1(0.45, 0.52)) > 1e-3) throw new Error('p1 g + 70 不满足方程');
    const p1 = agree(agree(u1[M1 / 2][M1 / 2], pasted(0.5, 0.5), 'p1 两种算法', 1e-8), 220, 'p1 亮度');

    // p2
    const options: Field[] = [
      (x, y) => x ** 3 - 3 * x * y * y,
      (x, y) => x * x + y * y,
      (x, y) => Math.exp(x) * Math.cos(y),
      (x, _y) => Math.exp(x) * Math.sin(x),
      (x, y) => Math.log(x * x + y * y),
    ];
    const points: [number, number][] = [
      [0.3, 0.7],
      [1.1, -0.4],
      [-0.8, 0.5],
    ];
    const p2 = chosen(options.map((u) => points.every(([x, y]) => Math.abs(laplacian(u, x, y)) < 1e-6)));

    // p3：u = f(q)，q = x²/1.31² + y²
    const m = 1.31;
    const uLog: Field = (x, y) => Math.log((x * x) / (m * m) + y * y);
    const ratios = ([[0.7, 0.4], [1.2, -0.3], [-0.5, 0.9]] as const).map(([x, y]) => bisect((k) => k * dx(dx(uLog))(x, y) + dy(dy(uLog))(x, y), 1.2, 2.5));
    if (ratios.some((k) => Math.abs(k - ratios[0]) > 1e-5)) throw new Error('p3 各点的比值不一样');
    // 网格：[−1, 1]²，中心一格保持 1，四周保持 0。形状由方程自己定，离四周远处的等温线应当是 1.31 的椭圆
    const axisRatio = (k: number): number => {
      const N3 = 200;
      const c = N3 / 2;
      const T = Array.from({ length: N3 + 1 }, () => new Float64Array(N3 + 1));
      T[c][c] = 1;
      const w = 2 / (1 + Math.sin(Math.PI / N3));
      for (let it = 0; it < 1500; it++)
        for (let i = 1; i < N3; i++)
          for (let j = 1; j < N3; j++) {
            if (i === c && j === c) continue;
            T[i][j] += w * ((k * (T[i + 1][j] + T[i - 1][j]) + T[i][j + 1] + T[i][j - 1]) / (2 * k + 2) - T[i][j]);
          }
      // 短轴上第 12 格的温度，在长轴上第几格
      const level = T[c][c + 12];
      let i = c;
      while (T[i + 1][c] > level) i++;
      return (i - c + (T[i][c] - level) / (T[i][c] - T[i + 1][c])) / 12;
    };
    const measured = axisRatio(m * m);
    if (Math.abs(measured - m) > 0.02) throw new Error(`p3 网格上等温线的长短之比是 ${measured}`);
    const p3 = agree(ratios[0], m * m, 'p3 比值', 1e-5);

    // p4：f = −2x(1 − x) − 2y(1 − y)
    const f: Field = (x, y) => -2 * x * (1 - x) - 2 * y * (1 - y);
    const N = 64;
    const h = 1 / N;
    const n = N - 1;
    const idx = (i: number, j: number): number => (i - 1) * n + (j - 1);
    // J_h = Σ_边 (Δu)² + Σ_节点 2 f u h²；它的梯度是 2(4u − 四个邻点) + 2 f h²
    const apply = (u: Float64Array): Float64Array => {
      const out = new Float64Array(n * n);
      const at = (i: number, j: number): number => (i < 1 || j < 1 || i > n || j > n ? 0 : u[idx(i, j)]);
      for (let i = 1; i <= n; i++)
        for (let j = 1; j <= n; j++) out[idx(i, j)] = 2 * (4 * at(i, j) - at(i + 1, j) - at(i - 1, j) - at(i, j + 1) - at(i, j - 1));
      return out;
    };
    const b = new Float64Array(n * n);
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) b[idx(i, j)] = -2 * f(i * h, j * h) * h * h;
    const u = new Float64Array(n * n);
    let r = Float64Array.from(b);
    let p = Float64Array.from(r);
    let rr = r.reduce((s, v) => s + v * v, 0);
    for (let it = 0; it < 5000 && Math.sqrt(rr) > 1e-15; it++) {
      const Ap = apply(p);
      const alpha = rr / p.reduce((s, v, k) => s + v * Ap[k], 0);
      for (let k = 0; k < u.length; k++) {
        u[k] += alpha * p[k];
        r[k] -= alpha * Ap[k];
      }
      const rr2 = r.reduce((s, v) => s + v * v, 0);
      p = p.map((v, k) => r[k] + (rr2 / rr) * v);
      rr = rr2;
    }
    const grid = u[idx(N / 2, N / 2)];
    const bubble = (x: number, y: number): number => x * (1 - x) * y * (1 - y);
    const basis: Field[] = [() => 1, (x) => x, (_x, y) => y, (x) => x * x, (x, y) => x * y, (_x, y) => y * y];
    const shape = (c: Vec): Field => (x, y) => bubble(x, y) * basis.reduce((s, phi, k) => s + c[k] * phi(x, y), 0);
    const J4 = (c: Vec): number => {
      const s = shape(c);
      return integrate2((x, y) => dx(s)(x, y) ** 2 + dy(s)(x, y) ** 2 + 2 * f(x, y) * s(x, y), 0, 1, 0, 1, 4);
    };
    const ritz = shape(quadraticStationary(J4, basis.length))(0.5, 0.5);
    const p4 = agree(agree(grid, ritz, 'p4 两种算法', 1e-8), 1 / 16, 'p4 u(½, ½)');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
