// 独立验算 physics.electromagnetism.electrostatic-energy 的 p1–p4（简单题、中等题）。
// 两套算法：一是能量密度公式、每一对电荷求和、球面的静电能公式；二是换成平行板电容器算、按 ½Σqᵢφᵢ 用逐点算出的电势二分、
// 对收缩球面时外力克服的静电压强做功数值积分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.electrostatic-energy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, E_CHARGE, K8988, agree, bisect, integrate, potentialAt, type Charge } from './physics.electromagnetism._es.ts';

/** 点电荷系的静电能：每一对算一次。 */
function pairSum(cs: Charge[], k: number): number {
  let s = 0;
  for (let i = 0; i < cs.length; i++)
    for (let j = i + 1; j < cs.length; j++) {
      const r = Math.hypot(cs[i].r[0] - cs[j].r[0], cs[i].r[1] - cs[j].r[1], cs[i].r[2] - cs[j].r[2]);
      s += (k * cs[i].q * cs[j].q) / r;
    }
  return s;
}

/** ½Σqᵢφᵢ，φᵢ 是其余电荷在 qᵢ 处的电势。 */
function halfSum(cs: Charge[], k: number): number {
  return 0.5 * cs.reduce((s, c, i) => s + c.q * potentialAt(cs.filter((_, j) => j !== i), c.r, k), 0);
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.electrostatic-energy',
  notes: {
    p1: '三个点电荷放在边长 3.0 cm 的正三角形顶点上，按 Σ_{i<j} kqᵢqⱼ/rᵢⱼ 求和；和 ½Σqᵢφᵢ（φᵢ 由其余两个电荷的电势相加）核对。',
    p2: '体积是 W/(½ε₀E²)；和换成平行板电容器核对：板面积 1 m²、两板电场是 E，带电 ε₀E，二分出 Q²/(2C) 等于 W 的间隔。',
    p3: '球面的静电能 kQ²/(2R)，两个半径的差；和收缩过程中外力克服静电压强 σ²/(2ε₀) 做的功 ∫σ²/(2ε₀)·4πR²dR 数值积分核对（ε₀ 由 k = 8.988×10⁹ 换算）。',
    p4: '（1）r = 1.44/(4.34 − 2.55)；和按 ½Σqᵢφᵢ 用逐点算出的电势求 ±e 两个点电荷的静电能（化成电子伏特）、二分出它等于 −1.79 eV 的距离核对，1/(4πε₀) 取成使 e²/(4πε₀) = 1.44 eV·nm 的值。（2）靶子半径之比的平方；和让钾原子在大方格上等间距地飞来、数落进两个圆靶的个数核对（格点计数，相差不到 0.1%）。',
  },
  compute() {
    // p1
    const s1 = 0.03;
    const tri: Charge[] = [
      { q: 2e-9, r: [0, 0, 0] },
      { q: 2e-9, r: [s1, 0, 0] },
      { q: -2e-9, r: [s1 / 2, (s1 * Math.sqrt(3)) / 2, 0] },
    ];
    const p1 = agree(halfSum(tri, K8988), pairSum(tri, K8988), 'p1', 1e-12);

    // p2
    const E = 3.0e6;
    const W = 1.0e4;
    const Qp = EPS0 * E; // 板面积 1 m²
    const gap = bisect((x) => (Qp * Qp) / (2 * (EPS0 / x)) - W, 1, 1e5);
    const p2 = agree(gap, W / (0.5 * EPS0 * E * E), 'p2', 1e-10);

    // p3
    const Q3 = 5e-9;
    const eps = 1 / (4 * Math.PI * K8988);
    const work = integrate((R) => ((Q3 / (4 * Math.PI * R * R)) ** 2 / (2 * eps)) * 4 * Math.PI * R * R, 0.05, 0.1, 64, 16);
    const p3 = agree(work, ((K8988 * Q3 * Q3) / 2) * (1 / 0.05 - 1 / 0.1), 'p3', 1e-10);

    // p4
    const k4 = (1.44 * E_CHARGE * 1e-9) / E_CHARGE ** 2; // 使 k e² = 1.44 eV·nm
    const pairEV = (rnm: number) =>
      halfSum([{ q: E_CHARGE, r: [0, 0, 0] }, { q: -E_CHARGE, r: [rnm * 1e-9, 0, 0] }], k4) / E_CHARGE;
    const r4 = agree(bisect((x) => pairEV(x) + (4.34 - 2.55), 0.1, 10), 1.44 / (4.34 - 2.55), 'p4（1）', 1e-10);
    const count = (R: number) => {
      const h = 0.0005;
      let c = 0;
      for (let y = h / 2; y < R; y += h) c += Math.round(Math.sqrt(R * R - y * y) / h);
      return c;
    };
    const ratio = (r4 / 0.4) ** 2;
    agree(count(r4) / count(0.4), ratio, 'p4（2）', 1e-3);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [r4, ratio] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
