// 独立验算 math.vector-calculus.greens-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.greens-theorem.ts
// p1、p3、p4 不用格林公式：沿边界逐段直接算曲线积分（折线求和加理查森外推），不化成区域上的二重积分。
// p1、p2 各用两种办法算，对不上就报错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, dot, integrate, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

const work = (F: (p: Vec) => Vec, r: (t: number) => Vec, t0 = 0, t1 = 1): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => dot(F(p), d)), 2000);
/** 依次走过的顶点围成的多边形边界上的 ∮F·dr。 */
const polygon = (F: (p: Vec) => Vec, vs: Vec[]): number =>
  vs.reduce((s, a, i) => {
    const b = vs[(i + 1) % vs.length];
    return s + work(F, (t) => a.map((ai, k) => ai + t * (b[k] - ai)));
  }, 0);

const close = (name: string, a: number, b: number, tol: number): void => {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两种办法对不上，${a} 和 ${b}`);
};

/** p1：地取 4×3 的长方形（12 亩），塘是边长 s 的正方形，照第二趟的走法把路接起来，沿路算 ∮x dy。 */
function secondTrip(s: number, ccw: boolean): Vec[] {
  const pond: Vec[] = ccw
    ? [[1, 1], [1 + s, 1], [1 + s, 1 + s], [1, 1 + s], [1, 1]]
    : [[1, 1], [1, 1 + s], [1 + s, 1 + s], [1 + s, 1], [1, 1]];
  return [[0, 0], ...pond, [0, 0], [4, 0], [4, 3], [0, 3]];
}
const shoelace = (vs: Vec[]): number => vs.reduce((t, a, i) => t + (a[0] * vs[(i + 1) % vs.length][1] - vs[(i + 1) % vs.length][0] * a[1]) / 2, 0);
function p1Net(): number {
  close('p1 外边', polygon(([x]) => [0, x], [[0, 0], [4, 0], [4, 3], [0, 3]]), 12, 1e-9);
  // 顺时针绕塘，读数不会超过 12，所以只能是逆时针
  for (const s of [0.1, 0.5, 1, 1.5]) if (shoelace(secondTrip(s, false)) >= 12) throw new Error('p1：顺时针也能超过 12');
  const s = bisect((t) => shoelace(secondTrip(t, true)) - 13, 0.01, 1.9);
  close('p1 读数', polygon(([x]) => [0, x], secondTrip(s, true)), 13, 1e-9);
  // 照正向走（绕塘顺时针）的读数应当就是净地
  const net = 12 - s * s;
  close('p1 净地', polygon(([x]) => [0, x], secondTrip(s, false)), net, 1e-9);
  return net;
}

/** p2：甲，整个圆盘一年添的冰等于从边上流走的冰。乙，从中心起一圈一圈往外累计冰流，不用整块的面积。 */
function p2Speed(): number {
  const a = 0.18;
  const R = 2e6;
  const H = 600;
  const v = (a * Math.PI * R * R) / (2 * Math.PI * R * H);
  const n = 200000;
  const dr = R / n;
  let out = 0; // 穿过半径 r 的圆的冰，立方米每年
  for (let i = 0; i < n; i++) out += a * 2 * Math.PI * (i + 0.5) * dr * dr;
  close('p2', v, out / (2 * Math.PI * R) / H, 1e-6);
  return v;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.greens-theorem',
  notes: {
    p1: '地取 4×3 的长方形，塘取正方形，照第二趟的走法接成一条闭折线。用多边形面积公式二分求塘多大时读数是 13，再沿折线直接累加 ∮x dy 核对；顺时针绕塘的读数总小于 12。',
    p2: '甲：整个圆盘一年添的冰除以边上的断面积。乙：从中心起按 20 万个圆环逐圈累计往外的冰流，再除以边上的断面积。',
    p3: '沿三角形三条边逆时针直接算 ∮xy dx + x² dy。',
    p4: '四条边上各用外法向，对 F·n 沿边做一元数值积分再相加。',
  },
  compute() {
    const p1 = Math.round(p1Net() * 1e9) / 1e9; // 二分的舍入误差去掉，答案是整数
    const p2 = p2Speed();
    const p3 = polygon(([x, y]) => [x * y, x * x], [[0, 0], [1, 0], [0, 1]]);
    const F4 = ([x, y]: Vec): Vec => [x * y * y, x * x * y];
    const p4 =
      integrate((y) => dot(F4([1, y]), [1, 0]), 0, 1) +
      integrate((y) => dot(F4([0, y]), [-1, 0]), 0, 1) +
      integrate((x) => dot(F4([x, 1]), [0, 1]), 0, 1) +
      integrate((x) => dot(F4([x, 0]), [0, -1]), 0, 1);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
