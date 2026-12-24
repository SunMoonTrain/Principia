// 独立验算 math.logic-sets.maximal-elements 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.maximal-elements.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 偏序集的几个概念，照定义逐个元素检查（le(a, b) 表示 a ⪯ b） ----

type Le<T> = (a: T, b: T) => boolean;

/** 是不是偏序：自反、反对称、传递。same 用来判断两个元素是不是同一个。 */
function isPartialOrder<T>(p: T[], le: Le<T>, same: (a: T, b: T) => boolean): boolean {
  for (const a of p) if (!le(a, a)) return false;
  for (const a of p) for (const b of p) if (le(a, b) && le(b, a) && !same(a, b)) return false;
  for (const a of p) for (const b of p) if (le(a, b)) for (const c of p) if (le(b, c) && !le(a, c)) return false;
  return true;
}

/** 极大元：m ∈ S，并且 S 里满足 m ⪯ x 的 x 只有 m 自己。 */
function maximalOf<T>(s: T[], le: Le<T>): T[] {
  return s.filter((m) => s.every((x) => !le(m, x) || x === m));
}
/** 极小元：m ∈ S，并且 S 里满足 x ⪯ m 的 x 只有 m 自己。 */
function minimalOf<T>(s: T[], le: Le<T>): T[] {
  return s.filter((m) => s.every((x) => !le(x, m) || x === m));
}
/** 最大元：g ∈ S，并且 S 的每个 x 都有 x ⪯ g（照定义找，数出有几个）。 */
function greatestOf<T>(s: T[], le: Le<T>): T[] {
  return s.filter((g) => s.every((x) => le(x, g)));
}
/** 最小元：l ∈ S，并且 S 的每个 x 都有 l ⪯ x。 */
function leastOf<T>(s: T[], le: Le<T>): T[] {
  return s.filter((l) => s.every((x) => le(l, x)));
}

const divides: Le<number> = (a, b) => b % a === 0;

// ---- p1：2010 年温哥华冬奥会六国的金、银、铜牌 ----

const MEDALS: { name: string; g: number; s: number; b: number }[] = [
  { name: '加拿大', g: 14, s: 7, b: 5 },
  { name: '德国', g: 10, s: 13, b: 7 },
  { name: '美国', g: 9, s: 15, b: 13 },
  { name: '挪威', g: 9, s: 8, b: 6 },
  { name: '瑞士', g: 6, s: 0, b: 3 },
  { name: '中国', g: 5, s: 2, b: 4 },
];
/** 题面表格里的三个数。 */
const TABLE = ['14,21,26', '10,23,30', '9,24,37', '9,17,23', '6,6,9', '5,7,11'];

// ---- p4：32 人的淘汰赛 ----

/** 照赛果写出「谁赢了谁」。第 i 个位置的人，每轮由编号小的赢（只看赛果的样子，编号不表示别的强弱）。 */
function knockout(n: number): number[] {
  const beatenBy = new Array<number>(n).fill(-1);
  let alive = Array.from({ length: n }, (_, i) => i);
  while (alive.length > 1) {
    const next: number[] = [];
    for (let i = 0; i < alive.length; i += 2) {
      beatenBy[alive[i + 1]] = alive[i];
      next.push(alive[i]);
    }
    alive = next;
  }
  return beatenBy;
}
/** 由赛果推得出 b 比 a 强，或者是同一个人。 */
function weakerOrSame(beatenBy: number[]): Le<number> {
  return (a, b) => {
    for (let x = a; x !== -1; x = beatenBy[x]) if (x === b) return true;
    return false;
  };
}
/** 第二种办法：枚举全部强弱次序，留下和赛果合得上的，收集排在第 rank 名的人（只对 8 个人做）。 */
function canBeRank(beatenBy: number[], rank: number): Set<number> {
  const n = beatenBy.length;
  const out = new Set<number>();
  const order: number[] = [];
  const placed = new Array<boolean>(n).fill(false);
  const go = (): void => {
    if (order.length === n) {
      out.add(order[rank - 1]);
      return;
    }
    for (let x = 0; x < n; x++) {
      if (placed[x] || (beatenBy[x] !== -1 && !placed[beatenBy[x]])) continue;
      placed[x] = true;
      order.push(x);
      go();
      order.pop();
      placed[x] = false;
    }
  };
  go();
  return out;
}

export const verification: Verification = {
  lesson: 'math.logic-sets.maximal-elements',
  notes: {
    p1:
      '由六国的金、银、铜牌算出表里的三个数，和题面核对；照定义查三个数逐个比较是偏序，再逐个找极大元（加拿大、德国、美国）、极小元（瑞士、中国）。' +
      '另一种办法：对每一对国家，在很多组满足 g ≥ s ≥ b ≥ 0 的分值下比总分，x 总不超过 y 当且仅当 x ⪯ y，由此再求一遍。' +
      '并核对解答的话：这些分值下（g > 0），德国从来排不到第一，总有加拿大或美国在它前面。',
    p2:
      '照定义：在 1..20000 里找 12、18、30 的全部上界（被三个数都整除的数），上确界是上界里整除其他所有上界的那一个；下界（三个数的公因数）都不超过 12，下确界是其中被其他所有下界整除的那一个。' +
      '另用辗转相除算出的最小公倍数、最大公因数核对。窗口以外的上界 n 除以 180 的余数也是公倍数、又小于 180，只能是 0，所以 180 整除每个上界。',
    p3:
      '枚举 {1,…,6} 的 63 个非空子集（用二进制掩码），留下元素之和不超过 8 的，照定义逐个查它是不是其中的极大元（真包含它的都不在里面）。' +
      '另换一种数法核对：极大等价于添上任何一个不在里面的数和就超过 8，只要看最小的缺数。极大元是 {2,6}、{3,5}、{1,6}、{1,3,4}、{1,2,4}、{1,2,5}、{1,2,3}。',
    p4:
      '造出 32 人五轮淘汰赛的赛果，「由赛果推得出更强」照输赢一路往上追，核对它是偏序。去掉冠军，照定义数极大元，得 5。' +
      '可能是第三强：已知比他强的人恰好 1 个或 2 个（不算他自己），逐人数，得 15；再对每个这样的人排出一个和赛果合得上、他是第三的强弱次序。' +
      '另一种办法：8 个人时枚举和赛果合得上的全部强弱次序，收集第二名和第三名，得 3 和 6，和 C(3,1)、C(3,1)+C(3,2) 一致；32 个人对应 C(5,1) = 5、C(5,1)+C(5,2) = 15。' +
      '第二强拿到亚军的机会 16/31：他只要不和冠军同半区。',
  },
  compute() {
    // p1
    const same = (a: number, b: number): boolean => a === b;
    const triples = MEDALS.map((m) => [m.g, m.g + m.s, m.g + m.s + m.b]);
    if (triples.some((t, i) => t.join(',') !== TABLE[i])) throw new Error('p1 表里的数和奖牌数对不上');
    const six = [0, 1, 2, 3, 4, 5];
    const le1: Le<number> = (x, y) => triples[x].every((v, k) => v <= triples[y][k]);
    if (!isPartialOrder(six, le1, same)) throw new Error('p1 应是偏序');
    const max1 = maximalOf(six, le1);
    const min1 = minimalOf(six, le1);
    // 另一种办法：枚举分值 g ≥ s ≥ b ≥ 0
    const weights: [number, number, number][] = [];
    for (let g = 1; g <= 40; g++) for (let s = 0; s <= g; s++) for (let b = 0; b <= s; b++) weights.push([g, s, b]);
    const score = (i: number, [g, s, b]: [number, number, number]): number => MEDALS[i].g * g + MEDALS[i].s * s + MEDALS[i].b * b;
    const leByScore: Le<number> = (x, y) => weights.every((w) => score(x, w) <= score(y, w));
    for (const x of six) for (const y of six) if (le1(x, y) !== leByScore(x, y)) throw new Error('p1 两种办法不一致');
    if (weights.some((w) => score(1, w) >= Math.max(score(0, w), score(2, w)))) throw new Error('p1 德国应总排在加拿大或美国后面');
    if (max1.join() !== '0,1,2' || min1.join() !== '4,5') throw new Error(`p1 极大元 ${max1.join()}，极小元 ${min1.join()}`);
    const p1: [number, number] = [max1.length, min1.length];

    // p2
    const S2 = [12, 18, 30];
    const WINDOW = Array.from({ length: 20000 }, (_, i) => i + 1);
    const uppers = WINDOW.filter((u) => S2.every((x) => divides(x, u)));
    const lowers = WINDOW.filter((l) => S2.every((x) => divides(l, x)));
    const sups = leastOf(uppers, divides);
    const infs = greatestOf(lowers, divides);
    if (sups.length !== 1 || infs.length !== 1) throw new Error('p2 上确界、下确界应各恰有一个');
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
    if (sups[0] !== S2.reduce(lcm) || infs[0] !== S2.reduce(gcd)) throw new Error('p2 和最小公倍数、最大公因数不一致');
    const p2: [number, number] = [sups[0], infs[0]];

    // p3
    const N3 = 6;
    const elems = (mask: number): number[] => Array.from({ length: N3 }, (_, i) => i + 1).filter((x) => (mask >> (x - 1)) & 1);
    const sum = (mask: number): number => elems(mask).reduce((u, v) => u + v, 0);
    const family: number[] = [];
    for (let mask = 1; mask < 1 << N3; mask++) if (sum(mask) <= 8) family.push(mask);
    const subset: Le<number> = (a, b) => (a & ~b) === 0;
    if (!isPartialOrder(family, subset, same)) throw new Error('p3 ⊆ 应是偏序');
    const max3 = maximalOf(family, subset);
    // 另一种数法：添上最小的缺数就超过 8
    const alt3 = family.filter((m) => {
      const missing = Array.from({ length: N3 }, (_, i) => i + 1).filter((x) => !((m >> (x - 1)) & 1));
      return missing.length === 0 || sum(m) + missing[0] > 8;
    });
    if (max3.join(',') !== alt3.join(',')) throw new Error('p3 两种数法不一致');
    const shown3 = max3.map((m) => '{' + elems(m).join(',') + '}').sort().join(' ');
    if (shown3 !== '{1,2,3} {1,2,4} {1,2,5} {1,3,4} {1,6} {2,6} {3,5}') throw new Error(`p3 极大元是 ${shown3}`);
    const p3 = max3.length;

    // p4
    const result = knockout(32);
    const le32 = weakerOrSame(result);
    const players = Array.from({ length: 32 }, (_, i) => i);
    if (!isPartialOrder(players, le32, same)) throw new Error('p4 应是偏序');
    const champion = greatestOf(players, le32);
    if (champion.length !== 1) throw new Error('p4 冠军应是最大元');
    const others = players.filter((x) => x !== champion[0]);
    const seconds = maximalOf(others, le32);
    const above = (x: number): number[] => players.filter((y) => y !== x && le32(x, y));
    const thirds = players.filter((x) => above(x).length >= 1 && above(x).length <= 2);
    for (const x of thirds) {
      // 他上面的人排最前；只有冠军时，另挑一个输给冠军的排第二；其余的人照上面人数从少到多排，就和赛果合得上
      const top = above(x).sort((a, b) => above(a).length - above(b).length);
      if (top.length === 1) top.push(seconds.find((y) => y !== x)!);
      const rest = players.filter((y) => y !== x && !top.includes(y)).sort((a, b) => above(a).length - above(b).length);
      const order = [...top, x, ...rest];
      if (order.length !== 32 || order[2] !== x) throw new Error('p4 排出的次序不对');
      if (order.some((y, i) => result[y] !== -1 && order.indexOf(result[y]) > i)) throw new Error('p4 排出的次序和赛果矛盾');
    }
    const small = knockout(8);
    if (canBeRank(small, 2).size !== 3 || canBeRank(small, 3).size !== 6) throw new Error('p4 8 个人时枚举的结果不对');
    const p4: [number, number] = [seconds.length, thirds.length];
    if (p4[0] !== 5 || p4[1] !== 5 + (5 * 4) / 2) throw new Error('p4 两种办法不一致');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
