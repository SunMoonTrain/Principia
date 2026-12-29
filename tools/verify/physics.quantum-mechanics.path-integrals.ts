// 独立验算 physics.quantum-mechanics.path-integrals 的 p1–p4（简单题、中等题）。
// p1 从数到的光子反推三支箭头的相位差，再真的把三支箭头加起来；乙处的计数允许两种旋向，两种都算；
//    另用「两条两条的计数相加，减去单条的」核一遍；
// p2 不用讲解的定理：A、B、C 把切成 1 到 40 步的高斯积分一步步做（指数上二次项的系数逐步递推），看模随不随落脚处变、
//    质量和历时都变 2 倍以后变不变、加常数以后变不变；D 把一圈弹簧化成简正模，照能量均分加出方均半径，颗数取到 20000；
//    E 照定义算折线的相位，用二分法找半途偏开多少时正好差 π，比较历时 1 和四分之一；
// p3 作用量之差对时间数值积分，再用二分法找相位差正好是 π 的偏离（1）、历时（2），另用解析式核一遍；
// p4 把虚时间切成 64 步，一步步做三个方向的高斯积分，得出挪到邻居和回到原处的权重之比；（2）用二分法找温度；
//    三个数另用热波长的写法 e^{-πd²/λ²} 核一遍。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.path-integrals.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cis = (t: number): C => [Math.cos(t), Math.sin(t)];
const mod = (a: C): number => Math.hypot(a[0], a[1]);

/** 在 [lo, hi] 里找 f 变号的地方。 */
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  const s = Math.sign(f(lo));
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (Math.sign(f(mid)) === s) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * 不受力（可加常数势能 v0），质量 m，取 ħ = 1，从原点走 n 步、总历时 t 的核在 x 处的值。
 * 每一步把 pre·e^{i a y²} 乘上 √(m/(2πiε)) e^{im(x−y)²/(2ε) − iεv0}，对 y 积分：∫e^{i(a+c)y² − 2icxy}dy，c = m/(2ε)。
 */
function kernel(x: number, t: number, n: number, v0: number, m = 1): C {
  const e = t / n;
  const c = m / (2 * e);
  const step: C = cmul([Math.sqrt(m / (2 * Math.PI * e)), 0], cis(-Math.PI / 4 - e * v0));
  let pre: C = step;
  let a = c;
  for (let j = 1; j < n; j++) {
    const s = a + c;
    pre = cmul(cmul(pre, step), cmul([Math.sqrt(Math.PI / s), 0], cis(Math.PI / 4)));
    a = c - (c * c) / s;
  }
  return cmul(pre, cis(a * x * x));
}

/** 一条折线的贡献 A^N e^{iS/ħ}，m = ħ = 1。 */
function polygon(points: number[], t: number, v: (x: number) => number): C {
  const n = points.length - 1;
  const e = t / n;
  let out: C = [1, 0];
  for (let j = 1; j <= n; j++) {
    const s = (points[j]! - points[j - 1]!) ** 2 / (2 * e) - e * v(points[j]!);
    out = cmul(out, cmul([Math.sqrt(1 / (2 * Math.PI * e)), 0], cis(s - Math.PI / 4)));
  }
  return out;
}

/** n 颗珠子、不受力的一圈，到中心的方均距离，以 ħ²/(m k) 为单位，t 是温度。 */
function ringSquare(n: number, t: number): number {
  let sum = 0;
  for (let k = 1; k < n; k++) sum += 1 / (4 * Math.sin((Math.PI * k) / n) ** 2);
  // 弹簧 κ = m n k²T²/ħ²，每个简正模每个方向上的方均是 kT/(κλ)，除以 n 平摊到每颗珠子
  return (3 * sum * t) / (n * t * t) / n;
}

const M_HE = 6.646e-27;
const HBAR = 1.055e-34;
const KB = 1.381e-23;

/** 挪开 d 和回到原处的权重之比：虚时间切 64 步，三个方向逐步做高斯积分。 */
function hop(mass: number, d: number, temp: number): number {
  const n = 64;
  const e = HBAR / (KB * temp) / n;
  const c = (mass * 1e-20) / (2 * HBAR * e); // 长度以埃计
  const weight = (v: number[]): number => {
    let [a, log] = [c, 0];
    for (let j = 1; j < n; j++) {
      log += (3 / 2) * Math.log(c / (a + c));
      a = c - (c * c) / (a + c);
    }
    return log - a * v.reduce((s, x) => s + x * x, 0);
  };
  return Math.exp(weight([d, 0, 0]) - weight([0, 0, 0]));
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.path-integrals',
  notes: {
    p1: '甲处两两相差 120°，三支箭头首尾接成正三角形，和是 0；乙处依次差 90°，和的长度等于一支，100，130 多出 30。填 0、100、30。',
    p2: 'A 切成 1、2、7、40 步，|K| 在 x = 0、1、5 处全一样（错）；B 质量、历时都变 2 倍，K 的模和辐角都不变（错）；C 加常数以后折线的贡献变了，|K| 不变（对）；D 简正模求和，温度变为四分之一，方均根半径变为 2 倍（对）；E 历时变为四分之一，差到 π 的偏离变为一半，越短越窄（错）。',
    p3: '碳 60 0.798 微米，灰尘 2.36×10³ 万年。常见错：漏掉余弦平方的平均二分之一；把 π 当 2π；漏乘 π²，都在容差以外。',
    p4: 'w = 0.314，填 0.31；液氢要冷到 4.55 K，填 4.6。从舍入过的 0.31 往下算得 4.60，也填 4.6。液氢 13.8 K 时 w = 0.0298，填 0.030。常见错：间距当一样算得 4.3，（3）用了氦的间距得 0.024；质量比用倒了；都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const three = (single: number, p12: number, p23: number, p13: number): number => {
      const angle = (p: number): number => Math.acos((p - 2 * single) / (2 * single));
      const totals: number[] = [];
      for (const s of [1, -1]) {
        for (const r of [1, -1]) {
          const [f2, f3] = [s * angle(p12), s * angle(p12) + r * angle(p23)];
          const arrows = [0, f2, f3].map((t) => cmul([Math.sqrt(single), 0], cis(t)));
          // 第 1、3 条的计数合得上，才是真的一组相位
          if (Math.abs(mod(cadd(arrows[0]!, arrows[2]!)) ** 2 - p13) > 1e-9) continue;
          totals.push(mod(arrows.reduce((a, b) => cadd(a, b), [0, 0] as C)) ** 2);
        }
      }
      check(totals.length > 0, 'p1 三个两缝的数合得拢');
      totals.forEach((v) => check(Math.abs(v - totals[0]!) < 1e-9, 'p1 两种旋向得同一个数'));
      return Math.round(totals[0]!);
    };
    const p1 = [three(100, 100, 100, 100), three(100, 200, 200, 0)];
    check(p1[0] === 100 + 100 + 100 - 300 && p1[1] === 200 + 200 + 0 - 300, 'p1 和两缝、单缝计数的加减一致');
    p1.push(130 - p1[1]!);

    // ---------- p2 ----------
    const spots = [0, 1, 5];
    const flat = [1, 2, 7, 40].every((n) => spots.every((x) => Math.abs(mod(kernel(x, 1.3, n, 0)) - mod(kernel(0, 1.3, 1, 0))) < 1e-9));
    const optA = !flat;

    const heavier = spots.map((x) => [mod(kernel(x, 2.6, 7, 0, 2)), mod(kernel(x, 1.3, 7, 0))] as const);
    const optB = heavier.every(([a, b]) => a < b * (1 - 1e-9));
    check(heavier.every(([a, b]) => Math.abs(a - b) < 1e-9), 'p2 B：质量、历时都变 2 倍，|K| 不变');

    const wall = (x: number): number => (x > 1 && x < 2 ? 50 : 0);
    const back = polygon([0, 0.6, 0.9, 0.5, 0.2, -0.4], 1, wall);
    const raised = polygon([0, 0.6, 0.9, 0.5, 0.2, -0.4], 1, (x) => wall(x) + 0.7);
    const sameModulus = spots.every((x) => Math.abs(mod(kernel(x, 1.3, 7, 0.7)) - mod(kernel(x, 1.3, 7, 0))) < 1e-9);
    const optC = mod(cadd(raised, [-back[0], -back[1]])) > 1e-3 * mod(back) && sameModulus;

    const ratio = Math.sqrt(ringSquare(20000, 0.25) / ringSquare(20000, 1));
    // n 颗珠子时是 (1 − 1/n²)/4
    check(Math.abs(ringSquare(20000, 1) - 0.25) < 1e-8, 'p2 D：和例 2 的 ħ²/(4mkT) 一致');
    const optD = Math.abs(ratio - 2) < 1e-9;

    // 从 0 走到 1，半途偏开 u 的两段折线，和直走的作用量之差正好是 πħ
    const free = (points: number[], t: number): number =>
      points.slice(1).reduce((sum, q, k) => sum + (q - points[k]!) ** 2 / (2 * (t / (points.length - 1))), 0);
    const width = (t: number): number => bisect((u) => free([0, 0.5 + u, 1], t) - free([0, 0.5, 1], t) - Math.PI, 0, 100);
    const optE = width(0.25) > width(1);
    check(Math.abs(width(0.25) / width(1) - 0.5) < 1e-9, 'p2 E：宽正比于历时的平方根');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const phase = (mass: number, x0: number, t: number): number => {
      const n = 2000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        s += 0.5 * mass * ((x0 * Math.PI) / t * Math.cos(Math.PI * u)) ** 2 * (t / n);
      }
      return s / HBAR;
    };
    const shortest = (mass: number, guess: number): number => bisect((t) => phase(mass, 1e-5, t) - Math.PI, guess / 100, guess * 100);
    const flight = 1.25 / 220;
    const bulge = bisect((x) => phase(1.2e-24, x, flight) - Math.PI, 1e-9, 1e-4);
    const p3 = [bulge * 1e6, shortest(1e-9, 1e15) / 3.156e7 / 1e4];
    check(Math.abs(bulge / Math.sqrt((4 * HBAR * flight) / (Math.PI * 1.2e-24)) - 1) < 1e-6, 'p3（1）和解析式一致');
    check(Math.abs((p3[1]! * 3.156e11) / ((Math.PI * 1e-9 * 1e-10) / (4 * HBAR)) - 1) < 1e-6, 'p3（2）和解析式一致');

    // ---------- p4 ----------
    const w = hop(M_HE, 3.6, 2.17);
    const cold = bisect((t) => hop(0.504 * M_HE, 3.5, t) - w, 0.5, 50);
    const frozen = hop(0.504 * M_HE, 3.5, 13.8);
    const p4 = [w, cold, frozen];
    const byWavelength = (mass: number, d: number, t: number): number =>
      Math.exp((-Math.PI * (d * 1e-10) ** 2) / ((2 * Math.PI * HBAR) ** 2 / (2 * Math.PI * mass * KB * t)));
    check(Math.abs(byWavelength(M_HE, 3.6, 2.17) / w - 1) < 1e-9, 'p4（1）热波长的写法一致');
    check(Math.abs(byWavelength(0.504 * M_HE, 3.5, cold) / w - 1) < 1e-9, 'p4（2）代回去一样大');
    check(Math.abs(byWavelength(0.504 * M_HE, 3.5, 13.8) / frozen - 1) < 1e-9, 'p4（3）热波长的写法一致');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
