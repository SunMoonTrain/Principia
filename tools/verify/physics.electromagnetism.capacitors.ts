// 独立验算 physics.electromagnetism.capacitors 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的电容公式和 U = ½CΔφ²；二是不直接用它们：大圆盘的库仑场积分出板间电场、电场能量密度对体积积分、
// 对放电过程 ∫CΔφ dΔφ 数值积分、按每个中间节点的电荷守恒解出串联各点的电势。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.capacitors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, K_EXACT, agree, bisect, integrate, solveLinear } from './physics.electromagnetism._es.ts';

/** 半径 R、面电荷密度 σ 的均匀圆盘在轴上 z 处的电场：分成一圈圈细圆环，对圆环的轴线库仑场按半径积分。 */
function diskField(sigma: number, R: number, z: number): number {
  // 换元 s = z·sinh(u)，让 R 很大时也积得准
  const umax = Math.asinh(R / Math.abs(z));
  return integrate(
    (u) => {
      const s = Math.abs(z) * Math.sinh(u);
      const ds = Math.abs(z) * Math.cosh(u);
      return (K_EXACT * sigma * 2 * Math.PI * s * Math.abs(z)) / (z * z + s * s) ** 1.5 * ds;
    },
    0,
    umax,
    400,
    16,
  );
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.capacitors',
  notes: {
    p1: '平行板的电容 ε₀·(πD²/4)/d 等于孤立导体球的 4πε₀(s/2)，得 s = D²/(8d)；和另一种算法核对：带电 ±Q 的锡箔换成同样面电荷密度、半径 10⁶ m 的圆盘，由圆环的库仑场积分出两板正中的电场，乘以 d 得 Δφ，再二分出电势 kQ/(s/2) 等于 Δφ 的球。',
    p2: '能量和电势差的平方成正比，3.9 × 300²/(600² − 300²)；和逐段核对：放出的能量按 ∫CΔφ dΔφ 数值积分，由前 3.9 公里定出每公里的耗能，再求从 300 V 用到零的公里数。',
    p3: 'C = 4πε₀ab/(b − a)，U = ½CΔφ²；和电场能量 ∫(ε₀/2)E²·4πr²dr（a 到 b，E = Q/(4πε₀r²)，Q = CΔφ）数值积分核对。题面没给 ε₀，取 CODATA 2022 的值。',
    p4: '单独充满 11 块是 11·½CV²，串联时每块分到 V/11，总共 11·½C(V/11)²，比值 121；和按每个中间节点的净电荷为零列出方程、解出 10 个中间节点的电势、再逐块求能量核对。',
  },
  compute() {
    // p1（长度用英寸；k 和 ε₀ 的单位里的米照样抵消）
    const D = 11.5;
    const d = 0.288;
    const Q = 1e-9;
    const sigma = Q / ((Math.PI * D * D) / 4);
    const Emid = 2 * diskField(sigma, 1e6, d / 2); // 正板推、负板拉，同向
    const dphi = Emid * d;
    const ball = bisect((s) => (K_EXACT * Q) / (s / 2) - dphi, 1, 1000);
    const p1 = agree(ball, (D * D) / (8 * d), 'p1', 1e-6);

    // p2（电容取 1，消得掉）
    const released = (from: number, to: number) => integrate((v) => v, to, from, 8, 8);
    const perKm = released(600, 300) / 3.9;
    const p2 = agree(released(300, 0) / perKm, (3.9 * 300 ** 2) / (600 ** 2 - 300 ** 2), 'p2', 1e-12);

    // p3
    const a = 0.1;
    const b = 0.12;
    const V3 = 1000;
    const C3 = (4 * Math.PI * EPS0 * a * b) / (b - a);
    const Q3 = C3 * V3;
    const field = integrate((r) => (EPS0 / 2) * ((K_EXACT * Q3) / (r * r)) ** 2 * 4 * Math.PI * r * r, a, b, 64, 16);
    const p3 = agree(field, 0.5 * C3 * V3 * V3, 'p3', 1e-10);

    // p4：11 块串联，两端电势 V 和 0；中间 10 个节点净电荷为零：(φ_{i−1} − φ_i) = (φ_i − φ_{i+1})
    const n = 11;
    const V = 1;
    const M = Array.from({ length: n - 1 }, (_, i) => Array.from({ length: n - 1 }, (_, j) => (i === j ? 2 : Math.abs(i - j) === 1 ? -1 : 0)));
    const inner = solveLinear(M, Array.from({ length: n - 1 }, (_, i) => (i === 0 ? V : 0)));
    const nodes = [V, ...inner, 0];
    let chain = 0;
    for (let i = 0; i < n; i++) chain += 0.5 * (nodes[i] - nodes[i + 1]) ** 2;
    const p4 = agree((n * 0.5 * V * V) / chain, n * n, 'p4', 1e-10);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
