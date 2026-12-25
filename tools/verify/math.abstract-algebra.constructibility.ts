// 独立验算 math.abstract-algebra.constructibility 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.constructibility.ts
//
// p1 五个数都是代数整数。把里面每个根号的各种取法全列出来，得到一组含它的数；含这个数、
//    并且各初等对称式都是整数的最小子集，就是它的全部共轭，个数就是次数。次数 1、2 的作得出，次数含因数 3 的作不出。
// p2 第一种算法：把 √n、∛n 的各种取法全列出来，照 p1 的办法数出次数，次数 1、2 的作得出，次数 3 的作不出。
//    第二种：正方形用半圆真作一遍（直径 1 + n，分点处的高的平方恰好是 n）；正方体找一个素数 p ≡ 1 (mod 3)，
//    使 n 模 p 不是立方，作为 x³ − n 没有有理根的凭据，找不到凭据的再查是不是立方数。
// p3 下界：从 72°、60° 出发，在 360 行里反复加、减、平分、加倍，看走得到哪几行。
//    上界：直接数弦长 2sin(θ/2) 的共轭有几个，次数不是 2 的幂的作不出。两边相等才算数。
// p4 第一种算法：五百万以内用 φ(n) 是 2 的幂判断作得出，直接找三个挨着的。
//    第二种：费马素数的子集之积配上 2 的幂，中间是偶数、是奇数两种情形分别查。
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

function squaresAndCubes(): number[] {
  const primes = range(2000).filter((p) => p > 3 && p % 3 === 1 && range(p).every((d) => d < 2 || p % d !== 0));
  const multiples = range(99).map((i) => i + 2); // 2 到 100
  // 第一种：数次数
  const squareDegrees = multiples.map((n) => degree(range(2).map((k) => mul(real(Math.sqrt(n)), unit(k, 2)))));
  const cubeDegrees = multiples.map((n) => degree(range(3).map((k) => mul(real(Math.cbrt(n)), unit(k, 3)))));
  check(squareDegrees.every((d) => d <= 2) && cubeDegrees.every((d) => d === 1 || d === 3), 'p2：有次数判断不了的数');
  const byDegree = [squareDegrees, cubeDegrees].map((list) => list.filter((d) => d <= 2).length);
  // 第二种：正方形，以 (−1,0) 到 (n,0) 为直径的圆交纵轴，高的平方用整数算；正方体，用模素数的凭据
  const squares = multiples.filter((n) => (n + 1) ** 2 - (n - 1) ** 2 === 4 * n).length;
  const cubes = multiples.filter((n) => {
    const certificate = primes.some((p) => n % p !== 0 && !range(p).some((x) => (x * x * x) % p === n % p));
    const isCube = range(5).some((x) => x ** 3 === n);
    check(certificate !== isCube, `p2：n = ${n} 判断不了`);
    return !certificate;
  });
  check(cubes.join() === '8,27,64' && byDegree.join() === [squares, cubes.length].join(), 'p2：两种算法');
  // 解答里的数：平方数 9 个；1.26 那一段
  check(multiples.filter((n) => Number.isInteger(Math.sqrt(n))).length === 9, 'p2：平方数');
  check(126 ** 3 === 2_000_376, 'p2：1.26 的立方');
  check(1.26 - Math.cbrt(2) < 1e-4 && 1.26 > Math.cbrt(2), 'p2：1 米的棱多出不到 0.1 毫米');
  return [squares, cubes.length];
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
const oddProducts = (primes: bigint[]): Set<bigint> =>
  new Set(range(2 ** primes.length).map((mask) => primes.reduce((x, p, i) => ((mask >> i) & 1 ? x * p : x), 1n)));
const divides = (odd: Set<bigint>, n: bigint): boolean => {
  let m = n;
  while (m % 2n === 0n) m /= 2n;
  return odd.has(m);
};

function nextTriple(): number {
  // 第一种：φ(n) 是 2 的幂
  const limit = 5_000_000;
  const phi = new Uint32Array(limit + 2).map((_, i) => i);
  for (let p = 2; p <= limit + 1; p++) if (phi[p] === p) for (let k = p; k <= limit + 1; k += p) phi[k] = ((phi[k] as number) / p) * (p - 1);
  const good = (n: number): boolean => powerOfTwo(phi[n] as number);
  // 高斯的表：300 以内从 2 起 38 个，末尾四个
  const table = range(300).filter((n) => n >= 2 && good(n));
  check(table.length === 38 && table.slice(-4).join() === '255,256,257,272', 'p4：高斯的表');
  const middles = range(limit + 1).filter((n) => n >= 3 && good(n - 1) && good(n) && good(n + 1));
  check(middles.join() === '3,4,5,16,256,65536', `p4：三个挨着的 ${middles.join()}`);
  // 第二种：子集之积
  const odd = oddProducts(FERMAT);
  const list = [...odd].filter((x) => x > 257n && x <= 65537n).sort((x, y) => Number(x - y));
  check(list.join() === '771,1285,3855,4369,13107,21845,65535,65537', 'p4：奇数的表');
  const even = [...odd].filter((x) => x >= 257n && odd.has(x + 2n) && divides(odd, x + 1n)).map((x) => x + 1n);
  check(even.length === 1, 'p4：中间是偶数');
  const halves = list.slice(0, -1).map((n) => ((n - 1n) % 4n === 2n ? (n - 1n) / 2n : (n + 1n) / 2n));
  check(halves.join() === '385,643,1927,2185,6553,10923,32767' && !halves.some((x) => odd.has(x)) && !odd.has(129n), 'p4：中间是奇数');
  // 再往后没有：先把 F0 到 F8 都当素数，中间是偶数的恰好是 2^(2^m)，F_m 前面的全用上；而 F5 有因数 641
  const all = range(9).map((i) => 2n ** (2n ** BigInt(i)) + 1n);
  const wide = oddProducts(all);
  const evenAll = [...wide].filter((x) => wide.has(x + 2n) && divides(wide, x + 1n)).map((x) => x + 1n);
  check(evenAll.join() === all.map((f) => f - 1n).join(), 'p4：假如都是素数');
  check([...wide].filter((x) => x > 1n && divides(wide, x - 1n) && divides(wide, x + 1n)).join() === '3,5', 'p4：中间是奇数的到 5 为止');
  check((all[5] as bigint) % 641n === 0n, 'p4：641');
  check(Number(even[0]) === middles.at(-1), 'p4：两种算法');
  return Number(even[0]);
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
  // p6：f = x⁴ − 4x − 1、g = x⁴ − 4x + 1 的实根；f 的根的式子；两个三次方程
  const quartic = (c: number) => (x: number): number => x ** 4 - 4 * x + c;
  const root = (h: (x: number) => number, lo: number, hi: number): number => {
    let [a, b] = [lo, hi];
    for (let i = 0; i < 100; i++) {
      const mid = (a + b) / 2;
      if (h(a) * h(mid) <= 0) b = mid;
      else a = mid;
    }
    return a;
  };
  const [f1, f2] = [root(quartic(-1), -1, 0), root(quartic(-1), 1, 2)];
  const [g1, g2] = [root(quartic(1), 0, 1), root(quartic(1), 1, 2)];
  check(`${f1.toFixed(3)},${f2.toFixed(3)},${g1.toFixed(3)},${g2.toFixed(3)}` === '-0.249,1.663,0.251,1.493', 'p6：实根');
  // x⁴ − 4x + c 在 x < 1 递减、x > 1 递增，所以恰有两个实根
  const inner = Math.sqrt(4 * Math.SQRT2 - 2);
  check(near(f1, (Math.SQRT2 - inner) / 2) && near(f2, (Math.SQRT2 + inner) / 2), 'p6：f 的根的式子');
  const cubic = (s: number) => (t: number): number => t ** 3 + s * 4 * t - 16;
  check(near(cubic(-1)((g1 + g2) ** 2), 0) && near(cubic(1)((f1 + f2) ** 2), 0) && near((f1 + f2) ** 2, 2), 'p6：t');
  check((g1 + g2).toFixed(4) === '1.7444' && ((g1 + g2) ** 2).toFixed(4) === '3.0428', 'p6：t 的数');
  check([1, 2, 4, 8, 16].every((n) => cubic(-1)(n) !== 0 && cubic(-1)(-n) !== 0), 'p6：有理根');
  check([1, 2, -1, -2].map(cubic(-1)).join() === '-19,-16,-13,-16', 'p6：代入的值');
  // 不可约：g(x+1) = x⁴ + 4x³ + 6x² − 2；f 没有有理根，也不是两个整系数二次式之积
  for (const x of [-2, 0, 1, 3, 7]) check(quartic(1)(x + 1) === x ** 4 + 4 * x ** 3 + 6 * x * x - 2, 'p6：g(x+1)');
  check(quartic(-1)(1) === -4 && quartic(-1)(-1) === 4, 'p6：f(±1)');
  for (const [v, w] of [[1, -1], [-1, 1]] as const) for (let u = -9; u <= 9; u++) check(!(v + w === u * u && u * (w - v) === -4), 'p6：f 可约');
  // p7：甲的和；丙的抛物线，任意角
  check(near(range(40).reduce((s, k) => s + 4 ** -(k + 1), 0), 1 / 3), 'p7：1/3');
  for (const angle of [0, 10, 60, 90, 137, 180]) {
    const c = Math.cos(rad(angle / 3));
    const [a, b] = [-Math.cos(rad(angle)) / 4, -7 / 4];
    const [p7, q7] = [Math.cos(rad(angle)) / 8, 7 / 8]; // 圆心
    check(near(c ** 3 + (1 - 2 * q7) * c - 2 * p7, 0) && near(Math.hypot(c - p7, c * c - q7), Math.hypot(p7, q7)), `p7：圆心，${angle}°`);
    check(near(c * c + c ** 4 + a * c + b * c * c, 0), `p7：抛物线，${angle}°`);
    // 比另外两个根大，也比原点（横坐标 0）靠右
    check(c > 0 && [120, 240].every((d) => Math.cos(rad(angle / 3 + d)) <= c + 1e-12), 'p7：取最大的一个');
    // 参考解答：取 x = 2cosφ，圆心是 (cos3φ, 2)
    const [x7, p2] = [2 * c, Math.cos(rad(angle))];
    check(near(Math.hypot(x7 - p2, x7 * x7 - 2), Math.hypot(p2, 2)), `p7：圆心，2 倍，${angle}°`);
  }
  // p8：格里森的正七边形；次数
  const phi = Math.acos(1 / (2 * Math.sqrt(7))) / 3;
  check(near((2 * Math.sqrt(7) * Math.cos(phi) - 1) / 3, 2 * Math.cos((2 * Math.PI) / 7)), 'p8：正七边形');
  for (const u of [-3, 0.5, 2]) {
    const x = (u - 1) / 3;
    check(near(27 * (x ** 3 + x * x - 2 * x - 1), u ** 3 - 21 * u - 7), 'p8：消去平方项');
  }
  const k8 = 2 * Math.sqrt(7);
  check(near(k8 ** 3 / (21 * k8), 4 / 3) && near(k8 ** 3 / 4, 14 * Math.sqrt(7)) && ((3 * phi * 180) / Math.PI).toFixed(1) === '79.1', 'p8：k');
  check(Math.cos((4 * Math.PI) / 7) < 0 && Math.cos((6 * Math.PI) / 7) < 0 && phi < rad(30), 'p8：正根只有一个');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.constructibility',
  notes: {
    p1: '列出根号各种取法得到的数，找系数为整数的最小一组共轭，数出次数 2、2、6、6、1。',
    p2: '√n、∛n 各数一遍次数；另用半圆作 √n，用模素数的凭据判 x³ − n 没有有理根。',
    p3: '从 72°、60° 加减平分走得到的行数，和弦长次数是 2 的幂的行数，两边相等。',
    p4: '五百万以内用 φ(n) 是 2 的幂直接找；另用费马素数的子集之积分奇偶查。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'choice', value: disguisedNumbers() },
      p2: { type: 'tuple', value: squaresAndCubes() },
      p3: { type: 'number', value: chordTable() },
      p4: { type: 'number', value: nextTriple() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
