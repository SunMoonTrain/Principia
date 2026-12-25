// 独立验算 math.abstract-algebra.constructibility 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.constructibility.ts
//
// p1 五个数都是代数整数。把里面每个根号的各种取法全列出来，得到一组含它的数；含这个数、
//    并且各初等对称式都是整数的最小子集，就是它的全部共轭，个数就是次数。次数 1、2 的作得出，次数含因数 3 的作不出。
// p2 正方形：从 1 起一次次作直角三角形，√n 逐个画出来。正方体：n 不是立方数时，找一个素数 p ≡ 1 (mod 3)，
//    使 n 模 p 不是立方，作为 x³ − n 没有有理根的凭据；找不到凭据的再查是不是立方数。
// p3 下界：从 72°、60° 出发，在 360 行里反复加、减、平分、加倍，看走得到哪几行。
//    上界：直接数弦长 2sin(θ/2) 的共轭有几个，次数不是 2 的幂的作不出。两边相等才算数。
// p4 第一种算法：五个素数的非空子集逐个相乘。第二种：在 30 万以内逐个数奇数 n，看 φ(n) 是不是 2 的幂，和第一种对照。
//
// 另外核讲解、例题（checkLesson）和难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) <= eps * Math.max(1, Math.abs(y));
const rad = (degrees: number): number => (degrees * Math.PI) / 180;
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const powerOfTwo = (n: number): boolean => n >= 1 && Number.isInteger(Math.log2(n));

type C = [number, number];
const mul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const add = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const sub = (x: C, y: C): C => [x[0] - y[0], x[1] - y[1]];
const div = (x: C, y: C): C => {
  const s = y[0] ** 2 + y[1] ** 2;
  return [(x[0] * y[0] + x[1] * y[1]) / s, (x[1] * y[0] - x[0] * y[1]) / s];
};
const unit = (k: number, n: number): C => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)];
const real = (x: number): C => [x, 0];
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

/** 以这些数为根的首一多项式，系数是不是全是整数 */
function integral(roots: C[]): boolean {
  let poly: C[] = [[1, 0]];
  for (const r of roots) {
    const next: C[] = range(poly.length + 1).map(() => [0, 0]);
    poly.forEach((c, i) => {
      next[i] = add(next[i] as C, c);
      next[i + 1] = sub(next[i + 1] as C, mul(c, r));
    });
    poly = next;
  }
  return poly.every(([re, im]) => Math.abs(im) < 1e-7 && Math.abs(re - Math.round(re)) < 1e-7);
}

/** 代数整数 candidates[0] 的次数：含它、系数全是整数的最小子集有几个数 */
function degree(candidates: C[]): number {
  const distinct = candidates.filter((x, i) => !candidates.slice(0, i).some((y) => Math.hypot(...sub(x, y)) < 1e-9));
  let best = Infinity;
  for (let mask = 1; mask < 1 << distinct.length; mask += 2) {
    const subset = distinct.filter((_, i) => (mask >> i) & 1);
    if (subset.length < best && integral(subset)) best = subset.length;
  }
  return best;
}

function disguisedNumbers(): number[] {
  const t = Math.cbrt(3);
  const lists: C[][] = [
    range(6).map((k) => mul(real(27 ** (1 / 6)), unit(k, 6))),
    [1, -1].flatMap((s) => range(3).map((k) => mul(real(Math.cbrt(2 + s * Math.sqrt(5))), unit(k, 3)))),
    [1, -1].flatMap((s) => range(3).map((k) => mul(real(Math.cbrt(2 + s * Math.SQRT2)), unit(k, 3)))),
    [1, -1].flatMap((s) => range(3).map((k) => add(mul(real(t), unit(k, 3)), real(s * Math.sqrt(5))))),
    range(3).map((k) => {
      const x = mul(real(t), unit(k, 3));
      return sub(sub(div(real(2), sub(x, real(1))), mul(x, x)), x);
    }),
  ];
  const degrees = lists.map(degree);
  check(degrees.join() === '2,2,6,6,1', `p1：次数是 ${degrees.join()}`);
  // 次数 1、2 的实数在 Q 或 Q(√d) 里，作得出；次数含奇因数的作不出；次数 4 以上又是 2 的幂的，这里没有
  check(degrees.every((d) => d <= 2 || !powerOfTwo(d)), 'p1：有次数判断不了的数');
  return degrees.flatMap((d, i) => (d <= 2 ? [i + 1] : []));
}

function enlargements(): number[] {
  let squares = 0;
  let hypotenuse = 1;
  for (let n = 1; n <= 100; n++) {
    if (near(hypotenuse ** 2, n)) squares++;
    hypotenuse = Math.hypot(hypotenuse, 1);
  }
  const primes = range(2000).filter((p) => p > 3 && p % 3 === 1 && range(p).every((d) => d < 2 || p % d !== 0));
  let cubes = 0;
  for (let n = 1; n <= 100; n++) {
    const certificate = primes.some((p) => n % p !== 0 && !range(p).some((x) => (x * x * x) % p === n % p));
    const isCube = range(5).some((x) => x ** 3 === n);
    check(certificate !== isCube, `p2：n = ${n} 判断不了`);
    if (!certificate) cubes++;
  }
  return [squares, cubes];
}

/** 弦表里第 k 行（圆心角 k/2 度）的弦长 2sin(k·π/720) 在 Q 上的次数：写成 2cos(2π·m/1440)，数共轭 */
function chordDegree(k: number): number {
  const m = 360 - k;
  const values = new Set<string>();
  for (let j = 1; j < 1440; j++) if (gcd(j, 1440) === 1) values.add((2 * Math.cos((2 * Math.PI * ((j * m) % 1440)) / 1440) + 5).toFixed(9));
  return values.size;
}

function chordTable(): number {
  const reached = new Set<number>([144, 120]); // 以半度为单位
  for (let before = 0; before !== reached.size; ) {
    before = reached.size;
    for (const a of [...reached])
      for (const b of [...reached])
        for (const c of [a + b, a - b, a / 2]) if (Number.isInteger(c) && c >= 1 && c <= 360) reached.add(c);
  }
  const allowed = range(360).filter((i) => powerOfTwo(chordDegree(i + 1)));
  check(allowed.length === reached.size && allowed.every((i) => reached.has(i + 1)), 'p3：上下界不一致');
  check(!reached.has(2) && !reached.has(1) && reached.has(3) && reached.has(24), 'p3：1° 或 1.5° 不对');
  return reached.size;
}

const FERMAT = [3n, 5n, 17n, 257n, 65537n];
function oddPolygons(): number[] {
  const products = new Set<bigint>();
  for (let mask = 1; mask < 32; mask++) products.add(FERMAT.reduce((x, p, i) => ((mask >> i) & 1 ? x * p : x), 1n));
  const limit = 300_000;
  const phi = range(limit + 1);
  for (let p = 2; p <= limit; p++) if (phi[p] === p) for (let k = p; k <= limit; k += p) phi[k] = ((phi[k] as number) / p) * (p - 1);
  const small = range(limit + 1).filter((n) => n >= 3 && n % 2 === 1 && powerOfTwo(phi[n] as number));
  const expected = [...products].filter((x) => x <= BigInt(limit)).map(Number);
  check(small.length === expected.length && expected.every((x) => small.includes(x)), 'p4：和 φ(n) 对不上');
  const largest = [...products].reduce((x, y) => (x > y ? x : y));
  check(largest === 2n ** 32n - 1n, 'p4：最大的一个');
  return [products.size, Number(largest)];
}

function checkLesson(): void {
  // 开头两个圆的交点相距 √3；正五边形的边长；cos36°、cos72°
  check(near(2 * Math.sqrt(1 - 0.25), Math.sqrt(3)), '两圆的交点');
  check(near(2 * Math.sin(rad(36)), Math.sqrt((5 - Math.sqrt(5)) / 2)) && near(Math.cos(rad(72)), (Math.sqrt(5) - 1) / 4), '正五边形');
  // 半圆开平方，积、商的交点
  for (const [a, b] of [[1.5, 2], [3, 0.4], [0.2, 7]] as const) {
    check(near(((a + 1) / 2) ** 2 - ((a - 1) / 2) ** 2, a), '开平方');
    // 过 (0,b) 平行于 (0,1)–(a,0)；过 (0,1) 平行于 (0,b)–(a,0)
    check(near(b / (1 / a), a * b) && near(1 / (b / a), a / b), '积和商');
  }
  // 高斯的式子
  const s = Math.sqrt(17);
  const [m, p] = [Math.sqrt(34 - 2 * s), Math.sqrt(34 + 2 * s)];
  const gauss = -1 + s + m + 2 * Math.sqrt(17 + 3 * s - m - 2 * p);
  check(17 + 3 * s - m - 2 * p > 0 && near(gauss, 16 * Math.cos((2 * Math.PI) / 17)) && gauss.toFixed(2) === '14.92', '高斯的式子');
  // 2cos20° 的方程
  const y = 2 * Math.cos(rad(20));
  check(near(y ** 3 - 3 * y - 1, 0), '三等分');
  // 例 1
  const t = 2 * Math.cos((2 * Math.PI) / 7);
  check(near(t ** 3 + t * t - 2 * t - 1, 0), '例 1：方程');
  const [edge, exact] = [Math.sqrt(3) / 2, 2 * Math.sin(Math.PI / 7)];
  check(edge.toFixed(4) === '0.8660' && exact.toFixed(4) === '0.8678' && near((exact - edge) / exact, 0.002, 1e-4), '例 1：边长');
  const alpha = (2 * Math.asin(edge / 2) * 180) / Math.PI;
  const gap = 360 - 7 * alpha;
  check(alpha.toFixed(3) === '51.318' && (7 * alpha).toFixed(2) === '359.22' && gap.toFixed(2) === '0.78', '例 1：缺口');
  check((100 * rad(gap)).toFixed(1) === '1.4', '例 1：毫米');
  // 例 2：在坐标里照字面摆尺，量 C 处的角
  for (const angle of [10, 45, 60, 66, 89]) {
    const c = rad(angle / 3);
    const C0: C = [-2 * Math.cos(c), 0];
    const B: C = [-Math.cos(c), Math.sin(c)];
    const A: C = [Math.cos(rad(angle)), Math.sin(rad(angle))];
    const cross = (B[0] - C0[0]) * (A[1] - C0[1]) - (B[1] - C0[1]) * (A[0] - C0[0]);
    check(near(Math.hypot(...B), 1) && near(Math.hypot(...sub(B, C0)), 1) && near(cross, 0) && A[0] > B[0], `例 2：${angle}°`);
  }
}

function checkOtherNumbers(): void {
  // p5：由两个方程解 y，再看折痕是不是真的把 A 翻到 P、把 B 翻到 Q
  const y5 = 1 / (1 + Math.cbrt(2));
  const x5 = y5 - y5 * y5;
  check(near(3 * y5 ** 3 - 3 * y5 ** 2 + 3 * y5 - 1, 0) && y5.toFixed(2) === '0.44' && x5 > 0, 'p5：y');
  const reflect = ([X, Y]: C): C => {
    // 折痕 2X − 2yY = 1 − y²
    const k = (2 * X - 2 * y5 * Y - (1 - y5 * y5)) / (4 + 4 * y5 * y5);
    return [X - 4 * k, Y + 4 * y5 * k];
  };
  check(Math.hypot(...sub(reflect([1, 0]), [0, y5])) < 1e-12 && Math.hypot(...sub(reflect([1, 1 / 3]), [x5, 2 / 3])) < 1e-12, 'p5：翻折');
  // p6：g 只有两个实根；t³ − 8t − 16 没有有理根，t 是两实根之和的平方；f 的四个根
  const g = (x: number): number => x ** 4 - 4 * x + 2;
  const root = (lo: number, hi: number): number => {
    let [a, b] = [lo, hi];
    for (let i = 0; i < 100; i++) {
      const mid = (a + b) / 2;
      if (g(a) * g(mid) <= 0) b = mid;
      else a = mid;
    }
    return a;
  };
  const [r1, r2] = [root(0, 1), root(1, 2)];
  check(r1.toFixed(3) === '0.518' && r2.toFixed(3) === '1.363' && g(1) < 0, 'p6：g 的根');
  const t6 = (r1 + r2) ** 2;
  check(near(t6 ** 3 - 8 * t6 - 16, 0), 'p6：t');
  const cubic = (n: number): number => n ** 3 - 8 * n - 16;
  check([1, 2, 4, 8, 16].every((n) => cubic(n) !== 0 && cubic(-n) !== 0), 'p6：有理根');
  check([1, 2, -1, -2].map(cubic).join() === '-23,-24,-9,-8', 'p6：代入的值');
  check([1, -1].every((s) => near((2 + s * Math.SQRT2) ** 2 - 4 * (2 + s * Math.SQRT2) + 2, 0)), 'p6：f 的根');
  // p7：甲的和；丙的抛物线，任意角
  check(near(range(40).reduce((s, k) => s + 4 ** -(k + 1), 0), 1 / 3), 'p7：1/3');
  for (const angle of [0, 10, 60, 90, 137, 180]) {
    const c = Math.cos(rad(angle / 3));
    const [a, b] = [-Math.cos(rad(angle)) / 4, -7 / 4];
    check(near(c * c + c ** 4 + a * c + b * c * c, 0), `p7：抛物线，${angle}°`);
    check([120, 240].every((d) => Math.cos(rad(angle / 3 + d)) <= c + 1e-12), 'p7：取最大的一个');
  }
  // p8：格里森的正七边形；次数
  const phi = Math.acos(1 / (2 * Math.sqrt(7))) / 3;
  check(near((2 * Math.sqrt(7) * Math.cos(phi) - 1) / 3, 2 * Math.cos((2 * Math.PI) / 7)), 'p8：正七边形');
  check(Math.cos((4 * Math.PI) / 7) < 0 && Math.cos((6 * Math.PI) / 7) < 0 && phi < rad(30), 'p8：正根只有一个');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.constructibility',
  notes: {
    p1: '列出根号各种取法得到的数，找系数为整数的最小一组共轭，数出次数 2、2、6、6、1。',
    p2: '√n 用一串直角三角形逐个作；x³ − n 用模素数的凭据判没有有理根。',
    p3: '从 72°、60° 加减平分走得到的行数，和弦长次数是 2 的幂的行数，两边相等。',
    p4: '非空子集逐个相乘；另在 30 万以内用 φ(n) 是 2 的幂对照。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'choice', value: disguisedNumbers() },
      p2: { type: 'tuple', value: enlargements() },
      p3: { type: 'number', value: chordTable() },
      p4: { type: 'tuple', value: oddPolygons() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
