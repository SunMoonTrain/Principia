// 独立验算 math.number-theory.periodic-continued-fractions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 每道题用两种不同的办法算，两种结果不一样就抛错。
// 单独运行：npx tsx tools/verify/math.number-theory.periodic-continued-fractions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pair = [bigint, bigint];

/** 整数平方根，向下取整（牛顿法）。 */
function isqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = 1n << BigInt((n.toString(2).length + 1) >> 1);
  for (;;) {
    const y = (x + n / x) >> 1n;
    if (y >= x) return x;
    x = y;
  }
}

function gcd(a: bigint, b: bigint): bigint {
  return b === 0n ? a : gcd(b, a % b);
}

function must(ok: boolean, message: string): void {
  if (!ok) throw new Error(message);
}

/** 只用整数展开 √d，走完一个循环节：部分商和各个渐近分数（不含末项 2a₀ 之后的）。 */
function expandSqrt(d: bigint): { head: bigint; period: bigint[]; convergents: Pair[] } {
  const head = isqrt(d);
  let m = 0n;
  let q = 1n;
  let a = head;
  let before: Pair = [1n, 0n];
  let now: Pair = [head, 1n];
  const period: bigint[] = [];
  const convergents: Pair[] = [];
  do {
    convergents.push(now);
    m = a * q - m;
    q = (d - m * m) / q;
    a = (head + m) / q;
    period.push(a);
    [before, now] = [now, [a * now[0] + before[0], a * now[1] + before[1]]];
  } while (q !== 1n);
  return { head, period, convergents };
}

/** p1 第二问：分母 1 到 limit 逐个试，找比 √3 小、离 √3 最近的分数。比较只用整数。 */
function closestBelowSqrt3(limit: bigint): Pair {
  let best: Pair = [1n, 1n];
  for (let y = 1n; y <= limit; y++) {
    const x = isqrt(3n * y * y);
    if (x * best[1] > best[0] * y) best = [x, y];
  }
  const g = gcd(best[0], best[1]);
  return [best[0] / g, best[1] / g];
}

/** 门牌依次是 label(1), label(2), … 的一侧，50 到 500 家，左右两边和相等的 [门牌, 家数]。 */
function balancedHouses(label: (i: number) => number): [number, number][] {
  const out: [number, number][] = [];
  for (let n = 50; n <= 500; n++) {
    let total = 0;
    for (let i = 1; i <= n; i++) total += label(i);
    let left = 0;
    for (let i = 1; i <= n; i++) {
      if (left === total - left - label(i)) out.push([label(i), n]);
      left += label(i);
    }
  }
  return out;
}

/** (a + b√d)^n 展开成 x + y√d。 */
function power(a: bigint, b: bigint, d: bigint, n: number): Pair {
  let x = 1n;
  let y = 0n;
  for (let i = 0; i < n; i++) [x, y] = [a * x + d * b * y, b * x + a * y];
  return [x, y];
}

const SCALE = 10n ** 60n;

/** 办法一：x + y√d 算到小数点后 60 位（乘 10^60 的整数，√ 直接对 d·y² 开方）。 */
function viaExpansion([x, y]: Pair, d: bigint): bigint {
  return x * SCALE + isqrt(d * y * y * SCALE * SCALE);
}

/** 办法二：先把 √d 算到小数点后 120 位，再做 n 次定点乘法，最后截到 60 位。 */
function viaProduct(a: bigint, b: bigint, d: bigint, n: number): bigint {
  const fine = SCALE * SCALE;
  const base = a * fine + b * isqrt(d * fine * fine);
  let v = fine;
  for (let i = 0; i < n; i++) v = (v * base) / fine;
  return v / SCALE;
}

/** 十位屏幕上看到的是整数 shown 吗：四舍五入到十位有效数字以后，正好是它。 */
function screenShows(v: bigint, shown: bigint): boolean {
  const decimals = 10n - BigInt(shown.toString().length);
  const unit = SCALE / 10n ** decimals;
  return (v + unit / 2n) / unit === shown * 10n ** decimals;
}

function truth(a: bigint, b: bigint, d: bigint, n: number): bigint {
  const one = viaExpansion(power(a, b, d, n), d);
  const two = viaProduct(a, b, d, n);
  const gap = one > two ? one - two : two - one;
  must(gap < SCALE / 10n ** 40n, 'p4：两种办法算的小数对不上');
  return one;
}

export const verification: Verification = {
  lesson: 'math.number-theory.periodic-continued-fractions',
  notes: {
    p1:
      '第一个数直接代入。第二问让分母从 1 试到 780，只用整数比大小；' +
      '再从 1/1 起一次次乘 2 + √3，取分母不超过 780 的最后一个，两边一致。',
    p2:
      '第一问用大整数直接乘出来，再由循环节的项数的奇偶核一遍；题面的展开式和渐近分数由整数算法重算。' +
      '第二问的 y 一边由两个数平方得来，一边由走两个循环节的渐近分数得来，数位数。',
    p3: '50 到 500 家的街逐条试，每条街逐家累加左右两边；再由 √2 的渐近分数读一遍，两边一致。',
    p4:
      '真值一边展开成 x + y√d 再开方，一边用定点小数逐次相乘，都到小数点后 60 位；' +
      '数 9，和屏幕上的整数比大小，并核题面给的三个整数是十位屏幕上的样子。',
  },
  compute() {
    // p1
    must(265 * 265 < 3 * 153 * 153 && 1351 * 1351 > 3 * 780 * 780, 'p1：题面的不等号不对');
    must(1351 * 1351 - 3 * 780 * 780 === 1, 'p1：题面说上界得 1，不对');
    const below = closestBelowSqrt3(780n);
    let step: Pair = [1n, 1n];
    for (;;) {
      const next: Pair = [2n * step[0] + 3n * step[1], step[0] + 2n * step[1]];
      if (next[1] > 780n) break;
      step = next;
    }
    must(step[0] === below[0] && step[1] === below[1], 'p1：两种办法找到的分数不一样');
    const lower = 265 * 265 - 3 * 153 * 153;
    must(below[0] ** 2n - 3n * below[1] ** 2n === BigInt(lower), 'p1：题面说两个得数一样，不对');

    // p2
    const s = 126862368n;
    const t = 7170685n;
    const printed = [1, 2, 4, 11, 1, 1, 3, 2, 2, 3, 1, 1, 11, 4, 2, 1, 34];
    const { head, period, convergents } = expandSqrt(313n);
    must(head === 17n && period.join() === printed.join(), 'p2：题面的展开式不对');
    const last = convergents[convergents.length - 1];
    must(last !== undefined && last[0] === s && last[1] === t, 'p2：题面的渐近分数不对');
    const norm = s * s - 313n * t * t;
    must(norm === (printed.length % 2 === 0 ? 1n : -1n), 'p2：和周期的奇偶对不上');
    // 再走一遍循环节，读出头一个值是 1 的渐近分数
    let before: Pair = [1n, 0n];
    let now: Pair = [17n, 1n];
    for (let i = 0; now[0] * now[0] - 313n * now[1] * now[1] !== 1n; i++) {
      const a = BigInt(printed[i % printed.length] ?? 0);
      [before, now] = [now, [a * now[0] + before[0], a * now[1] + before[1]]];
    }
    must(now[1] === 2n * s * t, 'p2：两种办法算的 y 不一样');

    // p3
    const plain = balancedHouses((i) => i);
    const odd = balancedHouses((i) => 2 * i - 1);
    must(plain.length === 1 && odd.length === 1, 'p3：不是恰好一组');
    const read: { plain: [number, number][]; odd: [number, number][] } = { plain: [], odd: [] };
    for (let p = 1, q = 1; q < 2000; [p, q] = [p + 2 * q, p + q]) {
      if (p * p - 2 * q * q === 1) {
        const n = (p - 1) / 2;
        if (n >= 50 && n <= 500) read.plain.push([q / 2, n]);
      } else if (q >= 50 && q <= 500) read.odd.push([p, q]);
    }
    must(JSON.stringify([plain, odd]) === JSON.stringify([read.plain, read.odd]), 'p3：和渐近分数读出的不一样');

    // p4
    const eighth = truth(8n, 3n, 7n, 8);
    const ninth = truth(3n, 1n, 10n, 9);
    const tenth = truth(3n, 1n, 10n, 10);
    must(screenShows(eighth, 4162056194n), 'p4：第一个十位整数不对');
    must(screenShows(ninth, 12813606n) && screenShows(tenth, 78960998n), 'p4：后两个整数不对');
    const nines = (/^9*/.exec((eighth % SCALE).toString().padStart(60, '0')) ?? [''])[0].length;
    const side = (v: bigint, shown: bigint): number => (v > shown * SCALE ? 1 : -1);

    return {
      p1: { type: 'tuple', value: [lower, Number(below[0]), Number(below[1])] },
      p2: { type: 'tuple', value: [Number(norm), (2n * s * t).toString().length] },
      p3: { type: 'tuple', value: [...plain.flat(), ...odd.flat()] },
      p4: { type: 'tuple', value: [nines, side(ninth, 12813606n), side(tenth, 78960998n)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
