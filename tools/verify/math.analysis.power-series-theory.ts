// 独立验算 math.analysis.power-series-theory 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.power-series-theory.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { adaptiveSimpson, converges, partialSums, richardson } from './math.analysis._numeric.ts';

export const verification: Verification = {
  lesson: 'math.analysis.power-series-theory',
  notes: {
    p1: '比值 |aₙ/aₙ₊₁| 对 n = 1000·2ⁱ 做 Richardson 外推得收敛半径；再核对 n = 10⁶ 时 |aₙ|^{1/n} 和它的倒数相差不到 10⁻⁴。',
    p2:
      '在四个点上算前 2×10⁶ 个部分和，按批次 1 的收敛判据（[m, 2m] 上的振幅一路不增、最后小于 10⁻²）判断；' +
      '部分和溢出成无穷或 NaN 的直接算发散。',
    p3:
      'π 的小数用马青公式（大整数）算 4000 位。每种系数取 ln aₙ：一是看 n ∈ [m, 2m] 上 aₙ^{1/n} 的最大值离 1 是否不到 0.02；' +
      '二是看 aₙxⁿ 在 x = 0.95 时是否很小、在 x = 1.05 时是否很大。两种判断一致才算。C、E 取 m = 2000，别的取 m = 2×10⁶（B 从第 10⁶ 位以后全是 0）。',
    p4:
      '直接加到第 200 项，按每家 n 个孩子、n − 1 个女孩分别算总人数之比和每家比例的平均；' +
      '另用积分核对：第二个数是 1 − ∫₀^{1/2} dx/(1 − x)；第一个数用 Σ xⁿ 在 1/2 处的导数核对。',
  },
  compute() {
    // p1：aₙ = n/5ⁿ，取对数算，免得 5ⁿ 溢出
    const logA1 = (n: number): number => Math.log(n) - n * Math.log(5);
    const R1 = richardson((n) => Math.exp(logA1(n) - logA1(n + 1)), 1000, 5);
    if (Math.abs(Math.exp(-logA1(1e6) / 1e6) - R1) > 1e-4) throw new Error('p1：根值和比值给的半径不一致');

    // p2：Σ (−1)ⁿxⁿ/√n 在四个点
    const points = [-1, 1, -0.5, 1.5];
    const p2: number[] = [];
    points.forEach((x, i) => {
      const S = partialSums(2_000_001, (n) => ((-1) ** n * x ** n) / Math.sqrt(n));
      if (S.slice(1).every(Number.isFinite) && converges(S)) p2.push(i + 1);
    });

    // p3：五种系数的 ln aₙ（aₙ = 0 时是 −∞）
    const D = 4000;
    const one = 10n ** BigInt(D + 20);
    const arctanInverse = (q: bigint): bigint => {
      let s = 0n;
      let t = one / q;
      for (let k = 0n; t !== 0n; k++) {
        s += k % 2n === 0n ? t / (2n * k + 1n) : -(t / (2n * k + 1n));
        t /= q * q;
      }
      return s;
    };
    const piDigits = (4n * (4n * arctanInverse(5n) - arctanInverse(239n))).toString().slice(1, D + 1);
    if (!piDigits.startsWith('14159265358979')) throw new Error('p3：π 的小数算错了');
    const isSquare = (n: number): boolean => Number.isInteger(Math.sqrt(n));
    const digitSum = [0];
    for (const d of piDigits) digitSum.push(digitSum[digitSum.length - 1] + Number(d));
    const lead = Math.log(Number('0.' + piDigits.slice(0, 15)));
    const logs: { m: number; log: (n: number) => number }[] = [
      { m: 2_000_000, log: (n) => n * Math.log(10) + lead },
      { m: 2_000_000, log: (n) => (n <= 1_000_000 ? Math.log(9) : -Infinity) },
      { m: 2000, log: (n) => Math.log(Number(piDigits[n - 1])) },
      { m: 2_000_000, log: (n) => (isSquare(n) ? n * Math.log(2) : -Infinity) },
      { m: 2000, log: (n) => Math.log(digitSum[n]) },
    ];
    const p3: number[] = [];
    logs.forEach(({ m, log }, i) => {
      let root = 0;
      let small = -Infinity;
      let large = -Infinity;
      for (let n = m; n <= 2 * m; n++) {
        const v = log(n);
        root = Math.max(root, Math.exp(v / n));
        small = Math.max(small, v + n * Math.log(0.95));
        large = Math.max(large, v + n * Math.log(1.05));
      }
      const byRoot = Math.abs(root - 1) < 0.02;
      const byTerms = small < -20 && large > 20;
      if (byRoot !== byTerms) throw new Error('p3：两种判断不一致，选项 ' + (i + 1));
      if (byRoot) p3.push(i + 1);
    });

    // p4：生到男孩为止
    let children = 0;
    let girls = 0;
    let meanShare = 0;
    for (let n = 1; n <= 200; n++) {
      children += n / 2 ** n;
      girls += (n - 1) / 2 ** n;
      meanShare += (n - 1) / n / 2 ** n;
    }
    const geometric = (x: number): number => 1 / (1 - x);
    const slope = richardson((k) => (geometric(0.5 + 1 / k) - geometric(0.5 - 1 / k)) * (k / 2), 100, 4);
    if (Math.abs(1 - 1 / (0.5 * slope) - girls / children) > 1e-8) throw new Error('p4：第一个数两种算法不一致');
    if (Math.abs(1 - adaptiveSimpson(geometric, 0, 0.5, 1e-13) - meanShare) > 1e-10) {
      throw new Error('p4：第二个数两种算法不一致');
    }

    return {
      p1: { type: 'number', value: R1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: [girls / children, meanShare] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
