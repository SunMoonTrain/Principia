// 独立验算 math.number-theory.periodic-continued-fractions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解的定理：佩尔方程的解一律逐个 y 试，门牌逐条街试，小数位用大整数开方算。
// 单独运行：npx tsx tools/verify/math.number-theory.periodic-continued-fractions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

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

/** x² − d·y² = 1 的正整数解，y 从 1 试到 limit，从小到大排。数都小于 2^53。 */
function pellByTrial(d: number, limit: number): [number, number][] {
  const out: [number, number][] = [];
  for (let y = 1; y <= limit; y++) {
    const target = d * y * y + 1;
    if (!Number.isSafeInteger(target)) throw new Error('逐个试的数超出安全整数');
    const x = Math.round(Math.sqrt(target));
    if (x * x === target) out.push([x, y]);
  }
  return out;
}

/** 由部分商从最里层往外收，算 [a0; a1, …] 的近似值，用来核题面给的展开式。 */
function valueOf(head: number, period: readonly number[]): number {
  let v = Infinity;
  for (let r = 0; r < 8; r++) for (const a of [...period].reverse()) v = a + 1 / v;
  return head + 1 / v;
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

/** (8 + 3√7)^n 的小数点后开头接连有几个 9。 */
function leadingNines(n: number): number {
  // 直接展开成 a + b√7，再把 b√7 = √(7b²) 算到小数点后 60 位
  let a = 1n;
  let b = 0n;
  for (let i = 0; i < n; i++) [a, b] = [8n * a + 21n * b, 3n * a + 8n * b];
  const scale = 10n ** 60n;
  const fraction = (a * scale + isqrt(7n * b * b * scale * scale)) % scale;
  return (/^9*/.exec(fraction.toString().padStart(60, '0')) ?? [''])[0].length;
}

export const verification: Verification = {
  lesson: 'math.number-theory.periodic-continued-fractions',
  notes: {
    p1: '第一个数直接代入；第二个数让 y 从 1 试到 780，数 x² − 3y² = 1 的解，看 (1351, 780) 排第几。顺带核题面的两个不等号。',
    p2:
      '五个 d 各让 y 从 1 起逐个试，试到第一组解为止（不用连分数），比最小的 y。' +
      '题面给的五个展开式另从最里层往外收，和 √d 比，确认没有抄错。',
    p3: '50 到 500 家的街逐条试，每条街逐家累加左右两边，确认两问都恰好只有一组。',
    p4: '展开成 a + b√7，把 √(7b²) 用大整数开方算到小数点后 60 位，数开头的 9；并核题面给的十位整数。',
  },
  compute() {
    // p1
    if (!(265 * 265 < 3 * 153 * 153 && 1351 * 1351 > 3 * 780 * 780)) throw new Error('p1：题面的不等号不对');
    const threes = pellByTrial(3, 780);
    const rank = threes.findIndex(([x, y]) => x === 1351 && y === 780) + 1;
    if (rank === 0) throw new Error('p1：(1351, 780) 不是解');

    // p2
    const options: { d: number; head: number; period: number[] }[] = [
      { d: 124, head: 11, period: [7, 2, 1, 1, 1, 3, 1, 4, 1, 3, 1, 1, 1, 2, 7, 22] },
      { d: 118, head: 10, period: [1, 6, 3, 2, 10, 2, 3, 6, 1, 20] },
      { d: 116, head: 10, period: [1, 3, 2, 1, 4, 1, 2, 3, 1, 20] },
      { d: 114, head: 10, period: [1, 2, 10, 2, 1, 20] },
      { d: 106, head: 10, period: [3, 2, 1, 1, 1, 1, 2, 3, 20] },
    ];
    const smallest = options.map(({ d, head, period }) => {
      if (Math.abs(valueOf(head, period) - Math.sqrt(d)) > 1e-13) throw new Error(`p2：√${d} 的展开式不对`);
      for (let limit = 1000; limit <= 8_000_000; limit *= 20) {
        const first = pellByTrial(d, limit)[0];
        if (first !== undefined) return first[1];
      }
      throw new Error(`p2：d = ${d} 没有试到解`);
    });
    const largest = smallest.indexOf(Math.max(...smallest)) + 1;

    // p3
    const plain = balancedHouses((i) => i);
    const odd = balancedHouses((i) => 2 * i - 1);
    if (plain.length !== 1 || odd.length !== 1) throw new Error('p3：不是恰好一组');

    // p4
    let a = 1n;
    let b = 0n;
    for (let i = 0; i < 8; i++) [a, b] = [8n * a + 21n * b, 3n * a + 8n * b];
    // 屏幕显示十位：四舍五入到整数
    if ((2n * a + isqrt(28n * b * b) + 1n) / 2n !== 4162056194n) throw new Error('p4：题面的十位整数不对');

    return {
      p1: { type: 'tuple', value: [265 * 265 - 3 * 153 * 153, rank] },
      p2: { type: 'choice', value: [largest] },
      p3: { type: 'tuple', value: [...plain.flat(), ...odd.flat()] },
      p4: { type: 'tuple', value: [leadingNines(8), leadingNines(20)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
