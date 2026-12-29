// 独立验算 physics.condensed-matter.berry-phase 的 p1–p4（简单题、中等题）。
// 不套讲解的面积公式：p1 把偏振片逐片乘出来，p2 造实对称矩阵逐圈数记号，p3 逐步解中子的薛定谔方程，p4 沿光纤一小步一小步地搬偏振方向。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.berry-phase.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Complex = [number, number];
type Spinor = [Complex, Complex];
type Vec = [number, number, number];

const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const add = (a: Complex, b: Complex): Complex => [a[0] + b[0], a[1] + b[1]];
const inner = (a: Spinor, b: Spinor): Complex =>
  add(mul([a[0][0], -a[0][1]], b[0]), mul([a[1][0], -a[1][1]], b[1]));
const arg = (z: Complex) => Math.atan2(z[1], z[0]);
const TAU = 2 * Math.PI;

// ---------- p1 ----------
/** 线偏振，和水平夹 deg 度；两个分量是水平、竖直方向的电场。 */
const linear = (deg: number): Spinor => [
  [Math.cos((deg * Math.PI) / 180), 0],
  [Math.sin((deg * Math.PI) / 180), 0],
];
const circular: Spinor = [
  [Math.SQRT1_2, 0],
  [0, Math.SQRT1_2],
];

/** 依次穿过各片偏振片、最后一片回到原来的偏振：留下的振幅的相位（弧度，取绝对值）。 */
function leftover(states: Spinor[]): number {
  let amp: Complex = [1, 0];
  states.forEach((s, i) => {
    amp = mul(amp, inner(states[(i + 1) % states.length], s));
  });
  return Math.abs(arg(amp));
}

// ---------- p2 ----------
/** 二维实对称矩阵 [[x, y], [y, −x]] 上面一级的实本征矢，正负号由 flip 随手定。 */
function arrow(x: number, y: number, flip: boolean): [number, number] {
  // 从矩阵直接求核，不用半角公式：(H + r) 的一列就在上面一级里
  const r = Math.hypot(x, y);
  const col: [number, number] = x > 0 ? [x + r, y] : [y, r - x];
  const s = (flip ? -1 : 1) / Math.hypot(...col);
  return [col[0] * s, col[1] * s];
}

/** 绕以 (cx, cy) 为心、半径 1 的圈取 n 点，相邻两点乘出 n 个数。 */
function record(cx: number, cy: number, n: number, flips: number): number[] {
  const at = (i: number) => {
    const a = (TAU * (i % n)) / n;
    return arrow(cx + Math.cos(a), cy + Math.sin(a), ((flips >> (i % n)) & 1) === 1);
  };
  return Array.from({ length: n }, (_, i) => {
    const [p, q] = [at(i), at(i + 1)];
    return p[0] * q[0] + p[1] * q[1];
  });
}
const minuses = (row: number[]) => row.filter((v) => v < 0).length;

// ---------- p3 ----------
/** 自旋在磁场 field(s)（s 从 0 到 1，大小以 1 为单位）里走过，exp(−iπN b·σ ds) 逐步乘，返回末态。 */
function travel(start: Spinor, field: (s: number) => Vec, turns: number, steps: number): Spinor {
  let psi = start;
  for (let i = 0; i < steps; i++) {
    const b = field((i + 0.5) / steps);
    const size = Math.hypot(...b);
    const half = (Math.PI * turns * size) / steps;
    const [c, s] = [Math.cos(half), Math.sin(half) / size];
    const [x, y, z] = b;
    psi = [
      add(mul([c, -s * z], psi[0]), mul([-s * y, -s * x], psi[1])),
      add(mul([s * y, -s * x], psi[0]), mul([c, s * z], psi[1])),
    ];
  }
  return psi;
}

/** 横场扭一整圈、纵场是横场的 ratio 倍：两级各自带回的相位相减，扣掉按能量算的一份，折到 −180° 到 180°。 */
function extraTurn(ratio: number, turns: number): number {
  const field = (s: number): Vec => [Math.cos(TAU * s), Math.sin(TAU * s), ratio];
  const size = Math.hypot(1, ratio);
  // 开头磁场的方向在 xz 平面里，两个本征态直接由 (1 ± b·σ) 作用在 (1, 0) 上得到
  const ends = [1, -1].map((sign): Spinor => {
    const raw: [number, number] = [1 + (sign * ratio) / size, sign / size];
    const norm = Math.hypot(...raw);
    return [
      [raw[0] / norm, 0],
      [raw[1] / norm, 0],
    ];
  });
  const phases = ends.map((e) => {
    const amp = inner(e, travel(e, field, turns, 40000));
    check(Math.hypot(...amp) > 0.999, 'p3：走得够慢，漏掉的很少');
    return arg(amp);
  });
  const diff = phases[1] - phases[0] - TAU * turns * size;
  return (Math.atan2(Math.sin(diff), Math.cos(diff)) * 180) / Math.PI;
}

/** 把磁场的方向在球面上围出的帽子切成细条加起来。 */
function cap(ratio: number): number {
  const edge = Math.atan2(1, ratio);
  const n = 20000;
  let area = 0;
  for (let i = 0; i < n; i++) area += TAU * Math.sin(((i + 0.5) * edge) / n) * (edge / n);
  return area;
}

// ---------- p4 ----------
/** 光的方向绕轴一圈、和轴夹角的余弦是 p：每一小步让偏振跟着光的方向作同一个小转动，走完量它转了多少（弧度，−π 到 π）。 */
function carried(p: number): number {
  const q = Math.sqrt(1 - p * p);
  const n = 4000;
  const dir = (i: number): Vec => [q * Math.cos((TAU * i) / n), q * Math.sin((TAU * i) / n), p];
  const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const start: Vec = [0, 1, 0];
  let e = start;
  for (let i = 1; i <= n; i++) {
    // 光从 old 方向稍稍弯到 t 方向，偏振跟着作同一个小转动，不绕光的方向另转
    const [old, t] = [dir(i - 1), dir(i)];
    const c = dot(e, t) / (1 + dot(old, t));
    e = [e[0] - c * (old[0] + t[0]), e[1] - c * (old[1] + t[1]), e[2] - c * (old[2] + t[2])];
  }
  const t = dir(0);
  const side: Vec = [t[1] * start[2] - t[2] * start[1], t[2] * start[0] - t[0] * start[2], t[0] * start[1] - t[1] * start[0]];
  return Math.atan2(dot(e, side), dot(e, start));
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.berry-phase',
  notes: {
    p1: '不用球面上的面积：把每一片偏振片写成投影，振幅逐片乘起来，读最后的相位。（1）水平、45°、圆、水平是 π/4；换另一种圆偏振大小一样。（2）水平、60°、120°、水平是 cos60°·cos60°·cos120° = −1/8，相位 π。常见的错：忘了取一半得 0.5、2，都判错。',
    p2: '造一个 2×2 实对称矩阵，上面一级的正负号六个点随手定，64 种全试：围住相碰的点时，负数总是奇数个；没围住时总是偶数个。表里负数的个数是 3、6、1、0、2，所以 A、C。',
    p3: '照螺旋的磁场逐步解薛定谔方程，两级各走一遍，相位相减再扣掉按能量算的一份。B_z/B_1 取 0.75、1.5、3，β 的大小和把帽子切成细条加出来的面积逐一相等，斜率 1。0.75 时外推到无限慢是 144°。常见的错：斜率 1/2 得 72°，判错。',
    p4: '不用「转角等于面积」：让偏振沿光纤一小步一小步地跟着光的方向转，走完量它转了多少。p 从 0 到 1 扫一遍，和出发时垂直的有两处，p = 0.25、0.75。',
  },
  compute() {
    // ---------- p1 ----------
    const first = leftover([linear(0), linear(45), circular]) / Math.PI;
    const other: Spinor = [circular[0], [0, -Math.SQRT1_2]];
    agree(leftover([linear(0), linear(45), other]) / Math.PI, first, 'p1：换另一种圆偏振，大小一样');
    const second = leftover([linear(0), linear(60), linear(120)]) / Math.PI;

    // ---------- p2 ----------
    for (let flips = 0; flips < 64; flips++) {
      check(minuses(record(0, 0, 6, flips)) % 2 === 1, 'p2：围住相碰的点，负数是奇数个');
      check(minuses(record(3, 0, 6, flips)) % 2 === 0, 'p2：没有围住，负数是偶数个');
    }
    const table = [
      [0.97, -0.96, 0.98, 0.95, -0.97, -0.96],
      [-0.98, -0.95, -0.97, -0.96, -0.99, -0.97],
      [0.96, 0.98, 0.97, 0.99, 0.95, -0.96],
      [0.98, 0.97, 0.96, 0.97, 0.99, 0.96],
      [-0.95, 0.97, -0.98, 0.96, 0.97, 0.98],
    ];
    const p2 = chosen(table.map((row) => minuses(row) % 2 === 1));

    // ---------- p3 ----------
    // 误差和 1/圈数 成正比，走 200 圈、400 圈两次，外推到无限慢
    const slow = (ratio: number) => 2 * extraTurn(ratio, 400) - extraTurn(ratio, 200);
    const ratios = [0.75, 1.5, 3];
    const beta = ratios.map((r) => Math.abs(slow(r)));
    const area = ratios.map((r) => (cap(r) * 180) / Math.PI);
    const slope = (beta[0] - beta[2]) / (area[0] - area[2]);
    ratios.forEach((r, i) => agree(beta[i], area[i], `p3：B_z/B_1 = ${r}`, 0.05));

    // ---------- p4 ----------
    const dark: number[] = [];
    const grid = 400;
    let last = Math.cos(carried(0.5 / grid));
    check(last > 0.99, 'p4：压平时是亮的');
    for (let i = 1; i < grid; i++) {
      const p = (i + 0.5) / grid;
      const now = Math.cos(carried(p));
      if (Math.sign(now) !== Math.sign(last)) dark.push(bisectN((x) => Math.cos(carried(x)), p - 1 / grid, p, 30));
      last = now;
    }
    check(last > 0.99, 'p4：拉直时是亮的');

    return {
      p1: { type: 'tuple', value: [first, second] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [Math.round(slope * 1e4) / 1e4, Math.round(beta[0] * 10) / 10] },
      p4: { type: 'tuple', value: [dark.length, Math.round(dark[dark.length - 1] * 1e6) / 1e6] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
