// 独立验算 math.calculus.taylor-polynomial 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.taylor-polynomial.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect } from './math.calculus._calc.ts';
import { Jet } from './math.calculus._jet.ts';

export const verification: Verification = {
  lesson: 'math.calculus.taylor-polynomial',
  notes: {
    p1: '3233/181440 乘 9!（整数运算）；再造一个多项式，x⁹ 的系数取 3233/181440，用 Jet 求它在 0 处的九阶导数。题面前四个系数、解答里的 7936 用 Jet 求 sin x/cos x 的各阶导数核对。',
    p2: '用 Jet 求 ln x 在 1 处的 0–3 阶导数，按定义拼出 T₃，代入 x = 1.1。',
    p3: '二分法解 100r·ln2/(r − r²/2) = 72（ln2 取 0.6931，二阶多项式的系数用 Jet 求 ln(1 + x) 的导数得到）；再用一次方程的解 200(1 − 69.31/72) 核对。',
    p4: '用 Jet 求 e^{−x²} 在 0 处的六阶导数，除以 6!。',
  },
  compute() {
    const factorial9 = 2 * 3 * 4 * 5 * 6 * 7 * 8 * 9;
    const p1 = (3233 * factorial9) / 181440;
    let x9 = Jet.variable(0, 9);
    for (let k = 2; k <= 9; k++) x9 = x9.mul(Jet.variable(0, 9));
    const back = x9.mul(3233 / 181440).derivative(9);
    if (Math.abs(back - p1) > 1e-6) throw new Error(`p1：由系数求导得 ${back}，和 ${p1} 不一致`);
    const tan = Jet.variable(0, 9).sin().div(Jet.variable(0, 9).cos());
    const wanted: [number, number][] = [[1, 1], [3, 2], [5, 16], [7, 272], [9, 7936]];
    for (const [k, v] of wanted) if (Math.abs(tan.derivative(k) - v) > 1e-6 * v) throw new Error(`p1：tan x 的 ${k} 阶导数不是 ${v}`);

    const ln = Jet.variable(1, 3).log();
    const p2 = [0, 1, 2, 3].reduce((s, k) => s + (ln.derivative(k) / [1, 1, 2, 6][k]) * 0.1 ** k, 0);

    const log1p = Jet.variable(0, 2).add(1).log();
    const ln2 = 0.6931;
    const rule = (r: number) => (100 * r * ln2) / (log1p.derivative(1) * r + (log1p.derivative(2) / 2) * r * r) - 72;
    const p3 = 100 * bisect(rule, 0.001, 0.5);
    if (Math.abs(p3 - 200 * (1 - 69.31 / 72)) > 1e-8) throw new Error(`p3：二分法得 ${p3}，和解一次方程的结果不一致`);

    const x6 = Jet.variable(0, 6);
    const p4 = x6.mul(x6).neg().exp().derivative(6) / 720;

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
