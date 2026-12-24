// 独立验算 math.analysis.bernoulli-numbers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.bernoulli-numbers.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 有理数 [分子, 分母]，分母为正，已约分。 */
type Fraction = readonly [bigint, bigint];

const absolute = (a: bigint): bigint => (a < 0n ? -a : a);

function gcd(a: bigint, b: bigint): bigint {
  let x = absolute(a);
  let y = absolute(b);
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

function fraction(a: bigint, b = 1n): Fraction {
  if (b === 0n) throw new Error('分母是 0');
  const g = gcd(a, b) * (b < 0n ? -1n : 1n);
  return [a / g, b / g];
}

const add = (a: Fraction, b: Fraction): Fraction => fraction(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const multiply = (a: Fraction, b: Fraction): Fraction => fraction(a[0] * b[0], a[1] * b[1]);
const negate = (a: Fraction): Fraction => [-a[0], a[1]];
const equal = (a: Fraction, b: Fraction): boolean => a[0] === b[0] && a[1] === b[1];

/** 末尾多留几位再转成浮点数，分子、分母很大时也不溢出。 */
const toNumber = (a: Fraction): number => Number((a[0] * 10n ** 25n) / a[1]) / 1e25;

/**
 * 伯努利数。不用讲解里的递推式，用秋山—谷川算法：第一行是 1/(m+1)，
 * 每次 a[j−1] = j(a[j−1] − a[j])，每一行的头一个数就是 Bₙ（B₁ 取 +1/2，这里用不到它）。
 */
function bernoulliNumbers(max: number): Fraction[] {
  const row: Fraction[] = [];
  const result: Fraction[] = [];
  for (let m = 0; m <= max; m++) {
    row.push(fraction(1n, BigInt(m + 1)));
    for (let j = m; j >= 1; j--) row[j - 1] = multiply([BigInt(j), 1n], add(row[j - 1], negate(row[j])));
    result.push(row[0]);
  }
  return result;
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

export const verification: Verification = {
  lesson: 'math.analysis.bernoulli-numbers',
  notes: {
    p1: '把 1⁹ + … + n⁹ 直接加出来，减去印出的前五项，除以 n²；n = 1 到 30 得到的是同一个数，用大整数分数算。',
    p2:
      '照题面的判据逐个判：p 是大于 3 的素数，B₂ 到 B_{p−3} 都要在表里，分子都不被 p 整除。' +
      'm 有一个素因子 p 通过就能断定（xᵐ 是 x^(m/p) 的 p 次方），所以合数 2023 也照素因子查。' +
      '表里的数另用秋山—谷川算法核对。',
    p3:
      '把 n = 4 代进题面的等式，系数照题面一步步除、一步步乘，用分数解 B₈。' +
      '先照正确的除法解出 −1/30，确认等式抄得对；再把五次除法逐个颠倒，看哪一个报出 139/630，并核对只有一个。' +
      '不在选项里的 (2n−4)/6 也颠倒一次，确认报出的不是 139/630。',
    p4:
      '用秋山—谷川算法把 B₁₀₀ 真的算出来（大整数分数），读出最简分母和小数点后三位；' +
      '另核对它是负数、整数部分 79 位，以及加上那些素数的倒数以后是整数（k = 1 到 50 都查了）。',
  },
  compute() {
    const B = bernoulliNumbers(100);

    // p1
    const printed: readonly (readonly [Fraction, number])[] = [
      [fraction(1n, 10n), 10],
      [fraction(1n, 2n), 9],
      [fraction(3n, 4n), 8],
      [fraction(-7n, 10n), 6],
      [fraction(1n, 2n), 4],
    ];
    let sum = 0n;
    let last: Fraction | undefined;
    for (let n = 1n; n <= 30n; n++) {
      sum += n ** 9n;
      let rest: Fraction = [sum, 1n];
      for (const [coefficient, power] of printed) {
        rest = add(rest, negate(multiply(coefficient, [n ** BigInt(power), 1n])));
      }
      const value = fraction(rest[0], rest[1] * n * n);
      if (last && !equal(last, value)) throw new Error('p1：不同的 n 得到的系数不一样，前五项有错');
      last = value;
    }
    if (!last) throw new Error('p1：没有算出来');

    // p2
    const table = new Map<number, Fraction>([
      [2, fraction(1n, 6n)],
      [4, fraction(-1n, 30n)],
      [6, fraction(1n, 42n)],
      [8, fraction(-1n, 30n)],
      [10, fraction(5n, 66n)],
      [12, fraction(-691n, 2730n)],
      [14, fraction(7n, 6n)],
    ]);
    for (const [index, value] of table) if (!equal(value, B[index])) throw new Error('p2：表里的 B' + index + ' 不对');
    const p2: number[] = [];
    const passes = (p: number): boolean => {
      for (let k = 2; k <= p - 3; k += 2) {
        const value = table.get(k);
        if (!value || value[0] % BigInt(p) === 0n) return false;
      }
      return true;
    };
    [5, 17, 19, 2023, 691].forEach((m, i) => {
      for (let p = 5; p <= m; p++) {
        if (m % p === 0 && isPrime(p) && passes(p)) {
          p2.push(i + 1);
          return;
        }
      }
    });

    // p3
    // 依次是 (2n−1)/(2n+1)、2n/2、(2n−1)/3、(2n−2)/4、(2n−3)/5、(2n−4)/6；前五个就是选项 A 到 E。
    const divisions: readonly Fraction[] = [
      [7n, 9n],
      [8n, 2n],
      [7n, 3n],
      [6n, 4n],
      [5n, 5n],
      [4n, 6n],
    ];
    /** 第 flipped 次除法写反（−1 表示都没有写反）时解出的 B₈。 */
    const solveB8 = (flipped: number): Fraction => {
      const q = divisions.map(([a, b], k) => (k === flipped ? fraction(b, a) : fraction(a, b)));
      const c2 = q[1];
      const c4 = multiply(multiply(c2, q[2]), q[3]);
      const c6 = multiply(multiply(c4, q[4]), q[5]);
      const terms = [multiply(fraction(-1n, 2n), q[0]), multiply(B[2], c2), multiply(B[4], c4), multiply(B[6], c6)];
      return negate(terms.reduce(add));
    };
    if (!equal(solveB8(-1), B[8])) throw new Error('p3：照正确的除法解出的不是 B₈');
    const reported = fraction(139n, 630n);
    const matches = divisions.map((_, k) => k).filter((k) => equal(solveB8(k), reported));
    if (matches.length !== 1 || matches[0] > 4) throw new Error('p3：报出 139/630 的不是恰好一个选项');

    // p4
    for (let k = 1; k <= 50; k++) {
      let total = B[2 * k];
      for (let p = 2; p <= 2 * k + 1; p++) if (isPrime(p) && (2 * k) % (p - 1) === 0) total = add(total, fraction(1n, BigInt(p)));
      if (total[1] !== 1n) throw new Error('p4：k = ' + k + ' 时加上素数的倒数不是整数');
    }
    const [numerator, denominator] = B[100];
    if (numerator >= 0n) throw new Error('p4：B₁₀₀ 不是负数');
    const whole = -numerator / denominator;
    if (whole.toString().length !== 79) throw new Error('p4：整数部分不是 79 位');
    const digits = ((-numerator % denominator) * 1000n) / denominator;

    return {
      p1: { type: 'number', value: toNumber(last) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: [matches[0] + 1] },
      p4: { type: 'tuple', value: [Number(denominator), Number(digits)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
