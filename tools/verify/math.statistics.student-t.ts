// 独立验算 math.statistics.student-t 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：两个独立同散布的正态数，点的方向均匀，把一圈方向逐个试过去数 T 够大的份数，不用 arctan 的公式。
// 第 2 题：把身高分到一格一格里，各格份额的四次方（八次方）加起来；再造一堆真的卡片，照五种做法各发很多手去数。第 3 题：先固定 s 再对 s 积分，不用题面的公式，另用模拟核一遍。第 4 题：照定义算。
// 单独运行：npx tsx tools/verify/math.statistics.student-t.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (z: number): number => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);

/** 标准正态分布在 x > 0 以外的尾巴 P(Z > x)，从 x 往外积 12 格，辛普森公式（x 很大时也准）。 */
function tail(x: number): number {
  const m = 600;
  const h = 12 / m;
  let s = phi(x) + phi(x + 12);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * phi(x + i * h);
  return (s * h) / 3;
}
const Phi = (x: number): number => (x >= 0 ? 1 - tail(x) : tail(-x));

const mean = (a: number[]): number => a.reduce((s, x) => s + x, 0) / a.length;
/** 平均除以它的标准误差（s 除以 n−1 再开方）。 */
function tOf(a: number[], mu = 0): number {
  const m = mean(a);
  const s = Math.sqrt(a.reduce((q, x) => q + (x - m) ** 2, 0) / (a.length - 1));
  return (m - mu) / (s / Math.sqrt(a.length));
}

/** 数是 4 个时 P(|T| > c)：Q/σ² 是三个标准正态数的平方和，r = √Q/σ 的密度是 √(2/π)·r²·e^(−r²/2)，对 r 积分。 */
function beyond4(c: number): number {
  const m = 1200;
  const h = 12 / m;
  let s = 0;
  for (let i = 1; i < m; i++) {
    const r = i * h;
    s += (i % 2 ? 4 : 2) * Math.sqrt(2 / Math.PI) * r * r * Math.exp((-r * r) / 2) * 2 * tail((c * r) / Math.sqrt(3));
  }
  return (s * h) / 3;
}

/**
 * 身高是正态的（标准差 sd，原文是 2.54 英寸；中心取 centre），记到 cell 英寸一格。一手 k 张全落进同一格的机会：各格份额的 k 次方之和。
 * tall 为真时只留高于中心的一半人。
 */
function allSame(cell: number, k: number, centre: number, tall = false, sd = 2.54): number {
  let sum = 0;
  for (let i = Math.floor(40 / cell); i * cell < 100; i++) {
    const lo = Math.max((i - 0.5) * cell - centre, tall ? 0 : -Infinity);
    const hi = (i + 0.5) * cell - centre;
    if (hi <= lo) continue;
    const share = (Phi(hi / sd) - (lo === -Infinity ? 0 : Phi(lo / sd))) * (tall ? 2 : 1);
    sum += share ** k;
  }
  return sum;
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

export const verification: Verification = {
  lesson: 'math.statistics.student-t',
  notes: {
    p1: '两个差的平均 0.95、标准误差 0.45，T = 2.111。把方向一圈均分成四百万份逐个试，T 不小于它的占 14.09%，1−q 比 q 是 6.10。错答案 33（戈塞特）、两头合算的 28%、2.5 比 1、照正态表的 1.7%、57 比 1 都判错',
    p2: '750 手里四个数全同的平均约 1.4 手（他碰上 3 手），标准差照题面取两英寸半是 1.5 手，解答写「约有一手半」；三万人仍约 1.4；写成厘米不变；记到毫米约 0.0001；一手八张约 0.0006；只留高个子的一半约 8 到 12 手，看格子怎样落。发真卡片去数，和各格份额算出的合得上',
    p3: '先固定 s 再对 s 积分：0.1663 和 0.01325，乘 750 得 124.74 和 9.94；解答里的 1.96 处得 108.64；正态的 52、0.0001 和他数到的 133 都判错',
    p4: '照定义算：4.06 变成 1.28，极限 1（用 46 亿代），删掉 4.6 那个得 5.66',
  },
  compute() {
    // ---- p1 ----
    const t2 = tOf([0.5, 1.4]);
    const parts = 4_000_000;
    let hit = 0;
    for (let i = 0; i < parts; i++) {
      const angle = (2 * Math.PI * (i + 0.5)) / parts;
      if (tOf2(Math.cos(angle), Math.sin(angle)) >= t2) hit++;
    }
    const q = hit / parts;
    const odds = (1 - q) / q;

    // ---- p2 ----
    const rnd = generator(20261230);
    const gauss = (): number => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const centre = 65.5;
    const heights = (size: number): number[] => Array.from({ length: size }, () => centre + 2.54 * gauss());
    /** 真的发牌：洗匀（不放回）抽 k 张，数整手写着同一个数的，折合成每 750 手几手。 */
    const deal = (cards: string[], k: number): number => {
      const hands = 1_500_000;
      let same = 0;
      for (let i = 0; i < hands; i++) {
        const taken = new Set<number>();
        while (taken.size < k) taken.add(Math.floor(rnd() * cards.length));
        const [first, ...rest] = [...taken].map((j) => cards[j]);
        if (rest.every((v) => v === first)) same++;
      }
      return (750 * same) / hands;
    };
    const people = heights(3000);
    const inch = (h: number): string => String(Math.round(h));
    const now = deal(people.map(inch), 4);
    const dealt = [
      deal(heights(30000).map(inch), 4),
      deal(people.map((h) => (Math.round(h) * 2.54).toFixed(2)), 4),
      deal(people.map((h) => String(Math.round(h * 25.4))), 4),
      deal(people.map(inch), 8),
      deal([...people].sort((a, b) => a - b).slice(1500).map(inch), 4),
    ];
    const base = 750 * allSame(1, 4, centre);
    const summed = [base, base, 750 * allSame(1 / 25.4, 4, centre), 750 * allSame(1, 8, centre), 750 * allSame(1, 4, centre, true)];
    const fewer = (list: number[], from: number): number[] => list.flatMap((v, i) => (v < from / 2 ? [i + 1] : []));
    const broken = fewer(summed, base);
    if (String(broken) !== String(fewer(dealt, now))) throw new Error(`p2：两种办法不一致（${summed}；${dealt}）`);
    if (Math.abs(now - base) > 0.25 || summed[4] < 4 * base || dealt[4] < 4 * now) throw new Error(`p2：1.4 手或高个子那一项不对（${base}、${now}、${summed[4]}、${dealt[4]}）`);

    const rounded = [750 * allSame(1, 4, centre, false, 2.5), 750 * allSame(1, 4, centre, true, 2.5)];
    if (rounded[0].toFixed(1) !== '1.5' || Math.abs(rounded[1] - 10) > 2.5) throw new Error(`p2：标准差取两英寸半时，解答的一手半、十手上下不对（${rounded}）`);

    // ---- p3 ----
    const many = 750 * beyond4(1.82);
    const wild = 750 * beyond4(5.28);
    for (const c of [1.82, 1.96, 5.28]) {
      const u = c / Math.sqrt(3);
      if (Math.abs(1 - (2 / Math.PI) * (Math.atan(u) + u / (1 + u * u)) - beyond4(c)) > 1e-7) throw new Error('p3：题面的公式不对');
    }
    if (Math.round(1500 * tail(1.82)) !== 52 || (1500 * tail(5.28)).toFixed(4) !== '0.0001') throw new Error('p3：题面的正态数不对');
    if (Math.round(750 * beyond4(1.96)) !== 109) throw new Error('p3：解答的 109 手不对');
    let far = 0;
    const tried = 1_000_000;
    for (let i = 0; i < tried; i++) if (Math.abs(tOf([gauss(), gauss(), gauss(), gauss()])) > 1.82) far++;
    if (Math.abs((750 * far) / tried - many) > 1.2) throw new Error(`p3：模拟和积分不一致（${(750 * far) / tried}、${many}）`);

    // ---- p4 ----
    const drug = [1.2, 2.4, 1.3, 1.3, 0, 1.0, 1.8, 0.8, 4.6, 1.4];
    if (tOf(drug).toFixed(2) !== '4.06') throw new Error('p4：题面的 4.06 不对');
    const swap = (x: number): number => tOf(drug.map((v) => (v === 4.6 ? x : v)));
    const slip = swap(46);
    const limit = swap(4.6e9);
    const dropped = tOf(drug.filter((v) => v !== 4.6));

    const checks: [string, number, number, number, number[]][] = [
      ['p1 一', 14, 100 * q, 0.5, [28, 2, 3, 13, 16]],
      ['p1 二', 6, odds, 0.4, [33, 7, 5, 3]],
      ['p3 一', 125, many, 0.6, [52, 133, 109, 62]],
      ['p3 二', 10, wild, 0.6, [0, 13, 1]],
      ['p4 一', Number(slip.toFixed(2)), slip, 0.006, [4.06, 12.86]],
      ['p4 二', 1, limit, 0.006, [0, 10, 3.16]],
      ['p4 三', Number(dropped.toFixed(2)), dropped, 0.006, [4.06, 3.6]],
    ];
    for (const [name, right, value, abs, wrong] of checks) {
      if (!judgedRight(right, value, abs)) throw new Error(`${name}：照题面位数填 ${right} 会判错（${value}）`);
      for (const w of wrong) if (judgedRight(w, value, abs)) throw new Error(`${name}：错答案 ${w} 会判对`);
    }
    if (process.env.SHOW) console.log({ t2, q, odds, now, dealt, summed, many, wild, slip, limit, dropped });

    return {
      p1: { type: 'tuple', value: [100 * q, odds] },
      p2: { type: 'choice', value: broken },
      p3: { type: 'tuple', value: [many, wild] },
      p4: { type: 'tuple', value: [slip, Math.round(limit * 1e6) / 1e6, dropped] },
    };
  },
};

/** 只有两个数时的 T，写快一点。 */
function tOf2(x: number, y: number): number {
  return (x + y) / 2 / (Math.abs(x - y) / 2);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
