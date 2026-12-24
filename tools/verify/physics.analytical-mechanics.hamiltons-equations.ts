// 独立验算 physics.analytical-mechanics.hamiltons-equations 的 p1–p4（简单题、中等题）。
// 勒让德变换数值地做：由 L 数值求 p = ∂L/∂q̇，反解出 q̇（二分或解线性方程），再算 H = Σ p q̇ − L；
// 拉格朗日量由各质点在惯性系里的直角坐标数值地算出，加速度按达朗贝尔原理解；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.hamiltons-equations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  accelerations,
  agree,
  along,
  bisect,
  chosen,
  derivative,
  gradient,
  lagrangian,
  simpson,
  solve,
  type System,
  type Vec,
} from './physics.analytical-mechanics._mech.ts';

const g = 9.8;

/** 广义动量 p_j = ∂L/∂q̇_j（数值求导）。 */
const momenta = (sys: System, q: Vec, qd: Vec, t: number): Vec => gradient((v) => lagrangian(sys, q, v, t), qd);

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.hamiltons-equations',
  notes: {
    p1: '取 m = c = 1。一是由 L = −√(1 − ẋ²) 数值求 ∂L/∂ẋ，二分解出 p = 3/4 对应的 ẋ，再算 pẋ − L；二是用正则方程 ẋ = ∂H/∂p，把解出的 ẋ(p) 从 0 到 3/4 积分，加上静止时的 1。动能之比是 (H − 1)/(p²/2)，和 5/4、8/9 核对。',
    p2: '各常数取 1（u 取 0.8），E 用一条先升后降再升的曲线 p(p − 2)² 代表。一是在 p 从 0.01 到 8 上查 ∂H/∂p 有没有负的；二是把 ẋ = ∂H/∂p、ṗ = F 一步步积分，看 x 有没有往回走。两种办法要一致。',
    p3: '摆球 (sinθ cosφ, sinθ sinφ, −cosθ)，按达朗贝尔原理求 θ̈；θ = π/3、θ̇ = 0 时二分出让 θ̈ = 0 的 φ̇，再数值求 p_φ = ∂L/∂φ̇；和 ṗ_θ = 0 手推的 p_φ² = m²gl³ sin⁴θ / cosθ 核对。',
    p4: '两个摆球的直角坐标写出 L，在 θ₁ = θ₂ = 0 处数值求 ∂²L/∂q̇∂q̇（质量矩阵），解 M q̇ = p，再验算 ∂L/∂q̇ 确实等于 (3, 1)；和手解 2θ̇₁ + θ̇₂ = 3、θ̇₁ + θ̇₂ = 1 核对。',
  },
  compute() {
    // p1：相对论的自由质点，m = c = 1、p = 3/4
    const L1 = (xd: number): number => -Math.sqrt(1 - xd * xd);
    const speed = (pp: number): number => bisect((v) => derivative((s) => L1(v + s), 0, 1e-4) - pp, -0.99, 0.99);
    const H1 = 0.75 * speed(0.75) - L1(speed(0.75));
    const H1byP = 1 + simpson(speed, 0, 0.75, 200);
    const H1exact = agree(agree(H1, H1byP, 'p1 两种算法'), 5 / 4, 'p1 H');
    const p1 = [H1exact, agree((H1 - 1) / (0.75 ** 2 / 2), 8 / 9, 'p1 动能之比')];

    // p2：恒定的力 F = 1，一直往右推
    const Hs: ((p: number) => number)[] = [
      (p) => (p * p) / 2,
      (p) => Math.sqrt(p),
      (p) => 1 - Math.cos(p),
      (p) => 0.8 * p,
      (p) => p * (p - 2) ** 2,
    ];
    const slope = (H: (p: number) => number, p: number): number => derivative((s) => H(p + s), 0, 1e-4);
    const bySlope = Hs.map((H) => Array.from({ length: 800 }, (_, i) => slope(H, 0.01 * (i + 1))).some((v) => v < -1e-6));
    const byMotion = Hs.map((H) => {
      let [x, back, far] = [0, 0, 0];
      const dt = 0.001;
      for (let t = 0; t < 7.99; t += dt) {
        x += dt * slope(H, 0.01 + t + dt / 2);
        far = Math.max(far, x);
        back = Math.max(back, far - x);
      }
      return back > 0.01;
    });
    if (bySlope.some((b, i) => b !== byMotion[i])) throw new Error('p2 两种办法不一致');
    const p2 = chosen(bySlope);

    // p3：球面摆，m = l = 1，θ = π/3 处匀速圆周运动
    const sph: System = {
      masses: [1],
      positions: ([th, ph]) => [[Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), -Math.cos(th)]],
      potential: ([th]) => -g * Math.cos(th),
    };
    const th0 = Math.PI / 3;
    const thetaAcc = (phd: number): number => accelerations(sph, [th0, 0.4], [0, phd], 0)[0];
    const phd3 = bisect(thetaAcc, 0.1, 20);
    const pphi = momenta(sph, [th0, 0.4], [0, phd3], 0)[1];
    const p3 = agree(pphi, Math.sqrt((g * Math.sin(th0) ** 4) / Math.cos(th0)), 'p3 p_φ');

    // p4：双摆，l = m = 1，θ₁ = θ₂ = 0，p = (3, 1)
    const dbl: System = {
      masses: [1, 1],
      positions: ([a, b]) => {
        const r1 = [Math.sin(a), -Math.cos(a)];
        return [r1, [r1[0] + Math.sin(b), r1[1] - Math.cos(b)]];
      },
      potential: ([a, b]) => -g * Math.cos(a) - g * (Math.cos(a) + Math.cos(b)),
    };
    const q4 = [0, 0];
    const M = [0, 1].map((j) => [0, 1].map((k) => derivative((s) => momenta(dbl, q4, along([0, 0], k ? [0, 1] : [1, 0], s), 0)[j], 0)));
    const qd4 = solve(M, [3, 1])!;
    const back = momenta(dbl, q4, qd4, 0);
    if (Math.abs(back[0] - 3) > 1e-6 || Math.abs(back[1] - 1) > 1e-6) throw new Error('p4 反解出的速度给不回题给的动量');
    const p4 = agree(qd4[0], 2, 'p4 θ̇₁');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
