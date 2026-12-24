// 独立验算 math.linear-algebra.matrices 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.matrices.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, fromColumns, identity, matMul, matVec, scale } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.matrices',
  notes: {
    p1: '每一行的两个数在 0 到 99 里全部试一遍，各只有一组满足报回来的数。另一种办法：对 100 作带余除法，再用矩阵乘向量核对。',
    p2: '四步的 16 种次序全部乘出来，只有一种得到题里的矩阵，并且 16 个矩阵两两不同。另一种办法：从题里的矩阵出发，大的一行减去另一行，一步步退回单位矩阵。',
    p3: '由线性：A(3, −2) = 3Ae₁ − 2Ae₂；再用两列拼成 A 按行算一次核对。',
    p4: 'A 连乘 5 次，取右上角。',
  },
  compute() {
    // p1
    const reply = [3107, 542];
    const p1 = reply.flatMap((r) => {
      const found: number[][] = [];
      for (let u = 0; u < 100; u++) for (let v = 0; v < 100; v++) if (u + 100 * v === r) found.push([u, v]);
      if (found.length !== 1) throw new Error('p1：不是恰有一组');
      return found[0];
    });
    const rows = reply.map((r) => [r % 100, Math.floor(r / 100)]);
    if (rows.flat().join() !== p1.join() || matVec(rows, [1, 100]).join() !== reply.join()) throw new Error('p1：两种办法不一致');

    // p2
    const steps: Record<string, number[][]> = {
      A: fromColumns([[1, 0], [1, 1]]), // 第二个数加到第一个上
      B: fromColumns([[1, 1], [0, 1]]), // 第一个数加到第二个上
    };
    const target = [
      [3, 5],
      [1, 2],
    ];
    const products = new Map<string, string>();
    for (let k = 0; k < 16; k++) {
      const order = [8, 4, 2, 1].map((bit) => (k & bit ? 'B' : 'A'));
      const M = order.reduce((P, s) => matMul(steps[s], P), identity(2));
      products.set(M.join(';'), order.join(''));
    }
    if (products.size !== 16) throw new Error('p2：有两种次序得到同一个矩阵');
    const p2 = [...(products.get(target.join(';')) ?? '')];
    const undone: string[] = [];
    let [top, bottom] = target;
    while (top.join() !== '1,0' || bottom.join() !== '0,1') {
      if (top.every((x, j) => x >= bottom[j])) {
        top = add(top, scale(-1, bottom));
        undone.unshift('A');
      } else if (bottom.every((x, j) => x >= top[j])) {
        bottom = add(bottom, scale(-1, top));
        undone.unshift('B');
      } else throw new Error('p2：退不回去');
    }
    if (undone.join('') !== p2.join('')) throw new Error('p2：两种办法不一致');

    // p3
    const Ae1 = [2, 1];
    const Ae2 = [-1, 3];
    const p3 = add(scale(3, Ae1), scale(-2, Ae2));
    const check = matVec(fromColumns([Ae1, Ae2]), [3, -2]);
    if (check.some((v, i) => Math.abs(v - p3[i]) > 1e-12)) throw new Error('p3：两种算法不一致');

    // p4
    let P = [
      [1, 0],
      [0, 1],
    ];
    for (let k = 0; k < 5; k++)
      P = matMul(P, [
        [1, 2],
        [0, 1],
      ]);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'sequence', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: P[0][1] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
