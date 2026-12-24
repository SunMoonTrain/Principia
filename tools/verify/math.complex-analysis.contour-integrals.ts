// 独立验算 math.complex-analysis.contour-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.contour-integrals.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { arc, cexp, Complex, contourIntegral, cx, segment } from './math.complex-analysis._complex.ts';

export const verification: Verification = {
  lesson: 'math.complex-analysis.contour-integrals',
  notes: {
    p1: '按定义求复积分：折线上的和再外推（contourIntegral），不用原函数、不用 z′(t)。',
    p2: '办法一：同上，沿单位圆从辐角 π 走到辐角 2mπ（m 从 −4 到 4，正负都有）积 1/z，看选项的数在不在得到的九个值里。办法二：沿路 z 满足 dz = z dw，走到 1 时 −e^w = 1，所以逐个选项查 e^w 是不是 −1。',
    p3: '同上，沿上半单位圆积 z̄。',
    p4: '同上，沿抛物线 z(t) = t + it²（0 ≤ t ≤ 2）积 z²，不用「和路径无关」。',
  },
  compute() {
    const p1 = contourIntegral((z) => z, segment(0, cx(1, 2)));
    const reached = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((m) => contourIntegral((z) => cx(1).div(z), arc(0, 1, Math.PI, 2 * m * Math.PI)).value);
    const opts = [-1, 0, -2, 4, 3].map((k) => cx(0, k * Math.PI));
    const p2 = opts.map((o, i) => (reached.some((v) => v.isClose(o, 1e-8)) ? i + 1 : 0)).filter((i) => i > 0);
    const p2b = opts.map((o, i) => (cexp(o).isClose(-1, 1e-12) ? i + 1 : 0)).filter((i) => i > 0);
    if (p2.join() !== p2b.join()) throw new Error('p2：两种办法不一致');
    const p3 = contourIntegral((z) => z.conj(), arc(0, 1, 0, Math.PI));
    const p4 = contourIntegral((z) => z.mul(z), { z: (t: number) => cx(t, t * t), t0: 0, t1: 2 });
    for (const [name, r] of [['p1', p1], ['p3', p3], ['p4', p4]] as [string, { converged: boolean }][]) if (!r.converged) throw new Error(`${name}：外推不收敛`);
    const pair = (z: Complex) => [z.re, z.im];
    return {
      p1: { type: 'tuple', value: pair(p1.value) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: pair(p3.value) },
      p4: { type: 'tuple', value: pair(p4.value) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
