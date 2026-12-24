// 独立验算 math.calculus.limit-laws 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.limit-laws.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, limitAt, oneSided } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.limit-laws',
  notes: {
    p1: '两种办法。一、用求根公式写出两个根，在 a → 0⁺ 时数值求单侧极限。二、不用公式，a = 10⁻¹ … 10⁻⁶ 时直接对 ax² + 2x − 3 二分找正根和负根，看正根是不是趋于 3/2、负根是不是一路往左无限变大。',
    p2: '两种办法。一、解 L = 2L² − 1，去掉负根。二、取三个满足线索的具体函数 cos x、ch 3x、常数 1，先在格点上核对 f(2x) = 2f(x)² − 1 和 0 附近为正，再数值求 0 处的极限。',
    p3: '在 5 的两侧外推 (√(x + 4) − 3)/(x − 5) 的单侧极限。',
    p4: '在 1 的两侧外推 1/(x − 1) − 2/(x² − 1) 的单侧极限（直接按原式算，不先通分）。',
  },
  compute() {
    // p1：选项依次是「两根在 3/2 合成一个」「趋于 0」「趋于 −3/2」「趋于 +∞」「趋于 −∞」
    const optionOf = (moving: 'to3/2' | 'to0' | 'to-3/2' | '+inf' | '-inf'): number => ['to3/2', 'to0', 'to-3/2', '+inf', '-inf'].indexOf(moving) + 1;
    const kept = oneSided((a) => (-1 + Math.sqrt(1 + 3 * a)) / a, 0, 1);
    const lost = oneSided((a) => (-1 - Math.sqrt(1 + 3 * a)) / a, 0, 1);
    if (kept.kind !== 'finite' || Math.abs(kept.value - 1.5) > 1e-6) throw new Error('p1：留下来的根不趋于 3/2');
    if (lost.kind !== 'infinite') throw new Error('p1：另一个根不是无穷大');
    const p1 = optionOf(lost.sign > 0 ? '+inf' : '-inf');
    const found = [1, 2, 3, 4, 5, 6].map((k) => {
      const a = 10 ** -k;
      const q = (x: number): number => a * x * x + 2 * x - 3;
      return { pos: bisect(q, 0, 2), neg: bisect(q, -4 / a, 0) };
    });
    const last = found[found.length - 1];
    const leftward = found.every((r, i) => i === 0 || r.neg < 5 * found[i - 1].neg) && last.neg < -1e6;
    if (Math.abs(last.pos - 1.5) > 1e-5 || !leftward || p1 !== optionOf('-inf')) throw new Error('p1：两种办法不一致');

    const roots = rootsOf((L) => 2 * L * L - 1 - L, -10.03, 10, 4001).filter((L) => L >= 0);
    if (roots.length !== 1) throw new Error('p2：不为负的 L 不是恰好一个');
    const fs2: ((x: number) => number)[] = [Math.cos, (x) => Math.cosh(3 * x), () => 1];
    for (const f of fs2) {
      for (let i = -300; i <= 300; i++) {
        const x = i / 100;
        const rhs = 2 * f(x) ** 2 - 1;
        if (Math.abs(f(2 * x) - rhs) > 1e-9 * Math.max(1, Math.abs(rhs))) throw new Error('p2：检验函数不满足第一条线索');
        if (Math.abs(x) < 1 && f(x) <= 0) throw new Error('p2：检验函数在 0 附近不是正的');
      }
      const L = limitAt(f, 0);
      if (L === null || Math.abs(L - roots[0]) > 1e-9) throw new Error('p2：两种办法不一致');
    }
    const p2 = roots[0];

    const p3 = limitAt((x) => (Math.sqrt(x + 4) - 3) / (x - 5), 5)!;
    const p4 = limitAt((x) => 1 / (x - 1) - 2 / (x * x - 1), 1)!;

    return {
      p1: { type: 'choice', value: [p1] },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
