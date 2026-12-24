// 独立验算 math.analysis.parseval 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.parseval.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, goldenMax, grid, seededRandom, solveLinear } from './math.analysis._numeric.ts';

const P = Math.PI;
const pieces = grid(-P, P, 64);
const integrate = (f: (x: number) => number): number => gaussLegendre(f, pieces);

export const verification: Verification = {
  lesson: 'math.analysis.parseval',
  notes: {
    p1: '直接对 f² 在 [−π, π] 上分段高斯-勒让德求积。',
    p2: 'J(c) = ∫(|x| − c)² dx 用求积算，c 在 [0, π] 上用黄金分割求最小（J 是 c 的二次函数，单峰）。',
    p3: '直接加 (sin n / n)² 到 n = 4×10⁶，再加尾巴 Σ (1 − cos 2n)/(2n²) ≈ 1/(2N)。另按题目的办法：[−1, 1] 上取 1 的函数用求积算系数到 n = 2000，由定理 3 的等式和尾巴估计核对。',
    p4:
      '不预设三角函数系正交：对 1、cos x、sin x、cos 2x、sin 2x 求积算出格拉姆矩阵和 ∫x·φ，解正规方程得最小二乘的 T，' +
      '再求积算 ∫(x − T)²；另随机扰动 T 的 5 个系数 200 次，核对积分都不比它小。',
  },
  compute() {
    // p1
    const f1 = (x: number): number => 1 + 2 * Math.cos(x) - 3 * Math.sin(2 * x);
    const p1 = integrate((x) => f1(x) ** 2);

    // p2
    const J = (c: number): number => integrate((x) => (Math.abs(x) - c) ** 2);
    const p2 = goldenMax((c) => -J(c), 0, P);

    // p3：Σ (sin n / n)²
    const N3 = 4_000_000;
    let s3 = 0;
    for (let n = N3; n >= 1; n--) s3 += (Math.sin(n) / n) ** 2;
    const p3 = s3 + 1 / (2 * N3 + 1); // Σ_{n>N} 1/(2n²) ≈ 1/(2N + 1)，cos 2n 的部分是 O(1/N²)
    // 按帕塞瓦尔等式核对：a₀²/2 + Σ aₙ² = (1/π)∫f²，f 在 (−1, 1) 上是 1，其余是 0
    const box = (n: number): number => gaussLegendre((x) => Math.cos(n * x), grid(-1, 1, 4 + Math.ceil(n / 4))) / P;
    let squares = 0;
    for (let n = 1; n <= 2000; n++) squares += box(n) ** 2;
    squares += (4 / P ** 2) * (1 / (2 * 2000 + 1));
    if (Math.abs(box(0) ** 2 / 2 + squares - 2 / P) > 1e-6) throw new Error('p3：帕塞瓦尔等式核对不上');
    if (Math.abs(((2 / P - box(0) ** 2 / 2) * P ** 2) / 4 - p3) > 1e-9) throw new Error('p3：两种算法不一致');

    // p4
    const basis = [() => 1, Math.cos, Math.sin, (x: number) => Math.cos(2 * x), (x: number) => Math.sin(2 * x)];
    const G = basis.map((u) => basis.map((v) => integrate((x) => u(x) * v(x))));
    const rhs = basis.map((u) => integrate((x) => x * u(x)));
    const coef = solveLinear(G, rhs);
    const residual = (c: number[]): number => integrate((x) => (x - c.reduce((s, ck, k) => s + ck * basis[k](x), 0)) ** 2);
    const p4 = residual(coef);
    const rand = seededRandom(2026_11_10);
    for (let t = 0; t < 200; t++) {
      const c = coef.map((v) => v + (rand() - 0.5) * 0.2);
      if (residual(c) < p4 - 1e-9) throw new Error('p4：扰动以后积分反而更小');
    }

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
