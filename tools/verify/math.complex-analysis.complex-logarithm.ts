// 独立验算 math.complex-analysis.complex-logarithm 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.complex-logarithm.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, Complex, cx, I, logBranch, mullerRoot } from './math.complex-analysis._complex.ts';

/** e^w = z 的一个解：Muller 法从 ln|z| 出发解出，再把虚部挪进 (−π, π]，得到对数主值（不用 atan2 现成的辐角）。 */
function principalLog(z: Complex): Complex {
  const w = mullerRoot((t) => cexp(t).sub(z), cx(Math.log(z.abs()), 0.3));
  if (!cexp(w).isClose(z, 1e-12)) throw new Error('没有解出 e^w = z');
  let im = w.im;
  while (im > Math.PI) im -= 2 * Math.PI;
  while (im <= -Math.PI) im += 2 * Math.PI;
  return cx(w.re, im);
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.complex-logarithm',
  notes: {
    p1: '解 e^w = −2i（Muller 法），把虚部挪进 (−π, π] 取主值。',
    p2: '办法一：从 Log e 出发，对数取 −6 到 6 号的 13 个值，照定义算出 e 的 c 次幂的 13 个值（比较时看对数，免得很小的数分不清），看选项在不在里面。办法二：倒过来，对选项 v 解 c·t = ln v + 2nπi，看有没有整数 n 使 t 是 e 的对数，即 e^t = e。',
    p3: '办法一：q = e^{α ln 256}，取它的模和辐角。办法二：照题面，取画上一点 w，w 和 256w 的对数各试 −4 到 4 号分支，算 (256w)^α 是 w^α 的几倍，在模大于 1 的倍数里取模最小的，看它的转角。',
    p4: '解 e^w = 2 取主值，再算 e^{iw}。',
  },
  compute() {
    const p1 = principalLog(cx(0, -2));

    const c = cx(1, 2 * Math.PI);
    const PI2 = Math.PI ** 2;
    const lnOptions = [1 + 2 * PI2, 1, -4 * PI2, 1 + 4 * PI2, 1 - 4 * PI2];
    const logE = principalLog(cx(Math.E));
    const range = Array.from({ length: 13 }, (_, i) => i - 6);
    const exponents = range.map((k) => c.mul(logE.add(cx(0, 2 * k * Math.PI))));
    const p2 = lnOptions.map((x, i) => (exponents.some((w) => cexp(w.sub(x)).isClose(1, 1e-9)) ? i + 1 : 0)).filter((i) => i > 0);
    const p2b = lnOptions.map((x, i) => (range.some((n) => cexp(cx(x, 2 * n * Math.PI).div(c)).isClose(Math.E, 1e-9)) ? i + 1 : 0)).filter((i) => i > 0);
    if (p2.join() !== p2b.join()) throw new Error('p2：两种办法不一致');

    const L = Math.log(256);
    const alpha = cx(0, 2 * Math.PI).div(cx(L, 2 * Math.PI));
    const q = cexp(alpha.scale(L));
    const degrees = (z: Complex) => ((z.arg() * 180) / Math.PI + 360) % 360;
    const w = cx(0.7, -1.3);
    let q2: Complex | undefined;
    for (let k = -4; k <= 4; k++) {
      for (let l = -4; l <= 4; l++) {
        const ratio = cexp(alpha.mul(logBranch(w.scale(256), k))).div(cexp(alpha.mul(logBranch(w, l))));
        if (ratio.abs() > 1.001 && (!q2 || ratio.abs() < q2.abs() - 1e-6)) q2 = ratio;
      }
    }
    if (!q2 || Math.abs(q2.abs() - q.abs()) > 1e-9 || Math.abs(degrees(q2) - degrees(q)) > 1e-9) throw new Error('p3：两种办法不一致');
    const p4 = cexp(I.mul(principalLog(cx(2))));
    return {
      p1: { type: 'tuple', value: [p1.re, p1.im] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [q.abs(), degrees(q)] },
      p4: { type: 'tuple', value: [p4.re, p4.im] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
