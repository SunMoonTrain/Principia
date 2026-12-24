// 独立验算 physics.analytical-mechanics.inertia-tensor 的 p1–p4（简单题、中等题）。
// 刚体换成一组质点：均匀的板和立方体取高斯-勒让德节点上的质点（每一维 3 个节点，二次多项式的积分是精确的），
// 惯性张量、角动量都按质点逐个求和；力矩由 L(t) 对时间数值求导；转体的圈数从积分出的运动里数。再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.inertia-tensor.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, derivative, dot, integrateTo, solve, type Mat, type Vec } from './physics.analytical-mechanics._mech.ts';
import {
  cross,
  diag,
  matMul,
  matVec,
  norm,
  rigidDerivative,
  rigidState,
  Rx,
  Ry,
  Rz,
  stateR,
  transpose,
} from './physics.analytical-mechanics._rigid.ts';

interface Point {
  m: number;
  r: Vec;
}

const GAUSS = [
  [-Math.sqrt(3 / 5), 5 / 9],
  [0, 8 / 9],
  [Math.sqrt(3 / 5), 5 / 9],
];

/** 质量 M 的均匀长方体 [lo, hi]（某一维长度为 0 时是薄板），换成 27 个高斯-勒让德节点上的质点。 */
function box(M: number, lo: Vec, hi: Vec): Point[] {
  const pts: Point[] = [];
  for (const [a, wa] of GAUSS)
    for (const [b, wb] of GAUSS)
      for (const [c, wc] of GAUSS) {
        const u = [a, b, c];
        pts.push({ m: (M * wa * wb * wc) / 8, r: u.map((ui, i) => (lo[i] + hi[i]) / 2 + (ui * (hi[i] - lo[i])) / 2) });
      }
  return pts;
}

/** 对原点的惯性张量 I_jk = Σ m (r² δ_jk − x_j x_k)。 */
const tensor = (pts: Point[]): Mat =>
  [0, 1, 2].map((j) =>
    [0, 1, 2].map((k) => pts.reduce((s, { m, r }) => s + m * ((j === k ? dot(r, r) : 0) - r[j] * r[k]), 0)),
  );

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.inertia-tensor',
  notes: {
    p1: '均匀立方体 [−1, 1]³ 加上 ±0.6(1, 1, 1) 处的两颗铅珠。一是直接对各质点求 Σ m r × (ω × r)，看它和 ω 平行不平行；二是由惯性张量的非对角部分判断 I n ∥ n；两种结论相同才算。',
    p2: '取 a = 1、b = 2 和 a = 0.3、b = 0.7 两块板，算出对中心的惯性张量：A 看惯量积，B 看 I₃₃ − I₁₁ − I₂₂，C 看板面里与 1 轴成 0.3 rad 的轴是否满足 In ∥ n，D 看对角线方向是否满足 In ∥ n。',
    p3: '一是把 L = Iω 沿纵轴、横向各写一条，解 φ̇、ψ̇ 的线性方程组，取比；二是让主转动惯量 (15, 15, 1) 的自由刚体从纵轴和 L 成 82° 的取向出发，按 L 守恒积分，从转动矩阵读出欧拉角 φ、ψ，展开后取总转角之比；和 14 sin 8° 核对。',
    p4: '盘的对称轴在 t = 0 时偏离转轴 γ，R(t) = R_z(ωt)R_y(γ)，L(t) = R I′ Rᵀ ω（I′ = diag(¼MR², ¼MR², ½MR²)），在两个时刻数值求 dL/dt 的大小，两者一样；和 ω²(I₃ − I₁) sinγ cosγ 核对。',
  },
  compute() {
    // p1：骰子 [−1, 1]³，铅珠在 ±0.6(1, 1, 1)
    const die: Point[] = [
      ...box(1, [-1, -1, -1], [1, 1, 1]),
      { m: 0.2, r: [0.6, 0.6, 0.6] },
      { m: 0.2, r: [-0.6, -0.6, -0.6] },
    ];
    const axes = [
      [0, 0, 1],
      [1, 1, 0],
      [1, 1, 1],
      [1, 1, -1],
      [1, -1, 0],
    ];
    const flags1 = axes.map((w) => {
      const L = die.reduce((s, { m, r }) => cross(r, cross(w, r)).map((x, i) => s[i] + m * x), [0, 0, 0]);
      const bySum = norm(cross(L, w)) < 1e-10;
      const I = tensor(die);
      const byTensor = norm(cross(matVec(I, w), w)) < 1e-10;
      const byHand = Math.abs(w[0] + w[1] + w[2]) < 1e-12 || norm(cross(w, [1, 1, 1])) < 1e-12;
      if (bySum !== byTensor || bySum !== byHand) throw new Error('p1 几种算法不一致');
      return bySum;
    });
    const p1 = chosen(flags1);

    // p2：薄板在 z = 0 平面里，中心在原点
    const parallel = (I: Mat, n: Vec): boolean => norm(cross(matVec(I, n), n)) < 1e-10;
    const flags2 = [
      [1, 2],
      [0.3, 0.7],
    ].map(([a, b]) => {
      const I = tensor(box(1, [-a / 2, -b / 2, 0], [a / 2, b / 2, 0]));
      const products = Math.max(Math.abs(I[0][1]), Math.abs(I[0][2]), Math.abs(I[1][2]));
      return [
        products < 1e-12,
        Math.abs(I[2][2] - I[0][0] - I[1][1]) < 1e-12,
        parallel(I, [Math.cos(0.3), Math.sin(0.3), 0]),
        parallel(I, [a / Math.hypot(a, b), b / Math.hypot(a, b), 0]),
      ];
    });
    if (flags2[0].some((f, i) => f !== flags2[1][i])) throw new Error('p2 两块板的结论不同');
    const p2 = chosen(flags2[0]);

    // p3：横向 15、纵轴 1，纵轴和 L（沿 z）成 82°
    const tilt = (8 * Math.PI) / 180;
    const rates = solve(
      [
        [15 * Math.cos(tilt), 0],
        [Math.sin(tilt), 1],
      ],
      [Math.cos(tilt), Math.sin(tilt)],
    )!;
    const f3 = rigidDerivative(diag([15, 15, 1]));
    let y3: Float64Array = Float64Array.from(rigidState(Rx(Math.PI / 2 - tilt), [0, 0, 15])); // φ̇ = 1
    const angles = (y: ArrayLike<number>): Vec => {
      const R = stateR(y);
      return [Math.atan2(R[0][2], -R[1][2]), Math.atan2(R[2][0], R[2][1])]; // R = R_z(φ)R_x(θ)R_z(ψ)
    };
    let last3 = angles(y3);
    const turned = [0, 0];
    for (let i = 0; i < 2000; i++) {
      y3 = integrateTo(f3, Array.from(y3), i * 0.01, (i + 1) * 0.01, 1e-3);
      const now = angles(y3);
      now.forEach((a, k) => (turned[k] += ((a - last3[k] + 3 * Math.PI) % (2 * Math.PI)) - Math.PI));
      last3 = now;
    }
    const p3 = agree(agree(turned[1] / turned[0], rates[1] / rates[0], 'p3 两种算法'), 14 * Math.sin(tilt), 'p3 圈数');

    // p4：M = 2、R = 0.3、γ = 0.01、ω = 20
    const [M4, R4, gamma, w4] = [2, 0.3, 0.01, 20];
    const Ibody = diag([0.25 * M4 * R4 ** 2, 0.25 * M4 * R4 ** 2, 0.5 * M4 * R4 ** 2]);
    const L4 = (t: number): Vec => {
      const R = matMul(Rz(w4 * t), Ry(gamma));
      return matVec(matMul(matMul(R, Ibody), transpose(R)), [0, 0, w4]);
    };
    const torque = (t: number): number => norm([0, 1, 2].map((i) => derivative((s) => L4(s)[i], t, 1e-4)));
    const p4 = agree(
      agree(torque(0), torque(0.37), 'p4 不同时刻'),
      w4 ** 2 * (Ibody[2][2] - Ibody[0][0]) * Math.sin(gamma) * Math.cos(gamma),
      'p4 力矩',
    );

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
