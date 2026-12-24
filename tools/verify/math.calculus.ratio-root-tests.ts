// 独立验算 math.calculus.ratio-root-tests 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.ratio-root-tests.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { extrapolate, lgamma, partialSums, positiveSeriesConverges } from './math.calculus._calc.ts';

/** 用大整数算 10^digits·π：梅钦公式 16 arctan(1/5) − 4 arctan(1/239)，多算 20 位再舍掉。 */
function machinPi(digits: number): bigint {
  const one = 10n ** BigInt(digits + 20);
  const arctanInv = (m: bigint) => {
    let s = 0n;
    let t = one / m;
    for (let k = 1n; t !== 0n; k += 2n) {
      s += (k % 4n === 1n ? t : -t) / k;
      t /= m * m;
    }
    return s;
  };
  return (16n * arctanInv(5n) - 4n * arctanInv(239n)) / 10n ** 20n;
}

/** 大整数开平方（向下取整，牛顿法）。 */
function isqrt(n: bigint): bigint {
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  for (;;) {
    const y = (x + n / x) / 2n;
    if (y >= x) return x;
    x = y;
  }
}

/** 拉马努金的级数取前 terms 项，算出的 π 和真值相差 10 的负多少次方（带小数，取 −lg|误差|）。 */
function ramanujanDigits(terms: number, digits: number, pi: bigint): number {
  const one = 10n ** BigInt(digits + 20);
  let t = one; // (4n)!/((n!)⁴·396^{4n}) 乘 10^(digits+20)
  let s = 0n;
  for (let n = 0; n < terms; n++) {
    s += t * BigInt(1103 + 26390 * n);
    const f = BigInt(4 * n + 1) * BigInt(4 * n + 2) * BigInt(4 * n + 3) * BigInt(4 * n + 4);
    t = (t * f) / (BigInt(n + 1) ** 4n * 396n ** 4n);
  }
  // π = 9801/(2√2·S) = 9801√2/(4S)
  const root2 = isqrt(2n * one * one);
  const approx = (9801n * root2 * 10n ** BigInt(digits)) / (4n * s);
  const err = approx > pi ? approx - pi : pi - approx;
  const str = err.toString();
  return digits - (str.length - 1 + Math.log10(Number(str.slice(0, 15)) / 1e14));
}

export const verification: Verification = {
  lesson: 'math.calculus.ratio-root-tests',
  notes: {
    p1: '不用比值、根值判别法：通项（用对数算，免得上溢）在 n = 10⁶ 处不趋于 0 的判发散，其余看部分和每过一个数量级的增量（positiveSeriesConverges）。先拿 1/n²、1/n 检验判法。',
    p2: '两种办法各判一遍，结果要一样：一是同 p1，直接看通项和部分和（不用比值判别法）；二是取 n = 10⁵ 处相邻两项之比，和 1 比。',
    p3: '相邻两项之比按 1/n 外推，数值求出极限 ρ，每项多准 −lgρ 位，再除 17526200。另一种办法不用比值：大整数算出级数前 50、150 项给出的 π，和梅钦公式算的 π 比对，直接量出每多一项多准几位，两者相差不超过千分之一。',
    p4: '在 n = 2…1000 上直接比出 a_{n+1}/a_n 的最大值 q，再算 a₁ + a₂/(1 − q)；核对它不小于部分和。',
  },
  compute() {
    const conv = (logA: (n: number) => number) => {
      if (!(logA(1e6) < -20)) return false;
      // 项衰减得极快（如 2ⁿ/(2n)!）时，部分和加到第 10 项就已到机器精度，增量全是 0，直接判收敛
      const [s10, s1e6] = partialSums((n) => Math.exp(logA(n)), [10, 1e6]);
      if (Math.abs(s1e6 - s10) <= 1e-15 * Math.abs(s1e6)) return true;
      return positiveSeriesConverges((n) => Math.exp(logA(n))).converges;
    };
    if (!conv((n) => -2 * Math.log(n)) || conv((n) => -Math.log(n))) throw new Error('p1：判法在已知例子上判错');
    const options: ((n: number) => number)[] = [
      (n) => n * Math.LN2 - lgamma(2 * n + 1),
      (n) => 3 * Math.log(n) - n * Math.log(3),
      (n) => n * Math.LN2 - 2 * Math.log(n),
      (n) => n * Math.log(n / (n + 1)),
    ];
    const p1 = options.map((logA, i) => (conv(logA) ? i + 1 : 0)).filter((i) => i > 0);

    // 赏金 b_n 的对数；第 n 次停下的机会是 (1/6)(5/6)^(n−1)
    const payoffs: ((n: number) => number)[] = [
      (n) => (n - 1) * Math.LN2,
      (n) => (n - 1) * Math.log(3),
      (n) => 2 * Math.log(n),
      (n) => (n - 1) * Math.log(5 / 4),
      (n) => 3 * Math.log(n),
    ];
    const logTerm = (b: (n: number) => number) => (n: number) => -Math.log(6) + (n - 1) * Math.log(5 / 6) + b(n);
    const p2 = payoffs.map((b, i) => (conv(logTerm(b)) ? i + 1 : 0)).filter((i) => i > 0);
    const p2ByRatio = payoffs
      .map((b, i) => {
        // 直接取 n = 10⁵ 处的比值：离极限不到 10⁻⁴，离 1 至少有 0.04，分得清
        const rho = Math.exp(logTerm(b)(1e5 + 1) - logTerm(b)(1e5));
        if (Math.abs(rho - 1) < 0.01) throw new Error('p2：比值太接近 1，判不准');
        return rho < 1 ? i + 1 : 0;
      })
      .filter((i) => i > 0);
    if (p2.join() !== p2ByRatio.join()) throw new Error('p2：两种办法判得不一样');

    // 先不带 396^(4n)，求出阶乘和一次式那一部分的比在 h = 1/n → 0 时的极限，再除以 396⁴，免得极限太接近 0
    const r3 = extrapolate((h) => {
      const n = 1 / h;
      return ((4 * n + 1) * (4 * n + 2) * (4 * n + 3) * (4 * n + 4) * (1103 + 26390 * (n + 1))) / ((n + 1) ** 4 * (1103 + 26390 * n));
    });
    if (!r3.converged) throw new Error('p3：比值的极限没算出来');
    const perTerm = -Math.log10(r3.value / 396 ** 4);
    const p3 = 17526200 / perTerm / 1e4;
    const pi = machinPi(1400);
    const measured = (ramanujanDigits(150, 1400, pi) - ramanujanDigits(50, 1400, pi)) / 100;
    if (Math.abs(measured / perTerm - 1) > 1e-3) throw new Error(`p3：直接量出每项多准 ${measured} 位，和比值算的 ${perTerm} 对不上`);

    const a = (n: number) => n / 2 ** n;
    let q = 0;
    for (let n = 2; n <= 1000; n++) q = Math.max(q, a(n + 1) / a(n));
    const p4 = a(1) + a(2) / (1 - q);
    let s = 0;
    for (let n = 1; n <= 1000; n++) s += a(n);
    if (!(p4 >= s)) throw new Error('p4：上界比级数的和还小');
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
