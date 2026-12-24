// 独立验算 math.calculus.elementary-derivatives 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.elementary-derivatives.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt } from './math.calculus._calc.ts';

/** 凸函数在 [lo, hi] 上的最小值：三分法。 */
function convexMin(g: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let k = 0; k < 300; k++) {
    const m1 = a + (b - a) / 3;
    const m2 = b - (b - a) / 3;
    if (g(m1) < g(m2)) b = m2;
    else a = m1;
  }
  return g((a + b) / 2);
}

export const verification: Verification = {
  lesson: 'math.calculus.elementary-derivatives',
  notes: {
    p1: '两种办法。一、照题意估：正弦在 60° 和 0° 处的斜率按定义外推，两格合起来是 225 乘上斜率之比再乘 2。二、照表的做法直接算：3438 sin x 在两格上各增加多少，四舍五入到整数再相加（119 + 106）；顺便核对第一格是 225。',
    p2: '按定义外推 ∛(x²) 的差商在 x = 8 处的极限。',
    p3: '按定义外推 sin x/(1 + cos x) 的差商在 x = π/3 处的极限。',
    p4: '相切即 aˣ − x 的最小值恰为 0（aˣ − x 对 x 是凸的）：对每个 a 用三分法在 [−5, 30] 上求最小值，再对 a 在 [1.05, 2] 上二分，找最小值由负变正的那个 a。',
  },
  compute() {
    const estimate = (2 * 225 * derivativeAt(Math.sin, Math.PI / 3)) / derivativeAt(Math.sin, 0);
    const entry = (k: number): number => {
      const jya = (j: number): number => 3438 * Math.sin((j * 3.75 * Math.PI) / 180);
      return Math.round(jya(k) - jya(k - 1));
    };
    const p1 = Math.round(estimate);
    if (entry(1) !== 225 || entry(16) !== 119 || entry(17) !== 106) throw new Error('p1：和表里的数对不上');
    if (Math.abs(estimate - p1) > 1e-6 || entry(16) + entry(17) !== p1) throw new Error('p1：两种办法不一致');
    const p2 = derivativeAt((x) => Math.cbrt(x * x), 8);
    const p3 = derivativeAt((x) => Math.sin(x) / (1 + Math.cos(x)), Math.PI / 3);
    const gap = (a: number): number => convexMin((x) => a ** x - x, -5, 30);
    const p4 = bisect(gap, 1.05, 2);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
