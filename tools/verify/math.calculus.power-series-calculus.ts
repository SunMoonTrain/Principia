// 独立验算 math.calculus.power-series-calculus 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.power-series-calculus.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { alternatingSum, integrate, partialSums, radiusOfConvergence, seriesSum } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.power-series-calculus',
  notes: {
    p1: '两种办法：把每年那一份折到开头，n/1.05ⁿ 逐项加起来；再不折算，直接一年一年记账，用二分找出 300 年里不透支的最小本金。两者要一致。',
    p2: '把 ∑xⁿ/n 的系数 1/n 逐项求导，得 ∑ b_m x^m，b_m = (m + 1)·1/(m + 1)；R 用 ln|b_m|/m 求（radiusOfConvergence），两端代进去看通项是否趋于 0。',
    p3: '两种办法：同号的两项合成一组，成为交错级数，用 alternatingSum 加速求和；另对 (1 + x²)/(1 + x⁴) 在 [0, 1] 上数值积分，不用题面给的原函数。两者要一致。',
    p4: '直接把级数加到第 60 项，不认出是 arctan。',
  },
  compute() {
    const p1 = seriesSum((n) => n / 1.05 ** n);
    if (!p1.converged) throw new Error('p1：部分和没有稳定');
    // 记账：先结息再取钱，看账上会不会变负。差一点本金，年年按 5% 放大，300 年就看得出够不够
    const survives = (start: number) => {
      let x = start;
      for (let n = 1; n <= 300; n++) {
        x = x * 1.05 - n;
        if (x < 0) return false;
      }
      return true;
    };
    let lo = 0;
    let hi = 1e6;
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if (survives(mid)) hi = mid;
      else lo = mid;
    }
    if (Math.abs(hi - p1.value) > 0.01) throw new Error(`p1：两种办法不一致：${hi}、${p1.value}`);

    const b = (m: number) => (m + 1) * (1 / (m + 1)); // 逐项求导后 x^m 的系数，m 从 0 起
    const R = radiusOfConvergence((m) => Math.log(b(m)));
    if (R === null || !Number.isFinite(R)) throw new Error('p2：收敛半径没算出来');
    const termToZero = (x: number) => Math.abs(b(1e6) * x ** 1e6) < 1e-3;
    const left = termToZero(-R);
    const right = termToZero(R);
    // 通项不趋于 0 的端点必发散；两端都不趋于 0，收敛域就是开区间
    if (left || right) throw new Error('p2：端点处通项趋于 0，要再细判');
    const p2 = [1];

    const p3 = alternatingSum((k) => 1 / (4 * k + 1) + 1 / (4 * k + 3));
    const p3b = integrate((x) => (1 + x * x) / (1 + x ** 4), 0, 1);
    if (Math.abs(p3 - p3b) > 1e-9) throw new Error(`p3：两种办法不一致：${p3}、${p3b}`);
    const p4 = partialSums((n) => (-1) ** n / ((2 * n + 1) * 3 ** n), [60], 0)[0];
    return {
      p1: { type: 'number', value: Math.round(p1.value * 1e6) / 1e6 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
