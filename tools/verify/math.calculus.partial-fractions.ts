// 独立验算 math.calculus.partial-fractions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.partial-fractions.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate, limitAt } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.partial-fractions',
  notes: {
    p1: '用大整数做长除法 1 ÷ 0.99950006，小数点后每四位一组，核对前五组是 5、19、65、211、665，读第六组。再不拆分，直接把 1/(1 − 5x + 6x²) 乘回去，用递推 c_n = 5c_{n−1} − 6c_{n−2} 算 x⁶ 的系数核对。',
    p2: '依次填 A、B：A = lim_{x→1} (x − 1)·f(x)，B = lim_{x→−1} (x + 1)·f(x)，用数值极限算；再在 7 个点上检查 f(x) = A/(x − 1) + B/(x + 1)。',
    p3: '直接数值积分 ∫₀¹ x³/(x² + 1) dx。',
    p4: '直接数值积分 ∫₀¹ dx/(x² + 2x + 2)。',
  },
  compute() {
    if (9998n * 9997n !== 99950006n) throw new Error('p1：0.9998 × 0.9997 不等于 0.99950006');
    const digits = ((10n ** 48n * 10n ** 8n) / 99950006n).toString(); // 1 后面跟 48 位小数
    if (digits.length !== 49 || digits[0] !== '1') throw new Error('p1：整数部分不是 1');
    const groups = Array.from({ length: 6 }, (_, i) => Number(digits.slice(1 + 4 * i, 5 + 4 * i)));
    if (groups.slice(0, 5).join() !== '5,19,65,211,665') throw new Error(`p1：前五组是 ${groups.slice(0, 5).join()}`);
    const c = [1, 5];
    for (let n = 2; n <= 6; n++) c.push(5 * c[n - 1] - 6 * c[n - 2]);
    const p1 = groups[5];
    if (c[6] !== p1) throw new Error(`p1：递推得 ${c[6]}，长除法得 ${p1}`);

    const f = (x: number) => (3 * x + 1) / ((x - 1) * (x + 1));
    const A = limitAt((x) => (x - 1) * f(x), 1);
    const B = limitAt((x) => (x + 1) * f(x), -1);
    if (A === null || B === null) throw new Error('p2：数值极限不存在');
    for (const x of [-3, -0.5, 0, 0.3, 2, 5, 10]) {
      if (Math.abs(f(x) - (A / (x - 1) + B / (x + 1))) > 1e-9 * Math.max(1, Math.abs(f(x)))) throw new Error(`p2：在 x = ${x} 处拆分不成立`);
    }

    const p3 = integrate((x) => x ** 3 / (x * x + 1), 0, 1);
    const p4 = integrate((x) => 1 / (x * x + 2 * x + 2), 0, 1);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: [A, B] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
