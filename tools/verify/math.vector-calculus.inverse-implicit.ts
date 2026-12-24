// 独立验算 math.vector-calculus.inverse-implicit 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.inverse-implicit.ts
// 不用隐函数、反函数的求导公式：隐函数用二分法逐点解出来再差分；反函数用牛顿法逐点解 f(u,v) = (a,b)，再对 (a,b) 差分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivative, det2, jacobian, newton, type Vec } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.inverse-implicit',
  notes: {
    p1: '在 M = 0、M = π 近旁二分解 E − e sin E = M，由 (cos E, √(1−e²) sin E) 定出位置，差分求速度再相除；另用 M(E) 在 E = π、E = 0 处的差商相除。',
    p2: '四块地各把面积减 0.01，由长加宽 7 和错的面积解二次方程，看哪一块的长错得最多；另用反函数的雅可比矩阵里 ∂u/∂A 的大小排一次。',
    p3: '对 (1 ± h, 1)、(1, 1 ± h)，在 z ∈ [0.5, 1.5] 里二分解 xyz + z³ = 2，再中心差分。',
    p4: '对 (a, b) 在 (0, 2) 附近取值，从 (1,1) 出发用牛顿法解 u² − v² = a、2uv = b，再对 a、b 中心差分，按行排开。',
  },
  compute() {
    // p1
    const e = 0.967;
    const eOf = (M: number): number => bisect((E) => E - e * Math.sin(E) - M, M - 1, M + 1);
    const place = (M: number): Vec => [Math.cos(eOf(M)), Math.sqrt(1 - e * e) * Math.sin(eOf(M))];
    const speed = (M: number, h: number): number => {
      const [p, q] = [place(M - h), place(M + h)];
      return Math.hypot(q[0] - p[0], q[1] - p[1]) / (2 * h);
    };
    const p1 = speed(0, 1e-6) / speed(Math.PI, 1e-4);
    const mOf = (E: number): number => E - e * Math.sin(E);
    const p1b = derivative(mOf, Math.PI, 1e-4) / derivative(mOf, 0, 1e-4);
    if (Math.abs(p1 - p1b) > 1e-3) throw new Error('p1：两种办法不一致');

    // p2
    const plots = [[6.5, 0.5], [6, 1], [4, 3], [3.6, 3.4]];
    const errors = plots.map(([u, v]) => {
      const s = u + v;
      const area = u * v - 0.01;
      return Math.abs((s + Math.sqrt(s * s - 4 * area)) / 2 - u);
    });
    const rates = plots.map((p) => {
      const J = jacobian(([u, v]: Vec): Vec => [u + v, u * v], p);
      return Math.abs(J[0][1] / det2(J)); // 逆矩阵第一行第二列的绝对值
    });
    const top = (a: number[]): number => a.indexOf(Math.max(...a)) + 1;
    if (top(errors) !== top(rates)) throw new Error('p2：两种办法选出的地不同');
    const p2 = [top(errors)];

    // p3
    const zOf = (x: number, y: number): number => bisect((z) => x * y * z + z ** 3 - 2, 0.5, 1.5);
    if (Math.abs(zOf(1, 1) - 1) > 1e-12) throw new Error('p3：曲面不过 (1,1,1)');
    const p3 = [derivative((x) => zOf(x, 1), 1), derivative((y) => zOf(1, y), 1)];

    // p4
    const inverse = ([a, b]: Vec): Vec => newton(([u, v]) => [u * u - v * v - a, 2 * u * v - b], [1, 1]);
    const back = inverse([0, 2]);
    if (Math.hypot(back[0] - 1, back[1] - 1) > 1e-10) throw new Error('p4：f⁻¹(0,2) 不是 (1,1)');
    const p4 = jacobian(inverse, [0, 2], 1e-5).flat();

    return {
      p1: { type: 'number', value: p1b },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
