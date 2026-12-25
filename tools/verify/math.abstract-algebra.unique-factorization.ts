// 独立验算 math.abstract-algebra.unique-factorization 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.unique-factorization.ts
//
// p1 把 1 放进素数表，五句话各自在一段范围里逐个找反例；没有反例的 A、B、C 另有理由：
//   A：1 整除一切整数。B：原来的分解照样是分解。C：别的素数照旧，1 = 1² + 0²。
// p2 从 81 起，每次除掉一个拆不动的因数，一直拆到 ±1，把出现过的块数全收下来；拆不拆得动靠逐个试除。
//    另一种算法只看范数：先求出全部拆不动的数的范数，再数 3^8 怎样凑，三块那种另查。
// p3 一种算法用大整数直接乘 (x ± i)^|m| (y ± i)^|n|，看实部、虚部是不是有一个为 0 或绝对值相等，系数到 ±24；
//    另一种看 x² + 1、y² + 1 的奇素因数（连同它们落在哪一边），系数不设限。
// p4 每 n 格空 1 格的正方形空位网：把 Z² 的指数 n 的子群逐个列出（埃尔米特标准形），
//    看转 90° 以后是不是自己；另由边矢量 (a, b)、a² + b² = n 数一遍。两种数法比到 n = 200，找最小值用第二种。
//
// 另外核讲解、图、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const mod = (a: number, n: number): number => ((a % n) + n) % n;

type Pair = [number, number];

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
/** 莱默的表：1 也算。 */
const lehmer = Array.from({ length: 60 }, (_, k) => k + 1).filter((n) => n === 1 || isPrime(n));

/** n 写成表里的数的积，不计次序，因子不超过 most 个，有几种写法。 */
function writings(n: number, most: number, from = 0): number {
  let count = n === 1 ? 1 : 0;
  if (most === 0) return count;
  // 至少再取一个因子的写法；n = 1 时只剩下继续取 1
  for (let k = from; k < lehmer.length; k++) {
    const p = lehmer[k] as number;
    if (p > n) break;
    if (n % p === 0) count += writings(n / p, most - 1, k);
  }
  return count;
}

function statements(): number[] {
  const range = Array.from({ length: 41 }, (_, k) => k - 20);
  const a = lehmer.every((p) => range.every((x) => range.every((y) => mod(x * y, p) !== 0 || mod(x, p) === 0 || mod(y, p) === 0)));
  const numbers = Array.from({ length: 59 }, (_, k) => k + 2);
  const b = numbers.every((n) => writings(n, 8) >= 1);
  const c = lehmer.filter((p) => p % 4 === 1).every((p) => range.some((x) => range.some((y) => x * x + y * y === p)));
  const d = numbers.every((n) => writings(n, 8) === 1);
  // 域要求 1 ≠ 0，非零元都有逆
  const e = lehmer.every((p) => {
    const all = Array.from({ length: p }, (_, k) => k);
    return mod(1, p) !== 0 && all.slice(1).every((x) => all.some((y) => mod(x * y, p) === 1));
  });
  return [a, b, c, d, e].flatMap((ok, k) => (ok ? [k + 1] : []));
}

// ---------------------------------------------------------------------------
// p2：a + b√−m 里的乘除
// ---------------------------------------------------------------------------

const norm = ([a, b]: Pair, m: number): number => a * a + m * b * b;

/** z / u；除不尽时返回 null。 */
function quotient(z: Pair, u: Pair, m: number): Pair | null {
  const size = norm(u, m);
  const p = z[0] * u[0] + m * z[1] * u[1];
  const q = z[1] * u[0] - z[0] * u[1];
  return p % size === 0 && q % size === 0 ? [p / size, q / size] : null;
}

/** 范数不超过 top 的非零数。 */
function disk(top: number, m: number): Pair[] {
  const out: Pair[] = [];
  const A = Math.floor(Math.sqrt(top));
  const B = Math.floor(Math.sqrt(top / m));
  for (let a = -A; a <= A; a++)
    for (let b = -B; b <= B; b++) if ((a !== 0 || b !== 0) && norm([a, b], m) <= top) out.push([a, b]);
  return out;
}

/** 逐个试除：没有范数在 1 和 N(z) 之间的真因数。 */
const irreducible = (z: Pair, m: number): boolean =>
  norm(z, m) > 1 && !disk(norm(z, m) - 1, m).some((u) => norm(u, m) > 1 && quotient(z, u, m) !== null);

function twoBlocks(z: Pair, m: number): [Pair, Pair][] {
  return disk(norm(z, m), m).flatMap((u): [Pair, Pair][] => {
    const v = quotient(z, u, m);
    return v !== null && irreducible(u, m) && irreducible(v, m) ? [[u, v]] : [];
  });
}

/** 把 z 拆成不可约元之积，块数的全体。同一个数只算一次；相伴的（差正负号）合并。 */
function blockCounts(z: Pair, m: number, bricks: Pair[], memo = new Map<string, Set<number>>()): Set<number> {
  const rep: Pair = z[0] < 0 || (z[0] === 0 && z[1] < 0) ? [0 - z[0], 0 - z[1]] : z;
  const key = String(rep);
  const known = memo.get(key);
  if (known) return known;
  const out = new Set<number>();
  if (norm(rep, m) === 1) out.add(0);
  else
    for (const u of bricks) {
      const v = quotient(rep, u, m);
      if (v !== null) for (const k of blockCounts(v, m, bricks, memo)) out.add(k + 1);
    }
  memo.set(key, out);
  return out;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

const PAIRS: Pair[] = [[2, 3], [3, 7], [5, 7], [5, 239], [4, 13]];

/** (x ± i)^|m|，m < 0 时用共轭；大整数。 */
function bigPower(x: number, m: number): [bigint, bigint] {
  let [a, b] = [1n, 0n];
  const s = m < 0 ? -1n : 1n;
  for (let k = 0; k < Math.abs(m); k++) [a, b] = [a * BigInt(x) - b * s, a * s + b * BigInt(x)];
  return [a, b];
}

/** 系数在 ±top 以内，有没有配成的（m ≥ 0 就够，整个反号不影响）。 */
function pairedBySearch([x, y]: Pair, top: number): boolean {
  for (let m = 0; m <= top; m++) {
    const [a, b] = bigPower(x, m);
    for (let n = -top; n <= top; n++) {
      if (m === 0 && n === 0) continue;
      const [c, d] = bigPower(y, n);
      const [re, im] = [a * c - b * d, a * d + b * c];
      if (re === 0n || im === 0n || re === im || re === -im) return true;
    }
  }
  return false;
}

/** x² + 1 的奇素因数，带正负号的次数；正负号记 x 模 p 落在两个平方根里的哪一个。 */
function sides(x: number): Map<number, number> {
  const out = new Map<number, number>();
  let rest = x * x + 1;
  while (rest % 2 === 0) rest /= 2;
  for (let p = 3; rest > 1; p += 2)
    while (rest % p === 0) {
      rest /= p;
      out.set(p, (out.get(p) ?? 0) + (2 * (x % p) < p ? 1 : -1));
    }
  return out;
}

/** 有不全为 0 的 m、n 使 m·u + n·v = 0，也就是两列成比例。 */
function pairedByPrimes([x, y]: Pair): boolean {
  const [u, v] = [sides(x), sides(y)];
  const rows = [...new Set([...u.keys(), ...v.keys()])].map((p): Pair => [u.get(p) ?? 0, v.get(p) ?? 0]);
  return rows.every((r) => rows.every((s) => r[0] * s[1] === r[1] * s[0]));
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** 指数 n 的子群写成 (d, 0)、(s, n/d) 张成的，0 ≤ s < d；转 90° 不变的有几个。 */
function squareSublattices(n: number): number {
  let count = 0;
  for (let d = 1; d <= n; d++) {
    if (n % d !== 0) continue;
    const e = n / d;
    for (let s = 0; s < d; s++) {
      const has = (x: number, y: number): boolean => y % e === 0 && mod(x - (y / e) * s, d) === 0;
      // (x, y) 转 90° 是 (−y, x)
      if (has(0, d) && has(-e, s)) count++;
    }
  }
  return count;
}

/** 边矢量 (a, b)，a > 0、b ≥ 0：每张网恰好有一个这样的边矢量。 */
function byEdges(n: number): number {
  let count = 0;
  for (let a = 1; a * a <= n; a++) {
    const b = Math.round(Math.sqrt(n - a * a));
    if (b * b === n - a * a) count++;
  }
  return count;
}

// ---------------------------------------------------------------------------
// 讲解、图、例题里的数
// ---------------------------------------------------------------------------

/** a + b√−m 的乘法。 */
const times = ([a, b]: Pair, [c, d]: Pair, m: number): Pair => [a * c - m * b * d, a * d + b * c];
const same = (x: Pair, y: Pair): boolean => x[0] === y[0] && x[1] === y[1];

function checkLesson(): void {
  // √−5：范数的值、四个因子不可约、2 不是素元
  const values = [...new Set(disk(9, 5).map((z) => norm(z, 5)))].sort((x, y) => x - y);
  check(String(values) === '1,4,5,6,9', '讲解：a²+5b² 的值');
  for (const z of [[2, 0], [3, 0], [1, 1], [1, -1]] as Pair[]) check(irreducible(z, 5), '讲解：6 的因子');
  check(quotient([1, 1], [2, 0], 5) === null && quotient([6, 0], [2, 0], 5) !== null, '讲解：2 不是素元');

  // −1 是平方：((p−1)/2)! 的平方，p < 400 全试
  for (let p = 3; p < 400; p += 2) {
    if (!isPrime(p)) continue;
    let x = 1;
    for (let k = 2; k <= (p - 1) / 2; k++) x = (x * k) % p;
    check(mod(x * x, p) === (p % 4 === 1 ? p - 1 : 1), '讲解：阶乘');
    if (p === 13) check(x === 5, '讲解：6! 除以 13');
  }

  // 高斯整数的不可约元（范数到 200）恰是三种
  for (const z of disk(200, 1)) {
    const n = norm(z, 1);
    if (n <= 1) continue;
    const axis = z[0] === 0 || z[1] === 0;
    const q = Math.abs(z[0]) + Math.abs(z[1]);
    check(irreducible(z, 1) === (isPrime(n) || (axis && isPrime(q) && q % 4 === 3)), '讲解：三种不可约元');
  }
  check(same(times([1, 1], [2, -1], 1), [3, 1]), '讲解：3+i');

  // 图：每个方格对应一个不可约元，不多不少；强调色 8 个，空心 4 个
  const svg = fs.readFileSync(new URL('../../content/math/abstract-algebra/unique-factorization/gaussian-primes.svg', import.meta.url), 'utf8');
  const seen: string[] = [];
  for (const m of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)"/g)) {
    const half = Number(m[3]) / 2;
    const x = Number(m[1]) + half;
    if (x > 405) continue; // 图例
    seen.push(((x - 215) / 20) + ',' + ((215 - Number(m[2]) - half) / 20));
  }
  const want: string[] = [];
  for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) if ((a !== 0 || b !== 0) && irreducible([a, b], 1)) want.push(a + ',' + b);
  check(String(seen.sort()) === String(want.sort()), '图：方格');

  // 例 1
  check(isPrime(3541) && 10000000001 % 3541 === 0 && 100000 % 3541 === 852, '例 1：题面');
  const steps: [Pair, Pair, Pair, Pair][] = [
    [[3541, 0], [4, 0], [852, 1], [133, -4]],
    [[852, 1], [6, 0], [133, -4], [54, 25]],
    [[133, -4], [2, -1], [54, 25], [0, 0]],
  ];
  for (const [a, q, b, r] of steps) {
    const p = times(q, b, 1);
    check(same([p[0] + r[0], p[1] + r[1]], a) && 2 * norm(r, 1) <= norm(b, 1), '例 1：辗转相除');
  }
  check(54 * 54 + 25 * 25 === 3541, '例 1：平方和');

  // 例 2：判据、吉拉尔的名单，数到 3000
  for (let n = 1; n <= 3000; n++) {
    let two = false;
    for (let a = 0; 2 * a * a <= n; a++) if (Number.isInteger(Math.sqrt(n - a * a))) two = true;
    let criterion = true;
    let rest = n;
    for (let q = 2; q <= rest; q++) {
      let k = 0;
      while (rest % q === 0) {
        rest /= q;
        k++;
      }
      if (q % 4 === 3 && k % 2 === 1) criterion = false;
    }
    check(two === criterion, '例 2：判据');
    if (n >= 2025 && n <= 2028) check(two === (n <= 2026), '例 2：2025 到 2028');
  }
  check(27 ** 2 + 36 ** 2 === 2025 && isPrime(1013) && isPrime(2027) && same(times([1, 1], [22, 23], 1), [-1, 45]), '例 2：数');
}

// ---------------------------------------------------------------------------
// 简单题、中等题的解答，难题、思考题里的数
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p2 解答的范数清单
  const powers = disk(6561, 14).map((z) => norm(z, 14));
  for (const n of [3, 27, 243, 2187]) check(!powers.includes(n), 'p2：取不到的范数');
  check(powers.filter((n) => n === 81).length === 6 && powers.filter((n) => n === 9).length === 2, 'p2：范数 81、9');

  // p2：范数 729 的只有 ±27 和 3 的倍数，都拆得开
  check(disk(729, 14).filter((z) => norm(z, 14) === 729).every((z) => !irreducible(z, 14)), 'p2：范数 729');
  // 讲解里的 R：范数不超过 1000 的数，块数都只有一种（卡利茨的判据说它合格）
  const bricks5 = disk(1000, 5).filter((z) => irreducible(z, 5));
  const memo5 = new Map<string, Set<number>>();
  check(disk(1000, 5).every((z) => blockCounts(z, 5, bricks5, memo5).size === 1), 'p2：R 里的块数');

  // p3：三个乘积；斯托默的四对（到 1500）；计算器上的 450 度
  const product = (x: number, m: number, y: number, n: number): string => {
    const [a, b] = bigPower(x, m);
    const [c, d] = bigPower(y, n);
    return a * c - b * d + ',' + (a * d + b * c);
  };
  check(product(2, 1, 3, 1) === '5,5' && product(3, 2, 7, 1) === '50,50' && product(5, 4, 239, -1) === '114244,114244', 'p3：乘积');
  const found: string[] = [];
  const cache = new Map(Array.from({ length: 1499 }, (_, k) => [k + 2, sides(k + 2)] as const));
  for (let x = 2; x <= 1500; x++)
    for (let y = x + 1; y <= 1500; y++) {
      const [u, v] = [cache.get(x) as Map<number, number>, cache.get(y) as Map<number, number>];
      if (u.size === v.size && [...u.keys()].every((p) => v.has(p)) && pairedByPrimes([x, y])) found.push(x + ',' + y);
    }
  check(found.join(' ') === '2,3 2,7 3,7 5,239', 'p3：四对');
  const gap = Math.abs(((33 * Math.atan(1 / 4) - 3 * Math.atan(1 / 13)) * 180) / Math.PI - 450);
  check(gap > 1e-6 && gap < 1e-4, 'p3：450 度');

  // p5：正整数解；y 逐个试，x 到三百万
  const solutions = (k: number): string => {
    const out: string[] = [];
    for (let y = 1; y ** 3 <= 9e12; y++) {
      const x = Math.round(Math.sqrt(Math.max(0, y ** 3 - k)));
      if (x > 0 && x * x + k === y ** 3) out.push(x + ',' + y);
    }
    return out.join(' ');
  };
  check(solutions(26) === '1,3 207,35' && solutions(2) === '5,3', 'p5：解');
  check(Array.from({ length: 8 }, (_, k) => (k + 3) ** 3 - 26).join() === '1,38,99,190,317,486,703,974', 'p5：逐个代');
  check(!disk(3, 26).some((z) => norm(z, 26) === 3), 'p5：范数 3');
  // 「能不能这样推，只看分解是不是唯一」的反例：a² − ab + b² = 1 的六个可逆元，立方只有 ±1
  const omega = (z: Pair, w: Pair): Pair => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0] - z[1] * w[1]];
  const units: Pair[] = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]];
  check(new Set(units.map((u) => String(omega(u, omega(u, u))))).size === 2, 'p5：六个可逆元的立方');

  // p6：积化和差以后最高次的两个系数，取点核
  const [a, b, c, d, m, n] = [2, -3, 5, 7, 3, 2];
  for (const x of [0.1, 0.7, 1.9, 4.2]) {
    const left = (a * Math.cos(m * x) + b * Math.sin(m * x)) * (c * Math.cos(n * x) + d * Math.sin(n * x));
    const top = ((a * c - b * d) * Math.cos((m + n) * x) + (a * d + b * c) * Math.sin((m + n) * x)) / 2;
    const low = ((a * c + b * d) * Math.cos((m - n) * x) + (b * c - a * d) * Math.sin((m - n) * x)) / 2;
    check(Math.abs(left - top - low) < 1e-9, 'p6：积化和差');
  }

  // p6（4）：z = cos x + i sin x，三个式子取点核
  const over = ([p, q]: Pair, [r, s]: Pair): Pair => [(p * r + q * s) / (r * r + s * s), (q * r - p * s) / (r * r + s * s)];
  for (const x of [0.3, 1.1, 2.7, 5.2]) {
    const z: Pair = [Math.cos(x), Math.sin(x)];
    const plus: Pair = [z[0], z[1] + 1];
    const minus: Pair = [z[0], z[1] - 1];
    const twoIz: Pair = [-2 * z[1], 2 * z[0]];
    const near = (w: Pair, real: number): boolean => Math.hypot(w[0] - real, w[1]) < 1e-12;
    check(near(over(times(plus, minus, 1), [2 * z[0], 2 * z[1]]), Math.cos(x)), 'p6：cos x');
    check(near(over(times(plus, plus, 1), twoIz), 1 + Math.sin(x)), 'p6：1 + sin x');
    const square = over(times(minus, minus, 1), twoIz);
    check(near([0 - square[0], 0 - square[1]], 1 - Math.sin(x)), 'p6：1 − sin x');
  }

  // p7：五行关系、认领的三个、理想里的数
  const T = (z: Pair, w: Pair): Pair => times(z, w, 5);
  check(same(T([1, 1], [1, -1]), [6, 0]) && same(T([2, 1], [2, -1]), [9, 0]), 'p7：6、9');
  check(same(T([2, 0], [-2, 1]), T([1, 1], [1, 1])) && same(T([3, 1], [3, -1]), [14, 0]), 'p7：第三、四行');
  check(same(T([1, 2], [1, -2]), [21, 0]) && same(T([4, 1], [4, -1]), [21, 0]), 'p7：21');
  check(same(T([1, 1], [3, 1]), [-2, 4]) && same(T([1, 1], [3, -1]), [8, 2]), 'p7：βγ、βγ′');
  const ones = [[2, 0], [3, 0], [7, 0], [1, 1], [2, 1], [3, 1], [1, 2], [4, 1], [2, 3]] as Pair[];
  check(ones.every((z) => irreducible(z, 5)), 'p7：不可约');
  // 21 拆成不可约元，不计次序、正负号恰好三种
  const ways = new Set(twoBlocks([21, 0], 5).map((w) => w.map((z) => String(z[0] < 0 || (z[0] === 0 && z[1] < 0) ? [0 - z[0], 0 - z[1]] : z)).sort().join('|')));
  check(ways.size === 3, 'p7：21 的拆法');

  // p8：小世界里有两种写法的最小的数
  const world = (n0: number, from: number): number => {
    if (n0 === 1) return 1;
    let count = 0;
    for (let q = from; q <= n0; q += 4) {
      if (n0 % q !== 0) continue;
      let prime = true;
      for (let e = 5; e * e <= q; e += 4) if (q % e === 0) prime = false;
      if (prime) count += world(n0 / q, q);
    }
    return count;
  };
  const double: number[] = [];
  for (let k = 5; k <= 700; k += 4) if (world(k, 5) > 1) double.push(k);
  check(String(double) === '441,693', 'p8：441');
  check(441 - 9 * 21 === 252 && (21 - 9) % 4 === 0, 'p8：252');
  let small = Infinity;
  for (let s1 = -9; s1 <= 9; s1++) for (let t = -9; t <= 9; t++) small = Math.min(small, norm([1 - 2 * s1, 1 - 2 * t], 5));
  check(small === 6, 'p8：减不小');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.unique-factorization',
  notes: {
    p1: '素数表取到 60（含 1），整数取 −20 到 20，2 到 60 的写法最多取 8 个因子；D 的反例是 2 = 1·2，E 的反例是 Z_1',
    p2: '81 的不可约因数逐个除下去，块数只出现 2 和 4；再按范数凑一遍，三块凑不成',
    p3: '系数到 ±24 用大整数逐个乘；另按 x² + 1 的素因数判，系数不设限。两种算法一致',
    p4: '指数 n 的子群逐个转 90°，和数边矢量的办法比到 n = 200；最小的 n 从 1 往上数',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();

    const p1 = statements();

    check(irreducible([3, 0], 14), 'p2：3 应当拆不动');
    const bricks = disk(6561, 14).filter((z) => quotient([81, 0], z, 14) !== null && irreducible(z, 14));
    const counts = [...blockCounts([81, 0], 14, bricks)].sort((a, b) => a - b);
    // 只看范数再算一遍：每块 9 或 81，j 块 9、k 块 81，9^j · 81^k = 81²
    const norms = [...new Set(bricks.map((z) => norm(z, 14)))].sort((a, b) => a - b);
    check(norms.join() === '9,81', 'p2：不可约因数的范数');
    const nines = bricks.filter((z) => norm(z, 14) === 9);
    const big = bricks.filter((z) => norm(z, 14) === 81);
    const byNorm: number[] = [];
    for (let j = 0; j <= 4; j++)
      for (let k = 0; k <= 2; k++) {
        if (9 ** j * 81 ** k !== 6561) continue;
        // 逐个乘出来，看有没有等于 81 的
        let reach: Pair[] = [[1, 0]];
        for (let s = 0; s < j + k; s++) reach = reach.flatMap((z) => (s < j ? nines : big).map((w) => times(z, w, 14)));
        if (reach.some((z) => same(z, [81, 0]))) byNorm.push(j + k);
      }
    check(byNorm.sort((a, b) => a - b).join() === counts.join(), 'p2：两种算法不一致');
    const p2 = [Math.min(...counts), Math.max(...counts), counts.length];

    const p3 = PAIRS.flatMap((pair, k) => {
      const yes = pairedBySearch(pair, 24);
      check(yes === pairedByPrimes(pair), `p3：${String(pair)} 两种算法不一致`);
      return yes ? [k + 1] : [];
    });

    for (let n = 1; n <= 200; n++) check(squareSublattices(n) === byEdges(n), `p4：n = ${n} 两种数法不一致`);
    let least = 1;
    while (byEdges(least) !== 5) least++;
    check(squareSublattices(least) === 5, 'p4：最小的 n');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: [squareSublattices(65), least] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
