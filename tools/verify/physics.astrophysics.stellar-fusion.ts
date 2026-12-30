// 独立验算 physics.astrophysics.stellar-fusion 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：反应快慢一律对能量数值积分「麦克斯韦分布 × 穿墙机会」，势垒参数由质量、电荷和 α 算出；
// 爱丁顿的两颗星用二分法找温度；碳氮氧的四个窗口先由截面核表里的时间，再解平衡，也让一个核一站一站随机走。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-fusion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

const ALPHA = 1 / 137.035999;
const AMU = 931494.1; // keV
const KB = 8.617333e-8; // keV/K
const C = 2.99792458e10; // cm/s
const YEAR = 3.156e7; // s

interface Pair {
  m1: number;
  m2: number;
  zz: number;
  /** S(E)＝s＋s1·E＋s2·E²/2，keV·b，E 用 keV；s1、s2 不写就当常数 */
  s: number;
  s1?: number;
  s2?: number;
}
const PP: Pair = { m1: 1.00728, m2: 1.00728, zz: 1, s: 4.09e-22 };
const PN: Pair = { m1: 1.00728, m2: 13.9992, zz: 7, s: 1.68 };
const C12: Pair = { m1: 1.00728, m2: 11.9967, zz: 6, s: 1.44, s1: 2.71e-3, s2: 3.74e-5 };
const C13: Pair = { m1: 1.00728, m2: 13.0001, zz: 6, s: 6.1, s1: 1.04e-2, s2: 9.2e-5 };
const N15: Pair = { m1: 1.00728, m2: 14.9963, zz: 7, s: 7.3e4, s1: 337, s2: 13.2 };

const reduced = (p: Pair): number => ((p.m1 * p.m2) / (p.m1 + p.m2)) * AMU;
/** 伽莫夫能量 2μc²(παZ₁Z₂)²，keV */
const gamow = (p: Pair): number => 2 * reduced(p) * (Math.PI * ALPHA * p.zz) ** 2;

/** 对能量积分，返回 ⟨σv⟩（cm³/s，不计屏蔽）。 */
function rate(p: Pair, T: number): number {
  const kT = KB * T;
  const eg = gamow(p);
  const f = (E: number): number => (p.s + (p.s1 ?? 0) * E + ((p.s2 ?? 0) * E * E) / 2) * Math.exp(-E / kT - Math.sqrt(eg / E));
  const top = 60 * kT + 6 * (Math.sqrt(eg) * kT) ** (2 / 3);
  const n = 40_000;
  let sum = 0;
  for (let i = 1; i < n; i++) {
    sum += f((top * i) / n);
  }
  const integral = (sum * top) / n;
  return Math.sqrt(8 / (Math.PI * reduced(p))) * C * kT ** -1.5 * 1e-24 * integral;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-fusion',
  notes: {
    p1: '两个能量上的截面用对数算，再在 16.5 到 10 keV 之间把对数斜率一小段一小段加起来对一遍；每月 2 次变成平均约 1190 年一次，三位有效数字 1190。守十年的能量一边用二分法找，一边从 16.5 keV 起一小步一小步往下走，走到平均等满十年为止，都得 12.42 keV。E_G 由质量和电荷另算，约 2.37 万 keV。漏掉 1/E 时第一个数约 2000，第二个数 12.6，都判错。',
    p2: '不直接开方：设两颗星的温度比，用二分法找到每千克放热正好差 940 倍的那个比；再用对数逐项相加对一遍。940 由爱丁顿列的光度（150、0.01）除以质量（4.3、0.27）得来。1.8、15.5。忘了密度得 1.5、5.5，密度乘反了得 1.2、2.0，都判错。',
    p3: '一边照题给的 θ 算；另一边由质量、电荷算 E_G，对能量数值积分求 ⟨σv⟩，三问都在两位有效数字内一致：0.12、0.20、2.5。',
    p4: '表里四个时间先由截面核：S 取 2025 年评定的 S(0)、S′、S″，对能量数值积分，屏蔽统一乘 1.27，质子每立方厘米 3.14×10²⁵ 个，都在 2% 内对上。份额一边由四个窗口的速率方程逐步推到平衡，另一边让核随机排队（等待时间按指数分布抽），数最后停在哪个窗口、46 亿年里过了几圈。约 31 个、3.7 倍、15 圈。从 1200 万开到 7000 万开，碳-12 和碳-13 之比都在 3.7 到 3.9 之间。',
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
    check(Number(p1.toPrecision(3)) === 1190, `p1 三位有效数字 ${p1}`);
    const years = (E: number): number => (0.5 / 12) * Math.exp(lnSigma(16.5) - lnSigma(E));
    let lo = 10;
    let hi = 16.5;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (years(mid) > 10) lo = mid;
      else hi = mid;
    }
    // 从 16.5 keV 往下走，等待时间照对数斜率一步步变长，直到十年
    let e = 16.5;
    let wait10 = 0.5 / 12;
    const de = 1e-5;
    while (wait10 < 10) {
      const m = e - de / 2;
      wait10 *= Math.exp((-1 / m + 0.5 * Math.sqrt(eg) * m ** -1.5) * de);
      e -= de;
    }
    agree(e, lo, 'p1 往下走到十年', 1e-5);
    check(lo.toPrecision(3) === '12.4', `p1 十年 ${lo}`);
    // 漏掉 1/E（也就是只算提示里的头一步）得 12.59，容差 0.01 要分得开
    const no1E = eg / (Math.sqrt(eg / 16.5) + Math.log(240)) ** 2;
    check(Math.abs(no1E / lo - 1) > 0.01 && no1E.toPrecision(3) === '12.6', `p1 漏掉 1/E ${no1E}`);

    // p2
    const hotter = (n: number): number => {
      let a = 1;
      let b = 100;
      for (let i = 0; i < 100; i++) {
        const t = (a + b) / 2;
        // 每千克放热之比：密度是 1/61，温度是 t 倍
        if ((1 / 61) * t ** n < 940) a = t;
        else b = t;
      }
      return a;
    };
    const p2 = [hotter(18), hotter(4)];
    agree(18 * Math.log(p2[0]), Math.log(940) + Math.log(61), 'p2 十八次方', 1e-9);
    agree(4 * Math.log(p2[1]), Math.log(940) + Math.log(61), 'p2 四次方', 1e-9);
    check(p2.map((v) => v.toFixed(1)).join(' ') === '1.8 15.5', `p2 ${p2.join(' ')}`);
    check(Math.abs(150 / 4.3 / (0.01 / 0.27) - 940) < 5, 'p2 放热之比由光度除以质量');

    // p3
    const t0 = 1.57e7;
    const t1 = 1.85e7;
    const f = (theta: number): number => theta * theta * Math.exp(-theta);
    const k = (t0 / t1) ** (1 / 3);
    const warm = f(60.82 * k) / f(60.82) / (f(13.5 * k) / f(13.5));
    const p3 = [0.01 * warm, 0.01 * (0.1 / 0.005), 0.01 * warm * (0.1 / 0.005)];
    const numeric = rate(PN, t1) / rate(PN, t0) / (rate(PP, t1) / rate(PP, t0));
    check(Math.abs(numeric / warm - 1) < 0.02, `p3 数值积分 ${numeric}，照 θ ${warm}`);
    check(p3.map((v) => v.toPrecision(2)).join(' ') === '0.12 0.20 2.5', `p3 ${p3.join(' ')}`);
    check((0.01 * numeric).toPrecision(2) === '0.12' && (0.2 * numeric).toPrecision(2) === '2.5', 'p3 数值积分的两位有效数字');

    // p4
    const wait = [74e4, 20e4, 3.0e8, 6300];
    const waitFrom = (p: Pair, T: number): number => 1 / (3.14e25 * 1.27 * rate(p, T)) / YEAR;
    [C12, C13, PN, N15].forEach((p, j) => {
      const w = waitFrom(p, t0);
      check(Math.abs(w / wait[j] - 1) < 0.02, `p4 第 ${j + 1} 个窗口 ${w}`);
    });
    for (const T of [1.2e7, t0, 2e7, 3e7, 5e7, 7e7]) {
      const r = waitFrom(C12, T) / waitFrom(C13, T);
      check(r > 3.7 && r < 3.9, `p4 碳的比，${T} 开 ${r}`);
    }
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
    const p4 = [1e4 * (1 - wait[2] / cycle), wait[0] / wait[1]];
    const rounds = 4.6e9 / cycle;
    agree(notN14, p4[0], 'p4 逐步推到平衡', 1e-3);
    agree(pop[0] / pop[1], p4[1], 'p4 平衡时碳-12 和碳-13 之比', 1e-3);
    // 随机走：从平衡的窗口里抽一个出发，等待时间按指数分布，过一次氮-15 算一圈
    let seed = 20261230;
    const rnd = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed + 0.5) / 4294967296;
    };
    let laps = 0;
    const ends = [0, 0, 0, 0];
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
      ends[j]++;
    }
    check(Math.abs(laps / walkers / rounds - 1) < 0.01, `p4 随机走 ${laps / walkers} 圈`);
    check(Math.abs((1e4 * (walkers - ends[2])) / walkers - p4[0]) < 12, `p4 随机走停下的窗口 ${ends.join(' ')}`);
    check(p4.map((v) => v.toPrecision(2)).join(' ') === '31 3.7', `p4 ${p4.join(' ')}`);

    return {
      p1: { type: 'tuple', value: [p1, lo] },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
