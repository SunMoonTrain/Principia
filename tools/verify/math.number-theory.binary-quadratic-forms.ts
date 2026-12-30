// 「二元二次型与类数」简单题、中等题的独立验算。
// 四道题不用化简、类数、互反律：最短的向量在网上逐点找，写不写得成逐个代进去试。
// 另外核讲解、例题（checkLesson）和第 4 到 8 题（checkHarderProblems）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** 有没有整数 x、y 使 x² + n y² = m。 */
function isSquarePlus(m: number, n: number): boolean {
  for (let y = 0; n * y * y <= m; y++) if (Number.isInteger(Math.sqrt(m - n * y * y))) return true;
  return false;
}

function p1(): Computed {
  const [u, v] = [[17, 23], [12, 17]] as const;
  const det = u[0] * v[1] - u[1] * v[0];
  // 平面上的整点逐个看：解出两个系数，都是整数才在网上
  const net: [number, number][] = [];
  for (let s = -40; s <= 40; s++)
    for (let t = -40; t <= 40; t++) {
      const [x, y] = [(s * v[1] - t * v[0]) / det, (u[0] * t - u[1] * s) / det];
      if ((s !== 0 || t !== 0) && Number.isInteger(x) && Number.isInteger(y)) net.push([s, t]);
    }
  const size = ([s, t]: [number, number]): number => s * s + t * t;
  net.sort((p, q) => size(p) - size(q));
  const first = net[0]!;
  const second = net.find((w) => first[0] * w[1] !== first[1] * w[0])!;
  check(size(second) < 40 * 40, 'p1：找的范围不够大');
  // 这两个短向量织得出原来的网：面积相同
  check(Math.abs(first[0] * second[1] - first[1] * second[0]) === Math.abs(det), 'p1：短的两个织不出同一张网');
  // 第二条在第一条的逆时针一侧时（公开的两条也是），型是 (10,2,17)，不是它的镜像
  const side = Math.sign(first[0] * second[1] - first[1] * second[0]);
  const middle = 2 * side * (first[0] * second[0] + first[1] * second[1]);
  check(det > 0 && [size(first), middle, size(second)].join() === '10,2,17', 'p1：简化型');
  // 暗号：网上的点逐个量到 (30,39) 的距离；再照短边取整，两种办法要一致，照公开的长边取整要错
  const gap = ([s, t]: [number, number]): number => (s - 30) ** 2 + (t - 39) ** 2;
  const near = [...net].sort((p, q) => gap(p) - gap(q));
  check(gap(near[0]!) === 2 && gap(near[1]!) > 2, 'p1：最近的点不唯一');
  const rounded = (g: readonly [number, number], h: readonly [number, number]): string => {
    const d = g[0] * h[1] - g[1] * h[0];
    const [i, j] = [Math.round((30 * h[1] - 39 * h[0]) / d), Math.round((g[0] * 39 - g[1] * 30) / d)];
    return [i * g[0] + j * h[0], i * g[1] + j * h[1]].join();
  };
  check(rounded(first, second) === near[0]!.join() && rounded(u, v) === '27,35', 'p1：取整');
  return { type: 'tuple', value: [size(first), size(second), ...near[0]!] };
}

function p2(): Computed {
  const written = (p: number): string => [1, 3, 2].map((n) => (isSquarePlus(p, n) ? '有' : '无')).join('');
  const primes = Array.from({ length: 1000 }, (_, n) => n).filter((n) => n > 3 && isPrime(n));
  check(new Set(primes.slice(0, 7).map(written)).size === 7 && primes[6] === 23, 'p2：前七个素数有重样');
  const eighth = primes.find((p) => written(p) === '有有有')!;
  // 另一种办法：除以 24 余 1 的第一个素数
  check(eighth === primes.find((p) => p % 24 === 1), 'p2：和余数的办法不一致');
  check(new Set(primes.map((p) => `${p % 24}${written(p)}`)).size === 8, 'p2：余数和情形不是一一对应');
  return { type: 'number', value: eighth };
}

function p3(): Computed {
  // 十万以内的素数逐个试写；同一个余数里既有写得成的、又有写不成的，这个 n 就不行
  const good = [17, 11, 20, 14, 37].map((n) => {
    const seen = new Map<number, boolean>();
    for (let p = 3; p < 100000; p += 2) {
      if (n % p === 0 || !isPrime(p)) continue;
      const can = isSquarePlus(p, n);
      if ((seen.get(p % (4 * n)) ?? can) !== can) return false;
      seen.set(p % (4 * n), can);
    }
    return true;
  });
  check(good.filter(Boolean).length === 1, 'p3：不是恰好一个');
  return { type: 'choice', value: [good.indexOf(true) + 1] };
}

function p4(): Computed {
  const A = 844427;
  const size = 4 * A - 1;
  for (let n = 0; n < 10; n++) check(isPrime(n * n + n + A), `p4：n=${n} 不是素数`);
  // 简化型里 a 最大取到多少，再看 b=2n+1 不超过它时 n 有几个
  let a = 1;
  while (3 * (a + 1) ** 2 <= size) a++;
  let k = 0;
  while (2 * k + 1 <= a) k++;
  let q = 2;
  while ((110 + A) % q !== 0) q++;
  return { type: 'tuple', value: [k, q] };
}

// ---------------------------------------------------------------------------
// 讲解、例题、难题、思考题里的数：不对时直接抛错
// ---------------------------------------------------------------------------

type Form = [number, number, number];

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** 判别式 D < 0 的全部简化型，不本原的也算：a、b 逐个试。 */
function reducedForms(D: number): Form[] {
  const found: Form[] = [];
  for (let a = 1; 3 * a * a <= -D; a++)
    for (let b = 1 - a; b <= a; b++) {
      const c = (b * b - D) / (4 * a);
      if (Number.isInteger(c) && (c > a || (c === a && b >= 0))) found.push([a, b, c]);
    }
  return found;
}

const classNumber = (D: number): number => reducedForms(D).filter(([a, b, c]) => gcd(gcd(a, b), c) === 1).length;

/** 值等于 m 的整数对有几个。范围由配方定：4am = (2ax+by)² + |D|y²。 */
function pairs([a, b, c]: Form, m: number): number {
  let count = 0;
  const size = 4 * a * c - b * b;
  const [mx, my] = [Math.ceil(Math.sqrt((4 * c * m) / size)), Math.ceil(Math.sqrt((4 * a * m) / size))];
  for (let x = -mx; x <= mx; x++) for (let y = -my; y <= my; y++) if (a * x * x + b * x * y + c * y * y === m) count++;
  return count;
}

const smallPrimes = Array.from({ length: 800 }, (_, n) => n).filter(isPrime);

function checkLesson(): void {
  // 化简：小系数的正定型一路错开、对调，最后都落在简化型表里
  for (let a = 1; a <= 12; a++)
    for (let c = 1; c <= 12; c++)
      for (let b = -14; b <= 14; b++) {
        const D = b * b - 4 * a * c;
        if (D >= 0) continue;
        let [p, q, r]: Form = [a, b, c];
        for (;;) {
          const k = Math.floor((p - q) / (2 * p));
          [p, q, r] = [p, q + 2 * p * k, p * k * k + q * k + r];
          if (p < r || (p === r && q >= 0)) break;
          [p, q, r] = [r, -q, p];
        }
        check(reducedForms(D).filter((f) => f.join() === [p, q, r].join()).length === 1, `化简：(${a},${b},${c})`);
      }
  check([-12, -20, -23, -27, -47, -163].map(classNumber).join() === '1,2,3,1,5,1', '讲解、例题里的类数不对');
  check(reducedForms(-12).length === 2 && reducedForms(-27).length === 2, '-12、-27 的简化型不对');
  // 3、5、7 没有判别式 -163 的型取得到
  check([3, 5, 7].every((p) => reducedForms(-163).every((f) => pairs(f, p) === 0)), '-163 取到了 3、5、7');
  // 四条规律，和 x²+5y²、2x²+2xy+3y²
  for (const p of smallPrimes) {
    check(pairs([1, 0, 1], p) > 0 === (p === 2 || p % 4 === 1), `x²+y²：${p}`);
    check(pairs([1, 0, 2], p) > 0 === (p === 2 || [1, 3].includes(p % 8)), `x²+2y²：${p}`);
    check(pairs([1, 0, 3], p) > 0 === (p === 3 || p % 3 === 1), `x²+3y²：${p}`);
    check(pairs([1, 1, 1], p) > 0 === (p === 3 || p % 3 === 1), `x²+xy+y²：${p}`);
    if (p === 2 || p === 5) continue;
    check(pairs([1, 0, 5], p) > 0 === [1, 9].includes(p % 20), `x²+5y²：${p}`);
    check(pairs([2, 2, 3], p) > 0 === [3, 7].includes(p % 20), `2x²+2xy+3y²：${p}`);
  }
  // 拉比诺维奇：两边一致；类数是 1 的恰好 13 个
  const good: number[] = [];
  for (let A = 2; A < 1000; A++) {
    let all = true;
    for (let n = 0; all && n <= A - 2; n++) all = isPrime(n * n + n + A);
    check(all === (reducedForms(1 - 4 * A).length === 1), `拉比诺维奇：A=${A}`);
    if (all) good.push(A);
  }
  check(good.join() === '2,3,5,11,17,41', '开头的六个 A 不对');
  const one = Array.from({ length: 5000 }, (_, i) => i + 3).filter((d) => [0, 3].includes(d % 4) && classNumber(-d) === 1);
  check(one.join() === '3,4,7,8,11,12,16,19,27,28,43,67,163', '类数是 1 的表不对');
  // 例 1：59 只由 (1,1,6) 取到，13 只由后两个取到
  check(reducedForms(-23).map((f) => pairs(f, 59) > 0).join() === 'true,false,false', '例 1：59');
  check(reducedForms(-23).map((f) => pairs(f, 13) > 0).join() === 'false,true,true', '例 1：13');
}

function checkHarderProblems(): void {
  check(844537 === 23 * 36719, 'p4：n=10 的分解不对');
  const lucky: number[] = [];
  for (let A = 43; A <= 3e6; A += 2) {
    let n = 0;
    while (n < 10 && isPrime(n * n + n + A)) n++;
    if (n === 10) lucky.push(A);
  }
  check(lucky.join() === '844427', 'p4：连着十个素数的 A 不对');
  check(!isSquarePlus(89, 11) && 89 % 44 === 1, 'p3：89');
  check(11 % 5 === 41 % 5 && isSquarePlus(41, 5) && !isSquarePlus(11, 5), 'p3：题干的 11 和 41');
  // p5：k 个除以 20 余 3、7 的素数相乘
  const odd = smallPrimes.filter((p) => p < 110 && [3, 7].includes(p % 20));
  for (const p of odd)
    for (const q of odd) {
      check(isSquarePlus(p * q, 5), `p5：${p}×${q}`);
      for (const r of odd) check(!isSquarePlus(p * q * r, 5), `p5：${p}×${q}×${r}`);
    }
  check(!isSquarePlus(221, 5), 'p5：221');
  // p6：2n²+A 在 n 从 0 到 A-1 全是素数，恰好是简化型只有两个的时候
  const fine: number[] = [];
  for (let A = 3; A < 3000; A += 2) {
    if (!isPrime(A)) continue;
    let all = true;
    for (let n = 0; all && n < A; n++) all = isPrime(2 * n * n + A);
    check(all === (reducedForms(-8 * A).length === 2), `p6：A=${A}`);
    if (all) fine.push(A);
  }
  check(fine.join() === '3,5,11,29', 'p6：行的 A 不对');
  const has = (D: number, f: Form): boolean => reducedForms(D).some((g) => g.join() === f.join());
  check(has(-56, [3, -2, 5]) && has(-104, [3, -2, 9]) && has(-104, [5, 4, 6]), 'p6：7、13 多出来的型');
  check(smallPrimes.filter((p) => p > 2 && p < 41 && reducedForms(-232).some((f) => pairs(f, p) > 0)).join() === '29,31,37', 'p6：（1）');
  // p7：写法只有一种，要除 590 个素数，余数筛完剩 10 个
  const N = 18518809;
  const ys = Array.from({ length: Math.floor(Math.sqrt(N / 1848)) + 1 }, (_, y) => y);
  check(ys.length === 101 && ys.filter((y) => Number.isInteger(Math.sqrt(N - 1848 * y * y))).join() === '100', 'p7：写法');
  check(isPrime(N) && Array.from({ length: 4304 }, (_, n) => n).filter(isPrime).length === 590, 'p7：590');
  const survives = (y: number): boolean =>
    [5, 9, 13, 16, 17, 19].every((m) => Array.from({ length: m }, (_, x) => (x * x) % m).includes((N - 1848 * y * y) % m));
  check(ys.filter(survives).join() === '5,9,26,39,46,56,69,84,86,100', 'p7：余数筛');
  // p8：表里三行，和 2Σχ(d)
  const chi = (d: number): number => {
    let value = 1;
    for (let q = 2, n = d; n > 1; q++)
      for (; n % q === 0; n /= q)
        value *= q === 23 ? 0 : q === 2 || Array.from({ length: q }, (_, x) => x).some((x) => x > 0 && (x * x + 23) % q === 0) ? 1 : -1;
    return value;
  };
  for (let m = 1; m <= 60; m++) {
    let sum = 0;
    for (let d = 1; d <= m; d++) if (m % d === 0) sum += chi(d);
    check(reducedForms(-23).reduce((s, f) => s + pairs(f, m), 0) === 2 * sum, `p8：m=${m}`);
  }
  check([1, 2, 6].map((m) => reducedForms(-23).map((f) => pairs(f, m)).join('')).join() === '200,022,422', 'p8：表');
}

export const verification: Verification = {
  lesson: 'math.number-theory.binary-quadratic-forms',
  notes: {
    p1: '平面上的整点逐个解系数，留下网上的点，照长度排，直接挑出最短的和不平行的里最短的。原来的点逐个量距离，再照短边取整对一遍。',
    p2: '1000 以内的素数逐个试三种写法，再和除以 24 余 1 的第一个素数对。',
    p3: '十万以内的素数逐个试写不写得成，看同一个余数里有没有两种结果。',
    p4: '照定义逐个加大 a，看 3a² 不超过 4A-1 最大到几，再数不超过它的正奇数。最小素因数从 2 起逐个除。',
  },
  compute() {
    checkLesson();
    checkHarderProblems();
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
