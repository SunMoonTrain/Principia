// 独立验算 math.linear-algebra.dual-space 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.dual-space.ts
// 线性函数在 R^n 上写成系数 (a_1, …, a_n)，由它在一组基上的值解方程组定出来；多项式按系数表示。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { dot, matVec, polyDeriv, polyEval, rng, solve, transpose, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.dual-space',
  notes: {
    p1: '办法一：麦金尼的四个读数排成矩阵（两列是纯 a、纯 b），消元求逆，乘 1000，和阿农的四个系数逐个比相对误差，核对题面说的「三个不到千分之三，另一个约百分之四」，取逆矩阵里那个数。办法二：不求逆，保留另外三个系数，把每个系数轮流当未知数，由「遇到另一种纯溶液该报 0」解出来，再看遇到自己的纯溶液是不是报约 1000，只有改 2.69 这一种改法行得通；解出的数和办法一相差在容差内。',
    p2: '按线性展开：f(2, −1, 3) = 2f(e₁) − f(e₂) + 3f(e₃)。',
    p3: '对偶基 f_i 取 x^i 的系数，所以 a、b、c 就是 f 在 1、x、x² 上的值；再随机取 20 个多项式核对 f(p) = a·p₀ + b·p₁ + c·p₂。',
    p4: '由 f(b₁) = 2、f(b₂) = −1 解出 f 在标准坐标下的系数，再算 f(c₁)、f(c₂)。',
  },
  compute() {
    // p1
    const pureA: Vec = [82.04, 16.75]; // 663、645 纳米的读数，每升 1000 毫克
    const pureB: Vec = [9.27, 45.6];
    const arnon = [
      [12.7, -2.69],
      [-4.68, 22.9],
    ];
    // 办法一：对偶基的 1000 倍
    const dual = [solve([pureA, pureB], [1000, 0]), solve([pureA, pureB], [0, 1000])];
    const off: Array<[number, number]> = [];
    dual.forEach((row, i) =>
      row.forEach((x, j) => {
        const rel = Math.abs(arnon[i][j] / x - 1);
        if (rel < 0.003) return;
        if (Math.abs(rel - 0.04) > 0.002) throw new Error('p1：题面说的误差不对');
        off.push([i, j]);
      }),
    );
    if (off.length !== 1) throw new Error('p1：差约百分之四的系数不是恰好一个');
    const p1 = Math.abs(dual[off[0][0]][off[0][1]]);
    // 办法二：轮流改一个系数，使「另一种纯溶液报 0」，再看自己的纯溶液报多少
    const works: number[] = [];
    for (const [i, own, other] of [
      [0, pureA, pureB],
      [1, pureB, pureA],
    ] as Array<[number, Vec, Vec]>) {
      if (Math.abs(dot(arnon[i], other)) < 1) continue; // 这个公式本来就对得上
      for (const j of [0, 1]) {
        const fixed = [...arnon[i]];
        fixed[j] = -(arnon[i][1 - j] * other[1 - j]) / other[j];
        if (Math.abs(dot(fixed, own) - 1000) < 5) works.push(Math.abs(fixed[j]));
      }
    }
    if (works.length !== 1 || Math.abs(works[0] - p1) > 0.008) throw new Error('p1：两种办法不一致');

    // p2
    const values = [4, 1, -2];
    const p2 = [2, -1, 3].reduce((s, x, i) => s + x * values[i], 0);

    // p3
    const f = (p: number[]): number => polyEval(p, 1) + polyEval(polyDeriv(p), 0);
    const p3 = [[1], [0, 1], [0, 0, 1]].map(f);
    const rand = rng(21);
    for (let trial = 0; trial < 20; trial++) {
      const p = [rand() * 4 - 2, rand() * 4 - 2, rand() * 4 - 2];
      if (Math.abs(f(p) - dot(p3, p)) > 1e-9) throw new Error('p3：展开不对');
    }

    // p4
    const B4 = [
      [1, 0],
      [1, 1],
    ];
    const coef: Vec = solve(B4, [2, -1]);
    const C4 = [
      [1, 1],
      [0, 1],
    ];
    const p4 = matVec(C4, coef);
    // 换一种算法核对：c_k 在 B 下的坐标排成 P_{B←C}，行 [f]_B 乘它
    const P = transpose(C4.map((c) => solve(transpose(B4), c)));
    const viaP = [0, 1].map((k) => [2, -1].reduce((s, x, j) => s + x * P[j][k], 0));
    if (viaP.some((x, i) => Math.abs(x - p4[i]) > 1e-12)) throw new Error('p4：两种算法不一致');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
