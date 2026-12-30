// 独立验算 math.number-theory.arithmetic-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.arithmetic-functions.ts
//
// p1 从 12496 起，逐个试除求真因数之和，一直换到它重新出现；再用素因数分解的公式重走一遍。
// p2 两个户数各逐个试除数因数；再由素因数分解里的次数算一遍。
// p3 从 8121 起逐个乘上去，把乘进来的 5 一个个数；再真的把 n! 乘出来（大整数），数末尾的零。
// p4 从 2 号柜起逐个定：前面叫谁已经定了，k 号柜此刻是开是关就知道，k 号学生叫不叫没有选择余地；
//    100 以内、叫的人编号都不超过 100，所以解恰好一个。再照名单真拨一遍柜门。
//
// 另外核讲解、例题（checkLesson）和解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const divisors = (n: number): number[] => {
  const low: number[] = [];
  const high: number[] = [];
  for (let d = 1; d * d <= n; d++)
    if (n % d === 0) {
      low.push(d);
      if (d * d !== n) high.unshift(n / d);
    }
  return [...low, ...high];
};
const sum = (a: number[]): number => a.reduce((s, x) => s + x, 0);

/** 素因数分解：[素数, 次数]。 */
function factorize(n: number): [number, number][] {
  const out: [number, number][] = [];
  let m = n;
  for (let p = 2; p * p <= m; p++) {
    let a = 0;
    for (; m % p === 0; m /= p) a++;
    if (a) out.push([p, a]);
  }
  if (m > 1) out.push([m, 1]);
  return out;
}
const sigmaByFactors = (n: number): number =>
  factorize(n).reduce((s, [p, a]) => (s * (p ** (a + 1) - 1)) / (p - 1), 1);
const tauByFactors = (n: number): number => factorize(n).reduce((s, [, a]) => s * (a + 1), 1);

/** p1：不断换成真因数之和，回到出发的数为止，返回一路上的数（末尾就是出发的数）。 */
function aliquotCycle(start: number, sigmaOf: (n: number) => number): number[] {
  const path = [start];
  do {
    const n = path[path.length - 1] as number;
    path.push(sigmaOf(n) - n);
    check(path.length < 100, 'p1：走了 100 步还没有回来');
  } while (path[path.length - 1] !== start);
  return path;
}
function returnTime(start: number): number {
  const path = aliquotCycle(start, (n) => sum(divisors(n)));
  check(path.join() === aliquotCycle(start, sigmaByFactors).join(), 'p1：两种算法不一样');
  return path.length - 1;
}

/** p2：因数的个数，两种算法。 */
function countDivisors(n: number): number {
  const count = divisors(n).length;
  check(count === tauByFactors(n), 'p2：两种算法不一样');
  return count;
}

/** p3：末尾的零第一次不少于 target 个时的 n 和零的个数。start! 的末尾有 have 个零。 */
function firstWithZeros(start: number, have: number, target: number): [number, number] {
  let [n, zeros] = [start, have];
  while (zeros < target) {
    n++;
    for (let m = n; m % 5 === 0; m /= 5) zeros++;
  }
  return [n, zeros];
}
const trailingZeros = (s: string): number => s.length - s.replace(/0+$/, '').length;
/** 0 到 limit 里，哪些数不是任何 n! 末尾零的个数。 */
function missedZeros(limit: number): number[] {
  const seen = new Set<number>();
  let factorial = 1n;
  for (let n = 1n; ; n++) {
    const zeros = trailingZeros(factorial.toString());
    if (zeros > limit) break;
    seen.add(zeros);
    factorial *= n;
  }
  return Array.from({ length: limit + 1 }, (_, k) => k).filter((k) => !seen.has(k));
}
/** 把 8125! 真的乘出来，核 8120! 到 8125! 末尾零的个数。 */
function checkBigFactorials(): void {
  let factorial = 1n;
  for (let n = 1; n <= 8125; n++) {
    factorial *= BigInt(n);
    if (n >= 8119) {
      const expected = n === 8119 ? 2025 : n === 8125 ? 2030 : 2026;
      check(trailingZeros(factorial.toString()) === expected, `p3：${n}! 末尾的零`);
    }
  }
}

/** p4：只留 1 号开着，逐个柜子推出该叫谁。 */
function callList(size: number): number[] {
  const open = new Array<boolean>(size + 1).fill(false);
  const called: number[] = [];
  for (let k = 1; k <= size; k++) {
    if (open[k] === (k === 1)) continue; // 这一柜已经对了，叫 k 号就会拨错，以后的人也拨不到它
    called.push(k);
    for (let j = k; j <= size; j += k) open[j] = !open[j];
  }
  check(open.every((o, k) => o === (k === 1)), 'p4：柜门不对');
  return called;
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const valuation = (n: number, p: number): number => (n % p ? 0 : 1 + valuation(n / p, p));
const primesOf = (n: number): number[] => divisors(n).filter(isPrime);
const tau = (n: number): number => divisors(n).length;
const sigma = (n: number): number => sum(divisors(n));
const phi = (n: number): number => Array.from({ length: n }, (_, i) => i + 1).filter((k) => gcd(k, n) === 1).length;
const mu = (n: number): number => {
  const ps = primesOf(n);
  return ps.some((p) => n % (p * p) === 0) ? 0 : (-1) ** ps.length;
};
const mangoldt = (n: number): number => {
  const ps = primesOf(n);
  return ps.length === 1 ? Math.log(ps[0] as number) : 0;
};
type Arithmetic = (n: number) => number;
const convolve =
  (f: Arithmetic, g: Arithmetic): Arithmetic =>
  (n) =>
    sum(divisors(n).map((d) => f(d) * g(n / d)));
const legendre = (n: number, p: number): number => (n < p ? 0 : Math.floor(n / p) + legendre(Math.floor(n / p), p));
const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

function checkLesson(): void {
  const one: Arithmetic = () => 1;
  const id: Arithmetic = (n) => n;
  for (let n = 1; n <= 300; n++) {
    check(convolve(mu, one)(n) === (n === 1 ? 1 : 0), '莫比乌斯函数对因数求和');
    check(sum(divisors(n).map(phi)) === n && convolve(mu, id)(n) === phi(n), '欧拉函数的两条式子');
    check(near(sum(divisors(n).map(mangoldt)), Math.log(n)), '冯·曼戈尔特函数对因数求和');
    check(near(-sum(divisors(n).map((d) => mu(d) * Math.log(d))), mangoldt(n)), '冯·曼戈尔特函数的第二条式子');
    check(convolve(mu, sigma)(n) === n, '由因数之和退回 n');
    for (const p of [2, 3, 5, 7]) {
      let v = 0;
      for (let k = 1; k <= n; k++) v += valuation(k, p);
      check(v === legendre(n, p), '勒让德公式');
    }
  }
  for (let m = 1; m <= 40; m++)
    for (let n = 1; n <= 40; n++)
      if (gcd(m, n) === 1) for (const f of [tau, sigma, mu, phi]) check(f(m * n) === f(m) * f(n), '积性');
  check(legendre(100, 2) === 97 && 25 + 6 + 1 === 32 && Math.floor(97 / 2) === 48, '100! 里的 2 和 4');
  check(convolve(convolve(one, one), one)(12) === 18, '方糖有 18 种');
  const even = Array.from({ length: 5000 }, (_, i) => 2 * i + 2);
  check(even.filter((n) => sigma(n) === 2 * n).join() === '6,28,496,8128', '一万以内的偶完全数');
  // 例 1：塔比的规则
  for (const [n, a, b] of [
    [2, 220, 284],
    [4, 17296, 18416],
    [7, 9363584, 9437056],
  ] as const) {
    const p = 3 * 2 ** (n - 1) - 1;
    const q = 3 * 2 ** n - 1;
    const r = 9 * 2 ** (2 * n - 1) - 1;
    check([p, q, r].every(isPrime) && 2 ** n * p * q === a && 2 ** n * r === b, '塔比的规则');
    check(sigma(a) === a + b && sigma(b) === a + b, '亲和数');
  }
  check(9 * 2 ** 5 - 1 === 287 && !isPrime(287), '例 1：n = 3');
  const small = Array.from({ length: 2500 }, (_, i) => i + 2).filter((n) => {
    const m = sigma(n) - n;
    return m > n && sigma(m) - m === n;
  });
  check(small.join() === '220,1184' && sigma(1184) - 1184 === 1210, '例 1：第二小的一对');
  // 例 2：4 个字母、长 6 的词逐个转，数转得出六个不同词的；三个字母的密码本真造出一本 20 个词的
  let free = 0;
  for (let w = 0; w < 4 ** 6; w++) {
    const s = w.toString(4).padStart(6, '0');
    if (new Set([0, 1, 2, 3, 4, 5].map((j) => s.slice(j) + s.slice(0, j))).size === 6) free++;
  }
  check(free === 4020 && free / 6 === 670, '例 2：六个字母');
  const book = new Set<string>();
  for (let b = 0; b < 4; b++) for (let a = 0; a < b; a++) for (let c = 0; c <= b; c++) book.add(`${a}${b}${c}`);
  check(book.size === 20, '例 2：密码本有 20 个词');
  for (const u of book)
    for (const v of book) check(!book.has((u + v).slice(1, 4)) && !book.has((u + v).slice(2, 5)), '例 2：错开读得出词');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

/** n + n 在 p 进制里一次也不进位。 */
const noCarry = (n: number, p: number): boolean => {
  for (let m = n; m; m = Math.floor(m / p)) if (2 * (m % p) >= p) return false;
  return true;
};
/** a + b 在 p 进制里进几次位。 */
const carries = (a: number, b: number, p: number): number => {
  let [x, y, carry, count] = [a, b, 0, 0];
  while (x || y || carry) {
    carry = (x % p) + (y % p) + carry >= p ? 1 : 0;
    count += carry;
    [x, y] = [Math.floor(x / p), Math.floor(y / p)];
  }
  return count;
};

function checkOtherNumbers(): void {
  check(aliquotCycle(14316, sigmaByFactors).length === 29, 'p1：14316 那一圈有 28 步');
  check(sigma(5040) === 19344 && tau(5040) === 60 && 11 * 458 === 5038, 'p2');
  check([3, 4, 5, 6, 7, 8, 9, 10, 12].every((k) => 5038 % k !== 0), 'p2：5038 除不尽的');
  checkBigFactorials();
  check(missedZeros(100).length === 19, 'p3：0 到 100 里跳过 19 个');
  check([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].every((k) => 5040 % k === 0) && 5040 % 11 !== 0, 'p2：1 到 12');
  // p5
  for (const p of [2, 3, 5, 7])
    for (let a = 1; a <= 80; a++)
      for (let b = 1; b <= 80; b++)
        check(legendre(a + b, p) - legendre(a, p) - legendre(b, p) === carries(a, b, p), 'p5：库默尔');
  const good: number[] = [];
  for (let n = 1; n <= 59548377; n++) if (n % 3 !== 2 && [3, 5, 7].every((p) => noCarry(n, p))) good.push(n);
  check(good.join() === '1,10,756,757,3160,3186,3187,3250,7560,7561,7651,20007,59548377', 'p5：合格的数');
  check([3, 5, 7].map((p) => (756).toString(p)).join() === '1001000,11011,2130', 'p5：756');
  check((758).toString(3) === '1001002', 'p5：758');
  const c = (p: number): number => Math.log((p + 1) / 2) / Math.log(p);
  const exponent = c(3) + c(5) + c(7) - 2;
  check(exponent.toFixed(3) === '0.026' && (exponent + c(11) - 1).toFixed(2) === '-0.23', 'p5：指数');
  // p6
  const cubeSum = (p: number): bigint => BigInt(1 + p) * BigInt(1 + p * p);
  const product = [2, 3, 5, 13, 41, 47].map(cubeSum).reduce((a, b) => a * b, 1n);
  check(product === 1292054400n ** 2n, 'p6：751530');
  for (let p = 2; p < 20000; p++)
    if (isPrime(p)) {
      const root = BigInt(Math.round(Math.sqrt(Number(cubeSum(p)))));
      check((root * root === cubeSum(p)) === (p === 7), 'p6：底数是素数的只有 7');
    }
  const cubeIsGood = (n: number): boolean => {
    let s = 1n;
    for (const [p, a] of factorize(n)) {
      let share = 1n;
      for (let i = 0; i < 3 * a; i++) share = share * BigInt(p) + 1n;
      s *= share;
    }
    let r = BigInt(Math.floor(Math.sqrt(Number(s))));
    while (r * r > s) r--;
    while ((r + 1n) * (r + 1n) <= s) r++;
    return r * r === s;
  };
  check([7, 751530, 4730879, 5260710, 7 * 4730879, 37200735, 7 * 37200735].every(cubeIsGood), 'p6：合格的底数');
  check(17 * 31 * 47 * 191 === 4730879 && !cubeIsGood(751530 * 4730879), 'p6：751530 和 4730879 不能相乘');
  const sixth = [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + 47 ** i, 0);
  check(sixth === 11013546097 && 104945 ** 2 < sixth && sixth < 104946 ** 2, 'p6：47 的六次方那一份');
  const lastDigits = [0, 1, 2, 3, 4, 5, 6].map((i) => 47 ** i % 10);
  check(lastDigits.join() === '1,7,9,3,1,7,9' && sum(lastDigits) === 37 && sixth % 10 === 7, 'p6：七项的末位');
  const squareEnds = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => (x * x) % 10));
  check([...squareEnds].sort().join() === '0,1,4,5,6,9', 'p6：平方数的末位');
  // p7
  const d = 9 * 49 * 121 * 169 * 22021;
  check(d === 198585576189 && 13 * 57 * 133 * 183 * 22022 === 2 * d && 19 * 19 * 61 === 22021, 'p7');
  check(sigma(22021) === 23622, 'p7：22021 那一份');
  // p8
  check(1806 ** 2 === 3261636 && 13 * 139 === 1807, 'p8');
  const reach = [1, 3, 7, 21, 43, 129, 301, 903].map((k) => 2 * k + 1).filter(isPrime);
  check(reach.join() === '3,7,43', 'p8：含 2 的八种搭配');
}

export const verification: Verification = {
  lesson: 'math.number-theory.arithmetic-functions',
  notes: {
    p1: '试除求真因数之和，一直换到 12496 重新出现；另用分解的公式重走。',
    p2: '两个户数逐个试除数因数；另由次数算。',
    p3: '从 8120! 的 2026 个零起逐个乘，数新添的 5；另用大整数把 8125! 乘出来，数末尾的零。',
    p4: '从小到大逐柜推出该不该叫，再真拨一遍。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'number', value: returnTime(12496) },
      p2: { type: 'tuple', value: [countDivisors(5040 - 2), countDivisors(5040 * 11)] },
      p3: { type: 'tuple', value: firstWithZeros(8120, 2026, 2027) },
      p4: { type: 'number', value: callList(100).length },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
