// 独立验算 physics.continuum-mechanics.blast-waves 的 p1–p4（简单题、中等题）。
// 不引讲解的相似解和薄壳的式子：
// 一是把静止的气体切成许多薄球壳，中间放一份能量，按牛顿定律一步一步推（人工黏性），让爆炸波自己长出来，量 R、t 和前面的数；
// 二是把「空气全在边上一层」写成一个壳的运动方程，从随便一个开头往后推，看能量前面的数停在哪里。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.blast-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/**
 * 薄球壳法。四周密度 1、压强几乎是 0，中间一小团里放能量 1。返回激波到过的若干 [时刻, 半径]。
 * 激波的位置取人工黏性最大的那一片。
 */
function explode(gamma: number, n = 400): [number, number][] {
  const third = (4 * Math.PI) / 3;
  const r = Array.from({ length: n + 1 }, (_, i) => i / n);
  const v = new Array<number>(n + 1).fill(0);
  const ball = (a: number, b: number): number => third * (b - a) * (b * b + a * b + a * a);
  const mass = Array.from({ length: n }, (_, i) => ball(r[i], r[i + 1]));
  const rho = new Array<number>(n).fill(1);
  const e = new Array<number>(n).fill(1e-9);
  const q = new Array<number>(n).fill(0);
  const core = Math.round(n * 0.02);
  const hot = mass.slice(0, core).reduce((s, m) => s + m, 0);
  for (let i = 0; i < core; i++) e[i] = 1 / hot;
  let t = 0;
  let mark = 0.3;
  let last = 0;
  const out: [number, number][] = [];
  while (mark < 0.86) {
    let dt = last > 0 ? last * 1.05 : 1e-7;
    for (let i = 0; i < n; i++) {
      const c = Math.sqrt(gamma * (gamma - 1) * e[i]);
      dt = Math.min(dt, (0.2 * (r[i + 1] - r[i])) / (c + 4 * Math.abs(v[i + 1] - v[i]) + 1e-12));
    }
    last = dt;
    for (let i = 1; i < n; i++) {
      const pl = (gamma - 1) * rho[i - 1] * e[i - 1] + q[i - 1];
      const pr = (gamma - 1) * rho[i] * e[i] + q[i];
      v[i] += (dt * 4 * Math.PI * r[i] ** 2 * (pl - pr)) / ((mass[i - 1] + mass[i]) / 2);
    }
    for (let i = 0; i <= n; i++) r[i] += v[i] * dt;
    for (let i = 0; i < n; i++) {
      const next = mass[i] / ball(r[i], r[i + 1]);
      const dv = v[i + 1] - v[i];
      const c = Math.sqrt(gamma * (gamma - 1) * e[i]);
      const nq = dv < 0 ? next * (2 * dv * dv + 0.3 * c * -dv) : 0;
      const dV = 1 / next - 1 / rho[i];
      const p = (gamma - 1) * rho[i] * e[i];
      e[i] = Math.max(1e-12, (e[i] - (p / 2 + (q[i] + nq) / 2) * dV) / (1 + ((gamma - 1) * next * dV) / 2));
      rho[i] = next;
      q[i] = nq;
    }
    t += dt;
    let top = 0;
    for (let i = 1; i < n; i++) if (q[i] > q[top]) top = i;
    const front = (r[top] + r[top + 1]) / 2;
    if (front >= mark) {
      out.push([t, front]);
      mark += 0.05;
    }
    check(t < 10, '薄球壳法：激波走得到');
  }
  return out;
}

/** 直线拟合：返回斜率和离直线最远多少。 */
function line(points: [number, number][]): { slope: number; off: number } {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p[0], 0) / n;
  const my = points.reduce((s, p) => s + p[1], 0) / n;
  const slope = points.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / points.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  return { slope, off: Math.max(...points.map((p) => Math.abs(p[1] - my - slope * (p[0] - mx)))) };
}

/** 直接推出来的爆炸：指数和 E t² / (ρ R⁵) 前面的数。 */
function measured(gamma: number): { slope: number; alpha: number } {
  const run = explode(gamma);
  const late = run.slice(-7);
  const slope = line(late.map(([t, r]) => [Math.log(t), Math.log(r)])).slope;
  const alpha = late.reduce((s, [t, r]) => s + t ** 2 / r ** 5, 0) / late.length;
  return { slope, alpha };
}

/** 气泡：半径从 0 开始按年龄的某次方长，对分找多大年龄时，长到 251 角秒那一刻正好每年挪 0.30 角秒。 */
function bubble(power: number): number[] {
  const size = 251;
  const rate = 0.3;
  const age = (k: number, h: number): number =>
    bisectN((T) => (size * (((T + h) / T) ** k - ((T - h) / T) ** k)) / (2 * h) - rate, 10, 5000);
  // 题面说「每年往外挪约 0.30」：看前后各一年的位移，和看一瞬间的快慢，差得看不出
  agree(age(power, 1), age(power, 0.01), '气泡：一年的位移和一瞬间的快慢', 1e-5);
  return [age(1, 0.01), age(power, 0.01)];
}

/** 对数坐标纸：照式子造出点，再逐条加上毛病，看直线弯没弯、斜率还是不是原来的。 */
function plot(): number[] {
  const E = 7e13;
  const rho = 1.25;
  const times = Array.from({ length: 24 }, (_, i) => 0.24 * (62 / 0.24) ** (i / 23)).concat([3.53]).sort((a, b) => a - b);
  const radius = (ms: number, energy = E): number => 1.03 * ((energy * (ms / 1000) ** 2) / rho) ** 0.2;
  const shown = (f: (ms: number) => [number, number]): { slope: number; off: number } =>
    line(times.map((ms) => f(ms).map(Math.log) as [number, number]));
  const good = shown((ms) => [ms, radius(ms)]);
  const cases = [
    good, // 查错密度：图上的点一个也不动，动的只是由图往下算的能量
    shown((ms) => [ms === 3.53 ? 5.33 : ms, radius(ms)]),
    shown((ms) => [ms * 1.1, radius(ms)]),
    shown((ms) => [ms + 0.5, radius(ms)]),
    shown((ms) => [ms, radius(ms, 0.9 * E)]),
  ];
  const bad = cases.map((c) => c.off > 0.05 || Math.abs(c.slope - 0.4) > 0.01);
  // 不露馅的几条，直线和斜率要分毫不差
  check(cases.every((c, i) => bad[i] || (c.off < 1e-9 && Math.abs(c.slope - 0.4) < 1e-9)), '对数纸：不露馅的几条一点也看不出');
  return bad.flatMap((b, i) => (b ? [i + 1] : []));
}

/**
 * 一层壳：扫到的气体全在半径 R 处，以 drag·Ṙ 往外走；中间是压强均匀的气体，内能是 p V/(γ−1)。
 * 能量一共是 1，密度是 1。压强由能量账定，动量账推着走。从一个随便的开头往后推，返回最后的 t²/R⁵。
 */
function shell(gamma: number, start: number): { alpha: number; share: number } {
  const drag = 2 / (gamma + 1);
  const third = (4 * Math.PI) / 3;
  const push = (R: number, w: number): number => {
    const inner = 1 - 0.5 * third * R ** 3 * (drag * w) ** 2;
    return ((gamma - 1) * inner) / (third * R ** 3);
  };
  const rhs = (R: number, w: number): [number, number] => {
    const p = push(R, w);
    // d(M·drag·w)/dt = 4πR² p，M = (4π/3) R³
    const a = ((4 * Math.PI * R ** 2 * p) / drag - 4 * Math.PI * R ** 2 * w * w) / (third * R ** 3);
    return [w, a];
  };
  let R = 1e-3;
  let w = start * Math.sqrt(2 / (third * R ** 3)) / drag;
  let t = 0;
  while (R < 1) {
    const h = (2e-3 * R) / w;
    const k1 = rhs(R, w);
    const k2 = rhs(R + (h / 2) * k1[0], w + (h / 2) * k1[1]);
    const k3 = rhs(R + (h / 2) * k2[0], w + (h / 2) * k2[1]);
    const k4 = rhs(R + h * k3[0], w + h * k3[1]);
    R += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    w += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    t += h;
  }
  return { alpha: t ** 2 / R ** 5, share: push(R, w) / (drag * w * w) };
}

/** 贝鲁特：照题面的式子算吨数，和那一刻激波的速度（对半径随时间的曲线取差商）。 */
function beirut(alpha: number): number[] {
  const rho = 1.2;
  const E = (alpha * rho * 506 ** 5) / 0.959 ** 2;
  const R = (t: number): number => bisectN((r) => (alpha * rho * r ** 5) / t ** 2 - E, 1, 5000, 80);
  const h = 1e-3;
  const speed = (R(0.959 + h) - R(0.959 - h)) / (2 * h);
  return [E / 4.18e9, speed / 340];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.blast-waves',
  notes: {
    p1: '半径按年龄的 1 次方、0.4 次方长，对分找年龄，使那一刻每年挪 0.30 角秒；0.4 由薄球壳法推出来的爆炸核过',
    p2: '照式子造 25 个点，逐条加毛病，看对数坐标上离直线多远、斜率变没变',
    p3: '前面的数 0.851 用薄球壳法核过；速度对半径的曲线取差商',
    p4: '一层壳写成运动方程，从两种开头往后推到稳定，量能量前面的数；另用薄球壳法核 1.29 时真的倍数',
  },
  compute() {
    const air = measured(1.4);
    agree(air.slope, 0.4, '薄球壳法：指数', 0.01);
    agree(air.alpha, 0.851, '薄球壳法：1.40 前面的数', 0.03);
    const warm = measured(1.29);
    // 泰勒的两个答案 16800、23700 之比约 1.41
    agree(warm.alpha / air.alpha, 23700 / 16800, '薄球壳法：1.29 和 1.40 之比', 0.03);

    const a = shell(1.4, 0.5);
    const b = shell(1.29, 0.5);
    agree(a.alpha, shell(1.4, 0.9).alpha, '一层壳：换个开头，停在同一个数', 1e-4);
    agree(a.share, 0.5, '一层壳：中间的压强是边上的一半', 1e-4);

    return {
      p1: { type: 'tuple', value: bubble(0.4) },
      p2: { type: 'choice', value: plot() },
      p3: { type: 'tuple', value: beirut(0.851) },
      p4: { type: 'number', value: (b.alpha / a.alpha) * 16800 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
