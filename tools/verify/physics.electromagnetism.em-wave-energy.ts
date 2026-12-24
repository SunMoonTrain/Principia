// 独立验算 physics.electromagnetism.em-wave-energy 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的强度 I = (1/2)cε₀E₀²；
// 二是不用这个式子：平面波 E = E₀cos(kz − ωt)、B = (E₀/c)cos(kz − ωt)，坡印亭矢量 EB/μ₀（μ₀ = 1/(ε₀c²)）在一个周期里数值积分取平均，
// 再对 E₀ 二分，使平均能流等于给定的强度；点源、太阳的总功率在球面上数值积分，对半径或直径二分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.em-wave-energy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, integrate, integrate2 } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;
const EPS0_GIVEN = 8.854e-12;
const MU0_FROM = 1 / (EPS0_GIVEN * C_GIVEN * C_GIVEN);

/** 振幅为 E0 的平面波，坡印亭矢量在一个周期里的平均值。 */
function meanS(E0: number): number {
  const w = 1;
  const T = 2 * Math.PI;
  return integrate((t) => (E0 * Math.cos(w * t) * ((E0 / C_GIVEN) * Math.cos(w * t))) / MU0_FROM, 0, T, 8, 16) / T;
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.em-wave-energy',
  notes: {
    p1: '强度之比 (P₁/r₁²)/(P₂/r₂²) 开平方；和数值核对：两处的强度各用 P/(4πr²) 算出，对 E₀ 二分，使平面波坡印亭矢量一个周期的数值平均等于它，再把两个振幅相除。',
    p2: '√25 和 (5.44e5/27664)²/25；和数值核对：太阳、天狼星取真的功率，强度由球面上的数值积分反求，对距离二分使 25 倍功率的源和他看到的阳光一样强；再把他看到的阳光和真的天狼星的强度相除。',
    p3: '2d√(4I/(ρLc))；和数值核对：太阳的功率由球面上数值积分，对直径二分，使每秒射进去的冰化掉要的热等于它。',
    p4: 'r = √(P/(2πcε₀E₀²))；和数值核对：对 r 二分，使半径 r 的球面上数值积分的总功率（强度由 E₀ = 1 V/m 定）等于 100 W。',
  },
  compute() {
    // p1
    const Iat = (P: number, r: number) => P / (4 * Math.PI * r * r);
    const amp = (I: number) => bisect((E) => meanS(E) - I, 1e-6, 1e5);
    const p1 = agree(amp(Iat(0.2, 0.1)) / amp(Iat(1000, 100)), Math.sqrt(0.2 / 0.1 ** 2 / (1000 / 100 ** 2)), 'p1', 1e-7);

    // p2：真的功率（瓦）、距离（米）；两处的强度各由球面上的数值积分反求
    const AU = 1.496e11;
    const SUN = 3.83e26;
    const probe = (P: number, r: number) =>
      bisect((I) => integrate2((th) => I * 1e20 * (r / 1e10) ** 2 * Math.sin(th), 0, Math.PI, 0, 2 * Math.PI, 8, 8) - P, 1e-20, 1e10);
    check(182 * 152 === 27664, 'p2 惠更斯的两步');
    const seen = probe(SUN, 27664 * AU);
    const far = bisect((k) => Math.log(probe(25 * SUN, k * 27664 * AU) / seen), 0.5, 50);
    const p2a = agree(far, Math.sqrt(25), 'p2（1）', 1e-7);
    const p2b = agree(seen / probe(25 * SUN, 5.44e5 * AU), (5.44e5 / 27664) ** 2 / 25, 'p2（2）', 1e-7);
    check(Math.round((25 * 27664) / 1e4) === 69 && Math.round((25 * 5.44e5) / 1e5) === 136, 'p2 解答里炮弹的年数');

    // p3
    const d = 1.496e11;
    const melt = 917 * 3.34e5; // 每立方米冰化掉要的热
    const sun = integrate2((th) => 1361 * d * d * Math.sin(th), 0, Math.PI, 0, 2 * Math.PI, 8, 8);
    const heat = (D3: number) => melt * Math.PI * (D3 / 2) ** 2 * C_GIVEN;
    const p3 = agree(bisect((D3) => heat(D3) - sun, 1e3, 1e6) / 1e3, (2 * d * Math.sqrt((4 * 1361) / (melt * C_GIVEN))) / 1e3, 'p3', 1e-9);

    // p4
    const P = 100;
    const sphereP = (r: number) => integrate2((th) => (C_GIVEN * EPS0_GIVEN * 1.0 ** 2) / 2 * r * r * Math.sin(th), 0, Math.PI, 0, 2 * Math.PI, 8, 8);
    const r4 = bisect((r) => sphereP(r) - P, 1, 1e4);
    const p4 = agree(r4, Math.sqrt(P / (2 * Math.PI * C_GIVEN * EPS0_GIVEN * 1.0 ** 2)), 'p4', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: [p2a, p2b] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
