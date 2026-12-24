// 独立验算 math.vector-calculus.change-of-variables 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.change-of-variables.ts
// 不换元：p1 直接量跳完以后的图形，再用中心差分求雅可比矩阵核对；p2–p4 都在原来的 x、y 里写成累次积分，用嵌套的双指数求积数值地算，边界的折点处拆开。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { det2, integrate2, integratePieces, jacobian, type Vec } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.change-of-variables',
  notes: {
    p1: '两种办法。一是把圆的边界切成密的折线，逐点跳 3 步，用鞋带公式算像的面积（a 取 1.4、0.3，圆放在两处，都一样才算）；二是三步合成的变换用中心差分求雅可比矩阵，取行列式的绝对值。',
    p2: '直角坐标：x 从 −3 到 3，y 从 −2√(1 − x²/9) 到 2√(1 − x²/9)，被积函数取 1。',
    p3: '直角坐标：x 从 1/√3 到 √2，y 从 max(x, 1/x) 到 min(3x, 2/x)；在 x = √(2/3)、1 处拆开，数值积分上下边界之差。',
    p4: '直角坐标：x 从 0 到 1，y 从 0 到 1 − x，数值积分 e^{(x−y)/(x+y)}；步长减半再算一次核对。',
  },
  compute() {
    // p1
    const jump3 = (a: number) => (p: Vec): Vec => {
      let q = p;
      for (let k = 0; k < 3; k++) q = [1 - a * q[0] ** 2 + q[1], 0.3 * q[0]];
      return q;
    };
    /** 面积为 1、圆心在 c 的圆，边界取 n 个点，跳完以后用鞋带公式算面积。 */
    const imageArea = (a: number, c: Vec, n = 200_000): number => {
      const rho = Math.sqrt(1 / Math.PI);
      const pts = Array.from({ length: n }, (_, k) => jump3(a)([c[0] + rho * Math.cos((2 * Math.PI * k) / n), c[1] + rho * Math.sin((2 * Math.PI * k) / n)]));
      return Math.abs(pts.reduce((s, p, k) => s + p[0] * pts[(k + 1) % n][1] - pts[(k + 1) % n][0] * p[1], 0)) / 2;
    };
    const p1 = imageArea(1.4, [0, 0]);
    for (const other of [imageArea(0.3, [0, 0]), imageArea(1.4, [0.4, -0.7]), Math.abs(det2(jacobian(jump3(1.4), [0.3, -0.2])))])
      if (Math.abs(other - p1) > 1e-7) throw new Error(`p1：两种办法不一致 ${other} ${p1}`);

    // p2
    const half = (x: number): number => 2 * Math.sqrt(Math.max(0, 1 - (x * x) / 9));
    const p2 = integrate2(() => 1, -3, 3, (x) => -half(x), half);

    // p3
    const width = (x: number): number => Math.max(0, Math.min(3 * x, 2 / x) - Math.max(x, 1 / x));
    const p3 = integratePieces(width, [1 / Math.sqrt(3), Math.sqrt(2 / 3), 1, Math.sqrt(2)]);

    // p4
    const g = (x: number, y: number): number => Math.exp((x - y) / (x + y));
    const p4 = integrate2(g, 0, 1, () => 0, (x) => 1 - x);
    const p4fine = integrate2(g, 0, 1, () => 0, (x) => 1 - x, 1 / 32);
    if (Math.abs(p4 - p4fine) > 1e-9) throw new Error(`p4：步长减半后结果变了 ${p4} → ${p4fine}`);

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
