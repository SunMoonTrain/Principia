// 独立验算 math.calculus.special-limits 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.special-limits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { atInfinity, bisect, limitAt, oneSided } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.special-limits',
  notes: {
    p1: '在 0 的两侧外推 sin 5x/(2x) 的单侧极限。',
    p2: '换成 t = ±1/x，外推 (1 + 3/x)^x 在 x → +∞、x → −∞ 时的极限，两个方向一致（不用 e 的已知值，只按原式算幂）。',
    p3: '在 0 的两侧外推 (1 − cos 4x)/(x sin x) 的单侧极限。',
    p4: '两种办法。一：不取对数，令 t = 1/q，用二分法从 (q/(q + 1))^x = 1/2 解出 x/q，外推 t → 0⁺ 时的极限。二：q = 10⁶，从 1 起一张一张乘 q/(q + 1)，数到第几张降到 1/2 以下，张数除以 q；q = 39 时数出 28 张，和棣莫弗的一致。',
  },
  compute() {
    const p1 = limitAt((x) => Math.sin(5 * x) / (2 * x), 0)!;

    const f2 = (x: number): number => (1 + 3 / x) ** x;
    const plus = atInfinity(f2, 1);
    const minus = atInfinity(f2, -1);
    if (plus.kind !== 'finite' || minus.kind !== 'finite' || Math.abs(plus.value - minus.value) > 1e-6) throw new Error('p2：两个方向不一致');
    const p2 = plus.value;

    const p3 = limitAt((x) => (1 - Math.cos(4 * x)) / (x * Math.sin(x)), 0)!;
    const ticketsOverQ = (t: number): number => bisect((c) => (1 / (1 + t)) ** (c / t) - 0.5, 0, 2);
    const right = oneSided(ticketsOverQ, 0, 1);
    if (right.kind !== 'finite') throw new Error('p4：外推不收敛');
    const p4 = right.value;
    const ticketsNeeded = (q: number): number => {
      let miss = 1;
      let tickets = 0;
      while (miss > 0.5) {
        miss *= q / (q + 1);
        tickets++;
      }
      return tickets;
    };
    if (ticketsNeeded(39) !== 28) throw new Error('p4：1710 年的彩票不是 28 张');
    if (Math.abs(ticketsNeeded(1e6) / 1e6 - p4) > 1e-5) throw new Error('p4：两种办法不一致');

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
