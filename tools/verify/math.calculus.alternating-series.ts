// 独立验算 math.calculus.alternating-series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.alternating-series.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { alternatingSum, partialSums, positiveSeriesConverges } from './math.calculus._calc.ts';

/**
 * ∑(−1)^{n+1}b(n) 收敛与否，不用交错级数判别法：通项要趋于 0（b 在 n = 10³ 到 10¹² 之间至少缩小一半）；
 * 相邻两个部分和的平均 (S_N + S_{N+1})/2 在 N = 10⁴、10⁵、10⁶ 处要稳定（相差不到 10⁻⁵）。
 * 只看平均不够：∑(−1)^{n+1} 的部分和在 1、0 之间跳，平均也稳定，所以两条都要。
 */
function alternatingConverges(b: (n: number) => number): boolean {
  if (!(b(1e12) < b(1e3) / 2)) return false;
  const Ns = [1e4, 1e5, 1e6];
  const S = partialSums((n) => (-1) ** (n + 1) * b(n), Ns);
  const avg = S.map((s, i) => s + ((-1) ** (Ns[i] + 2) * b(Ns[i] + 1)) / 2);
  return Math.abs(avg[1] - avg[0]) < 1e-5 && Math.abs(avg[2] - avg[1]) < 1e-5;
}

export const verification: Verification = {
  lesson: 'math.calculus.alternating-series',
  notes: {
    p1: '条件收敛 = 本身收敛而取绝对值后发散。本身收敛：通项趋于 0，且相邻部分和的平均在 N = 10⁴、10⁵、10⁶ 处稳定（不用交错级数判别法）；取绝对值后：部分和每过一个数量级的增量（positiveSeriesConverges）。',
    p2: '四步逐步用数检查：A 用加速求和看 S 在不在 (1/2, 1) 里；B 对许多 K 比较两边；C 看两个括号的部分和有没有极限；D 只看「两个一样的数相减得 0」。取第一个不成立的。再用 S ≈ 0.693 ≠ 0 核对确有一步出错。',
    p3: 'Cohen–Villegas–Zagier 加速求和（alternatingSum）；再和相邻部分和的平均（N = 10⁶）核对。',
    p4: '两种定法都逐项加出每一段的和。立方数：查前 100 段的和从第 2 段起递减、第 100 段降到 0.05 以下，相邻部分和的平均稳定。斐波那契：逐项加到第 35 段（约 2400 万项），得到段和的极限；另一种办法用相邻两数之比的递推 q → 1 + 1/q 迭代出极限，再取对数。两个数相差不到 10⁻⁶ 才取。另外查题面的话：前 20 段斐波那契的都不比立方数的长。',
  },
  compute() {
    const options: ((n: number) => number)[] = [(n) => n ** -0.8, (n) => n ** -1.5, (n) => n / (n + 1), (n) => 1 / Math.log(n + 1)];
    const p1 = options
      .map((b, i) => (alternatingConverges(b) && !positiveSeriesConverges(b).converges ? i + 1 : 0))
      .filter((i) => i > 0);

    const S = alternatingSum((k) => 1 / (k + 1));
    const H = (n: number) => partialSums((k) => 1 / k, [n])[0];
    const stepsHold = [
      S > 0.5 && S < 1,
      [1, 2, 3, 10, 100, 1000].every((K) => Math.abs(partialSums((n) => (-1) ** (n + 1) / n, [2 * K])[0] - (H(2 * K) - H(K))) < 1e-12),
      positiveSeriesConverges((n) => 1 / n).converges,
      true, // 两个一样的数相减得 0：这句话单独看没有错
    ];
    const p2 = [stepsHold.indexOf(false) + 1];
    if (Math.abs(S) < 0.1) throw new Error('p2：S 居然是 0');
    if (Math.abs(H(200000) - H(100000) - S) > 1e-5) throw new Error('p2：漏掉的那一截不等于 S');

    const b3 = (n: number) => (2 * n + 1) / (n * (n + 1));
    const p3 = alternatingSum((k) => b3(k + 1));
    const N = 1e6;
    const S3 = partialSums((n) => (-1) ** (n + 1) * b3(n), [N])[0];
    if (Math.abs(S3 + ((-1) ** (N + 2) * b3(N + 1)) / 2 - p3) > 1e-9) throw new Error('p3：加速求和和部分和的平均不一致');

    // 每段的和逐项加：lengths[i] 是第 i+1 段的项数
    const blockSums = (lengths: number[]) => {
      let m = 0;
      return lengths.map((len) => {
        let b = 0;
        for (let i = 0; i < len; i++) b += 1 / ++m;
        return b;
      });
    };
    const cubes = Array.from({ length: 100 }, (_, i) => (i + 1) ** 3);
    const fib = [1, 1];
    while (fib.length < 35) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    if (!fib.slice(0, 20).every((f, i) => f <= cubes[i])) throw new Error('p4：前 20 段里有斐波那契的段更长');
    const cubeBlocks = blockSums(cubes);
    if (!cubeBlocks.every((b, i) => i < 2 || b < cubeBlocks[i - 1])) throw new Error('p4：立方数的段和不是从第 2 段起递减');
    const ends: number[] = [];
    cubeBlocks.forEach((b, i) => ends.push((ends[i - 1] ?? 0) + (-1) ** i * b));
    const mid = (i: number) => (ends[i] + ends[i - 1]) / 2;
    if (cubeBlocks[99] > 0.05 || Math.abs(mid(99) - mid(49)) > 1e-3) throw new Error('p4：立方数的级数看不出收敛');
    const direct = blockSums(fib)[34];
    let q = 1;
    for (let i = 0; i < 100; i++) q = 1 + 1 / q;
    const p4 = Math.log(q);
    if (Math.abs(direct - p4) > 1e-6) throw new Error('p4：逐项加和取对数不一致');
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
