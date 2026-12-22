// 独立验算 physics.quantum-mechanics.hydrogen-wavefunctions 的 p1–p4（简单题、中等题）。
// 不用讲解里的 R_nl 表和 D(r) 的公式，从方程和积分做起：
// 长度以 a_μ 为单位，径向方程写成 u″ = [−2/r + l(l+1)/r² + 1/n²]u，在原点展开成幂级数，和 RK4 对一遍，再数值归一化；
// 角向拿 ψ(x,y,z) 在球面上直接积分。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.hydrogen-wavefunctions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Point = [number, number, number];

/** u/r^{l+1} 的幂级数（不剥指数，也不假设它断），首项取 1。 */
function series(n: number, l: number, r: number): number {
  let [prev, c] = [0, 1];
  let [sum, power] = [1, 1];
  for (let k = 0; k < 400; k++) {
    const p = k + l + 2;
    const next = (-2 * c + prev / (n * n)) / (p * (p - 1) - l * (l + 1));
    [prev, c] = [c, next];
    power *= r;
    const term = next * power;
    sum += term;
    if (Math.abs(term) < 1e-18 * Math.abs(sum) && k > 20) break;
  }
  return sum;
}

/** 合成 Simpson。 */
function simpson(f: (x: number) => number, a: number, b: number, steps = 2000): number {
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** 归一化的 R_nl（以 a_μ^{-3/2} 为单位），n ≤ 3。远处改用从外往里的 RK4 接上。 */
function radialFunction(n: number, l: number): (r: number) => number {
  // 从 r = 80 往里积，向里时要的那个解是长大的，稳定；在 r = 5 和幂级数接上（3p 的节面在 6，避开）
  const join = 5;
  const far = 80;
  const steps = 15000;
  const h = (far - join) / steps;
  const q = (r: number) => -2 / r + (l * (l + 1)) / (r * r) + 1 / (n * n);
  const u = new Array<number>(steps + 1);
  let [y, v] = [1e-12, -1e-12 / n];
  u[steps] = y;
  for (let i = steps; i > 0; i--) {
    const r = join + i * h;
    const [y1, v1] = [v, q(r) * y];
    const [y2, v2] = [v - (h / 2) * v1, q(r - h / 2) * (y - (h / 2) * y1)];
    const [y3, v3] = [v - (h / 2) * v2, q(r - h / 2) * (y - (h / 2) * y2)];
    const [y4, v4] = [v - h * v3, q(r - h) * (y - h * y3)];
    y -= (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v -= (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    u[i - 1] = y;
  }
  const inner = (r: number) => r ** (l + 1) * series(n, l, r);
  const scale = inner(join) / u[0]!;
  // 斜率也接得上，说明 E = −1/n² 真的是能级
  const d = 1e-4;
  agree((inner(join + d) - inner(join - d)) / (2 * d), v * scale, `n = ${n}、l = ${l}：接点的斜率`, 1e-5);
  for (const r of [8, 10]) {
    const i = Math.round((r - join) / h);
    agree(u[i]! * scale, inner(join + i * h), `n = ${n}、l = ${l}：两种解法在 r = ${r}`, 1e-6);
  }
  let outside = 0;
  for (let i = 0; i < steps; i += 2) outside += ((u[i]! ** 2 + 4 * u[i + 1]! ** 2 + u[i + 2]! ** 2) * h) / 3;
  const norm = Math.sqrt(simpson((r) => inner(r) ** 2, 0, join) + outside * scale * scale);
  return (r) => {
    if (r <= join) return (r ** l * series(n, l, r)) / norm;
    const x = Math.min((r - join) / h, steps - 1e-9);
    const i = Math.floor(x);
    return ((u[i]! + (u[i + 1]! - u[i]!) * (x - i)) * scale) / (norm * r);
  };
}

/** 球面平均乘 4π：∮f dΩ。 */
function sphere(f: (p: Point) => number, r: number): number {
  const phis = 24;
  return simpson((t) => {
    let s = 0;
    for (let i = 0; i < phis; i++) {
      const phi = (2 * Math.PI * i) / phis;
      s += f([r * Math.sin(t) * Math.cos(phi), r * Math.sin(t) * Math.sin(phi), r * Math.cos(t)]);
    }
    return (s / phis) * 2 * Math.PI * Math.sin(t);
  }, 0, Math.PI, 200);
}

const signChanges = (f: number[]): number => {
  const g = f.filter((x) => Math.abs(x) > 1e-12);
  return g.slice(1).filter((x, i) => x * g[i]! < 0).length;
};
const peaks = (f: number[]): number => f.filter((x, i) => i > 0 && i < f.length - 1 && x > f[i - 1]! && x > f[i + 1]!).length;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.hydrogen-wavefunctions',
  notes: {
    p1: '数值归一化以后，|ψ₂ₛ(0)|² 和 |ψ₁ₛ(0)|² 之比是 0.12500，1420.4 的八分之一是 177.55。常见错：除以 4（按能量，355）、除以 16（88.8）、除以 2（710）、不除，都判错；实测 177.557 取三位也是 178。',
    p2: 'A 3d、m = 0 的 D(r) 直接在球面上积分，只有一个峰，而角向的 |Y|² 有三处极大（错）；B 3p 的 u 变号一次，角向只在赤道面上变号（对）；C 三个 2p 的 D(r) 在 8 个半径上相同，而 z 轴上、赤道上的密度不同（对）；D D 最大处约 5.236，那里的 |ψ|² 只有质子处的 1.4%（错）；E 能量相同，|ψ|² 不随时间变，但上下两点的密度不同（错）。',
    p3: '节面由数值求根得 2.0000，里面的概率 0.05265。常见错：把 1s 的 D 积到 2a_μ 得 0.762，只算 |ψ|² 不乘 r² 得别的数，取外面的 0.947，都判错。',
    p4: '两个概率各自数值积分，比值 1.2607e-11。常见错：两个密度在球面上相除 b²/12 得 2.10、b 当直径得 0.315、忘掉 1s 和 2s 的 8 倍得 0.158，都判错。',
  },
  compute() {
    const R = { '1s': radialFunction(1, 0), '2s': radialFunction(2, 0), '2p': radialFunction(2, 1), '3p': radialFunction(3, 1), '3d': radialFunction(3, 2) };
    const right = (x: number, a: number) => Math.abs(x - a) <= 5e-3 * a;
    const rounded = (x: number) => Number(x.toPrecision(3));

    // ---------- p1 ----------
    const at0 = (f: (r: number) => number) => f(0) ** 2 / (4 * Math.PI);
    agree(at0(R['1s']), 1 / Math.PI, 'p1：1s 在质子处', 1e-6);
    const p1 = (1420.4 * at0(R['2s'])) / at0(R['1s']);
    check([1420.4 / 4, 1420.4 / 16, 1420.4 / 2, 1420.4].every((x) => !right(rounded(x), p1)), 'p1：常见错答都判错');

    // ---------- p2 ----------
    const c = (k: number) => Math.sqrt(k / Math.PI);
    const len = (p: Point) => Math.hypot(...p);
    // 角向部分写成 x、y、z 的式子，球面上归一化现场核
    const y2: ((p: Point) => number)[] = [([, , z]) => (c(5 / 16) * (3 * z * z - 1))];
    const y1 = [([, , z]: Point) => [c(3 / 4) * z, 0], ([x, y]: Point) => [-c(3 / 8) * x, -c(3 / 8) * y], ([x, y]: Point) => [c(3 / 8) * x, -c(3 / 8) * y]];
    for (const y of y1) agree(sphere((p) => y(p)[0]! ** 2 + y(p)[1]! ** 2, 1), 1, 'p2：Y₁ᵐ 归一化', 1e-7);
    agree(sphere((p) => y2[0]!(p) ** 2, 1), 1, 'p2：Y₂⁰ 归一化', 1e-7);
    const unit = (p: Point): Point => [p[0] / len(p), p[1] / len(p), p[2] / len(p)];
    const grid = Array.from({ length: 300 }, (_, i) => 0.1 * (i + 1));
    const D = (density: (p: Point) => number) => grid.filter((_, i) => i % 3 === 0).map((r) => r * r * sphere(density, r));

    const d3 = D((p) => (R['3d'](len(p)) * y2[0]!(unit(p))) ** 2);
    const thetas = Array.from({ length: 361 }, (_, i) => (i * Math.PI) / 180 - Math.PI / 2);
    const lobes = peaks(thetas.map((t) => y2[0]!([Math.sin(t), 0, Math.cos(t)]) ** 2)); // 0 到 π 之外各留半圈，免得漏掉两极
    check(lobes >= 3, 'p2 A：电子云沿角度确实不止一处密');
    const optA = peaks(d3) === 2;

    const optB = signChanges(grid.map((r) => R['3p'](r))) === 1
      && signChanges(Array.from({ length: 100 }, (_, i) => Math.cos(((i + 0.5) * Math.PI) / 100))) === 1;

    const p2density = y1.map((y) => (p: Point) => R['2p'](len(p)) ** 2 * (y(unit(p))[0]! ** 2 + y(unit(p))[1]! ** 2));
    const ds = p2density.map((f) => [0.5, 1, 2, 3, 4, 6, 9, 15].map((r) => r * r * sphere(f, r)));
    const sameD = ds.every((row) => row.every((x, i) => Math.abs(x - ds[0]![i]!) < 1e-6 * ds[0]![i]!));
    const shape = p2density.map((f) => f([0, 0, 4]) / (f([4, 0, 0]) + f([0, 0, 4])));
    const optC = sameD && Math.abs(shape[0]! - shape[1]!) > 0.5;

    const D2s = (r: number) => (r * R['2s'](r)) ** 2;
    let [lo, hi] = [3, 8];
    for (let i = 0; i < 100; i++) {
      const [s, t] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
      if (D2s(s) < D2s(t)) lo = s;
      else hi = t;
    }
    agree(lo, 3 + Math.sqrt(5), 'p2 D：外峰的位置', 1e-3);
    check(grid.every((r) => D2s(r) <= D2s(lo) + 1e-9), 'p2 D：外峰是最高的');
    const optD = R['2s'](lo) ** 2 > R['2s'](0) ** 2;

    const mix = ([x, y, z]: Point) => ((R['2s'](len([x, y, z])) * c(1 / 4) + R['2p'](len([x, y, z])) * y1[0]!(unit([x, y, z]))[0]!) ** 2) / 2;
    const optE = [1, 3, 6].every((z) => Math.abs(mix([0, 0, z]) - mix([0, 0, -z])) < 1e-6);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    let [a, b] = [0.5, 4];
    for (let i = 0; i < 60; i++) {
      const mid = (a + b) / 2;
      if (R['2s'](mid) * R['2s'](a) > 0) a = mid;
      else b = mid;
    }
    agree(a, 2, 'p3：节面', 1e-6);
    const p3 = simpson(D2s, 0, a);
    agree(simpson(D2s, 0, 52, 20000), 1, 'p3：全空间', 1e-5);
    const inner1s = simpson((r) => (r * R['1s'](r)) ** 2, 0, 2);
    const noVolume = simpson((r) => R['2s'](r) ** 2, 0, 2) / simpson((r) => R['2s'](r) ** 2, 0, 40, 20000);
    check([inner1s, noVolume, 1 - p3].every((x) => !right(rounded(x), p3)), 'p3：常见错答都判错');

    // ---------- p4 ----------
    const size = 0.84e-15 / 0.0529e-9;
    const inside = (f: (r: number) => number, x: number) => simpson((r) => (r * f(r)) ** 2, 0, x, 200);
    const p4 = (inside(R['2p'], size) / inside(R['2s'], size)) * 1e11;
    const wrong4 = [(R['2p'](size) / R['2s'](size)) ** 2 * 1e11, p4 / 4, p4 / 8, p4 * 4, size * size * 1e11];
    check(wrong4.every((x) => !right(rounded(x), p4)), 'p4：常见错答都判错');

    for (const [x, name] of [[p1, 'p1'], [p3, 'p3'], [p4, 'p4']] as const) check(right(rounded(x), x), `${name}：照题面位数填判对`);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
