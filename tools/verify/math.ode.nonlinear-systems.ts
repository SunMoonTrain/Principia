// 独立验算 math.ode.nonlinear-systems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.nonlinear-systems.ts
// 雅可比矩阵都用中心差分算；平衡点用牛顿法从格点出发找。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { eig2, jacobianFD, rk4Vec, solveLinear } from './math.ode._numeric.ts';

/** 从格点 [−3, 3]² 出发做牛顿迭代，收集 F = 0 的不同的解。 */
const equilibria = (F: (x: number[]) => number[]): number[][] => {
  const found: number[][] = [];
  for (let i = 0; i <= 24; i++)
    for (let j = 0; j <= 24; j++) {
      let x = [-3 + 0.25 * i + 0.013, -3 + 0.25 * j - 0.007];
      for (let k = 0; k < 60; k++) {
        const J = jacobianFD(F, x);
        const step = solveLinear(J, F(x));
        if (!step.every(Number.isFinite)) break;
        x = x.map((v, m) => v - step[m]);
      }
      if (F(x).every((v) => Math.abs(v) < 1e-12) && !found.some((p) => Math.hypot(p[0] - x[0], p[1] - x[1]) < 1e-6)) found.push(x);
    }
  return found;
};

export const verification: Verification = {
  lesson: 'math.ode.nonlinear-systems',
  notes: {
    p1: '从 [−3, 3]² 上 625 个格点出发做牛顿迭代，数 F = 0 的不同的解。',
    p2:
      '对五组 (a, b)，在 (1, 0) 和 (0, 1) 处中心差分求雅可比矩阵，看特征值的实部是不是都为负。再按定义查一遍：从这两点旁边 10⁻³ 处（另一种不为零）积分到 t = 400，看回不回来。' +
      '两种办法要一致。另外对选中的取值，核对两种都为正的平衡点是鞍点。',
    p3: '在 (1, 1) 处对右边做中心差分，得雅可比矩阵 J，解 det(J − λI) = 0。',
    p4: '在 (1, 0) 处中心差分求雅可比矩阵，解 det(J − λI) = 0 得 ±iω；再从 (1.001, 0) 积分量小振动的周期 P，核对 2π/P 和 ω 只差振幅带来的 10⁻⁵ 量级。',
  },
  compute() {
    // p1
    const p1 = equilibria(([x, y]) => [x - x ** 3, -y]).length;

    // p2
    const pairs = [
      [3 / 2, 3 / 2],
      [3, 6 / 5],
      [1 / 2, 1 / 2],
      [1 / 2, 4],
      [2, 2 / 3],
    ];
    const chosen: number[] = [];
    pairs.forEach(([a, b], k) => {
      const F = ([x, y]: number[]): number[] => [x * (1 - x - a * y), y * (1 - y - b * x)];
      const ends = [
        [1, 0],
        [0, 1],
      ];
      const byEigen = ends.every((e) => eig2(jacobianFD(F, e)).every((v) => v.re < -1e-6));
      const d = 1e-3;
      const byOrbit = ends.every((e) => {
        const Y = rk4Vec((_, u) => F(u), 0, [e[0] === 1 ? 1 - d : d, e[1] === 1 ? 1 - d : d], 400, 40_000);
        return Math.hypot(Y[0] - e[0], Y[1] - e[1]) < 1e-6;
      });
      if (byEigen !== byOrbit) throw new Error('p2：两种办法对不上，选项 ' + (k + 1));
      if (!byEigen) return;
      chosen.push(k + 1);
      const mid = equilibria(F).filter((p) => p[0] > 1e-6 && p[1] > 1e-6);
      const ev = mid.length === 1 ? eig2(jacobianFD(F, mid[0])).map((v) => v.re) : [];
      if (!(ev.length === 2 && ev[0] < 0 && ev[1] > 0)) throw new Error('p2：共存的平衡点不是鞍点');
    });

    // p6（难题，顺带核对）：沿闭轨转一圈，x、y 的平均数是 (c + h)/d 和 (a − h)/b
    for (const h of [0.1, 0.4]) {
      const [a, b, c, dd] = [1, 0.5, 0.7, 0.3];
      const F = (_: number, [x, y]: number[]): number[] => [x * (a - h - b * y), y * (-c - h + dd * x), x, y];
      const y0 = (a - h) / b;
      const x0 = (1.8 * (c + h)) / dd;
      const s = 1e-3;
      let Y = [x0, y0, 0, 0];
      let t = 0;
      let left = false;
      for (; t < 200; t += s) {
        const Z = rk4Vec(F, 0, Y, s, 1);
        if (Y[1] < y0) left = true;
        if (left && Y[1] < y0 && Z[1] >= y0 && Z[0] > (c + h) / dd) {
          const w = (y0 - Y[1]) / (Z[1] - Y[1]);
          const T = t + w * s;
          const mx = (Y[2] + w * (Z[2] - Y[2])) / T;
          const my = (Y[3] + w * (Z[3] - Y[3])) / T;
          if (Math.abs(mx - (c + h) / dd) > 1e-3 || Math.abs(my - y0) > 1e-3) throw new Error('p6：平均数对不上');
          break;
        }
        Y = Z;
      }
      if (t >= 200) throw new Error('p6：没有转满一圈');
    }

    // p3
    const J = jacobianFD(([x, y]) => [x * x - y, x - y], [1, 1]);
    const ev = eig2(J);
    if (ev.some((e) => e.im !== 0)) throw new Error('p3：特征值不是实数');

    // p4
    const J4 = jacobianFD(([x, v]) => [v, x - x ** 3], [1, 0]);
    const ev4 = eig2(J4);
    const omega = Math.abs(ev4[0].im);
    if (Math.abs(ev4[0].re) > 1e-8) throw new Error('p4：特征值不是纯虚数');
    {
      // 小振动的周期：v 由负变正的两次时刻之差
      const F = (_: number, [x, v]: number[]): number[] => [v, x - x ** 3];
      const h = 1e-3;
      let Y = [1.001, 0];
      const ups: number[] = [];
      for (let k = 1; ups.length < 2 && k < 100_000; k++) {
        const Y0 = Y;
        Y = rk4Vec(F, 0, Y0, h, 1);
        if (Y0[1] < 0 && Y[1] >= 0) ups.push((k - 1) * h + (h * -Y0[1]) / (Y[1] - Y0[1]));
      }
      const P = ups[1] - ups[0];
      if (Math.abs((2 * Math.PI) / P - omega) > 1e-4) throw new Error('p4：小振动的周期和 ω 对不上');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'set', value: ev.map((e) => e.re) },
      p4: { type: 'number', value: omega },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
