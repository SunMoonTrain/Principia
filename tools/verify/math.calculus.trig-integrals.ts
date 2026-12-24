// 独立验算 math.calculus.trig-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.trig-integrals.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.trig-integrals',
  notes: {
    p1: '直接数值积分 ∫₀^(π/2) sin³x cos²x dx，不凑微分。',
    p2: '数值积分 ∫ sin²x dx 在断开的 [0, π/6] 和整段 [0, π] 上的值，相除乘 100，不降幂。另一种办法：把半个周期切成 60 万份取中点，接通的那些份上 sin²x 的和除以全部的和，再用 1 减。',
    p3: '直接数值积分 ∫₀^(π/2) sin 3x cos x dx，不积化和差。',
    p4: '直接数值积分 ∫₀^(π/2) dx/(2 + sin x)，不用万能代换。',
  },
  compute() {
    const sin2 = (x: number) => Math.sin(x) ** 2;
    const p2 = (100 * integrate(sin2, 0, Math.PI / 6)) / integrate(sin2, 0, Math.PI);
    const N = 600000;
    let on = 0;
    let all = 0;
    for (let i = 0; i < N; i++) {
      const v = sin2(((i + 0.5) * Math.PI) / N);
      all += v;
      if (i >= N / 6) on += v;
    }
    if (Math.abs(100 * (1 - on / all) - p2) > 1e-7) throw new Error('p2：两种办法算的不一样');
    return {
      p1: { type: 'number', value: integrate((x) => Math.sin(x) ** 3 * Math.cos(x) ** 2, 0, Math.PI / 2) },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: integrate((x) => Math.sin(3 * x) * Math.cos(x), 0, Math.PI / 2) },
      p4: { type: 'number', value: integrate((x) => 1 / (2 + Math.sin(x)), 0, Math.PI / 2) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
