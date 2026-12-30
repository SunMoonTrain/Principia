// 独立验算 math.number-theory.transcendental-numbers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 数值题用两种不同的办法算，两种结果不一样就抛错。
// 单独运行：npx tsx tools/verify/math.number-theory.transcendental-numbers.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 整数系数多项式，第 k 项是 x^k 的系数。 */
type Poly = bigint[];

function must(ok: boolean, message: string): void {
  if (!ok) throw new Error(message);
}

const SCALE = 10n ** 60n;

/** e 乘 10^60，由 1/k! 逐项相加。 */
function scaledE(): bigint {
  let term = SCALE;
  let sum = 0n;
  for (let k = 1n; term > 0n; k++) {
    sum += term;
    term /= k;
  }
  return sum;
}

function multiply(a: Poly, b: Poly): Poly {
  const out: Poly = Array.from({ length: a.length + b.length - 1 }, () => 0n);
  a.forEach((x, i) => {
    b.forEach((y, j) => {
      out[i + j] = (out[i + j] ?? 0n) + x * y;
    });
  });
  return out;
}

function evaluate(p: Poly, x: bigint): bigint {
  return p.reduceRight((acc, c) => acc * x + c, 0n);
}

function derivative(p: Poly): Poly {
  return p.slice(1).map((c, i) => c * BigInt(i + 1));
}

/** x³(x-1)³(x-2)³ 的系数，还没有除以 3!。 */
function numerator(): Poly {
  const root: Poly = multiply(multiply([0n, 1n], [-1n, 1n]), [-2n, 1n]);
  return multiply(multiply(root, root), root);
}

/** 办法一：一次次求导，把各阶导数在 x 的值加起来。 */
function sumOfDerivatives(x: bigint): bigint {
  let total = 0n;
  for (let p = numerator(); p.length > 0; p = derivative(p)) total += evaluate(p, x);
  return total;
}

/** 办法二：在 x = j 处展开成 t 的多项式，t^k 换成 k!（等于对 f(j+t)e^{-t} 从 0 积到无穷）。 */
function byFactorials(j: bigint): bigint {
  let shifted: Poly = [0n];
  for (const c of numerator().reverse()) {
    shifted = multiply(shifted, [j, 1n]);
    shifted[0] = (shifted[0] ?? 0n) + c;
  }
  let factorial = 1n;
  let total = 0n;
  shifted.forEach((c, k) => {
    if (k > 0) factorial *= BigInt(k);
    total += c * factorial;
  });
  return total;
}

/** 判断一个假设的圆周率 num/den：半径 1 的圆，按它作出的正方形，面积和真的 π 差多少。 */
function squareError(num: number, den: number): number {
  const side = Math.sqrt(num / den);
  return side * side - Math.PI;
}

/** 假如 π = num/den：上界 2M^n/n! 小于 1 的最小的 n。大整数和对数各算一遍，再核以后不回到 1 以上。 */
function firstBelowOne(num: number, den: number): number {
  const top = num * num;
  const bottom = 4 * den;
  const peak = top / bottom;
  for (let i = 0; i <= 1000; i++) {
    const x = (i * num) / (1000 * den);
    must(x * (num - den * x) <= peak + 1e-9, 'p3：找到比 M 大的点');
  }
  const below: number[] = [];
  let up = 2n;
  let down = 1n;
  let logBound = Math.log(2);
  for (let n = 1; n <= 200; n++) {
    up *= BigInt(top);
    down *= BigInt(bottom) * BigInt(n);
    logBound += Math.log(peak / n);
    must(up < down === logBound < 0, 'p3：两种办法比出的大小不同');
    if (up < down) below.push(n);
  }
  const first = below[0] ?? 0;
  must(below.length === 200 - first + 1, 'p3：上界后来又回到 1 以上');
  return first;
}

/** 由部分商递推出各个渐近分数的分子、分母。 */
function convergents(quotients: bigint[]): [bigint, bigint][] {
  let [p1, q1, p0, q0] = [1n, 0n, 0n, 1n];
  return quotients.map((a) => {
    [p1, q1, p0, q0] = [a * p1 + p0, a * q1 + q0, p1, q1];
    return [p1, q1];
  });
}

/** 把 num/den 展开成连分数，只取前 count 项。 */
function expand(num: bigint, den: bigint, count: number): bigint[] {
  const out: bigint[] = [];
  while (out.length < count && den !== 0n) {
    out.push(num / den);
    [num, den] = [den, num % den];
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.number-theory.transcendental-numbers',
  notes: {
    p1:
      '假如 e = a/b，18089e − 49171 是分母为 b 的非零分数，绝对值不小于 1/b。又小于 1/q_14，所以 b > q_14。' +
      'q_14 一边由题面给的部分商递推，一边由 e 的 60 位小数展开连分数得到。顺带核了题面的分数、上界和不判分那一问的 −1。',
    p2:
      'A：两句话各解出一个 π（16/5 和 4）。B：3.2 是有理数，开一次平方，作得出。C：√2 是无理数而作得出，光凭无理推不出。' +
      'D：正方形的面积就是所换的有理数 q，π 无理所以 q ≠ π；用 22/7、355/113、16/5、4 试过都不等。' +
      'E：2 的四次方根作得出，却不是整系数二次方程的根（1、2^(1/4)、2^(1/2) 在有理数上线性无关，再用小系数搜一遍）。',
    p3: '两个分数各算一次：上界写成分数，用大整数从 n = 1 逐个比；再用对数算一遍。同时核最大值 M 和 n 更大时上界不再回到 1 以上。',
    p4: '一边逐次求导相加，一边在 x = j 处展开、把 t^k 换成 k!。再核两个比值接近 e、e²，并核 21444e² 最近的整数是 158451。',
  },
  compute() {
    // p1
    const e = scaledE();
    must((e * 10n ** 9n) / SCALE === 2718281828n, 'p1：题面抄的小数不对');
    const cyclic = (271801n * SCALE) / 99990n;
    must((cyclic * 10n ** 17n) / SCALE === 271828182818281828n, 'p1：循环小数化成的分数不对');
    const given = [2n, 1n, 2n, 1n, 1n, 4n, 1n, 1n, 6n, 1n, 1n, 8n, 1n, 1n, 10n];
    const byRule = convergents(given);
    const byDigits = convergents(expand(e, SCALE, 15));
    const [p13 = 0n, q13 = 0n] = byRule[13] ?? [];
    must(p13 === 49171n && q13 === 18089n, 'p1：第 13 个渐近分数不对');
    const next = byRule[14]?.[1] ?? 0n;
    must(next === byDigits[14]?.[1], 'p1：两种办法得到的下一个分母不同');
    const gap = 18089n * e - 49171n * SCALE;
    must(gap !== 0n && -gap * next < SCALE && gap < 0n, 'p1：误差的上界不成立');
    must(18089n * 271801n - 49171n * 99990n === -1n, 'p1：两个分数不是紧挨着的');

    // p2
    const first = 1 / (5 / 4 / 4);
    const second = 4; // πr² = (2πr/4)²，即 π = π²/4
    must(Math.abs(second - (second * second) / 4) < 1e-12, 'p2：第二句解错');
    const rationals: [number, number][] = [[22, 7], [355, 113], [16, 5], [4, 1], [25, 8]];
    // a√2 + b·2^(1/4) + c = 0 只有零解：小系数逐个试
    const root = Math.sqrt(Math.sqrt(2));
    let fourthRootIsNotQuadratic = true;
    for (let a = -40; a <= 40; a++) {
      for (let b = -40; b <= 40; b++) {
        const c = -(a * root * root + b * root);
        if ((a !== 0 || b !== 0) && Math.abs(c - Math.round(c)) < 1e-9) fourthRootIsNotQuadratic = false;
      }
    }
    const truths = [
      first === second, // A
      Number.isInteger(first * 5), // B：3.2 是有理数，√3.2 只多开一次平方
      false, // C：√2 无理而作得出，所以只凭「无理」推不出作不出
      rationals.every(([p, q]) => Math.abs(squareError(p, q)) > 1e-9), // D
      !fourthRootIsNotQuadratic, // E：2 的四次方根作得出，又不是二次方程的根，就是反例
    ];

    // p3
    const lies = [firstBelowOne(25, 8), firstBelowOne(22, 7)];

    // p4
    const values = [0n, 1n, 2n].map((j) => {
      const one = sumOfDerivatives(j);
      must(one === byFactorials(j) && one % 6n === 0n, 'p4：两种办法算的不一样');
      return Number(one / 6n);
    });
    const [f0 = 0, f1 = 0, f2 = 0] = values;
    must(Math.abs(f1 / f0 - Math.E) < 1e-6 && Math.abs(f2 / f0 - Math.E ** 2) < 1e-6, 'p4：比值离 e、e² 太远');
    must(Math.round(21444 * Math.E) === 58291 && Math.round(21444 * Math.E ** 2) === 158451, 'p4：最近的整数不对');

    return {
      p1: { type: 'number', value: Number(next) },
      p2: { type: 'choice', value: truths.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: lies },
      p4: { type: 'tuple', value: values },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
