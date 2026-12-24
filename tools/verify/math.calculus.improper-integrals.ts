// 独立验算 math.calculus.improper-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.improper-integrals.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { convergesByIncrements, integrateToInfinity, partialIntegrals } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.improper-integrals',
  notes: {
    p1: '把 [0, +∞) 换到 [0, 1) 上做 tanh-sinh 数值积分（integrateToInfinity），不用原函数；再每一分钟（1/60 小时）一段用中点相加，加到 40 小时，核对两者相差不到万分之一，得第一针收回的量。总量也用两种办法：由「打进去的 = 200 + 收回的」解出 S；再一针一针地算，每一针按比例缩小快慢、重新积分、累加 80 针，核对两者一致。',
    p2: '五种绳长各算 ∫₁^b dt/L，b = 10, 10², …, 10⁶，看增量每过一个数量级平均缩成几分之一（r）：r < 0.6 判收敛（convergesByIncrements），先拿已知的 x^(−3/2)、1/x 检验判法。判收敛的，再数值求 ∫₀^∞dt/L，核对它远小于 10⁵（到不了头）；判发散的，令 t = e^u，核对 u 很大时 t/L 不小于某个正数，积分迟早超过 10⁵。',
    p3: '数值积分 ∫₀^{+∞} x·e^(−x²) dx（integrateToInfinity）。',
    p4: '数值积分 ∫₁^{+∞} dx/(x(x + 1))（integrateToInfinity）。',
  },
  compute() {
    const rate = (t: number) => 168 * Math.exp(-1.4 * t);
    const firstBack = integrateToInfinity(rate, 0);
    let byMinute = 0;
    for (let i = 0; i < 40 * 60; i++) byMinute += rate((i + 0.5) / 60) / 60;
    if (Math.abs(byMinute / firstBack - 1) > 1e-4) throw new Error(`p1：逐分钟相加得 ${byMinute}，积分得 ${firstBack}`);
    const p1 = 200 / (1 - firstBack / 200);
    let dose = 200;
    let injected = 0;
    for (let shot = 0; shot < 80; shot++) {
      injected += dose;
      const scale = dose / 200;
      dose = integrateToInfinity((t) => scale * rate(t), 0);
    }
    if (Math.abs(injected / p1 - 1) > 1e-6) throw new Error(`p1：逐针相加得 ${injected}，解方程得 ${p1}`);

    const known: [string, (x: number) => number, boolean][] = [
      ['x^(-3/2)', (x) => x ** -1.5, true],
      ['1/x', (x) => 1 / x, false],
    ];
    for (const [name, f, want] of known) {
      if (convergesByIncrements(partialIntegrals(f, 1)).converges !== want) throw new Error(`p2：判法在已知例子 ${name} 上判错`);
    }
    const lengths: ((t: number) => number)[] = [
      (t) => 1 + t * t,
      (t) => (1 + t) * Math.sqrt(1 + t),
      (t) => 1 + 100 * t,
      (t) => 2 ** t,
      (t) => 1 + t + Math.sqrt(t),
    ];
    const p2 = lengths.flatMap((L, i) => {
      if (convergesByIncrements(partialIntegrals((t) => 1 / L(t), 1)).converges) {
        const total = integrateToInfinity((t) => 1 / L(t), 0);
        if (!(total < 10)) throw new Error(`p2：选项 ${i + 1} 的积分是 ${total}，要另外和 10⁵ 比`);
        return [];
      }
      for (let u = 5; u <= 300; u += 5) if (!(Math.exp(u) / L(Math.exp(u)) > 0.009)) throw new Error(`p2：选项 ${i + 1} 的 t/L 趋于 0`);
      return [i + 1];
    });

    const p3 = integrateToInfinity((x) => x * Math.exp(-x * x), 0);
    const p4 = integrateToInfinity((x) => 1 / (x * (x + 1)), 1);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
