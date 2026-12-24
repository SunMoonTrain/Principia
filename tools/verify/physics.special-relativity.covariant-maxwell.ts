// 独立验算 physics.special-relativity.covariant-maxwell 的 p1–p4（简单题、中等题）。
// 两套算法：一是四维电流 J′ = ΛJ、场张量 F′ = ΛFΛᵀ（F 由洛伦兹力反解，见 physics.special-relativity._em.ts）；
// 二是数电荷：用雷达法量运动的电荷在另一个惯性系里同一时刻的间距（得电荷密度），雷达法量速度（得电流），
// 导线按正离子和电子分别数；场用 S′ 里的试探电荷读，或由数出的电流按安培环路定律求。
// 单独运行：npx tsx tools/verify/physics.special-relativity.covariant-maxwell.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate, radar, radarVelocity } from './physics.special-relativity._relativity.ts';
import { apply, boostDir, fieldsByTensor, fieldsByTestCharges, norm3, type V3 } from './physics.special-relativity._em.ts';

const C = 299792458;

/** S 里静止、间距为 1 的一列电荷，在沿 x 轴以 β 运动的 S′ 里（c = 1）：同一时刻 t′ = 0 的间距和速度，返回 (ρ′/ρ₀, J′_x/(cρ₀))。 */
function countRestCharges(beta: number): [number, number] {
  const tOf = bisect((t) => radar(beta, 1, { t, x: 1 }).t, -5, 5);
  const xp = radar(beta, 1, { t: tOf, x: 1 }).x;
  const ratio = 1 / xp;
  const [up] = radarVelocity(beta, 1, 0);
  return [ratio, ratio * up];
}

/**
 * 实验室里不带电、电流为 I（沿 +x）的导线：正离子静止，电子以速度 −drift 运动（国际单位制）。
 * 在沿 x 轴以 v 运动的惯性系里分别数正离子和电子：线密度按各自的速度用光钟换算（静止时的线密度 × 1/光钟读数比），速度用雷达法。
 */
function wireLineCharge(I: number, v: number, drift: number): number {
  const lamIon = I / drift;
  const lamEl = -lamIon;
  const ionPrime = lamIon / clockRate(v, C);
  const [uEl] = radarVelocity(v, C, -drift);
  const elRest = lamEl * clockRate(drift, C);
  const elPrime = elRest / clockRate(Math.abs(uEl), C);
  return ionPrime + elPrime;
}

/** 同一根导线在那个惯性系里的电流：每种电荷的线密度乘它的速度，速度用雷达法量。 */
function wireCurrent(I: number, v: number, drift: number): number {
  const lamIon = I / drift;
  const ions = (lamIon / clockRate(v, C)) * radarVelocity(v, C, 0)[0];
  const [uEl] = radarVelocity(v, C, -drift);
  return ions - ((lamIon * clockRate(drift, C)) / clockRate(Math.abs(uEl), C)) * uEl;
}

export const verification: Verification = {
  lesson: 'physics.special-relativity.covariant-maxwell',
  notes: {
    p1: '数电荷：S 里静止、间距为 1 的电荷，用雷达法找出它们在 S′ 里同一时刻的位置，得 ρ′/ρ₀，和 J′ = ΛJ 核对；洛伦兹的规则是除以 γ，γ 由光钟读出。另核：电荷随 S′ 一起动时，洛伦兹的规则和 J′ = ΛJ 一致。',
    p2: 'I = 1，漂移速度取 0.01c、0.1c、0.3c，人的速度取 ±0.2c、±0.5c、±0.8c，正离子和电子分别数出 λ′、I′，和 Λ(cλ, I) 核对。A：v 换成 −v，I′ 相同、λ′ 反号；B：顺着电流跑时 I′ 都大于 I（反例）；C：I′ 都不小于 I，不会是零；D：λ′ 和漂移速度无关；E：以 0.5c 飞的一束电子，在 0.5c 的惯性系里速度是零，密度不是零。',
    p3: '光速当作未知数 c，μ₀ 取定、ε₀ = 1/(μ₀c²)。任取拉力 p 和速率 v，由 p = ε₀E²/2 得 E，一条路按面电流求磁场，另一条路用场张量把跟着盘边走的惯性系里的电场换回实验室。对每一组，按这样算出的磁场和 c 的关系，二分出使「算出的 × B(c)/B(2.88)」等于量到的 c，再平均；和 2.88 × 算出的/量到的 的平均核对。另核：错把 E 当已知会得到 2.96，在容差以外。',
    p4: 'S′ 里电荷密度和电流用雷达法数出来，再按安培环路定律 B′ = μ₀I′/(2πr)；和 S 里的电场（高斯定律）经场的变换（两种算法）核对。',
  },
  compute() {
    // p1
    const [rho1] = countRestCharges(0.6);
    agree(rho1, apply(boostDir(0.6), [1, 0, 0, 0])[0], 'p1 ρ′', 1e-9);
    const p1 = agree(clockRate(0.6, 1) / rho1, 1 - 0.36, 'p1', 1e-9);
    // 电荷随 S′ 一起动：J = (1, 0.6, 0, 0)，ρ′ = 1/γ，洛伦兹的规则这时是对的
    agree(apply(boostDir(0.6), [1, 0.6, 0, 0])[0], clockRate(0.6, 1), 'p1：电荷随 S′ 一起动', 1e-9);

    // p2
    const speeds = [0.2, 0.5, 0.8];
    const drifts = [0.01, 0.1, 0.3];
    const lam = (b: number, d: number): number => wireLineCharge(1, b * C, d * C);
    const cur = (b: number, d: number): number => wireCurrent(1, b * C, d * C);
    for (const b of [...speeds, ...speeds.map((s) => -s)]) {
      for (const d of drifts) {
        const J = apply(boostDir(b), [0, 1, 0, 0]);
        agree(lam(b, d) * C, J[0], 'p2 λ′', 1e-6);
        agree(cur(b, d), J[1], 'p2 I′', 1e-6);
      }
    }
    const A2 = speeds.every((b) => drifts.every((d) => Math.abs(cur(b, d) / cur(-b, d) - 1) < 1e-6 && Math.abs(lam(b, d) / lam(-b, d) + 1) < 1e-6));
    const B2 = speeds.some((b) => drifts.some((d) => cur(b, d) < 1));
    const C2 = [...speeds, ...speeds.map((s) => -s)].some((b) => drifts.some((d) => cur(b, d) < 1));
    const D2 = speeds.some((b) => Math.abs(lam(b, 0.01) / lam(b, 0.3) - 1) > 1e-6);
    const beam = apply(boostDir(0.5), [-1, -0.5, 0, 0]);
    const E2 = Math.abs(radarVelocity(0.5, 1, 0.5)[0]) < 1e-9 && Math.abs(beam[1]) < 1e-12 && Math.abs(beam[0]) > 0.1;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const mu = 4 * Math.PI * 1e-7;
    const rim = 2 * Math.PI * 0.1055 * 61;
    const pull = 12.3;
    // 光速取 c 时，由拉力和速率算出的盘旁磁场：面电流、场的变换两条路
    const bySheet = (c: number): number => {
      const eps = 1 / (mu * c * c);
      const sigma = Math.sqrt(2 * eps * pull);
      return (mu * 2 * sigma * rim) / 2;
    };
    const byTensor = (c: number): number => {
      const eps = 1 / (mu * c * c);
      return norm3(fieldsByTensor([0, 0, Math.sqrt((2 * pull) / eps)], [0, 0, 0], -rim / c, c).B);
    };
    for (const c of [2.5e8, 2.88e8, 3.5e8]) agree(byTensor(c), bySheet(c), 'p3：面电流和场的变换', 1e-9);
    const measured = [3.27, 3.17, 3.39];
    const computed = [3.37, 3.49, 3.55];
    const mean = (xs: number[]): number => xs.reduce((s, x) => s + x, 0) / xs.length;
    const fitted = measured.map((m, i) => bisect((c) => (computed[i] * byTensor(c * 1e8)) / byTensor(2.88e8) - m, 2, 4));
    const p3 = agree(mean(fitted), mean(measured.map((m, i) => (2.88 * computed[i]) / m)), 'p3', 1e-9);
    const wrong = mean(measured.map((m, i) => 2.88 * Math.sqrt(computed[i] / m)));
    check(Math.abs(wrong - 2.96) < 0.005 && Math.abs(wrong / p3 - 1) > 0.02, 'p3：把 E 当已知的错值在容差以外');

    // p4
    const mu0 = 4 * Math.PI * 1e-7;
    const eps0 = 1 / (mu0 * C * C);
    const R = 0.01;
    const rho0 = 1.0e-6;
    const r = 0.05;
    const [rhoRatio, jRatio] = countRestCharges(0.6);
    const Iprime = Math.abs(jRatio * C * rho0) * Math.PI * R * R;
    const byAmpere = (mu0 * Iprime) / (2 * Math.PI * r);
    check(Math.abs(rhoRatio - 1.25) < 1e-9, 'p4：S′ 里电荷密度是 1.25ρ₀');
    const lambda = rho0 * Math.PI * R * R;
    const E: V3 = [0, lambda / (2 * Math.PI * eps0 * r), 0];
    const a = norm3(fieldsByTensor(E, [0, 0, 0], 0.6, C).B);
    const b = norm3(fieldsByTestCharges(E, [0, 0, 0], 0.6, C).B);
    agree(a, b, 'p4：场的变换两种算法', 1e-9);
    const p4 = agree(byAmpere, a, 'p4', 1e-9);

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
