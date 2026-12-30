// 独立验算 math.number-theory.continued-fractions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解的最佳逼近定理：一律逐个分母试，用整数（bigint）比大小，再用连分数另核一遍。
// 单独运行：npx tsx tools/verify/math.number-theory.continued-fractions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 辗转相除，得到 a/b（b > 0）的部分商。 */
function partialQuotients(a: bigint, b: bigint): bigint[] {
  const out: bigint[] = [];
  while (b !== 0n) {
    out.push(a / b);
    [a, b] = [b, a % b];
  }
  return out;
}

/** 从最里层往外收，算出前若干个部分商的值。不用递推公式。 */
function collapse(q: readonly bigint[]): [bigint, bigint] {
  let num = 1n;
  let den = 0n;
  for (const a of [...q].reverse()) [num, den] = [a * num + den, num];
  return [num, den];
}

/** n 个人里 x 个有效，百分数四舍五入到小数点后两位，乘 100 以后的整数。 */
function percentTimes100(x: number, n: number): number {
  return Math.floor((20000 * x + n) / (2 * n));
}

export const verification: Verification = {
  lesson: 'math.number-theory.continued-fractions',
  notes: {
    p1:
      '辗转相除得部分商，逐段从最里层往外收成分数（不用递推公式），挑出分子、分母都在 10 到 99 之间的，确认只有一个；' +
      '再用整数交叉相乘确认它比原来的比值小（题面说书里换成了「那个小分数」）。',
    p2:
      '人数 n 从 1 到 40、有效人数 x 从 0 到 n 逐个试，百分数按整数算法四舍五入到两位，看五个数哪几个出得来。',
    p3:
      '照题面 α = 0.58496250 算 |nα − m|，n 从 1 起逐个试，记下每次刷新纪录的 n。' +
      '「色育」的次数不照纪录猜，而是从 177147 出发真的一次次乘 2/3 或 4/3（收在 177147 的一半和它自己之间），' +
      '找前 60 次里和 176776 相差不到 5 的那一次（不取整算到底是 176777.48，书里差 1 多，多半是途中取整带来的）；它确实刷新纪录，下一个刷新纪录的就是第二个数，并确认它不超过 359（三百六十律连黄钟在内，共推 359 次）。另用双精度的 log₂(3/2) 重算一遍。',
    p4:
      '零头 = 365.24219/29.530589 − 12，化成整数的比。周期 n 从 1 到 390，每个 n 试离得最近的两个闰月数，' +
      '用整数交叉相乘比误差，取误差最小的一个，并确认它比 144/391 更近。' +
      '次小的误差（353 年 130 闰）约是它的两倍。' +
      '前两个数（多少年差一天）用两种办法：每年多补的月数乘月长再取倒数；n 年和 12n + m 个月各多少天，直接相减，再用 n 去除。两法要一致，四舍五入成整数。',
  },
  compute() {
    // p1
    const quotients = partialQuotients(71755875n, 61735500n);
    const twoDigit = quotients
      .map((_, i) => collapse(quotients.slice(0, i + 1)))
      .filter(([p, q]) => p >= 10n && p <= 99n && q >= 10n && q <= 99n);
    const found = twoDigit[0];
    if (twoDigit.length !== 1 || found === undefined) throw new Error('p1：两位数的渐近分数不是恰好一个');
    if (found[0] * 61735500n >= 71755875n * found[1]) throw new Error('p1：它不比原来的比值小');

    // p2
    const options = [5050, 3793, 3300, 9459, 9900];
    const p2: number[] = [];
    options.forEach((target, i) => {
      let possible = false;
      for (let n = 1; n <= 40; n++) {
        for (let x = 0; x <= n; x++) if (percentTimes100(x, n) === target) possible = true;
      }
      if (possible) p2.push(i + 1);
    });

    // p3
    const records = (alpha: number): number[] => {
      let best = 1;
      const out: number[] = [];
      for (let n = 1; n <= 400; n++) {
        const d = Math.abs(n * alpha - Math.round(n * alpha));
        if (d < best) {
          best = d;
          out.push(n);
        }
      }
      return out;
    };
    const rec = records(0.5849625);
    if (rec.join() !== records(Math.log2(1.5)).join()) throw new Error('p3：α 的末位影响了纪录');
    let seYu = 0;
    let length = 177147;
    for (let n = 1; n <= 60; n++) {
      // 升五度乘 2/3；短过黄钟的一半就改乘 4/3
      length = (length * 2) / 3;
      if (length * 2 <= 177147) length *= 2;
      if (seYu === 0 && Math.abs(length - 176776) < 5) seYu = n;
    }
    const at = rec.indexOf(seYu);
    const next = rec[at + 1];
    if (at < 0 || next === undefined) throw new Error('p3：律数 176776 那一次没有刷新纪录');
    if (next > 359) throw new Error('p3：下一次纪录不在三百六十律里');

    // p4：零头 = (36524219·10 − 12·29530589)/29530589
    const den = 29530589n;
    const num = 365242190n - 12n * den;
    // |m/n − num/den| 的分子，分母是 n·den；比误差时交叉相乘
    const gap = (m: bigint, n: bigint): bigint => {
      const d = m * den - n * num;
      return d < 0n ? -d : d;
    };
    let bestN = 1n;
    let bestM = 0n;
    for (let n = 1n; n < 391n; n++) {
      const low = (n * num) / den;
      for (const m of [low, low + 1n]) {
        if (gap(m, n) * bestN < gap(bestM, bestN) * n) {
          bestN = n;
          bestM = m;
        }
      }
    }
    if (gap(bestM, bestN) * 391n >= gap(144n, 391n) * bestN) throw new Error('p4：没有比 144/391 更近的');

    // 多少年差一天：办法一按每年差的月数，办法二按整个周期的天数（单位都是百万分之一天）
    const yearsPerDay = (m: number, n: number): number => {
      const byRate = 1 / (Math.abs(m / n - (365.24219 / 29.530589 - 12)) * 29.530589);
      const cycle = n * 365242190 - (12 * n + m) * 29530589;
      const byCycle = (n * 1e6) / Math.abs(cycle);
      if (Math.abs(byRate - byCycle) > 1e-3) throw new Error('p4：两种办法算的年数不一致');
      return Math.round(byCycle);
    };

    return {
      p1: { type: 'tuple', value: found.map(Number) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [seYu, next] },
      p4: { type: 'tuple', value: [yearsPerDay(7, 19), yearsPerDay(144, 391), Number(bestN), Number(bestM)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
