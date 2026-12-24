// 独立验算 math.vector-calculus.potentials 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.potentials.ts
// 标量势一律按定义 U(P) = −∫_0^P F·dr 沿折线累加，再换一条弯的路核对路径无关；
// p2 的散度、旋度用小立方体的通量、小圆的环量求，再用雅可比矩阵核对；
// p3 的赤道半径由两条通到地心的水渠一样重来定，再从极点沿处处和合力垂直的曲线走到赤道核对；
// p4 按讲解的构造逐点数值积分出 A₁，χ 由 ∫(A₁ − A₂)·dr 沿两条路核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, circulationDensity, cross, dot, fluxDensity, integrate, jacobian, polylineSum, richardson, rk4, type Vec } from './math.vector-calculus._vc.ts';

const work = (F: (p: Vec) => Vec, r: (t: number) => Vec, t0 = 0, t1 = 1): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => dot(F(p), d)), 2000);
/** 从原点到 P：线段和一条弯的路各算一次 ∫F·dr，核对相等，返回线段上的值。 */
function lineIntegralChecked(F: (p: Vec) => Vec, P: Vec, label: string): number {
  const straight = work(F, (t) => P.map((v) => v * t));
  const curved = work(F, (t) => [P[0] * t, P[1] * t * t, P[2] * t ** 3]);
  if (Math.abs(straight - curved) > 1e-8) throw new Error(label + '：两条路的积分不同');
  return straight;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.potentials',
  notes: {
    p1: 'U(1, 2, 2) = −∫F·dr，从原点沿线段和沿 (t, 2t², 2t³) 各算一次核对。',
    p2: '取 B₀ = 1.5、g = 0.7，在三个点上求五个场的散度（小立方体的通量）和旋度（小圆环量），都为零的入选；再用雅可比矩阵核对。',
    p3: '取极点到地心为 1、g = 1；赤道半径 a 由「从地心到极点、到赤道，合力做的功相等」二分，再解 dr/dθ = −r F_θ/F_r，沿处处和合力垂直的曲线从极点走到赤道核对。',
    p4: 'A₁ 按讲解的式子（x₀ = y₀ = 0）逐点数值积分，核对 ∇ × A₁ = G；χ = ∫(A₁ − A₂)·dr 沿两条路核对。',
  },
  compute() {
    // p1
    const F1 = ([x, y, z]: Vec): Vec => [2 * x, 2 * y, 2 * z];
    const p1 = -lineIntegralChecked(F1, [1, 2, 2], 'p1');

    // p2
    const [B0, g] = [1.5, 0.7];
    const fields: ((p: Vec) => Vec)[] = [
      ([x]) => [0, 0, B0 + g * x],
      ([x, , z]) => [g * z, 0, B0 + g * x],
      ([x, , z]) => [-g * z, 0, B0 + g * x],
      ([, , z]) => [0, 0, B0 + g * z],
      ([x, y, z]) => [(-g * x) / 2, (-g * y) / 2, B0 + g * z],
    ];
    const p2: number[] = [];
    fields.forEach((F, i) => {
      let small = true;
      for (const q of [
        [0.3, -0.2, 0.5],
        [-0.4, 0.1, -0.6],
        [0, 0, 0],
      ]) {
        const parts = [fluxDensity(F, q), circulationDensity(F, q, [1, 0, 0]), circulationDensity(F, q, [0, 1, 0]), circulationDensity(F, q, [0, 0, 1])];
        const J = jacobian(F, q);
        const check = [J[0][0] + J[1][1] + J[2][2], J[2][1] - J[1][2], J[0][2] - J[2][0], J[1][0] - J[0][1]];
        if (parts.some((v, j) => Math.abs(v - check[j]) > 1e-6)) throw new Error('p2：两种算法不一致');
        if (parts.some((v) => Math.abs(v) > 1e-6)) small = false;
      }
      if (small) p2.push(i + 1);
    });

    // p3
    // 长度以极点到地心的距离为单位，g = 1；w2 是 ω²，原点附近的重力方向取零
    const total = (w2: number) => ([x, y, z]: Vec): Vec => {
      const r = Math.hypot(x, y, z) || 1;
      return [-x / r + w2 * x, -y / r + w2 * y, -z / r];
    };
    // 办法一：两条水渠。a 给定时 ω² = 1/(289a)，让从地心到极点、到赤道的功相等
    const wells = bisect((a) => work(total(1 / (289 * a)), (t) => [a * t, 0, 0]) - work(total(1 / (289 * a)), (t) => [0, 0, t]), 1, 1.01, 40);
    // 办法二：从极点出发，沿处处和合力垂直的曲线走到赤道，(θ, r)：dr/dθ = −r F_θ/F_r；调 ω² 使赤道处 ω²a = 1/289
    const equator = (w2: number): number =>
      rk4(
        ([th, R]) => {
          const [fx, , fz] = total(w2)([R * Math.sin(th), 0, R * Math.cos(th)]);
          const fr = fx * Math.sin(th) + fz * Math.cos(th);
          const fth = fx * Math.cos(th) - fz * Math.sin(th);
          return [1, (-R * fth) / fr];
        },
        [0, 1],
        Math.PI / 2 / 2000,
        2000,
      )[1];
    const w2 = bisect((w) => w * equator(w) - 1 / 289, 0.003, 0.004, 40);
    if (Math.abs(equator(w2) - wells) > 1e-9) throw new Error('p3：两种算法求出的赤道半径不同');
    const p3 = 6357 * (wells - 1);

    // p4
    const G = ([, ,]: Vec): Vec => [0, 0, 2];
    const A1 = ([x, y, z]: Vec): Vec => [
      0,
      integrate((t) => G([t, y, z])[2], 0, x),
      -integrate((t) => G([t, y, z])[1], 0, x) + integrate((s) => G([0, s, z])[0], 0, y),
    ];
    const Jc = jacobian(A1, [0.7, -0.4, 1.3]);
    const curlA1 = [Jc[2][1] - Jc[1][2], Jc[0][2] - Jc[2][0], Jc[1][0] - Jc[0][1]];
    if (Math.hypot(...curlA1.map((v, i) => v - G([0.7, -0.4, 1.3])[i])) > 1e-6) throw new Error('p4：A₁ 的旋度不等于 G');
    const A2 = (p: Vec): Vec => cross(G(p), p).map((v) => v / 2);
    const D = (p: Vec): Vec => A1(p).map((v, i) => v - A2(p)[i]);
    const p4 = lineIntegralChecked(D, [2, 3, 1], 'p4');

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
