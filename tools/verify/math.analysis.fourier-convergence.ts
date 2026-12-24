// 独立验算 math.analysis.fourier-convergence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.fourier-convergence.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, grid, richardson } from './math.analysis._numeric.ts';

/** f 在 [−π, π] 上的傅里叶系数 a₀…a_N、b₁…b_N（分段高斯-勒让德求积，breaks 处分段）。 */
function coefficients(f: (x: number) => number, N: number, breaks: number[] = []): { a: number[]; b: number[] } {
  const a: number[] = [];
  const b: number[] = [0];
  for (let n = 0; n <= N; n++) {
    const pts = [...new Set([...grid(-Math.PI, Math.PI, n + 10), ...breaks])].sort((p, q) => p - q);
    a.push(gaussLegendre((x) => f(x) * Math.cos(n * x), pts) / Math.PI);
    if (n > 0) b.push(gaussLegendre((x) => f(x) * Math.sin(n * x), pts) / Math.PI);
  }
  return { a, b };
}

/** 傅里叶级数的第 N 个部分和在 x 处的值。 */
function partialSum(c: { a: number[]; b: number[] }, N: number, x: number): number {
  let s = c.a[0] / 2;
  for (let n = 1; n <= N; n++) s += c.a[n] * Math.cos(n * x) + c.b[n] * Math.sin(n * x);
  return s;
}

export const verification: Verification = {
  lesson: 'math.analysis.fourier-convergence',
  notes: {
    p1:
      '按定义求积算出 eˣ 的傅里叶系数（到 n = 2000），算部分和 S_N(π)，对 N = 125·2ⁱ 做 Richardson 外推。' +
      '题目问的是级数的和，这里直接算部分和的极限，没有用收敛定理。',
    p2: '同上，f 在 (−π, 0) 上是 0，x = 0 处分段；三个点各自对 N = 128·2ⁱ 外推（N 取 4 的倍数，免得 π/2 处 sin(nπ/2) 的周期带来振荡）。',
    p3:
      '题目要的数是 Σ1/n²：部分和对 N = 1000·2ⁱ 做 Richardson 外推。另按题目的办法核对：x² 的傅里叶系数求积算出，' +
      '部分和 S_N(π) 外推到 π²，由此解出的 Σ1/n² 与前者相差不到 10⁻⁸。',
    p4: '不用傅里叶级数：Σ sin(7n)/n = −arg(1 − e^{7i})（取 (−π, π] 里的主值，阿贝尔求和）。另直接加 4×10⁶ 项核对，并用求积核对 (π − x)/2 在 [0, 2π] 上的系数是 0 和 1/n。',
  },
  compute() {
    const P = Math.PI;
    // p1：eˣ，在 x = π 处
    const c1 = coefficients(Math.exp, 2000);
    const p1 = richardson((N) => partialSum(c1, N, P), 125, 5);

    // p2：x < 0 时 0，x ≥ 0 时 x
    const c2 = coefficients((x) => (x < 0 ? 0 : x), 2048, [0]);
    const at = (x: number): number => richardson((N) => partialSum(c2, N, x), 128, 5);
    const p2 = [at(0), at(P / 2), at(P)];

    // p3：Σ1/n²
    const sumInv = (p: number) => (K: number): number => {
      let s = 0;
      for (let k = 1; k <= K; k++) s += 1 / k ** p;
      return s;
    };
    const p3 = richardson(sumInv(2), 1000, 5);
    const c3 = coefficients((x) => x * x, 2000);
    const atPi = richardson((N) => partialSum(c3, N, P), 125, 5);
    if (Math.abs((atPi - c3.a[0] / 2) / 4 - p3) > 1e-8) throw new Error('p3：用傅里叶级数解出的 Σ1/n² 和直接相加的不一致');

    // p4：sin 7 + sin 14 / 2 + sin 21 / 3 + …
    const p4 = -Math.atan2(-Math.sin(7), 1 - Math.cos(7));
    const TERMS = 4_000_000;
    let direct = 0;
    for (let n = TERMS; n >= 1; n--) direct += Math.sin(7 * n) / n;
    if (Math.abs(direct - p4) > 2e-6) throw new Error('p4：逐项相加的和对不上');
    // 用题目的办法核对：(π − x)/2（0 < x < 2π）的系数是 0 和 1/n
    for (let n = 0; n <= 40; n++) {
      const pts = grid(0, 2 * P, n + 10);
      const a = gaussLegendre((x) => ((P - x) / 2) * Math.cos(n * x), pts) / P;
      const b = gaussLegendre((x) => ((P - x) / 2) * Math.sin(n * x), pts) / P;
      if (Math.abs(a) > 1e-12 || (n > 0 && Math.abs(b - 1 / n) > 1e-12)) throw new Error(`p4：第 ${n} 个系数不对`);
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
