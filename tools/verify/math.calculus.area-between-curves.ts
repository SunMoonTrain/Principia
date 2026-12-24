// 独立验算 math.calculus.area-between-curves 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.area-between-curves.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, integrate } from './math.calculus._calc.ts';

/** 区间上逐点检查 g ≥ 0（容许舍入），确认「上面的减下面的」没有取反。 */
function assertNonNegative(g: (x: number) => number, a: number, b: number, what: string) {
  for (let i = 0; i <= 2000; i++) {
    const x = a + ((b - a) * i) / 2000;
    if (g(x) < -1e-12) throw new Error(`${what}：在 x = ${x} 处上下颠倒`);
  }
}

export const verification: Verification = {
  lesson: 'math.calculus.area-between-curves',
  notes: {
    p1: '取 R = 1、θ = 45°。横着切，数值积分圆和椭圆的横坐标之差；再在半圆里撒 2000 × 2000 的格点，数落在椭圆右边的比例，两者相差不到 0.05 个百分点才取。',
    p2: '二分法求 sin x 在 (0, 2π) 里的零点，分两段数值积分 |sin x|。',
    p3: '二分法求三个交点（1/x = 2、1/x = x、x = 2），竖着切分两段数值积分；再横着切 ∫₁²(y − 1/y)dy 核对，两者一致才取。',
    p4: '二分法求 sin x = cos x 在 (0, π) 里的交点，分两段数值积分 |sin x − cos x|。',
  },
  compute() {
    const c45 = Math.cos((45 * Math.PI) / 180);
    const right = (y: number) => Math.sqrt(1 - y * y);
    assertNonNegative((y) => right(y) - c45 * right(y), -1, 1, 'p1');
    const p1 = (100 * integrate((y) => right(y) - c45 * right(y), -1, 1)) / Math.PI;
    // 格点法：月面里的点，亮的是 x > 0 且在椭圆 (x/cosθ)² + y² = 1 以外的
    let disc = 0;
    let lit = 0;
    const n = 2000;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = (2 * (i + 0.5)) / n - 1;
        const y = (2 * (j + 0.5)) / n - 1;
        if (x * x + y * y > 1) continue;
        disc++;
        if (x > 0 && (x / c45) ** 2 + y * y > 1) lit++;
      }
    }
    if (Math.abs((100 * lit) / disc - p1) > 0.05) throw new Error(`p1：格点法得 ${(100 * lit) / disc}，积分得 ${p1}`);

    const z = bisect(Math.sin, 3, 3.3);
    const p2 = integrate((x) => Math.abs(Math.sin(x)), 0, z) + integrate((x) => Math.abs(Math.sin(x)), z, 2 * Math.PI);

    const a = bisect((x) => 1 / x - 2, 0.1, 1);
    const b = bisect((x) => 1 / x - x, 0.5, 1.5);
    const c = bisect((x) => x - 2, 1.5, 2.5);
    assertNonNegative((x) => 2 - 1 / x, a, b, 'p3 左段');
    assertNonNegative((x) => 2 - x, b, c, 'p3 右段');
    const vertical = integrate((x) => 2 - 1 / x, a, b) + integrate((x) => 2 - x, b, c);
    const horizontal = integrate((y) => y - 1 / y, 1, 2);
    if (Math.abs(vertical - horizontal) > 1e-10) throw new Error(`p3：竖切 ${vertical} 和横切 ${horizontal} 不一致`);

    const m = bisect((x) => Math.sin(x) - Math.cos(x), 0.5, 1);
    const d = (x: number) => Math.abs(Math.sin(x) - Math.cos(x));
    const p4 = integrate(d, 0, m) + integrate(d, m, Math.PI);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: vertical },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
