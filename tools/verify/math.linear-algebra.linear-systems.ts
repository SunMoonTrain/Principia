// 独立验算 math.linear-algebra.linear-systems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.linear-systems.ts
// 解的情况按秩判断：系数矩阵的秩、增广矩阵的秩、未知数个数三者比较，不用正文的三种情况定理。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { dot, matVec, rng, rref } from './math.linear-algebra._la.ts';

const rank = (M: number[][]): number => rref(M).pivots.length;

/** 四格轮流填数的游戏，数取自模 p 的剩余类，搜遍所有下法。返回甲（要唯一解）能不能必胜。 */
function firstPlayerWins(p: number, jiaMovesFirst: boolean): boolean {
  const memo = new Map<string, boolean>();
  const go = (cells: (number | null)[], jia: boolean): boolean => {
    const key = cells.join(',') + jia;
    const known = memo.get(key);
    if (known !== undefined) return known;
    const empty = cells.flatMap((c, i) => (c === null ? [i] : []));
    let result: boolean;
    if (empty.length === 0) {
      // 数一数模 p 的解有几个，只有一个就是甲赢
      let solutions = 0;
      const [a, b, c, d] = cells as number[];
      for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if ((a * x + b * y) % p === 0 && (c * x + d * y) % p === 0) solutions++;
      result = solutions === 1;
    } else {
      const next = empty.flatMap((i) => Array.from({ length: p }, (_, v) => cells.map((c, j) => (j === i ? v : c))));
      result = jia ? next.some((s) => go(s, false)) : next.every((s) => go(s, true));
    }
    memo.set(key, result);
    return result;
  };
  return go([null, null, null, null], jiaMovesFirst);
}

/** 甲随便填实数（常填 0 或重复的数），乙照解答的办法填。返回甲赢了几次。 */
function jiaWinsAgainstStrategy(jiaMovesFirst: boolean, rounds: number, random: () => number): number {
  let wins = 0;
  for (let t = 0; t < rounds; t++) {
    const m: (number | null)[] = [null, null, null, null];
    const pool = [0, 1, -1, random() * 10 - 5, random() * 10 - 5];
    const jia = (): number => {
      const empty = m.flatMap((c, i) => (c === null ? [i] : []));
      const i = empty[Math.floor(random() * empty.length)];
      m[i] = pool[Math.floor(random() * pool.length)];
      return i;
    };
    if (jiaMovesFirst) {
      for (let k = 0; k < 2; k++) {
        const i = jia();
        m[i ^ 1] = m[i]; // 同一行的另一格
      }
    } else {
      m[0] = 0;
      jia();
      m[m[1] === null ? 1 : 2] = 0;
      jia();
    }
    const [a, b, c, d] = m as number[];
    if (rank([[a, b], [c, d]]) === 2) wins++;
  }
  return wins;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.linear-systems',
  notes: {
    p1: '一个量能不能算出来，看它的系数添成一行以后系数矩阵的秩变不变。另一种办法：把猫、乌龟从 1 到 80 厘米逐个试，收集对得上两个读数的情形，看每个量是不是始终同一个值。',
    p2: '按秩分类：增广矩阵的秩大于系数矩阵的秩是无解，相等且等于未知数个数是唯一解，相等且小于是无穷多解。选项依次是无解、唯一、无穷多。',
    p3: '四个方程化成简化行阶梯形，每个有主元的未知数写成常数加系数乘 z，由四个都不为负求出 z 的范围。另一种办法：四格以 0.5 为步长从 0 到 10 全部试一遍，收集对得上四个读数的情形，取 z 的最小、最大。顺带核对解答里的几组数，以及添上斜着的读数 3 就只剩一组。',
    p4: '在模 3、模 5 的剩余类里把游戏的所有下法搜遍，两种先后都是乙必胜。另一种办法：在实数里让甲乱填、乙照策略填，各玩两万局，用秩判胜负，甲一局也赢不了。',
  },
  compute() {
    // p1：未知数依次是桌子、猫、乌龟
    const A1 = [
      [1, 1, -1],
      [1, -1, 1],
    ];
    const quantities = [
      [0, 1, 0],
      [1, 0, 0],
      [0, 0, 1],
      [0, 1, 1],
      [0, 1, -1],
    ];
    const p1 = quantities.flatMap((q, i) => (rank([...A1, q]) === rank(A1) ? [i + 1] : []));
    const cases: number[][] = [];
    for (let cat = 1; cat <= 80; cat++)
      for (let turtle = 1; turtle <= 80; turtle++) {
        const table = 170 - cat + turtle;
        if (table > 0 && table + turtle - cat === 130) cases.push([table, cat, turtle]);
      }
    const p1b = quantities.flatMap((q, i) => (new Set(cases.map((s) => dot(q, s))).size === 1 ? [i + 1] : []));
    if (cases.length < 2 || p1.join() !== p1b.join()) throw new Error('p1：两种办法不一致');

    // p2
    const aug = [
      [1, -3, 2, 4],
      [0, 2, -1, 1],
      [0, 0, 0, 0],
    ];
    const rA = rank(aug.map((r) => r.slice(0, 3)));
    const rAb = rank(aug);
    const kind = rAb > rA ? 1 : rA === 3 ? 2 : 3;

    // p3：四格按行依次是 w、x、y、z
    const A3 = [
      [1, 1, 0, 0],
      [0, 0, 1, 1],
      [1, 0, 1, 0],
      [0, 1, 0, 1],
    ];
    const b3 = [9, 9, 8, 10];
    const { R, pivots } = rref(A3.map((r, i) => [...r, b3[i]]));
    if (pivots.join() !== '0,1,2') throw new Error('p3：应当恰好只有 z 没有主元');
    let low = 0;
    let high = Infinity;
    for (const row of R.slice(0, 3)) {
      // 这个未知数等于 row[4] − row[3]·z，要求它不为负
      if (row[3] > 0) high = Math.min(high, row[4] / row[3]);
      else if (row[3] < 0) low = Math.max(low, row[4] / row[3]);
    }
    const p3 = [low, high];
    const grids: number[][] = [];
    for (let k = 0; k < 21 ** 4; k++) {
      const g = [Math.floor(k / 9261), Math.floor(k / 441) % 21, Math.floor(k / 21) % 21, k % 21].map((v) => v / 2);
      if (matVec(A3, g).every((v, i) => v === b3[i])) grids.push(g);
    }
    const last = grids.map((g) => g[3]);
    if (Math.min(...last) !== low || Math.max(...last) !== high) throw new Error('p3：两种办法不一致');
    if (!['4,5,4,5', '0,9,8,1', '8,1,0,9'].every((s) => grids.some((g) => g.join() === s))) throw new Error('p3：解答里的例子对不上读数');
    const slanted = grids.filter((g) => g[0] + g[3] === 3);
    if (slanted.length !== 1 || slanted[0].join() !== '1,8,7,2') throw new Error('p3：添上斜着的读数以后应当只剩一组');

    // p4：选项依次是先填的赢、乙赢、后填的赢、甲赢
    const outcomes = [3, 5].map((p) => [firstPlayerWins(p, true), firstPlayerWins(p, false)]);
    if (outcomes[0].join() !== outcomes[1].join()) throw new Error('p4：模 3 和模 5 的结果不同');
    const [jiaFirst, jiaSecond] = outcomes[0];
    const p4 = jiaFirst ? (jiaSecond ? 4 : 1) : jiaSecond ? 3 : 2;
    const random = rng(105);
    if (jiaWinsAgainstStrategy(true, 20_000, random) + jiaWinsAgainstStrategy(false, 20_000, random) !== 0) throw new Error('p4：乙的策略输过');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: [kind] },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'choice', value: [p4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
