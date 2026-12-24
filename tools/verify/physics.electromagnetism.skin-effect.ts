// 独立验算 physics.electromagnetism.skin-effect 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里良导体的近似式（δ = √(2/(ωμσ))、交流电阻 ≈ 直流电阻·a/(2δ)、τ = ε/σ）；
// 二是不用这些近似：由完整的复波数 k̃² = μεω² − iμσω（ε 取 ε₀，复数开方）求 δ = 1/|Im k̃|；
// p4 用龙格-库塔法积分 dρ/dt = −(σ/ε)ρ，二分出衰减到 1/e 的时刻。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.skin-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate, rk4Until } from './physics.electromagnetism._es.ts';

const MU0_GIVEN = 4 * Math.PI * 1e-7;
const EPS0_GIVEN = 8.854e-12;

/** 复数开方（主值）。 */
function csqrt(re: number, im: number): [number, number] {
  const r = Math.hypot(re, im);
  const a = Math.sqrt((r + re) / 2);
  const b = Math.sign(im || 1) * Math.sqrt((r - re) / 2);
  return [a, b];
}

/** 完整的复波数 k̃ = k − iκ：k̃² = μεω² − iμσω。 */
function kTilde(w: number, sigma: number, mu = MU0_GIVEN, eps = EPS0_GIVEN): { k: number; kappa: number } {
  const [a, b] = csqrt(mu * eps * w * w, -mu * sigma * w);
  return { k: Math.abs(a), kappa: Math.abs(b) };
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.skin-effect',
  notes: {
    p1: '同样的面电流 K，每单位面积发热 K²/(2σ·厚度)，比值是 δ/t；和数值核对：厚铝里 J = J₀e^(−i k̃ z)（完整的复波数），数值积分出 K = |∫J dz| 和 ∫|J|²/(2σ) dz，再和铝箔里均匀的电流比。',
    p2: '逐条用例子（完整的复波数）：A σ 取 4 和 0.04 S/m、10 kHz，δ 之比是 10 不是 100（错）；B 铜里深 πδ 处电流和表面反向（错）；C 1 MHz，直径 2 mm 换 4 mm，表面厚 δ 的圆环截面积约加倍，电阻约减半（错）；D 50 Hz 时 ω/k = 2.90 m/s（对）；E 铜 1 MHz 时磁场和电场能量密度之比 |k̃/ω|²/(με) ≫ 1（对）。',
    p3: '交流电阻/直流电阻 = πa²/(2πaδ) = a/(2δ)；和完整复波数核对：δ 由 1/κ 算，再代 a/(2δ)。',
    p4: 'τ = ε/σ；和龙格-库塔法核对：积分 dρ/dt = −(σ/ε)ρ，二分出 ρ 降到 1/e 的时刻。',
  },
  compute() {
    // p1
    const w1 = 2 * Math.PI * 25e3;
    const s1 = 3.77e7;
    const foil = 0.016e-3;
    const k1 = kTilde(w1, s1);
    const zMax = 40 / k1.kappa;
    const reJ = integrate((z) => Math.exp(-k1.kappa * z) * Math.cos(k1.k * z), 0, zMax);
    const imJ = integrate((z) => -Math.exp(-k1.kappa * z) * Math.sin(k1.k * z), 0, zMax);
    const K2 = reJ * reJ + imJ * imJ;
    const heatPot = integrate((z) => Math.exp(-2 * k1.kappa * z), 0, zMax) / (2 * s1);
    const heatFoil = K2 / (2 * s1 * foil);
    const p1 = agree(heatFoil / heatPot, Math.sqrt(2 / (w1 * MU0_GIVEN * s1)) / foil, 'p1', 1e-9);

    // p2
    const sCu = 5.96e7;
    const dLake = 1 / kTilde(2 * Math.PI * 1e4, 0.04, MU0_GIVEN, 80 * EPS0_GIVEN).kappa;
    const dSea = 1 / kTilde(2 * Math.PI * 1e4, 4, MU0_GIVEN, 80 * EPS0_GIVEN).kappa;
    check(Math.abs(dLake / dSea - 10) < 0.05, 'p2 A 的倍数');
    const A = Math.abs(dLake / dSea - 100) < 5;
    const k50 = kTilde(2 * Math.PI * 50, sCu);
    // 深 πδ 处和表面的电流，在一个周期里逐时刻比较方向
    let sameDir = true;
    for (let i = 0; i < 40; i++) {
      const ph = (2 * Math.PI * (i + 0.5)) / 40;
      if (Math.cos(ph) * Math.cos(ph - (k50.k * Math.PI) / k50.kappa) < 0) sameDir = false;
    }
    const B = sameDir;
    const dMHz = 1 / kTilde(2 * Math.PI * 1e6, sCu).kappa;
    // 直径 2 mm、4 mm 的导线，表面厚 δ 的一圈的截面积（圆环，不用 2πaδ 的近似）
    const ring = (a: number) => Math.PI * (a * a - (a - dMHz) ** 2);
    const rRatio = ring(1e-3) / ring(2e-3);
    check(Math.abs(rRatio - 0.5) < 0.02, 'p2 C 的倍数');
    const C = Math.abs(rRatio - 0.25) < 0.05;
    const vPeak = (2 * Math.PI * 50) / k50.k;
    const D = Math.abs(vPeak - 3) < 0.15;
    const wE = 2 * Math.PI * 1e6;
    const kE = kTilde(wE, sCu);
    const E = (kE.k ** 2 + kE.kappa ** 2) / (wE * wE * MU0_GIVEN * EPS0_GIVEN) > 1e6;
    check(!A && !B && !C && D && E, 'p2');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const a3 = 1.0e-3;
    const d3 = 1 / kTilde(2 * Math.PI * 1.0e6, sCu).kappa;
    const p3 = agree(a3 / (2 * d3), a3 / (2 * Math.sqrt(2 / (2 * Math.PI * 1.0e6 * MU0_GIVEN * sCu))), 'p3', 1e-9);

    // p4
    const sig = 4.0;
    const eps = 80 * EPS0_GIVEN;
    const hit = rk4Until((_t, y) => [(-sig / eps) * y[0]], [1], 0, 1e-13, 1e8, (_t, y) => Math.exp(-1) - y[0]);
    const p4 = agree(hit.t * 1e9, (eps / sig) * 1e9, 'p4', 1e-8);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
