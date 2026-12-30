// 「二次互反律」简单题、中等题的独立验算。
// 不用互反律、克罗内克符号：谁是平方，一律把平方逐个列出来看；谁是素因数，真的去分解。
// 斐波那契数一步一步加，另用翻倍公式和大整数再算一遍；盖牌把合规的 e 全部试过。
// 另外核讲解、例题（checkLesson）和第 6、7、8 题（checkThinkingProblems）里的数，不对时直接抛错。第 5 题报告建议换掉，没有写。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** 1², 2², …, (p-1)² 除以 p 的余数组成的集合。 */
function squareResidues(p: number): Set<number> {
  const s = new Set<number>();
  for (let x = 1; x < p; x++) s.add((x * x) % p);
  return s;
}

function p1(): Computed {
  // a 压过 b：a 是模 b 的平方
  const beats = (a: number, b: number): boolean => squareResidues(b).has(a % b);
  check(beats(7, 3) && beats(11, 7) && beats(3, 11), 'p1：题面的石头剪刀布不对');
  const enemy = 1000003;
  check(isPrime(enemy) && enemy % 4 === 3, 'p1：1000003 不合规则');
  const hand = [3, 7, 11, 19, 23, 31];
  const squares = squareResidues(enemy);
  const winners = hand.filter((q) => squares.has(q));
  // 另一头再看一遍：两张牌恰好一张压过另一张，所以压得住的正是被对手压不住的那些
  const unbeaten = hand.filter((q) => !beats(enemy, q));
  check(winners.join() === unbeaten.join(), 'p1：两头对不上');
  check(winners.length === 1, `p1：压得住的有 ${winners.length} 张`);
  return { type: 'number', value: winners[0]! };
}

function p2(): Computed {
  // 办法一：造出一大批 a² - 14b²，a、b 互素，真的分解，看素因数除以 56 的余数
  const seen = new Set<number>();
  for (let a = 0; a <= 1500; a++)
    for (let b = 1; b <= 200; b++) {
      if (gcd(a, b) !== 1) continue;
      let n = Math.abs(a * a - 14 * b * b);
      const take = (q: number): void => {
        if (q !== 2 && q !== 7) seen.add(Math.min(q % 56, 56 - (q % 56)));
      };
      for (let d = 2; d * d <= n; d++)
        for (; n % d === 0; n /= d) take(d);
      if (n > 1) take(n);
    }
  // 办法二：20000 以内的素数逐个列平方，看 14 在不在里面
  const byResidue = new Map<number, Set<boolean>>();
  for (let q = 3; q < 20000; q += 2) {
    if (q === 7 || !isPrime(q)) continue;
    const r = Math.min(q % 56, 56 - (q % 56));
    if (!byResidue.has(r)) byResidue.set(r, new Set());
    byResidue.get(r)!.add(squareResidues(q).has(14 % q));
  }
  check([...byResidue.values()].every((s) => s.size === 1), 'p2：同一个余数里有的是、有的不是');
  const good = [...byResidue].filter(([, s]) => s.has(true)).map(([r]) => r);
  const sort = (xs: Iterable<number>): number[] => [...xs].sort((x, y) => x - y);
  check(sort(seen).join() === sort(good).join(), 'p2：两种算法对不上');
  check(good.length === 6, `p2：不是六种：${good.join('、')}`);
  const hidden = sort(good).filter((r) => ![1, 5, 9, 25].includes(r));
  check(hidden.length === 2, 'p2：露出来的四格不对');
  return { type: 'tuple', value: hidden };
}

/** F_n 除以 m 的余数：一步一步加。 */
function fibonacciByAdding(n: number, m: number): number {
  let [a, b] = [0, 1];
  for (let k = 0; k < n; k++) [a, b] = [b, (a + b) % m];
  return a;
}

/** F_n 除以 m 的余数：翻倍公式，大整数。 */
function fibonacciByDoubling(n: number, m: number): number {
  const M = BigInt(m);
  let [a, b] = [0n, 1n];
  for (const bit of n.toString(2)) {
    const [even, odd] = [(a * (2n * b - a + M)) % M, (a * a + b * b) % M];
    [a, b] = bit === '0' ? [even, odd] : [odd, (even + odd) % M];
  }
  return Number(a);
}

function p3(): Computed {
  const golden = Math.log10((1 + Math.sqrt(5)) / 2);
  const digits = (n: number): number => Math.floor(n * golden - Math.log10(5) / 2) + 1;
  check(digits(1000003) === 208988 && Math.floor(digits(1000039) / 1e4) === 20, 'p3：题面的位数不对');
  const value = [1000003, 1000039].map((p) => {
    check(isPrime(p), `p3：${p} 不是素数`);
    const r = fibonacciByAdding(p, p);
    check(r === fibonacciByDoubling(p, p), 'p3：两种算法对不上');
    return r;
  });
  return { type: 'tuple', value };
}

function p4(): Computed {
  const [p, shown] = [1439, 365];
  check(isPrime(p), 'p4：1439 不是素数');
  // 合规的 e 全部试过：哪张牌盖得出 365
  const possible = [10, 11, 12, 13, 14].map((x) => {
    let y = 1;
    for (let e = 1; e < p - 1; e++) {
      y = (y * x) % p;
      if (y === shown && gcd(e, p - 1) === 1) return true;
    }
    return false;
  });
  // 只看平方不平方，挑出来的也是这几张
  const squares = squareResidues(p);
  check(
    possible.every((ok, i) => ok === (squares.has(10 + i) === squares.has(shown))),
    'p4：看平方和逐个试 e 对不上',
  );
  return { type: 'choice', value: possible.flatMap((ok, i) => (ok ? [i + 1] : [])) };
}

// ---------------------------------------------------------------------------
// 讲解、例题、思考题里的数：不对时直接抛错
// ---------------------------------------------------------------------------

const mod = (a: number, m: number): number => ((a % m) + m) % m;

/** 勒让德符号：列平方来看。 */
function legendre(a: number, p: number): number {
  const r = mod(a, p);
  if (r === 0) return 0;
  return squareResidues(p).has(r) ? 1 : -1;
}

/** 克罗内克符号（D 除以 4 余 0 或 1，n 是正整数），n 是奇数时就是雅可比符号：照定义逐个素因数相乘。 */
function kronecker(D: number, n: number): number {
  const at = (q: number): number =>
    q > 2 ? legendre(D, q) : D % 2 === 0 ? 0 : mod(D, 8) === 1 ? 1 : -1;
  let value = 1;
  for (let q = 2; n > 1; q++) for (; n % q === 0; n /= q) value *= at(q);
  return value;
}

function checkLesson(): void {
  // 开头：2000 以内的 301 个素数
  const opening = Array.from({ length: 2000 }, (_, n) => n).filter((p) => p % 5 !== 0 && p > 2 && isPrime(p));
  check(opening.length === 301, '开头：不是 301 个');
  for (const p of opening)
    check(fibonacciByAdding([1, 9].includes(p % 10) ? p - 1 : p + 1, p) === 0, `开头：${p} 落空`);
  // 雅可比符号的互反律，含 1 和不互素的
  for (let m = 1; m < 60; m += 2)
    for (let n = 1; n < 60; n += 2) {
      const sign = m % 4 === 3 && n % 4 === 3 ? -1 : 1;
      check(kronecker(m, n) === sign * kronecker(n, m) || gcd(m, n) > 1, `互反律：${m}、${n}`);
    }
  // 克罗内克符号：只看余数、取得到 -1、一半一半、|D|-1 处的正负
  for (let D = -80; D <= 80; D++) {
    if (mod(D, 4) > 1 || (D >= 0 && Number.isInteger(Math.sqrt(D)))) continue;
    const size = Math.abs(D);
    const row = Array.from({ length: size }, (_, i) => kronecker(D, i + 1));
    for (let n = 1; n <= 3 * size; n++) {
      check(kronecker(D, n) === row[(n - 1) % size], `D=${D}：n=${n} 不只看余数`);
      check((kronecker(D, n) === 0) === gcd(n, D) > 1, `D=${D}：n=${n} 的 0 不对`);
    }
    check(row.includes(-1) && row.reduce((s, x) => s + x, 0) === 0, `D=${D}：不是一半一半`);
    check(row[size - 2] === Math.sign(D), `D=${D}：正负不对`);
  }
  // p 次方就是取共轭，含 p 整除 d
  for (const p of [3, 5, 7, 11])
    for (let d = -12; d <= 12; d++)
      for (let u = 0; u < p; u++)
        for (let v = 0; v < p; v++) {
          let [a, b] = [1, 0];
          for (let k = 0; k < p; k++) [a, b] = [mod(a * u + d * b * v, p), mod(a * v + b * u, p)];
          check(a === u && b === mod(legendre(d, p) * v, p), `共轭：p=${p}、d=${d}`);
        }
  // 例 1
  check(legendre(5, 10007) === -1 && 901 * 901 - 1234 === 81 * 10007, '例 1 不对');
}

function checkThinkingProblems(): void {
  // p6：p = 41 的两个数；小的帮手总有；P 里的 2 不比 Q 里的少
  const twos = (n: number): number => (n % 2 === 0 ? 1 + twos(n / 2) : 0);
  for (let p = 17; p < 5000; p += 8) {
    if (!isPrime(p)) continue;
    const m = Math.floor(Math.sqrt(p));
    const upTo = Array.from({ length: 2 * m + 1 }, (_, i) => i + 1);
    const factors = upTo.slice(0, m).map((i) => p - i * i);
    if (p === 41) {
      const product = (xs: number[]): number => xs.reduce((s, x) => s * x, 1);
      check(product(factors) === 94720000 && product(upTo) === 6227020800, 'p6：41 的数不对');
    }
    check(upTo.some((r) => r > 2 && isPrime(r) && legendre(p, r) === -1), `p6：${p} 没有帮手`);
    const count = (xs: number[]): number => xs.reduce((s, x) => s + twos(x), 0);
    check(count(factors) >= count(upTo), `p6：${p} 的 2 不够`);
  }
  // p7：数列和两个分解
  const last = 23725150497407n;
  check(last === 127n * 186812208641n && 4870847 === 1087 * 4481, 'p7：前面的分解不对');
  check(last * last - 2n === 119809n * 4698167634523379875583n, 'p7：27 位数的分解不对');
  // p8：各组平方根和它们的符号
  const roots = (n: number, square: number): string =>
    Array.from({ length: n }, (_, x) => x)
      .filter((x) => (x * x) % n === square)
      .map((x) => `${x}:${kronecker(x, n)}`)
      .join(' ');
  check(roots(77, 15) === '13:1 20:-1 57:-1 64:1', 'p8：77 不对');
  check(roots(65, 4) === '2:1 28:1 37:1 63:1', 'p8：65 的 4 不对');
  check(roots(65, 9) === '3:-1 23:-1 42:-1 62:-1', 'p8：65 的 9 不对');
  check(roots(35, 4) === '2:-1 12:1 23:-1 33:1', 'p8：35 不对');
}

export const verification: Verification = {
  lesson: 'math.number-theory.quadratic-reciprocity',
  notes: {
    p1: '把 1000003 以内的平方全部列出，看六张牌谁在里面；再反过来逐张看对手压不压得住，两头一致。',
    p2: '造出十几万个 a²-14b² 真的分解，收集素因数除以 56 的余数；再把 20000 以内的素数逐个列平方，看 14 在不在里面。',
    p3: '从 F_1、F_2 一步一步加到第一百多万个，每步只留余数；再用翻倍公式和大整数算一遍。题面的位数一起核。',
    p4: '和 1438 互素的 e 全部试过，看哪张牌盖得出 365；再只看平方不平方挑一遍，结果相同。',
  },
  compute() {
    checkLesson();
    checkThinkingProblems();
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
