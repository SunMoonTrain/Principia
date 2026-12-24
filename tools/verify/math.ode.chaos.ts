// 独立验算 math.ode.chaos 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.chaos.ts
// 平衡点用牛顿法求，雅可比矩阵用中心差分算。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, det, eig2, jacobianFD, rk4Vec, solveLinear } from './math.ode._numeric.ts';

const lorenz =
  (sigma: number, rho: number, beta: number) =>
  ([x, y, z]: number[]): number[] => [sigma * (y - x), x * (rho - z) - y, x * y - beta * z];

/** 牛顿法求 F = 0，从 x0 出发。 */
const newton = (F: (x: number[]) => number[], x0: number[]): number[] => {
  let x = x0;
  for (let k = 0; k < 100; k++) {
    const step = solveLinear(jacobianFD(F, x), F(x));
    x = x.map((v, i) => v - step[i]);
  }
  if (F(x).some((v) => Math.abs(v) > 1e-10)) throw new Error('牛顿法没收敛');
  return x;
};

type Field = (t: number, Y: number[]) => number[];

/** 最大李雅普诺夫指数：两个解从相距 10⁻⁸ 处出发，每隔 1 个时间单位量一次距离，再拉回 10⁻⁸。 */
const lyapunov = (F: Field, start: number[], warm: number, n: number): number => {
  const d0 = 1e-8;
  let Y = rk4Vec(F, 0, start, warm, warm * 400);
  let Z = Y.map((v, i) => (i === 0 ? v + d0 : v));
  let sum = 0;
  for (let k = 0; k < n; k++) {
    const t = warm + k;
    Y = rk4Vec(F, t, Y, t + 1, 400);
    Z = rk4Vec(F, t, Z, t + 1, 400);
    const d = Math.hypot(...Z.map((v, i) => v - Y[i]));
    if (!Number.isFinite(d) || d === 0) return NaN;
    sum += Math.log(d / d0);
    Z = Y.map((v, i) => v + ((Z[i] - v) * d0) / d);
  }
  return sum / n;
};

/** 特征多项式 λ³ + a₂λ² + a₁λ + a₀ 的系数。 */
const cubicOf = (J: number[][]): number[] => {
  const minor = (i: number, j: number): number => J[i][i] * J[j][j] - J[i][j] * J[j][i];
  return [-(J[0][0] + J[1][1] + J[2][2]), minor(0, 1) + minor(0, 2) + minor(1, 2), -det(J)];
};

export const verification: Verification = {
  lesson: 'math.ode.chaos',
  notes: {
    p1:
      '五种改法各写成一阶方程组，照定理的条件查：两个未知函数、右边不含 t（换时刻代几个点看变不变）、从格点出发的牛顿法找到的平衡点只有有限个。' +
      '再对选中的两个算最大李雅普诺夫指数，核对不为正；改之前的方程核对为正（它真的混沌）。解答里说选项 C 数值上不乱、选项 E 停到 x = 10，也顺带算过。',
    p2: 'ρ 等于水流的升数。牛顿法求 C₊ 的 x，对水流二分，使 x 是 2 升时的 2 倍，σ、β 取三组。再在 β = 1 时从别的点出发积分到 t = 200，量 ρ = 2 和所得的 ρ 两种情形稳定后的 |x|，核对正好 2 倍。',
    p3:
      '在 C₊ 处中心差分求雅可比矩阵，得特征多项式，先核对和题面给的一样。对 ρ 二分，求最大的实部过零的地方（三次方程用二分求实根，剩下的解二次方程）。' +
      '另一种办法：对 a₂a₁ − a₀ 二分（它为零时有一对纯虚根）。解答里 ρ = 20 和 24.5 时解的去向，也顺带积分过。',
    p4: '一天一天地算：差别每天乘 2^(1/4)，记下 0.000127 在第 52 天长到多大；n 从 1 往上试，找第一个使 10⁻ⁿ 到第 365 天还不超过它的。再用对数直接算一遍。',
  },
  compute() {
    // p1：x″ − 5(1 − x²)x′ + x = g(t)
    const circuit =
      (g: (t: number) => number): Field =>
      (t, [x, v]) => [v, 5 * (1 - x * x) * v - x + g(t)];
    const eqs: { F: Field; start: number[] }[] = [
      { F: circuit((t) => 5 * Math.cos(2 * 2.466 * t)), start: [1, 0] },
      { F: circuit(() => 0), start: [1, 0] },
      { F: circuit((t) => 0.005 * Math.cos(2.466 * t)), start: [1, 0] },
      { F: (_, [x, v, y, w]) => [v, 5 * (1 - x * x) * v - x + y, w, 5 * (1 - y * y) * w - 2 * y + x], start: [1, 0, 0.5, 0] },
      { F: circuit(() => 10), start: [1, 0] },
    ];
    const lam0 = lyapunov(circuit((t) => 5 * Math.cos(2.466 * t)), [1, 0], 300, 3000);
    if (!(lam0 > 0.05)) throw new Error('p1：原来的方程没算出混沌，指数 ' + lam0);
    if (lyapunov(eqs[2].F, [1, 0], 200, 1000) > 0.01) throw new Error('p1：很弱的电压也算出了混沌，和解答说的不一样');
    const p1: number[] = [];
    eqs.forEach(({ F, start }, k) => {
      const planar = start.length === 2;
      const probe = start.map((v, i) => v + 0.37 * (i + 1));
      const autonomous = [0.3, 1.1, 2.9].every((t) => F(t, probe).every((v, i) => v === F(0, probe)[i]));
      if (!planar || !autonomous) return;
      const found: number[][] = [];
      for (let i = 0; i <= 20; i++)
        for (let j = 0; j <= 20; j++) {
          let x = [-4 + 0.4 * i + 0.013, -4 + 0.4 * j - 0.007];
          for (let n = 0; n < 80; n++) {
            const step = solveLinear(jacobianFD((z) => F(0, z), x), F(0, x));
            if (!step.every(Number.isFinite)) break;
            x = x.map((v, m) => v - step[m]);
          }
          if (F(0, x).every((v) => Math.abs(v) < 1e-10) && !found.some((p) => Math.hypot(p[0] - x[0], p[1] - x[1]) < 1e-5)) found.push(x);
        }
      if (found.length === 0 || found.length > 10) throw new Error('p1：平衡点的个数不对，选项 ' + (k + 1));
      if (lyapunov(F, start, 100, 400) > 0.01) throw new Error('p1：选中的方程算出正的指数');
      p1.push(k + 1);
    });
    {
      const end = rk4Vec(eqs[4].F, 0, [1, 0], 3000, 1_500_000);
      if (Math.hypot(end[0] - 10, end[1]) > 0.02) throw new Error('p1：恒定的电压下没有停到 x = 10');
    }

    // p2
    const speed = (rho: number, sigma: number, beta: number): number => {
      const C = newton(lorenz(sigma, rho, beta), [10, 10, rho]);
      if (!(C[0] > 1e-6)) throw new Error('p2：牛顿法没有落到 C₊');
      return C[0];
    };
    const flows = [
      [10, 1],
      [10, 8 / 3],
      [4, 2],
    ].map(([s, b]) => bisect((q) => speed(q, s, b) - 2 * speed(2, s, b), 1.5, 40));
    if (flows.some((q) => Math.abs(q - flows[0]) > 1e-7)) throw new Error('p2：答案和 σ、β 有关');
    const settle = (rho: number): number => Math.abs(rk4Vec((_, Y) => lorenz(10, rho, 1)(Y), 0, [0.5, 0.1, 0.2], 200, 100_000)[0]);
    if (Math.abs(settle(flows[0]) / settle(2) - 2) > 1e-6) throw new Error('p2：积分得到的转速不是 2 倍');

    // p3
    const coef = (rho: number): number[] => {
      const x = Math.sqrt((8 / 3) * (rho - 1));
      return cubicOf(jacobianFD(lorenz(10, rho, 8 / 3), newton(lorenz(10, rho, 8 / 3), [x + 0.1, x - 0.1, rho])));
    };
    for (const rho of [5, 28]) {
      const given = [41 / 3, (8 / 3) * (rho + 10), (160 / 3) * (rho - 1)];
      if (coef(rho).some((c, i) => Math.abs(c - given[i]) > 1e-5)) throw new Error('p3：特征多项式和题面不一样');
    }
    const maxRe = (rho: number): number => {
      const [a2, a1, a0] = coef(rho);
      const real = bisect((l) => l ** 3 + a2 * l * l + a1 * l + a0, -40, 0);
      const e2 = eig2([
        [0, 1],
        [-(a1 + real * (a2 + real)), -(a2 + real)],
      ]);
      return Math.max(real, ...e2.map((e) => e.re));
    };
    for (const rho of [1.1, 1.5, 5, 10, 15, 20, 24]) if (!(maxRe(rho) < 0)) throw new Error('p3：界线以下就有不为负的实部');
    const p3 = bisect(maxRe, 20, 28);
    const p3b = bisect((rho) => {
      const [a2, a1, a0] = coef(rho);
      return a2 * a1 - a0;
    }, 20, 28);
    if (Math.abs(p3 - p3b) > 1e-4) throw new Error('p3：两种办法对不上');
    // 解答说：ρ = 20 时五个初值都是开头换一次边，然后停到 C₊ 或 C₋；ρ = 24.5 时它们一直乱绕，从 C± 旁边出发才停下
    const follow = (rho: number, st: number[], T: number): { gap: number; flips: number[] } => {
      let Y = st;
      const flips: number[] = []; // x 变号的时刻
      for (let k = 0; k < T * 20; k++) {
        const Z = rk4Vec((_, u) => lorenz(10, rho, 8 / 3)(u), 0, Y, 0.05, 15);
        if (Z[0] * Y[0] < 0) flips.push(k / 20);
        Y = Z;
      }
      const c = Math.sign(Y[0]) * Math.sqrt((8 / 3) * (rho - 1));
      return { gap: Math.hypot(Y[0] - c, Y[1] - c, Y[2] - rho + 1), flips };
    };
    for (const st of [
      [1, 1, 1],
      [5, -3, 20],
      [-10, 4, 30],
      [0.1, 0, 0],
      [15, 15, 5],
    ]) {
      const calm = follow(20, st, 200);
      if (calm.gap > 1e-3) throw new Error('p3：ρ = 20 时没有停到 C±');
      if (calm.flips.length !== 1 || calm.flips[0] > 1) throw new Error('p3：ρ = 20 时不是开头换一次边');
      if (!(follow(24.5, st, 1000).flips.filter((t) => t > 900).length > 20)) throw new Error('p3：ρ = 24.5 时没有一直乱绕');
    }
    for (const s of [1, -1]) {
      const c = s * Math.sqrt((8 / 3) * 23.5);
      const near = follow(24.5, [c + 0.5, c, 23.5], 2000);
      if (near.gap > 1e-3 || near.flips.length > 0) throw new Error('p3：ρ = 24.5 时从 C± 旁边出发没有停下');
    }

    // p4
    const grow = (d0: number, days: number): number => {
      let d = d0;
      for (let i = 0; i < days; i++) d *= 2 ** 0.25;
      return d;
    };
    const lost = grow(0.506127 - 0.506, 52);
    let p4 = 1;
    while (grow(10 ** -p4, 365) > lost) p4++;
    if (p4 !== Math.ceil(-Math.log10(0.000127) + ((365 - 52) / 4) * Math.log10(2))) throw new Error('p4：两种办法对不上');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: flows[0] },
      p3: { type: 'number', value: p3b },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
