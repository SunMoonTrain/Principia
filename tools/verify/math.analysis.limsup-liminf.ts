// 独立验算 math.analysis.limsup-liminf 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.limsup-liminf.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { richardson } from './math.analysis._numeric.ts';

/**
 * 按 n 除以 p 的余数把数列拆成 p 个子列 a(pk + r)，各自用 Richardson 外推求极限。
 * 这 p 个子列合起来就是整个数列，每个都收敛时，上极限、下极限就是这 p 个极限里最大、最小的那个。
 * 每个子列先检查外推结果稳定（从 n₀ = 500 和 n₀ = 1000 出发，结果相差不到 10⁻⁸），确认它真的收敛。
 */
function classLimits(a: (n: number) => number, p: number): number[] {
  return Array.from({ length: p }, (_, r) => {
    const sub = (k: number): number => a(p * k + r);
    const x = richardson(sub, 1000);
    const y = richardson(sub, 500);
    if (Math.abs(x - y) > 1e-8) throw new Error(`余数为 ${r} 的子列看起来不收敛`);
    return x;
  });
}

export const verification: Verification = {
  lesson: 'math.analysis.limsup-liminf',
  notes: {
    p1: '按 n 的奇偶拆成两个子列，各自 Richardson 外推求极限，取最大、最小。',
    p2:
      '筛出 2×10⁷ 以内的素数，看相邻素数之差：A 用 n! + 2 … n! + n 全是合数（逐个找出因子）说明差没有上限；D 用开头的差核对。' +
      '再用四列编出来的、下极限已知的正整数检验 B、C、E 是否成立。编出来的数列只当反例和核对用，C、E 的证明见解答。',
    p3: 'J₄₁ 和 n ≤ 4096 的 Jₙ 用逐个划掉的办法直接模拟，再和递推 J₂ₘ = 2Jₘ − 1、J₂ₘ₊₁ = 2Jₘ + 1 比；上、下极限取 [2ᵏ, 2ᵏ⁺¹) 各段里 aₙ 的最大、最小值（递推算到 k = 21）的极限。',
    p4: '按 n 除以 4 的余数拆成四个子列（每个都是常数列），分别算 aₙ + bₙ、aₙ、bₙ 的子列极限，各取最大。',
  },
  compute() {
    // p1：aₙ = (−1)ⁿ n/(2n + 1)
    const p1 = classLimits((n) => ((n % 2 === 0 ? 1 : -1) * n) / (2 * n + 1), 2);

    // p2：d_n 是相邻素数之差
    const LIMIT = 20_000_000;
    const composite = new Uint8Array(LIMIT + 1);
    for (let i = 2; i * i <= LIMIT; i++) if (!composite[i]) for (let j = i * i; j <= LIMIT; j += i) composite[j] = 1;
    const d: number[] = [];
    for (let i = 3, last = 2; i <= LIMIT; i++) {
      if (!composite[i]) {
        d.push(i - last);
        last = i;
      }
    }
    if (d.slice(0, 6).join() !== '1,2,2,4,2,4') throw new Error('p2：题面里的前 6 个差不对');
    // A：n! + j（2 ≤ j ≤ n）都有因子 j，所以差可以超过任何 n。这里对 n = 30 逐个核对
    let factorial = 1n;
    for (let j = 2n; j <= 30n; j++) factorial *= j;
    let unboundedGaps = true;
    for (let j = 2n; j <= 30n; j++) if ((factorial + j) % j !== 0n) unboundedGaps = false;
    const claimA = !unboundedGaps;
    // B、C、E：在下极限已知的正整数列上检验。每列给出「前面一段 + 之后循环的一段」，出现无穷多次的值就是循环里的值
    const models = [
      { head: [1, 2, 2, 4, 2, 4], loop: [6, 100, 8] }, // 下极限 6，2 只出现有限次
      { head: [1, 2, 2, 4, 2, 4], loop: [12, 6, 6, 1000] }, // 下极限 6
      { head: [1], loop: [2, 90_000_000] }, // 下极限 2
      { head: [2, 2, 2], loop: [246, 70_000_000, 5_000] }, // 下极限 246
    ];
    const claimB = models.every((s) => s.loop.includes(2));
    const claimC = models.every((s) => s.loop.some((v) => v < 70_000_000));
    const six = models.filter((s) => Math.min(...s.loop) === 6);
    const claimD = d.every((v) => v >= 6);
    const claimE = six.length > 0 && six.every((s) => !s.loop.includes(2));
    const p2 = [claimA, claimB, claimC, claimD, claimE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3：隔一个杀一个。先逐个划掉，再用递推
    const simulate = (n: number): number => {
      let circle = Array.from({ length: n }, (_, i) => i + 1);
      let kill = false;
      while (circle.length > 1) {
        const rest: number[] = [];
        for (const person of circle) {
          if (!kill) rest.push(person);
          kill = !kill;
        }
        circle = rest;
      }
      return circle[0];
    };
    const J = new Float64Array(2 ** 22);
    J[1] = 1;
    for (let n = 2; n < J.length; n++) J[n] = n % 2 === 0 ? 2 * J[n / 2] - 1 : 2 * J[(n - 1) / 2] + 1;
    for (let n = 1; n <= 4096; n++) if (simulate(n) !== J[n]) throw new Error(`p3：n = ${n} 时模拟和递推不一致`);
    const blockMax: number[] = [];
    const blockMin: number[] = [];
    for (let k = 0; k < 22; k++) {
      let hi = -Infinity;
      let lo = Infinity;
      for (let n = 2 ** k; n < 2 ** (k + 1); n++) {
        hi = Math.max(hi, J[n] / n);
        lo = Math.min(lo, J[n] / n);
      }
      blockMax.push(hi);
      blockMin.push(lo);
    }
    // 各段的最小值按公比 1/2 缩小，用最后两段外推出极限
    const limitOf = (v: number[]): number => 2 * v[v.length - 1] - v[v.length - 2];
    const p3 = [simulate(41), limitOf(blockMax), limitOf(blockMin)];

    // p4：aₙ = sin(nπ/2)，bₙ = cos(nπ/2)；每个子列是常数列，取 k ∈ [10³, 10³ + 100] 上的平均当作它的极限
    const sub = (f: (n: number) => number, r: number): number => {
      let s = 0;
      for (let k = 1000; k <= 1100; k++) s += f(4 * k + r);
      return s / 101;
    };
    const a = (n: number): number => Math.sin((n * Math.PI) / 2);
    const b = (n: number): number => Math.cos((n * Math.PI) / 2);
    const limsupOf = (f: (n: number) => number): number => Math.max(...[0, 1, 2, 3].map((r) => sub(f, r)));
    const p4 = [limsupOf((n) => a(n) + b(n)), limsupOf(a) + limsupOf(b)];

    return {
      p1: { type: 'tuple', value: [Math.max(...p1), Math.min(...p1)] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
