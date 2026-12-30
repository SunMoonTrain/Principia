// 独立验算 math.number-theory.chebyshev-estimates 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.chebyshev-estimates.ts
//
// p1 头一位从 1 到 9 逐个试：照题意只用讲解的上下界和「x 是素数」，看剩下几个；
//    再不用上下界，把素数的常用对数真的加起来，看哪一个的位数正好是 4151498。
// p2 对每个整数 x 数大于 x/2、不超过 x 的素数，找最后一个不够的 x。
// p3 逐个写出 1! 到 100! 的素因数次数，只看奇偶；划掉的一个从 1 到 100 逐个试。
// p4 对每一对挨着的号码，求其余 298 个数的最小公倍数，看这两个数是不是都不整除它。
//
// 另外核讲解、例题（checkLesson）和难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

const LIMIT = 11_000_000;
/** 不超过 LIMIT 的素数。 */
const primes: number[] = (() => {
  const composite = new Uint8Array(LIMIT + 1);
  const out: number[] = [];
  for (let i = 2; i <= LIMIT; i++) {
    if (composite[i]) continue;
    out.push(i);
    for (let j = i * i; j <= LIMIT; j += i) composite[j] = 1;
  }
  return out;
})();
/** 不超过 x 的素数个数（二分查找）。 */
function pi(x: number): number {
  let a = 0;
  let b = primes.length;
  while (a < b) {
    const m = (a + b) >> 1;
    if ((primes[m] as number) <= x) a = m + 1;
    else b = m;
  }
  return a;
}
const upTo = (x: number): number[] => primes.slice(0, pi(x));
const isPrime = (n: number): boolean => n >= 2 && primes[pi(n) - 1] === n;
const theta = (x: number): number => upTo(x).reduce((s, p) => s + Math.log(p), 0);
const psi = (x: number): number =>
  upTo(x).reduce((s, p) => {
    let t = s;
    for (let q = p; q <= x; q *= p) t += Math.log(p);
    return t;
  }, 0);
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1);
/** n 的素因数分解：素数 → 次数。 */
function factor(n: number): Map<number, number> {
  const out = new Map<number, number>();
  let m = n;
  for (let p = 2; m > 1; p++)
    while (m % p === 0) {
      out.set(p, (out.get(p) ?? 0) + 1);
      m /= p;
    }
  return out;
}

/** p1：盖住头一位的 x。两种办法，结果要一样。 */
function smudged(): number {
  const digits = 4151498;
  const tail = 562633;
  const candidates = range(9).map((d) => d * 1_000_000 + tail);
  // 一：乘积不小于 10^(digits−1) − 1、小于 10^digits，和讲解的上下界比；再要求 x 是素数
  const byBounds = candidates.filter((x) => {
    const high = x * Math.log10(4);
    const low = ((x - 2) * Math.LN2 - Math.log(x) - Math.sqrt(x) * Math.log(x)) / Math.LN10;
    return high > digits - 1 && low < digits;
  });
  check(byBounds.map((x) => Math.floor(x / 1e6)).join() === '7,8,9', 'p1：上下界剩下的头一位');
  const left = byBounds.filter(isPrime);
  // 二：直接求和。乘积以 0 结尾，加 1 不会添一位
  let sum = 0;
  let carry = 0;
  const lengths = new Map<number, number>();
  for (const p of upTo(9_562_633)) {
    const y = Math.log10(p) - carry;
    const t = sum + y;
    carry = t - sum - y;
    sum = t;
    if (p % 1_000_000 === tail) {
      check(sum % 1 > 0.01 && sum % 1 < 0.99, 'p1：对数离整数太近');
      lengths.set(p, Math.floor(sum) + 1);
    }
  }
  const bySum = [...lengths].filter(([, d]) => d === digits).map(([x]) => x);
  check(left.length === 1 && bySum.length === 1 && left[0] === bySum[0], 'p1：两种办法不一致');
  return left[0] as number;
}

/** p2：至少有 k 个素数的起点，k = 1, …, 7。 */
function starts(): number[] {
  const count = (x: number): number => pi(x) - pi(x / 2);
  return range(7).map((k) => {
    let last = 0;
    // x 不是整数时个数不多于也不少于左端整数处的值：先看整数，再看稍小于整数的地方
    for (let x = 1; x <= 20000; x++) for (const t of [x, x + 0.999]) if (count(t) < k) last = x;
    return last + 1;
  });
}

/** p3：[2! 到 100! 里平方数的个数, 能划掉的那一个]。 */
function factorials(): [number, number] {
  const odd: Set<number>[] = [new Set()];
  for (const n of range(100)) {
    const s = new Set(odd[n - 1]);
    for (const [p, k] of factor(n)) if (k % 2 === 1) (s.has(p) ? s.delete(p) : s.add(p));
    odd.push(s);
  }
  const all = new Set<number>();
  for (const s of odd) for (const p of s) (all.has(p) ? all.delete(p) : all.add(p));
  const same = (s: Set<number>): boolean => s.size === all.size && [...s].every((p) => all.has(p));
  const crossed = range(100).filter((n) => same(odd[n] as Set<number>));
  check(crossed.length === 1, 'p3：划法不止一种');
  return [range(100).filter((n) => n >= 2 && (odd[n] as Set<number>).size === 0).length, crossed[0] as number];
}

/** p4：挨着的两个说错的人。 */
function liars(people: number): [number, number][] {
  const parts = range(people).map(factor);
  return range(people - 1)
    .filter((k) => {
      const lcm = new Map<number, number>();
      parts.forEach((f, i) => {
        if (i + 1 !== k && i !== k) for (const [p, e] of f) lcm.set(p, Math.max(lcm.get(p) ?? 0, e));
      });
      return [k - 1, k].every((i) => [...(parts[i] as Map<number, number>)].some(([p, e]) => (lcm.get(p) ?? 0) < e));
    })
    .map((k) => [k, k + 1]);
}

/** 组合数 m 选 k 里素数 p 的次数，照定义逐个数因数，不用勒让德公式。 */
function binomialExponent(m: number, k: number, p: number): number {
  const count = (from: number, to: number): number => {
    let c = 0;
    for (let i = from; i <= to; i++) for (let j = i; j % p === 0; j /= p) c++;
    return c;
  };
  return count(m - k + 1, m) - count(1, k);
}
const binomial = (m: number, k: number): bigint => {
  let c = 1n;
  for (let i = 1; i <= k; i++) c = (c * BigInt(m - k + i)) / BigInt(i);
  return c;
};

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

function checkLesson(): void {
  check(binomial(20, 10) === 184756n && 4 * 11 * 13 * 17 * 19 === 184756, '20 选 10');
  check((4 ** 10 / 184756).toFixed(1) === '5.7', '约六分之一');
  check(theta(10).toFixed(2) === '5.35' && psi(10).toFixed(2) === '7.83', 'θ(10)、ψ(10)');
  check(Math.round(theta(1e6)) === 998484 && Math.round(psi(1e6)) === 999587, 'θ、ψ 在一百万处');
  // 各条不等式：在整数处和稍小于下一个整数的地方都看
  let th = 0;
  let ps = 0;
  let count = 0;
  for (let n = 1; n <= 200_000; n++) {
    if (isPrime(n)) {
      th += Math.log(n);
      count++;
    }
    const f = n > 1 && !isPrime(n) && n % 2 !== 0 ? factor(n) : null;
    if (isPrime(n)) ps += Math.log(n);
    else if (n > 1 && Number.isInteger(Math.log2(n))) ps += Math.LN2;
    else if (f && f.size === 1) ps += Math.log([...f.keys()][0] as number);
    for (const x of [n, n + 0.999999]) {
      check(th < x * Math.log(4), `θ(x) 的上界，x = ${x}`);
      if (x < 2) continue;
      const l = Math.log(x);
      check(ps - th >= -1e-6 && ps - th <= Math.sqrt(x) * l, `ψ − θ，x = ${x}`);
      check(ps >= (x - 2) * Math.LN2 - l, `ψ 的下界，x = ${x}`);
      if (x >= 3) check(x / l / 2 < count && count < (4 * x) / l, `切比雪夫估计，x = ${x}`);
      check(Math.abs(count - th / l) <= (6 * x) / l ** 2, `π 和 θ，x = ${x}`);
    }
  }
  for (let n = 1; n <= 300; n++) {
    check(binomial(2 * n, n) * BigInt(2 * n) >= 4n ** BigInt(n), `中间的组合数，n = ${n}`);
    check(binomial(2 * n + 1, n) <= 4n ** BigInt(n), `奇数的一步，n = ${n}`);
    for (const p of upTo(2 * n)) {
      const k = binomialExponent(2 * n, n, p);
      check(p ** k <= 2 * n, `每个素数至多出 2n，n = ${n}`);
      // 三分之二以上、不到 n 的素数不出现；例外只有 n = p = 2
      if (3 * p > 2 * n && p <= n) check((k === 0) === !(n === 2 && p === 2), `空白的一段，n = ${n}，p = ${p}`);
    }
  }
  check((23 * Math.LN2 - Math.log(25) - 12.5).toFixed(2) === '0.22', '25 处的余量');
  check(5 / Math.log(25) < 1.56 && 7 / Math.log(49) < 1.8 && 25 / Math.log(625) < 3.9, '三段的右端');
  check((1 / Math.LN2).toFixed(2) === '1.44' && 2 / Math.E < 0.74 && 2 * Math.log(4) < 2.78, '常数 4 的来历');
  const rows = [2, 3, 4, 5, 6].map((k) => `${pi(10 ** k)}/${((pi(10 ** k) * k * Math.LN10) / 10 ** k).toFixed(3)}`);
  check(rows.join() === '25/1.151,168/1.161,1229/1.132,9592/1.104,78498/1.084', `表 ${rows.join()}`);
  check(Math.exp(theta(100)).toPrecision(2) === '2.3e+36' && (4 ** 100).toPrecision(2) === '1.6e+60', '100 以内');
  // 伯特兰公设：直接核到一百万；素数串
  for (let n = 1; n <= 1_000_000; n++) check(pi(2 * n) > pi(n), `伯特兰公设，n = ${n}`);
  const chain = [2];
  while ((chain.at(-1) as number) <= 3e6) chain.push(primes[pi(2 * (chain.at(-1) as number)) - 1] as number);
  check(
    chain.join() ===
      '2,3,5,7,13,23,43,83,163,317,631,1259,2503,5003,9973,19937,39869,79699,159389,318751,637499,1274989,2549951,5099893',
    '素数串',
  );
  // 门槛：y / log2 y = 6 解出来是 n ≈ 426.6；照实数不超过 √(2n) 的素数，n ≥ 63 就已经矛盾
  let rough = 0;
  let fine = 0;
  for (let n = 1; n <= 5000; n++) {
    const y = Math.sqrt(2 * n);
    if ((2 * n) / 3 < y * Math.log2(2 * n)) rough = n;
    if ((2 * n) / 3 < (pi(y) + 1) * Math.log2(2 * n)) fine = n;
  }
  check(rough === 426 && fine === 62, `门槛 ${rough}、${fine}`);
  // 例 1
  const hundred = upTo(100).filter((p) => binomialExponent(100, 50, p) > 0);
  check(hundred.join() === '2,3,11,13,17,19,29,31,53,59,61,67,71,73,79,83,89,97', '例 1');
  check(binomialExponent(100, 50, 2) === 3 && binomialExponent(100, 50, 3) === 4, '例 1：2 和 3');
  check(String(binomial(100, 50)).length === 30 && Number(binomial(100, 50)).toPrecision(4) === '1.009e+29', '例 1：大小');
  const ratio = Number(binomial(101, 50)) / 4 ** 50;
  check(ratio.toFixed(2) === '0.16' && Math.log(ratio).toFixed(2) === '-1.85', '误区');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  check(7562633 === 13 * 581741 && [...'8562633'].reduce((a, c) => a + Number(c), 0) === 33, 'p1：两个合数');
  check(Math.round((0.602 * 6562633) / 1e4) === 395 && Math.round((4151498 * Math.LN10) / 1e4) === 956, 'p1：万位');
  const size = 9562633;
  const least = ((size - 2) * Math.LN2 - Math.log(size) - Math.sqrt(size) * Math.log(size)) / Math.LN10;
  check(Math.round(least / 1e4) === 286 && Math.round((0.301 * size) / 1e4) === 288, 'p1：下界');
  check(starts().join() === '2,11,17,29,41,47,59', 'p2：题面的表');
  const some = (x: number): number => pi(x) - pi(x / 2);
  check([41, 43, 46, 47, 53, 58, 59, 61, 62, 67].map(some).join() === '5,6,5,6,7,6,7,8,7,8', 'p2：解答的表');
  check(range(20000).every((x) => x < 70 || some(x) >= 7), 'p2：70 以后');
  // p5：c 只取 0 和 1，1 到 6 之间是 1；U 的主项
  const c = (y: number): number =>
    Math.floor(y) - Math.floor(y / 2) - Math.floor(y / 3) - Math.floor(y / 5) + Math.floor(y / 30);
  const up = range(30).filter((m) => c(m) > c(m - 1));
  const down = range(30).filter((m) => c(m) < c(m - 1));
  check(up.join() === '1,7,11,13,17,19,23,29' && down.join() === '6,10,12,15,18,20,24,30', 'p5：跳跃');
  check(range(300).every((m) => c(m) === 0 || c(m) === 1) && range(5).every((m) => c(m) === 1), 'p5：c 的值');
  const A = Math.log(2) / 2 + Math.log(3) / 3 + Math.log(5) / 5 - Math.log(30) / 30;
  check(A.toFixed(4) === '0.9213' && (1.2 * A).toFixed(4) === '1.1056', 'p5：常数');
  const logs = [0];
  for (let n = 1; n <= 1e6; n++) logs.push((logs[n - 1] as number) + Math.log(n));
  const T = (x: number): number => logs[Math.floor(x)] as number;
  for (const x of [2, 7, 30, 1000.5, 99999, 1e6]) {
    const U = T(x) - T(x / 2) - T(x / 3) - T(x / 5) + T(x / 30);
    check(U <= psi(x) + 1e-6 && U >= psi(x) - psi(x / 6) - 1e-6, `p5：夹住 U，x = ${x}`);
    check(Math.abs(U - A * x) <= 5 * Math.log(x), `p5：U 的主项，x = ${x}`);
  }
  // p6：1 到 24 的配法种数；1 到 8 围成一圈的围法（不算转圈、翻面）
  const seen = new Map<string, number>();
  const pairings = (left: number[]): number => {
    const top = left.at(-1);
    if (top === undefined) return 1;
    const key = left.join();
    const known = seen.get(key);
    if (known !== undefined) return known;
    const rest = left.slice(0, -1);
    const total = rest.filter((b) => isPrime(top + b)).reduce((s, b) => s + pairings(rest.filter((v) => v !== b)), 0);
    seen.set(key, total);
    return total;
  };
  check(pairings(range(24)) === 423884, 'p6：配法种数');
  check(!isPrime(25) && isPrime(29) && isPrime(5) && [11, 23].every(isPrime), 'p6：用到的素数');
  const rings: string[] = [];
  const grow = (ring: number[]): void => {
    const last = ring.at(-1) as number;
    if (ring.length === 8) {
      if (isPrime(last + 1) && (ring[1] as number) < last) rings.push(ring.join());
      return;
    }
    for (const v of range(8)) if (!ring.includes(v) && isPrime(last + v)) grow([...ring, v]);
  };
  grow([1]);
  check(rings.join(' ') === '1,2,3,8,5,6,7,4 1,2,5,8,3,4,7,6', 'p6（5）：围法');
  for (let m = 1; m <= 3000; m++) {
    const top = m % 2 === 0 ? m : m + 1;
    check(top + 1 > m && 2 * top - 1 < 2 * m + 2, `p6（3）：和的范围，m = ${m}`);
  }
  // p7
  check((Math.log(6 * Math.sqrt(3)) / 3).toFixed(3) === '0.780' && (-Math.log(0.4213)).toFixed(3) === '0.864', 'p7：常数');
  let most = 0;
  for (let i = 0; i <= 1e5; i++) {
    const x = i / 1e5;
    most = Math.max(most, Math.abs(x * (1 - x) * (1 - 2 * x)));
  }
  check(most.toFixed(4) === '0.0962', 'p7：最大值');
  // m = 1：积分 1/3 − 1/2 + 1/5 = 1/30，1 到 5 的最小公倍数是 60
  check(60 / 3 - 60 / 2 + 60 / 5 === 2 && Math.round(Math.exp(psi(5))) === 60, 'p7：m = 1');
  let L = 1n;
  for (const p of upTo(101)) for (let q = p; q <= 101; q *= p) L *= BigInt(p);
  const beta = 101n * binomial(100, 50);
  check(L % beta === 0n && L / beta === 691044167800n, 'p7：那个正整数');
  // p8
  const tower = [1.92878];
  for (let k = 0; k < 3; k++) tower.push(2 ** (tower[k] as number));
  check(tower.slice(1).map(Math.floor).join() === '3,13,16381' && [3, 13, 16381].every(isPrime), 'p8：前三个');
  check(Math.floor((tower[3] as number) * Math.log10(2)) + 1 === 4932, 'p8：第四个的位数');
  for (let n = 5; n <= 10000; n++) {
    const next = (Math.floor(Math.sqrt(n)) + 1) ** 2;
    check(next > n && next < 2 * n, `p8：平方数，n = ${n}`);
  }
  // 平方数恰好取到 2N 时，v 不再减小：9 之后取 2^10 = 32²，log2 log2 1025 > log2 10
  check(Math.sqrt(2 ** 10) === 32 && Math.log2(Math.log2(1025)) > Math.log2(10), 'p8（4）：不能取 2N');
}

export const verification: Verification = {
  lesson: 'math.number-theory.chebyshev-estimates',
  notes: {
    p1: '头一位从 1 到 9 试，用上下界和素数两条筛；另把素数的常用对数真的加起来，看谁正好 4151498 位。',
    p2: '逐个数到两万，找最后一个不够 6 个、7 个的 x。',
    p3: '逐个阶乘写出素因数次数的奇偶；划掉哪一个从 1 到 100 逐个试。',
    p4: '对每一对挨着的号码求其余各数的最小公倍数。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    const [pair, ...rest] = liars(300);
    check(pair !== undefined && rest.length === 0, 'p4：不止一对');
    return {
      p1: { type: 'number', value: smudged() },
      p2: { type: 'tuple', value: starts().slice(5) },
      p3: { type: 'tuple', value: factorials() },
      p4: { type: 'tuple', value: pair as [number, number] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
