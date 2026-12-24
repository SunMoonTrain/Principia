// 独立验算 math.calculus.antiderivatives 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.antiderivatives.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate, integrateToInfinity } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.antiderivatives',
  notes: {
    p1: '不求原函数的式子：F(2) = F(0) + ∫₀² f(x) dx，积分用双指数数值积分（_calc.ts 的 integrate）。',
    p2: '不求原函数的式子：先数值积分核对第一块（1/4 到 1/2）面积是 2；再对前四个选项算 1/2 到该处的面积，等于 2 的才对。第五个选项看 1/2 往右整条长条的面积：不超过 2，切在有限远处又总剩一截正的尾巴，所以不够。前四块的面积用两种办法算：integrate，和按每段右端是左端的 1.0001 倍切开、每段用右端高度乘宽（只会算少）与左端高度乘宽（只会算多）夹住。',
    p3: 'F(e) = F(1) + ∫₁ᵉ (1 + x)²/x dx，数值积分。',
    p4: '不用题解的 dx/dy：让小球按时间走。取 g = 980 cm/s²，竖直速度恒为自由下落 10 cm 的速度，水平速度由能量算出，对时间数值积分到下降 90 cm。另取月球的 g = 162 cm/s² 再算一遍（用逐步相加的中点法），两个结果要一致。',
  },
  compute() {
    const p1 = 1 + integrate((x) => 3 * x * x + 2 * x - 5, 0, 2);

    const height = (x: number) => 1 / (x * x);
    /** 从 a 切到 b 的面积的下界、上界：曲线往右一直下降，每小段的面积夹在右端、左端的高度乘宽之间。 */
    const bracket = (a: number, b: number): [number, number] => {
      const steps = Math.ceil(Math.log(b / a) / 1e-4);
      const r = (b / a) ** (1 / steps);
      let lo = 0;
      let hi = 0;
      for (let k = 0; k < steps; k++) {
        const left = a * r ** k;
        const right = a * r ** (k + 1);
        lo += height(right) * (right - left);
        hi += height(left) * (right - left);
      }
      return [lo, hi];
    };
    if (Math.abs(integrate(height, 1 / 4, 1 / 2) - 2) > 1e-9) throw new Error('p2：第一块的面积不是 2');
    const cuts = [3 / 4, 1, 2, 4];
    const fits = cuts.map((x) => {
      const area = integrate(height, 1 / 2, x);
      const [lo, hi] = bracket(1 / 2, x);
      if (area < lo || area > hi) throw new Error(`p2：切到 ${x} 处，两种算法不一致：${area}、[${lo}, ${hi}]`);
      return Math.abs(area - 2) < 1e-6;
    });
    // 整条长条从 1/2 往右一共约是 2，切在有限远处总还剩一截正的尾巴，所以不到 2。
    const whole = integrateToInfinity(height, 1 / 2);
    const neverEnough = whole < 2 + 1e-9 && [10, 1e3, 1e6].every((x) => integrateToInfinity(height, x) > 0);
    const right = fits.flatMap((ok, i) => (ok ? [i + 1] : [])).concat(neverEnough ? [5] : []);
    if (right.length !== 1) throw new Error(`p2：对的选项不是恰好一个：${right}`);
    const p2 = right;
    const p3 = integrate((x) => (1 + x) ** 2 / x, 1, Math.E);

    /** 下降 y 厘米时的水平速度：总速率的平方 2g(10 + y) 减去不变的竖直部分 2g·10。 */
    const horizontal = (g: number, y: number) => Math.sqrt(Math.max(0, 2 * g * (10 + y) - 2 * g * 10));
    const gEarth = 980;
    const vEarth = Math.sqrt(2 * gEarth * 10);
    const p4 = integrate((t) => horizontal(gEarth, vEarth * t), 0, 90 / vEarth);
    const gMoon = 162;
    const vMoon = Math.sqrt(2 * gMoon * 10);
    const steps = 200_000;
    const dt = 90 / vMoon / steps;
    let xMoon = 0;
    for (let k = 0; k < steps; k++) xMoon += horizontal(gMoon, vMoon * (k + 0.5) * dt) * dt;
    if (Math.abs(xMoon - p4) > 1e-4) throw new Error(`p4：地球、月球上算出的不一致：${p4}、${xMoon}`);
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
