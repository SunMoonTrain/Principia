// 独立验算 physics.oscillations-waves.beaded-string 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 ω_n = 2√(T/(ma)) sin(nπ/(2(N+1)))、小球的振幅正比于 sin(jnπ/(N+1))；
// 二是不用这些式子，对每个小球列牛顿第二定律得到刚度矩阵，用雅可比方法求本征值和本征向量；连续极限用斯图姆序列
// 求细分到 100、200、400 段的链的最低频率，再做理查森外推。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.beaded-string.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, beadedStringK, bisect, check, chosen, normalModes, stringLowestOmega } from './physics.oscillations-waves._ow.ts';

const chain = (N: number, T = 1, a = 1, m = 1) => normalModes(beadedStringK(N, T, a), Array(N).fill(m));

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.beaded-string',
  notes: {
    p1: '第 n 个模里第 j 个小球不动，当且仅当 (N+1) 整除 jn，穷举 1 ≤ j, n ≤ N：N = 8、14 有，6、10、12 没有；和雅可比法求出全部本征向量、找有没有零分量核对。',
    p2: '雅可比法求 N = 5 的本征向量：A 5 个本征值互不相同（对）；B 第 2 个模的第 3 个分量是 0（对）；C 第 5 个模相邻分量的乘积都为负（对）；D 同样的 m、a、T，N = 8 的最低频率比 N = 5 的低（错）；E 第 2 个模的两端振幅是最大的，中间那个是 0（错）。',
    p3: 'sin(5π/12)/sin(π/12) = 2 + √3；和雅可比法求出的最大、最小本征频率之比核对。',
    p4: '约翰·伯努利的分法 m = M/N、a = ℓ/(N+1)，N = 6 时比值是 2√42 sin(π/14)/π ≈ 0.918；和取 T = M = ℓ = 1 的链，雅可比法求最低本征频率，除以斯图姆序列加外推求出的弦的最低频率核对。解答里的数另查：每个小球改成 M/7 是 99.2%；照他的分法，50 个还差 1% 以上，51 个不到；他的三次方程 x³ − x² − 2x + 1 = 0 给出同一个频率。',
  },
  compute() {
    // p1
    const upTo = (N: number) => Array.from({ length: N }, (_, i) => i + 1);
    const byDivision = [6, 8, 10, 12, 14].map((N) => upTo(N).some((n) => upTo(N).some((j) => (j * n) % (N + 1) === 0)));
    const byVectors = [6, 8, 10, 12, 14].map((N) => chain(N).modes.some((v) => v.some((x) => Math.abs(x) < 1e-9)));
    check(byDivision.every((x, i) => x === byVectors[i]), 'p1 整除和本征向量两种判法一致');
    const p1 = chosen(byDivision);

    // p2
    const c5 = chain(5);
    const optA = c5.omegas.length === 5 && c5.omegas.every((w, i) => i === 0 || w - c5.omegas[i - 1] > 1e-6);
    const optB = Math.abs(c5.modes[1][2]) < 1e-12;
    const optC = c5.modes[4].every((x, j) => j === 0 || x * c5.modes[4][j - 1] < 0);
    const optD = chain(8).omegas[0] > c5.omegas[0];
    const optE = c5.modes.every((v) => {
      const amp = v.map(Math.abs);
      return Math.max(amp[0], amp[4]) <= Math.min(...amp) + 1e-12;
    });
    check(c5.modes[1].map((x, j) => Math.abs(x - Math.sin(((j + 1) * 2 * Math.PI) / 6) / Math.sin(Math.PI / 3))).every((e) => e < 1e-12), 'p2 第 2 个模和 sin(jnπ/(N+1)) 一致');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const p3 = agree(c5.omegas[4] / c5.omegas[0], Math.sin((5 * Math.PI) / 12) / Math.sin(Math.PI / 12), 'p3 最高与最低之比', 1e-12);

    // p4
    const wString = agree(stringLowestOmega(1, 1, 1), Math.PI, 'p4 弦的最低简正频率', 1e-9);
    const ratio = (N: number, m: number) => chain(N, 1, 1 / (N + 1), m).omegas[0] / wString;
    const p4 = 100 * agree(ratio(6, 1 / 6), (2 * Math.sqrt(42) * Math.sin(Math.PI / 14)) / Math.PI, 'p4 伯努利的 6 个小球和弦之比', 1e-8);
    check(Math.abs(ratio(6, 1 / 7) - 0.992) < 5e-4, 'p4 每个小球改成 M/7 时是 99.2%');
    check(ratio(50, 1 / 50) < 0.99 && ratio(51, 1 / 51) > 0.99, 'p4 照他的分法 50 个不够，51 个够了');
    // 他的三次方程（a = 1）取 1 与 2 之间的根 x，力是 (2 − x)·T/a 乘位移，所以 ω² = (2 − x)·T/(ma) = 42(2 − x)
    const root = bisect((x) => x ** 3 - x ** 2 - 2 * x + 1, 1.5, 2);
    check(Math.abs((100 * Math.sqrt(42 * (2 - root))) / Math.PI - p4) < 1e-6, 'p4 他的三次方程给出同一个频率');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
