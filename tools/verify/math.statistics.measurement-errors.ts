// 独立验算 math.statistics.measurement-errors 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：把式子当黑箱，误差用两边各挪一点的差商量出来；再造一堆带噪声的角度，看半径散得多开。
// 第 2 题：四种称法真的称很多回，数每件误差的标准差和两个误差的相关系数，逐条判选项。
// 第 3 题：和直接加；多出多少，把每个数的每一位数字都换一遍，看哪些和取整后得 5.48；差的误差由模拟量出来，再用两个方差相加核。
//   解答里的 5.47：最好的权不用公式，在 0 到 1 之间三分地找让方差最小的那一个。
// 第 4 题：混进去的份数用二分法解「平均分子量之比等于重量之比」；差的误差、份额的误差都由模拟的散布量出来，再用平方相加、差商核。
// 单独运行：npx tsx tools/verify/math.statistics.measurement-errors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 固定种子的均匀随机数（mulberry32）。 */
function generator(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const mean = (a: number[]): number => a.reduce((s, x) => s + x, 0) / a.length;
const cov = (a: number[], b: number[]): number => {
  const p = mean(a);
  const q = mean(b);
  return a.reduce((s, x, i) => s + (x - p) * (b[i] - q), 0) / a.length;
};
const sd = (a: number[]): number => Math.sqrt(cov(a, a));

/** 只量一个量时传过去的误差：两边各挪一点，看结果挪多少（差商），乘上误差。 */
const carried = (f: (x: number) => number, x: number, error: number): number => {
  const h = Math.abs(x) * 1e-6;
  return (Math.abs(f(x + h) - f(x - h)) / (2 * h)) * error;
};

/** 在 [lo, hi] 上找单谷函数最低的位置。 */
function lowest(f: (x: number) => number, lo: number, hi: number): number {
  for (let i = 0; i < 200; i++) {
    const a = lo + (hi - lo) / 3;
    const b = hi - (hi - lo) / 3;
    if (f(a) < f(b)) hi = b;
    else lo = a;
  }
  return (lo + hi) / 2;
}

/** 在 [lo, hi] 上找递增函数的零点。 */
function root(f: (x: number) => number, lo: number, hi: number): number {
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}

const judgedRight = (x: number, a: number, abs: number, rel: number): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.statistics.measurement-errors',
  notes: {
    p1: '差商得 10.2 角秒、5.88%；带噪声的角度模拟十万次，半径的散布约 5.9%；看小 8% 时偏大 18.1%。漏乘 2 的 20、2.9，照斜率的 16，偏小的 15 都判错',
    p2: '四种称法各称四十万回：分开称 1、1；甲加乙和甲减乙 0.71、0.71，相关系数是 0；甲加乙再单称甲 1、1.41。B 说和差两次称出的误差是 1.41，不对。只有 C 对',
    p3: '真的和 31.87，平均 5.312；照 5.48 倒推的和是 32.88，多 1.01。六个数各换一位数字，平均取整成 5.48 的，和都是 32.87，正好多 1；两个平均之差除以它的误差，公式和模拟都得 1.35，填 1.4。误差直接相加的 1.1、拿 5.48 相减的 0 都判错',
    p4: '两堆之差是误差的 35.4 倍，误差直接相加的 28、只看一堆的 37 都判错；二分法得 1.137%，用没有取整的 2.31017 得 1.133%，都是 1.1；误差模拟得万分之 3.2。只算一堆的误差得 3.0 或 1.0，直接相加得 4.1，都判错',
  },
  compute() {
    const rnd = generator(20261230);
    const gauss = (): number => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const near = (name: string, x: number, y: number, tol: number): void => {
      if (Math.abs(x - y) > tol) throw new Error(`${name}：两种办法不一致（${x}、${y}）`);
    };

    // ---- p1 ----
    const arcmin = Math.PI / 180 / 60;
    const height = 1; // 山高当作准的，比值里约掉
    const radius = (angle: number): number => (2 * height) / angle ** 2;
    const dip = 34 * arcmin;
    const first = (100 * carried(radius, dip, arcmin)) / radius(dip);
    const seconds = root((s) => carried(radius, dip, (s / 60) * arcmin) / radius(dip) - 0.01, 0, 100);
    const bent = 100 * (radius(0.92 * dip) / radius(dip) - 1);
    const noisy = Array.from({ length: 100_000 }, () => radius(dip + gauss() * arcmin * 0.1) / radius(dip));
    near('p1 模拟（噪声取十分之一角分，再乘 10）', 1000 * sd(noisy), first, 0.05);

    // ---- p2 ----
    const rounds = 400_000;
    /** 称法：每一次的两个系数（甲、乙各放哪一盘），再由两个读数的误差解出两件各自的误差。 */
    const weigh = (p: [number, number], q: [number, number]): { a: number; b: number; r: number } => {
      const det = p[0] * q[1] - p[1] * q[0];
      const ea: number[] = [];
      const eb: number[] = [];
      for (let i = 0; i < rounds; i++) {
        const u = gauss();
        const v = gauss();
        ea.push((u * q[1] - v * p[1]) / det);
        eb.push((p[0] * v - q[0] * u) / det);
      }
      return { a: sd(ea), b: sd(eb), r: cov(ea, eb) / sd(ea) / sd(eb) };
    };
    const apart = weigh([1, 0], [0, 1]);
    const both = weigh([1, 1], [1, -1]);
    const mixed = weigh([1, 1], [1, 0]);
    const is = (x: number, y: number): boolean => Math.abs(x - y) < 0.01;
    const claims = [
      both.a > 1.01 && both.b > 1.01, // A：说放在一起称，每件的误差会超过 1。甲加乙、甲减乙就是反例
      is(both.a, 1.41) && is(both.b, 1.41),
      is(both.a, 0.71) && is(both.b, 0.71) && is(both.r, 0),
      is(both.a, 0.71) && is(both.b, 0.71) && !is(both.r, 0),
      is(mixed.a, 0.71) && is(mixed.b, 0.71),
    ];
    if (!is(apart.a, 1) || !is(apart.b, 1)) throw new Error('p2：分开称的误差不是 1');
    const right = claims.flatMap((ok, i) => (ok ? [i + 1] : []));
    if (right.length !== 1) throw new Error(`p2：不是只有一个对（${right}）`);

    // ---- p3 ----
    const thin = [5.5, 5.61, 4.88, 5.07, 5.26, 5.55];
    const sum = thin.reduce((s, x) => s + x, 0);
    const over = 6 * 5.48 - sum;
    // 5.48 是取整过的，和落在 32.85 到 32.91，多出 0.98 到 1.04，整数只能是 1
    if (Math.round(6 * 5.475 - sum) !== 1 || Math.round(6 * 5.485 - sum) !== 1) throw new Error('p3：多出的整数定不下来');
    const spread = (w: number): number => (w * 0.12) ** 2 + ((1 - w) * 0.04) ** 2;
    const w = lowest(spread, 0, 1);
    const joined = w * mean(thin) + (1 - w) * 5.483;
    // 六个数各换一位数字，平均四舍五入成 5.48 的，和只能是多 1
    const slips = new Set<number>();
    for (const [i, x] of thin.entries()) {
      const digits = x.toFixed(2);
      for (const at of [0, 2, 3])
        for (let d = 0; d < 10; d++) {
          const read = Number(digits.slice(0, at) + d + digits.slice(at + 1));
          const total = thin.reduce((s, y, j) => s + (j === i ? read : y), 0);
          if (read !== x && (total / 6).toFixed(2) === '5.48') slips.add(Math.round(100 * (total - sum)) / 100);
        }
    }
    if (slips.size !== 1 || !slips.has(1)) throw new Error(`p3：看错一位能多出的不止一种（${[...slips]}）`);
    const apartBy = (5.483 - mean(thin)) / sd(Array.from({ length: 400_000 }, () => 0.04 * gauss() - 0.12 * gauss()));
    const apartExact = (5.483 - mean(thin)) / Math.hypot(0.12, 0.04);
    near('p3 差的误差', apartBy, apartExact, 0.01);
    near('p3 解答里的 5.47', joined, 5.47, 0.005);
    // 题面「误差约是 0.12」：由六个数自己核
    const se = Math.sqrt((cov(thin, thin) * 6) / 5 / 6);
    near('p3 细丝的误差', se, 0.12, 0.005);

    // ---- p4 ----
    const share = (air: number, made: number): number => root((x) => (28 * (1 - x) + 40 * x) / 28 - air / made, -1, 1);
    const percent = 100 * share(2.3102, 2.299);
    const raw = 100 * share(mean([2.3103, 2.31, 2.3102]), mean([2.3001, 2.299, 2.2987, 2.2985, 2.2987]));
    if (raw.toFixed(1) !== percent.toFixed(1)) throw new Error(`p4：取整前后不一致（${raw}、${percent}）`);
    const gap = (2.3102 - 2.299) / sd(Array.from({ length: 400_000 }, () => 0.0001 * gauss() - 0.0003 * gauss()));
    const gapExact = (2.3102 - 2.299) / Math.hypot(0.0001, 0.0003);
    near('p4 两堆差几倍', gap, gapExact, 0.2);
    const tried = Array.from({ length: 60_000 }, () => share(2.3102 + 0.0001 * gauss(), 2.299 + 0.0003 * gauss()));
    const exactly =
      1e4 * Math.hypot(carried((x) => share(x, 2.299), 2.3102, 0.0001), carried((x) => share(2.3102, x), 2.299, 0.0003));
    near('p4 误差', 1e4 * sd(tried), exactly, 0.04);

    // 各行依次是：照题面位数填的数、算出的数、题目的容差（绝对、相对）、该判错的数
    const checks: [string, number, number, [number, number], number[]][] = [
      ['p1 一', 10, seconds, [1e-9, 0.025], [20, 5, 34]],
      ['p1 二', 5.9, first, [1e-9, 0.025], [2.9, 11.8, 5.7]],
      ['p1 三', 18, bent, [1e-9, 0.025], [16, 15, 8, 9]],
      ['p3 一', 5.31, mean(thin), [0.05, 1e-3], [5.48, 5.4, 5.47]],
      ['p3 二', 1, Math.round(over), [0.05, 1e-3], [2, 6, 0.17, 0.1]],
      ['p3 三', 1.4, apartExact, [0.05, 1e-3], [1.1, 0, 0.2, 4.3, 1.5]],
      ['p4 一', 35, gapExact, [1e-9, 0.04], [28, 37.3, 112, 11]],
      ['p4 二', 1.1, percent, [1e-9, 0.04], [0.5, 0.8, 1.2, 1.6]],
      ['p4 三', 3.2, exactly, [1e-9, 0.04], [3, 1, 4.1, 1.4]],
    ];
    for (const [name, good, value, [abs, rel], wrong] of checks) {
      if (!judgedRight(good, value, abs, rel)) throw new Error(`${name}：照题面位数填 ${good} 会判错（${value}）`);
      for (const x of wrong) if (judgedRight(x, value, abs, rel)) throw new Error(`${name}：错答案 ${x} 会判对`);
    }
    if (process.env.SHOW) console.log({ slips, apartBy, apartExact, gap, gapExact, first, seconds, bent, apart, both, mixed, sum, over, w, joined, se, percent, raw, exactly, sim: 1e4 * sd(tried) });

    return {
      p1: { type: 'tuple', value: [seconds, first, bent] },
      p2: { type: 'choice', value: right },
      p3: { type: 'tuple', value: [mean(thin), Math.round(over), apartExact] },
      p4: { type: 'tuple', value: [gapExact, percent, exactly] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
