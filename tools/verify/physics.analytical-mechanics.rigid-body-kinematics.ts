// 独立验算 physics.analytical-mechanics.rigid-body-kinematics 的 p1–p4（简单题、中等题）。
// 欧拉角给成时间的函数，R(t) = R_z(φ)R_x(θ)R_z(ψ) 直接乘出来；角速度由体坐标轴的速度数值地求
// （ω = ½ Σ e'_k × ė'_k，见 _rigid.ts），点的速度直接对 R(t)ρ 数值求导；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.rigid-body-kinematics.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, derivative, type Mat } from './physics.analytical-mechanics._mech.ts';
import {
  angularVelocity,
  column,
  cross,
  det3,
  eulerMatrix,
  matMul,
  matVec,
  norm,
  Rz,
  transpose,
} from './physics.analytical-mechanics._rigid.ts';

/** 欧拉角从 (φ₀, θ₀, ψ₀) 出发、以给定的变化率匀速变化时的取向。 */
const motion =
  (start: [number, number, number], rates: [number, number, number]) =>
  (t: number): Mat =>
    eulerMatrix(start[0] + rates[0] * t, start[1] + rates[1] * t, start[2] + rates[2] * t);

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.rigid-body-kinematics',
  notes: {
    p1: '办法一：连线的转动 Rz(t) 乘相对连线的自转 Rz(3t)，数值求合成的角速度，是连线角速度的 4 倍。办法二：不拆转动，A 的圆心走半径 R + R/3 的圆，由「A 上和 B 相接的那一点此刻速度为零」逐步解出 A 的角速度，积分一周得总转角。',
    p2: '逐个验 RᵀR = I（各元素偏差小于 1e-12）和 det R = 1。',
    p3: 'ω = Ω e₃ + s e₃′ 直接写成矢量，用叉积求它和 e₃′ 的夹角（角太小，反余弦不准），乘地球半径。另把 Ω/s 放大到 10⁻³、10⁻⁴ 量级，由 R(t) 数值求角速度的夹角，除以 Ω/s 后趋于 sin 23.4°，再按比例缩回真实的 Ω/s。',
    p4: 'r(t) = R(t)·(0.5, 0, 0)，对时间数值求导得速度，此刻的 φ 取 0.4，另取 2.5（φ 不影响速率）；和由体分量 ω′₂ = −1、ω′₃ = 2 算出的 0.5·√(ω′₂² + ω′₃²) 核对。',
  },
  compute() {
    // p1：圆 A 半径 1/3，贴着半径 1 的圆 B 外缘滚一周，连线以角速度 1 转
    const composed = angularVelocity((t) => matMul(Rz(t), Rz(3 * t)), 0.4)[2];
    const [rA, rB] = [1 / 3, 1];
    const steps = 2000;
    let turned = 0;
    for (let i = 0; i < steps; i++) {
      const b = (2 * Math.PI * (i + 0.5)) / steps;
      const center = (s: number): number[] => [(rA + rB) * Math.cos(s), (rA + rB) * Math.sin(s)];
      const v = [0, 1].map((k) => derivative((s) => center(s)[k], b));
      // 相接的点在圆心指向 B 圆心的方向 d = −rA(cos b, sin b)，v + ω × d = 0，ω 沿 z 轴
      const d = [-rA * Math.cos(b), -rA * Math.sin(b)];
      const w = (v[0] * d[1] - v[1] * d[0]) / (d[0] ** 2 + d[1] ** 2);
      if (Math.hypot(v[0] - w * d[1], v[1] + w * d[0]) > 1e-8) throw new Error('p1 相接的点速度不为零');
      turned += (w * 2 * Math.PI) / steps;
    }
    const p1 = agree(agree(composed, turned / (2 * Math.PI), 'p1 两种算法'), 4, 'p1 圈数');

    // p2
    const options: Mat[] = [
      [
        [0, -1, 0],
        [1, 0, 0],
        [0, 0, 1],
      ],
      [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, -1],
      ],
      [
        [1, 1, 0],
        [0, 1, 0],
        [0, 0, 1],
      ],
      [
        [0, 0, 1],
        [1, 0, 0],
        [0, 1, 0],
      ],
    ];
    const isRotation = (R: Mat): boolean => {
      const RtR = matMul(transpose(R), R);
      const orthogonal = RtR.every((row, i) => row.every((x, j) => Math.abs(x - (i === j ? 1 : 0)) < 1e-12));
      return orthogonal && Math.abs(det3(R) - 1) < 1e-12;
    };
    const p2 = chosen(options.map(isRotation));

    // p3：160 年兜 2°，每天自转一圈，倾角 23.4°，地球半径 6.37e8 cm
    const tilt = (23.4 * Math.PI) / 180;
    const ratio = 2 / 360 / (160 * 365.25); // Ω/s
    const axis = [Math.sin(tilt), 0, Math.cos(tilt)]; // 对称轴 e₃′
    const omega = [axis[0], axis[1], axis[2] + ratio]; // 以 s 为单位
    const angle = norm(cross(omega, axis)) / norm(omega);
    const slopes = [1e-3, 1e-4].map((e) => {
      const R = motion([0.3, tilt, 0.8], [e, 0, 1]);
      const w = angularVelocity(R, 0);
      return norm(cross(w, column(R(0), 2))) / norm(w) / e;
    });
    const slope = slopes[1] + (slopes[1] - slopes[0]) / 9; // 外推到 Ω/s → 0
    const p3 = agree(
      agree(angle * 6.37e8, slope * ratio * 6.37e8, 'p3 两种算法', 1e-5),
      6.37e8 * Math.sin(tilt) * ratio,
      'p3 距离（厘米）',
    );

    // p4
    const speeds4 = [0.4, 2.5].map((phi) => {
      const R = motion([phi, Math.PI / 3, Math.PI / 2], [2, 1, 1]);
      const v = [0, 1, 2].map((i) => derivative((s) => matVec(R(s), [0.5, 0, 0])[i], 0));
      return norm(v);
    });
    const p4 = agree(agree(speeds4[0], speeds4[1], 'p4 不同 φ'), 0.5 * Math.sqrt(1 + 4), 'p4 速率');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
