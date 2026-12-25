// 独立验算 math.abstract-algebra.finite-fields 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.finite-fields.ts
//
// p1 从 26、33、32 起逐个数试：n 是素数时 Z_n 是域；不然找同次数的不可约多项式，找不到就要求 n 有两个不同的素因数。
// p2 真的造出 64 个元素的域（x⁶ + x + 1），把 64 个元素逐个代进三个方程数解；换一个不可约多项式再数一遍。
// p3 在 Z_7[x]/(x³ − 2) 里反复相乘，数 i、i − 1 的幂各有几个不同的；另核 −i(i − 1) = i − i² 的幂走遍 342 个。
// p4 n ≤ 14 时把 n 次多项式全部走一遍（在移位寄存器里真走），不可约由试除判定；
//    n ≤ 20 再用整数判：有没有 2ⁿ − 1 的真因数 m，使 2 模 m 的阶恰是 n（有就有不可约却走不满的）。
//    第二空 n = 11 的最少步数，同样两种办法各算一遍。
//
// 另外核讲解、例题、图（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const mod = (a: number, p: number): number => ((a % p) + p) % p;
const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};

// ---------------------------------------------------------------------------
// Z_p[x]/(f)，f 首一；元素是长 n 的系数表，从低到高。field(p, low)：f = xⁿ + low
// ---------------------------------------------------------------------------

type El = number[];
interface Quot {
  p: number;
  n: number;
  zero: El;
  one: El;
  x: El;
  all: El[];
  add(a: El, b: El): El;
  mul(a: El, b: El): El;
  pow(a: El, k: number): El;
  scale(c: number, a: El): El;
}
const same = (a: El, b: El): boolean => a.length === b.length && a.every((c, i) => c === b[i]);
function quot(p: number, low: number[]): Quot {
  const n = low.length;
  const zero: El = low.map(() => 0);
  const one: El = low.map((_, i) => (i === 0 ? 1 : 0));
  const add = (a: El, b: El): El => a.map((c, i) => (c + (b[i] as number)) % p);
  const scale = (c: number, a: El): El => a.map((d) => mod(c * d, p));
  const timesX = (a: El): El => {
    const top = a[n - 1] as number;
    return a.map((_, i) => mod((i ? (a[i - 1] as number) : 0) - top * (low[i] as number), p));
  };
  const mul = (a: El, b: El): El => {
    let r = zero;
    let shifted = a;
    for (const c of b) {
      r = add(r, scale(c, shifted));
      shifted = timesX(shifted);
    }
    return r;
  };
  const pow = (a: El, k: number): El => {
    let r = one;
    for (let i = 0; i < k; i++) r = mul(r, a);
    return r;
  };
  const all: El[] = [];
  for (let m = 0; m < p ** n; m++) {
    const e: El = [];
    for (let i = 0, t = m; i < n; i++, t = Math.floor(t / p)) e.push(t % p);
    all.push(e);
  }
  return { p, n, zero, one, x: timesX(one), all, add, mul, pow, scale };
}
/** a 的各次幂里不同的元素个数（a 可逆时就是阶）。 */
function orbit(K: Quot, a: El): number {
  const seen = new Set<string>();
  for (let b = a; !seen.has(b.join()); b = K.mul(b, a)) seen.add(b.join());
  return seen.size;
}
/** 没有零因子：非零元素两两相乘都不是 0。 */
const isField = (K: Quot): boolean => {
  const units = K.all.slice(1);
  return units.every((a) => units.every((b) => !same(K.mul(a, b), K.zero)));
};

// ---------------------------------------------------------------------------
// Z_2[x]：一个多项式是一个整数，二进制的各位是系数
// ---------------------------------------------------------------------------

const deg = (f: number): number => 31 - Math.clz32(f);
function rem2(a: number, b: number): number {
  let r = a;
  while (r && deg(r) >= deg(b)) r ^= b << (deg(r) - deg(b));
  return r;
}
const irreducible2 = (f: number): boolean => {
  for (let g = 2; deg(g) * 2 <= deg(f); g++) if (rem2(f, g) === 0) return false;
  return true;
};
/** 移位寄存器：从 1 出发，每步乘 x 再取余，走几步第一次回到 1（回不来记 0）。 */
function steps2(f: number): number {
  const n = deg(f);
  let s = 1;
  for (let k = 1; k <= 2 ** n; k++) {
    s <<= 1;
    if (s >> n) s ^= f;
    if (s === 1) return k;
  }
  return 0;
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 有没有 n 个元素的域：真的造一个，造不出时给出不可能的理由（n 有两个不同的素因数，加法群里就有两种素数阶）。 */
function fieldExists(n: number): boolean {
  if (isPrime(n)) return true;
  let p = 2;
  while (n % p) p++;
  let k = 0;
  let rest = n;
  for (; rest % p === 0; rest /= p) k++;
  if (rest !== 1) return false;
  // n = p^k：逐个试 k 次首一多项式
  for (let m = 0; m < p ** k; m++) {
    const low = Array.from({ length: k }, (_, i) => Math.floor(m / p ** i) % p);
    if (isField(quot(p, low))) return true;
  }
  throw new Error('素数幂却没造出来');
}
const toAdd = (n: number): number => {
  let k = 0;
  while (!fieldExists(n + k)) k++;
  // 另一种办法：列出 64 以内的素数幂，取第一个不小于 n 的
  const powers: number[] = [];
  for (let p = 2; p <= 64; p++) if (isPrime(p)) for (let q = p; q <= 64; q *= p) powers.push(q);
  check(Math.min(...powers.filter((q) => q >= n)) === n + k, 'p1：两种办法不一致');
  return k;
};

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function solutions(low: number[]): number[] {
  const K = quot(2, low);
  check(isField(K), 'p2：不是域');
  return [8, 16, 32].map((k) => K.all.filter((a) => same(K.pow(a, k), a)).length);
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

function galois(): number[] {
  const K = quot(7, [5, 0, 0]); // x³ − 2
  check(isField(K), 'p3：不是域');
  const i = K.x;
  const j = K.add(i, K.scale(6, K.one)); // i − 1
  const third = K.scale(6, K.mul(i, j)); // −i(i − 1)
  check(same(third, [0, 1, 6]), 'p3：−i(i − 1) = i − i²');
  check(orbit(K, third) === 342, 'p3：i − i² 走遍 342 个');
  return [orbit(K, i), orbit(K, j)];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** n 次的不可约多项式是不是个个走满：全部真走一遍。 */
function alwaysFullByWalking(n: number): boolean {
  for (let f = (1 << n) | 1; f < 2 << n; f += 2) if (irreducible2(f) && steps2(f) !== 2 ** n - 1) return false;
  return true;
}
/** 有没有 2ⁿ − 1 的真因数 m，使 2 模 m 的阶恰是 n。 */
function shortCycle(n: number): number | null {
  const N = 2 ** n - 1;
  for (let m = 3; m < N; m += 2) {
    if (N % m) continue;
    let k = 1;
    for (let t = 2 % m; t !== 1; t = (t * 2) % m) k++;
    if (k === n) return m;
  }
  return null;
}
/** 11 次的不可约多项式里最少走几步：全部真走一遍；再用 2047 的因数里 2 的阶恰是 11 的最小一个核对。 */
function shortestWalk(n: number): number {
  let best = Infinity;
  for (let f = (1 << n) | 1; f < 2 << n; f += 2) if (irreducible2(f)) best = Math.min(best, steps2(f));
  check(best === shortCycle(n), `p4：最少的步数，n = ${n}`);
  return best;
}
function fullDegrees(): number[] {
  const out: number[] = [];
  for (let n = 2; n <= 20; n++) {
    const full = shortCycle(n) === null;
    if (n <= 14) check(full === alwaysFullByWalking(n), `p4：两种办法在 n = ${n} 不一致`);
    if (full) out.push(n);
  }
  return out;
}

// ---------------------------------------------------------------------------
// 讲解、例题、图
// ---------------------------------------------------------------------------

function checkLesson(): void {
  // 𝔽₄ 的乘法表
  const F4 = quot(2, [1, 1]);
  const [a, b] = [F4.x, F4.add(F4.x, F4.one)];
  check(same(F4.mul(a, a), b) && same(F4.mul(a, b), F4.one) && same(F4.mul(b, b), a), '𝔽₄ 的表');
  // 𝔽₈ 的幂表、例 1
  const F8 = quot(2, [1, 1, 0]);
  const bits = (e: El): string => e.slice().reverse().join('');
  const powers = Array.from({ length: 8 }, (_, k) => bits(F8.pow(F8.x, k)));
  check(powers.join() === '001,010,100,011,110,111,101,001', '𝔽₈ 的幂表');
  const el = (s: string): El => s.split('').reverse().map(Number);
  const fits: string[] = [];
  for (const d1 of F8.all)
    for (const d2 of F8.all) {
      const P = F8.add(F8.add(el('111'), d1), d2);
      const Q = F8.add(F8.add(el('111'), F8.mul(F8.x, d1)), F8.mul(F8.pow(F8.x, 2), d2));
      if (bits(P) === '001' && bits(Q) === '011') fits.push(`${bits(d1)},${bits(d2)}`);
    }
  check(fits.join('|') === '011,101', '例 1');
  // 9 个元素的域：β 的阶 4，β + 1 的阶 8
  const F9 = quot(3, [1, 0]);
  check(isField(F9) && orbit(F9, F9.x) === 4 && orbit(F9, [1, 1]) === 8, '𝔽₉');
  // 例 2
  let s = 0x57;
  const chain = [s];
  for (let k = 0; k < 7; k++) {
    s <<= 1;
    if (s > 255) s ^= 0x11b;
    chain.push(s);
  }
  check(chain.map((v) => v.toString(16)).join() === '57,ae,47,8e,7,e,1c,38', '例 2：一次次乘 x');
  check(((chain[7] as number) ^ (chain[1] as number)) === 0x96 && (0x96 ^ 0x57) === 0xc1, '例 2：57·83');
  check(irreducible2(0x11b), '例 2：标准里的多项式不可约');
  let product = 0;
  for (let k = 0; k < 8; k++) if ((0xff >> k) & 1) product ^= 0x03 << k;
  check(product === 0x101, '例 2：03·ff = x⁸ + 1');
  // 子域的图：20 的正因数，连线是商为素数的
  const d = [1, 2, 4, 5, 10, 20];
  const lines = d.flatMap((u) => d.filter((v) => v % u === 0 && isPrime(v / u)).map((v) => `${u}-${v}`));
  check(lines.length === 7 && 2 ** 20 === 1048576, '右图');
  // 每个 q ≤ 64 的素数幂，本原元的个数是 φ(q − 1)（𝔽₈、𝔽₉、𝔽₁₆ 逐个数）
  const phi = (n: number): number => {
    let c = 0;
    for (let k = 1; k <= n; k++) {
      let [u, v] = [n, k];
      while (v) [u, v] = [v, u % v];
      if (u === 1) c++;
    }
    return c;
  };
  for (const K of [F4, F8, F9, quot(2, [1, 1, 0, 0]), quot(5, [2, 0])]) {
    check(isField(K), '本原元：不是域');
    const q = K.all.length;
    check(K.all.slice(1).filter((e) => orbit(K, e) === q - 1).length === phi(q - 1), `本原元的个数，q = ${q}`);
  }
  // 不可约多项式的根是 β, β^p, …：Z_3 上的三次、Z_2 上的四次
  for (const [p, low] of [
    [3, [1, 2, 0]],
    [2, [1, 1, 1, 1]],
  ] as [number, number[]][]) {
    const K = quot(p, low);
    check(isField(K), '一个根带出全部：不是域');
    const value = (e: El): El =>
      low.reduce((r, c, i) => K.add(r, K.scale(c, K.pow(e, i))), K.pow(e, low.length));
    const roots = K.all.filter((e) => same(value(e), K.zero)).map((e) => e.join());
    const orbitP = low.map((_, i) => K.pow(K.x, p ** i).join());
    check(new Set(orbitP).size === low.length && roots.slice().sort().join('|') === orbitP.slice().sort().join('|'), '一个根带出全部');
  }
}

// ---------------------------------------------------------------------------
// 各题提示、解答，难题、思考题（读完 problems.yaml 以后补的）
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p1 解答：Z_27 里 3 没有倒数，27 个元素的域造得出
  check(fieldExists(27) && Array.from({ length: 27 }, (_, k) => (3 * k) % 27).every((v) => v !== 1), 'p1');
  // p3 提示里的中间结果
  const G = quot(7, [5, 0, 0]);
  const j: El = [6, 1, 0];
  const steps: [number, El][] = [
    [2, [1, 5, 1]],
    [4, [0, 5, 6]],
    [5, [5, 2, 6]],
    [7, [6, 4, 0]],
    [14, [1, 6, 2]],
    [19, [1, 0, 0]],
  ];
  for (const [k, value] of steps) check(same(G.pow(j, k), value), `p3：(i − 1) 的 ${k} 次方`);
  const alpha: El = [0, 1, 6];
  check(same(G.add(G.add(G.pow(alpha, 3), G.scale(6, alpha)), [2, 0, 0]), G.zero), 'p3：α³ − α + 2 = 0');
  check(orbit(G, [1, 1, 0]) === 342, 'p3：i + 1 的阶');
  // p4 的两张表：m 是真因数，2 模 m 的阶恰是 n；n ≤ 14 时真找到一个走 m 步的 n 次不可约多项式
  const table: [number, number][] = [
    [4, 5],
    [6, 9],
    [8, 17],
    [9, 73],
    [10, 11],
    [11, 23],
    [12, 13],
    [14, 43],
    [15, 151],
    [16, 257],
    [18, 19],
    [20, 25],
  ];
  for (const [n, m] of table) {
    let k = 1;
    for (let t = 2 % m; t !== 1; t = (t * 2) % m) k++;
    check((2 ** n - 1) % m === 0 && m < 2 ** n - 1 && k === n, `p4：表里 n = ${n}`);
    if (n > 14) continue;
    let found = false;
    for (let f = (1 << n) | 1; f < 2 << n && !found; f += 2) found = steps2(f) === m && irreducible2(f);
    check(found, `p4：n = ${n} 走 ${m} 步的多项式`);
  }
  check(steps2(0b11111) === 5 && irreducible2(0b11111) && 23 * 89 === 2047, 'p4：题面和 11');
  check([2, 3, 5, 7, 13, 17, 19].every((n) => isPrime(2 ** n - 1)), 'p4：七个素数');
  check(String(2n ** 19937n - 1n).length === 6002, 'p4：六千位');
  // p5：逐个数不可约多项式
  const count = (n: number): number => {
    let c = 0;
    for (let f = 1 << n; f < 2 << n; f++) if (irreducible2(f)) c++;
    return c;
  };
  const N = Array.from({ length: 13 }, (_, n) => (n ? count(n) : 0));
  check(N.slice(1, 7).join() === '2,1,2,3,6,9', 'p5：N₁ 到 N₆');
  for (let n = 1; n <= 12; n++) {
    let s = 0;
    for (let d = 1; d <= n; d++) if (n % d === 0) s += d * (N[d] as number);
    check(s === 2 ** n, 'p5：和式');
    const chance = (n * (N[n] as number)) / 2 ** n;
    if (n === 6) check(6 * 9 === 64 - 2 - 2 - 6, 'p5：N₆');
    if (n > 1) check(chance <= 1 && chance > 1 - 2 * 2 ** (-n / 2), 'p5：误差的界');
  }
  check(Math.round(Math.log(2 ** 100)) === 69 && 100 > Math.log(2 ** 100), 'p5：素数的机会约 1/69，比 1/100 大');
  // p6：圆上的点数，右边取遍非零元素
  const circle = (K: Quot): number => {
    check(isField(K), 'p6：不是域');
    const squares = K.all.map((e) => K.mul(e, e));
    const tally = new Map<string, number>();
    for (const u of squares)
      for (const v of squares) {
        const key = K.add(u, v).join();
        tally.set(key, (tally.get(key) ?? 0) + 1);
      }
    const counts = new Set(K.all.slice(1).map((c) => tally.get(c.join()) ?? 0));
    check(counts.size === 1, 'p6：点数和 c 无关');
    return [...counts][0] as number;
  };
  const circles = [3, 5, 7, 11, 13].map((p) => quot(p, [0]));
  circles.push(quot(3, [1, 0]), quot(5, [2, 0]), quot(3, [1, 2, 0]));
  check(circles.map(circle).join() === '4,4,8,12,12,8,24,28', 'p6：点数');
  // p6（4）：高斯日记的曲线 x² + y² + x²y² = 1。除以 4 余 3 时和圆一样多；余 1 的素数用 p = a² + b² 的式子
  const diary = (K: Quot): number => {
    const squares = K.all.map((e) => K.mul(e, e));
    let count = 0;
    for (const u of squares) for (const v of squares) if (same(K.add(K.add(u, v), K.mul(u, v)), K.one)) count++;
    return count;
  };
  for (const p of [3, 7, 11, 19, 23]) check(diary(quot(p, [0])) === p + 1, `p6：日记的曲线，p = ${p}`);
  check(diary(quot(3, [1, 2, 0])) === 28, 'p6：日记的曲线，27 个元素');
  for (const [p, expected] of [[5, 4], [13, 4], [17, 12], [29, 36]] as const) {
    check(diary(quot(p, [0])) === expected, `p6：日记的曲线，p = ${p}`);
    const formula: number[] = [];
    for (let a = -p; a <= p; a++)
      for (let b = 2; b < p; b += 2) if (a * a + b * b === p && mod(a - 1 - b, 4) === 0) formula.push((a - 1) ** 2 + b * b - 4);
    check(formula.join() === String(expected), `p6：日记里的式子，p = ${p}`);
  }
  // p7：花色、大小、章两两配得开；五天分组；再补一套（任何排法，回溯）补不成
  const F4 = quot(2, [1, 1]);
  const code = (e: El): number => (e[0] as number) + 2 * (e[1] as number);
  const square = (c: El): number[] => F4.all.flatMap((x) => F4.all.map((y) => code(F4.add(F4.mul(c, x), y))));
  const rows = F4.all.flatMap((_, r) => F4.all.map(() => r));
  const cols = F4.all.flatMap(() => F4.all.map((_, c) => c));
  const five: number[][] = [rows, cols, ...F4.all.slice(1).map(square)];
  five.forEach((g, u) =>
    five.slice(0, u).forEach((h) => check(new Set(g.map((s, k) => 4 * s + (h[k] as number))).size === 16, 'p7：配得开')),
  );
  for (let k = 0; k < 16; k++)
    for (let l = 0; l < k; l++) check(five.filter((g) => g[k] === g[l]).length === 1, 'p7：恰好同组一次');
  const used = five.map(() => new Set<number>());
  const extend = (k: number): boolean => {
    if (k === 16) return true;
    for (let s = 0; s < 4; s++) {
      const pairs = five.map((g) => 4 * (g[k] as number) + s);
      if (pairs.some((v, i) => (used[i] as Set<number>).has(v))) continue;
      pairs.forEach((v, i) => (used[i] as Set<number>).add(v));
      if (extend(k + 1)) return true;
      pairs.forEach((v, i) => (used[i] as Set<number>).delete(v));
    }
    return false;
  };
  check(!extend(0), 'p7：第二套章');
  // p8：两种字节乘法、02 的阶、换过去再算、八个根
  const byteMul =
    (f: number) =>
    (u: number, v: number): number => {
      let r = 0;
      for (let k = 0, s = u; k < 8; k++) {
        if ((v >> k) & 1) r ^= s;
        s <<= 1;
        if (s > 255) s ^= f;
      }
      return r;
    };
  const aes = byteMul(0x11b);
  const qr = byteMul(0x11d);
  check(aes(0x57, 0x83) === 0xc1 && qr(0x57, 0x83) === 0x31, 'p8：57·83');
  for (let a = 0; a < 256; a++) check(aes(1, a) === a && qr(1, a) === a, 'p8：01 乘任何字节，两边都原样不动');
  const orderOf = (mul: (u: number, v: number) => number, a: number): number => {
    let k = 1;
    for (let b = a; b !== 1; b = mul(b, a)) k++;
    return k;
  };
  check(orderOf(aes, 2) === 51 && orderOf(qr, 2) === 255 && irreducible2(0x11d), 'p8：02 的阶');
  const evalAt = (r: number, u: number): number => {
    let s = 0;
    for (let k = 0, pw = 1; k < 9; k++, pw = aes(pw, r)) if ((u >> k) & 1) s ^= pw;
    return s;
  };
  const roots = Array.from({ length: 256 }, (_, r) => r).filter((r) => evalAt(r, 0x11d) === 0);
  check(roots.map((r) => r.toString(16)).join() === '3,5,11,1a,4c,5f,e5,fb', 'p8：八个根');
  const move = (u: number): number => evalAt(3, u);
  const threes = Array.from({ length: 9 }, (_, k) => evalAt(3, 1 << k).toString(16));
  check(threes.join() === '1,3,5,f,11,33,55,ff,1a', 'p8：03 的幂');
  const bytePow = (mul: (u: number, v: number) => number, a: number, k: number): number => {
    let r = 1;
    for (let i = 0; i < k; i++) r = mul(r, a);
    return r;
  };
  check(bytePow(aes, 2, 51) === 1 && bytePow(aes, 2, 102) === 1, 'p8：芯片里 02 的 51、102 次方');
  check(bytePow(qr, 2, 51) === 0x0a && bytePow(qr, 2, 102) === 0x44, 'p8：二维码里 02 的 51、102 次方');
  for (const mul of [aes, qr]) {
    const small = new Set<number>();
    for (let a = 1; a < 256; a++) {
      const b = bytePow(mul, a, 17);
      const c = bytePow(mul, b, 5);
      small.add(b);
      check(bytePow(mul, b, 16) === b && bytePow(mul, c, 4) === c, 'p8：落在小域里');
      const inverseB = mul(bytePow(mul, b, 4), bytePow(mul, c, 2));
      check(mul(b, inverseB) === 1 && mul(a, mul(bytePow(mul, a, 16), inverseB)) === 1, 'p8：由小域的倒数得 1/a');
    }
    check(small.size === 15, 'p8：17 次方的值恰有 15 个');
  }
  check(move(0x57) === 0x43 && move(0x83) === 0xfd && aes(0x43, 0xfd) === 0x23 && move(0x31) === 0x23, 'p8：换过去再乘');
  for (let u = 0; u < 256; u += 7)
    for (let v = 0; v < 256; v += 5) check(move(qr(u, v)) === aes(move(u), move(v)), 'p8：保持乘法');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.finite-fields',
  notes: {
    p1: '从 26、33、32 起逐个数造域，造不出的有两个不同的素因数；再和 64 以内的素数幂表对。',
    p2: '造出 64 个元素的域，逐个元素代进方程；用两个不同的不可约多项式各数一遍。',
    p3: '在 Z_7[x]/(x³ − 2) 里反复相乘，数不同的幂。',
    p4: 'n ≤ 14 把不可约多项式逐个真走一遍；n ≤ 20 查有没有 2 模 m 的阶恰是 n 的真因数 m。11 次的最少步数也用这两种办法各算一遍。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    const [first, second] = [solutions([1, 1, 0, 0, 0, 0]), solutions([1, 0, 0, 1, 0, 0])];
    check(first.join() === second.join(), 'p2：两个多项式数得不一样');
    return {
      p1: { type: 'tuple', value: [toAdd(26), toAdd(33), toAdd(32)] },
      p2: { type: 'tuple', value: first },
      p3: { type: 'tuple', value: galois() },
      p4: { type: 'tuple', value: [fullDegrees().length, shortestWalk(11)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
