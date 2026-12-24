// 独立验算 math.analysis.limit-arithmetic 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.limit-arithmetic.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** Richardson 外推：a_n = L + c₁/n + c₂/n² + … 时，用 a(n₀)、a(2n₀)、a(4n₀)… 逐级消去 1/n 的各次项。 */
function richardson(a: (n: number) => number, n0 = 1000, levels = 5): number {
  let row = Array.from({ length: levels }, (_, i) => a(n0 * 2 ** i));
  for (let k = 1; k < levels; k++) {
    const f = 2 ** k;
    row = row.slice(1).map((v, i) => (f * v - row[i]) / (f - 1));
  }
  return row[0];
}

export const verification: Verification = {
  lesson: 'math.analysis.limit-arithmetic',
  notes: {
    p1: '办法一：照规则一次一次地换，数喝到的瓶数。办法二：T_n = n + ⌊(n − 1)/2⌋。n ≤ 2000 时两者逐个相等，n = 10⁷ 时平均价格也对得上；极限取办法二在 n = 10¹² 处的值。',
    p2: '办法一：取三组满足条件的数列（各自收敛的、每一项都对调一次的、按 n 是不是平方数对调的），看每个选项在尾部的振幅是不是趋于 0。办法二：(a_n, b_n) 的聚集点只能是 (3, 7)、(7, 3)，式子在这两点的值相同才一定收敛。',
    p3: '逐项累加 1² + … + n² 再除以 n³（不用求和公式），对它做 Richardson 外推。',
    p4: '这个数列带振荡、不能外推：在 n = 10³、10⁶、10⁹、10¹² 处直接算，确认和上一个的差一路缩小，取最后一个。',
  },
  compute() {
    // p1 办法一：手里有 n 个空瓶，够 3 个就换一瓶，喝完又多一个空瓶
    const drink = (n: number): number => {
      let empty = n;
      let total = n;
      while (empty >= 3) {
        empty -= 2;
        total++;
      }
      return total;
    };
    // p1 办法二：换的次数是 (n − 1)/2 的整数部分
    const formula = (n: number): number => n + Math.floor((n - 1) / 2);
    for (let n = 1; n <= 2000; n++) if (drink(n) !== formula(n)) throw new Error('p1：两种办法结果不同');
    const p1 = (3 * 1e12) / formula(1e12);
    if (Math.abs((3 * 1e7) / drink(1e7) - p1) > 1e-6) throw new Error('p1：逐次换算出的平均价格对不上');

    // p2 办法一：满足 a + b → 10、ab → 21 的数列
    const swapAt = (swap: (n: number) => boolean) => (n: number): [number, number] =>
      swap(n) ? [7 - 1 / n, 3 + 2 / n] : [3 + 2 / n, 7 - 1 / n];
    const pairs = [swapAt(() => false), swapAt((n) => n % 2 === 0), swapAt((n) => Number.isInteger(Math.sqrt(n)))];
    const exprs: ((a: number, b: number) => number)[] = [
      (a) => a,
      (a, b) => a - b,
      (a, b) => Math.abs(a - b),
      (a, b) => a * a - b * b,
      (a, b) => a * a + b * b,
    ];
    const settles = (f: (n: number) => number): boolean => {
      let max = -Infinity;
      let min = Infinity;
      for (let n = 1e5; n <= 2e5; n++) [max, min] = [Math.max(max, f(n)), Math.min(min, f(n))];
      return max - min < 1e-2;
    };
    const p2 = exprs.flatMap((e, i) => (pairs.every((p) => settles((n) => e(...p(n)))) ? [i + 1] : []));
    // p2 办法二：在两个聚集点上的值相同
    const byCluster = exprs.flatMap((e, i) => (e(3, 7) === e(7, 3) ? [i + 1] : []));
    if (byCluster.join() !== p2.join()) throw new Error('p2：两种办法结果不同');

    // p3：(1² + 2² + … + n²)/n³
    const p3 = richardson((n) => {
      let s = 0;
      for (let k = 1; k <= n; k++) s += k * k;
      return s / n ** 3;
    });

    // p4：(n + sin n)/(2n + cos n)
    const a4 = (n: number): number => (n + Math.sin(n)) / (2 * n + Math.cos(n));
    const values = [1e3, 1e6, 1e9, 1e12].map(a4);
    const diffs = values.slice(1).map((v, i) => Math.abs(v - values[i]));
    if (!diffs.every((d, i) => i === 0 || d < diffs[i - 1] / 100)) throw new Error('p4 的数列看不出在收敛');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: values[values.length - 1] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
