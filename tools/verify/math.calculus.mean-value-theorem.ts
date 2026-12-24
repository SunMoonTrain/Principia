// 独立验算 math.calculus.mean-value-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.mean-value-theorem.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt, integrate, roundTo } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.mean-value-theorem',
  notes: {
    p1: '弦的斜率 (√9 − √1)/8；√x 的数值导数在 (1, 9) 内递减，二分解 f′(ξ) = 弦的斜率。',
    p2: '数值导数在 (−2, 2) 内求根。',
    p3: '取 C = 1。二分解终点 R，使 W 在 [1, R] 上的弦斜率等于 W 在 8 处的数值导数；另逐个试整数 R，把引力 1/r² 从 1 积到 R 除以 R − 1，看哪一个等于 1/8²。',
    p4: '最北处在第 t 天时，最远 min(17t, 17(8 − t))，对 t 在网格上取最大；需要的速度 max(130/t, 130/(8 − t))，对 t 取最小。另用逐时的动态规划核对：每小时至多走 17/24 海里，8 天后要回到原点。',
  },
  compute() {
    const slope1 = (Math.sqrt(9) - Math.sqrt(1)) / 8;
    const p1 = bisect((x) => derivativeAt(Math.sqrt, x) - slope1, 1.001, 8.999, 80);

    const f2 = (x: number): number => x ** 3 - 4 * x;
    const p2 = rootsOf((x) => derivativeAt(f2, x), -1.999, 1.999, 2001).map((r) => roundTo(r, 9));

    const W = (r: number): number => 1 - 1 / r;
    const at8 = derivativeAt(W, 8);
    const end3 = bisect((R) => (W(R) - W(1)) / (R - 1) - at8, 8, 1000, 80);
    const tried = Array.from({ length: 199 }, (_, i) => i + 2).filter(
      (R) => Math.abs((integrate((r) => 1 / (r * r), 1, R) / (R - 1)) * 64 - 1) < 1e-4,
    );
    if (tried.length !== 1 || Math.abs(tried[0] - end3) > 1e-3) throw new Error('p3：两种算法不一致');
    const p3 = tried[0];

    let far = 0;
    let need = Infinity;
    for (let i = 1; i < 8000; i++) {
      const t = i / 1000;
      far = Math.max(far, Math.min(17 * t, 17 * (8 - t)));
      need = Math.min(need, Math.max(130 / t, 130 / (8 - t)));
    }
    // 逐时核对：从第 0 小时出发，每小时往北、停住或往南一格（17/24 海里），第 192 小时要能回到原点。
    let reach = new Set<number>([0]);
    let farStep = 0;
    for (let hour = 1; hour <= 192; hour++) {
      const next = new Set<number>();
      for (const k of reach) for (const d of [-1, 0, 1]) if (Math.abs(k + d) <= 192 - hour) next.add(k + d);
      reach = next;
      farStep = Math.max(farStep, ...reach);
    }
    if (Math.abs((farStep * 17) / 24 - far) > 1e-9) throw new Error('p4：两种算法不一致');
    if (Math.abs((130 / far) * 17 - need) > 1e-9) throw new Error('p4：两个数对不上');
    const p4 = [far, need];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'set', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
