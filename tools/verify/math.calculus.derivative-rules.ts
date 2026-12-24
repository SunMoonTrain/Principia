// 独立验算 math.calculus.derivative-rules 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.derivative-rules.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt, roundTo } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.derivative-rules',
  notes: {
    p1: '按定义外推差商在 x = 1 处的极限（不用求导公式）。',
    p2: '按定义外推差商在 x = 5 处的极限。',
    p3: '两种办法。一：取两条满足 A(120) = 7.5、A′(120) = −0.02 的平均油耗曲线，总油量 F = sA/100，按定义数值求 100F′(120)，两条一致。二：反过来设开到 120 km 时用油 9 升、此后瞬时油耗恒为 c，平均油耗是 100(9 + c(s − 120)/100)/s，数值求它在 120 处的导数，用二分法找使导数等于 −0.02 的 c。',
    p4: '切线和 y = x 平行或重合，即导数为 1：在 [−5, 5] 上对「数值导数 − 1」求根（导数按定义外推）。',
  },
  compute() {
    const p1 = derivativeAt((x) => 2 * x ** 4 - 3 * x * x + 5 * x - 7, 1);
    const p2 = derivativeAt((x) => (x + 1) / (x - 1), 5);

    const averages: ((s: number) => number)[] = [
      (s) => 7.5 - 0.02 * (s - 120) + 0.001 * (s - 120) ** 2,
      (s) => 6.5 + Math.exp(-0.02 * (s - 120)),
    ];
    for (const A of averages) {
      const ok = Math.abs(A(120) - 7.5) < 1e-12 && Math.abs(derivativeAt(A, 120) + 0.02) < 1e-6;
      if (!ok) throw new Error('p3：平均油耗曲线不满足条件');
    }
    const instant = averages.map((A) => 100 * derivativeAt((s) => (s * A(s)) / 100, 120));
    if (Math.abs(instant[0]! - instant[1]!) > 1e-6) throw new Error('p3：两条曲线结果不一致');
    const p3 = instant[0]!;
    const slope = (c: number): number => derivativeAt((s) => (100 * (9 + (c * (s - 120)) / 100)) / s, 120);
    const inverse = bisect((c) => slope(c) + 0.02, 1, 7, 60);
    if (Math.abs(inverse - p3) > 1e-5) throw new Error('p3：两种办法不一致');

    const y = (x: number): number => x ** 3 - 2 * x * x + x;
    const p4 = rootsOf((x) => derivativeAt(y, x) - 1, -5, 5, 2001).map((r) => roundTo(r, 9));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'set', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
