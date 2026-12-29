// 独立验算 math.abstract-algebra.radical-extensions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.radical-extensions.ts
//
// p1 （1）两个数用二分法从「差 10、积 9」解出来，照诗里的话开立方相减，代回左边；再用恒等式
//    x³ + 3x = 差 + 3x(1 − ∛积) 核一遍。（2）x 用二分法直接解方程，再认出是哪一种积配得上。
// p2 x 逐个正整数试。次数不化简式子：u³ − 10 = √108，所以 K₂ = Q(u)，只要数 u 有几个共轭。
//    把根号的各种取法全列出来，含 u、初等对称式都是整数的最小子集就是全部共轭。
// p3 （1）不套判别式的展开式：取几个整数 t，算「一次项平方 − 4 × 两头相乘」，用差分读出三次式的系数。
//    （2）四次方程用二分法求全部实根，再把三个数乘回去、加起来核；另照费拉里的二次方程求一遍。
// p4 （1）逐个 n 用二分法求三个根，由「s² = −判别式 ÷ 108」看正负；再直接代公式核。
//    （2）不用判别式：对素数 p 数多项式模 p 有几个根。一个根也没有的 p 说明在 Q 上不可约；
//    恰好一个根（一次乘二次）的 p 说明群里有对换，群是 S₃。1000 以内一个这样的 p 都没有的，算作 3 个元素；
//    再用「判别式是不是有理数的平方」核一遍，两边要一样。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) <= eps * Math.max(1, Math.abs(y));
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

type C = [number, number];
const mul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const add = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const sub = (x: C, y: C): C => [x[0] - y[0], x[1] - y[1]];
const scale = (k: number, x: C): C => [k * x[0], k * x[1]];
const real = (x: number): C => [x, 0];
const unit = (k: number, n: number): C => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)];
const cube = (x: C): C => mul(x, mul(x, x));
const same = (x: C, y: C, eps = 1e-9): boolean => Math.hypot(...sub(x, y)) < eps;

/** f 在 [lo, hi] 两头异号时的根 */
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  check(f(lo) * f(hi) < 0, '二分法：两头要异号');
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/** 以这些数为根的首一多项式，从最高次写起 */
function fromRoots(roots: C[]): C[] {
  let poly: C[] = [[1, 0]];
  for (const r of roots) {
    const next: C[] = range(poly.length + 1).map(() => [0, 0]);
    poly.forEach((c, i) => {
      next[i] = add(next[i] as C, c);
      next[i + 1] = sub(next[i + 1] as C, mul(c, r));
    });
    poly = next;
  }
  return poly;
}
const integral = (roots: C[]): boolean =>
  fromRoots(roots).every(([re, im]) => Math.abs(im) < 1e-7 && Math.abs(re - Math.round(re)) < 1e-7);

/** 代数整数 candidates[0] 的次数：含它、系数全是整数的最小子集有几个数 */
function degree(candidates: C[]): number {
  const distinct = candidates.filter((x, i) => !candidates.slice(0, i).some((y) => same(x, y)));
  let best = Infinity;
  for (let mask = 1; mask < 1 << distinct.length; mask += 2) {
    const subset = distinct.filter((_, i) => (mask >> i) & 1);
    if (subset.length < best && integral(subset)) best = subset.length;
  }
  return best;
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

function poemRoot(): [number, number] {
  const [p, q] = [3, 10];
  const x = bisect((t) => t ** 3 + p * t - q, 0, 10);
  const byProduct = (product: number): number => {
    const small = -q / 2 + Math.sqrt(q * q / 4 + product);
    return Math.cbrt(small + q) - Math.cbrt(small);
  };
  check(near(byProduct((p / 3) ** 3), x), 'p1：积取 p 的三分之一的立方，解得出');
  // 照字面：差 10，积 9
  const small = bisect((b) => b * (b + q) - p ** 3 / 3, 0, 10);
  const wrong = Math.cbrt(small + q) - Math.cbrt(small);
  const left = wrong ** 3 + p * wrong;
  check(near(left, q + 3 * wrong * (1 - Math.cbrt(p ** 3 / 3))), 'p1：两种算法得数一样');
  check(near(wrong, byProduct(p ** 3 / 3)) && Math.abs(left - q) > 1, 'p1：照字面算，代回去不是 10');
  return [left, x];
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function cardanoExample(): [number, number] {
  const x = range(100).filter((n) => n > 0 && n ** 3 + 6 * n === 20);
  check(x.length === 1, 'p2：恰好一个正整数');
  const root = Math.sqrt(108);
  check(near(Math.cbrt(root + 10) - Math.cbrt(root - 10), x[0] as number), 'p2：那个式子等于它');
  const candidates = [root, -root].flatMap((s) => range(3).map((k) => scale(Math.cbrt(10 + s), unit(k, 3))));
  return [x[0] as number, degree(candidates)];
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

function daCoi(): [number, number, number, number, number] {
  // (x²+6+t)² − (x⁴+6x²+36−60x) 的二次项、一次项、常数项，用三个 x 的值读出来
  const quadratic = (t: number): [number, number, number] => {
    const g = (x: number): number => (x * x + 6 + t) ** 2 - (x ** 4 + 6 * x * x + 36 - 60 * x);
    const [c, plus, minus] = [g(0), g(1), g(-1)];
    check(near(g(2), 4 * ((plus + minus) / 2 - c) + (plus - minus) + c), 'p3：右边是二次式');
    return [(plus + minus) / 2 - c, (plus - minus) / 2, c];
  };
  const F = (t: number): number => {
    const [a, b, c] = quadratic(t);
    return 4 * a * c - b * b;
  };
  const lead = (F(3) - 3 * F(2) + 3 * F(1) - F(0)) / 6;
  const G = (t: number): number => F(t) / lead - t ** 3;
  const square = (G(1) + G(-1)) / 2 - G(0);
  const linear = (G(1) - G(-1)) / 2;
  check(near(G(5), 25 * square + 5 * linear + G(0)), 'p3：确实是三次式');
  const f = (x: number): number => x ** 4 + 6 * x * x + 36 - 60 * x;
  const roots: number[] = [];
  for (let k = -2000; k < 2000; k++) if (f(k / 100 + 0.0037) * f((k + 1) / 100 + 0.0037) < 0) roots.push(bisect(f, k / 100 + 0.0037, (k + 1) / 100 + 0.0037));
  const big = roots.filter((x) => x > 1);
  check(roots.length === 2 && big.length === 1, 'p3：大于 1 的只有一个');
  const x = big[0] as number;
  const other = roots.find((y) => y < 1) as number;
  for (const y of roots) check(y > 0 && near(6 / y + y + (y * y) / (6 / y), 10), 'p3：加起来是 10');
  // 顺着费拉里的办法再走一遍
  const t = bisect(F, 0, 20);
  const [a, , c] = quadratic(t);
  const [m, n] = [Math.sqrt(a), Math.sqrt(c)];
  const root = Math.sqrt(m * m - 4 * (6 + t - n));
  check(near((m + root) / 2, x) && near((m - root) / 2, other), 'p3：开方得到同样两个数');
  // 解答：讲解里的 t 是一对根的和的平方，在这里是 6 + 2t，满足 T³ + 2pT² + (p² − 4r)T − q² = 0
  const T = (x + other) ** 2;
  check(near(T, 6 + 2 * t) && T.toFixed(2) === '14.02' && near(T ** 3 + 12 * T * T + (36 - 144) * T, 3600), 'p3：和讲解里的三次方程对得上');
  return [square, linear, -G(0), x, other];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

const primes = range(1000).filter((n) => n > 1 && range(n).every((d) => d < 2 || n % d !== 0));
/** n·h³ − 3n·h² + 4 模 p 有几个根 */
const rootsMod = (n: number, p: number): number =>
  range(p).filter((h) => (((((n * h) % p) * h) % p) * (h - 3 + p) + 4) % p === 0).length;

function sphereCuts(): [number, number] {
  let cyclic = 0;
  let real = 0;
  for (let n = 3; n <= 100; n++) {
    const good = primes.filter((p) => p > 3 && n % p !== 0 && (n - 1) % p !== 0);
    const counts = good.map((p) => rootsMod(n, p));
    check(counts.includes(0), `p4：n = ${n} 不可约`);
    const three = !counts.includes(1);
    // 判别式是 432(n−1)/n²，是平方当且仅当 3(n−1) 是平方
    check(three === Number.isInteger(Math.sqrt(3 * (n - 1))), `p4：n = ${n} 两种判法一样`);
    // 切下的一块真占 1/n：体积 πh²(3−h)/3，球 4π/3
    const h = bisect((y) => y ** 3 - 3 * y * y + 4 / n, 0, 2);
    check(near((h * h * (3 - h)) / 4, 1 / n), 'p4：方程和体积对得上');
    if (three) cyclic++;
    // （1）三个根都用二分法求出来，s² = −δ²/108；再直接算公式里平方根底下的数
    const cut = (y: number): number => y ** 3 - 3 * y * y + 4 / n;
    const [a, b] = [bisect(cut, -2, 0), bisect(cut, 2, 4)];
    const inside = -(((a - h) * (h - b) * (b - a)) ** 2) / 108;
    check(near(inside, (4 / n - 2) ** 2 / 4 - 1, 1e-8), 'p4：平方根底下的数，两种算法一样');
    if (inside >= 0) real++;
  }
  return [real, cyclic];
}

// ---------------------------------------------------------------------------

// 讲解、例题
// ---------------------------------------------------------------------------

const W3 = unit(1, 3);
const W3sq = unit(2, 3);
/** x³ + px + q 的三个根：任取平方根和第一个立方根，第二个由积定 */
function cubicRoots(p: C, q: C): { roots: C[]; s: C; u: C; v: C } {
  const inside = add(scale(1 / 4, mul(q, q)), scale(1 / 27, cube(p)));
  const root = (z: C, n: number): C => {
    const r = Math.hypot(...z) ** (1 / n);
    const a = Math.atan2(z[1], z[0]) / n;
    return [r * Math.cos(a), r * Math.sin(a)];
  };
  const s = root(inside, 2);
  const u = root(sub(s, scale(1 / 2, q)), 3);
  const size = u[0] ** 2 + u[1] ** 2;
  const v = scale(-1 / (3 * size), mul(p, [u[0], -u[1]]));
  return { roots: [add(u, v), add(mul(W3, u), mul(W3sq, v)), add(mul(W3sq, u), mul(W3, v))], s, u, v };
}
const discriminant = ([a, b, c]: C[]): C => {
  const d = mul(mul(sub(a as C, b as C), sub(b as C, c as C)), sub(c as C, a as C));
  return mul(d, d);
};

function checkLesson(): void {
  // 公式、判别式：系数取实数，也取复数
  for (const p of [real(-6), real(1), real(-3), real(6), [1, 2] as C])
    for (const q of [real(-9), real(-6), real(1), real(2), [-3, 1] as C]) {
      const { roots, s, v } = cubicRoots(p, q);
      const poly = fromRoots(roots);
      check([real(1), real(0), p, q].every((c, i) => same(poly[i] as C, c, 1e-7)), '卡尔达诺公式给出三个根');
      check(same(cube(v), sub(scale(-1 / 2, q), s), 1e-7), 'v 的立方');
      const delta = discriminant(roots);
      check(same(delta, sub(scale(-4, cube(p)), scale(27, mul(q, q))), 1e-6 * (1 + Math.hypot(...delta))), '判别式');
      check(same(delta, scale(-108, mul(s, s)), 1e-6 * (1 + Math.hypot(...delta))), '判别式是 −108s²');
    }
  check(4 * 216 - 27 * 81 === -1323 && -108 * 3.5 ** 2 === -1323, 'x³ − 6x − 9 的判别式');
  check(-4 * (-4) ** 3 - 27 * 16 ** 2 === -6656, 't³ − 4t − 16 的判别式');
  // x⁴ − 4x + 1 的群是 S₄：模 p 分解，出现过「一次乘三次」和「恰有两个根」
  const quarticRoots = (p: number): number => range(p).filter((x) => (((x ** 4 % p) - 4 * x + 1) % p + 2 * p) % p === 0).length;
  const seen = new Set(primes.filter((p) => p > 13 && p < 400).map(quarticRoots));
  check(seen.has(1) && seen.has(2), 'x⁴ − 4x + 1 的群含 3-轮换和对换');
  // 例 1
  const y = bisect((t) => t ** 3 + t - 6, 0, 6);
  check(y.toFixed(3) === '1.634' && (y ** 3).toFixed(3) === '4.366', '例 1');
  check(Math.cbrt(3 + Math.sqrt(9 + 1 / 27)).toFixed(4) === '1.8177' && Math.cbrt(3 - Math.sqrt(9 + 1 / 27)).toFixed(4) === '-0.1834', '例 1 的两个立方根');
  // 例 2 和第二张图
  [40, 160, 80].forEach((angle, k) => {
    const [a, b] = [[unit(1, 9), unit(-1, 9)], [mul(W3, unit(1, 9)), mul(W3sq, unit(-1, 9))], [mul(W3sq, unit(1, 9)), mul(W3, unit(-1, 9))]][k] as [C, C];
    const x = 2 * Math.cos((angle * Math.PI) / 180);
    check(same(add(a, b), real(x)) && near(x ** 3 - 3 * x + 1 + 1, 1), '例 2');
    check(x.toFixed(2) === ['1.53', '-1.88', '0.35'][k], '图上的数');
  });
  // 塔的图：x³ − 6x + 2，s² = −7；756 不是平方数，在 Q(ω) 里也不是（756 和 −3 × 756 都不是平方）
  check(1 + (-6) ** 3 / 27 === -7 && 864 - 108 === 756, '图上的塔');
  check(!Number.isInteger(Math.sqrt(756)) && !Number.isInteger(Math.sqrt(756 / 3)), '图上第二行是 S₃');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p1 照字面读
  const wrong = Math.cbrt(Math.sqrt(34) + 5) - Math.cbrt(Math.sqrt(34) - 5);
  check(wrong.toFixed(3) === '1.272' && (wrong ** 3 + 3 * wrong).toFixed(2) === '5.88', 'p1：字面读法');
  // 讲解：四次方程的三次方程，拿 x⁴ + px² + qx + r 的四个根直接核（四个根的和取 0）
  for (const [a, b, c] of [[1, 2, 4], [-3, 0.5, 2], [1, -1, 3]] as [number, number, number][]) {
    const four = fromRoots([a, b, c, -a - b - c].map(real));
    const [p4, q4, r4] = [2, 3, 4].map((i) => (four[i] as C)[0]) as [number, number, number];
    for (const T of [(a + b) ** 2, (a + c) ** 2, (b + c) ** 2])
      check(near(T ** 3 + 2 * p4 * T * T + (p4 * p4 - 4 * r4) * T - q4 * q4 + 1, 1, 1e-6), '讲解：t 的三次方程');
  }
  // p5（4）正七边形
  const images = [1, 2, 4].map((k) => real(2 * Math.cos((2 * Math.PI * k) / 7))) as [C, C, C];
  check(images.every(([x]) => near(x ** 3 + x * x - 2 * x, 1, 1e-8)), 'p5：三个根');
  const t = add(images[0], add(mul(W3, images[1]), mul(W3sq, images[2])));
  const t2 = add(images[0], add(mul(W3sq, images[1]), mul(W3, images[2])));
  check(same(cube(t), scale(7, add(real(2), scale(3, W3))), 1e-8) && same(cube(t2), scale(7, add(real(2), scale(3, W3sq))), 1e-8), 'p5：t³ = 7(2 + 3ω)');
  check(same(mul(t, t2), real(7), 1e-8) && same(scale(1 / 3, add(real(-1), add(t, t2))), images[0]), 'p5：tt′ = 7，写出根');
  const angle = (Math.atan2(t[1], t[0]) * 180) / Math.PI;
  check(angle.toFixed(1) === '26.4' && (3 * angle).toFixed(1) === '79.1', 'p5：辐角');
  // p6（1）
  check([-2, 1 + Math.sqrt(6), 1 - Math.sqrt(6)].every((x) => near(x ** 3 - 9 * x - 10 + 1, 1, 1e-8)), 'p6：三个根');
  // p7：九种搭配分到三个方程，每个三种；q = 0 时后两份各有一个 0
  const [p, q] = [-6, -9];
  const count = [0, 0, 0];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const x = add(scale(2, unit(i, 3)), unit(j, 3));
      const hits = [0, 1, 2].filter((k) => same(add(cube(x), add(scale(p, mul(unit(k, 3), x)), real(q))), [0, 0], 1e-7));
      check(hits.length === 1, 'p7：每个和恰好满足一个方程');
      count[hits[0] as number] = (count[hits[0] as number] as number) + 1;
    }
  check(count.join() === '3,3,3', 'p7：平分成三份');
  const w = add(real(2), W3);
  check(same(cube(w), add(scale(6, mul(W3, w)), real(9))), 'p7（1）');
  // p7（4）凯莱的写法：A³ = 4，B³ = 1/2，九种取法每个根各三次
  check(4 + 0.5 === (3 * q) / p && 4 * 0.5 === -p / 3, 'p7（4）：二次方程');
  const targets = [real(3), add(scale(2, W3), W3sq), add(scale(2, W3sq), W3)];
  const hit = [0, 0, 0];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const [A, B] = [scale(Math.cbrt(4), unit(i, 3)), scale(Math.cbrt(0.5), unit(j, 3))];
      const k = targets.findIndex((r) => same(mul(mul(A, B), add(A, B)), r, 1e-8));
      check(k >= 0, 'p7（4）：怎样取都是原方程的根');
      hit[k] = (hit[k] as number) + 1;
    }
  check(hit.join() === '3,3,3', 'p7（4）：各三次');
  // p8（1）y = ζ + 1/ζ 的五次方程
  const quintic = fromRoots([1, 2, 3, 4, 5].map((k) => real(2 * Math.cos((2 * Math.PI * k) / 11))));
  check([1, 1, -4, -3, 3, 1].every((c, i) => same(quintic[i] as C, real(c), 1e-8)), 'p8：五次方程');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.radical-extensions',
  notes: {
    p1: '（1）由差 10、积 9 用二分法解出两个数，开立方相减代回去，再用恒等式核；（2）二分法直接解方程，再认出是哪一种积。',
    p2: 'x 逐个正整数试；次数是数 u 的共轭，不化简式子。',
    p3: '三次式的系数由几个整数处的值差分读出；两个 x 用二分法求，再顺着费拉里的办法走一遍。',
    p4: '（1）二分法求三个实根，由根差的积看平方根底下的数，再直接代公式；（2）数每个多项式模素数的根的个数判断群，再用判别式核一遍。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'tuple', value: poemRoot() },
      p2: { type: 'tuple', value: cardanoExample() },
      p3: { type: 'tuple', value: daCoi() },
      p4: { type: 'tuple', value: sphereCuts() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
