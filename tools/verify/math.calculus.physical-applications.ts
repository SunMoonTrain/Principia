// 独立验算 math.calculus.physical-applications 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.physical-applications.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.physical-applications',
  notes: {
    p1: '一锤一锤地模拟：阻力 F = x，每锤的功等于 ∫₀¹x dx，从当前深度用小步累加功、走到这一锤的功用完为止，数到深 5 厘米要几锤。再用总功除以一锤的功核对。',
    p2: '线密度取 x²（整根长 1）。质心用 ∫x·x²dx / ∫x²dx 数值积分，再积质心右边的质量。第二种办法：切成 20 万小段，从力矩平衡找支点（二分），数支点右边的质量。',
    p3: '按离碗口的深度 y 分层：截面是半径 √(1 − y²) 的圆，这一层提升 y，W = ρg∫₀¹π(1 − y²)·y dy（ρ = 1000、g = 9.8）。再用「总重乘质心到碗口的距离」核对：质心深度由 ∫y·π(1 − y²)dy / ∫π(1 − y²)dy 数值算出。',
    p4: '按深度 h 切成水平窄带，宽 2 m：F = ∫₁³ ρg·h·2 dh（ρ = 1000、g = 9.8）；再用「形心处的压强乘面积」9800 × 2 × 4 核对。',
  },
  compute() {
    const rho = 1000;
    const g = 9.8;
    // p1：F = x，小步长 1e-6 厘米
    const blow = integrate((x) => x, 0, 1);
    const step = 1e-6;
    let i = 0;
    let used = 0; // 已经做的功
    let p1 = 0;
    while (p1 < 1000) {
      p1++;
      while (used < p1 * blow - 1e-9 && i * step < 5 - 1e-9) {
        used += (i + 0.5) * step * step;
        i++;
      }
      if (i * step >= 5 - 1e-5) break;
    }
    if (Math.abs(integrate((x) => x, 0, 5) / blow - p1) > 1e-9) throw new Error('p1：模拟的锤数和总功除以一锤的功不一致');

    // p2：胡萝卜，长取 1，线密度 x²
    const m = integrate((x) => x * x, 0, 1);
    const xc = integrate((x) => x ** 3, 0, 1) / m;
    const p2 = (100 * integrate((x) => x * x, xc, 1)) / m;
    const n = 200000;
    const cells = Array.from({ length: n }, (_, k) => (k + 0.5) / n);
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 40; k++) {
      const mid = (lo + hi) / 2;
      let torque = 0;
      for (const x of cells) torque += (x - mid) * x * x;
      if (torque > 0) lo = mid;
      else hi = mid;
    }
    let right = 0;
    let total = 0;
    for (const x of cells) {
      total += x * x;
      if (x > lo) right += x * x;
    }
    if (Math.abs((100 * right) / total - p2) > 1e-2) throw new Error(`p2：力矩平衡得 ${(100 * right) / total}，积分得 ${p2}`);

    const area = (y: number) => Math.PI * (1 - y * y);
    const p3 = rho * g * integrate((y) => area(y) * y, 0, 1);
    const vol = integrate(area, 0, 1);
    const depth = integrate((y) => y * area(y), 0, 1) / vol;
    if (Math.abs(rho * vol * g * depth - p3) > 1e-9 * p3) throw new Error('p3：两种算法不一致');

    const p4 = integrate((h) => rho * g * h * 2, 1, 3);
    if (Math.abs(p4 - rho * g * 2 * (2 * 2)) > 1e-9 * p4) throw new Error('p4：和形心处压强乘面积不一致');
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
