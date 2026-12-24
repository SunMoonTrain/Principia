// 独立验算 physics.special-relativity.relativistic-collisions 的 p1–p4（简单题、中等题）。
// 不变质量直接把四维动量相加再求「长度」，并推进到别的惯性系核对不变；两体衰变对动量二分（能量守恒）；
// 阈能对入射能量二分（零动量系里的总能量刚好够产物静止）。都和讲解里的公式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.relativistic-collisions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, boostAlong, check, chosen, dot4, type Four } from './physics.special-relativity._relativity.ts';

/** 一组四维动量（单位 MeV，c = 1）的不变质量。 */
const invariantMass = (list: Four[]): number => {
  const P = list.reduce((s, q) => s.map((v, i) => v + q[i]) as Four, [0, 0, 0, 0] as Four);
  return Math.sqrt(dot4(P, P));
};

/** 质量 m、沿方向 (cos θ, sin θ) 动量为 p 的粒子的四维动量。 */
const particle = (m: number, p: number, theta = 0): Four => [Math.hypot(m, p), p * Math.cos(theta), p * Math.sin(theta), 0];

export const verification: Verification = {
  lesson: 'physics.special-relativity.relativistic-collisions',
  notes: {
    p1: '两个光子的四维动量相加求「长度」，再推进到两个别的惯性系核对不变；和 √(2E₁E₂(1 − cos 60°)) 核对。',
    p2: 'Λ → pπ⁻ 对动量二分（只有一个解，D 错），质子动能 5.4 MeV、π⁻ 32.4 MeV（A 对 B 错）；再把各个衰变方向的产物推进到实验室，逐个比动能（C 对），顺带核对不变质量不变；两个产物的速率 p/E 是 0.107c 和 0.584c（E 错）。',
    p3: '对 π⁺ 的动量 p 二分，使 √(p² + m_π⁺²) + √(p² + m_π⁰²) = m_K；和 √[(M² − (m₁+m₂)²)(M² − (m₁−m₂)²)]/(2M) 核对。',
    p4: '对入射质子的能量 E 二分，使它和迎面飞来、动能 25 MeV 的质子的不变质量正好等于 4m_p；和快度相减 m_p cosh(arcosh 7 − arsinh(p_b/m_p)) 核对。',
  },
  compute() {
    // p1
    const photons: Four[] = [particle(0, 300, 0), particle(0, 300, Math.PI / 3)];
    const M1 = invariantMass(photons);
    for (const [phi, n] of [
      [0.6, [1, 0, 0]],
      [1.4, [0.2, -1, 0.7]],
    ] as [number, [number, number, number]][]) {
      agree(invariantMass(photons.map((q) => boostAlong(phi, n, q))), M1, 'p1 推进后不变');
    }
    const p1 = agree(M1, Math.sqrt(2 * 300 * 300 * (1 - Math.cos(Math.PI / 3))), 'p1');

    // p2：Λ → p + π⁻，动量二分
    const [mL, mN, mPi] = [1115.7, 938.3, 139.6];
    const split = (q: number): number => Math.hypot(q, mN) + Math.hypot(q, mPi) - mL;
    const grid = Array.from({ length: 1000 }, (_, i) => i * 0.5);
    const solutions = grid.slice(1).filter((q, i) => split(q) * split(grid[i]) < 0).length;
    const pStar = bisect(split, 0, 500);
    const [Kp, Kpi] = [Math.hypot(pStar, mN) - mN, Math.hypot(pStar, mPi) - mPi];
    agree(Kp + mN, (mL ** 2 + mN ** 2 - mPi ** 2) / (2 * mL), 'p2 质子能量', 1e-7);
    // 飞着的 Λ（速度 b）：衰变方向扫一圈，两个产物都推进到实验室
    const flight = (b: number): { protonAlways: boolean; mass: number } => {
      let protonAlways = true;
      let mass = 0;
      for (let i = 0; i <= 180; i++) {
        const th = (i * Math.PI) / 180;
        const [a, d] = [particle(mN, pStar, th), particle(mPi, pStar, th + Math.PI)].map((q) => boostAlong(-Math.atanh(b), [1, 0, 0], q));
        if (a[0] - mN <= d[0] - mPi) protonAlways = false;
        mass = invariantMass([a, d]);
      }
      return { protonAlways, mass };
    };
    const A2 = Kpi > 5 * Kp;
    const B2 = Kp > Kpi;
    const C2 = [0.58, 0.7, 0.9, 0.99, 0.9999].every((b) => flight(b).protonAlways);
    check(!flight(0.56).protonAlways, 'p2 解答：0.57c 上下是分界');
    const D2 = solutions !== 1;
    agree(flight(0.99).mass, mL, 'p2：产物的不变质量总是 Λ 的质量', 1e-7);
    const [vp, vpi] = [pStar / (Kp + mN), pStar / (Kpi + mPi)];
    check(Math.abs(pStar - 100.5) < 0.05 && Math.abs(vp - 0.11) < 0.005 && Math.abs(vpi - 0.58) < 0.005, 'p2 解答：100.5、0.11c、0.58c');
    const E2 = Math.abs(vp - vpi) < 1e-3;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const MK = 493.677;
    const m1 = 139.57;
    const m2 = 134.977;
    const f = (p: number): number => Math.hypot(p, m1) + Math.hypot(p, m2) - MK;
    const p = bisect(f, 0, 500);
    const formula = Math.sqrt((MK ** 2 - (m1 + m2) ** 2) * (MK ** 2 - (m1 - m2) ** 2)) / (2 * MK);
    const p3 = agree(p, formula, 'p3');

    // p4：靶质子迎面飞来（−x 方向），动能 25 MeV
    const mp = 938.3;
    const pb = Math.sqrt((mp + 25) ** 2 - mp ** 2);
    const E = bisect((e) => invariantMass([particle(mp, Math.sqrt(e * e - mp * mp)), particle(mp, -pb)]) - 4 * mp, mp + 1e-6, 10 * mp);
    const viaRapidity = mp * Math.cosh(Math.acosh(7) - Math.asinh(pb / mp));
    const p4 = agree((E - mp) / 1000, (viaRapidity - mp) / 1000, 'p4', 1e-8);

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
