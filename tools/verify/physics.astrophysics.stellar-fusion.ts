// 独立验算 physics.astrophysics.stellar-fusion 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：反应快慢一律对能量数值积分「麦克斯韦分布 × 穿墙机会」，峰的位置在积分的格点上找，势垒参数由质量、电荷和 α 算出；
// 不漏热的罐子逐步积分；碳氮氧的四个窗口既解平衡，也让一个核一站一站随机走 46 亿年。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-fusion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const ALPHA = 1 / 137.035999;
const AMU = 931494.1; // keV
const KB = 8.617333e-8; // keV/K
const C = 2.99792458e10; // cm/s
const NA = 6.02214e23;
const KEV = 1.602177e-16; // J

interface Pair {
  m1: number;
  m2: number;
  zz: number;
  /** S(0)，keV·b */
  s: number;
}
const PP: Pair = { m1: 1.00728, m2: 1.00728, zz: 1, s: 4.09e-22 };
const PD: Pair = { m1: 1.00728, m2: 2.01355, zz: 1, s: 2.0e-4 };
const PN: Pair = { m1: 1.00728, m2: 13.9992, zz: 7, s: 1.68 };

const reduced = (p: Pair): number => ((p.m1 * p.m2) / (p.m1 + p.m2)) * AMU;
/** 伽莫夫能量 2μc²(παZ₁Z₂)²，keV */
const gamow = (p: Pair): number => 2 * reduced(p) * (Math.PI * ALPHA * p.zz) ** 2;

/** 对能量积分，返回 ⟨σv⟩（cm³/s，S 当常数，不计屏蔽）和被积函数最高处的能量（keV）。 */
function rate(p: Pair, T: number): { sv: number; peak: number } {
  const kT = KB * T;
  const eg = gamow(p);
  const f = (E: number): number => Math.exp(-E / kT - Math.sqrt(eg / E));
  const top = 60 * kT + 6 * (Math.sqrt(eg) * kT) ** (2 / 3);
  const n = 40_000;
  let sum = 0;
  let best = 0;
  let peak = 0;
  for (let i = 1; i < n; i++) {
    const E = (top * i) / n;
    const v = f(E);
    sum += v;
    if (v > best) {
      best = v;
      peak = E;
    }
  }
  const integral = (sum * top) / n;
  const sv = Math.sqrt(8 / (Math.PI * reduced(p))) * C * kT ** -1.5 * p.s * 1e-24 * integral;
  return { sv, peak };
}

/** 主链、碳氮氧每立方厘米每秒放的热（J），质量份额 x、z14；主链每两次第一步放 26.2 MeV，循环每圈 25.0 MeV。 */
function heat(T: number, rho: number, x: number, z14: number): { pp: number; cno: number } {
  const nH = (rho * x * NA) / 1.00728;
  const nN = (rho * z14 * NA) / 14.003;
  return { pp: 0.5 * nH * nH * rate(PP, T).sv * 13.1e3 * KEV, cno: nH * nN * rate(PN, T).sv * 25.0e3 * KEV };
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-fusion',
  notes: {
    p1: '两个能量上的截面用对数算，再在 16.5 到 10 keV 之间把对数斜率一小段一小段加起来对一遍；每月 2 次变成平均约 1190 年一次，两位有效数字 1200。E_G 由质量和电荷另算，约 2.37 万 keV。漏掉 1/E 会得约 2000，判错。',
    p2: '全部由数值积分判：温度加倍峰只搬到 1.59 倍（A 错）；氮的峰是质子的 4.5 倍，峰上穿墙机会之比约 2×10⁻¹⁴（B 对）；温度从 1570 万开降到 1400、1200 万开，碳氮氧的份额一路变小（C 错）；氘核的平衡份额约 10⁻¹⁸（D 错）；罐子逐步积分，温度一直升，放热在氢剩一成以前、温度到一亿开以前一路加快（更热时碳氮氧受氧-15 衰变封顶，不再查这一条）（E 对）。',
    p3: '一边照题给的 θ 算；另一边由质量、电荷算 E_G，对能量数值积分求 ⟨σv⟩，三问都在两位有效数字内一致：0.12、0.20、2.5。',
    p4: '一边由四个窗口的速率方程解平衡（用幂法求不变分布）；另一边让核随机排队（等待时间按指数分布抽），数 46 亿年里过了几圈、不在氮-14 的份额。约 32 个、15 圈。',
  },
  compute() {
    // p1
    const eg = 2.36e4;
    const lnSigma = (E: number): number => -Math.log(E) - Math.sqrt(eg / E);
    const p1 = (0.5 / 12) * Math.exp(lnSigma(16.5) - lnSigma(10));
    let acc = 0;
    const n1 = 200_000;
    for (let i = 0; i < n1; i++) {
      const E = 10 + (6.5 * (i + 0.5)) / n1;
      acc += (-1 / E + 0.5 * Math.sqrt(eg) * E ** -1.5) * (6.5 / n1);
    }
    agree((0.5 / 12) * Math.exp(acc), p1, 'p1 对数斜率逐段相加', 1e-6);
    const he: Pair = { m1: 3.01493, m2: 3.01493, zz: 4, s: 1 };
    check(Math.abs(gamow(he) / eg - 1) < 0.01, `p1 E_G 另算 ${gamow(he)}`);
    check(Number(p1.toPrecision(2)) === 1200, `p1 两位有效数字 ${p1}`);

    // p2
    const T0 = 1.57e7;
    const a = rate(PP, 2 * T0).peak / rate(PP, T0).peak;
    const peakPP = rate(PP, T0).peak;
    const peakPN = rate(PN, T0).peak;
    const wall = Math.exp(-Math.sqrt(gamow(PN) / peakPN) + Math.sqrt(gamow(PP) / peakPP));
    const optB = peakPN / peakPP > 4 && peakPN / peakPP < 5 && wall < 1e-12;
    const share = (T: number): number => {
      const h = heat(T, 150, 0.35, 0.006);
      return h.cno / (h.cno + h.pp);
    };
    const optC = share(1.4e7) > share(T0) || share(1.2e7) > share(1.4e7);
    // 氘核：造得多快就用掉多快时，氘核和质子的个数之比
    const dOverH = (0.5 * rate(PP, T0).sv) / rate(PD, T0).sv;
    const optD = dOverH > 0.1;
    // 罐子：密度不变、不漏热，气体的热容取 (3/2)k×粒子数，加上辐射；只算主链和氮-14（温度很高时它的快慢另有上限，取氧-15 衰变 122 秒封顶）
    const rho = 150;
    let T = T0;
    let x = 0.35;
    let rising = true;
    let faster = true;
    let lastPower = 0;
    let steps = 0;
    while (x > 0.03 && steps < 100_000) {
      const h = heat(T, rho, x, 0.006);
      const cap = ((rho * 0.006 * NA) / 14.003 / 122) * 25.0e3 * KEV;
      const power = h.pp + Math.min(h.cno, cap);
      if (x > 0.1 && T < 1e8 && power < lastPower) faster = false;
      lastPower = power;
      const nH = (rho * x * NA) / 1.00728;
      const particles = nH * 2 + ((rho * (1 - x) * NA) / 4.0026) * 3;
      const heatCap = 1.5 * particles * 1.380649e-23 + 4 * 7.5657e-22 * T ** 3;
      const dt = Math.min((0.01 * T * heatCap) / power, (0.02 * nH * 6.55e3 * KEV) / power);
      const T1 = T + (power * dt) / heatCap;
      if (T1 <= T) rising = false;
      T = T1;
      x -= ((power * dt) / (6.55e3 * KEV) / nH) * x;
      steps++;
    }
    const optE = rising && faster && x <= 0.03;
    check(Math.abs(a - 1.587) < 0.01, `p2 A 峰搬到 ${a} 倍`);
    check(dOverH < 1e-16, `p2 D 氘核和质子之比 ${dOverH}`);
    const p2 = chosen([a > 1.9, optB, optC, optD, optE]);

    // p3
    const t0 = 1.57e7;
    const t1 = 1.85e7;
    const f = (theta: number): number => theta * theta * Math.exp(-theta);
    const k = (t0 / t1) ** (1 / 3);
    const warm = f(60.82 * k) / f(60.82) / (f(13.5 * k) / f(13.5));
    const p3 = [0.01 * warm, 0.01 * (0.1 / 0.005), 0.01 * warm * (0.1 / 0.005)];
    const numeric = rate(PN, t1).sv / rate(PN, t0).sv / (rate(PP, t1).sv / rate(PP, t0).sv);
    check(Math.abs(numeric / warm - 1) < 0.02, `p3 数值积分 ${numeric}，照 θ ${warm}`);
    check(p3.map((v) => v.toPrecision(2)).join(' ') === '0.12 0.20 2.5', `p3 ${p3.join(' ')}`);
    check((0.01 * numeric).toPrecision(2) === '0.12' && (0.2 * numeric).toPrecision(2) === '2.5', 'p3 数值积分的两位有效数字');

    // p4
    const wait = [79e4, 16e4, 3.0e8, 7600];
    // 平衡：每个窗口流出的一样多。用很小的时间步反复推，直到不变
    let pop = [1, 1, 1, 1];
    const h4 = 4000;
    for (let i = 0; i < 2_000_000; i++) {
      const out = pop.map((v, j) => (v * h4) / wait[j]);
      pop = pop.map((v, j) => v - out[j] + out[(j + 3) % 4]);
    }
    const total = pop.reduce((s, v) => s + v, 0);
    const notN14 = (1e4 * (total - pop[2])) / total;
    const cycle = wait.reduce((s, v) => s + v, 0);
    const p4 = [1e4 * (1 - wait[2] / cycle), 4.6e9 / cycle];
    agree(notN14, p4[0], 'p4 逐步推到平衡', 1e-3);
    // 随机走：从平衡的窗口里抽一个出发，等待时间按指数分布，过一次氮-15 算一圈
    let seed = 20261230;
    const rnd = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed + 0.5) / 4294967296;
    };
    let laps = 0;
    const walkers = 40_000;
    for (let w = 0; w < walkers; w++) {
      let r = rnd() * cycle;
      let j = 0;
      while (r > wait[j]) r -= wait[j++];
      let t = 0;
      for (;;) {
        t += -Math.log(rnd()) * wait[j];
        if (t > 4.6e9) break;
        if (j === 3) laps++;
        j = (j + 1) % 4;
      }
    }
    check(Math.abs(laps / walkers / p4[1] - 1) < 0.01, `p4 随机走 ${laps / walkers} 圈`);
    check(p4.map((v) => v.toPrecision(2)).join(' ') === '32 15', `p4 ${p4.join(' ')}`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
