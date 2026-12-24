// 独立验算 math.linear-algebra.determinant 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.determinant.ts
// 面积、体积不用行列式：三角形用海伦公式，平行六面体用底面积乘高；朝向用转角判断，行列式按排列展开，用消元核对。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { argMin, det, dot, norm, orthonormalize, permDet, scale, sub, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.determinant',
  notes: {
    p1: '把每条规则用在照片上：取 (1,0) 到 (0,1) 的带正负号的转角（atan2），原来是正的，变成负的就是翻了朝向；再用按排列展开的行列式的符号核对。',
    p2: '照题面的式子，把九个数代进左右两边，用整数乘出来比较；再用消元算的行列式是不是零核对。莱布尼茨自己那九个数也核对两边都是 21420。',
    p3: '三条边长由距离算出，用海伦公式求面积。',
    p4: '体积 = 底面积 × 高：底是后两条棱的平行四边形（面积用点积算），高是第一条棱减去在底面上的投影后的长度。对 k 用黄金分割法求体积的最小值点，核对那里体积为零，并且消元算的行列式只在这一点为零。',
  },
  compute() {
    // p1
    const rules: ((x: number, y: number) => Vec)[] = [
      (x, y) => [-x, -y],
      (x, y) => [-y, x],
      (x, y) => [x, -y],
      (x, y) => [-x + y, -x - y],
      (x, y) => [2 * x + 3 * y, x + y],
    ];
    const p1 = rules.flatMap((f, i) => {
      const e1 = f(1, 0);
      const e2 = f(0, 1);
      let turn = Math.atan2(e2[1], e2[0]) - Math.atan2(e1[1], e1[0]);
      if (turn > Math.PI) turn -= 2 * Math.PI;
      if (turn < -Math.PI) turn += 2 * Math.PI;
      const flipped = turn < 0;
      if (flipped !== permDet([[e1[0], e2[0]], [e1[1], e2[1]]]) < 0) throw new Error('p1：两种算法不一致');
      return flipped ? [i + 1] : [];
    });

    // p2
    const sides = (m: number[]): [number, number] => [
      m[0] * m[4] * m[8] + m[1] * m[5] * m[6] + m[2] * m[3] * m[7],
      m[0] * m[5] * m[7] + m[1] * m[3] * m[8] + m[2] * m[4] * m[6],
    ];
    if (sides([10, 11, 12, 20, 21, 22, 30, 31, 32]).some((x) => x !== 21420)) throw new Error('p2：莱布尼茨的九个数对不上 21420');
    const isPrime = (n: number): boolean => n > 1 && Array.from({ length: n }, (_, d) => d).every((d) => d < 2 || n % d !== 0);
    const nine = (f: (i: number) => number): number[] => Array.from({ length: 9 }, (_, i) => f(i));
    const fib = [1, 1];
    while (fib.length < 9) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    const sets = [
      nine((i) => 2 ** i),
      fib,
      nine((i) => (i + 1) ** 2),
      nine((i) => (i === 8 ? 10 : i + 1)),
      Array.from({ length: 30 }, (_, n) => n)
        .filter(isPrime)
        .slice(0, 9),
    ];
    const p2 = sets.flatMap((m, i) => {
      const [l, r] = sides(m);
      const zero = Math.abs(det([m.slice(0, 3), m.slice(3, 6), m.slice(6)])) < 1e-6;
      if ((l === r) !== zero) throw new Error('p2：两种算法不一致');
      return l === r ? [i + 1] : [];
    });

    // p3
    const P = [1, 1];
    const Q = [4, 2];
    const R = [2, 5];
    const a = norm(sub(Q, R));
    const b = norm(sub(P, R));
    const c = norm(sub(P, Q));
    const s = (a + b + c) / 2;
    const p3 = Math.sqrt(s * (s - a) * (s - b) * (s - c));

    // p4
    const volume = (k: number): number => {
      const e1 = [1, 2, 3];
      const e2 = [0, 1, k];
      const e3 = [2, 1, 1];
      const base = Math.sqrt(dot(e2, e2) * dot(e3, e3) - dot(e2, e3) ** 2);
      const height = norm(orthonormalize([e2, e3]).reduce((w: Vec, q) => sub(w, scale(dot(w, q), q)), e1));
      return base * height;
    };
    const kMin = argMin(volume, -10, 10);
    if (volume(kMin) > 1e-6) throw new Error('p4：最小的体积不是零');
    const ks = rootsOf(
      (k) =>
        det([
          [1, 0, 2],
          [2, 1, 1],
          [3, k, 1],
        ]),
      -10.0123,
      9.9871,
      4000,
    );
    if (ks.length !== 1 || Math.abs(ks[0] - kMin) > 1e-6) throw new Error('p4：行列式的零点对不上');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: ks[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
