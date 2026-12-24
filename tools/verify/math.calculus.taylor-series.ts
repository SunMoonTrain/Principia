// 独立验算 math.calculus.taylor-series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.taylor-series.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { lgamma, partialSums } from './math.calculus._calc.ts';
import { Jet } from './math.calculus._jet.ts';

export const verification: Verification = {
  lesson: 'math.calculus.taylor-series',
  notes: {
    p1: '两种办法：泰勒展开式算术（_jet.ts）算 sin 在 0 处各阶系数，乘 (π/2)ⁿ·3437.75，找和 16.095 差不到 0.005 的那一项；再照诗里的原数 16′05″41‴（60 进制）对一遍，用逐项乘 x²/((n+1)(n+2)) 的递推算。',
    p2: '四个级数在 x = 1.5 处各加 200、201 项，部分和稳定且等于函数值（差不到 10⁻¹⁰）的算成立。',
    p3: '直接把级数加到第 30 项（项用对数算），不认出是哪个函数。',
    p4: '直接把级数加到第 80 项，不认出是哪个函数。',
  },
  compute() {
    const c = Jet.variable(0, 15).sin().c;
    const hits = c.map((a, n) => [n, Math.abs(a) * (Math.PI / 2) ** n * 3437.75]).filter(([, v]) => Math.abs(v - 16.095) < 0.005);
    if (hits.length !== 1) throw new Error('p1：对得上的项不是恰好一个');
    const p1 = hits[0][0];
    // 另一种办法：递推，和诗里的 16′05″41‴ 比
    let term = 3437.75 * (Math.PI / 2);
    let n = 1;
    while (term > 16 + 5 / 60 + 41 / 3600 + 0.01) {
      term *= (Math.PI / 2) ** 2 / ((n + 1) * (n + 2));
      n += 2;
    }
    if (n !== p1 || Math.abs(term - (16 + 5 / 60 + 41 / 3600)) > 0.001) throw new Error('p1：两种办法不一致');

    const x = 1.5;
    const series: [(n: number) => number, number, number][] = [
      [(n) => Math.exp(n * Math.log(x) - lgamma(n + 1)), 0, Math.exp(x)],
      [(n) => (-1) ** n * Math.exp(2 * n * Math.log(x) - lgamma(2 * n + 1)), 0, Math.cos(x)],
      [(n) => ((-1) ** (n + 1) * x ** n) / n, 1, Math.log(1 + x)],
      [(n) => x ** n, 0, 1 / (1 - x)],
    ];
    const p2 = series
      .map(([t, n0, f], i) => {
        const [s1, s2] = partialSums(t, [n0 + 199, n0 + 200], n0);
        return Math.abs(s1 - f) < 1e-10 && Math.abs(s2 - f) < 1e-10 ? i + 1 : 0;
      })
      .filter((i) => i > 0);

    const p3 = partialSums((n) => (-1) ** n * Math.exp((2 * n + 1) * Math.log(Math.PI / 2) - lgamma(2 * n + 2)), [30], 0)[0];
    const p4 = partialSums((n) => 1 / (n * 2 ** n), [80])[0];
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
