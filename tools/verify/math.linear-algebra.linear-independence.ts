// 独立验算 math.linear-algebra.linear-independence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.linear-independence.ts
// 线性无关用施密特正交化判断（一个都不丢就是无关），不用消元；另外用混合积、行列式或直接找反例核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, det, dot, matMul, matVec, spanDim, transpose, triple, type Mat, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.linear-independence',
  notes: {
    p1: '现在的三根轴添上选项那根轴再正交化，个数变多的就是抵消不了；再从三层框架的旋转矩阵出发，中间那层取 90°，对三个角各求一次数值导数得到真正的转轴，看选项在垂直于这些转轴的方向上有没有分量。',
    p2: '每组向量做施密特正交化，一个都没丢的就是线性无关。',
    p3: '每种装法逐一去掉一只，剩下三根轴正交化后仍是 3 个才算够用；再用混合积不为零核对。',
    p4: '写出 n 个人的和的方阵，用消元算的行列式是不是零判断；再直接验：给每个人的年龄轮流加 1、减 1，看报出的数变不变，奇数个人时用「总和减去不相邻的和」把一组年龄还原。',
  },
  compute() {
    // p1
    const axes: Vec[] = [
      [1, 0, 0],
      [0, 1, 0],
      [1, 0, 0],
    ];
    const turns: Vec[] = [
      [1, 0, 0],
      [1, 1, 0],
      [0, 1, 0],
      [1, 0, 1],
      [0, 0, 1],
    ];
    const rx = (t: number): Mat => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]];
    const ry = (t: number): Mat => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]];
    const rz = (t: number): Mat => [[Math.cos(t), -Math.sin(t), 0], [Math.sin(t), Math.cos(t), 0], [0, 0, 1]];
    const frame = (a: number, b: number, c: number): Mat => matMul(matMul(rx(a), ry(b)), rz(c));
    const h = 1e-5;
    const q = Math.PI / 2;
    // 转轴：R' Rᵀ 是反对称的，三个数就是轴
    const axisOf = (P: Mat, M: Mat): Vec => {
      const W = matMul(P.map((row, i) => row.map((v, j) => (v - M[i][j]) / (2 * h))), transpose(frame(0, q, 0)));
      return [W[2][1], W[0][2], W[1][0]];
    };
    const real = [axisOf(frame(h, q, 0), frame(-h, q, 0)), axisOf(frame(0, q + h, 0), frame(0, q - h, 0)), axisOf(frame(0, q, h), frame(0, q, -h))];
    if (real.some((v, i) => v.some((t, j) => Math.abs(t - axes[i][j]) > 1e-6))) throw new Error('p1：题面的三根轴和旋转矩阵对不上');
    const normal = cross(real[0], real[1]);
    const p1 = turns.flatMap((t, i) => {
      const lost = spanDim([...axes, t]) > spanDim(axes);
      if (lost !== Math.abs(dot(normal, t)) > 1e-6) throw new Error('p1：两种算法不一致');
      return lost ? [i + 1] : [];
    });

    // p2
    const groups = [
      [
        [1, 2],
        [3, 4],
      ],
      [
        [1, 0, 1],
        [2, 0, 2],
      ],
      [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 0],
      ],
      [
        [1, 1, 0],
        [0, 1, 1],
        [1, 0, 1],
      ],
      [
        [1, 2],
        [2, 1],
        [1, 1],
      ],
    ];
    const p2 = groups.flatMap((g, i) => (spanDim(g) === g.length ? [i + 1] : []));

    // p3
    const x = [1, 0, 0];
    const y = [0, 1, 0];
    const z = [0, 0, 1];
    const wheels: Vec[][] = [
      [x, y, z, [1, 1, 1]],
      [x, y, z, [1, 1, 0]],
      [[1, 1, 1], [1, 2, 3], [0, 1, 2], x],
      [[1, -1, 0], [0, 1, -1], [-1, 0, 1], [1, 1, 1]],
      [[1, 1, 1], [1, -1, 1], [-1, -1, 1], [-1, 1, 1]],
    ];
    const p3 = wheels.flatMap((w, i) => {
      const left = w.map((_, k) => w.filter((_, j) => j !== k));
      const ok = left.every((t) => spanDim(t) === 3);
      if (ok !== left.every((t) => Math.abs(triple(t[0], t[1], t[2])) > 1e-9)) throw new Error('p3：两种算法不一致');
      return ok ? [i + 1] : [];
    });

    // p4
    const p4 = [4, 5, 6, 8, 9].flatMap((n, i) => {
      // 第 k 行：第 k 个人和右边那个人的和
      const S: Mat = Array.from({ length: n }, (_, k) => Array.from({ length: n }, (_, j) => (j === k || j === (k + 1) % n ? 1 : 0)));
      const ok = Math.abs(det(S)) > 1e-9;
      if (ok !== (spanDim(transpose(S)) === n)) throw new Error('p4：两种算法不一致');
      const ages = Array.from({ length: n }, (_, j) => 20 + ((j * 7) % 11));
      const sums = matVec(S, ages);
      if (n % 2 === 0) {
        const other = matVec(S, ages.map((a, j) => a + (j % 2 ? -1 : 1)));
        if (ok || other.some((t, k) => t !== sums[k])) throw new Error('p4：轮流加减 1 的反例不成立');
      } else {
        const total = sums.reduce((a, b) => a + b, 0) / 2;
        const back = ages.map((_, j) => {
          let rest = total;
          for (let k = 1; k < n; k += 2) rest -= sums[(j + k) % n];
          return rest;
        });
        if (!ok || back.some((a, j) => Math.abs(a - ages[j]) > 1e-9)) throw new Error('p4：没能还原年龄');
      }
      return ok ? [i + 1] : [];
    });

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
