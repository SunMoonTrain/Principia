// 「二次互反律」简单题、中等题的独立验算。
// 不用互反律、克罗内克符号：谁是平方，一律把平方逐个列出来看；谁是素因数，真的去分解。
// 斐波那契数一步一步加只留余数，另用大整数真的算出来再除；盖牌把合规的 e 全部试过。
// 另外核讲解、例题（checkLesson）和第 3 题解答、第 5 到 8 题（checkSolutions、checkThinkingProblems）里的数，不对时直接抛错。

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
  const hidden = sort(good).filter((r) => ![1, 5].includes(r));
  check(hidden.length === 4, 'p2：露出来的两格不对');
  // 解答的说法：从 5 起一路乘 5，正负不计，依次得 25、13、9、11、1
  const chain = [5];
  for (let k = 0; k < 5; k++) {
    const r = (chain.at(-1)! * 5) % 56;
    chain.push(Math.min(r, 56 - r));
  }
  check(chain.join() === '5,25,13,9,11,1', 'p2：一路乘 5 的次序不对');
  return { type: 'tuple', value: hidden };
}

/** F_n 除以 m 的余数：一步一步加。 */
function fibonacciByAdding(n: number, m: number): number {
  let [a, b] = [0, 1];
  for (let k = 0; k < n; k++) [a, b] = [b, (a + b) % m];
  return a;
}

/** 第 3 题的查法：末位 1、9 看第 n-1 个，末位 3、7 看第 n+1 个。 */
const testedIndex = (n: number): number => ([1, 9].includes(n % 10) ? n - 1 : n + 1);

function p3(): Computed {
  const candidates = [57, 133, 323, 377, 403];
  check(candidates.every((n) => !isPrime(n)), 'p3：五个数不全是合数');
  // 办法一：一步一步加，只留除以 n 的余数
  const byRemainder = candidates.filter((n) => fibonacciByAdding(testedIndex(n), n) === 0);
  // 办法二：真的把那个斐波那契数算出来（大整数），再除
  const exact = [0n, 1n];
  while (exact.length < 500) exact.push(exact.at(-1)! + exact.at(-2)!);
  const byDivision = candidates.filter((n) => exact[testedIndex(n)]! % BigInt(n) === 0n);
  check(byRemainder.join() === byDivision.join(), 'p3：两种算法对不上');
  check(byRemainder.length === 2, `p3：蒙混过关的有 ${byRemainder.length} 个`);
  return { type: 'tuple', value: byRemainder };
}

/** 第 3 题提示、解答里的数。 */
function checkSolutions(): void {
  const exact = [0n, 1n];
  while (exact.length < 200) exact.push(exact.at(-1)! + exact.at(-2)!);
  check(exact[18] === 2584n && 2584 === 8 * 17 * 19 && exact[14] === 377n && 377 === 13 * 29, 'p3：开头两个数不对');
  for (const [q, gap] of [[3, 4], [7, 8], [13, 7]] as const)
    for (let k = 1; k <= 200; k++)
      check((fibonacciByAdding(k, q) === 0) === (k % gap === 0), `p3：除以 ${q} 的间隔不对`);
  const fooled: number[] = [];
  for (let n = 3; n < 2000; n += 2)
    if (n % 5 !== 0 && !isPrime(n) && fibonacciByAdding(testedIndex(n), n) === 0) fooled.push(n);
  check(fooled.join() === '323,377,1891', `p3：两千以内是 ${fooled.join()}`);
  check(fibonacciByAdding(323, 323) === 1 && fibonacciByAdding(377, 377) === 233, 'p3：换一种查法的余数不对');
  // F_{2p} 个个混得过去：n-1 或 n+1 是 2p 的倍数
  for (let p = 7; p < 95; p += 2) {
    if (!isPrime(p)) continue;
    const n = exact[2 * p]!;
    const last = Number(n % 10n);
    check([1, 3, 7, 9].includes(last) && [1, 9].includes(last) === [1, 9].includes(p % 10), `p3：F_${2 * p} 的末位不对`);
    check(([1, 9].includes(last) ? n - 1n : n + 1n) % BigInt(2 * p) === 0n, `p3：F_${2 * p} 混不过去`);
    check(n % exact[p]! === 0n && exact[p]! > 1n && exact[p]! < n, `p3：F_${2 * p} 不是合数`);
  }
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
  check(legendre(5, 10007) === -1 && 762 * 762 - 238 === 58 * 10007, '例 1 不对');
  // 2 处标几：7 和 2 除以 5 同余，19 和 2 除以 17 同余
  check(legendre(5, 7) === -1 && legendre(17, 19) === 1, '2 处的规定不对');
  // 第（四）条的 k = 65
  check(kronecker(12, 65) === -1 && 65 % 32 === 1 && 65 % 3 === 2, 'D=12 的例子不对');
}

function checkThinkingProblems(): void {
  // p5：重排以后颠倒几对，和雅可比符号对得上
  const inversions = (row: number[]): number =>
    row.reduce((s, x, i) => s + row.slice(i + 1).filter((y) => y < x).length, 0);
  const shuffled = (n: number, a: number): number =>
    inversions(Array.from({ length: n }, (_, k) => (a * k) % n));
  check([shuffled(7, 2), shuffled(7, 3), shuffled(15, 2), shuffled(15, 7)].join() === '6,9,28,63', 'p5：对数不对');
  for (let n = 3; n < 80; n += 2)
    for (let a = 1; a < n; a++)
      if (gcd(a, n) === 1) check((shuffled(n, a) % 2 === 0 ? 1 : -1) === kronecker(a, n), `p5：n=${n}、a=${a}`);
  for (const [p, q] of [[3, 5], [5, 3], [5, 7], [7, 11]] as const) {
    const collected = Array.from({ length: p * q }, (_, t) => (t % p) * q + Math.floor(t / p));
    check(inversions(collected) === (p * (p - 1) * q * (q - 1)) / 4, `p5：${p} 行 ${q} 列不对`);
  }
  // p6：p = 41 的两个数；小的帮手总有；p 是模 r 的平方时（含 r = 2），P 里的 r 不比 Q 里的少
  const times = (n: number, r: number): number => (n % r === 0 ? 1 + times(n / r, r) : 0);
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
    for (const r of upTo) {
      if (!isPrime(r) || (r > 2 && legendre(p, r) !== 1)) continue;
      const count = (xs: number[]): number => xs.reduce((s, x) => s + times(x, r), 0);
      check(count(factors) >= count(upTo), `p6：${p} 里的 ${r} 不够`);
    }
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
    p3: '照题面的查法逐个查：一遍只留余数一步一步加，一遍把那个斐波那契数用大整数真的算出来再除。两千以内的骗子、解答里的余数一起核。',
    p4: '和 1438 互素的 e 全部试过，看哪张牌盖得出 365；再只看平方不平方挑一遍，结果相同。',
  },
  compute() {
    checkLesson();
    checkSolutions();
    checkThinkingProblems();
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
