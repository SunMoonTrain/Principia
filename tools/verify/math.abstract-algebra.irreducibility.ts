// 独立验算 math.abstract-algebra.irreducibility 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.irreducibility.ts
//
// p1 各位数字当系数，三次多项式在 Q 上可约恰好等于有有理根：分子、分母都逐个试到 60；
//    另一种算法把它乘成整系数的 (ax + b)(cx² + dx + e)，在根的界里直接找。
// p2 五种形状各取一批有理数当样本。第一种算法写出每个数满足的低次方程：有 1 次、2 次的就排除得掉；
//    立方根的三次方程只要有一个不可约，就排除不掉。第二种算法在系数不超过 6 的整系数三次式里逐个代数值，
//    看有没有不可约的以它为根。
// p3 x^4 + c 在 Z[x] 里拆成首一的一次乘三次、二次乘二次，系数逐个找，从 5 往上数出前两个 c；
//    另和「c = 4k^4」比到 2000。
// p4 用多项式长除法由 x^n − 1 逐个除出 Φ_n，n 到 105，从低次往上找头一个绝对值大于 1 的系数；
//    另把 (1 − x^n) 的乘积展开成幂级数截到 x^14，再找一遍。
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
// p2
// ---------------------------------------------------------------------------

type Shape = { value: (r: number, s: number) => number; equation: (r: number, s: number) => Poly };
/** 选项的次序：立方根、有理数加立方根、平方根、有理数加平方根、有理数。r、s 在样本里取整数。 */
const shapes: Shape[] = [
  { value: (r) => Math.cbrt(r), equation: (r) => [-r, 0, 0, 1] },
  { value: (r, s) => r + Math.cbrt(s), equation: (r, s) => [-(r ** 3) - s, 3 * r * r, -3 * r, 1] },
  { value: (r) => Math.sqrt(r), equation: (r) => [-r, 0, 1] },
  { value: (r, s) => r + Math.sqrt(s), equation: (r, s) => [r * r - s, -2 * r, 1] },
  { value: (r) => r, equation: (r) => [-r, 1] },
];
const samples: [number, number][] = [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((s): [number, number] => [r, s]));

/** 形状里有没有一个数，是某个不可约三次式的根：看它自己的方程。 */
function escapesByEquation(shape: Shape): boolean {
  return samples.some(([r, s]) => {
    const f = shape.equation(r, s);
    check(Math.abs(evaluate(f, shape.value(r, s))) < 1e-9, 'p2：方程写错了');
    return f.length === 4 && !hasRationalRoot(f);
  });
}
/** 同一件事，在系数的绝对值不超过 6 的整系数三次式里直接找。 */
function escapesBySearch(shape: Shape): boolean {
  return samples.some(([r, s]) => {
    const x = shape.value(r, s);
    for (let a = 1; a <= 6; a++)
      for (let b = -6; b <= 6; b++)
        for (let c = -6; c <= 6; c++) {
          const d = -Math.round(((a * x + b) * x + c) * x);
          const f: Poly = [d, c, b, a];
          if (Math.abs(evaluate(f, x)) < 1e-9 && !hasRationalRoot(f, 60)) return true;
        }
    return false;
  });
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
  // 两个分数系数的一次式：(10x/3 − 5/2)(12x/5 + 18/5)，两边乘 30 再比
  check(same(mul([-15, 20], [18, 12]), mul([30], [-9, 6, 8])), '本原多项式：积');
  check(same(mul([5], [-3, 4]), [-15, 20]) && same(mul([6], [3, 2]), [18, 12]), '本原多项式：提常数');
  check(same(mul(mul(mul([1, 1], [1, 1]), [1, 1]), [1, 1]).map((a, i) => (i === 0 ? a + 1 : a)), [2, 4, 6, 4, 1]), 'x 换成 x + 1');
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
  // p2：右边换成 1 到 100，有有理解的
  const cubic = (c: number): Poly => [-c, 10, 2, 1];
  check(!hasRationalRoot(cubic(20)) && !splitsCubic(cubic(20)), 'p2：原方程的三次式不可约');
  const solvable: number[] = [];
  for (let c = 1; c <= 100; c++) {
    // 左边严格递增，x = 5 时已经超过 100
    let found = false;
    for (let s = 1; s <= 200; s++) for (let r = 1; r <= 5 * s; r++) if (scaledValue(cubic(c), r, s) === 0) found = true;
    if (found) solvable.push(c);
  }
  check(solvable.join() === '13,36,75', 'p2：有有理解的右边');
  // p1：三位合数里多项式不可约的
  let composites = 0;
  let whole = 0;
  for (let n = 100; n < 1000; n++) {
    if (Array.from({ length: 30 }, (_, d) => d + 2).every((d) => n % d !== 0)) continue;
    composites++;
    if (!hasRationalRoot(digitsPoly(n), 9)) whole++;
  }
  check(composites === 757 && whole === 610, `p1：${whole} / ${composites}`);
  // p5（1）：三种写法各用得上哪几种
  const squares = (p: number): Set<number> => new Set(Array.from({ length: p }, (_, t) => (t * t) % p));
  const usable = (p: number): string => [2, -2, -1].filter((c) => squares(p).has(mod(c, p))).join();
  check([3, 5, 7, 11, 13, 17].map(usable).join(' ') === '-2 -1 2 -2 -1 2,-2,-1', 'p5（1）');
  // p5（2）（3）：x⁴ + 2ax² + b² 在 Z_p 上总可约，三个数里总有平方数；整数里判据和直接找因子一致
  const three = (a: number, b: number): number[] => [2 * (b - a), -2 * (a + b), a * a - b * b];
  for (const p of primesTo(31)) if (p > 2) for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) check(three(a, b).some((c) => squares(p).has(mod(c, p))), `p5：模 ${p}`);
  for (const p of primesTo(13)) for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) check(shape([b * b, 0, 2 * a, 0, 1], p) !== '4', 'p5：模 p 出现整条');
  for (let a = -30; a <= 30; a++)
    for (let b = -15; b <= 15; b++)
      if (b !== 0) check(splitsQuartic([b * b, 0, 2 * a, 0, 1]) === three(a, b).some(isSquare), `p5（3）：${a}, ${b}`);
  check(three(-5, 1).join() === '12,8,24' && !splitsQuartic([1, 0, -10, 0, 1]), 'p5（4）');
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
  const at = [-2, -1, 0, 1, 2];
  check(at.map((m) => evaluate(f, m)).join() === '-15,1,1,3,49', 'p8（1）：f 的值');
  check(at.map((m) => evaluate([1, 1, 1], m)).join() === '3,1,1,3,7', 'p8（1）：g 的值');
  check(at.map((m) => evaluate([1, -1, 0, 1], m)).join() === '-5,1,1,1,7', 'p8（1）：h 的值');
  check(same(mul([1, 1, 1], [1, -1, 0, 1]), f), 'p8（1）：分解');
  // 首一的五次式由五个值定下：两个相减次数低于 5，又有五个根。系数在 −2 到 2 里再找一遍，只有这一个
  let fits = 0;
  for (let n = 0; n < 5 ** 5; n++) {
    const g = [...Array.from({ length: 5 }, (_, k) => (Math.floor(n / 5 ** k) % 5) - 2), 1];
    if (at.every((m) => evaluate(g, m) === evaluate(f, m))) fits++;
  }
  check(fits === 1 && 8 ** 11 === 8589934592, 'p8（1）（2）');
  for (let m = -200; m <= 200; m++) check((m * m + m + 2) % 2 === 0, 'p8（4）');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.irreducibility',
  notes: {
    p1: '分数根试到分子、分母 60，另直接找整系数的一次乘二次，两种算法一致',
    p2: '每种形状取 20 组整数样本；由它自己的方程判，和在系数不超过 6 的三次式里直接找，结论一致',
    p3: 'c 从 5 起逐个找因式；到 2000 为止和 4k^4 一致',
    p4: '长除法逐个除出前 105 个；另用幂级数截到 x^14，头一个出格的系数一样',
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

    const p2 = shapes.flatMap((shape, k) => {
      const escapes = escapesByEquation(shape);
      check(escapes === escapesBySearch(shape), `p2：第 ${k + 1} 种形状两种算法不一致`);
      return escapes ? [] : [k + 1];
    });

    const bad: number[] = [];
    for (let c = 1; c <= 2000; c++) if (splitsQuartic([c, 0, 0, 0, 1])) bad.push(c);
    check(bad.join() === [1, 2, 3, 4].map((k) => 4 * k ** 4).join(), 'p3：和 4k^4 不一致');
    const next = bad.filter((c) => c > 4).slice(0, 2);

    for (let n = 1; n <= 104; n++) check(cyclotomic(n).every((a) => Math.abs(a) <= 1), `p4：前 104 个里 n = ${n}`);
    const firstOdd = (f: Poly): [number, number] => {
      const k = f.findIndex((c) => Math.abs(c) > 1);
      return [k, f[k] as number];
    };
    const p4 = firstOdd(cyclotomic(105));
    // Φ_105 = ∏ (1 − x^d)^{μ(105/d)}，只留到 x^14
    let series: Poly = [1, ...new Array<number>(14).fill(0)];
    const cut = (f: Poly): Poly => f.slice(0, 15);
    for (const d of [3, 5, 7, 105]) series = cut(mul(series, [1, ...new Array<number>(d - 1).fill(0), -1]));
    for (const d of [1, 15, 21, 35]) series = cut(mul(series, Array.from({ length: 15 }, (_, k) => (k % d === 0 ? 1 : 0))));
    check(firstOdd(series).join() === p4.join(), 'p4：两种算法不一致');
    check(p4.length === 2 && cyclotomic(105).slice(0, 8).join() === '1,1,1,0,0,-1,-1,-2', 'p4：低次系数');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: next },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
