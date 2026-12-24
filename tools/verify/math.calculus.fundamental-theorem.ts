// 独立验算 math.calculus.fundamental-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.fundamental-theorem.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt, integrate } from './math.calculus._calc.ts';

/** p2：t 以月计，5 月中是 t = 4.5，10 月初是 t = 9.1。返回在每一组 p、q 里都成立的选项。 */
function keelingChoices(): number[] {
  const hi = 4.5;
  const lo = 9.1;
  // 读数：从最高到最低用半个余弦，从最低回到下一年的最高用另半个余弦
  const reading = (t: number) => {
    const u = ((((t - hi) % 12) + 12) % 12) + hi;
    return u <= lo ? 3 * Math.cos((Math.PI * (u - hi)) / (lo - hi)) : -3 * Math.cos((Math.PI * (u - lo)) / (hi + 12 - lo));
  };
  const r = (t: number) => (reading(t + 1e-5) - reading(t - 1e-5)) / 2e-5;
  const holds = [true, true, true, true, true];
  for (let k = 0; k < 24; k++) {
    const p = (t: number) => 8 + (k % 4) * Math.cos((2 * Math.PI * (t - (k % 12))) / 12);
    const q = (t: number) => p(t) - r(t);
    const grid = Array.from({ length: 1200 }, (_, i) => q(i / 100));
    const summer = Array.from({ length: 400 }, (_, i) => q(hi + ((lo - hi) * i) / 399));
    const net = integrate(q, hi, lo) - integrate(p, hi, lo);
    if (Math.abs(net - (reading(hi) - reading(lo))) > 1e-4) throw new Error('p2：净吸走的总量不等于读数之差');
    const now = [
      q(hi) <= Math.min(...grid) + 1e-3,
      Math.abs(q(lo) - p(lo)) < 1e-3,
      q(lo) >= Math.max(...grid) - 1e-3,
      summer.every((v, i) => i === 0 || v > summer[i - 1]),
      net > 0,
    ];
    now.forEach((ok, i) => (holds[i] &&= ok));
  }
  return holds.flatMap((ok, i) => (ok ? [i + 1] : []));
}

export const verification: Verification = {
  lesson: 'math.calculus.fundamental-theorem',
  notes: {
    p1: '直接数值积分原来的被积函数 x⁴(1 − x)⁴/(1 + x²)，加上 π；再把题面拆开的多项式部分用分数逐项积分（通分成整数比），两者一致才取。还在格点上核对题面的拆法和原式相等。',
    p2: '造几十组 p、q：先取一条以年为周期、5 月最高、10 月初最低的读数曲线，净流入 r 用数值导数求，再配上各种正的 p，令 q = p − r。每一组都逐条量选项，在所有组里都成立的才算「一定对」。选项 E 用数值积分比总量，另外核对它等于两头读数之差。',
    p3: 'H(x) = ∫_x^{x²} ln t dt 用数值积分逐点算，再按定义求 H′(2)（不用链式法则的公式）。',
    p4: 'F(c) = ∫₀^c (x² − 2x) dx 用数值积分算，在 [2, 5] 上二分求它的正零点（F(2) < 0 < F(5)）。',
  },
  compute() {
    const original = (x: number) => (x ** 4 * (1 - x) ** 4) / (1 + x * x);
    for (let i = 0; i <= 20; i++) {
      const x = i / 20;
      const split = x ** 6 - 4 * x ** 5 + 5 * x ** 4 - 4 * x * x + 4 - 4 / (1 + x * x);
      if (Math.abs(split - original(x)) > 1e-12) throw new Error('p1：题面的拆法和原式不等');
    }
    const p1 = integrate(original, 0, 1) + Math.PI;
    // 多项式部分 x⁶ − 4x⁵ + 5x⁴ − 4x² + 4 的积分，公分母 42
    const exact = (1 * 6 - 4 * 7 + 1 * 42 - 4 * 14 + 4 * 42) / 42;
    if (Math.abs(p1 - exact) > 1e-12) throw new Error(`p1：数值积分 ${p1} 和逐项积分 ${exact} 不一致`);

    const p2 = keelingChoices();
    const H = (x: number) => integrate((t) => Math.log(t), x, x * x);
    const p3 = derivativeAt(H, 2);
    const F = (c: number) => integrate((x) => x * x - 2 * x, 0, c);
    const p4 = bisect(F, 2, 5, 100);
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
