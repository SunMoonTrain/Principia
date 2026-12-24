// 独立验算 math.vector-calculus.lagrange-multipliers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.lagrange-multipliers.ts
// 不用拉格朗日乘数：把约束曲线参数化，或用约束消去一个变量，再直接搜最大值、最小值（粗扫加黄金分割法细化）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin } from './math.vector-calculus._vc.ts';

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

/** g 在 [a, b] 上的最小值：先每隔 (b−a)/n 取一点，再在最好的那一点两侧用黄金分割法细化。 */
function minimum(g: (t: number) => number, a: number, b: number, n = 3600): number {
  const step = (b - a) / n;
  let k = 0;
  for (let i = 1; i <= n; i++) if (g(a + i * step) < g(a + k * step)) k = i;
  return g(argMin(g, Math.max(a, a + (k - 1) * step), Math.min(b, a + (k + 1) * step)));
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.lagrange-multipliers',
  notes: {
    p1: '约束参数化为 x = √2 cos θ、y = √2 sin θ，在 [0, 2π] 上搜 x + y 的最大值。',
    p2: '消去一个电流，在 0 到 3 安上搜发热的最小值；另按并联时电压相等直接分电流，算出发热。',
    p3: '消去长 = 6 − 2(宽 + 高)，对宽搜，对每个宽再对高搜；另由三个正数的算术平均不小于几何平均，x·2y·2z ≤ (6/3)³。再除以梅的体积，即重量除以水的密度。',
    p4: '约束参数化为 x = 2√2 cos t、y = √2 sin t，在 [0, 2π] 上搜 xy 的最大值、最小值。',
  },
  compute() {
    const p1 = -minimum((th) => -(Math.SQRT2 * Math.cos(th) + Math.SQRT2 * Math.sin(th)), 0, 2 * Math.PI);
    const heat = (i: number): number => 2 * i * i + 4 * (3 - i) ** 2;
    const volt = 3 / (1 / 2 + 1 / 4); // 并联：总电流除以两根电导之和
    const p2 = agree('p2', minimum(heat, 0, 3), heat(volt / 2));
    const bestHeight = (w: number): number => -minimum((h) => -(w * h * (6 - 2 * w - 2 * h)), 0, 3 - w, 600);
    const box = agree('p3 箱子', -minimum((w) => -bestHeight(w), 0, 3, 600), (6 / 3) ** 3 / 4);
    const p3 = box / (48.5 / 62.4);
    const xy = (t: number): number => 2 * Math.SQRT2 * Math.cos(t) * Math.SQRT2 * Math.sin(t);
    const p4 = [-minimum((t) => -xy(t), 0, 2 * Math.PI), minimum(xy, 0, 2 * Math.PI)];
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
