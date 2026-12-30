// 独立验算 math.number-theory.mertens-theorems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.mertens-theorems.ts
//
// p1 M 不取题面的 0.2615，自己由素数加到一亿、减去 lnln 得出，再反解；和题面取 M 的结果比位数。
// p2 主项直接算；另外把连乘积真的乘出来，和主项比，再看多算的百分数随 x 变大，按 1/ln x 外推到极限。
// p3 A、C、D 找一个收敛的界，把真的部分和同它比；B、E 把每一段的和同总和、同 1/k 比，看它不缩小。
// p4 不套公式：N 取到一亿，照定义数出比例，量到的差乘上 ln N 几乎不变，外推到无穷远；
//    再对 N 以内逐个数求最大的素因数，核对数比例的办法。
//
// 另外核讲解、例题、图（checkLesson）和解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (a: number, b: number, d: number, what: string): void => check(Math.abs(a - b) <= d, `${what}：${a}`);
const GAMMA = 0.5772156649015329;
const MERTENS = 0.2614972128476428;
const lnln = (x: number): number => Math.log(Math.log(x));

const LIMIT = 100_000_000;
const composite: Uint8Array = (() => {
  const c = new Uint8Array(LIMIT + 1);
  c[0] = c[1] = 1;
  for (let i = 2; i * i <= LIMIT; i++) if (!c[i]) for (let j = i * i; j <= LIMIT; j += i) c[j] = 1;
  return c;
})();
const isPrime = (n: number): boolean => !composite[n];

/** 各位数字从左到右不减小。 */
const rising = (n: number): boolean => {
  for (let last = 9; n > 0; n = Math.floor(n / 10)) {
    if (n % 10 > last) return false;
    last = n % 10;
  }
  return true;
};

/** 一遍扫过全部素数，各种和一起记下。 */
interface Row {
  x: number;
  count: number;
  inverse: number;
  logs: number;
  product: number;
  gap: number;
}
interface Scan {
  rows: Row[];
  over: Map<number, number>;
  kept: { B: number; C: number; D: number };
  byLength: number[];
}
function scan(): Scan {
  const stops = new Set([1e2, 1e3, 1e4, 1e5, 4e5, 1e6, 1e7, 1e8, 10]);
  const rows: Row[] = [];
  const over = new Map<number, number>();
  const kept = { B: 0, C: 0, D: 0 };
  const byLength = Array<number>(10).fill(0);
  let [count, inverse, logs, product, gap] = [0, 0, 0, 1, 0];
  for (let n = 2; n <= LIMIT; n++) {
    if (isPrime(n)) {
      count++;
      const before = inverse;
      inverse += 1 / n;
      logs += Math.log(n) / n;
      product *= 1 - 1 / n;
      gap += -Math.log1p(-1 / n) - 1 / n;
      for (const t of [1, 2, 3]) if (before <= t && inverse > t) over.set(t, n);
      const text = String(n);
      byLength[text.length] = (byLength[text.length] as number) + 1 / n;
      if (count % 100 === 0) kept.B += 1 / n;
      if (isPrime(count)) kept.C += 1 / n;
      if (rising(n)) kept.D += 1 / n;
    }
    if (stops.has(n)) rows.push({ x: n, count, inverse, logs, product, gap });
  }
  return { rows, over, kept, byLength };
}
const S = scan();
const row = (x: number): Row => S.rows.find((r) => r.x === x) as Row;

/** p1：位数。 */
function digitsOfFour(): number {
  const measured = row(1e8).inverse - lnln(1e8);
  near(measured, MERTENS, 5e-6, 'p1：量到的 M');
  const digits = [measured, 0.2615].map((M) => Math.floor(Math.exp(4 - M) / Math.LN10) + 1);
  check(digits[0] === digits[1], 'p1：两个 M 给出的位数不同');
  return digits[0] as number;
}

/** p2：[一亿处多算的百分数, 极限]。 */
function sieved(): [number, number] {
  const excess = (estimate: number, count: number): number => 100 * (estimate / count - 1);
  // 照题面：主项，γ 取 0.5772
  const c = Math.exp(-0.5772);
  const first = excess((1e8 * c) / Math.log(1e4), row(1e8).count);
  // 真的乘出来的连乘积，和主项相差很小
  near(excess(1e8 * row(1e4).product, row(1e8).count), first, 0.2, 'p2（1）：真的连乘积');
  // 极限：换 √x = 10^4、10^6、10^8 的真乘积乘 2 ln √x，和 x/ln x 比，趋于同一个数
  const limits = [1e4, 1e6, 1e8].map((r) => 100 * (row(r).product * 2 * Math.log(r) - 1));
  const second = limits[2] as number;
  check(Math.abs((limits[1] as number) - second) < 0.02, 'p2（2）：没有稳下来');
  // 中间量少取几位，照样判对
  for (const e of [0.561, 0.5615, 0.56147]) {
    near(Number(excess((1e8 * e) / Math.log(1e4), row(1e8).count).toFixed(1)), first, 0.15, 'p2（1）：取整');
    near(Number((100 * (2 * e - 1)).toFixed(1)), second, 0.15, 'p2（2）：取整');
  }
  return [first, 100 * (2 * c - 1)];
}

/** p3：正确选项的序号。 */
function kept(): number[] {
  // A：头一个大于 n² 的素数，倒数不超过 1/n²，部分和不超过 π²/6
  let a = 0;
  for (let n = 1; n * n + 1000 < LIMIT; n++) {
    let p = n * n + 1;
    while (!isPrime(p)) p++;
    check(p > n * n, 'p3：A');
    a += 1 / p;
  }
  const finiteA = a < Math.PI ** 2 / 6;
  // B：100 倍再加头 100 个，不小于总和（一直到一亿）
  let first = 0;
  for (let n = 2, k = 0; k < 100; n++)
    if (isPrime(n)) {
      first += 1 / n;
      k++;
    }
  const infiniteB = 100 * S.kept.B + first >= row(1e8).inverse;
  // C：第 n 个素数 > n ln n（n ≥ 1 时一路核），所以第 q 个（q 是第 m 个素数）大于 m (ln m)²
  let k = 0;
  let boundC = true;
  for (let n = 2; n <= LIMIT; n++) if (isPrime(n)) boundC &&= n > ++k * Math.log(k);
  // m = 1 是 3；m ≥ 2 的和不超过 1/5 + 1/(3 ln²3) + ∫_3^∞ dt/(t ln²t)
  const finiteC = boundC && S.kept.C < 1 / 3 + 1 / 5 + 1 / (3 * Math.log(3) ** 2) + 1 / Math.log(3);
  // D：各位不减小的 k 位数有 C(k+8, 8) 个，不超过 (k+1)^9；全部的界约是 15.8
  const count = (d: number): number => {
    let c = 0;
    for (let n = 10 ** (d - 1); n < 10 ** d; n++) if (rising(n)) c++;
    return c;
  };
  const sorted = (d: number): number => {
    let c = 1;
    for (let i = 1; i <= 8; i++) c = (c * (d + i)) / i;
    return Math.round(c);
  };
  let boundD = 0;
  for (let d = 1; d <= 60; d++) {
    check(sorted(d) <= (d + 1) ** 9, 'p3：D 的粗界');
    boundD += sorted(d) / 10 ** (d - 1);
  }
  const finiteD = [1, 2, 3, 4, 5, 6].every((d) => count(d) === sorted(d)) && S.kept.D < boundD && boundD < 16;
  // E：k 位素数的倒数和乘 k，不往 0 走；对素数 k 求和同 Σ1/k 比
  const infiniteE = [2, 3, 4, 5, 6, 7, 8].every((d) => (S.byLength[d] as number) * d > 1);
  // 无限的两条，界成立才算；有限的三条，界一定要成立，不然判不了
  check(finiteA && finiteC && finiteD, 'p3：收敛的界不成立');
  return [!finiteA, infiniteB, !finiteC, !finiteD, infiniteE].flatMap((keep, i) => (keep ? [i + 1] : []));
}

/** p4：比例由量到的数外推。 */
function share(power: number): number {
  const ratio = (N: number): number => {
    const from = N ** power;
    let c = 0;
    for (let p = Math.floor(from) + 1; p <= N; p++) if (isPrime(p)) c += Math.floor(N / p);
    return c / N;
  };
  // 逐个数求最大的素因数，和上面的数法对一次
  const N = 200000;
  const top = new Int32Array(N + 1);
  for (let p = 2; p <= N; p++) if (isPrime(p)) for (let j = p; j <= N; j += p) top[j] = p;
  near(top.filter((p) => p > N ** power).length / N, ratio(N), 1e-12, 'p4：两种数法');
  // 差约和 1/ln N 成正比：拿一千万、一亿两点，沿直线外推到 1/ln N = 0
  const at = [1e7, 1e8].map((n) => ({ h: 1 / Math.log(n), r: ratio(n) }));
  let value = 0;
  at.forEach((p, i) => {
    let w = 1;
    at.forEach((q, j) => {
      if (i !== j) w *= q.h / (q.h - p.h);
    });
    value += w * p.r;
  });
  return value;
}
function largeFactor(): [number, number] {
  near(share(0.5), Math.LN2, 0.01, 'p4（1）：外推');
  near(share(Math.exp(-0.5)), 0.5, 0.01, 'p4（2）：外推');
  // 比例的极限是 ∫ dt/t，从 α 到 1（α ≥ 1/2）；用中点法积，再二分求 α
  const area = (a: number): number => {
    const n = 20000;
    let s = 0;
    for (let i = 0; i < n; i++) s += (1 - a) / n / (a + ((i + 0.5) * (1 - a)) / n);
    return s;
  };
  let [lo, hi] = [0.5, 1];
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2;
    if (area(m) > 0.5) lo = m;
    else hi = m;
  }
  return [area(0.5), lo];
}

// ---------------------------------------------------------------------------
// 讲解、例题、图
// ---------------------------------------------------------------------------

const TEN = 10_000_000;
function checkLesson(): void {
  const tens = [1e2, 1e3, 1e4, 1e5, 1e6].map(row);
  check(tens.map((r) => r.logs.toFixed(3)).join() === '3.369,5.610,7.891,10.184,12.484', '第一定理的表');
  check(tens.map((r) => (r.logs - Math.log(r.x)).toFixed(3)).join() === '-1.236,-1.298,-1.319,-1.329,-1.332', '第一定理的差');
  check(tens.map((r) => r.product.toFixed(4)).join() === '0.1203,0.0810,0.0609,0.0488,0.0406', '乘积的表');
  check(tens.map((r) => (r.product * Math.log(r.x)).toFixed(4)).join() === '0.5541,0.5593,0.5608,0.5613,0.5614', '乘上 ln x');
  check(S.over.get(3) === 5195977, '和超过 3');
  near(lnln(1e100) + 0.2615, 5.7, 0.005, '100 位的数');
  near(lnln(1e100) + MERTENS - row(100).inverse, 3.9, 0.005, '100 以后再添');
  near(row(1e8).gap, 0.3157, 0.00005, 'B');
  // B 的尾巴约是 1/(2x ln x)：加到一百万只准到 3.6e-8，要准到 1e-10 得加到两亿多
  near((row(1e8).gap - row(1e6).gap) * 2e6 * Math.log(1e6), 1, 0.1, 'B 的尾巴');
  check(1 / (2 * 2e8 * Math.log(2e8)) > 1e-10, 'B 收敛得不快');
  // 第一定理证明里的界、各条不等式
  for (let n = 2; n <= 1000; n++) check(Math.log(n) / (n * (n - 1)) <= 4 * n ** -1.5, `高次幂的界 ${n}`);
  for (let i = 0; i <= 500; i++) {
    const u = i / 1000;
    const g = -Math.log1p(-u) - u;
    check(g >= -1e-15 && g <= u * u + 1e-15, 'g 的界');
  }
  let factorial = 1n;
  for (let n = 2n; n <= 30n; n++) factorial *= n;
  check(factorial === 2n ** 26n * 3n ** 14n * 5n ** 7n * 7n ** 4n * 11n ** 2n * 13n ** 2n * 17n * 19n * 23n * 29n, '30!');
  // 常数定理的证明第 (5) 步：Z 夹在 1/δ 和 1+1/δ 之间
  for (const d of [0.5, 0.2, 0.1]) {
    let z = 0;
    const K = 1e6;
    for (let n = 1; n <= K; n++) z += n ** (-1 - d);
    z += K ** -d / d;
    check(z >= 1 / d && z <= 1 + 1 / d, `Z 的界 ${d}`);
  }
  // 一千万以内的 ω、Ω
  const w = new Uint8Array(TEN + 1);
  const W = new Uint8Array(TEN + 1);
  for (let p = 2; p <= TEN; p++) {
    if (!isPrime(p)) continue;
    for (let j = p; j <= TEN; j += p) w[j]!++;
    for (let q = p; q <= TEN; q *= p) for (let j = q; j <= TEN; j += q) W[j]!++;
  }
  check(w.slice(1, 31).reduce((a, b) => a + b, 0) === 43, '1 到 30');
  check(w[1200] === 3 && W[1200] === 7 && w[2187] === 1 && W[2187] === 7, '1200 和 2187');
  const h = Array<number>(9).fill(0);
  let square = 0;
  let extra = 0;
  const L = lnln(TEN);
  let last = 0;
  for (let n = 1; n <= TEN; n++) {
    const k = w[n] as number;
    h[k]!++;
    square += (k - L) ** 2;
    extra += (W[n] as number) - k;
    if (k === 8) last = n;
  }
  check((square / TEN).toFixed(3) === '1.158' && L.toFixed(2) === '2.78', '例 2：差的平方');
  check(h.slice(6).join() === '72902,1716,1' && last === 9699690, '例 2：个数');
  check(h.slice(1, 6).map((c) => (c / 1e5).toFixed(1)).join() === '6.7,25.4,36.4,23.9,6.9', '直方图');
  check((((h[2] as number) + (h[3] as number) + (h[4] as number)) / 1e5).toFixed(1) === '85.7', '三堆');
  check(((74619 / TEN) * 100).toFixed(2) === '0.75' && ((1.158 / 9) * 100).toFixed(1) === '12.9', '例 2：百分比');
  near(extra / TEN, 0.773, 0.001, 'Ω − ω 的平均');
  // 例 1
  check(row(1e6).inverse.toFixed(6) === '2.887328' && row(1e6).count === 78498, '例 1');
  check((lnln(1e6) + 0.2615).toFixed(4) === '2.8873' && Math.log(1.5).toFixed(3) === '0.405', '例 1：公式');
  // 图：圆点的高度
  const heights = [10, 1e2, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8].map((x) => row(x).inverse);
  check(heights.map((v) => v.toFixed(2)).join() === '1.18,1.80,2.20,2.48,2.71,2.89,3.04,3.17', '图的说明');
  const cy = [272.4, 209.7, 170.2, 141.7, 119.5, 101.3, 85.9, 72.5];
  const cx = [121.5, 274, 363.2, 426.5, 475.6, 515.7, 549.6, 579];
  heights.forEach((v, i) => {
    near(310 - 100 * (v - 0.8), cy[i] as number, 0.11, `图：圆点 ${i} 的高`);
    near(70 + 220 * (lnln(10 ** (i + 1)) - 0.6), cx[i] as number, 0.11, `图：圆点 ${i} 的横坐标`);
  });
  near((heights[0] as number) - lnln(10) - 0.2615, 0.08, 0.005, '图：头一个圆点高出');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function table(N: number): number {
  const seen = new Uint8Array(N * N + 1);
  for (let a = 1; a <= N; a++) for (let b = a; b <= N; b++) seen[a * b] = 1;
  return seen.reduce((s, v) => s + v, 0);
}
function checkOtherNumbers(): void {
  // p1
  const x4 = Math.exp(Math.exp(4 - 0.2614972128));
  check(x4.toPrecision(9) === '1.80124123e+18' && '1801241230056600523'.startsWith('180124123'), 'p1：头九位');
  check(Math.floor(Math.exp(5 - 0.2615) / Math.LN10) + 1 === 50, 'p1：超过 5');
  // 它前面的素数个数：π(x) 用对数积分的级数估
  const u = Math.log(1801241230056600523);
  let [li, term] = [GAMMA + Math.log(u), 1];
  for (let n = 1; n < 300; n++) {
    term *= u / n;
    li += term / n;
  }
  near(li / 1e16, 4.4, 0.05, 'p1：四亿亿个');
  // p2：真的乘出来
  const real = [1e4, 1e6, 1e8].map((x) => (100 * ((x * row(Math.sqrt(x)).product) / row(x).count - 1)).toFixed(1));
  check(real.join() === '-2.1,3.1,5.7', `p2：真的乘出来 ${real.join()}`);
  near((1e4 * Math.exp(-0.5772)) / Math.log(1e4), 609.6, 0.05, 'p2：609.6 万');
  // p3
  const small = Array.from({ length: 99 }, (_, i) => i + 2).filter(isPrime);
  check(small.length === 25 && small.filter(rising).length === 16, 'p3：留下 16 个');
  check((18 * 17 * 16 * 15 * 14 * 13 * 12 * 11) / 40320 === 43758, 'p3：十位数');
  // p4：十位数的界线
  near(10 ** (10 * Math.exp(-0.5)) / 1e4, 116.2, 0.1, 'p4：一百一十六万');
  // p5
  check([10, 100, 1000, 10000].map(table).join() === '42,2906,248083,22504348', 'p5：乘法表');
  near(1 - (1 + Math.log(Math.LN2)) / Math.LN2, 0.086, 0.0001, 'p5：福特的指数');
  // p6
  const legendre = [1e4, 1e5, 4e5, 1e6].map((x) => (Math.log(x) - x / row(x).count).toFixed(4));
  check(legendre.join() === '1.0736,1.0876,1.0859,1.0763', 'p6：表');
  near(Math.log(1e20) - 1e20 / 2220819602560918840, 1.0233, 0.0001, 'p6：10^20');
  // p7：分段的权重
  let sum = 0;
  let weighted = 0;
  let worst = 0;
  const ratios: number[] = [];
  for (let k = 0; k <= 21; k++) {
    for (let n = 2 ** k; n < 2 ** (k + 1); n++) {
      const a = k > 0 && k % 2 === 0 ? 2 : 0;
      sum += a;
      weighted += a / n;
      worst = Math.max(worst, Math.abs(weighted - Math.log(n)));
    }
    ratios.push(sum / 2 ** (k + 1));
  }
  check(worst < 2, `p7：差有界 ${worst}`);
  near(ratios[20] as number, 4 / 3, 0.001, 'p7：走完领 2 的段');
  near(ratios[21] as number, 2 / 3, 0.001, 'p7：走完领 0 的段');
  // p8
  const squares = new Uint8Array(TEN + 1);
  for (let a = 0; a * a <= TEN; a++) for (let b = a; a * a + b * b <= TEN; b++) squares[a * a + b * b] = 1;
  squares[0] = 0;
  check(squares.slice(0, 1001).reduce((s, v) => s + v, 0) === 330, 'p8：330');
  check(squares.reduce((s, v) => s + v, 0) === 1985459, 'p8：1985459');
  // p8（3）：恰好出现一次、除以 4 余 3 的素因数，平均有几个
  for (const [x, mean] of [[1000, 0.84], [TEN, 1.28]] as const) {
    let c = 0;
    for (let p = 3; p <= x; p += 4) if (isPrime(p)) c += Math.floor(x / p) - Math.floor(x / (p * p));
    near(c / x, mean, 0.005, 'p8：平均个数');
  }
  check(lnln(1e100) + MERTENS < 5.705, 'p8：5.70');
  // p8（3）：取 3、7、11，照定义在一整个周期里数，没有一个恰好出现一次的占多少，同 1/m 比
  const few = [3, 7, 11];
  const period = few.reduce((q, p) => q * p * p, 1);
  let none = 0;
  for (let n = 1; n <= period; n++) if (few.every((p) => n % p !== 0 || n % (p * p) === 0)) none++;
  const m = few.reduce((s, p) => s + 1 / p - 1 / p ** 2, 0);
  near(none / period, few.reduce((s, p) => s * (1 - 1 / p + 1 / p ** 2), 1), 1e-12, 'p8：独立');
  check(none / period <= 1 / m, 'p8：1/m');
  // p8（2）：一百万以内，不含孪生素数当素因数的数真的占一大份（约 18.2%，降得极慢）
  const twins = new Uint8Array(1e6 + 1);
  for (let p = 3; p <= 1e6; p++)
    if (isPrime(p) && (isPrime(p + 2) || isPrime(p - 2))) for (let j = p; j <= 1e6; j += p) twins[j] = 1;
  check(twins.filter((v) => v === 0).length / 1e6 > 0.18, 'p8：不含孪生素数的占一大份');
}

export const verification: Verification = {
  lesson: 'math.number-theory.mertens-theorems',
  notes: {
    p1: 'M 由素数加到一亿量出，再反解；和题面取 0.2615 的位数一致。',
    p2: '（1）用主项，和真的连乘积差不到 0.2；（2）用真的乘积乘到一亿，稳在 12.29。中间量取三位小数也判对。',
    p3: 'A、C、D 各核一个收敛的界，B、E 核下界不缩小，都看到一亿；发散本身靠推理。',
    p4: '比例照定义数到一亿，按 1/ln N 外推，和积分值差不到 0.01；收敛很慢，答案的三位小数由积分给出。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'number', value: digitsOfFour() },
      p2: { type: 'tuple', value: sieved() },
      p3: { type: 'choice', value: kept() },
      p4: { type: 'tuple', value: largeFactor() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
