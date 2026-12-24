// 独立验算 math.calculus.differentials 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.differentials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt, oneSided } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.differentials',
  notes: {
    p1: '两种办法。一：√(1 + x) 在 0 处的线性近似（导数按定义外推），x = (20/500)²，全程 1000·L(x) 减 1000。二：直接用勾股定理算准确的多飞路程，和近似值相差不超过 1000·x²/8。',
    p2: 'dy = f′(2)·Δx（f′ 按定义外推），Δy = f(2.1) − f(2) 直接算。',
    p3: '两种办法。一：薄层的体积 = 表面积（两个底面加侧面）× 厚度，厚度 = 5×10⁻⁸·V/表面积。二：不用导数，也不用表面积，直径和高各减 2t，用二分法准确解出体积少 q 时的 t，除以 q 再让 q → 0 外推，乘 5×10⁻⁸。',
    p4: '1/x 在 1 处的线性近似 L(x) = 1 + f′(1)(x − 1)（f′ 按定义外推），误差 = L(x) − 1/x，x 取 1.1、1.01。',
  },
  compute() {
    const x1 = (20 / 500) ** 2;
    const p1 = 1000 * (derivativeAt((x) => Math.sqrt(1 + x), 0) * x1);
    const exact = 2 * Math.hypot(500, 20) - 1000;
    if (Math.abs(exact - p1) > (1000 * x1 ** 2) / 8) throw new Error('p1：近似值和准确值相差太多');

    const cube = (x: number): number => x ** 3;
    const p2 = [derivativeAt(cube, 2) * 0.1, cube(2.1) - cube(2)];

    const size = 39; // mm，直径和高
    const V = (t: number): number => (Math.PI / 4) * (size - 2 * t) ** 2 * (size - 2 * t);
    const loss = 5e-8;
    const area = 2 * (Math.PI / 4) * size ** 2 + Math.PI * size * size;
    const p3 = ((loss * V(0)) / area) * 1e6;
    const peel = (q: number): number => bisect((t) => V(t) / V(0) - (1 - q), 0, size / 4);
    const rate = oneSided((q) => peel(q) / q, 0, 1);
    if (rate.kind !== 'finite' || Math.abs(loss * rate.value * 1e6 - p3) > 1e-5) throw new Error('p3：两种办法不一致');

    const inv = (x: number): number => 1 / x;
    const k = derivativeAt(inv, 1);
    const L = (x: number): number => inv(1) + k * (x - 1);
    const p4 = [L(1.1) - inv(1.1), L(1.01) - inv(1.01)];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
