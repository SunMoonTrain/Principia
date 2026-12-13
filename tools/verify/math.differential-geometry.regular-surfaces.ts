// 独立验算 math.differential-geometry.regular-surfaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.regular-surfaces.ts
//
// p1 逐项判：等值面在集合上抽样，看 |∇f| 的最小值是不是离 0 远；函数图像直接是正则曲面（r_x × r_y 的 z 分量是 1）；
//    不是的两项，在可疑的点上找出落在集合里的几条曲线，看它们的速度张不张成一个平面（三条线性无关就不是）。
// p2 用牛顿法从格点出发求 ∇f = 0 的点，去重后算 f 的值。
// p3 中心差分求 r_u、r_v，叉乘、单位化，取 z 分量为正的一个。
// p4 在 z = 10（100 m 处，单位 10 m）那一圈上取一点，数值求 ∇f，直线和平面的夹角 = arcsin(|∇f·e_z| / |∇f|)。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, grad, newton, norm, type Vec } from './math.vector-calculus._vc.ts';

const det3 = (a: Vec, b: Vec, c: Vec): number =>
  a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);

/** 曲线 γ 在 t = 0 处的右导数（数值）。 */
const rightVelocity = (g: (t: number) => Vec, h = 1e-7): Vec => g(h).map((x, i) => (x - g(0)[i]) / h);

/** 等值面 f = c 上抽样（在给定参数化下取点），返回 |∇f| 的最小值。 */
function minGradOn(f: (p: Vec) => number, pts: Vec[]): number {
  return Math.min(...pts.map((p) => norm(grad(f, p))));
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.regular-surfaces',
  notes: {
    p1:
      'A：原点处三条坐标轴都在集合里，速度 (1,0,0)、(0,1,0)、(0,0,1) 线性无关，不是。'
      + 'B：函数图像，r_x × r_y = (−y, −x, 1) ≠ 0，是。'
      + 'C：圆柱面上抽 3600 个点，|∇f| 最小是 2，是。'
      + 'D：原点处沿 (t,0,t)、(−t,0,t)（t ≥ 0）和 (0,t,0) 的右导数 (1,0,1)、(−1,0,1)、(0,1,0) 线性无关，不是。'
      + 'E：曲面上按 (ρ cos φ, ρ sin φ, z)、ρ = √(1 − z⁴) 抽点，|∇f| 的最小值离 0 远，是。',
    p2: '在 [−3,3]³ 的格点上起牛顿法解 ∇f = 0，去重得 (0,0,±1)，算 f。',
    p3: '(u, v) = (π/2, 1) 处中心差分求 r_u、r_v，叉乘单位化，取 z 分量为正的方向。',
    p4: '取 (√50, 0, 10)，数值梯度，夹角 = arcsin(|n_z| / |n|)，换成度。',
  },
  compute() {
    // ---- p1 ----
    const regular: boolean[] = [];

    // A. xyz = 0：原点处三条坐标轴
    {
      const vs = [
        rightVelocity((t) => [t, 0, 0]),
        rightVelocity((t) => [0, t, 0]),
        rightVelocity((t) => [0, 0, t]),
      ];
      const onSet = [(t: number) => [t, 0, 0], (t: number) => [0, t, 0], (t: number) => [0, 0, t]].every((g) =>
        [-1, -0.3, 0.5, 2].every((t) => Math.abs(g(t)[0] * g(t)[1] * g(t)[2]) < 1e-12),
      );
      regular.push(!(onSet && Math.abs(det3(vs[0], vs[1], vs[2])) > 0.5));
    }

    // B. z = xy：函数图像
    {
      let minCross = Infinity;
      for (let i = -20; i <= 20; i++)
        for (let j = -20; j <= 20; j++) {
          const x = i / 4;
          const y = j / 4;
          minCross = Math.min(minCross, norm(cross([1, 0, y], [0, 1, x])));
        }
      regular.push(minCross >= 1 - 1e-12);
    }

    // C. x² + y² = 1
    {
      const f = (p: Vec) => p[0] ** 2 + p[1] ** 2;
      const pts: Vec[] = [];
      for (let k = 0; k < 3600; k++) {
        const phi = (2 * Math.PI * k) / 3600;
        pts.push([Math.cos(phi), Math.sin(phi), -5 + (10 * (k % 37)) / 36]);
      }
      regular.push(minGradOn(f, pts) > 1.9);
    }

    // D. z = |x|：原点处三条（单侧）曲线
    {
      const g1 = (t: number): Vec => [t, 0, t];
      const g2 = (t: number): Vec => [-t, 0, t];
      const g3 = (t: number): Vec => [0, t, 0];
      const onSet = [g1, g2, g3].every((g) => [0, 0.1, 1].every((t) => Math.abs(g(t)[2] - Math.abs(g(t)[0])) < 1e-12));
      const d = det3(rightVelocity(g1), rightVelocity(g2), rightVelocity(g3));
      regular.push(!(onSet && Math.abs(d) > 0.5));
    }

    // E. x² + y² + z⁴ = 1
    {
      const f = (p: Vec) => p[0] ** 2 + p[1] ** 2 + p[2] ** 4;
      const pts: Vec[] = [];
      for (let i = 0; i <= 400; i++) {
        const z = -1 + (2 * i) / 400;
        const rho = Math.sqrt(Math.max(0, 1 - z ** 4));
        for (let k = 0; k < 24; k++) {
          const phi = (2 * Math.PI * k) / 24;
          pts.push([rho * Math.cos(phi), rho * Math.sin(phi), z]);
        }
      }
      regular.push(minGradOn(f, pts) > 0.5);
    }
    const p1 = regular.flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---- p2 ----
    const f2 = (p: Vec) => p[0] ** 2 + p[1] ** 2 + p[2] ** 3 - 3 * p[2];
    const crit: Vec[] = [];
    for (let i = -3; i <= 3; i++)
      for (let j = -3; j <= 3; j++)
        for (let k = -3; k <= 3; k++) {
          const x = newton((p) => grad(f2, p), [i + 0.1, j - 0.1, k + 0.17]);
          if (x.some((c) => !Number.isFinite(c))) continue;
          if (norm(grad(f2, x)) > 1e-6) continue;
          if (!crit.some((q) => norm(q.map((c, m) => c - x[m])) < 1e-4)) crit.push(x);
        }
    const p2 = [...new Set(crit.map((q) => Math.round(f2(q) * 1e6) / 1e6))].sort((a, b) => a - b);

    // ---- p3 ----
    const r3 = (u: number, v: number): Vec => [v * Math.cos(u), v * Math.sin(u), u / 2];
    const h = 1e-6;
    const u0 = Math.PI / 2;
    const v0 = 1;
    const ru = r3(u0 + h, v0).map((x, i) => (x - r3(u0 - h, v0)[i]) / (2 * h));
    const rv = r3(u0, v0 + h).map((x, i) => (x - r3(u0, v0 - h)[i]) / (2 * h));
    let n3 = cross(ru, rv);
    n3 = n3.map((c) => c / norm(n3));
    if (n3[2] < 0) n3 = n3.map((c) => -c);
    const p3 = n3.map((c) => (Math.abs(c) < 1e-9 ? 0 : c));

    // ---- p4 ----
    const f4 = (p: Vec) => p[0] ** 2 + p[1] ** 2 - p[2] ** 2 / 4;
    const z4 = 100 / 10;
    const pt: Vec = [Math.sqrt(25 + z4 ** 2 / 4), 0, z4];
    const n4 = grad(f4, pt);
    const p4 = (Math.asin(Math.abs(n4[2]) / norm(n4)) * 180) / Math.PI;

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
