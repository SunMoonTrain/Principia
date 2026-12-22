// 独立验算 physics.thermal-physics.maxwell-speed-distribution 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.maxwell-speed-distribution.ts
// 不用讲解的三个速率、1/4、尾巴的式子：比例和撞壁数都由三个高斯分量直接数值积分；第 2 题另用随机碰撞的混合气体。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const R = 8.314;
const NA = 6.02214076e23;

/** 辛普森积分。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 4000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** 速率超过 v 的比例：球壳体积乘份量，归一化也用数值积分。M 以 kg/mol 计。 */
function fractionAbove(v: number, M: number, T: number): number {
  const w = (x: number): number => x * x * Math.exp((-M * x * x) / (2 * R * T));
  const top = 12 * Math.sqrt((R * T) / M);
  return simpson(w, v, Math.max(top, v * 1.01)) / simpson(w, 0, top);
}

/** 每秒撞到单位面积上的个数除以数密度：只看法向分量，∫ v_x g(v_x) dv_x（v_x > 0）。 */
function fluxPerDensity(M: number, T: number): number {
  const s = Math.sqrt((R * T) / M);
  const g = (x: number): number => Math.exp((-x * x) / (2 * s * s));
  return simpson((x) => x * g(x), 0, 12 * s) / simpson(g, -12 * s, 12 * s);
}

/** 可重复的随机数。 */
function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 两种分子随机成对弹性碰撞（质心系里转到随机方向），从远离平衡的初态跑到平衡。返回前 n1 个（质量 m1）的速度。 */
function collide(n1: number, m1: number, n2: number, m2: number, kT: number, seed: number): number[][] {
  const rand = rng(seed);
  const m = Array.from({ length: n1 + n2 }, (_, i) => (i < n1 ? m1 : m2));
  // 初态：每个分子能量都是 3kT/2，方向随机
  const vel = m.map((mi) => {
    const c = 2 * rand() - 1;
    const p = 2 * Math.PI * rand();
    const s = Math.sqrt(1 - c * c);
    const v = Math.sqrt((3 * kT) / mi);
    return [v * s * Math.cos(p), v * s * Math.sin(p), v * c];
  });
  const total = m.length;
  for (let k = 0; k < 30 * total; k++) {
    const i = Math.floor(rand() * total);
    const j = Math.floor(rand() * total);
    if (i === j) continue;
    const [a, b] = [vel[i], vel[j]];
    const M = m[i] + m[j];
    const g = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const c = 2 * rand() - 1;
    const p = 2 * Math.PI * rand();
    const s = Math.sqrt(1 - c * c);
    const n = [s * Math.cos(p), s * Math.sin(p), c];
    for (let d = 0; d < 3; d++) {
      const cm = (m[i] * a[d] + m[j] * b[d]) / M;
      a[d] = cm + (m[j] / M) * g * n[d];
      b[d] = cm - (m[i] / M) * g * n[d];
    }
  }
  return vel.slice(0, n1);
}

const mean = (xs: number[]): number => xs.reduce((s, x) => s + x, 0) / xs.length;

export const verification: Verification = {
  lesson: 'physics.thermal-physics.maxwell-speed-distribution',
  notes: {
    p1: '数值积分算 300 K 的氦超过 2000 m/s 的比例，再对氩的温度二分到同一比例；不先假定比例只看 v/v_p。',
    p2:
      'A：同一气体在 T、2T 时算超过 2v_p 的比例；B：随机弹性碰撞，40000 个氮配 0 个或 40000 个氦，总能量按同一温度给，比氮分子速率的平均值、方差和超过 1.5v_p 的比例；' +
      'C：同 p、T 时数密度相同，法向分量数值积分比撞壁数；D：碰撞模拟里分子数减半（体积不变就是密度减半），平均速率（和峰成正比）不变；E：碰撞模拟的样本里挑 v_x 最大的十分之一，看 v_y 的平均值和 |v_y| 的平均值。',
    p3: '一级里两种分子的透过数之比由法向分量的数值积分求，逐级相乘直到不小于 4；另核对换 T 不影响，323 级时还不到 4。',
    p4: '设压强，由 p = nkT 和法向分量的数值积分算 1 小时漏掉的质量，二分到 3.0 mg；另核对孔径远小于平均自由程。',
  },
  compute() {
    // p1
    const target = fractionAbove(2000, 4.003e-3, 300);
    const p1 = bisect((T) => fractionAbove(2000, 39.95e-3, T) - target, 500, 10000);

    // p2
    const N2 = 28.01e-3;
    const vp = (M: number, T: number): number =>
      bisect((v) => 2 / v - (M * v) / (R * T), 1, 1e5); // (ln v²e^{-…})' 的零点
    const optA = Math.abs(fractionAbove(2 * vp(N2, 600), N2, 600) / fractionAbove(2 * vp(N2, 300), N2, 300) - 2) < 0.01;
    const pure = collide(40000, 28, 0, 4, 1, 1);
    const mixed = collide(40000, 28, 40000, 4, 1, 2);
    const speeds = (vs: number[][]): number[] => vs.map((v) => Math.hypot(v[0], v[1], v[2]) / Math.sqrt(2 / 28));
    const stats = (u: number[]): number[] => [mean(u), mean(u.map((x) => x * x)), mean(u.map((x) => (x > 1.5 ? 1 : 0)))];
    const [sp, sm] = [stats(speeds(pure)), stats(speeds(mixed))];
    const optB = sp.every((x, i) => Math.abs(x / sm[i] - 1) < 0.03);
    check(Math.abs(sm[0] - 2 / Math.sqrt(Math.PI)) < 0.01, 'p2 混合气里氮的平均速率');
    const optC = fluxPerDensity(2.016e-3, 300) > fluxPerDensity(32.0e-3, 300);
    const sparse = stats(speeds(collide(20000, 28, 0, 4, 1, 3)));
    const optD = sp[0] / sparse[0] > 1.02;
    const sorted = [...mixed].sort((a, b) => b[0] - a[0]).slice(0, 4000);
    const absAll = mean(mixed.map((v) => Math.abs(v[1])));
    const absTop = mean(sorted.map((v) => Math.abs(v[1])));
    const optE = absTop / absAll > 1.05 || mean(sorted.map((v) => v[1])) > 0.05 * absAll;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const per = (T: number): number => fluxPerDensity(349e-3, T) / fluxPerDensity(352e-3, T);
    check(Math.abs(per(300) - per(400)) < 1e-9, 'p3 分离系数和温度无关');
    let ratio = 1;
    let p3 = 0;
    while (ratio < 4) {
      ratio *= per(330);
      p3++;
    }
    check(ratio / per(330) < 4 && ratio >= 4, 'p3 少一级就不够');

    // p4
    const T4 = 1300;
    const M4 = 107.9e-3;
    const lost = (p: number): number => (p / ((R / NA) * T4)) * fluxPerDensity(M4, T4) * 1.0e-6 * 3600 * (M4 / NA);
    const p4 = bisect((p) => lost(p) - 3.0e-6, 1e-3, 1e3);
    const mfp = ((R / NA) * T4) / (Math.SQRT2 * Math.PI * (3e-10) ** 2 * p4);
    check(mfp > 20 * 1.13e-3, 'p4 平均自由程远大于孔径');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
