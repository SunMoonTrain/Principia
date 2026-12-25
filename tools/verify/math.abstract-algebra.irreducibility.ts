// 独立验算 math.abstract-algebra.irreducibility 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.irreducibility.ts
//
// p1 各位数字当系数，三次多项式在 Q 上可约恰好等于有有理根：分子、分母都逐个试到 60；
//    另一种算法把它乘成整系数的 (ax + b)(cx² + dx + e)，在根的界里直接找。
// p2 右边取 1 到 100，逐个试分母到 200 的分数；另由「代整数进去，值落在 1 到 100」数一遍。
// p3 x^4 + c 在 Z[x] 里拆成首一的一次乘三次、二次乘二次，系数逐个找，从 5 往上数出前两个 c；
//    另和「c = 4k^4」比到 2000。
// p4 用多项式长除法由 x^n − 1 逐个除出 Φ_n，n 到 105；另把 (1 − x^n) 的乘积展开成幂级数截到 x^7。
//
// 另外核讲解、图、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。
// 系数从低次到高次存成数组，都是安全整数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const mod = (a: number, n: number): number => ((a % n) + n) % n;

type Poly = number[];

const trim = (f: Poly): Poly => {
  const g = f.slice();
  while (g.length > 0 && g[g.length - 1] === 0) g.pop();
  return g;
};
const mul = (f: Poly, g: Poly): Poly => {
  const h = new Array<number>(Math.max(0, f.length + g.length - 1)).fill(0);
  f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = (h[i + j] as number) + a * b)));
  return h;
};
const evaluate = (f: Poly, x: number): number => f.reduceRight((s, a) => s * x + a, 0);
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** f(r/s)·s^deg，用整数算。 */
const scaledValue = (f: Poly, r: number, s: number): number =>
  f.reduce((sum, a, i) => sum + a * r ** i * s ** (f.length - 1 - i), 0);

const digitsPoly = (n: number): Poly => trim(String(n).split('').reverse().map(Number));

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

function hasRationalRoot(f: Poly, top = 60): boolean {
  for (let s = 1; s <= top; s++)
    for (let r = -top; r <= top; r++) if (gcd(r, s) === 1 && scaledValue(f, r, s) === 0) return true;
  return false;
}
/** 三次式写成整系数 (ax + b)(cx² + dx + e)，a > 0。系数界取 40，远大于这里需要的。 */
function splitsCubic(f: Poly, bound = 40): boolean {
  const [f0, f1, f2, f3] = f as [number, number, number, number];
  for (let a = 1; a <= bound; a++) {
    if (f3 % a !== 0) continue;
    const c = f3 / a;
    for (let b = -bound; b <= bound; b++) {
      // d、e 由高次系数定出
      const d = (f2 - b * c) / a;
      const e = (f1 - b * d) / a;
      if (Number.isInteger(d) && Number.isInteger(e) && b * e === f0) return true;
    }
  }
  return false;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** 首一整系数四次式在 Z[x] 里拆得开吗。 */
function splitsQuartic(f: Poly): boolean {
  const [f0, f1, f2, f3] = f as [number, number, number, number, number];
  if (f0 === 0) return true;
  const divisors: number[] = [];
  for (let d = 1; d <= Math.abs(f0); d++) if (f0 % d === 0) divisors.push(d, -d);
  if (divisors.some((d) => evaluate(f, d) === 0)) return true;
  // (x² + ax + b)(x² + a'x + b')；a 的界：根的绝对值不超过 1 + 最大系数
  const size = 2 * (1 + Math.max(...f.map(Math.abs)));
  const bound = Math.min(size, 400);
  for (const b of divisors) {
    const b2 = f0 / b;
    for (let a = -bound; a <= bound; a++) {
      const a2 = f3 - a;
      if (b + b2 + a * a2 === f2 && a * b2 + a2 * b === f1) return true;
    }
  }
  return false;
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** 首一的 g 除 f，要求除尽。 */
function divideExact(f: Poly, g: Poly): Poly {
  const r = f.slice();
  const q = new Array<number>(f.length - g.length + 1).fill(0);
  for (let k = q.length - 1; k >= 0; k--) {
    const c = r[k + g.length - 1] as number;
    q[k] = c;
    g.forEach((b, j) => (r[k + j] = (r[k + j] as number) - c * b));
  }
  check(r.every((a) => a === 0), '除不尽');
  return q;
}
const phi: Poly[] = [];
function cyclotomic(n: number): Poly {
  const known = phi[n];
  if (known) return known;
  let f: Poly = [-1, ...new Array<number>(n - 1).fill(0), 1];
  for (let d = 1; d < n; d++) if (n % d === 0) f = divideExact(f, cyclotomic(d));
  phi[n] = f;
  return f;
}

// ---------------------------------------------------------------------------
// 讲解、图、例题
// ---------------------------------------------------------------------------

const same = (f: Poly, g: Poly): boolean => trim(f).join() === trim(g).join();
const add = (f: Poly, g: Poly, c = 1): Poly =>
  trim(Array.from({ length: Math.max(f.length, g.length) }, (_, i) => (f[i] ?? 0) + c * (g[i] ?? 0)));
const reduce = (f: Poly, p: number): Poly => trim(f.map((a) => mod(a, p)));

/** 模 p 的带余除法。 */
function divideMod(f: Poly, g: Poly, p: number): [Poly, Poly] {
  const r = reduce(f, p);
  const lead = g[g.length - 1] as number;
  let inverse = 1;
  while (mod(inverse * lead, p) !== 1) inverse++;
  const q: Poly = [];
  for (let k = r.length - g.length; k >= 0; k--) {
    const c = mod((r[k + g.length - 1] as number) * inverse, p);
    q[k] = c;
    g.forEach((b, j) => (r[k + j] = mod((r[k + j] as number) - c * b, p)));
  }
  return [trim(q), trim(r)];
}
/** 模 p 拆到底，各因式的次数从小到大连着写。逐个试首一的除式。 */
function shape(f: Poly, p: number): string {
  let rest = reduce(f, p);
  const degrees: number[] = [];
  for (let d = 1; rest.length - 1 >= 2 * d; d++) {
    for (let n = 0; n < p ** d; n++) {
      const g = [...Array.from({ length: d }, (_, i) => Math.floor(n / p ** i) % p), 1];
      while (rest.length >= g.length) {
        const [q, r] = divideMod(rest, g, p);
        if (r.length > 0) break;
        rest = q;
        degrees.push(d);
      }
    }
  }
  if (rest.length > 1) degrees.push(rest.length - 1);
  return degrees.sort((a, b) => a - b).join('');
}
const primesTo = (n: number): number[] =>
  Array.from({ length: n + 1 }, (_, k) => k).filter((k) => k > 1 && !Array.from({ length: k }, (_, d) => d).some((d) => d > 1 && k % d === 0));

function checkLesson(): void {
  const x41: Poly = [1, 0, 0, 0, 1];
  // 开头三行
  check(same(reduce(mul([2, 1, 1], [2, 2, 1]), 3), x41), '开头：模 3');
  check(same(reduce(mul([2, 0, 1], [3, 0, 1]), 5), x41), '开头：模 5');
  check(same(reduce(mul([1, 3, 1], [1, 4, 1]), 7), x41), '开头：模 7');
  // 图
  const table: [Poly, string][] = [
    [x41, '1111 22 22 22 22 22'],
    [[1, 1, 0, 0, 1], '4 13 13 4 13 4'],
    [[1, -3, -7, 0, 1], '13 22 13 13 22 13'],
  ];
  for (const [f, want] of table) check([2, 3, 5, 7, 11, 13].map((p) => shape(f, p)).join(' ') === want, `图：${f.join()}`);
  // 第一行、第三行再添多少列也没有整条，查到 100
  for (const p of primesTo(100)) for (const f of [x41, [1, -3, -7, 0, 1]]) check(shape(f, p) !== '4', `图：模 ${p} 出现整条`);
  // 讲解里的式子
  check(same(mul([-2, 3], [1, 2]), [-2, -1, 6]), '6x² − x − 2');
  check(same(reduce(mul([1, 1, 1], [1, 1, 1]), 2), [1, 0, 1, 0, 1]), '(x² + x + 1)² 模 2');
  check(same(mul([1, 0, 1], [4, 1, -2]), [4, 1, 2, 1, -2]), '逆元：先乘开');
  // −2α⁴ + α³ + 2α² + α + 4，用 α³ = α + 1、α⁴ = α² + α 化简
  check(same(add(add([4, 1, 2], [1, 1]), [0, 1, 1], -2), [5]), '逆元：化简');
  // 例 1：平方以后约去 x，换元，除法
  const left = mul([100, -10, 1], [100, -10, 1]);
  check(same(add(left, [10000, 0, 100], -1), [0, -2000, 200, -20, 1]), '例 1（1）');
  check(same(add(mul([-1, 1], [1, -1, 1]), [-1]), [-2, 2, -2, 1]), '例 1（3）');
  let lo = 1;
  let hi = 2;
  for (let k = 0; k < 80; k++) {
    const m = (lo + hi) / 2;
    if (evaluate([-2, 2, -2, 1], m) < 0) lo = m;
    else hi = m;
  }
  check(Math.abs(lo - 1.5437) < 5e-5 && Math.abs(1 / (lo * lo - lo + 1) - (lo - 1)) < 1e-12, '例 1：β');
  // 例 2
  const quintic: Poly = [-1, -1, 0, 0, 0, 1];
  check(same(reduce(mul([1, 1, 1], [1, 0, 1, 1]), 2), reduce(quintic, 2)) && shape(quintic, 2) === '23', '例 2：模 2');
  check(shape(quintic, 3) === '5', '例 2：模 3');
  for (const [g, r] of [[[1, 0, 1], [2]], [[2, 1, 1], [2, 1]], [[2, 2, 1], [2, 1]]] as [Poly, Poly][])
    check(same(divideMod(quintic, g, 3)[1], r), `例 2：余式 ${g.join()}`);
  check(same(reduce(mul([1, 1], [1, 0, 1, 1]), 2), reduce([1, -3, -7, 0, 1], 2)), '例 2（3）：模 2');
  check(same(reduce(mul([1, 0, 1], [1, 0, 1]), 3), reduce([1, -3, -7, 0, 1], 3)), '例 2（3）：模 3');
  check(!splitsQuartic([1, -3, -7, 0, 1]) && !splitsQuartic(x41), '例 2（3）：直接在整数里找');
}

// ---------------------------------------------------------------------------
// 各题解答、难题、思考题
// ---------------------------------------------------------------------------

const isSquare = (n: number): boolean => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;

function checkOtherNumbers(): void {
  // p2：六十进制的位数。整数 n = floor(x·60^8)，用大整数二分
  const S = 60n ** 8n;
  let lo = S;
  let hi = 2n * S;
  while (hi - lo > 1n) {
    const m = (lo + hi) / 2n;
    if (m * m * m + 2n * m * m * S + 10n * m * S * S <= 20n * S * S * S) lo = m;
    else hi = m;
  }
  const digits: number[] = [];
  for (let k = 0, n = lo; k <= 8; k++, n = (n % S) * 60n) digits.push(Number(n / S));
  check(digits.slice(0, 8).join() === '1,22,7,42,33,4,38,30', 'p2：六十进制');
  // p5：Z_p 上总可约；整数里判据和直接找因子一致
  for (const p of primesTo(13)) for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) check(shape([b * b, 0, a, 0, 1], p) !== '4', 'p5（2）');
  for (let a = -12; a <= 12; a++)
    for (let b = 0; b <= 12; b++)
      check(splitsQuartic([b * b, 0, a, 0, 1]) === [2 * b - a, -2 * b - a, a * a - 4 * b * b].some(isSquare), `p5（1）：${a}, ${b}`);
  check(!splitsQuartic([4, 0, 1, 0, 1]), 'p5（3）');
  // p6：三位到五位的素数，多项式没有有理根；四位以内就是不可约
  for (let n = 101; n < 100000; n += 2) {
    if (n % 3 === 0 || n % 5 === 0 || n % 7 === 0) continue;
    let prime = true;
    for (let d = 11; d * d <= n; d += 2) if (n % d === 0) prime = false;
    if (prime) check(!hasRationalRoot(digitsPoly(n), 9), `p6：${n}`);
  }
  // p7
  const F: Poly = [1, 0, -4, 1];
  check(same(add([0, 0, 1], F, 2), mul([1, 2], [2, -4, 1])), 'p7（1）');
  const cube = mul(mul([-1, 1], [-1, 1]), [-1, 1]);
  check(same(add(cube, [1, -1, 2], 2), [1, 1, 1, 1]) && evaluate([1, -1, 2], 1) === 2, 'p7（3）');
  check(same(mul([1, 1], [1, 0, 1]), [1, 1, 1, 1]), 'p7（3）：分解');
  for (const p of primesTo(50)) for (let a = 0; a < p; a++) check(!(mod(3 * a, p) === 0 && mod(3 * a * a + 1, p) === 0), 'p7（4）');
  // p8
  const f: Poly = [1, 0, 0, 0, 1, 1];
  check([0, 1, -1].map((m) => evaluate(f, m)).join() === '1,3,1', 'p8（2）：值');
  const candidates: string[] = [];
  for (const g1 of [1, -1, 3, -3])
    for (const g2 of [1, -1]) {
      const g = trim([1, (g1 - g2) / 2, (g1 + g2) / 2 - 1]);
      if (g.length > 1 && Math.abs(g[g.length - 1] as number) === 1) candidates.push(g.join());
    }
  check(candidates.sort().join(' ') === ['1,1,-1', '1,-1,-1', '1,1,1'].sort().join(' '), 'p8（2）：三个候选');
  check(same(mul([1, 1, 1], [1, -1, 0, 1]), f), 'p8（2）：分解');
  check(same(add(f, mul([-1, -1, 1], [5, 3, 2, 1]), -1), [6, 8]), 'p8（2）：余式 8x + 6');
  check(same(add(f, mul([-1, 1, 1], [-1, 1, 0, 1]), -1), [0, 2]), 'p8（2）：余式 2x');
  for (let m = -200; m <= 200; m++) check((m * m + m + 2) % 2 === 0, 'p8（4）');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.irreducibility',
  notes: {
    p1: '分数根试到分子、分母 60，另直接找整系数的一次乘二次，两种算法一致',
    p2: '分母试到 200 没有不是整数的根；代整数进去再数一遍，个数一样',
    p3: 'c 从 5 起逐个找因式；到 2000 为止和 4k^4 一致',
    p4: '长除法逐个除出前 105 个；另用幂级数截到 x^7',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();

    const p1 = [1729, 2023, 1221, 2026, 2373].flatMap((n, k) => {
      const f = digitsPoly(n);
      check(f.length === 4 && evaluate(f, 10) === n, `p1：${n} 的多项式`);
      const split = hasRationalRoot(f);
      check(split === splitsCubic(f), `p1：${n} 两种算法不一致`);
      return split ? [] : [k + 1];
    });

    let equations = 0;
    for (let c = 1; c <= 100; c++) {
      let found = false;
      // 左边严格递增，x = 5 时已经超过 100
      for (let s = 1; s <= 200; s++) for (let r = 1; r <= 5 * s; r++) if (scaledValue([-c, 10, 2, 1], r, s) === 0) found = true;
      if (found) equations++;
    }
    const values = Array.from({ length: 201 }, (_, k) => evaluate([0, 10, 2, 1], k - 100)).filter((v) => v >= 1 && v <= 100);
    check(new Set(values).size === equations, 'p2：两种算法不一致');

    const bad: number[] = [];
    for (let c = 1; c <= 2000; c++) if (splitsQuartic([c, 0, 0, 0, 1])) bad.push(c);
    check(bad.join() === [1, 2, 3, 4].map((k) => 4 * k ** 4).join(), 'p3：和 4k^4 不一致');
    const next = bad.filter((c) => c > 4).slice(0, 2);

    for (let n = 1; n <= 104; n++) check(cyclotomic(n).every((a) => Math.abs(a) <= 1), `p4：前 104 个里 n = ${n}`);
    const p4 = cyclotomic(105)[7] as number;
    // Φ_105 = ∏ (1 − x^d)^{μ(105/d)}，只留到 x^7
    let series: Poly = [1, 0, 0, 0, 0, 0, 0, 0];
    const cut = (f: Poly): Poly => f.slice(0, 8);
    for (const d of [3, 5, 7, 105]) series = cut(mul(series, [1, ...new Array<number>(d - 1).fill(0), -1]));
    for (const d of [1, 15, 21, 35]) series = cut(mul(series, Array.from({ length: 8 }, (_, k) => (k % d === 0 ? 1 : 0))));
    check(series[7] === p4, 'p4：两种算法不一致');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: equations },
      p3: { type: 'tuple', value: next },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
