// 独立验算 math.vector-calculus.parametric-surfaces 的 p1–p4（简单题、中等题），另核 p5 用到的几个数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.parametric-surfaces.ts
// p1 不用 ∬|r_u × r_v| 的公式：把曲面剖分成小三角形（参数网格每格切成两个），累加三角形面积，再做理查森外推。
// p2、p4 各用两种办法算，对不上就报错。p3 问的就是 r_s × r_φ，用中心差分求两个偏导数再叉乘。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, integrate, norm, partial, richardson, triangleSum, type Vec } from './math.vector-calculus._vc.ts';

const area = (r: (u: number, v: number) => Vec, u0: number, u1: number, v0: number, v1: number): number =>
  richardson((n) => triangleSum(r, u0, u1, v0, v1, n, (_p, a) => norm(a)), 200);

const close = (name: string, a: number, b: number, tol: number): void => {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两种办法对不上，${a} 和 ${b}`);
};

/** 空间里的平面多边形（顶点依次给出）的面积。 */
function polygonArea(vs: Vec[]): number {
  let s: Vec = [0, 0, 0];
  for (let i = 1; i + 1 < vs.length; i++) {
    const c = cross(vs[i].map((x, k) => x - vs[0][k]), vs[i + 1].map((x, k) => x - vs[0][k]));
    s = s.map((x, k) => x + c[k] / 2);
  }
  return norm(s);
}

const L = 12;
const W = 8;
const rad = (deg: number): number => (deg * Math.PI) / 180;

/** 两面坡：直接写出两块屋面的顶点求面积。 */
function gableFaces(deg: number): number {
  const h = (W / 2) * Math.tan(rad(deg));
  return (
    polygonArea([[0, 0, 0], [L, 0, 0], [L, W / 2, h], [0, W / 2, h]]) +
    polygonArea([[0, W, 0], [L, W, 0], [L, W / 2, h], [0, W / 2, h]])
  );
}
/** 四面坡：两块梯形、两块三角形。 */
function hipFaces(deg: number): number {
  const h = (W / 2) * Math.tan(rad(deg));
  const A: Vec = [W / 2, W / 2, h];
  const B: Vec = [L - W / 2, W / 2, h];
  return (
    polygonArea([[0, 0, 0], [L, 0, 0], B, A]) +
    polygonArea([[0, W, 0], [L, W, 0], B, A]) +
    polygonArea([[0, 0, 0], [0, W, 0], A]) +
    polygonArea([[L, 0, 0], [L, W, 0], B])
  );
}
/** 把屋面看成函数图像，在地基的格子中心用差分求坡度，累加 √(1+f_x²+f_y²)。 */
function graphArea(f: (p: Vec) => number): number {
  const nx = 601;
  const ny = 403;
  let s = 0;
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const p = [((i + 0.37) * L) / nx, ((j + 0.41) * W) / ny];
      s += Math.sqrt(1 + partial(f, p, 0, 1e-7) ** 2 + partial(f, p, 1, 1e-7) ** 2);
    }
  return (s * L * W) / (nx * ny);
}

function p2Options(): number[] {
  const gable = (deg: number): number => {
    const a = gableFaces(deg);
    close('p2 两面坡', a, graphArea(([, y]) => Math.min(y, W - y) * Math.tan(rad(deg))), 0.01);
    return a;
  };
  const hip = (deg: number): number => {
    const a = hipFaces(deg);
    close('p2 四面坡', a, graphArea(([x, y]) => Math.min(x, L - x, y, W - y) * Math.tan(rad(deg))), 0.01);
    return a;
  };
  const eq = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9 * Math.abs(b);
  const g = gable(30);
  const h = hip(30);
  const opts = [
    eq(h, g),
    h > g && !eq(h, g),
    eq(gable(45) / g, Math.sqrt(1.5)) && eq(hip(45) / h, Math.sqrt(1.5)),
    h < g && !eq(h, g),
    eq(gable(60) / g, 2) && eq(hip(60) / h, 2),
  ];
  return opts.flatMap((ok, i) => (ok ? [i + 1] : []));
}

function p4Remaining(): number {
  // 甲：窗在 xy 平面上的影子是半圆盘，极坐标下 r ≤ sin φ；内层积分 ∫ r/√(1−r²) dr = 1 − √(1−r²)，外层用数值积分。
  const window = integrate((phi) => 1 - Math.sqrt(1 - Math.sin(phi) ** 2), 0, Math.PI / 2);
  const a = 2 * Math.PI - 4 * window;
  // 乙：球面上 x 和绕 x 轴的方位角都等距取点时，每个点代表的面积一样；数没有落进两根圆柱的点。
  const n = 2000;
  let keep = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = (i + 0.5) / n;
      const y = Math.sqrt(1 - x * x) * Math.cos((2 * Math.PI * (j + 0.5)) / n);
      if (x * x + y * y > Math.abs(y)) keep++;
    }
  close('p4', a, (2 * Math.PI * keep) / (n * n), 0.005);
  return a;
}

/** p5：照题面的取点搭出折面，逐个三角形累加面积。 */
function lantern(m: number, n: number): number {
  const P = (k: number, j: number): Vec => {
    const t = (2 * Math.PI * (j + (k % 2) / 2)) / n;
    return [Math.cos(t), Math.sin(t), k / m];
  };
  const tri = (a: Vec, b: Vec, c: Vec): number => polygonArea([a, b, c]);
  let s = 0;
  for (let k = 0; k < m; k++)
    for (let j = 0; j < n; j++) {
      const o = k % 2; // 上一圆的第 j 点和下一圆正对它们中间的那一点
      s += tri(P(k, j), P(k, j + 1), P(k + 1, j + o));
      s += tri(P(k + 1, j), P(k + 1, j + 1), P(k, j + 1 - o));
    }
  return s;
}
function checkP5(): void {
  const S = (m: number, n: number): number => 2 * n * Math.sin(Math.PI / n) * Math.sqrt(1 + m * m * (1 - Math.cos(Math.PI / n)) ** 2);
  for (const [m, n] of [[1, 3], [4, 5], [7, 6], [36, 6], [50, 12]]) close(`p5 S(${m},${n})`, lantern(m, n), S(m, n), 1e-9 * S(m, n));
  close('p5 m=n', S(3000, 3000), 2 * Math.PI, 1e-4);
  close('p5 m=n²', S(1e6, 1e3), 31.6, 0.05);
  if (!(S(1e9, 1e3) > 1e4)) throw new Error('p5：m=n³ 时没有趋于无穷');
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.parametric-surfaces',
  notes: {
    p1: '参数网格 200×200、400×400 剖分成三角形，累加面积再外推（平面，剖分本身就是精确的）。',
    p2: '甲：写出每块屋面的顶点，用叉积求多边形面积。乙：屋面当函数图像，差分求坡度后在地基上累加。两种一致后逐个选项判。',
    p3: '在 (s, φ) = (2, 0) 处中心差分求 r_s、r_φ，再叉乘。',
    p4: '甲：影子上极坐标积分。乙：球面上等面积取 2000×2000 个点，数没有落进圆柱的。另照题面搭折面核 p5 的公式和三个极限。',
  },
  compute() {
    checkP5();
    const p1 = area((u, v) => [u + v, u - v, 2 * u], 0, 1, 0, 1);

    const cone = (s: number, phi: number): Vec => [s * Math.cos(phi), s * Math.sin(phi), s];
    const h = 1e-6;
    const rs = cone(2 + h, 0).map((x, i) => (x - cone(2 - h, 0)[i]) / (2 * h));
    const rphi = cone(2, h).map((x, i) => (x - cone(2, -h)[i]) / (2 * h));
    const p3 = cross(rs, rphi);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2Options() },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4Remaining() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
