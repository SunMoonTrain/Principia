// 独立验算 math.analysis.series-cauchy 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.series-cauchy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { converges, partialSums, richardson, simpson } from './math.analysis._numeric.ts';

export const verification: Verification = {
  lesson: 'math.analysis.series-cauchy',
  notes: {
    p1: 'S₈ 逐项相加；S 对部分和 S_N 取 N = 1000·2ⁱ 做 Richardson 外推。',
    p2: '对 Σ|aₙ| 算出前 2×10⁶ 个部分和，按批次 1 的收敛判据（[m, 2m] 上的振幅一路不增、最后小于 10⁻²）判断收敛。',
    p3:
      '各项为正，固定 m 时 a_{m+1}+…+a_n 随 n 增大、趋于尾和 Σ_{k>m} a_k（取不到），所以条件 ⟺ 对所有 m ≥ N，尾和 ≤ 0.001。' +
      '尾和用 400 项算（余下的小于 2⁻⁴⁰⁰），m 从 N 查到 N + 200；再找出 N − 1 时一个具体的 m、n，和确实超过 0.001。',
    p4:
      '两种办法。一：T_m 逐项相加（m = 250·2ⁱ，i = 0…5，最多加到约 6.4×10⁷ 项），误差约是 c/(m ln m)，看它离 ln 2 越来越近；再对 m ln m 的倒数做线性外推。' +
      '二：不加项，用欧拉-麦克劳林公式 T_m ≈ ∫ₘ^{m²} f + (f(m²) − f(m))/2 + (f′(m²) − f′(m))/12，f(x) = 1/(x ln x)，积分用代换 x = eᵘ 后的辛普森公式数值算，m 取到 10⁸。',
  },
  compute() {
    // p1：aₙ = 1/(n(n+2))
    const a1 = (n: number): number => 1 / (n * (n + 2));
    let s8 = 0;
    for (let n = 1; n <= 8; n++) s8 += a1(n);
    const partial = (N: number): number => {
      let s = 0;
      for (let n = 1; n <= N; n++) s += a1(n);
      return s;
    };
    const S1 = richardson(partial, 1000, 5);

    // p2：哪些绝对收敛
    const series = [
      (n: number) => (-1) ** n / (2 * n + 1),
      (n: number) => (-1) ** n / (n * (n + 1)),
      (n: number) => Math.cos(n) / 2 ** n,
      (n: number) => (-1) ** n * (n / (n + 1)),
    ];
    const p2: number[] = [];
    series.forEach((a, i) => {
      if (converges(partialSums(2_000_001, (n) => Math.abs(a(n))))) p2.push(i + 1);
    });

    // p3：Σ 1/2ⁿ，最小的 N
    const a3 = (k: number): number => 1 / 2 ** k;
    const tail = (m: number): number => {
      let s = 0;
      for (let k = m + 1; k <= m + 400; k++) s += a3(k);
      return s;
    };
    const ok = (N: number): boolean => {
      for (let m = N; m <= N + 200; m++) if (!(tail(m) <= 0.001)) return false;
      return true;
    };
    let N3 = 1;
    while (!ok(N3)) N3++;
    // N − 1 时找一个具体的 m、n，和超过 0.001
    let witness = false;
    for (let n = N3; n <= N3 + 60 && !witness; n++) {
      let s = 0;
      for (let k = N3; k <= n; k++) s += a3(k);
      if (s >= 0.001) witness = true;
    }
    if (!witness) throw new Error('p3：N − 1 时没找到超过 0.001 的和');

    // p4：T_m = Σ_{k=m+1}^{m²} 1/(k ln k)，m → ∞
    const f4 = (x: number): number => 1 / (x * Math.log(x));
    const df4 = (x: number): number => -(Math.log(x) + 1) / (x * Math.log(x)) ** 2;
    const direct = (m: number): number => {
      let s = 0;
      for (let k = m * m; k > m; k--) s += f4(k);
      return s;
    };
    const ms = [250, 500, 1000, 2000, 4000, 8000];
    const T = ms.map(direct);
    // 误差的主要部分和 1/(m ln m) 成正比：用最后两个值外推
    const w = ms.map(f4);
    const p4 = (T[5] * w[4] - T[4] * w[5]) / (w[4] - w[5]);
    // 办法二：∫ dx/(x ln x) 换成 ∫ du/u，数值积分
    const byIntegral = (m: number): number => {
      const L = Math.log(m);
      return simpson((u) => 1 / u, L, 2 * L, 2000) + (f4(m * m) - f4(m)) / 2 + (df4(m * m) - df4(m)) / 12;
    };
    if (Math.abs(byIntegral(1000) - T[2]) > 1e-9) throw new Error('p4：m = 1000 时两种办法不一致');
    if (Math.abs(byIntegral(1e8) - p4) > 1e-7) throw new Error('p4：两种办法的极限不一致');

    return {
      p1: { type: 'tuple', value: [s8, S1] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: N3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
