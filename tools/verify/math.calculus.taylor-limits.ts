// 独立验算 math.calculus.taylor-limits 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.taylor-limits.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { atInfinity, extrapolate } from './math.calculus._calc.ts';
import { Jet } from './math.calculus._jet.ts';

export const verification: Verification = {
  lesson: 'math.calculus.taylor-limits',
  notes: {
    p1: '分子对 α 是一次的。办法一：在 x → 0 时外推 (sin x − x)/x³ 和 (tan x − x)/x³ 的值 s、t，由 αs + (1 − α)t = 0 解出 α；办法二：用 Jet 求 sin、tan（= sin/cos）在 0 处的三阶导数，令 α·sin‴ + (1 − α)·tan‴ = 0。最后确认按这个 α 掺出来的误差除以 x³ 随 x 缩小而趋于 0，各取一半时不趋于 0。',
    p2: '阶数：g(h)/g(h/2) 在 h = 1/64 处约等于 2^k，取最接近的整数 k；系数：g(h)/h^k 在 h → 0 时外推。g(x) = log1p(x²) − x²。',
    p3: '直接在 x → +∞ 时数值求极限（换成 t = 1/x → 0⁺，取值外推），ln(1 + 1/x) 用 log1p 算。',
    p4: '分子 x − a·sin x − b·cos x·sin x 对 (a, b) 是一次的；用 Jet 求它在 0 处的一阶、三阶导数，令两者为 0 解出 (a, b)；再数值确认 x = 10⁻²、10⁻³ 时分子除以 x³ 越来越接近 0（约按 x² 缩小）。',
  },
  compute() {
    const s1 = extrapolate((h) => (Math.sin(h) - h) / h ** 3, 0.2, 5).value;
    const t1 = extrapolate((h) => (Math.tan(h) - h) / h ** 3, 0.2, 5).value;
    const alpha = t1 / (t1 - s1);
    const x = Jet.variable(0, 3);
    const sin3 = x.sin().derivative(3);
    const tan3 = x.sin().mul(x.cos().pow(-1)).derivative(3);
    const viaJet = tan3 / (tan3 - sin3);
    if (Math.abs(alpha - viaJet) > 1e-5) throw new Error(`p1：外推 ${alpha} 和 Jet ${viaJet} 不一致`);
    const mixed = (a: number, h: number) => Math.abs(a * Math.sin(h) + (1 - a) * Math.tan(h) - h) / h ** 3;
    if (!(mixed(viaJet, 0.01) < 1e-4 && mixed(0.5, 0.01) > 0.05)) throw new Error('p1：掺出来的误差不是比 x³ 高阶');

    const g = (h: number) => Math.log1p(h * h) - h * h;
    const k = Math.round(Math.log2(g(1 / 64) / g(1 / 128)));
    const c = extrapolate((h) => g(h) / h ** k);
    if (!c.converged) throw new Error('p2：系数外推不收敛');

    const s3 = atInfinity((x) => x - x * x * Math.log1p(1 / x), 1);
    if (s3.kind !== 'finite') throw new Error('p3：极限不是有限数');

    const coeff = (a: number, b: number): [number, number] => {
      const t = Jet.variable(0, 3);
      const n = t.sub(t.sin().mul(a)).sub(t.cos().mul(t.sin()).mul(b));
      return [n.derivative(1), n.derivative(3)];
    };
    const k0 = coeff(0, 0);
    const ka = coeff(1, 0).map((v, i) => v - k0[i]);
    const kb = coeff(0, 1).map((v, i) => v - k0[i]);
    const det = ka[0] * kb[1] - ka[1] * kb[0];
    const a = (-k0[0] * kb[1] + k0[1] * kb[0]) / det;
    const b = (-ka[0] * k0[1] + ka[1] * k0[0]) / det;
    const ratio = (t: number) => Math.abs(t - (a + b * Math.cos(t)) * Math.sin(t)) / t ** 3;
    if (!(ratio(1e-2) < 1e-3 && ratio(1e-3) < ratio(1e-2) / 50)) throw new Error('p4：分子不是比 x³ 高阶的无穷小');

    return {
      p1: { type: 'number', value: viaJet },
      p2: { type: 'tuple', value: [c.value, k] },
      p3: { type: 'number', value: s3.value },
      p4: { type: 'tuple', value: [a, b] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
