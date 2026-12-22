// 独立验算 physics.thermal-physics.density-of-states 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.density-of-states.ts
// 不代讲解里的态密度公式：状态一个一个地数编号，两个半径各数一次，按「主项加低一次的修正」外推到大盒子。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 正整数编号（三维），波矢是 (n1 π/a, n2 π/b, n3 π/c)，数出波数不超过 K 的有几组。 */
function count3(K: number, a: number, b: number, c: number): number {
  let s = 0;
  for (let i = 1; (i * Math.PI) / a <= K; i++) {
    const r1 = K * K - ((i * Math.PI) / a) ** 2;
    for (let j = 1; ((j * Math.PI) / b) ** 2 <= r1; j++) {
      s += Math.floor((c / Math.PI) * Math.sqrt(r1 - ((j * Math.PI) / b) ** 2) + 1e-12);
    }
  }
  return s;
}

/** 正整数编号（二维），正方形边长 L。 */
function count2(K: number, L: number): number {
  let s = 0;
  const r = (K * L) / Math.PI;
  for (let i = 1; i <= r; i++) s += Math.floor(Math.sqrt(r * r - i * i) + 1e-12);
  return s;
}

/** 个数 ≈ A K^d + B K^(d-1)，取 K 和 2K 两次计数消去 B，得到 A。 */
const leading3 = (K: number, a: number, b: number, c: number): number =>
  (count3(2 * K, a, b, c) - 4 * count3(K, a, b, c)) / (4 * K ** 3);
const leading2 = (K: number, L: number): number => (count2(2 * K, L) - 2 * count2(K, L)) / (2 * K * K);

/** 三维主项系数，精一些：K、2K、4K 三次计数，把 K² 和 K 两项都消去，再对几个 K 取平均压住零头的起伏。 */
function leading3Fine(a: number, b: number, c: number): number {
  const f = (K: number): number => count3(K, a, b, c) / K ** 3;
  const Ks = [301.3, 322.7, 347.9, 361.1, 379.3, 397.7, 411.9, 433.1];
  let s = 0;
  for (const K of Ks) {
    const [f1, f2, f4] = [f(K), f(2 * K), f(4 * K)];
    s += (4 * (2 * f4 - f2) - (2 * f2 - f1)) / 3;
  }
  return s / Ks.length;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.density-of-states',
  notes: {
    p1: '逐个数正整数编号，外推到大盒子，再取两个限度下的个数之比',
    p2: '逐条数编号：两种能量，边长 1 倍和 2 倍，质量 1 倍和 4 倍；C 直接比正弦在编号反号前后是否只差一个常数因子；A 的个数里没有温度，直接判错',
    p3: '由数出的主项系数求每段 4.4 Hz 里正好 3 种的频率，二分',
    p4: '数正方形里的正整数对，外推后除以面积和能量，自旋乘 2',
  },
  compute: () => {
    // p1：每个状态占着的机会相同，中子个数之比就是状态个数之比。单位取 ħ²/2m = 1。
    // 盒子取大，能量 E 时波数 √E；直接用两次计数之比再外推。
    const box = [Math.PI, 1.3 * Math.PI, 0.8 * Math.PI] as const;
    const A = leading3Fine(...box);
    const upTo = (E: number): number => {
      const K = 300 * Math.sqrt(E);
      // 主项系数在每个 K 上重新数，不假定它和 K 无关
      return leading3(K, ...box) * K ** 3;
    };
    const p1 = upTo(1.7) / upTo(2.5);

    // p2：能量 ε = k²/m（ħ²/2 = 1）
    const N = (E: number, m: number, s: number): number => {
      const K = Math.sqrt(m * E);
      return leading3(K, s * box[0], s * box[1], s * box[2]) * K ** 3;
    };
    const Es = [200 ** 2, 260 ** 2];
    const near = (x: number, y: number): boolean => Math.abs(x / y - 1) < 0.01;
    const every = (f: (E: number) => boolean): boolean => Es.every(f);
    // 一小段能量里的个数除以宽度
    const g = (E: number, m: number, s: number): number => (N(1.1 * E, m, s) - N(0.9 * E, m, s)) / (0.2 * E);
    // A：状态的编号和能量里没有温度，g 的算式里也没有它可以改的量，变大是错的
    const optA = false;
    const optB = every((E) => near(1 / g(E, 1, 2), 1 / g(E, 1, 1) / 8));
    // C：编号反号，正弦只差一个正负号，是同一个状态
    const xs = [0.3, 0.9, 1.7, 2.6];
    const ratios = xs.map((x) => Math.sin(-3 * x) / Math.sin(3 * x));
    const optC = !ratios.every((r) => Math.abs(r - ratios[0]) < 1e-9);
    const optD = every((E) => near(N(E, 4, 1), 8 * N(E, 1, 1)));
    // E：「差不多一样多」按差在两成以内算；实际是 1.83 倍
    const optE = every((E) => Math.abs((N(2 * E, 1, 1) - N(E, 1, 1)) / N(E, 1, 1) - 1) < 0.2);
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3：个数 = A' V k³（A' 由上面的盒子数出），每赫兹 dN/dν = 3 A' V (2π/v)³ ν²
    const perVolume = A / (box[0] * box[1] * box[2]);
    const v = 343;
    const below = (nu: number): number => perVolume * 50 * ((2 * Math.PI * nu) / v) ** 3;
    // 每赫兹的个数用很窄的中心差分取，再乘宽度
    const modesIn = (nu: number, w: number): number => ((below(nu + 0.01) - below(nu - 0.01)) / 0.02) * w;
    let [lo, hi] = [10, 5000];
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (modesIn(mid, 4.4) < 3) lo = mid;
      else hi = mid;
    }
    const p3 = lo;

    // p4：单位面积、单位能量里的个数，自旋乘 2
    const hbar = 1.055e-34;
    const m = 0.067 * 9.109e-31;
    const eV = 1.602e-19;
    const perArea = leading2(4000, Math.PI) / Math.PI ** 2; // 个数 = perArea · S · k²
    const k2PerJoule = (2 * m) / hbar ** 2;
    const p4 = (2 * perArea * k2PerJoule * eV * 1e-4) / 1e13;

    check(Math.abs(perVolume * 6 * Math.PI ** 2 - 1) < 2e-3, `三维主项系数外推得稳：${perVolume * 6 * Math.PI ** 2}`);
    check(Math.abs(perArea * 4 * Math.PI - 1) < 5e-4, `二维主项系数外推得稳：${perArea * 4 * Math.PI}`);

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
