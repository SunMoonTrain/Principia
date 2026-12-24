// 独立验算 physics.electromagnetism.magnetic-force-on-currents 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式 F = IL × B、τ = NIAB sinθ、转动的功 2NIAB，和霍尔效应里电力、磁力抵消的道理；
// 二是不用这些式子：沿导线对 dF = I dl × B、dτ = r × dF 数值积分；离子在两岸积累电荷的过程一步步推到稳定；
// 转动的功对数值积出的力矩再按转角积分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.magnetic-force-on-currents.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, agree, bisect, cross, integrate, loopForceTorque, norm } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.magnetic-force-on-currents',
  notes: {
    p1: 'J = ρg/B；和数值核对：取横截面积 0.5、2.5 mm² 两种铜线各 1 m，朝向从正北起每隔 1° 试一遍，对 I dl × B 数值积分，求向上的分力托住重量要的电流，取最小的那个朝向（正东），两种粗细算出的电流密度相同。',
    p2: 'NIπR²B（线圈平面和磁场平行，磁矩和磁场垂直）；和沿圆线圈对 r × (I dl × B) 数值积分再乘 N 核对；顺带核对合力为零。',
    p3: 'v = V/(Bw)，由叉积定方向；和数值核对：按一维模型让正、负离子在横向受力 q(v×B + E) 下漂移，两岸积累的电荷产生 E，从零推到稳定，量两岸的电势差随 v 的正负和大小，用二分法找出南岸高 12 mV 时的 v。',
    p4: '2NIAB；和数值核对：线圈当成面积 4.0 cm² 的圆，转角 θ 时沿线圈数值积分出力矩，再对 θ 从 0 积到 π。',
  },
  compute() {
    // p1：x 朝东、y 朝北、z 朝上
    const rho = 8.96e3;
    const g = 9.8;
    const north = 3.0e-5;
    const needed = (area: number) => {
      let best = Infinity;
      let bestDeg = -1;
      for (let deg = 0; deg < 360; deg++) {
        const a = (deg * Math.PI) / 180; // 从正北往东量
        const { F } = loopForceTorque(
          (t) => [t * Math.sin(a), t * Math.cos(a), 0],
          () => [Math.sin(a), Math.cos(a), 0],
          0,
          1,
          1,
          () => [0, north, 0],
        );
        if (F[2] <= 1e-12) continue;
        const I = (rho * area * g) / F[2];
        if (I < best) [best, bestDeg] = [I, deg];
      }
      if (bestDeg !== 90) throw new Error('p1：最省电流的朝向应是正东');
      return best / area / 1e6;
    };
    agree(needed(0.5e-6), needed(2.5e-6), 'p1 两种粗细', 1e-10);
    const p1 = agree(needed(2.5e-6), ((rho * g) / north) * 1e-6, 'p1', 1e-9);

    // p2
    const N2 = 100;
    const R2 = 0.02;
    const I2 = 0.5;
    const B2 = 0.2;
    const ring = loopForceTorque(
      (t) => [R2 * Math.cos(t), R2 * Math.sin(t), 0],
      (t) => [-R2 * Math.sin(t), R2 * Math.cos(t), 0],
      0,
      2 * Math.PI,
      I2,
      () => [B2, 0, 0],
    );
    if (norm(ring.F) > 1e-15) throw new Error('p2：匀强磁场里闭合线圈的合力应为零');
    const p2 = agree(N2 * norm(ring.tau), N2 * I2 * Math.PI * R2 * R2 * B2, 'p2');

    // p3：x 朝东、y 朝北、z 朝上；水以 v 沿 x 流，磁场沿 −z
    const Bdown = 4.5e-5;
    const width = 290;
    // 北岸减南岸的电势差：两种离子横向漂移速度 = 迁移率 ×（v×B 的 y 分量 + E_y），电荷堆在两岸改变 E_y
    const northMinusSouth = (v: number) => {
      const push = cross([v, 0, 0], [0, 0, -Bdown])[1]; // 单位正电荷受的磁力，朝北为正
      let E = 0;
      for (let i = 0; i < 400; i++) {
        const plus = 1.0 * (push + E); // 正离子往北的电流
        const minus = 0.7 * (push + E); // 负离子往南走，也算往北的电流
        E -= 0.05 * (plus + minus); // 北岸积累正电荷，E 朝南
      }
      return -E * width; // 电势沿 −E 的方向升高
    };
    const v3 = bisect((v) => northMinusSouth(v) + 12e-3, -5, 5);
    const p3 = agree(v3, -12e-3 / (Bdown * width), 'p3', 1e-9);

    // p4：线圈在 xz 平面里转动，磁场沿 z；θ 是磁矩和磁场的夹角
    const N4 = 50;
    const A4 = 4.0e-4;
    const I4 = 2.0;
    const B4 = 0.5;
    const R4 = Math.sqrt(A4 / Math.PI);
    const torqueAt = (theta: number) => {
      // 磁矩方向 (sinθ, 0, cosθ)；线圈平面由 u = (cosθ, 0, −sinθ) 和 y 轴张成
      const u: V3 = [Math.cos(theta), 0, -Math.sin(theta)];
      const res = loopForceTorque(
        (t) => [R4 * (Math.cos(t) * u[0]), R4 * Math.sin(t), R4 * (Math.cos(t) * u[2])],
        (t) => [-R4 * Math.sin(t) * u[0], R4 * Math.cos(t), -R4 * Math.sin(t) * u[2]],
        0,
        2 * Math.PI,
        N4 * I4,
        () => [0, 0, B4],
      );
      return norm(res.tau);
    };
    const W = integrate(torqueAt, 0, Math.PI, 16, 8);
    const p4 = agree(W, 2 * N4 * I4 * A4 * B4, 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
