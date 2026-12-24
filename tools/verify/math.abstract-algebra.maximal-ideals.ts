// 独立验算 math.abstract-algebra.maximal-ideals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.maximal-ideals.ts
//
// p1 两种办法：照定义查（不是整个环，而且多放任何一个外面的数进去就凑得出 1）；
//    另把 2、3、5 从分子里除尽，看剩下的是不是素数；
// p2 逐个列出含 210 的素理想的候选（商环是整环，特征是 210 的素因子），筛掉不合交代的；
// p3 把 Z_60 的理想当子集真的造出来，从终局往回推胜负，再数第一步；
// p4 用分数做一对数的四则运算，另用普通小数的差商核对第二个数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const mod = (a: number, n: number): number => ((a % n) + n) % n;
const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

// ---------------------------------------------------------------------------
// p1：有限六十进制小数的环。a = num/den（den 只含素因数 2、3、5，在环里可逆）。
// ---------------------------------------------------------------------------

/** 整数 n 除以整数 d，商是不是有限的六十进制小数：一直乘 60，看有没有哪一次除得尽。 */
function quotientTerminates(n: number, d: number): boolean {
  let r = mod(n, d);
  for (let k = 0; k < 60; k++) {
    if (r === 0) return true;
    r = mod(r * 60, d);
  }
  return false;
}

/**
 * (num/den) 是不是极大理想。60 可逆，所以环里每个数和某个整数只差一个可逆因子，外面的数只要查整数 r。
 * 整数 r 在 (num/den) 里，当且仅当 r·den/num 是有限小数。r 和 r+num 同类，查 1 到 num 就够；乘数 s 也一样。
 */
function isMaximalSexagesimal(num: number, den: number): boolean {
  const inside = (r: number): boolean => quotientTerminates(r * den, num);
  if (inside(1)) return false;
  for (let r = 1; r <= num; r++) {
    if (inside(r)) continue;
    let reaches1 = false;
    for (let s = 1; s <= num && !reaches1; s++) reaches1 = inside(1 - r * s);
    if (!reaches1) return false;
  }
  return true;
}

/** 第二种办法：把可逆的 2、3、5 从分子里除尽，剩下的整数 m 是素数才极大（(m) 含于 (d)，d 是 m 的因数）。 */
function strippedIsPrime(num: number): boolean {
  let m = num;
  for (const p of [2, 3, 5]) while (m % p === 0) m /= p;
  if (m === 1) return false;
  for (let d = 2; d * d <= m; d++) if (m % d === 0) return false;
  return true;
}

// ---------------------------------------------------------------------------
// p3：Z_n 的理想当子集（位图写成字符串），轮流宣布。
// ---------------------------------------------------------------------------

function winningFirstMoves(n: number): number {
  const key = (s: Set<number>): string => [...s].sort((a, b) => a - b).join(',');
  /** 在理想 I 上再宣布 m：全部 i + k·m。 */
  const declare = (I: Set<number>, m: number): Set<number> => {
    const J = new Set<number>();
    for (const i of I) for (let k = 0; k < n; k++) J.add(mod(i + k * m, n));
    return J;
  };
  const memo = new Map<string, boolean>();
  /** 轮到走的人在 I（还没有 1）上能不能保证赢。 */
  const wins = (I: Set<number>): boolean => {
    const k = key(I);
    const known = memo.get(k);
    if (known !== undefined) return known;
    let result = false;
    for (let m = 0; m < n && !result; m++) {
      if (I.has(m)) continue;
      const J = declare(I, m);
      if (!J.has(mod(1, n)) && !wins(J)) result = true;
    }
    memo.set(k, result);
    return result;
  };
  const start = new Set([0]);
  let count = 0;
  for (let m = 1; m < n; m++) {
    const J = declare(start, m);
    if (!J.has(1) && !wins(J)) count++;
  }
  return count;
}

// ---------------------------------------------------------------------------
// p4：分数和一对数
// ---------------------------------------------------------------------------

type Q = readonly [bigint, bigint];
const g = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : g(b, a % b));
const q = (a: bigint, b: bigint): Q => {
  const d = g(a, b) * (b < 0n ? -1n : 1n);
  return [a / d, b / d];
};
const add = (x: Q, y: Q): Q => q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const mul = (x: Q, y: Q): Q => q(x[0] * y[0], x[1] * y[1]);
const neg = (x: Q): Q => [-x[0], x[1]];
const inv = (x: Q): Q => q(x[1], x[0]);
const num = (x: Q): number => Number(x[0]) / Number(x[1]);

type Pair = readonly [Q, Q];
const pAdd = (x: Pair, y: Pair): Pair => [add(x[0], y[0]), add(x[1], y[1])];
const pMul = (x: Pair, y: Pair): Pair => [mul(x[0], y[0]), add(mul(x[0], y[1]), mul(x[1], y[0]))];
/** 解 (p+qε)(r+sε) = 1：r = 1/p，ps + qr = 0。 */
const pInv = (x: Pair): Pair => {
  const r = inv(x[0]);
  return [r, neg(mul(mul(x[1], r), r))];
};

export const verification: Verification = {
  lesson: 'math.abstract-algebra.maximal-ideals',
  notes: {
    p1: '照极大的定义查：1 不在里面，外面每一类的数都能和它凑出 1；0.35 写成 35/100。另把 2、3、5 除尽，看剩下的是不是素数',
    p2: '对 210 的每个素因子 p 和每个 r（模 p），看「x 换成 r 再模 p」的核合不合四条交代，再从 c=1 起试',
    p3: '把 Z_60 的理想当子集造出来，记忆化搜索整局胜负，数先手走完后对手必输的第一步',
    p4: '分数精确算两步；另用 a=2±h 的差商核对第二个数',
  },
  compute() {
    const options = [[14, 1], [30, 1], [35, 100], [110, 1], [77, 1]] as const;
    const p1 = options.flatMap(([n, d], i) => (isMaximalSexagesimal(n, d) ? [i + 1] : []));
    const p1Again = options.flatMap(([n], i) => (strippedIsPrime(n) ? [i + 1] : []));
    check(p1.join() === p1Again.join(), 'p1：两种办法对不上');

    // p2：P 是素理想、含 210，商环是特征 p（p 整除 210）的整环；x²−5x+6 = (x−2)(x−3) 在 P 里，
    // 所以 x 的类就是 2 或 3 的类，P 是「x 换成 r 再模 p」的核。
    const candidates: [number, number][] = [];
    for (const p of [2, 3, 5, 7]) {
      for (let r = 0; r < p; r++) {
        if (mod(r * r - 5 * r + 6, p) === 0 && mod(r - 2, p) !== 0 && mod(210, p) === 0 && mod(30, p) !== 0) candidates.push([p, r]);
      }
    }
    check(candidates.length === 1, `p2：合交代的素理想有 ${candidates.length} 个`);
    const [p, r] = candidates[0];
    let power = 1;
    for (let k = 0; k < 20; k++) power = mod(power * r, p);
    let p2 = 1;
    while (mod(power + p2, p) !== 0) p2++;

    // p4
    const half: Pair = [q(1n, 2n), q(0n, 1n)];
    const a: Pair = [q(2n, 1n), q(1n, 1n)];
    let y: Pair = [q(1n, 1n), q(0n, 1n)];
    for (let k = 0; k < 2; k++) y = pMul(half, pAdd(y, pMul(a, pInv(y))));
    const plain = (t: number): number => {
      let z = 1;
      for (let k = 0; k < 2; k++) z = (z + t / z) / 2;
      return z;
    };
    check(Math.abs((plain(2 + 1e-5) - plain(2 - 1e-5)) / 2e-5 - num(y[1])) < 1e-8, 'p4：差商对不上');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: winningFirstMoves(60) },
      p4: { type: 'tuple', value: [num(y[0]), num(y[1])] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
