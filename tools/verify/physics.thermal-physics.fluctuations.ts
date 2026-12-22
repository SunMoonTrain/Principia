// 独立验算 physics.thermal-physics.fluctuations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.fluctuations.ts
// 方差一律由概率直接算，热容由平均能量的数值差分算，不套讲解的 σ² = k_B T² C_V 和 1/√N。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 单调函数 f 在 [a, b] 上的零点。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** n 次独立试验、每次机会 p，由逐项概率求平均和标准差（先按对数递推，免得下溢）。 */
function binomialStats(n: number, p: number): { mean: number; sd: number } {
  const mode = Math.floor((n + 1) * p);
  const w = new Map<number, number>([[mode, 1]]);
  let x = 1;
  for (let k = mode; k < n && x > 1e-25; k++) {
    x *= ((n - k) / (k + 1)) * (p / (1 - p));
    w.set(k + 1, x);
  }
  x = 1;
  for (let k = mode; k > 0 && x > 1e-25; k--) {
    x *= (k / (n - k + 1)) * ((1 - p) / p);
    w.set(k - 1, x);
  }
  let [s0, s1] = [0, 0];
  for (const [k, q] of w) {
    s0 += q;
    s1 += q * k;
  }
  const mean = s1 / s0;
  let s2 = 0;
  for (const [k, q] of w) s2 += q * (k - mean) ** 2;
  return { mean, sd: Math.sqrt(s2 / s0) };
}

/** 各个微观态的概率：能量以 k_B 为单位（开），T 以开为单位。 */
function probs(energies: number[], T: number): number[] {
  const low = Math.min(...energies);
  const w = energies.map((e) => Math.exp(-(e - low) / T));
  const z = w.reduce((s, x) => s + x, 0);
  return w.map((x) => x / z);
}
const mean = (e: number[], T: number): number => probs(e, T).reduce((s, p, i) => s + p * e[i], 0);
const sd = (e: number[], T: number): number => {
  const m = mean(e, T);
  return Math.sqrt(probs(e, T).reduce((s, p, i) => s + p * (e[i] - m) ** 2, 0));
};
/** 热容，以 k_B 为单位，中心差分。 */
const heat = (e: number[], T: number): number => (mean(e, T * 1.0001) - mean(e, T * 0.9999)) / (T * 0.0002);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.fluctuations',
  notes: {
    p1:
      '取小块占整杯的 10⁻⁶，由二项分布逐项的概率算平均和标准差，在整数平均个数里找相对起伏最接近 4% 的那一个。',
    p2:
      '检验的系统：能量（开）[0, 100, 250]、[−300, 0, 50, 50, 400]、[0, 200 重复 6 个]，温度 1 到 10⁴ K。' +
      'A：每个微观态换成 3 个；B：T = 1 K、0.1 K 的标准差；C：在三个系统里用二分法找热容正好差 2 倍的一对，比标准差；' +
      'D：每份 10⁻⁵ 和 2×10⁻⁵ 的小格，10⁷ 个分子；E：[0, 100, 250] 和挪了零点、平均能量凑成相等的 [0, 200 重复 6 个]。',
    p3:
      '段数从 1 试到 30：每段能量取总吸热除以段数，简并度定成 335 K 时一半展开，热容用平均能量的中心差分，看哪个段数给出 135 kJ/K。',
    p4: '电压在一串均匀的格子上取值，按玻尔兹曼因子直接加出方均值，不引能量均分。',
  },
  compute() {
    // p1
    let p1 = 0;
    let best = Infinity;
    for (let m = 1; m <= 3000; m++) {
      const s = binomialStats(m * 1e6, 1e-6);
      const d = Math.abs(s.sd / s.mean - 0.04);
      if (d < best) [best, p1] = [d, m];
    }

    // p2
    const s1 = [0, 100, 250];
    const s2 = [-300, 0, 50, 50, 400];
    const s3 = [0, ...Array.from({ length: 6 }, () => 200)];
    const systems = [s1, s2, s3];
    const temps = [1, 10, 50, 100, 300, 1000, 1e4];
    const close = (a: number, b: number, eps = 1e-6): boolean => Math.abs(a - b) <= eps * (1 + Math.abs(a));
    const optA = systems.every((s) => temps.every((T) => close(sd(s, T), sd(s.flatMap((x) => [x, x, x]), T))));
    const optB = systems.every((s) => sd(s, 1) > 1e-3 && sd(s, 0.1) > 1e-3);
    // 同一个热库 100 K，把 [0, 100, 250] 的能量整体放缩，使它的热容是 [0, 200×6] 的一半
    const T0 = 100;
    const target = heat(s3, T0) / 2;
    const scale = bisect((a) => heat(s1.map((x) => a * x), T0) - target, 1e-3, 2);
    const half = s1.map((x) => scale * x);
    check(close(heat(s3, T0) / heat(half, T0), 2, 1e-6), 'p2 选项 C 的例子热容差 2 倍');
    const optC = close(sd(s3, T0) / sd(half, T0), Math.SQRT2, 1e-5);
    const a = binomialStats(1e7, 1e-5);
    const b = binomialStats(1e7, 2e-5);
    const optD = close(b.sd / a.sd, 2, 1e-2);
    const shifted = s3.map((x) => x + mean(s1, T0) - mean(s3, T0));
    check(close(mean(shifted, T0), mean(s1, T0)), 'p2 选项 E 的例子平均能量相等');
    const optE = close(sd(shifted, T0), sd(s1, T0), 1e-3);
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const R = 8.314e-3; // kJ/(mol·K)
    const Tm = 335;
    const peak = (n: number): number => {
      const eps = 1230 / n;
      // 展开的概率；简并度的对数是 eps/(R·Tm)
      const open = (T: number): number => 1 / (1 + Math.exp((eps / R) * (1 / T - 1 / Tm)));
      check(close(open(Tm), 0.5), 'p3 335 K 时一半展开');
      return (n * eps * (open(Tm + 1e-3) - open(Tm - 1e-3))) / 2e-3;
    };
    let segments = 0;
    let gap = Infinity;
    for (let n = 1; n <= 30; n++) {
      const d = Math.abs(peak(n) - 135);
      if (d < gap) [gap, segments] = [d, n];
    }
    check(gap < 0.5, 'p3 峰高在三位有效数字内对得上');

    // p4
    const [kB, e, T, C] = [1.381e-23, 1.602e-19, 300, 5e-15];
    let [w0, w2] = [0, 0];
    for (let i = -40000; i <= 40000; i++) {
      const V = i * 2.5e-7;
      const w = Math.exp((-0.5 * C * V * V) / (kB * T));
      w0 += w;
      w2 += w * V * V;
    }
    const sigmaV = Math.sqrt(w2 / w0);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [segments, 1230 / segments] },
      p4: { type: 'tuple', value: [sigmaV * 1e3, (C * sigmaV) / e] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
