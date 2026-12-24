// 独立验算 math.analysis.fourier-series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.fourier-series.ts
// 系数按讲解里的定义：aₙ = (1/L)∫_{−L}^{L} f(t) cos(nπt/L) dt（L = π 时就是 (1/π)∫ f cos nx），级数的常数项是 a₀/2。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, grid } from './math.analysis._numeric.ts';

/** 周期 2L 的余弦系数 aₙ，分段高斯-勒让德求积；breaks 是被积函数不光滑的点（分段时加进去）。 */
function cosCoefficient(f: (t: number) => number, L: number, n: number, breaks: number[] = []): number {
  const pts = [...new Set([...grid(-L, L, 8 * (n + 2)), ...breaks])].sort((p, q) => p - q);
  return gaussLegendre((t) => f(t) * Math.cos((n * Math.PI * t) / L), pts) / L;
}

export const verification: Verification = {
  lesson: 'math.analysis.fourier-series',
  notes: {
    p1: '读数多出 (1/π)∫ u(x) cos 7x dx。办法一：分段高斯-勒让德求积。办法二：用 cos ax cos bx、sin ax cos bx 的原函数写出闭式。小于 10⁻⁹ 的算不影响，两种办法要一致。',
    p2: '办法一：aₙ（n = 1…30）按定义求积，找第一个绝对值超过 10⁻⁹ 的。办法二：f 是次数不超过 10 的三角多项式，在一个周期的 64 个等分点上求和，得到同样的系数。',
    p3: '按讲解的定义 aₙ = (1/π)∫ f cos nx dx，分段高斯-勒让德求积，在 x = 0（|x| 的尖点）处分段。',
    p4: '周期 2L = 2，aₙ = ∫_{−1}^{1} f(t) cos(nπt) dt，求积同上。',
  },
  compute() {
    const P = Math.PI;
    // p1：混进来的 u 让读数变多少
    const noises: [(x: number) => number, number[], number][] = [
      [(x) => 0.1 * Math.cos(6.5 * x), [], (0.1 / P) * (Math.sin(0.5 * P) / 0.5 + Math.sin(13.5 * P) / 13.5)],
      [(x) => (x >= 0 && x <= 0.1 ? 1 : 0), [0, 0.1], Math.sin(0.7) / (7 * P)],
      [(x) => 100 * Math.cos(8 * x), [], (100 / P) * (Math.sin(P) + Math.sin(15 * P) / 15)],
      [(x) => 0.5 * Math.cos(7 * (x - 0.1)), [], 0.5 * Math.cos(0.7)],
      [(x) => 5 * Math.sin(7 * x), [], (-5 / P) * ((Math.cos(14 * P) - Math.cos(-14 * P)) / 28)],
    ];
    const p1 = noises.flatMap(([u, breaks, closed], i) => {
      const extra = cosCoefficient(u, P, 7, breaks);
      if (Math.abs(extra - closed) > 1e-9) throw new Error(`p1：第 ${i + 1} 项两种办法不一致：${extra}，${closed}`);
      return Math.abs(extra) < 1e-9 ? [i + 1] : [];
    });
    // p2：s = cos 4x + cos 5x，f = s + 0.1s²
    const f2 = (x: number): number => {
      const s = Math.cos(4 * x) + Math.cos(5 * x);
      return s + 0.1 * s * s;
    };
    let n2 = 1;
    while (n2 <= 30 && Math.abs(cosCoefficient(f2, P, n2)) < 1e-9) n2++;
    const p2 = [n2, cosCoefficient(f2, P, n2)];
    const discrete = (n: number): number => {
      let sum = 0;
      for (let j = 0; j < 64; j++) sum += f2((2 * P * j) / 64) * Math.cos((2 * P * j * n) / 64);
      return sum / 32;
    };
    let m2 = 1;
    while (Math.abs(discrete(m2)) < 1e-9) m2++;
    if (m2 !== n2 || Math.abs(discrete(m2) - p2[1]) > 1e-9) throw new Error('p2：两种办法不一致');
    const p3 = cosCoefficient((x) => Math.abs(x), P, 3, [0]);
    const f4 = (t: number): number => 1 - t * t;
    const p4 = [cosCoefficient(f4, 1, 0), cosCoefficient(f4, 1, 1)];
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
