// 独立验算 math.calculus.dirac-delta 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.dirac-delta.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, extrapolate, integrate } from './math.calculus._calc.ts';

/** [p, q] 上 ∫ f(x)δ_ε(x − c) dx：δ_ε 是以 c 为中心、宽 ε、高 1/ε 的矩形，和 [p, q] 的交集上积分再除以 ε。 */
function boxOver(f: (x: number) => number, c: number, p: number, q: number, eps: number): number {
  const lo = Math.max(p, c - eps / 2);
  const hi = Math.min(q, c + eps / 2);
  return hi > lo ? integrate(f, lo, hi) / eps : 0;
}

/** 按定义：矩形尖峰的积分在 ε → 0 时的极限（ε = 2^{−5−k} 上算，再外推）。 */
function sift(f: (x: number) => number, c: number, p = -Infinity, q = Infinity): number {
  const r = extrapolate((eps) => boxOver(f, c, p, q, eps), 1 / 32, 8);
  if (!r.converged) throw new Error('尖峰的积分外推不收敛');
  return r.value;
}

export const verification: Verification = {
  lesson: 'math.calculus.dirac-delta',
  notes: {
    p1: '按定义：每个 δ 换成矩形尖峰，在 [0, 4] 上积分，ε → 0 外推；另外不用尖峰的面积，直接模拟三个 1 千克的球轮流弹起（g = 10，每 1.2 秒碰一次手），由球的速度变化累计手给的冲量。',
    p2: '四个积分都按定义算：矩形尖峰和积分区间的交集上积分再除以 ε，ε → 0 外推，取值为 0 的选出来。',
    p3: '按定义把金币换成矩形尖峰算质心，对 a 二分，使质心等于 46；再用以手指为支点的力矩平衡核对。',
    p4: '取 ε = 0.6，在 [0.7, 1.3] 上数值积分 x² 再除以 0.6。',
  },
  compute() {
    let peaks = 0;
    for (let k = 1; k <= 20; k++) peaks += 12 * sift(() => 1, 0.4 * k - 0.2, 0, 4);
    const p1 = (integrate(() => 780, 0, 4) + peaks) / 4;
    // 抛球：三个球错开 0.4 秒，每个球飞 1.2 秒回到手的高度，速度从 +6 变成 −6，手把它再变回 +6。
    let given = 0;
    for (const first of [0.2, 0.6, 1.0]) {
      for (let t = first; t < 4; t += 1.2) {
        const up = 10 * 0.6;
        const back = up - 10 * 1.2;
        given += 1 * (up - back);
      }
    }
    if (Math.abs((78 * 10 * 4 + given) / 4 - p1) > 1e-8) throw new Error(`p1：模拟抛球得 ${(3120 + given) / 4}，和尖峰的积分不同`);

    const cases: [(x: number) => number, number, number, number][] = [
      [(x) => x ** 3, -2, 1, 5],
      [(x) => x, 0, -Infinity, Infinity],
      [Math.exp, 0, -Infinity, Infinity],
      [Math.sqrt, 4, 0, 5],
    ];
    const p2 = cases.map(([f, c, p, q], i) => (Math.abs(sift(f, c, p, q)) < 1e-12 ? i + 1 : 0)).filter((i) => i > 0);

    const stick = 306 / 100;
    const mass = integrate(() => stick, 0, 100);
    const moment = integrate((x) => stick * x, 0, 100);
    const centre = (a: number) => (moment + 34 * sift((x) => x, a, 0, 100)) / (mass + 34 * sift(() => 1, a, 0, 100));
    const p3 = bisect((a) => centre(a) - 46, 1, 99, 60);
    // 手指在 46 处：杖身的重心在 50，往杖尾压；金币往杖头压。
    const byTorque = 46 - (306 * (50 - 46)) / 34;
    if (Math.abs(byTorque - p3) > 1e-6) throw new Error(`p3：力矩平衡得 ${byTorque}，质心得 ${p3}`);

    const p4 = integrate((x) => x * x, 0.7, 1.3) / 0.6;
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
