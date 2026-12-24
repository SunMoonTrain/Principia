// 独立验算 math.linear-algebra.matrix-powers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.matrix-powers.ts
// 不用 A^k = PD^kP⁻¹ 和通项公式：数列直接按递推算，长期的倍数反复乘矩阵迭代，再各用另一种办法核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { matVec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.matrix-powers',
  notes: {
    p1: '用大整数按递推算出 F₁₀₀、F₁₀₁、F₁₀₂，直接乘出来相减；再把矩阵 (1 1; 1 0) 连乘 101 次，核对左下角和右上角的数、行列式。',
    p2: '按递推一项项算到 F₂₀。',
    p3: '对 f 二分：从 (1000, 10) 出发乘 5000 次矩阵，看总数最后每年变为几倍，找倍数刚到 1 的 f；再用特征多项式在 1 处为 0 解出 f。同时核对 f = 5 时是 0.95。',
    p4: '记下每头牛出生的年份，一年一年照题面生；再按 a_k = a_{k−1} + a_{k−3} 算，核对头 20 年相同。倍数由递推走 200 步的比得到，再用二分解 λ³ = λ² + 1。',
  },
  compute() {
    // p1
    const big = [0n, 1n];
    while (big.length <= 102) big.push(big[big.length - 1] + big[big.length - 2]);
    const p1 = Number(big[100] * big[102] - big[101] * big[101]);
    let A = [1n, 1n, 1n, 0n];
    for (let k = 1; k < 101; k++) A = [A[0] + A[1], A[0], A[2] + A[3], A[2]];
    if (A[1] !== big[101] || A[2] !== big[101] || Number(A[0] * A[3] - A[1] * A[2]) !== p1) throw new Error('p1：两种办法不一致');

    // p2
    const F = [0, 1];
    while (F.length <= 20) F.push(F[F.length - 1] + F[F.length - 2]);
    const p2 = F[20];

    // p3
    const growth = (f: number): number => {
      const M = [
        [0.75, f],
        [0.002, 0.9],
      ];
      let x = [1000, 10];
      let ratio = 1;
      for (let k = 0; k < 5000; k++) {
        const y = matVec(M, x);
        ratio = (y[0] + y[1]) / (x[0] + x[1]);
        x = y.map((v) => v / (y[0] + y[1]));
      }
      return ratio;
    };
    if (Math.abs(growth(5) - 0.95) > 1e-12) throw new Error('p3：现在的倍数不是 0.95');
    let lo = 5;
    let hi = 50;
    for (let k = 0; k < 60; k++) {
      const mid = (lo + hi) / 2;
      if (growth(mid) < 1) lo = mid;
      else hi = mid;
    }
    const p3 = hi / 5;
    if (Math.abs(((1 - 0.75) * (1 - 0.9)) / 0.002 / 5 - p3) > 1e-9) throw new Error('p3：两种办法不一致');

    // p4：老母牛第 1 年年初就能生，当作第 −2 年出生。
    let born = [-2];
    const herd = [1];
    for (let year = 1; year <= 20; year++) {
      const mothers = born.filter((b) => year - b >= 3).length;
      born = [...born, ...new Array<number>(mothers).fill(year)];
      herd.push(born.length);
    }
    const a = [1, 2, 3];
    while (a.length <= 200) a.push(a[a.length - 1] + a[a.length - 3]);
    if (herd.some((h, k) => h !== a[k])) throw new Error('p4：递推和逐头数的不一样');
    const ratio = a[200] / a[199];
    let l = 1;
    let r = 2;
    for (let k = 0; k < 60; k++) {
      const mid = (l + r) / 2;
      if (mid ** 3 < mid ** 2 + 1) l = mid;
      else r = mid;
    }
    if (Math.abs(ratio - l) > 1e-12) throw new Error('p4：倍数对不上');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [herd[20], ratio] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
