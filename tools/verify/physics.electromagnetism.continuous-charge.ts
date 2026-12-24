// 独立验算 physics.electromagnetism.continuous-charge 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式（圆环轴线上的电场等）；二是把带电体分成许多点电荷，逐个算电场按矢量相加，
// 求最大值用黄金分割搜索。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.continuous-charge.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, E_CHARGE, K8988, K_EXACT, agree, argmax, bisect, check, chosen, fieldAt, integrate, norm, ringCharges, sub, type Charge, type V3 } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.continuous-charge',
  notes: {
    p1: '反过来核对：对「平均每多少万个原子摊上一个电子」二分。每试一个数，定出电荷密度，把上面一层分成同心细圆环（取半径 1 km 的圆盘，离下面一层 0.1 mm），把每个圆环轴线上的库仑场加起来，乘下面一层每平方米的电荷，看是不是正好等于重量 0.098 N；和 Ne/√(2ε₀·0.098) 核对。',
    p2: '环半径 0.3 m，P 点离环心 0.4 m，总电荷 1 nC。合格品分成 3600 个点电荷，五种次品也都摆成点电荷，逐个算 P 点的电场按矢量相加，看和合格品的电场矢量是否相同。另一条路不算电场：求每种次品的电荷「重心」离环心多远，在环心的才放行。两种判法逐项一致。',
    p3: '半圆环分成 10⁵ 个点电荷，逐个算圆心的电场按矢量相加；和 2kQ/(πR²) 核对。',
    p4: '圆环分成 360 个点电荷，在轴线上用黄金分割搜索电场最大的地方，再算那里的电场；和 z = R/√2 处的 2kQ/(3√3R²) 核对。',
  },
  compute() {
    // p1（圆环半径 s = z·e^u，把贴近处和远处都分细）
    const z1 = 1e-4;
    const Rdisk = 1e3;
    const ATOMS = 1.0e19; // 每平方米的表面原子数
    const upper = (sigma: number): number => {
      const ringField = (s: number): number => (K_EXACT * 2 * Math.PI * sigma * s * z1) / (z1 * z1 + s * s) ** 1.5;
      return integrate(ringField, 0, z1, 16, 16) + integrate((u) => ringField(z1 * Math.exp(u)) * z1 * Math.exp(u), 0, Math.log(Rdisk / z1), 256, 16);
    };
    // 平均每 m 万个原子摊上一个电子时，吸引力减去重量；对 m 二分
    const surplus = (m: number): number => {
      const sigma = (ATOMS / (m * 1e4)) * E_CHARGE;
      return upper(sigma) * sigma - 0.098;
    };
    const p1 = agree(bisect(surplus, 1, 1e4), (ATOMS * E_CHARGE) / Math.sqrt(2 * EPS0 * 0.098) / 1e4, 'p1', 1e-6);

    // p2
    const R = 0.3;
    const Q = 1e-9;
    const P: V3 = [0, 0, 0.4];
    const scaleE = (K8988 * Q) / (R * R);
    const E0 = fieldAt(ringCharges(Q, R, 3600), P, K8988);
    /** 几粒点电荷：角度（度）和份数，总量凑成 Q。 */
    const beads = (deg: number[], parts: number[]): Charge[] => {
      const total = parts.reduce((s, x) => s + x, 0);
      return deg.map((d, i) => ({ q: (Q * parts[i]) / total, r: [R * Math.cos((d * Math.PI) / 180), R * Math.sin((d * Math.PI) / 180), 0] }));
    };
    const gaps = [90, 90, 30, 120, 30];
    check(gaps.reduce((s, x) => s + x, 0) === 360, 'p2 E：间隔加起来是一圈');
    const five = [0, 1, 2, 3, 4].map((i) => gaps.slice(0, i).reduce((s, x) => s + x, 0));
    const layouts: Charge[][] = [
      ringCharges(Q, R, 3600, Math.PI / 2, (3 * Math.PI) / 2),
      [...ringCharges((2 * Q) / 3, R, 1800, Math.PI / 2, (3 * Math.PI) / 2), ...ringCharges(Q / 3, R, 1800, -Math.PI / 2, Math.PI / 2)],
      beads([0, 90, 180, 270], [1, 1, 2, 2]),
      beads([0, 120, 240], [1, 1, 1]),
      beads(five, [1, 1, 1, 1, 1]),
    ];
    const pass = layouts.map((cs) => norm(sub(fieldAt(cs, P, K8988), E0)) < 1e-9 * scaleE);
    // 另一条路：不算电场，只看总量和电荷的「重心」；放行当且仅当重心在环心
    layouts.forEach((cs, i) => {
      check(Math.abs(cs.reduce((s, c) => s + c.q, 0) - Q) < 1e-12 * Q, `p2 第 ${i + 1} 项：总量是 Q`);
      const centre = Math.hypot(cs.reduce((s, c) => s + c.q * c.r[0], 0), cs.reduce((s, c) => s + c.q * c.r[1], 0)) / (Q * R);
      check(centre < 1e-9 || centre > 0.05, `p2 第 ${i + 1} 项：重心要么在环心，要么离得明显`);
      check(centre < 1e-9 === pass[i], `p2 第 ${i + 1} 项：两种判法一致`);
    });
    const p2 = chosen(pass);

    // p3
    const semi = ringCharges(3.0e-9, 0.1, 100000, -Math.PI / 2, Math.PI / 2);
    const p3 = agree(norm(fieldAt(semi, [0, 0, 0], K8988)), (2 * K8988 * 3.0e-9) / (Math.PI * 0.1 * 0.1), 'p3', 1e-9);

    // p4
    const ring = ringCharges(1.0e-9, 0.1, 360);
    const Ez = (z: number) => fieldAt(ring, [0, 0, z], K8988)[2];
    const zMax = argmax(Ez, 0.01, 0.5);
    agree(zMax, 0.1 / Math.SQRT2, 'p4：最大值的位置', 1e-6);
    const p4 = agree(Ez(zMax), (2 * K8988 * 1.0e-9) / (3 * Math.sqrt(3) * 0.1 * 0.1), 'p4', 1e-10);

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
