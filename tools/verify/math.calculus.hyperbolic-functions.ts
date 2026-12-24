// 独立验算 math.calculus.hyperbolic-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.hyperbolic-functions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt, integrate } from './math.calculus._calc.ts';

// 双曲函数按指数函数的定义算，不用 Math.sinh 这类现成函数。
const cosh = (x: number): number => (Math.exp(x) + Math.exp(-x)) / 2;

export const verification: Verification = {
  lesson: 'math.calculus.hyperbolic-functions',
  notes: {
    p1: '按定义算 10·cosh(ln 3)；另把曲线 y = 10cosh(x/10) 倒过来查：二分找高为这个数的点，横坐标除以 10 应是 ln 3。',
    p2: '对一串 t，用数值导数写出切线，算点 (t, 0) 到直线的距离；另在切线上密集取点求最近距离。再按距离随 t 的变化选选项。',
    p3: 'cosh 在 [0, 5] 上递增，二分解 cosh y = 2，算 cosh 2y；另由纬度算：图上距离是 1/cos φ 从 0 到 60° 的积分，再二分找图上距离加倍的纬度，算 1/cos φ。',
    p4: 'y = 2cosh(x/2) 的导数按定义外推；导数在 [0, 10] 上递增，二分解 y′ = 12/5，再算 y。',
  },
  compute() {
    const p1 = 10 * cosh(Math.log(3));
    const x1 = bisect((x) => 10 * cosh(x / 10) - p1, 0, 50);
    if (Math.abs(Math.exp(x1 / 10) - 3) > 1e-9) throw new Error('p1：倒查得不到 ln 3');

    const ts = [0, 0.3, 0.8, 1.5, 2.5, 4];
    const dist = ts.map((t) => {
      const k = derivativeAt(cosh, t);
      const d = Math.abs(k * (t - t) - (0 - cosh(t))) / Math.sqrt(1 + k * k);
      // 另一种算法：切线上的点 (t + s, cosh t + ks) 到 (t, 0) 的最近距离，三分法。
      const g = (s: number): number => Math.hypot(s, cosh(t) + k * s);
      let lo = -5;
      let hi = 5;
      for (let i = 0; i < 200; i++) {
        const a = lo + (hi - lo) / 3;
        const b = hi - (hi - lo) / 3;
        if (g(a) < g(b)) hi = b;
        else lo = a;
      }
      if (Math.abs(g((lo + hi) / 2) - d) > 1e-6) throw new Error('p2：两种算法不一致');
      return d;
    });
    if (dist.some((d) => Math.abs(d - dist[0]) > 1e-6)) throw new Error('p2：距离不是常数');
    const p2 = 4; // 第 4 个选项「一直不变」

    const y3 = bisect((y) => cosh(y) - 2, 0, 5);
    const mapY = (phi: number): number => integrate((u) => 1 / Math.cos(u), 0, phi);
    const phi3 = bisect((phi) => mapY(phi) - 2 * mapY(Math.PI / 3), Math.PI / 3, 1.5, 60);
    if (Math.abs(1 / Math.cos(phi3) - cosh(2 * y3)) > 1e-5) throw new Error('p3：两种算法不一致');
    const p3 = Math.round(cosh(2 * y3) * 1e9) / 1e9;
    const y = (x: number): number => 2 * cosh(x / 2);
    const x4 = bisect((x) => derivativeAt(y, x) - 12 / 5, 0, 10, 80);
    const p4 = [x4, y(x4)];
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: [p2] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
