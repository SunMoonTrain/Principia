// 独立验算 math.abstract-algebra.galois-extensions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.galois-extensions.ts
//
// 判断 Q(α)/Q 是不是伽罗瓦扩张，不用讲解的定理，用素数：f 是 α 的极小多项式，模一个不整除判别式的素数 p。
// 是伽罗瓦扩张时，f 模 p 要么没有根，要么全部是根。不是时，有根却不全的素数占正的比例，找到一个就判定不是。
// 不可约的判法：首一整系数多项式若拆得开，因式也是首一整系数的，所以逐个试根的子集，看乘出来的系数是不是整数。
//
// p1 五个域各写出一个生成元的全部共轭，乘成整系数多项式，再照上面判。
// p2 在 Z₅[u] 里准确展开 (x − u)⁵(x + u)⁵，u¹⁰ = t；再逐个试 x = cu，数不同的根。
// p3 数一个域里装得下几个根（每个域装的一样多），6 除以它；下界在 Q[t]/(t⁶ ∓ 3) 里准确验，上界用素数。
// p4（1）对角线的域装得下极小多项式的几个根，用素数数；（2）直接找 p + q = n/2、4pq = 5/4 的正有理数；（3）照上面判。
//    三问都在 checkOtherNumbers 里另用 n² − 5 是平方数、5 乘平方数各核一遍。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (x: number, y: number, eps = 1e-7): boolean => Math.abs(x - y) < eps;
const mod = (a: number, p: number): number => ((a % p) + p) % p;

type C = [number, number];
const cAdd = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const cMul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const cScale = (x: C, k: number): C => [x[0] * k, x[1] * k];
const cNear = (x: C, y: C, eps = 1e-7): boolean => near(x[0], y[0], eps) && near(x[1], y[1], eps);
const turn = (k: number, n: number): C => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)];
const omega = turn(1, 3);

// ---------------------------------------------------------------------------
// 多项式：系数从低到高
// ---------------------------------------------------------------------------

type Poly = number[];
const fromRoots = (roots: C[]): C[] =>
  roots.reduce<C[]>((f, r) => {
    const next: C[] = Array.from({ length: f.length + 1 }, () => [0, 0]);
    f.forEach((c, k) => {
      next[k + 1] = cAdd(next[k + 1] as C, c);
      next[k] = cAdd(next[k] as C, cScale(cMul(c, r), -1));
    });
    return next;
  }, [[1, 0]]);
const isIntegral = (f: C[]): boolean => f.every((c) => near(c[1], 0) && near(c[0], Math.round(c[0])));

/** 由全部共轭乘出首一整系数多项式，并且核它不可约、没有重根。 */
function minimalPolynomial(roots: C[], what: string): Poly {
  const f = fromRoots(roots);
  check(isIntegral(f), `${what}：系数是整数`);
  roots.forEach((r, i) => roots.slice(i + 1).forEach((s) => check(!cNear(r, s, 1e-4), `${what}：根互不相同`)));
  for (let mask = 1; mask < 2 ** roots.length - 1; mask++)
    check(!isIntegral(fromRoots(roots.filter((_, i) => (mask >> i) & 1))), `${what}：不可约`);
  return f.map((c) => Math.round(c[0]));
}

const primes: number[] = [];
for (let n = 2; n < 1500; n++) if (primes.every((p) => n % p !== 0)) primes.push(n);
const derivative = (f: Poly): Poly => f.slice(1).map((c, i) => c * (i + 1));
const valueMod = (f: Poly, x: number, p: number): number => f.reduceRight((v, c) => mod(v * x + mod(c, p), p), 0);

/** 模每个素数的根的个数；跳过某个根是重根的素数，也跳过小的。 */
function rootCounts(f: Poly): number[] {
  const g = derivative(f);
  const out: number[] = [];
  for (const p of primes) {
    if (p < 20) continue;
    let count = 0;
    let multiple = false;
    for (let x = 0; x < p; x++)
      if (valueMod(f, x, p) === 0) {
        count++;
        if (valueMod(g, x, p) === 0) multiple = true;
      }
    if (!multiple) out.push(count);
  }
  return out;
}
/** 有根的素数里，根最少有几个。等于次数，就是伽罗瓦扩张。 */
const fewestRoots = (f: Poly): number => Math.min(...rootCounts(f).filter((c) => c > 0));
const isGalois = (f: Poly): boolean => fewestRoots(f) === f.length - 1;

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

function galoisOptions(): number[] {
  const c5 = 5 ** (1 / 3);
  const cubes = [0, 1, 2].map((k) => cScale(turn(k, 3), c5));
  const sums = (xs: C[]): C[] => cubes.flatMap((r) => xs.map((x) => cAdd(r, x)));
  const s5 = Math.sqrt(5);
  // D、E 的生成元取两数之和；六个共轭互不相同、多项式不可约，说明和确实生成整个 6 次的域
  const conjugates: C[][] = [
    sums([omega, cMul(omega, omega)]),
    cubes,
    [1, 2, 3].map((k): C => [2 * Math.cos((2 * Math.PI * k) / 7), 0]),
    sums([[s5, 0], [-s5, 0]]),
    sums([[0, 1], [0, -1]]),
  ];
  const degrees = conjugates.map((c) => c.length);
  check(degrees.join() === '6,3,3,6,6', 'p1：次数');
  return conjugates.flatMap((c, i) => (isGalois(minimalPolynomial(c, `p1 第 ${i + 1} 项`)) ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function inseparableTen(): number[] {
  // x、u 的齐次多项式，下标是 u 的次数，系数模 5
  const times = (f: Poly, g: Poly): Poly => {
    const h: Poly = Array.from({ length: f.length + g.length - 1 }, () => 0);
    f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = mod((h[i + j] as number) + a * b, 5))));
    return h;
  };
  const power = (f: Poly, n: number): Poly => Array.from({ length: n }).reduce<Poly>((acc) => times(acc, f), [1]);
  check(times(power([1, 4], 5), power([1, 1], 5)).join() === '1,0,0,0,0,0,0,0,0,0,4', 'p2：(x − u)⁵(x + u)⁵ = x¹⁰ − u¹⁰');
  // 根都是 cu，c¹⁰ = 1。(x − u)⁵(x + u)⁵ 已经拆到一次，所以 c 只在 Z₅ 里
  const roots = [1, 2, 3, 4].filter((c) => mod(c ** 10, 5) === 1);
  // u 是不可约的 x¹⁰ − t 的根，E = F(u)，次数是 10；自同构由 u 的去处定，去处是不同的根
  return [10, roots.length];
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** Q[t]/(t⁶ − a) 里的乘法。 */
const sexticMul = (a: number) => (f: Poly, g: Poly): Poly => {
  const h: Poly = [0, 0, 0, 0, 0, 0];
  f.forEach((x, i) => g.forEach((y, j) => (h[(i + j) % 6] = (h[(i + j) % 6] as number) + x * y * (i + j >= 6 ? a : 1))));
  return h;
};
function differentFields(): number[] {
  return [3, -3].map((a) => {
    const f = [-a, 0, 0, 0, 0, 0, 1];
    // Q(根) 里至少装得下这几个根：±t；a = −3 时 (−1 + t³)/2 的立方是 1，再乘上它的幂
    const mul = sexticMul(a);
    const t: Poly = [0, 1, 0, 0, 0, 0];
    const w: Poly = [-1 / 2, 0, 0, 1 / 2, 0, 0];
    const cube = (x: Poly): Poly => mul(mul(x, x), x);
    const units: Poly[] = [[1, 0, 0, 0, 0, 0]];
    if (cube(w).every((c, i) => near(c, i === 0 ? 1 : 0))) units.push(w, mul(w, w));
    const inside = new Set(units.flatMap((u) => [1, -1].map((s) => mul(t, u).map((c) => c * s).join())));
    // 至多装得下几个：有根的素数里根最少的个数
    check(fewestRoots(f) === inside.size, `p3：x⁶ ${a > 0 ? '−' : '+'} 3，一个域装几个根`);
    return 6 / inside.size;
  });
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

function twoLayerRoots(): number[] {
  const s5 = Math.sqrt(5);
  // √((n + √5)/2) 的两倍，是首一整系数四次多项式的根，生成的域不变
  const doubled = (n: number): Poly =>
    minimalPolynomial([1, -1].flatMap((s) => [1, -1].map((e): C => [e * Math.sqrt(2 * n + 2 * s * s5), 0])), `p4：n = ${n}`);
  const splits: number[] = [];
  const galois: number[] = [];
  for (let n = 3; n <= 100; n++) {
    // p + q = n/2、4pq = 5/4：p 是 16x² − 8nx + 5 的有理根，分子整除 5，分母整除 16
    const rational = [1, 5].some((a) => [1, 2, 4, 8, 16].some((b) => 16 * a * a - 8 * n * a * b + 5 * b * b === 0));
    if (rational) splits.push(n);
    else if (isGalois(doubled(n))) galois.push(n);
  }
  check(splits.join() === '3' && galois.join() === '5,85', `p4：${splits.join()}；${galois.join()}`);
  return [fewestRoots(doubled(5)), splits[0] as number, Math.max(...galois)];
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

function checkLesson(): void {
  // 正八边形：边长、隔三步的对角线
  const at = (k: number): C => turn(k, 8);
  const dist = (x: C, y: C): number => Math.hypot(x[0] - y[0], x[1] - y[1]);
  const alpha = Math.sqrt(2 + Math.SQRT2);
  const beta = Math.sqrt(2 - Math.SQRT2);
  check(near(dist(at(0), at(1)), beta) && near(dist(at(0), at(3)), alpha), '例 1：正八边形');
  check(near(beta, (alpha ** 2 - 2) / alpha), '例 1：β 由 α 算出');
  const quartic = (a: C, b: C): C[] => [a, cScale(a, -1), b, cScale(b, -1)];
  const first = minimalPolynomial(quartic([alpha, 0], [beta, 0]), '例 1 前一个');
  const second = minimalPolynomial(quartic([Math.sqrt(1 + Math.SQRT2), 0], [0, Math.sqrt(Math.SQRT2 - 1)]), '例 1 后一个');
  check(first.join() === '2,0,-4,0,1' && isGalois(first), '例 1：α');
  check(second.join() === '-1,0,-2,0,1' && fewestRoots(second) === 2, '例 1：γ');

  // 例 2
  const v = 1 + Math.SQRT2 + Math.sqrt(3);
  const images = [1, -1].flatMap((s) => [1, -1].map((t) => 1 + s * Math.SQRT2 + t * Math.sqrt(3)));
  check(near(images.reduce((x, y) => x * y), -8), '例 2：四个像的积');
  check(near(1 / v, (2 + Math.SQRT2 - Math.sqrt(6)) / 4) && (1 / v).toFixed(4) === '0.2412', '例 2：第一个');
  const a = 2 ** (1 / 3);
  check(cNear(cMul(cAdd([1, 0], cScale(omega, a)), cAdd([1, 0], cScale(turn(2, 3), a))), [1 - a + a * a, 0]), '例 2：两个像的积');
  check(near(1 / (1 + a), (1 - a + a * a) / 3) && (1 / (1 + a)).toFixed(4) === '0.4425', '例 2：第二个');

  // 讲解里的表：Q(⁴√2) 装得下两个根；√2 + √3 的极小多项式；1 + √2 的两个像
  check(fewestRoots([-2, 0, 0, 0, 1]) === 2, '表：第五行');
  const sums = [1, -1].flatMap((s) => [1, -1].map((t): C => [s * Math.SQRT2 + t * Math.sqrt(3), 0]));
  const f = minimalPolynomial(sums, '√2 + √3');
  check(f.join() === '1,0,-10,0,1' && isGalois(f), '√2 + √3');
  check(minimalPolynomial([[1 + Math.SQRT2, 0], [1 - Math.SQRT2, 0]], '1 + √2').join() === '-1,-2,1', '1 + √2');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

const permutations = (n: number): number[][] =>
  n === 0
    ? [[]]
    : permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, k) => [...p.slice(0, k), n - 1, ...p.slice(k)]));
const distinct = (xs: number[]): number[] => {
  const out: number[] = [];
  for (const x of xs) if (!out.some((y) => near(x, y, 1e-6))) out.push(x);
  return out;
};

function checkOtherNumbers(): void {
  // p1 提示：由 θ = ∛5 + ω 解出 ω
  const theta = cAdd([5 ** (1 / 3), 0], omega);
  const square = cMul(theta, theta);
  const left = cAdd(cAdd(cMul(square, theta), cScale(theta, -3)), [-6, 0]);
  check(cNear(left, cMul(cAdd(cScale(square, 3), cScale(theta, 3)), omega)), 'p1：解出 ω');

  // p4 解答：正五边形的边、对角线；边由对角线算出；n = 3 的拆法和黄金比；n² − 5 是平方数、5 乘平方数的 n；5k² − 1 是平方数的 k
  const diagonal = Math.sqrt((5 + Math.sqrt(5)) / 2);
  const side = Math.sqrt((5 - Math.sqrt(5)) / 2);
  const golden = (1 + Math.sqrt(5)) / 2;
  check(near(2 * Math.sin((2 * Math.PI) / 5), diagonal) && near(2 * Math.sin(Math.PI / 5), side), 'p4：正五边形的对角线和边');
  check(near(diagonal ** 4 - 5 * diagonal ** 2 + 5, 0) && near(side, (2 * diagonal ** 2 - 5) / diagonal), 'p4：边由对角线算出');
  check(near(Math.sqrt((3 + Math.sqrt(5)) / 2), golden) && near(Math.sqrt(5 / 4) + Math.sqrt(1 / 4), golden), 'p4：n = 3');
  check(near(diagonal / side, golden), 'p4：对角线和边的比');
  const range = Array.from({ length: 98 }, (_, i) => i + 3);
  check(range.filter((n) => Number.isInteger(Math.sqrt(n * n - 5))).join() === '3', 'p4：平方数');
  check(range.filter((n) => Number.isInteger(Math.sqrt((n * n - 5) / 5))).join() === '5,85', 'p4：5 乘平方数');
  const ks = Array.from({ length: 20 }, (_, i) => i + 1).filter((k) => Number.isInteger(Math.sqrt(5 * k * k - 1)));
  check(ks.join() === '1,17' && 5 * 17 * 17 - 1 === 38 ** 2, 'p4：k');

  // p5（4）：正方形四个角编成 0 到 3，r 是加 1，s 是变号
  const r = (x: number): number => mod(x + 1, 4);
  const rInverse = (x: number): number => mod(x - 1, 4);
  const s = (x: number): number => mod(-x, 4);
  check([0, 1, 2, 3].every((x) => r(s(rInverse(x))) === r(r(s(x)))), 'p5：rsr⁻¹ = r²s');
  check([0, 1, 2, 3].every((x) => r(r(s(x))) === s(r(r(x)))), 'p5：r² 和 s 可交换');
  check([0, 1, 2, 3].some((x) => r(r(s(x))) !== s(x)), 'p5：A 不正规');

  // p6（1）：24 种调换给出 16 个值，四个自同构给出 4 个
  const surds = [Math.SQRT2, -Math.SQRT2, Math.sqrt(3), -Math.sqrt(3)];
  const combine = (p: number[]): number => p.reduce((sum, j, i) => sum + (i + 1) * (surds[j] as number), 0);
  check(near(combine([0, 1, 2, 3]), -Math.SQRT2 - Math.sqrt(3)) && near(combine([2, 3, 0, 1]), combine([0, 1, 2, 3])), 'p6：V');
  check(distinct(permutations(4).map(combine)).length === 16, 'p6：16 个值');
  check(distinct([[0, 1, 2, 3], [1, 0, 2, 3], [0, 1, 3, 2], [1, 0, 3, 2]].map(combine)).length === 4, 'p6：4 个值');
  // p6（4）：Z₂ 上 x(x² + x + 1) 的三个根是 0、w、w + 1（写成 0、2、3，加法是按位异或），系数只取 0、1
  const over2 = [0, 1, 2, 3, 4, 5, 6, 7].map((mask) =>
    new Set(permutations(3).map((p) => p.reduce((sum, j, i) => ((mask >> i) & 1 ? sum ^ ([0, 2, 3][j] as number) : sum), 0))).size);
  check(over2.every((n) => n < 6), 'p6：特征 2');

  // p7（1）：Z₂、Z₃ 上次数不超过 6 的多项式，形式导数是 0 的都是 p 次方；（2）t 不是 p 次方由讲解比较次数
  for (const p of [2, 3]) {
    const all = (n: number): Poly[] =>
      n === 0 ? [[]] : all(n - 1).flatMap((g) => Array.from({ length: p }, (_, c) => [...g, c]));
    const times = (f: Poly, g: Poly): Poly => {
      const h: Poly = Array.from({ length: f.length + g.length - 1 }, () => 0);
      f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = mod((h[i + j] as number) + a * b, p))));
      return h;
    };
    const flat = all(7).filter((f) => derivative(f).every((c) => mod(c, p) === 0)).map((f) => f.join());
    const powers = all(6 / p + 1).map((g) => Array.from({ length: p }).reduce<Poly>((acc) => times(acc, g), [1]).join());
    check([...flat].sort().join('|') === [...powers].sort().join('|'), `p7：Z_${p} 上导数是 0 的恰是 p 次方`);
  }

  // p8：六种次序的值、准确值、S + T 和 ST 的公式、用 α 写出 β
  const cubic = (p: number, q: number, near0: number[]): number[] =>
    near0.map((x0) => {
      let x = x0;
      for (let i = 0; i < 40; i++) x -= (x ** 3 + p * x + q) / (3 * x * x + p);
      check(Math.abs(x - x0) < 6e-5, 'p8：题面的近似根');
      return x;
    });
  const cases: [number, number, number[], [number, number]][] = [
    [-7, 7, [-3.0489, 1.3569, 1.692], [14, 7]],
    [-4, 2, [-2.2143, 0.5392, 1.6751], [3 + Math.sqrt(37), 3 - Math.sqrt(37)]],
  ];
  for (const [p, q, start, exact] of cases) {
    const roots = cubic(p, q, start);
    const cyclicSum = (o: number[]): number =>
      o.reduce((sum, j, i) => sum + (roots[j] as number) ** 2 * (roots[o[(i + 1) % 3] as number] as number), 0);
    const values = distinct(permutations(3).map(cyclicSum)).sort((x, y) => y - x);
    check(values.length === 2 && near(values[0] as number, exact[0]) && near(values[1] as number, exact[1]), 'p8：两个值');
    check(near(exact[0] + exact[1], 3 * q) && near(exact[0] * exact[1], p ** 3 + 9 * q * q), 'p8：和、积');
    for (const a of roots)
      for (const S of exact) {
        const b = (S + p * a) / (3 * a * a + p);
        check(roots.some((x) => near(x, b)) && !near(a, b), 'p8：β 由 α 和 S 算出');
      }
  }
  check(isGalois([7, -7, 0, 1]) && fewestRoots([2, -4, 0, 1]) === 1, 'p8：群有 3 个、6 个元素');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.galois-extensions',
  notes: {
    p1: '写出生成元的全部共轭，乘成整系数多项式；数模每个素数的根，有根必全是根才算。',
    p2: '在 Z₅ 上准确展开 (x − u)⁵(x + u)⁵，再数不同的根。',
    p3: '数一个域装得下几个根：下界在 Q[t]/(t⁶ ∓ 3) 里准确验，上界用素数。',
    p4: '用素数数对角线的域装几个根；98 个 n 逐个找有理数的拆法，再用素数判伽罗瓦与否。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'choice', value: galoisOptions() },
      p2: { type: 'tuple', value: inseparableTen() },
      p3: { type: 'tuple', value: differentFields() },
      p4: { type: 'tuple', value: twoLayerRoots() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
