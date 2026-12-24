// 独立验算 math.linear-algebra.cross-product 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.cross-product.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, cross, det, dot, matVec, norm, rng, scale, solve, sub, type Mat, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.cross-product',
  notes: {
    p1: '九个位置逐个换，从 −200 到 200 每隔 1/2 试一个数，看叉积在哪里对得上；再把差写成那个数的一次式，在全体实数里解，看哪个位置有解。',
    p2: '判据是和 u 垂直、长度不超过 9。能取到的，造出 v = (w × u)/|u|² + t u 核对；取不到的，在长度是 3 的 v 组成的球面上密集取点，叉积都离它有一段距离。',
    p3: '任取许多三角形，解二元方程组求三个交点，用鞋带公式算面积比；再和劳斯定理的公式核对。',
    p4: '看三个方向排成的行列式的正负号；再穷举正方体的 24 个转动，看有没有一个把模型转成样品。',
  },
  compute() {
    // p1
    const printed = [2, -5, 3, 2, 4, -1, 2, 8, 12];
    const gap = (place: number, x: number): Vec => {
      const nine = printed.map((value, i) => (i === place ? x : value));
      return sub(cross(nine.slice(0, 3), nine.slice(3, 6)), nine.slice(6, 9));
    };
    const tried: number[][] = [];
    const solvedP1: number[][] = [];
    for (let place = 0; place < 9; place++) {
      for (let x = -400; x <= 400; x++) if (norm(gap(place, x / 2)) === 0) tried.push([place + 1, x / 2]);
      // 差是 x 的一次式：gap(x) = gap(0) + x · slope。最小二乘的 x 要使差正好为零。
      const slope = sub(gap(place, 1), gap(place, 0));
      const x = -dot(gap(place, 0), slope) / dot(slope, slope);
      if (norm(gap(place, x)) < 1e-9) solvedP1.push([place + 1, x]);
    }
    if (tried.length !== 1 || solvedP1.length !== 1) throw new Error('p1：改法不唯一');
    if (norm(sub(tried[0], solvedP1[0])) > 1e-9) throw new Error('p1：两种算法不一致');
    const p1 = tried[0];

    // p2
    const u = [1, 2, 2];
    const claims = [
      [2, 4, 4],
      [5, -1, -1],
      [0, 7, -7],
      [-6, 6, -3],
      [0, 0, 0],
    ];
    const nearest = claims.map(() => Infinity);
    const n = 600;
    for (let i = 0; i <= n; i++)
      for (let j = 0; j < 2 * n; j++) {
        const polar = (i * Math.PI) / n;
        const azimuth = (j * Math.PI) / n;
        const v = [3 * Math.sin(polar) * Math.cos(azimuth), 3 * Math.sin(polar) * Math.sin(azimuth), 3 * Math.cos(polar)];
        const w = cross(u, v);
        claims.forEach((claim, k) => {
          nearest[k] = Math.min(nearest[k], norm(sub(w, claim)));
        });
      }
    const p2: number[] = [];
    claims.forEach((w, k) => {
      const possible = dot(w, u) === 0 && dot(w, w) <= 81;
      if (possible) {
        const across = scale(1 / dot(u, u), cross(w, u));
        const t = Math.sqrt(Math.max(0, 9 - dot(across, across)) / dot(u, u));
        const v = add(across, scale(t, u));
        if (Math.abs(norm(v) - 3) > 1e-9 || norm(sub(cross(u, v), w)) > 1e-9) throw new Error('p2：造出的 v 不对');
        p2.push(k + 1);
      }
      // 相邻取点最多差 0.02 左右，叉积最多差 0.06 左右。
      if (possible !== nearest[k] < 0.1) throw new Error(`p2：第 ${k + 1} 个选项两种办法不一致`);
    });

    // p3
    const random = rng(20261224);
    const area = (P: Vec, Q: Vec, R: Vec) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0])) / 2;
    const along = (P: Vec, Q: Vec, t: number): Vec => add(P, scale(t, sub(Q, P)));
    const meet = (P: Vec, Q: Vec, R: Vec, S: Vec): Vec => {
      const d = sub(Q, P);
      const e = sub(R, S);
      const [s] = solve(
        [
          [d[0], e[0]],
          [d[1], e[1]],
        ],
        sub(R, P),
      );
      return along(P, Q, s);
    };
    // 劳斯定理：BD:DC = CE:EA = AF:FB = 1:2。
    const r = 1 / 2;
    const p3 = (r ** 3 - 1) ** 2 / (r * r + r + 1) ** 3;
    for (let k = 0; k < 200; k++) {
      const [A, B, C] = [0, 1, 2].map(() => [10 * random(), 10 * random()]);
      if (area(A, B, C) < 1) continue;
      const D = along(B, C, 1 / 3);
      const E = along(C, A, 1 / 3);
      const F = along(A, B, 1 / 3);
      const ratio = area(meet(A, D, B, E), meet(B, E, C, F), meet(C, F, A, D)) / area(A, B, C);
      if (Math.abs(ratio - p3) > 1e-9) throw new Error('p3：两种算法不一致');
    }

    // p4
    const [P, Q, R, S] = [
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
    ];
    const sample = [P, Q, R];
    const models = [
      [R, S, P],
      [Q, R, P],
      [P, Q, S],
      [S, R, P],
      [Q, P, R],
    ];
    const rotations: Mat[] = [];
    for (const order of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]])
      for (let signs = 0; signs < 8; signs++) {
        const M = order.map((column, row) => [0, 1, 2].map((j) => (j === column ? ((signs >> row) & 1 ? -1 : 1) : 0)));
        if (det(M) > 0) rotations.push(M);
      }
    if (rotations.length !== 24) throw new Error('p4：转动的个数不对');
    const p4: number[] = [];
    models.forEach((model, k) => {
      const sameSign = det(model) * det(sample) > 0;
      const turns = rotations.some((M) => model.every((direction, i) => norm(sub(matVec(M, direction), sample[i])) < 1e-9));
      if (sameSign !== turns) throw new Error(`p4：第 ${k + 1} 个选项两种办法不一致`);
      if (turns) p4.push(k + 1);
    });

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
