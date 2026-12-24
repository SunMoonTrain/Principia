// 独立验算 math.vector-calculus.surface-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.surface-integrals.ts
// 不用 ∬f|r_u × r_v| du dv 这类公式：把曲面剖分成小三角形，累加 f(重心)·面积或 F(重心)·有向面积向量，再做理查森外推。
// 有向面积向量的朝向由参数的先后决定，每题都核对过朝外（朝上）。p2、p3 各用两种办法算，对不上就报错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { dot, norm, richardson, triangleSum, type Vec } from './math.vector-calculus._vc.ts';

const close = (name: string, a: number, b: number, tol: number): void => {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两种办法对不上，${a} 和 ${b}`);
};

/** p2 甲：雨滴速度穿过平面筒口（单位正方形，法向朝着雨来的一侧）的通量。 */
function throughOpening(v: Vec, e1: Vec, e2: Vec): number {
  return Math.abs(triangleSum((s, t) => e1.map((x, i) => s * x + t * e2[i]), 0, 1, 0, 1, 4, (_p, a) => dot(v, a)));
}
/** p2 乙：空气里按格子撒雨滴，数一段时间里有多少滴穿过筒口，换算成每秒的雨量（密度取 1）。 */
function countDrops(v: Vec, e1: Vec, e2: Vec): number {
  const T = 1.7;
  const d = 0.03;
  const N = Math.ceil((T * norm(v) + 2) / d);
  // 解 p + v t = s e1 + q e2，即 s e1 + q e2 − t v = p
  const det = (a: Vec, b: Vec, c: Vec): number => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  const mv = v.map((x) => -x);
  const D = det(e1, e2, mv);
  let count = 0;
  for (let i = -N; i <= N; i++)
    for (let j = -N; j <= N; j++)
      for (let k = -N; k <= N; k++) {
        const p = [(i + 0.31) * d, (j + 0.47) * d, (k + 0.23) * d];
        const s = det(p, e2, mv) / D;
        if (s < 0 || s >= 1) continue;
        const q = det(e1, p, mv) / D;
        if (q < 0 || q >= 1) continue;
        const t = det(e1, e2, p) / D;
        if (t >= 0 && t < T) count++;
      }
  return (count * d ** 3) / T;
}
function p2Options(): number[] {
  const catchRain = (v: Vec, e1: Vec, e2: Vec): number => {
    const a = throughOpening(v, e1, e2);
    close('p2', a, countDrops(v, e1, e2), 0.03 * a);
    return a;
  };
  const eq = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;
  const flat: [Vec, Vec] = [[1, 0, 0], [0, 1, 0]];
  const calm = catchRain([0, 0, -1], ...flat);
  const u = Math.tan(Math.PI / 3);
  const slant: Vec = [u, 0, -1]; // 下落的速度仍是 1，和竖直方向成 60°
  const flat60 = catchRain(slant, ...flat);
  const upright60 = catchRain(slant, [0, 1, 0], [0, 0, 1]);
  // 正对着雨来的方向：筒口的两条边都和速度垂直
  const facing60 = catchRain(slant, [0, 1, 0], [1 / 2, 0, u / 2]);
  const sameForAll = [0.5, 1, 2, 3].every((w) => eq(catchRain([w, 0, -1], ...flat), calm));
  return [eq(flat60, calm / 2), sameForAll, upright60 < flat60, !sameForAll, eq(facing60, 2 * flat60)].flatMap((ok, i) => (ok ? [i + 1] : []));
}

/** p3 甲：迎面的表面剖分成小三角形累加 cos³θ·面积。乙：一根一根粒子算，在影子（圆盘）上等距撒粒子，每个粒子往后推的冲量正比于 cos²θ。 */
function p3Ratio(): number {
  const front = (r: (a: number, b: number) => Vec, u0: number, u1: number): number =>
    richardson((n) => triangleSum(r, u0, u1, 0, 2 * Math.PI, n, (_p, a) => {
      if (norm(a) === 0) return 0; // 极点处退化的三角形
      const c = Math.max(0, a[2] / norm(a));
      return c ** 3 * norm(a);
    }), 300);
  const sphere = front((th, ph) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)], 0, Math.PI / 2);
  const disk = front((s, ph) => [s * Math.cos(ph), s * Math.sin(ph), 1], 1e-9, 1);
  const n = 2000;
  let hits = 0;
  let push = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = -1 + (2 * (i + 0.5)) / n;
      const y = -1 + (2 * (j + 0.5)) / n;
      const rho2 = x * x + y * y;
      if (rho2 >= 1) continue;
      hits++; // 打在圆柱前底面上时 cos θ = 1，每个粒子推 1
      push += 1 - rho2; // 打在球面上时 cos²θ = 1 − ρ²
    }
  close('p3', sphere / disk, push / hits, 1e-4);
  return sphere / disk;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.surface-integrals',
  notes: {
    p1: '三角形用 A + u(B − A) + uv(C − B) 参数化，剖分成小三角形累加 z·面积（平面上剖分是精确的）。',
    p2: '甲：单位正方形的筒口剖分后累加 速度·有向面积。乙：空气里按格子撒雨滴，数一段时间里穿过筒口的有几滴。风速取 0、0.5、1、√3、2、3 倍下落速度，逐个选项判。',
    p3: '甲：迎面的半球面、圆盘剖分成小三角形累加 cos³θ·面积，求比。乙：在影子上等距撒粒子，逐个累加 1 − ρ²，除以粒子数。',
    p4: '半径 3 的上半球面 (θ, φ)，参数先 θ 后 φ 时朝外；累加 F·有向面积再外推。',
  },
  compute() {
    const A = [1, 0, 0];
    const B = [0, 1, 0];
    const C = [0, 0, 1];
    const tri = (u: number, v: number): Vec => A.map((a, i) => a + u * (B[i] - a) + u * v * (C[i] - B[i]));
    const p1 = richardson((n) => triangleSum(tri, 0, 1, 0, 1, n, (p, a) => p[2] * norm(a)), 100);

    const flux = (F: (p: Vec) => Vec, r: (u: number, v: number) => Vec, u0: number, u1: number, v0: number, v1: number): number =>
      richardson((n) => triangleSum(r, u0, u1, v0, v1, n, (p, a) => dot(F(p), a)), 200);

    const p2 = p2Options();
    const p3 = p3Ratio();

    const hemi = (th: number, phi: number): Vec => [3 * Math.sin(th) * Math.cos(phi), 3 * Math.sin(th) * Math.sin(phi), 3 * Math.cos(th)];
    if (triangleSum(hemi, 0.5, 0.6, 0, 0.1, 1, (p, a) => dot(p, a)) <= 0) throw new Error('p4：半球面的朝向不是朝外');
    const p4 = flux(() => [0, 0, 1], hemi, 0, Math.PI / 2, 0, 2 * Math.PI);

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
