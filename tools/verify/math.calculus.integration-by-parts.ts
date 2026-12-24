// 独立验算 math.calculus.integration-by-parts 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.integration-by-parts.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate, integrateToInfinity } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.integration-by-parts',
  notes: {
    p1: '直接数值积分 ∫₀¹ x·e^(2x) dx，不分部。',
    p2: '直接数值积分 ∫₁^e ln x / x² dx。',
    p3: '直接数值积分 ∫₀^(π/2) x² cos x dx。',
    p4: '直接数值积分 ∫₀¹ (x ln x)²/2 dx（x = 0 处取 0），不分部；再令 x = e^{−s} 化成 ½∫₀^∞ s²e^{−3s} ds 数值积分核对；最后确认 ∫₀¹ x^x dx 和 1 − 1/2² + 1/3³ − 1/4⁴ + … 一致。',
  },
  compute() {
    const p4 = integrate((x) => (x > 0 ? (x * Math.log(x)) ** 2 / 2 : 0), 0, 1);
    const viaExp = integrateToInfinity((s) => (s * s * Math.exp(-3 * s)) / 2, 0);
    if (Math.abs(p4 - viaExp) > 1e-9) throw new Error(`p4：直接积分 ${p4} 和换元后 ${viaExp} 不一致`);
    const whole = integrate((x) => (x > 0 ? x ** x : 1), 0, 1);
    let series = 0;
    for (let n = 1; n <= 15; n++) series += (-1) ** (n - 1) / n ** n;
    if (Math.abs(whole - series) > 1e-9) throw new Error(`p4：∫x^x = ${whole} 和级数 ${series} 不一致`);

    return {
      p1: { type: 'number', value: integrate((x) => x * Math.exp(2 * x), 0, 1) },
      p2: { type: 'number', value: integrate((x) => Math.log(x) / (x * x), 1, Math.E) },
      p3: { type: 'number', value: integrate((x) => x * x * Math.cos(x), 0, Math.PI / 2) },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
