// 独立验算 math.calculus.series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.series.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { positiveSeriesConverges, seriesSum } from './math.calculus._calc.ts';

/** 级数收敛与否：通项在 n = 10⁶ 处不趋于 0 的判发散；通项趋于 0 的（这几个选项里都是正项）看部分和的增量（positiveSeriesConverges）。 */
function converges(a: (n: number) => number): boolean {
  if (!(Math.abs(a(1e6)) < 1e-9 && Math.abs(a(1e6 + 1)) < 1e-9)) return false;
  return positiveSeriesConverges((n) => Math.abs(a(n))).converges;
}

export const verification: Verification = {
  lesson: 'math.calculus.series',
  notes: {
    p1: '两种办法。一：按题面的指数 4、5、8、9、12、13…… 一项一项加，不分组、不用求和公式。二：在十进制里倒着认：把候选的一位小数 0.1、0.2……0.9 逐个反复乘 2 取整数部分，写出前 40 位二进制，看哪一个的 1 正好落在题面的那些位上。',
    p2: '先拿 ∑1/n²（收敛）、∑1/n（发散）检验判法；四个选项：通项在 n = 10⁶ 处不趋于 0 的判发散，其余看部分和每过一个数量级的增量（positiveSeriesConverges）。',
    p3: '两种办法。一：照排法（两头 1/n，右下 = 上 − 左下）逐行排出三角形，核对题面印出的 5 行；球数按层累加，核对第 3 条斜线上的数总是球数倒数的 1/3，再把球数的倒数加到第 2000 行，和三角形里抵消剩下的 3(1/2 − b) 相比。二：通项 6/(n(n + 1)(n + 2)) 用 seriesSum 外推，和一相差小于 6/2000²。',
    p4: '通项写成 0.2ⁿ + 0.5ⁿ（免得 10ⁿ 上溢），部分和直接加（seriesSum）。',
  },
  compute() {
    const exponents = new Set<number>();
    for (let k = 4; k <= 60; k += 4) exponents.add(k).add(k + 1);
    let p1 = 0;
    for (const k of [...exponents].sort((a, b) => b - a)) p1 += 2 ** -k;
    /** d/10 的前 40 位二进制（用整数算，没有舍入）里，1 是不是正好落在题面的那些位上。 */
    const matches = (d: number): boolean => {
      let r = d;
      for (let k = 1; k <= 40; k++) {
        r *= 2;
        const bit = r >= 10;
        if (bit) r -= 10;
        if (bit !== exponents.has(k)) return false;
      }
      return true;
    };
    const tenths = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(matches);
    if (tenths.length !== 1 || Math.abs(tenths[0]! / 10 - p1) > 1e-12) throw new Error('p1：两种办法不一致');

    if (!converges((n) => 1 / (n * n)) || converges((n) => 1 / n)) throw new Error('p2：判法在已知例子上判错');
    const options: ((n: number) => number)[] = [
      (n) => 1.01 ** n,
      (n) => (2 / 3) ** n,
      (n) => n / (2 * n + 1),
      (n) => 1 / 2 ** n + 1 / 3 ** n,
    ];
    const p2 = options.map((a, i) => (converges(a) ? i + 1 : 0)).filter((i) => i > 0);

    // 只排每行最左边的 3 个数：row[0] = 1/n，往右依次由「上 = 左下 + 右下」解出。
    const printed = [[1], [1 / 2, 1 / 2], [1 / 3, 1 / 6, 1 / 3], [1 / 4, 1 / 12, 1 / 12], [1 / 5, 1 / 20, 1 / 30]];
    const rows = 2000;
    let row = [1];
    let direct = 0;
    let layer = 0;
    let balls = 0;
    let p3 = 0;
    for (let n = 1; n <= rows; n++) {
      if (n > 1) {
        const next = [1 / n];
        for (let j = 0; j < Math.min(row.length, 2); j++) next.push(row[j]! - next[j]!);
        row = next;
      }
      if (n <= 5 && row.some((x, j) => Math.abs(x - printed[n - 1]![j]!) > 1e-12)) throw new Error('p3：排出的三角形和题面不符');
      if (n >= 3) {
        layer += n - 2; // 这一层的三角形数
        balls += layer; // 堆 n − 2 层一共要的球
        if (n <= 6 && balls !== [1, 4, 10, 20][n - 3]) throw new Error('p3：球数和题面不符');
        if (Math.abs(row[2]! * 3 * balls - 1) > 1e-6) throw new Error('p3：斜线上的数不是球数倒数的三分之一');
        direct += 1 / balls;
        p3 = 3 * (1 / 2 - (1 / (n - 1) - 1 / n));
      }
    }
    const tail = seriesSum((n) => 6 / (n * (n + 1) * (n + 2)));
    if (Math.abs(p3 - direct) > 1e-9) throw new Error('p3：部分和对不上');
    if (!tail.converged || Math.abs(tail.value - direct) > 6 / rows ** 2) throw new Error('p3：两种办法不一致');
    const p4 = seriesSum((n) => 0.2 ** n + 0.5 ** n);
    if (!p4.converged) throw new Error('p4：部分和没有稳定');
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: tail.value },
      p4: { type: 'number', value: p4.value },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
