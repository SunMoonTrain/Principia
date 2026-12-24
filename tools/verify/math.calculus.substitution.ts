// 独立验算 math.calculus.substitution 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.substitution.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.substitution',
  notes: {
    p1: '办法一：直接数值积分 ∫₀^x₀ dx/cos x，x₀ = arcsin(4/5)。办法二：不用题面给的换元，令 s = sin x，化成 ∫₀^{4/5} ds/(1 − s²) = ½ln((1 + s)/(1 − s))，代入 s = 4/5。两个数相符才交出去。',
    p2: '直接数值积分 ∫₀¹ x/√(1 + x²) dx。',
    p3: '直接数值积分 ∫₁^e (ln x)²/x dx。',
    p4: '直接数值积分 ∫₀³ x/√(x + 1) dx。',
  },
  compute() {
    const s = 4 / 5;
    const direct = integrate((x) => 1 / Math.cos(x), 0, Math.asin(s));
    const bySine = Math.log((1 + s) / (1 - s)) / 2;
    if (Math.abs(direct - bySine) > 1e-9) throw new Error(`p1：直接积分得 ${direct}，令 s = sin x 得 ${bySine}`);

    return {
      p1: { type: 'number', value: direct },
      p2: { type: 'number', value: integrate((x) => x / Math.sqrt(1 + x * x), 0, 1) },
      p3: { type: 'number', value: integrate((x) => Math.log(x) ** 2 / x, 1, Math.E) },
      p4: { type: 'number', value: integrate((x) => x / Math.sqrt(x + 1), 0, 3) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
