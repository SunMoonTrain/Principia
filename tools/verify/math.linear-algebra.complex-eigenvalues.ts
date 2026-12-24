// 独立验算 math.linear-algebra.complex-eigenvalues 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.complex-eigenvalues.ts
// 特征多项式用法捷耶夫-勒维耶递推，复根用杜朗-克尔纳迭代（不用求根公式）；特征向量用复数运算解方程组再代回。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cabs, charPoly, cdiv, cmul, csub, det, fromColumns, inverse, matMul, matVec, norm, polyRoots, type Cx, type Mat } from './math.linear-algebra._la.ts';

/** 虚部为正的那个复特征值；核对另一个是它的共轭。 */
function upperEigenvalue(A: Mat): Cx {
  const roots = polyRoots(charPoly(A));
  const up = roots.find((z) => z[1] > 1e-9);
  const down = roots.find((z) => z[1] < -1e-9);
  if (!up || !down || cabs(csub(up, [down[0], -down[1]])) > 1e-9) throw new Error('不是一对共轭复根');
  return up;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.complex-eigenvalues',
  notes: {
    p1: '对每个步数 n，看 2cos(2πk/n)（k 和 n 互素）里有没有整数。另一种办法枚举：四个系数都取 −6 到 6 的整数规则，逐个乘幂，记下哪些 n 有 Aⁿ = I、并且更小的幂 A^k − I 都可逆（没有哪个非零点提前回来），核对相同。',
    p2: '法捷耶夫-勒维耶递推求特征多项式，杜朗-克尔纳迭代求复根，取模。另一种办法照题面两种写法各走 4000 步，换到特征向量的实部、虚部作的基里量距离，核对每步的倍数。',
    p3: '法捷耶夫-勒维耶递推求特征多项式，杜朗-克尔纳迭代求复根，取虚部为正的那个，核对另一个是它的共轭。',
    p4: '复数运算：由 (A − λI)v = 0 的第一行解出 v = (1, y)，再核对第二行也成立、Av = λv 两个分量都对。',
  },
  compute() {
    // p1
    const stepOptions = [6, 5, 8, 3, 12];
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const byTrace = (n: number): boolean =>
      Array.from({ length: n - 1 }, (_, i) => i + 1).some((k) => {
        const t = 2 * Math.cos((2 * Math.PI * k) / n);
        return gcd(k, n) === 1 && Math.abs(t - Math.round(t)) < 1e-9;
      });
    const found = new Set<number>();
    for (let a = -6; a <= 6; a++)
      for (let b = -6; b <= 6; b++)
        for (let c = -6; c <= 6; c++)
          for (let d = -6; d <= 6; d++) {
            const A = [
              [a, b],
              [c, d],
            ];
            let M = A;
            for (let n = 1; n <= 12; n++) {
              const fixed = (M[0][0] - 1) * (M[1][1] - 1) - M[0][1] * M[1][0];
              if (M[0][0] === 1 && M[1][1] === 1 && M[0][1] === 0 && M[1][0] === 0) found.add(n);
              if (fixed === 0) break;
              M = matMul(M, A);
            }
          }
    if (stepOptions.some((n) => byTrace(n) !== found.has(n))) throw new Error('p1：两种办法结果不同');
    const p1 = stepOptions.flatMap((n, i) => (byTrace(n) ? [i + 1] : []));

    // p2
    const eps = 3 / 4;
    const rules: ((p: number[]) => number[])[] = [
      ([x, y]) => [x - eps * y, y + eps * x],
      ([x, y]) => {
        const xNew = x - eps * y;
        return [xNew, y + eps * xNew];
      },
    ];
    const p2 = rules.map((rule) => {
      const A = fromColumns([rule([1, 0]), rule([0, 1])]);
      const lam = upperEigenvalue(A);
      const r = cabs(lam);
      if (Math.abs(det(A) - r * r) > 1e-9) throw new Error('p2：行列式不等于模的平方');
      // 特征向量 (−a12, a11 − λ)，P 的两列是虚部、实部
      const P = [
        [0, -A[0][1]],
        [-lam[1], A[0][0] - lam[0]],
      ];
      const Pinv = inverse(P);
      let point = [1, 0];
      for (let k = 0; k < 4000; k++) {
        const next = rule(point);
        if (Math.abs(norm(matVec(Pinv, next)) / norm(matVec(Pinv, point)) - r) > 1e-9) throw new Error('p2：伸缩倍数不一致');
        point = norm(next) > 1e100 ? next.map((x) => x / 1e100) : next;
      }
      return r;
    });

    // p3
    const p3 = upperEigenvalue([
      [2, -5],
      [1, 0],
    ]);

    // p4
    const A4 = [
      [3, -2],
      [4, -1],
    ];
    const lambda: Cx = [1, 2];
    if (cabs(csub(upperEigenvalue(A4), lambda)) > 1e-9) throw new Error('p4：1 + 2i 不是特征值');
    // 第一行：(a11 − λ)·1 + a12·y = 0
    const y = cdiv(csub([0, 0], csub([A4[0][0], 0], lambda)), [A4[0][1], 0]);
    const v: Cx[] = [[1, 0], y];
    const Av = A4.map((row) => cmul([row[0], 0], v[0]).map((x, k) => x + cmul([row[1], 0], v[1])[k]) as Cx);
    const lv = v.map((z) => cmul(lambda, z));
    if (Av.some((z, i) => cabs(csub(z, lv[i])) > 1e-12)) throw new Error('p4：Av ≠ λv');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: y },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
