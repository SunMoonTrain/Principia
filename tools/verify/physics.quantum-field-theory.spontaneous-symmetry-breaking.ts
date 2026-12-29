// 独立验算 physics.quantum-field-theory.spontaneous-symmetry-breaking 的 p1–p4（简单题、中等题）。
// 第 1 题不数「动得了谷底的转法」：把三支箭头的三种转法写成矩阵，直接排出规范场的质量平方矩阵，
//   再排出标量场在谷底的二阶导数矩阵，数本征值是 0 的有几个；第二个标量场的势里放一项 (Φ·Χ)²，让两支箭头不共线。
// 第 2 题（1）给势能添上偏爱平面的一项，数值找最低点、数值求二阶导数，数本征值是 0 的有几个；
//   再换一种办法：逐一试三种转法，先看哪几种不改动势能，再看其中哪几种挪得动最低点。
//   （2）在两边各用数值找最低点、数值求二阶导数，不用「√2 倍」；再沿径向扫一遍势能，由谷底附近的小振动周期核一次。
// 第 3 题先由 π 定比例系数，再对分解出奇异夸克的质量，η 按三种夸克的机会取平均；
// 第 4 题把墙的剖面 h(x) 用龙格–库塔法解出来，梯度能和势能沿 x 直接积分，不用面密度的公式。
//   前两问取对数、四舍五入到整数。再用张力的式子 ∫√(2V)dh 数值积分核一次。
//   第 (3) 问不用「正比于 v 的立方」：每个 v 重新解一次墙，对分到墙和物质一样重。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.spontaneous-symmetry-breaking.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type Vec = number[];
type Mat = number[][];

const dot = (a: Vec, b: Vec): number => a.reduce((s, v, i) => s + v * b[i]!, 0);
const apply = (m: Mat, v: Vec): Vec => m.map((row) => dot(row, v));

/** 实对称矩阵的本征值，雅可比法。 */
function eigenvalues(input: Mat): Vec {
  const m = input.map((row) => [...row]);
  const n = m.length;
  for (let sweep = 0; sweep < 100; sweep++) {
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(m[p]![q]!) < 1e-15) continue;
        const theta = 0.5 * Math.atan2(2 * m[p]![q]!, m[q]![q]! - m[p]![p]!);
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        for (let k = 0; k < n; k++) {
          const a = m[k]![p]!;
          const b = m[k]![q]!;
          m[k]![p] = c * a - s * b;
          m[k]![q] = s * a + c * b;
        }
        for (let k = 0; k < n; k++) {
          const a = m[p]![k]!;
          const b = m[q]![k]!;
          m[p]![k] = c * a - s * b;
          m[q]![k] = s * a + c * b;
        }
      }
    }
  }
  return m.map((row, i) => row[i]!).sort((a, b) => a - b);
}

/** 二阶导数矩阵，中心差分。 */
function hessian(V: (f: Vec) => number, at: Vec, h = 1e-3): Mat {
  return at.map((_, i) =>
    at.map((__, j) => {
      const f = (si: number, sj: number): number => {
        const x = [...at];
        x[i] = x[i]! + si * h;
        x[j] = x[j]! + sj * h;
        return V(x);
      };
      return (f(1, 1) - f(1, -1) - f(-1, 1) + f(-1, -1)) / (4 * h * h);
    }),
  );
}

/** 从 start 出发顺着坡走到最低点。 */
function minimum(V: (f: Vec) => number, start: Vec): Vec {
  let x = [...start];
  let step = 0.05;
  for (let round = 0; round < 40000 && step > 1e-12; round++) {
    const slope = x.map((_, i) => {
      const up = [...x];
      const down = [...x];
      up[i] = up[i]! + 1e-5;
      down[i] = down[i]! - 1e-5;
      return (V(up) - V(down)) / 2e-5;
    });
    const next = x.map((v, i) => v - step * slope[i]!);
    if (V(next) <= V(x)) x = next;
    else step /= 2;
  }
  return x;
}

/** 绕 1、2、3 轴的三种小转动。 */
const turns: Mat[] = [
  [[0, 0, 0], [0, 0, -1], [0, 1, 0]],
  [[0, 0, 1], [0, 0, 0], [-1, 0, 0]],
  [[0, -1, 0], [1, 0, 0], [0, 0, 0]],
];

/** 一共 count 支箭头。返回：[有质量的规范粒子, 没有质量的规范粒子, 剩下的标量粒子]。 */
function countParticles(V: (f: Vec) => number, start: Vec): [number, number, number] {
  const low = minimum(V, start);
  const moved = turns.map((t) => {
    const out: Vec = [];
    for (let k = 0; k < low.length; k += 3) out.push(...apply(t, low.slice(k, k + 3)));
    return out;
  });
  const gauge = eigenvalues(moved.map((a) => moved.map((b) => dot(a, b))));
  const heavy = gauge.filter((v) => v > 1e-3).length;
  // 标量场：平的方向全是转法推出来的，规范场把它们吃掉，剩下的方向都有坡
  const hills = eigenvalues(hessian(V, low));
  const flat = hills.filter((v) => Math.abs(v) < 1e-3).length;
  check(flat === heavy, 'p1：平的方向和变重的规范粒子一样多');
  return [heavy, 3 - heavy, low.length - flat];
}

/** 晶体的势能：a/2 Φ² + c/4 Φ⁴，再加 d/2 Φ₃²（d > 0 时偏爱 1、2 轴的平面）。 */
const crystal = (a: number, c: number, d: number) => (f: Vec): number =>
  (a / 2) * dot(f, f) + (c / 4) * dot(f, f) ** 2 + (d / 2) * f[2]! ** 2;

/** 偏爱一个平面时从 0 起步的波有几种：一次数二阶导数矩阵里的 0，一次数「不改动势能、又挪得动最低点」的转法。 */
function softModes(a: number, c: number, d: number): { flat: number; broken: number } {
  const V = crystal(a, c, d);
  const low = minimum(V, [0.3, 0.5, 0.2]);
  const flat = eigenvalues(hessian(V, low)).filter((v) => Math.abs(v) < 1e-3).length;
  const samples: Vec[] = [[0.3, 0.7, -0.4], [1.1, -0.2, 0.6], [-0.5, 0.9, 1.3]];
  const kept = turns.filter((t) =>
    samples.every((f) => {
      const s = 1e-4;
      const move = apply(t, f);
      const up = V(f.map((v, i) => v + s * move[i]!));
      const down = V(f.map((v, i) => v - s * move[i]!));
      return Math.abs(up - down) / (2 * s) < 1e-6;
    }),
  );
  const broken = kept.filter((t) => Math.sqrt(dot(apply(t, low), apply(t, low))) > 1e-3).length;
  return { flat, broken };
}

/** 沿径向放手小振一回，由四分之一周期得角频率，也就是造一份的能量。 */
function radialFrequency(a: number, c: number): number {
  const force = (r: number): number => -(a * r + c * r ** 3);
  const bottom = Math.sqrt(-a / c);
  let r = bottom * 1.0005;
  let p = 0;
  let t = 0;
  const dt = 1e-4;
  while (r > bottom) {
    p += (dt / 2) * force(r);
    r += dt * p;
    p += (dt / 2) * force(r);
    t += dt;
  }
  return Math.PI / 2 / (t - (bottom - r) / Math.abs(p));
}

/** V = a/2 Φ² + c/4 Φ⁴ 的三种波起步的能量（质量），由数值最低点和数值二阶导数得。 */
function gaps(a: number, c: number): Vec {
  const V = crystal(a, c, 0);
  const low = minimum(V, [0.3, 0.5, 0.2]);
  return eigenvalues(hessian(V, low)).map((v) => Math.sqrt(Math.max(0, v)));
}

/** 单实分量双谷 λ/4 (h²−v²)² 的墙，能量单位 GeV，返回面密度（GeV³）和一半能量落在里面的厚度（GeV⁻¹）。 */
function wall(lambda: number, v: number): { density: number; width: number } {
  const slopeOf = (h: number): number => lambda * h * (h * h - v * v); // V′
  const energy = (h: number, p: number): number => p * p / 2 + (lambda / 4) * (h * h - v * v) ** 2;
  // h″ = V′(h)，从正中间 h = 0 出发；起步的斜率由「两头静止在谷底」定，用对分射击求
  const scale = 1 / (Math.sqrt(2 * lambda) * v);
  const dx = scale / 400;
  const shoot = (p0: number): { over: boolean; sum: number; list: Vec } => {
    let h = 0;
    let p = p0;
    let sum = 0;
    const list: Vec = [];
    for (let i = 0; i < 12000; i++) {
      const before = energy(h, p);
      const k1h = p;
      const k1p = slopeOf(h);
      const k2h = p + (dx / 2) * k1p;
      const k2p = slopeOf(h + (dx / 2) * k1h);
      const k3h = p + (dx / 2) * k2p;
      const k3p = slopeOf(h + (dx / 2) * k2h);
      const k4h = p + dx * k3p;
      const k4p = slopeOf(h + dx * k3h);
      h += (dx / 6) * (k1h + 2 * k2h + 2 * k3h + k4h);
      p += (dx / 6) * (k1p + 2 * k2p + 2 * k3p + k4p);
      if (h > v) return { over: true, sum, list };
      if (p < 0) return { over: false, sum, list };
      sum += ((before + energy(h, p)) / 2) * dx;
      list.push(sum);
    }
    return { over: false, sum, list };
  };
  let lo = 0;
  let hi = 10 * Math.sqrt(lambda) * v * v;
  for (let round = 0; round < 80; round++) {
    const mid = (lo + hi) / 2;
    if (shoot(mid).over) hi = mid;
    else lo = mid;
  }
  const best = shoot(lo);
  const half = best.list.findIndex((s) => s > best.sum / 2);
  return { density: 2 * best.sum, width: 2 * half * dx };
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.spontaneous-symmetry-breaking',
  notes: {
    p1: '一支箭头：规范场的质量平方矩阵有两个不是 0、一个是 0；两支不共线的箭头：三个都不是 0，标量场 6 个方向里 3 个平、3 个有坡。两支共线时仍剩一种没有质量，所以「不在一条直线上」这个条件少不得。',
    p2: '偏爱一个平面时，压过头以后只有一种从 0 起步；不计偏爱时最重的一种 0.9192 meV。照题面填 1、0.92 判对；头一个数填 2（当成球面）判错，第二个数填 0.65（一样大）、0.46（÷√2）、1.30（×2）判错。',
    p3: '26.0 和 567 MeV。照题面填判对。用带电的 π 会得 24.2，不取平方得 6.3，η 当成纯奇异偶素得 688，都判错。',
    p4: 'A4 纸那么大的墙 1.44×10¹⁰ 千克，对数 10.16，取 10；横切可见宇宙的墙是物质的 1.55×10¹¹ 倍，对数 11.19，取 11；v 至多约 46 MeV。照题面填 10、11、46 判对，前两个差 1 就判错。填对数本身（10.2、11.2）也判对。墙的一半能量落在约质子直径千分之一的厚度里，说「千分之几」是量级。',
  },
  compute() {
    // p1
    const one = countParticles((f) => (dot(f, f) - 1) ** 2, [0.3, 0.4, 0.9]);
    const pair = (align: number) => (f: Vec): number => {
      const a = f.slice(0, 3);
      const b = f.slice(3);
      return (dot(a, a) - 1) ** 2 + (dot(b, b) - 0.7) ** 2 + align * dot(a, b) ** 2 + 0.3 * dot(a, b);
    };
    const two = countParticles(pair(0.8), [0.3, 0.4, 0.9, 0.8, -0.5, 0.2]);
    // 势能把两支拉到一条直线上：绕这条直线的转法没有破，仍剩一种没有质量
    const collinear = countParticles(pair(-0.4), [0.3, 0.4, 0.9, 0.8, -0.5, 0.2]);
    check(collinear[1] === 1, 'p1：两支共线时还剩一种没有质量');

    // p2：未过头时 a = 0.65²，过头同样远时 a = −0.65²
    const strength = 0.7; // 随手取的 c，换一个答案不变
    const before = gaps(0.65 ** 2, strength);
    before.forEach((v) => agree(v, 0.65, 'p2：低压一侧三种都是 0.65', 1e-4));
    const after = gaps(-(0.65 ** 2), strength);
    const again = gaps(-(0.65 ** 2), 2.3);
    agree(after[2]!, again[2]!, 'p2：和 c 无关', 1e-4);
    agree(radialFrequency(-(0.65 ** 2), strength), after[2]!, 'p2：径向小振动的频率就是最重一种的能量', 1e-3);
    const soft = softModes(-(0.65 ** 2), strength, 0.79 ** 2 - 0.65 ** 2);
    check(soft.flat === soft.broken, 'p2：数二阶导数和数转法，得数一样');
    check(softModes(-(0.65 ** 2), strength, 0).flat === 2, 'p2：不偏爱平面时才是两种');

    // p3：m² = B(m₁ + m₂)。上、下的平均取作 1
    const B = 134.98 ** 2 / 2;
    let lo = 0;
    let hi = 1000;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (Math.sqrt(B * (1 + mid)) < 495.6) lo = mid;
      else hi = mid;
    }
    const strange = (lo + hi) / 2;
    const eta = Math.sqrt([[1 / 6, 1], [1 / 6, 1], [4 / 6, strange]].reduce((s, [w, m]) => s + w! * B * 2 * m!, 0));

    // p4
    const v = 246.2;
    const lambda = (125.1 / v) ** 2 / 2;
    const kg = 1.783e-27;
    const metre = 1.973e-16;
    const higgs = wall(lambda, v);
    const perArea = (density: number): number => (density * kg) / metre ** 2;
    const widthInProtons = (higgs.width * metre) / 1.68e-15;
    check(widthInProtons > 5e-4 && widthInProtons < 9e-3, 'p4：墙厚是质子的千分之几');
    const sheet = perArea(higgs.density) * 0.21 * 0.297;
    let tension = 0;
    const cells = 20000;
    for (let i = 0; i < cells; i++) {
      const h = -v + ((i + 0.5) * 2 * v) / cells;
      tension += Math.sqrt((lambda / 2) * (h * h - v * v) ** 2) * ((2 * v) / cells);
    }
    agree(tension, higgs.density, 'p4：∫√(2V)dh 和沿 x 积分的能量一样', 1e-3);
    const disc = Math.PI * 4.4e26 ** 2;
    const ratio = (perArea(higgs.density) * disc) / 9.1e53;
    let small = 1e-3;
    let large = v;
    for (let i = 0; i < 40; i++) {
      const mid = Math.sqrt(small * large);
      if ((perArea(wall(lambda, mid).density) * disc) / 9.1e53 < 1) small = mid;
      else large = mid;
    }
    const top = Math.sqrt(small * large) * 1000;

    return {
      p1: { type: 'tuple', value: [one[0], one[1], two[1], two[2]] },
      p2: { type: 'tuple', value: [soft.flat, after[2]!] },
      p3: { type: 'tuple', value: [strange, eta] },
      p4: { type: 'tuple', value: [Math.round(Math.log10(sheet)), Math.round(Math.log10(ratio)), top] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
