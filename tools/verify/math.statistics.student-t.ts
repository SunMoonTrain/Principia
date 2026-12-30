// 独立验算 math.statistics.student-t 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：两个独立同散布的正态数，点的方向均匀，把一圈方向逐个试过去数 T 够大的份数，不用 arctan 的公式。
// 第 2 题：记到某一格的卡片，把一手四张的所有搭配连同机会全枚举；兄弟、换大堆用固定种子的模拟。第 3 题：先固定 s 再对 s 积分，不用题面的公式。第 4 题：照定义算。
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

/** 把正态读数（平均 11.5、标准差 0.55）记到 cell 一格，枚举一手四张的全部搭配，求 |T| > 3.18 的机会；四张全同而不等于 μ 时算超过。 */
function roundedBeyond(cell: number): { over: number; same: number } {
  const xs: number[] = [];
  const ps: number[] = [];
  for (let k = Math.round(8 / cell); k <= Math.round(15 / cell); k++) {
    const p = Phi(((k + 0.5) * cell - 11.5) / 0.55) - Phi(((k - 0.5) * cell - 11.5) / 0.55);
    if (p > 1e-7) {
      xs.push(k * cell);
      ps.push(p);
    }
  }
  const total = ps.reduce((s, p) => s + p, 0);
  const mu = xs.reduce((s, x, i) => s + (x * ps[i]) / total, 0);
  let over = 0;
  let same = 0;
  const n = xs.length;
  // 只走 a ≤ b ≤ c ≤ d，乘上排法数
  for (let a = 0; a < n; a++) for (let b = a; b < n; b++) for (let c = b; c < n; c++) for (let d = c; d < n; d++) {
    const counts = new Map<number, number>();
    for (const i of [a, b, c, d]) counts.set(i, (counts.get(i) ?? 0) + 1);
    let ways = 24;
    for (const k of counts.values()) for (let j = 2; j <= k; j++) ways /= j;
    const p = (ways * ps[a] * ps[b] * ps[c] * ps[d]) / total ** 4;
    if (a === d) same += p;
    if (a === d ? Math.abs(xs[a] - mu) > 1e-9 : Math.abs(tOf([xs[a], xs[b], xs[c], xs[d]], mu)) > 3.18) over += p;
  }
  return { over, same };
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
    p2: '记到两毫米：全枚举得 5.15%，和 5% 差不出来；记到整厘米：四张全同（s 是 0）的手就占 9.4%，别的手只有 0.3% 超过；兄弟两两相关 0.5 时约 25%；三千人、三万人的堆都约 5%。换单位、换均值散布不动 T',
    p3: '先固定 s 再对 s 积分：0.1449 和 0.01324，乘 750 得 108.64 和 9.94；正态的 37.5、0.0001 都判错',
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
    const fine = roundedBeyond(0.2);
    const coarse = roundedBeyond(1);
    const rnd = generator(20261230);
    const gauss = (): number => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
    const hands = 400_000;
    const share = (deal: () => number[], mu: number): number => {
      let k = 0;
      for (let i = 0; i < hands; i++) if (Math.abs(tOf(deal(), mu)) > 3.18) k++;
      return k / hands;
    };
    const pile = (size: number): number => {
      const cards = Array.from({ length: size }, () => 11.5 + 0.55 * gauss());
      return share(() => {
        const taken = new Set<number>();
        while (taken.size < 4) taken.add(Math.floor(rnd() * size));
        return [...taken].map((i) => cards[i]);
      }, mean(cards));
    };
    const cases: Record<string, number> = {
      A: beyond4(3.18),
      B: pile(30000),
      C: share(() => {
        const home = gauss() * Math.sqrt(0.5);
        return Array.from({ length: 4 }, () => home + gauss() * Math.sqrt(0.5));
      }, 0),
      D: coarse.over,
      E: fine.over,
    };
    if (Math.abs(pile(3000) - 0.05) > 0.004 || Math.abs(fine.over - 0.05) > 0.004) throw new Error(`p2：原来的堆就不是约 5%（记到两毫米 ${fine.over}）`);
    const broken = Object.keys(cases).flatMap((name, i) => (Math.abs(cases[name] - 0.05) > 0.01 ? [i + 1] : []));

    // ---- p3 ----
    const many = 750 * beyond4(1.96);
    const wild = 750 * beyond4(5.28);
    for (const c of [1.96, 5.28]) {
      const u = c / Math.sqrt(3);
      if (Math.abs(1 - (2 / Math.PI) * (Math.atan(u) + u / (1 + u * u)) - beyond4(c)) > 1e-7) throw new Error('p3：题面的公式不对');
    }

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
      ['p3 一', 109, many, 0.5, [38, 37, 145]],
      ['p3 二', 10, wild, 0.5, [0, 13, 1]],
      ['p4 一', Number(slip.toFixed(2)), slip, 0.006, [4.06, 12.86]],
      ['p4 二', 1, limit, 0.006, [0, 10, 3.16]],
      ['p4 三', Number(dropped.toFixed(2)), dropped, 0.006, [4.06, 3.6]],
    ];
    for (const [name, right, value, abs, wrong] of checks) {
      if (!judgedRight(right, value, abs)) throw new Error(`${name}：照题面位数填 ${right} 会判错（${value}）`);
      for (const w of wrong) if (judgedRight(w, value, abs)) throw new Error(`${name}：错答案 ${w} 会判对`);
    }
    if (process.env.SHOW) console.log({ t2, q, odds, fine, coarse, cases, many, wild, slip, limit, dropped });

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
