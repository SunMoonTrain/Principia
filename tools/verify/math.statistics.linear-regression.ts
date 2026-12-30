// 独立验算 math.statistics.linear-regression 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：直接写过两点的直线，误差一个一个量地传；另造二十万次带误差的长度去数散布。
// 第 2 题：用真的二十三届成绩（男子，1928–2024）照五种做法各拟合一遍，看印出的标准误差变小没有；「有没有多知道」另判：
//   原样抄两遍没有新数据，删点只是丢掉数据，补六届是真的新数据。
// 第 3 题：由福布斯的 17 对数从头拟合，再和只用题面给的几个和算的对。第 4 题：把每次的横坐标真的列出来算 S，次数一次一次加上去试。
// 单独运行：npx tsx tools/verify/math.statistics.linear-regression.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const mean = (a: number[]): number => a.reduce((s, x) => s + x, 0) / a.length;
const sumSq = (x: number[]): number => {
  const m = mean(x);
  return x.reduce((s, v) => s + (v - m) ** 2, 0);
};

interface Fit {
  slope: number;
  intercept: number;
  S: number;
  se: number;
  residuals: number[];
}
/** 最小二乘直线，斜率的标准误差照 s/√S，s² 是残差平方和除以 n−2。 */
function fit(x: number[], y: number[]): Fit {
  const mx = mean(x);
  const my = mean(y);
  const S = sumSq(x);
  const slope = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / S;
  const intercept = my - slope * mx;
  const residuals = x.map((v, i) => y[i] - intercept - slope * v);
  const s2 = residuals.reduce((s, r) => s + r * r, 0) / (x.length - 2);
  return { slope, intercept, S, se: Math.sqrt(s2 / S), residuals };
}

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

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/** 奥运会男子百米冠军：年份、秒数。 */
const MEN: [number, number][] = [
  [1900, 11.0], [1904, 11.0], [1908, 10.8], [1912, 10.8], [1920, 10.8], [1924, 10.6],
  [1928, 10.8], [1932, 10.3], [1936, 10.3], [1948, 10.3], [1952, 10.4], [1956, 10.5], [1960, 10.2], [1964, 10.0],
  [1968, 9.95], [1972, 10.14], [1976, 10.06], [1980, 10.25], [1984, 9.99], [1988, 9.92], [1992, 9.96], [1996, 9.84],
  [2000, 9.87], [2004, 9.85], [2008, 9.69], [2012, 9.63], [2016, 9.81], [2020, 9.8], [2024, 9.79],
];

/** 福布斯 1857 年：水开的华氏度数、气压（英寸汞柱）。 */
const FORBES: [number, number][] = [
  [194.5, 20.79], [194.3, 20.79], [197.9, 22.4], [198.4, 22.67], [199.4, 23.15], [199.9, 23.35], [200.9, 23.89], [201.1, 23.99],
  [201.4, 24.02], [201.3, 24.01], [203.6, 25.14], [204.6, 26.57], [209.5, 28.49], [208.6, 27.76], [210.7, 29.04], [211.9, 29.88], [212.2, 30.06],
];

export const verification: Verification = {
  lesson: 'math.statistics.linear-regression',
  notes: {
    p1: '斜率 242/176 = 1.375：一百万年前约 137.6 万英里，706.4 年后剩 1.75 英里；误差照两个长度各自的份量（5682 和 −5681）合成，是自己的 2.92%，造二十万次带误差的长度也是这个数。他自己说的 742 年判错',
    p2: '真的二十三届成绩：抄两遍、补六届、删三届印出的都变小；减 1928 不变；换毫秒变大一千倍。补六届是真的新数据，不算',
    p3: '由 17 对原始数据从头拟合：汽化热 41.71，放回第 12 点变 0.21；第 1 点抬高 0.0324 变 1.06。用题面给的四舍五入的数算，两位小数都一样',
    p4: '横坐标一个个列出来算 S：等距的从 28 次起不比甲差，27 次还差；丙是甲的 1.29 倍',
  },
  compute() {
    // ---- p1 ----
    const now = 973;
    const old = 1215;
    const rate = (old - now) / 176;
    const past = now + rate * 1e6;
    const left = (now - 1.75) / rate;
    const k = 1e6 / 176;
    const share = (5 * Math.hypot(k, 1 - k)) / past; // 长度 = 旧·k + 新·(1−k)
    const rnd = generator(20261230);
    const gauss = (): number => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const tries = 200_000;
    const guesses = Array.from({ length: tries }, () => {
      const a = old + 5 * gauss();
      const b = now + 5 * gauss();
      return b + ((a - b) / 176) * 1e6;
    });
    const spread = Math.sqrt(sumSq(guesses) / tries) / past;
    if (Math.abs(spread / share - 1) > 0.01) throw new Error(`p1：模拟的散布不对（${spread}、${share}）`);

    // ---- p2 ----
    const late = MEN.filter(([t]) => t >= 1928);
    if (late.length !== 23 || MEN.length !== 29) throw new Error('p2：届数不对');
    const run = (d: [number, number][]): Fit => fit(d.map((p) => p[0]), d.map((p) => p[1]));
    const base = run(late);
    const far = [...late.keys()].sort((i, j) => Math.abs(base.residuals[j]) - Math.abs(base.residuals[i])).slice(0, 3);
    const ways: { se: number; learned: boolean }[] = [
      { se: run([...late, ...late]).se, learned: false },
      { se: run(late.map(([t, y]) => [t - 1928, y])).se, learned: false },
      { se: run(late.map(([t, y]) => [t, 1000 * y])).se, learned: false },
      { se: run(MEN).se, learned: true },
      { se: run(late.filter((_, i) => !far.includes(i))).se, learned: false },
    ];
    const picked = ways.flatMap((w, i) => (w.se < base.se * (1 - 1e-6) && !w.learned ? [i + 1] : []));
    if (!(ways[3].se < base.se)) throw new Error('p2：补六届以后标准误差没有变小，题意要重看');

    // ---- p3 ----
    const x = FORBES.map(([f]) => 1000 / (((f - 32) * 5) / 9 + 273.15));
    const y = FORBES.map(([, p]) => Math.log(p));
    const without = (a: number[]): number[] => a.filter((_, i) => i !== 11);
    const clean = fit(without(x), without(y));
    const all = fit(x, y);
    const heat = -8.314 * clean.slope;
    const shift = 8.314 * Math.abs(all.slope - clean.slope);
    const online = clean.intercept + clean.slope * x[11];
    const lift = y.map((v, i) => (i === 11 ? online : i === 0 ? v + 0.0324 : v));
    const settled = y.map((v, i) => (i === 11 ? online : v));
    const shift1 = 8.314 * Math.abs(fit(x, lift).slope - fit(x, settled).slope);
    // 题面给的数
    const facts: [string, number, string, number][] = [
      ['斜率', clean.slope, '-5.017', 3],
      ['第 12 点高出', y[11] - online, '0.0324', 4],
      ['横坐标平均', mean(x), '2.7167', 4],
      ['S', all.S, '0.008880', 6],
      ['第 12 点横坐标', x[11], '2.7097', 4],
      ['第 1 点横坐标', x[0], '2.7516', 4],
    ];
    for (const [name, v, text, d] of facts) if (v.toFixed(d) !== text) throw new Error(`p3：题面的${name}不对（${v}）`);
    if (Math.max(...x) !== x[1]) throw new Error('p3：最冷的是哪一点要重看');
    const S = 0.00888;
    const byFacts = [8.314 * 5.017, (8.314 * (2.7167 - 2.7097) * 0.0324) / S, (8.314 * (2.7516 - 2.7167) * 0.0324) / S];
    [heat, shift, shift1].forEach((v, i) => {
      if (v.toFixed(2) !== byFacts[i].toFixed(2)) throw new Error(`p3：第 ${i + 1} 个数，原始数据和题面的数算出来不同（${v}、${byFacts[i]}）`);
    });

    // ---- p4 ----
    const even = (n: number): number[] => Array.from({ length: n }, (_, i) => i / (n - 1));
    const ends = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1];
    const target = sumSq(ends);
    let n = 2;
    while (sumSq(even(n)) < target - 1e-12) n++;
    for (let m = n; m < 400; m++) if (sumSq(even(m)) < target) throw new Error('p4：次数再多反而不够');
    const ratio = Math.sqrt(target / sumSq([0, 0, 0, 0.5, 0.5, 0.5, 0.5, 1, 1, 1]));

    // 照题面位数填要判对，常见的错答案要判错。
    const checks: [string, number, number, number, number[]][] = [
      ['p1 一', 138, past / 1e4, 0.5, [130, 137]],
      ['p1 二', 706, left, 0.5, [742, 708]],
      ['p1 三', 3, 100 * share, 0.5, [2, 4]],
      ['p3 一', 41.71, byFacts[0], 0.005, [41.5]],
      ['p3 二', 0.21, byFacts[1], 0.005, [0.03, 1.06, 0.23]],
      ['p3 三', 1.06, byFacts[2], 0.005, [0.21, 0.13]],
      ['p4 一', 28, n, 0, [27, 29, 30, 20, 10]],
      ['p4 二', 1.29, ratio, 0.005, [1.67, 1, 1.25]],
    ];
    for (const [name, right, value, abs, wrong] of checks) {
      if (!judgedRight(right, value, abs)) throw new Error(`${name}：照题面位数填 ${right} 会判错（${value}）`);
      for (const w of wrong) if (judgedRight(w, value, abs)) throw new Error(`${name}：错答案 ${w} 会判对`);
    }
    if (process.env.SHOW) console.log({ past, left, share, spread, base: base.se, ways, far: far.map((i) => late[i]), heat, shift, shift1, byFacts, n, ratio });

    return {
      p1: { type: 'tuple', value: [past / 1e4, left, 100 * share] },
      p2: { type: 'choice', value: picked },
      p3: { type: 'tuple', value: byFacts },
      p4: { type: 'tuple', value: [n, ratio] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
