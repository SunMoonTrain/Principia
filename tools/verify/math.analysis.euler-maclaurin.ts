// 独立验算 math.analysis.euler-maclaurin 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.euler-maclaurin.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, grid } from './math.analysis._numeric.ts';

/** 前几个伯努利数 B₂ … B₂₀，由递推式 Σ C(n+1, k) Bₖ = 0 算出（浮点数，只到 20，误差可忽略）。 */
function bernoulli(max: number): number[] {
  const B: number[] = [1];
  for (let n = 1; n <= max; n++) {
    let binomial = 1; // C(n+1, k)
    let sum = 0;
    for (let k = 0; k < n; k++) {
      sum += binomial * B[k];
      binomial = (binomial * (n + 1 - k)) / (k + 1);
    }
    B.push(n > 1 && n % 2 === 1 ? 0 : -sum / (n + 1));
  }
  return B;
}

function factorial(n: number): number {
  let result = 1;
  for (let k = 2; k <= n; k++) result *= k;
  return result;
}

/** n 等分的梯形法。 */
function trapezoid(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let sum = (f(a) + f(b)) / 2;
  for (let k = 1; k < n; k++) sum += f(a + k * h);
  return sum * h;
}

/**
 * √(1 − 0.36 sin²θ) 在 θ₀ 处的泰勒系数（到 order 阶），由 sin θ₀、cos θ₀ 逐项算出：
 * 先写 sin²θ = (1 − cos 2θ)/2 的级数，再由 g² = f 逐个解出 g 的系数。
 */
function ellipseTaylor(sin: number, cos: number, order: number): number[] {
  const cos2 = cos * cos - sin * sin;
  const sin2 = 2 * sin * cos;
  const f: number[] = [];
  let power = 1; // 2ᵏ/k!
  for (let k = 0; k <= order; k++) {
    // cos(2θ₀ + 2u) 的 uᵏ 系数
    const c = power * [cos2, -sin2, -cos2, sin2][k % 4];
    f.push((k === 0 ? 1 - 0.18 : 0) + 0.18 * c);
    power = (power * 2) / (k + 1);
  }
  const g: number[] = [Math.sqrt(f[0])];
  for (let k = 1; k <= order; k++) {
    let sum = f[k];
    for (let i = 1; i < k; i++) sum -= g[i] * g[k - i];
    g.push(sum / (2 * g[0]));
  }
  return g;
}

/** 定点大整数：真值乘 10^60。 */
const SCALE = 10n ** 60n;

/** ln(p/q)，由 2 artanh((p−q)/(p+q)) 的级数算。 */
function logarithm(p: bigint, q: bigint): bigint {
  const numerator = p - q;
  const denominator = p + q;
  let power = (SCALE * numerator) / denominator;
  let sum = 0n;
  for (let k = 1n; power !== 0n; k += 2n) {
    sum += power / k;
    power = (power * numerator * numerator) / (denominator * denominator);
  }
  return 2n * sum;
}

/** 欧拉常数，用布伦特-麦克米伦（Brent–McMillan）的贝塞尔函数算法，不用欧拉-麦克劳林公式。误差约 e^{−4n}。 */
function eulerGamma(): bigint {
  const n = 40n;
  let term = SCALE; // (nᵏ/k!)²
  let harmonic = 0n;
  let top = 0n;
  let bottom = 0n;
  for (let k = 0n; k < 400n; k++) {
    if (k > 0n) {
      term = (term * n * n) / (k * k);
      harmonic += SCALE / k;
    }
    top += (term * harmonic) / SCALE;
    bottom += term;
  }
  // ln 40 = 3 ln 2 + ln 5 = 5 ln 2 + ln(5/4)
  const ln40 = 5n * logarithm(2n, 1n) + logarithm(5n, 4n);
  return (top * SCALE) / bottom - ln40;
}

export const verification: Verification = {
  lesson: 'math.analysis.euler-maclaurin',
  notes: {
    p1:
      '（1）直接取八个点求平均，并核对它等于 [0, 2π] 上八等分的梯形法除以 2π。（2）取 16 个点求平均，写到十位小数，和印出的 0.9927799272 逐位比，' +
      '要求恰好只有一位不同；另用细分求积算准确值，核对拿改对以后的数代替它，（3）的三位小数不变。（3）在 θ = 0 和 θ = 2π 处各算出 1 到 199 阶的泰勒系数，' +
      '一百个修正项逐个加到（1）上，再和改对以后的数相减。',
    p2: '五个函数都真的做 10、20、40 段的梯形法，和高斯-勒让德求积的积分值相减，看哪一个三次都和题面的三位数一致。',
    p3:
      'e^{−x²} 的三阶导数用多项式递推算出，按题面的办法（第二个修正项的大小）从 n = 1 往上找第一个合格的段数；' +
      '另外真的算出补过一项的梯形法的误差，核对同一个段数是不是也正好够。',
    p4:
      '全用 60 位定点大整数。γ 用布伦特-麦克米伦算法算，不用本节的公式；先核对题面给的 H₁₀₀ − ln 100，' +
      '再一项一项补，看补几项以后和 γ 相差小于 5×10⁻²¹。',
  },
  compute() {
    const B = bernoulli(20);

    // p1
    const ellipse = (t: number): number => Math.sqrt(1 - 0.36 * Math.sin(t) ** 2);
    let sum = 0;
    for (let k = 0; k < 8; k++) sum += ellipse((k * Math.PI) / 4);
    const average = sum / 8;
    if (Math.abs(trapezoid(ellipse, 0, 2 * Math.PI, 8) / (2 * Math.PI) - average) > 1e-14) throw new Error('p1：平均值和梯形法不一致');
    const perimeter = gaussLegendre(ellipse, grid(0, 2 * Math.PI, 40)) / (2 * Math.PI);
    if (Math.abs(perimeter - average) > 2e-5) throw new Error('p1：平均值和周长差得太远');
    // 半轴 1、0.8 的椭圆的周长，除以 2π 就是等长的圆的半径
    const arc = gaussLegendre((t) => Math.hypot(Math.sin(t), 0.8 * Math.cos(t)), grid(0, 2 * Math.PI, 40));
    if (Math.abs(arc / (2 * Math.PI) - perimeter) > 1e-13) throw new Error('p1：等长的圆的半径和题面的积分不一致');
    // 修正项：B₂ⱼ h²ʲ/(2j)! × (2j−1)! × 两端泰勒系数之差；|B₂ⱼ|/(2j)! 约是 2/(2π)²ʲ
    const left = ellipseTaylor(0, 1, 199);
    const right = ellipseTaylor(0, 1, 199); // sin 2π = 0，cos 2π = 1
    let corrections = 0;
    for (let j = 1; j <= 100; j++) corrections += (right[2 * j - 1] - left[2 * j - 1]) * 2 * Math.pow(1 / 8, 2 * j);
    if (left.some((c, k) => k % 2 === 1 && c !== 0)) throw new Error('p1：θ = 0 处的奇数阶导数不是零');
    // 泊松印出的数，和 16 点平均值逐位比
    const printed = '0.9927799272';
    let sum16 = 0;
    for (let k = 0; k < 16; k++) sum16 += ellipse((k * Math.PI) / 8);
    const correct = (sum16 / 16).toFixed(10);
    const wrong = [...printed].flatMap((c, i) => (c === correct[i] ? [] : [i]));
    if (wrong.length !== 1) throw new Error(`p1：印出的数和 16 点平均值有 ${wrong.length} 位不同`);
    const place = wrong[0] - 1; // 去掉开头的「0.」，从 1 数起
    const digit = Number(correct[wrong[0]]);
    const gap = Math.abs(Number(correct) - (average + corrections)) * 1e5;
    // 改对以后的数和真正的准确值差 5×10⁻¹⁰，不影响照题面取的三位小数
    if (gap.toFixed(3) !== (Math.abs(perimeter - average) * 1e5).toFixed(3)) throw new Error('p1：用改对以后的数和用准确值，三位小数不一样');

    // p2
    const candidates: ((x: number) => number)[] = [
      (x) => x ** 2 * (1 - x) ** 2,
      (x) => Math.sin(Math.PI * x),
      Math.sqrt,
      (x) => x ** 2 * (3 - 2 * x),
      (x) => (x - 0.5) ** 4,
    ];
    const target = ['3.33e-6', '2.08e-7', '1.30e-8'];
    const p2: number[] = [];
    candidates.forEach((f, i) => {
      // √x 在 0 处的导数无界，把分点往 0 加密
      const points = [0, ...Array.from({ length: 60 }, (_, k) => 2 ** (k - 59))];
      const exact = gaussLegendre(f, points);
      const deficits = [10, 20, 40].map((n) => (exact - trapezoid(f, 0, 1, n)).toExponential(2));
      if (deficits.every((d, k) => d === target[k])) p2.push(i + 1);
    });

    // p3
    const bell = (x: number): number => Math.exp(-x * x);
    /** e^{−x²} 的 order 阶导数写成 p(x)e^{−x²}，返回它在 x 处的值。 */
    const derivative = (order: number, x: number): number => {
      let p: number[] = [1];
      for (let i = 0; i < order; i++) {
        const next: number[] = new Array<number>(p.length + 1).fill(0);
        p.forEach((c, k) => {
          if (k > 0) next[k - 1] += k * c;
          next[k + 1] -= 2 * c;
        });
        p = next;
      }
      return p.reduce((s, c, k) => s + c * x ** k, 0) * bell(x);
    };
    const correction = (j: number, n: number): number =>
      ((B[2 * j] / factorial(2 * j)) * (derivative(2 * j - 1, 1) - derivative(2 * j - 1, 0))) / n ** (2 * j);
    let p3 = 1;
    while (Math.abs(correction(2, p3)) > 5e-9) p3++;
    const exactBell = gaussLegendre(bell, grid(0, 1, 20));
    let actual = 1;
    while (Math.abs(trapezoid(bell, 0, 1, actual) - correction(1, actual) - exactBell) > 5e-9) actual++;
    if (actual !== p3) throw new Error(`p3：按真正的误差要 ${actual} 段，按估计要 ${p3} 段`);

    // p4
    const gamma = eulerGamma();
    const digitsOf = (x: bigint, places: number): string => (x / 10n ** BigInt(60 - places)).toString().padStart(places, '0');
    let harmonic = 0n;
    for (let k = 1n; k <= 100n; k++) harmonic += SCALE / k;
    // ln 100 = 2 ln 10 = 2(3 ln 2 + ln(5/4))
    const start = harmonic - 2n * (3n * logarithm(2n, 1n) + logarithm(5n, 4n));
    // 题面印的是四舍五入到 24 位的数（真值接下去是 …9134 766…）
    if (digitsOf(start + 5n * 10n ** 35n, 24) !== '582207331651528892769135') throw new Error('p4：题面给的 H₁₀₀ − ln 100 不对');
    // Σ_{k=1}^{n} 1/k 的修正项：−1/(2n) + B₂/(2n²) + B₄/(4n⁴) + …，写成 [分子, 分母]
    const exactB: [bigint, bigint][] = [[1n, 6n], [-1n, 30n], [1n, 42n], [-1n, 30n], [5n, 66n]];
    let value = start - SCALE / 200n;
    let needed = 0;
    const size = (x: bigint): bigint => (x < 0n ? -x : x);
    const limit = 5n * 10n ** 39n;
    while (size(value - gamma) >= limit) {
      const [p, q] = exactB[needed];
      needed++;
      const n = BigInt(needed);
      value += (SCALE * p) / (q * 2n * n * 100n ** (2n * n));
    }
    // 不算修正项的话（只减 1/200）差得远；再多认几位，核对补完以后的数本身就给得出第 21 位
    if (digitsOf(value, 21) !== digitsOf(gamma, 21)) throw new Error('p4：补完以后的第 21 位和 γ 的不一致');
    if (digitsOf(gamma, 20) !== '57721566490153286060') throw new Error('p4：索尔德纳的前 20 位不对');
    const digit21 = Number(digitsOf(gamma, 21).at(-1));

    return {
      p1: { type: 'tuple', value: [average, place, digit, gap] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [needed, digit21] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
