// 独立验算 math.complex-analysis.cauchy-integral-formula 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.cauchy-integral-formula.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { ccos, cexp, circle, circleIntegral, circleMean, Complex, contourIntegral, csin, cx, integrate } from './math.complex-analysis._complex.ts';

const twoPiI = cx(0, 2 * Math.PI);

/** 按定义积（折线和外推），再用圆周梯形公式核对。 */
function onCircle(g: (z: Complex) => Complex, c: number, r: number): Complex {
  const a = contourIntegral(g, circle(c, r)).value;
  const b = circleIntegral(g, c, r);
  if (!a.isClose(b, 1e-8)) throw new Error('两种算法的复积分不一致');
  return a;
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.cauchy-integral-formula',
  notes: {
    p1: '取两族整函数 α + βe^z + γ(z³ + 2z)、α + βz² + γ sin z，对漏掉 ζ 的式子直接数值积分（双指数求积，另用圆周上等距平均核对），由「漏掉的在 1、2 处都得 5、f(1) = 8」解出 α、β、γ，再代入 2。两族的 f(2) 应相同。',
    p2: '四个积分都按定义算，和 2πi 相差不到 10⁻⁸ 的选出来。',
    p3: '按定义积（折线和外推，圆周梯形公式核对），再除以 2πi，被积函数 e^z/(z(z − 1))，不拆开。',
    p4: '直接在 [0, 2π] 上数值积实函数 e^{1+cos t} cos(sin t)（双指数求积），不用平均值公式。',
  },
  compute() {
    // 漏掉 ζ 的式子：(1/2π)∫ f(ζ)/(ζ − z) dt，ζ = 3e^{it}；这里的 f 和 z 都在实轴上取实数，结果是实数
    const wrong = (f: (z: Complex) => Complex, z0: number): number => {
      const g = (x: number, y: number) => f(cx(x, y)).div(cx(x, y).sub(z0)).re;
      const a = integrate((t) => g(3 * Math.cos(t), 3 * Math.sin(t)), 0, 2 * Math.PI) / (2 * Math.PI);
      if (Math.abs(a - circleMean(g, 0, 0, 3)) > 1e-9) throw new Error('p1：两种积分不一致');
      return a;
    };
    const one = () => cx(1);
    const families: ((z: Complex) => Complex)[][] = [
      [one, cexp, (z) => z.mul(z).mul(z).add(z.scale(2))],
      [one, (z) => z.mul(z), csin],
    ];
    const det3 = (m: number[][]) =>
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const f2 = families.map((hs) => {
      // 三个方程：漏掉的式子在 1、2 处得 5、5，真值 f(1) = 8；克拉默法则
      const rows = [hs.map((h) => wrong(h, 1)), hs.map((h) => wrong(h, 2)), hs.map((h) => h(cx(1)).re)];
      const rhs = [5, 5, 8];
      const D = det3(rows);
      if (Math.abs(D) < 1e-3) throw new Error('p1：方程组定不出系数');
      const coef = hs.map((_, j) => det3(rows.map((r, i) => r.map((v, k) => (k === j ? rhs[i] : v)))) / D);
      return hs.reduce((sum, h, j) => sum + coef[j] * h(cx(2)).re, 0);
    });
    if (Math.abs(f2[0] - f2[1]) > 1e-7) throw new Error('p1：两族函数的 f(2) 不同');
    const vals = [
      onCircle((z) => cexp(z).div(z.sub(2)), 0, 1),
      onCircle((z) => csin(z).div(z.sub(Math.PI)), 0, 3),
      onCircle((z) => z.mul(z).div(z.sub(0.5)), 0, 1),
      onCircle((z) => ccos(z).div(z), 0, 2),
    ];
    const p2 = vals.map((v, i) => (v.isClose(twoPiI, 1e-8) ? i + 1 : 0)).filter((i) => i > 0);
    const p3 = onCircle((z) => cexp(z).div(z.mul(z.sub(1))), 0, 2).div(twoPiI);
    const p4 = integrate((t) => Math.exp(1 + Math.cos(t)) * Math.cos(Math.sin(t)), 0, 2 * Math.PI);
    if (Math.abs(p3.im) > 1e-10) throw new Error('p3 的结果应是实数');
    return {
      p1: { type: 'number', value: f2[0] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3.re },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
