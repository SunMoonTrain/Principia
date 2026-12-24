// 独立验算 math.analysis.subsequences 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.subsequences.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const sign = (n: number): number => (n % 2 === 0 ? 1 : -1);

export const verification: Verification = {
  lesson: 'math.analysis.subsequences',
  notes: {
    p1:
      '位置用 n/π 的小数部分表示，算到第 2×10⁶ 圈。A、B 看 k/π 离整数最近多近：浮点扫一遍 k ≤ 2×10⁶，再用 60 位的 1/π 做整数运算核对，都不为 0。' +
      'C 看相邻两点在圆周上的距离趋不趋于 0。D 照致密性定理的证明二分 15 次，每次都挑得出下标更大的项。E 把前 2×10⁶ 点排序，看相邻两点最近多近，并和办法 A 里的最近距离对照。',
    p2: '办法一：对每个可能的出生年份，用日历（Date 对象）逐年看有没有 2 月 29 日，数到第 21 个，挑出落在 1940 年的。再从出生那年起数，看 nₖ = 4k 一直对到第几个 k。办法二：用闰年个数的公式 ⌊y/4⌋ − ⌊y/100⌋ + ⌊y/400⌋ 反推出生年份；第 4k 年里数到的生日个数等于 k，才算对。',
    p3: '取 n ∈ [10⁷, 10⁷ + 3×10⁴] 的项排序，按间隔大于 0.01 分成几簇（每簇是一个收敛子列的项），每簇取平均，取到 10⁻⁶。',
    p4: '按题目的规则二分 3 次；「含无穷多项」用「有第 10⁵ 到 10⁶ 项里的项落在里面」判断。',
  },
  compute() {
    // p1：第三个轮子的位置
    const COUNT = 2_000_000;
    const pos = (n: number): number => (n / Math.PI) % 1;
    let nearest = 1;
    let nearestK = 0;
    for (let k = 1; k < COUNT; k++) {
      const d = Math.min(pos(k), 1 - pos(k));
      if (d < nearest) {
        nearest = d;
        nearestK = k;
      }
    }
    // 1/π 的前 60 位小数，整数运算核对最近的那个 k
    const SCALE = 10n ** 60n;
    const INV_PI = 318309886183790671537767526745028724068919291480912897495334n;
    const r = (BigInt(nearestK) * INV_PI) % SCALE;
    const exact = Number(r < SCALE - r ? r : SCALE - r) / 1e60;
    if (!(exact > 0) || Math.abs(exact - nearest) > 1e-9) throw new Error('p1：最近距离两种算法不一致');
    const canCoincide = exact === 0;
    const step = Math.min(pos(COUNT) - pos(COUNT - 1) + 1, Math.abs(pos(COUNT) - pos(COUNT - 1)));
    const converges = Math.min(step, 1 - step) < 1e-2;
    // D：二分，每次留下在后半段下标里仍有项的一半
    let bisectOk = true;
    let left = 0;
    let len = 1;
    let last = 0;
    for (let k = 0; k < 15; k++) {
      len /= 2;
      const inside = (a: number): number => {
        for (let n = last + 1; n <= COUNT; n++) if (pos(n) >= a && pos(n) < a + len) return n;
        return 0;
      };
      const right = inside(left + len);
      const chosen = right || inside(left);
      if (right) left += len;
      if (!chosen) bisectOk = false;
      last = chosen;
    }
    // E：排序后相邻两点最近多近
    const sorted = Float64Array.from({ length: COUNT }, (_, i) => pos(i + 1)).sort();
    let gap = 1;
    for (let i = 1; i < COUNT; i++) gap = Math.min(gap, sorted[i] - sorted[i - 1]);
    if (Math.abs(gap - nearest) > 1e-9) throw new Error('p1：两点最近的距离应当就是 k/π 离整数的最近距离');
    const arbitrarilyClose = gap < 1e-6;
    const p1 = [canCoincide, canCoincide, converges, bisectOk, arbitrarilyClose].flatMap((ok, i) => (ok ? [i + 1] : []));

    // p2：第 21 个生日在 1940 年
    const hasFeb29 = (y: number): boolean => new Date(Date.UTC(y, 1, 29)).getUTCMonth() === 1;
    const births: number[] = [];
    for (let b = 1801; b < 1940; b++) {
      if (!hasFeb29(b)) continue;
      let count = 0;
      let y = b;
      while (count < 21) if (hasFeb29(++y)) count++;
      if (y === 1940) births.push(b);
    }
    if (births.length !== 1) throw new Error('p2：出生年份不唯一');
    const leaps = (y: number): number => Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400);
    let birth2 = 1940;
    while (leaps(1940) - leaps(birth2) < 21 || leaps(birth2) === leaps(birth2 - 1)) birth2--;
    if (birth2 !== births[0]) throw new Error('p2：两种办法不一致');
    const birthdays: number[] = [];
    for (let y = births[0] + 1; y <= 1940; y++) if (hasFeb29(y)) birthdays.push(y - births[0]);
    const lastGood = birthdays.findIndex((n, i) => n !== 4 * (i + 1));
    let lastGood2 = 0;
    const isLeap = (y: number): boolean => leaps(y) > leaps(y - 1);
    while (isLeap(birth2 + 4 * (lastGood2 + 1)) && leaps(birth2 + 4 * (lastGood2 + 1)) - leaps(birth2) === lastGood2 + 1) lastGood2++;
    if (birthdays.length !== 21 || lastGood !== lastGood2) throw new Error('p2：nₖ = 4k 对到第几个，两种办法不一致');
    const p2 = [lastGood, birthdays[20]];

    // p3：a_n = n/(n+1)·cos(2nπ/3)，收敛子列的极限
    const a3 = (n: number): number => (n / (n + 1)) * Math.cos((2 * n * Math.PI) / 3);
    const tail: number[] = [];
    for (let n = 1e7; n <= 1e7 + 3e4; n++) tail.push(a3(n));
    tail.sort((x, y) => x - y);
    const clusters: number[][] = [[tail[0]]];
    for (let i = 1; i < tail.length; i++) {
      if (tail[i] - tail[i - 1] > 0.01) clusters.push([]);
      clusters[clusters.length - 1].push(tail[i]);
    }
    const p3 = clusters.map((c) => Math.round((c.reduce((s, x) => s + x, 0) / c.length) * 1e6) / 1e6);

    // p4：a_n = (−1)ⁿ(1 + 1/n)，I₁ = [−2, 2]，两半都含无穷多项时留右半
    const a4 = (n: number): number => sign(n) * (1 + 1 / n);
    const infinitelyMany = (l: number, r: number): boolean => {
      for (let n = 1e5; n <= 1e6; n++) if (l <= a4(n) && a4(n) <= r) return true;
      return false;
    };
    let I: [number, number] = [-2, 2];
    for (let k = 1; k < 4; k++) {
      const m = (I[0] + I[1]) / 2;
      I = infinitelyMany(m, I[1]) ? [m, I[1]] : [I[0], m];
      if (!infinitelyMany(I[0], I[1])) throw new Error('两半都只含有限多项，不可能');
    }

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'set', value: p3 },
      p4: { type: 'tuple', value: I },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
