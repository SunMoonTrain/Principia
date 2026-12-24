// 独立验算 physics.electromagnetism.polarization 的 p1–p4（简单题、中等题）。
// 两套算法：一是「极化强度乘影子的面积」和讲解里的 σ_b = P·n̂、ρ_b = −∇·P、p = αE；二是把不规则凸块的表面逐面求 P·n̂、中心差分求散度、原子单位，以及把所有电荷看成大平面、逐层叠加电场再积分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.polarization.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { A0, EPS0, E_CHARGE, HARTREE_J, agree, cross, divergence, dot, integrate, sub, type Field, type V3 } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.polarization',
  notes: {
    p1: '正的束缚电荷总量 = P × 影子面积；另取一个三轴不等、棱角歪斜的凸多面体（椭球面上随机 40 点的凸包），整体缩放到影子（投影点的二维凸包，鞋带公式）正好 6.0 cm²，逐个三角面算 P·n̂·面积，只加正的。',
    p2: 'ρ_b = −dP_x/dx = −2kx；和中心差分求 −∇·P 核对。',
    p3: 'p = αE = ed，d/a₀ = 4.5·4πε₀a₀²E/e；和原子单位核对：电场的原子单位 E_h/(ea₀)（CODATA 2022 的哈特里能量），d/a₀ = 4.5E/(E_h/(ea₀))。',
    p4: '空隙里 σ_f/ε₀、电介质里 (σ_f − P)/ε₀，各乘 1.0 mm 相加；和逐层叠加四个带电大平面（±σ_f 的极板、∓P 的电介质表面）的电场 σ/(2ε₀)、沿两板之间数值积分核对。',
  },
  compute() {
    // p1
    const P1 = 2.0e-6;
    const shadow = 6.0e-4;
    let seed = 20261224;
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const pts: V3[] = Array.from({ length: 40 }, () => {
      const z = 2 * rnd() - 1;
      const t = 2 * Math.PI * rnd();
      const s = Math.sqrt(1 - z * z);
      // 椭球面再错切一下，三个方向都不对称
      const [x, y] = [1.7 * s * Math.cos(t), 0.8 * s * Math.sin(t)];
      return [x + 0.4 * z, y - 0.3 * x, 1.2 * z + 0.25 * y];
    });
    // 二维凸包的面积（单调链 + 鞋带公式）
    const xy = pts.map((p) => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const turn = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = (list: number[][]) => {
      const h: number[][] = [];
      for (const p of list) {
        while (h.length > 1 && turn(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop();
        h.push(p);
      }
      return h.slice(0, -1);
    };
    const hull = [...half(xy), ...half([...xy].reverse())];
    const shadow0 = hull.reduce((s, p, i) => s + (p[0] * hull[(i + 1) % hull.length][1] - p[1] * hull[(i + 1) % hull.length][0]) / 2, 0);
    // 三维凸包的面：三点定的平面，其余的点都在同一侧
    let plus = 0;
    let total = 0;
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        for (let l = j + 1; l < pts.length; l++) {
          let nda = cross(sub(pts[j], pts[i]), sub(pts[l], pts[i]));
          const side = pts.map((p, m) => (m === i || m === j || m === l ? 0 : dot(nda, sub(p, pts[i]))));
          if (side.some((v) => v > 0) && side.some((v) => v < 0)) continue;
          if (side.some((v) => v > 0)) nda = [-nda[0], -nda[1], -nda[2]];
          const qFace = (P1 * nda[2]) / 2; // P 竖直向上，nda/2 是向外的面积矢量
          total += qFace;
          if (qFace > 0) plus += qFace;
        }
    agree(total + 1, 1, 'p1 总量为零', 1e-12);
    const p1 = agree((plus * shadow) / shadow0 / 1e-9, (P1 * shadow) / 1e-9, 'p1', 1e-10);

    // p2
    const k = 3.0e-5;
    const P2: Field = ([x]) => [k * x * x, 0, 0];
    const p2 = agree(-divergence(P2, [0.1, 0.3, -0.2], 1e-6), -2 * k * 0.1, 'p2', 1e-7);

    // p3
    const E3 = 1.0e6;
    const si = (4.5 * 4 * Math.PI * EPS0 * A0 * A0 * E3) / E_CHARGE;
    const au = (4.5 * E3) / (HARTREE_J / (E_CHARGE * A0));
    const p3 = agree(au, si, 'p3', 1e-8);

    // p4：极板在 x = 0（+σ_f）和 x = d（−σ_f），电介质板占 [0.5, 1.5] mm
    const sf = 3.0e-6;
    const P = 1.0e-6;
    const d = 2.0e-3;
    const planes = [
      { x: 0, s: sf },
      { x: d, s: -sf },
      { x: 0.5e-3, s: -P },
      { x: 1.5e-3, s: P },
    ];
    const Ex = (x: number) => planes.reduce((s, p) => s + (p.s / (2 * EPS0)) * Math.sign(x - p.x), 0);
    const numeric = integrate(Ex, 0, 0.5e-3, 4, 8) + integrate(Ex, 0.5e-3, 1.5e-3, 4, 8) + integrate(Ex, 1.5e-3, d, 4, 8);
    const p4 = agree(numeric, (sf * 1.0e-3 + (sf - P) * 1.0e-3) / EPS0, 'p4', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
