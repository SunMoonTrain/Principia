// 独立验算 physics.quantum-mechanics.path-integrals 的 p1–p4（简单题、中等题）。
// p1 从数到的光子反推三支箭头的相位差，再真的把三支箭头加起来；乙处的计数允许两种旋向，两种都算；
// p2 不用讲解的定理：A、C 把切成 1 到 40 步的高斯积分一步步做（指数上二次项的系数逐步递推），看模随不随落脚处变、
//    加常数以后变不变；B 拿一条直着穿垒的折线和一条折回来的折线，照定义算 A^N e^{iS/ħ} 的模；D 直接加两支箭头；
//    E 把一圈弹簧化成简正模，照能量均分加出方均半径，颗数取到 20000；
// p3 作用量之差对时间数值积分，再用二分法找相位差正好是 π 的历时；
// p4 把虚时间切成 64 步，一步步做三个方向的高斯积分，得出挪到邻居和回到原处的权重之比；（2）用二分法找温度。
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
 * 不受力（可加常数势能 v0），取 m = ħ = 1，从原点走 n 步、总历时 t 的核在 x 处的值。
 * 每一步把 pre·e^{i a y²} 乘上 √(1/(2πiε)) e^{i(x−y)²/(2ε) − iεv0}，对 y 积分：∫e^{i(a+c)y² − 2icxy}dy，c = 1/(2ε)。
 */
function kernel(x: number, t: number, n: number, v0: number): C {
  const e = t / n;
  const c = 1 / (2 * e);
  const step: C = cmul([Math.sqrt(1 / (2 * Math.PI * e)), 0], cis(-Math.PI / 4 - e * v0));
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
    p1: '甲处两两相差 120°，三支箭头首尾接成正三角形，和是 0；乙处依次差 90°，和的长度等于一支，100。填 0、100。',
    p2: 'A 切成 1、2、7、40 步，|K| 在 x = 0、1、5 处全一样（错）；B 穿垒的和折回来的两条折线，模都是 |A|^N（对）；C 加常数以后折线的贡献变了，|K| 不变（对）；D 差一个 h，两支箭头同向，和是 2 倍（错）；E 简正模求和，温度变为四分之一，方均根半径变为 2 倍（对）。',
    p3: '相位差随历时变短而变大，正好是 π 时电子 0.678 微秒，灰尘 2.36×10³ 万年。常见错：漏掉余弦平方的平均二分之一（两个数都翻倍）；把 π 当 2π；漏乘 π²，都在容差以外。',
    p4: 'w = 0.314，填 0.31；液氢要冷到 4.55 K，填 4.6。从舍入过的 0.31 往下算得 4.60，也填 4.6。常见错：间距当一样算得 4.3；质量比用倒了；都在容差以外。',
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

    // ---------- p2 ----------
    const spots = [0, 1, 5];
    const flat = [1, 2, 7, 40].every((n) => spots.every((x) => Math.abs(mod(kernel(x, 1.3, n, 0)) - mod(kernel(0, 1.3, 1, 0))) < 1e-9));
    const optA = !flat;

    const wall = (x: number): number => (x > 1 && x < 2 ? 50 : 0);
    const through = polygon([0, 0.6, 1.2, 1.8, 2.4, 3], 1, wall);
    const back = polygon([0, 0.6, 0.9, 0.5, 0.2, -0.4], 1, wall);
    const optB = Math.abs(mod(through) / mod(back) - 1) < 1e-12;

    const raised = polygon([0, 0.6, 0.9, 0.5, 0.2, -0.4], 1, (x) => wall(x) + 0.7);
    const sameModulus = spots.every((x) => Math.abs(mod(kernel(x, 1.3, 7, 0.7)) - mod(kernel(x, 1.3, 7, 0))) < 1e-9);
    const optC = mod(cadd(raised, [-back[0], -back[1]])) > 1e-3 * mod(back) && sameModulus;

    const optD = mod(cadd(cis(0.4), cis(0.4 + 2 * Math.PI))) < 1e-9;
    check(mod(cadd(cis(0.4), cis(0.4 + Math.PI))) < 1e-9, 'p2 D：差半个 h 才抵消');

    const ratio = Math.sqrt(ringSquare(20000, 0.25) / ringSquare(20000, 1));
    // n 颗珠子时是 (1 − 1/n²)/4
    check(Math.abs(ringSquare(20000, 1) - 0.25) < 1e-8, 'p2 E：和例 2 的 ħ²/(4mkT) 一致');
    const optE = Math.abs(ratio - 2) < 1e-9;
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
    const p3 = [shortest(9.109e-31, 1e-6) * 1e6, shortest(1e-9, 1e15) / 3.156e7 / 1e4];

    // ---------- p4 ----------
    const w = hop(M_HE, 3.6, 2.17);
    const cold = bisect((t) => hop(0.504 * M_HE, 3.5, t) - w, 0.5, 50);
    const p4 = [w, cold];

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
