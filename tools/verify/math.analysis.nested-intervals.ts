// 独立验算 math.analysis.nested-intervals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.nested-intervals.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const same = (a: number[], b: number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i]);

/**
 * 按题目的规则二分：从 [a, b] 出发，keepRight(m) 为真时留下 [m, b]，否则留下 [a, m]。
 * 返回第 1 到第 count 个区间。端点都是二进制小数，浮点数算起来没有误差。
 */
function bisect(a: number, b: number, keepRight: (m: number) => boolean, count: number): [number, number][] {
  const intervals: [number, number][] = [[a, b]];
  while (intervals.length < count) {
    const [l, r] = intervals[intervals.length - 1];
    const m = (l + r) / 2;
    intervals.push(keepRight(m) ? [m, r] : [l, m]);
  }
  return intervals;
}

/** 把纸的一端 end 折到位置 x，折痕落在哪里：找 c，使 end 绕 c 翻过去正好落在 x（二分解 2c − end = x）。 */
function crease(end: number, x: number): number {
  let l = 0;
  let r = 1;
  for (let k = 0; k < 100; k++) {
    const c = (l + r) / 2;
    if (2 * c - end < x) l = c;
    else r = c;
  }
  return (l + r) / 2;
}

export const verification: Verification = {
  lesson: 'math.analysis.nested-intervals',
  notes: {
    p1: '办法一：头一道折痕取 0、0.01、…、1，逐轮照题目的折法（端点绕折痕翻过去，落在上一道折痕上）折 30 轮，看都停在哪里。办法二：只追踪折痕可能在的区间，从 [0, 1] 起每轮算两个端点，确认一个套一个、长度趋于 0，取公共点。两种办法结果相同。',
    p2: '五句话逐句判：某个分数在不在某个区间里。办法一：化成小数直接比较。办法二：全用整数，分数交叉相乘。两种办法结果相同。',
    p3: '办法一：从 29/1、30/1 起照题目的规则做，用整数交叉相乘比大小，找头一个和 77708431/2640858 相差不到 0.01 的。办法二：分母从 1 起逐个试，对每个分母取最接近的分子，头一个相差不到 0.01 的也是它。两种办法结果相同。',
    p4: '从 [1, 2] 起对 √2 实际二分（m² ≤ 2 留右半），中点到区间里最远的点的距离是区间长度的一半，找第一个小于 10⁻⁶ 的 n。',
  },
  compute() {
    // p1 办法一：真的折
    const round = (x: number): number => crease(0, crease(1, x));
    const ends = Array.from({ length: 101 }, (_, i) => {
      let x = i / 100;
      for (let k = 0; k < 30; k++) x = round(x);
      return x;
    });
    if (Math.max(...ends) - Math.min(...ends) > 1e-12) throw new Error('p1：停的地方和头一道折痕有关');
    // p1 办法二：折痕可能在的区间
    let I: [number, number] = [0, 1];
    for (let k = 0; k < 25; k++) {
      const J: [number, number] = [(1 + I[0]) / 4, (1 + I[1]) / 4];
      if (!(I[0] <= J[0] && J[0] <= J[1] && J[1] <= I[1])) throw new Error('p1：区间没有一个套一个');
      I = J;
    }
    const p1 = (I[0] + I[1]) / 2;
    if (Math.abs(p1 - ends[0]) > 1e-12) throw new Error('p1：两种办法结果不同');
    // 解答里说 A4 长边四轮以后误差不到 1 毫米
    const worst = Math.max(...[0, 1].map((x) => Math.abs(round(round(round(round(x)))) - p1))) * 297;
    if (!(worst < 1)) throw new Error('p1：四轮以后误差不小于 1 毫米');

    // p2：每个选项是「分数、区间、说它在里面还是在外面」
    type Frac = [bigint, bigint];
    const archimedes: [Frac, Frac] = [[223n, 71n], [22n, 7n]];
    const liuHui: [Frac, Frac] = [[3141024n, 1000000n], [3142704n, 1000000n]];
    const zuChongzhi: [Frac, Frac] = [[31415926n, 10000000n], [31415927n, 10000000n]];
    const claims: { value: Frac; box: [Frac, Frac]; saysInside: boolean }[] = [
      { value: [157n, 50n], box: liuHui, saysInside: false },
      { value: [355n, 113n], box: liuHui, saysInside: false },
      { value: [22n, 7n], box: liuHui, saysInside: true },
      { value: [157n, 50n], box: archimedes, saysInside: true },
      { value: [355n, 113n], box: zuChongzhi, saysInside: false },
    ];
    // 办法一：小数
    const dec = ([p, q]: Frac): number => Number(p) / Number(q);
    const p2 = claims.flatMap(({ value, box: [l, r], saysInside }, i) => {
      const inside = dec(l) <= dec(value) && dec(value) <= dec(r);
      return inside === saysInside ? [i + 1] : [];
    });
    // 办法二：整数交叉相乘
    const notAbove = ([a, b]: Frac, [c, d]: Frac): boolean => a * d <= c * b;
    const p2b = claims.flatMap(({ value, box: [l, r], saysInside }, i) => {
      const inside = notAbove(l, value) && notAbove(value, r);
      return inside === saysInside ? [i + 1] : [];
    });
    if (!same(p2, p2b)) throw new Error('p2：两种办法结果不同');
    // 题面说三个区间一个套一个
    const chain = [archimedes[0], liuHui[0], zuChongzhi[0], zuChongzhi[1], liuHui[1], archimedes[1]];
    if (!chain.every((v, i) => i === 0 || notAbove(chain[i - 1], v))) throw new Error('p2：三个区间没有一个套一个');
    // 解答里说题面上的三个分数都不在给出它的人自己的区间里，3927/1250 在刘徽的区间里
    const within = (v: Frac, [l, r]: [Frac, Frac]): boolean => notAbove(l, v) && notAbove(v, r);
    if (within([157n, 50n], liuHui) || within([22n, 7n], zuChongzhi) || within([355n, 113n], zuChongzhi)) {
      throw new Error('p2：有一个分数在给出它的人自己的区间里');
    }
    if (!within([3927n, 1250n], liuHui)) throw new Error('p2：3927/1250 不在刘徽的区间里');
    // 解答里说密率比祖冲之的上界大 2.2×10⁻⁷ 左右
    const over = dec([355n, 113n]) - dec(zuChongzhi[1]);
    if (!(over > 2.15e-7 && over < 2.25e-7)) throw new Error('p2：密率比上界大的不是 2.2×10⁻⁷ 左右');

    // p3 办法一：照规则做，T = P/Q
    const P = 77_708_431;
    const Q = 2_640_858;
    let l: [number, number] = [29, 1];
    let r: [number, number] = [30, 1];
    let p3: [number, number] | null = null;
    while (p3 === null) {
      const m: [number, number] = [l[0] + r[0], l[1] + r[1]];
      const diff = m[0] * Q - P * m[1]; // 都在 2^53 以内，精确
      if (Math.abs(diff) * 100 < m[1] * Q) p3 = m;
      else if (diff < 0) l = m;
      else r = m;
    }
    // p3 办法二：逐个分母试
    let q = 1;
    while (Math.abs(Math.round((P / Q) * q) / q - P / Q) >= 0.01) q++;
    if (!same(p3, [Math.round((P / Q) * q), q])) throw new Error('p3：两种办法结果不同');
    // 解答里说取中点时头一个是 1883/64
    const mids = bisect(29, 30, (m) => m < P / Q, 12).map(([a, b]) => (a + b) / 2);
    if (mids.find((m) => Math.abs(m - P / Q) < 0.01) !== 1883 / 64) throw new Error('p3：取中点时头一个不是 1883/64');

    // p4：二分逼近 √2，只知道 √2 在区间里时，|c_n − √2| 最坏是区间长度的一半
    const intervals = bisect(1, 2, (m) => m * m <= 2, 40);
    const p4 = intervals.findIndex(([a, b]) => (b - a) / 2 < 1e-6) + 1;
    // 题目说第 n 个区间的长度是 1/2^(n−1)，核对一下
    if (!intervals.every(([a, b], i) => b - a === 1 / 2 ** i)) throw new Error('区间长度和题目说的不一样');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
