// 独立验算 math.calculus.integral-properties 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.integral-properties.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.integral-properties',
  notes: {
    p1: '取两个满足已知条件的具体函数：分段常数 f（[0,2] 上 1.5、[2,5] 上 4/3）和一次函数 a + bx（由两个已知积分解出 a、b），分别数值积分 ∫₂⁵(2f + 1)dx，两者一致才取。',
    p2: '数值积分 ∫₀⁴(2x + 1)dx 再除以区间长 4。',
    p3: '直接数值积分 x³ + √(9 − x²) 在 [−3, 3] 上。',
    p4: '两种办法。一、一段一段竖着加：第 k 段长 1/2ᵏ 小时、速度 k，加到第 60 段，路程除以 1 小时。二、横着切层：速度不小于 j 的时间从 1 − 1/2^(j−1) 起，用速度函数在细格点上数出各层的长度，加起来。顺便核对解答里前 n 段路程的式子。',
  },
  compute() {
    const fStep = (x: number) => (x < 2 ? 1.5 : 4 / 3);
    const a1 = integrate((x) => 2 * fStep(x) + 1, 2, 5);
    // a + bx：2a + 2b = 3，5a + 12.5b = 7
    const b = (7 - 2.5 * 3) / (12.5 - 5);
    const a = 1.5 - b;
    const check0 = integrate((x) => a + b * x, 0, 2);
    const check1 = integrate((x) => a + b * x, 0, 5);
    if (Math.abs(check0 - 3) > 1e-9 || Math.abs(check1 - 7) > 1e-9) throw new Error('p1：一次函数没有满足已知条件');
    const a2 = integrate((x) => 2 * (a + b * x) + 1, 2, 5);
    if (Math.abs(a1 - a2) > 1e-9) throw new Error(`p1：两个检验函数给出不同的结果 ${a1}、${a2}`);
    const p2 = integrate((x) => 2 * x + 1, 0, 4) / 4;
    const p3 = integrate((x) => x ** 3 + Math.sqrt(Math.max(0, 9 - x * x)), -3, 3);
    let p4 = 0;
    for (let k = 1; k <= 60; k++) {
      p4 += k / 2 ** k;
      if (Math.abs(p4 - (2 - 1 / 2 ** (k - 1) - k / 2 ** k)) > 1e-12) throw new Error('p4：前 n 段路程的式子不对');
    }
    // 速度函数：在时刻 t 处于第几段
    const speed = (t: number): number => {
      let k = 1;
      while (t >= 1 - 1 / 2 ** k) k++;
      return k;
    };
    const N = 2 ** 20;
    const layers: number[] = [];
    for (let i = 0; i < N; i++) for (let j = 1; j <= speed((i + 0.5) / N); j++) layers[j] = (layers[j] ?? 0) + 1 / N;
    const byLayers = layers.reduce((s, x) => s + x, 0);
    if (Math.abs(p4 - byLayers) > 1e-5) throw new Error(`p4：两种办法不一致 ${p4}、${byLayers}`);
    return {
      p1: { type: 'number', value: a1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
