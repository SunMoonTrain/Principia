// 独立验算 math.linear-algebra.orthogonal-projection 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.orthogonal-projection.ts
// 投影一律解「v − Σc_j w_j 和每个 w_i 正交」的方程组，不靠基正交；再核对投影确实最近：随机挪动系数，距离只会变大。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, dot, matVec, norm, orthogonalComplement, rng, rref, scale, simpson, solve, sub, type Vec } from './math.linear-algebra._la.ts';

/** 在 w_1…w_k 张成的子空间上的投影的系数：解 Σ_j c_j⟨w_j,w_i⟩ = ⟨v,w_i⟩。 */
function projectionCoefficients(ip: (a: Vec, b: Vec) => number, ws: Vec[], v: Vec): Vec {
  const G = ws.map((wi) => ws.map((wj) => ip(wj, wi)));
  return solve(
    G,
    ws.map((wi) => ip(v, wi)),
  );
}

const combine = (ws: Vec[], c: Vec): Vec => ws.reduce((s, w, j) => add(s, scale(c[j], w)), ws[0].map(() => 0));

export const verification: Verification = {
  lesson: 'math.linear-algebra.orthogonal-projection',
  notes: {
    p1: '在平面 x + y + z = 0 里取一组不正交的基，解方程组求棱的投影，长度乘 3 − √3。另一种办法不用题面给的倍数：把立方体的 8 个顶点投到平面上，由各边的支撑线搜出放得下的最大正方形（中心对称的凸图形，正方形的中心可取在中心），核对两者相同。',
    p2: '对三个反应向量做施密特正交化，补出 W⊥ 的基，数个数。另一种办法消元：三行化成简化行阶梯形，5 减主元个数；再核对碳、氢、氧三个计数向量都和反应向量正交、线性无关。',
    p3: '解方程组求投影 p，距离的平方是 |v − p|²；再随机挪动 200 次系数，核对距离都不更小。',
    p4: '在 C[−1,1] 上用辛普森公式算内积，解 1、x 的方程组求 x³ 的投影 ax + b；再随机挪动 200 次 (a, b)，核对积分都不更小。',
  },
  compute() {
    const rand = rng(23);

    // p1
    const plane = [
      [1, -1, 0],
      [0, 1, -1],
    ];
    const edge = combine(plane, projectionCoefficients(dot, plane, [1, 0, 0]));
    const p1 = (3 - Math.sqrt(3)) * norm(edge);
    const ex = scale(1 / Math.sqrt(2), [1, -1, 0]);
    const ey = scale(1 / Math.sqrt(6), [1, 1, -2]);
    const shadow = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
      const c = [(k & 1) - 0.5, ((k >> 1) & 1) - 0.5, ((k >> 2) & 1) - 0.5];
      return [dot(c, ex), dot(c, ey)];
    });
    // 影子的支撑函数，和正方形的支撑函数逐个方向比，得到这个朝向下的最大边长
    const hexNormals = Array.from({ length: 360 }, (_, k) => [Math.cos((k * Math.PI) / 180), Math.sin((k * Math.PI) / 180)]);
    let square = 0;
    for (let deg = 0; deg < 90; deg++) {
      const corners = [0, 90, 180, 270].map((q) => [Math.cos(((deg + q) * Math.PI) / 180), Math.sin(((deg + q) * Math.PI) / 180)]);
      const radius = Math.min(...hexNormals.map((n) => Math.max(...shadow.map((p) => dot(p, n))) / Math.max(...corners.map((c) => dot(c, n)))));
      square = Math.max(square, radius * Math.sqrt(2));
    }
    if (Math.abs(square - p1) > 1e-9) throw new Error(`p1：搜出的最大正方形是 ${square}，和 ${p1} 不同`);

    // p2
    const reactions = [
      [-1, -1, 1, 1, 0],
      [0, -1, -1, 1, 1],
      [-1, 0, 2, 0, -1],
    ];
    const p2 = orthogonalComplement(reactions, 5).length;
    if (5 - rref(reactions).pivots.length !== p2) throw new Error('p2：两种办法结果不同');
    const atoms = [
      [1, 0, 1, 0, 1],
      [0, 2, 0, 2, 0],
      [0, 1, 1, 0, 2],
    ];
    if (atoms.some((a) => matVec(reactions, a).some((x) => x !== 0)) || rref(atoms).pivots.length !== 3) throw new Error('p2：碳、氢、氧的计数向量不对');

    // p3
    const w = [
      [1, 0, 1],
      [0, 1, 1],
    ];
    const v3 = [3, 1, 0];
    const c3 = projectionCoefficients(dot, w, v3);
    const dist2 = (c: Vec): number => norm(sub(v3, combine(w, c))) ** 2;
    const p3 = dist2(c3);
    for (let t = 0; t < 200; t++) {
      const c = c3.map((x) => x + (rand() - 0.5) * 2);
      if (dist2(c) < p3 - 1e-12) throw new Error('p3：找到更近的点');
    }

    // p4：多项式用系数表示，内积数值积分
    const poly = (p: Vec) => (x: number) => p.reduce((s, a, i) => s + a * x ** i, 0);
    const ip = (p: Vec, q: Vec): number => simpson((x) => poly(p)(x) * poly(q)(x), -1, 1);
    const basis = [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
    ];
    const cube = [0, 0, 0, 1];
    const [b4, a4] = projectionCoefficients(ip, basis, cube);
    const err = (a: number, b: number): number => simpson((x) => (x ** 3 - a * x - b) ** 2, -1, 1);
    for (let t = 0; t < 200; t++) {
      if (err(a4 + (rand() - 0.5), b4 + (rand() - 0.5)) < err(a4, b4) - 1e-12) throw new Error('p4：找到误差更小的一次函数');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2, exact: true },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: a4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
