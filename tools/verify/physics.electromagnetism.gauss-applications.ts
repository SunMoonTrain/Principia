// 独立验算 physics.electromagnetism.gauss-applications 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里用高斯定律得出的对称电场；二是不用高斯定律，直接对库仑场积分：
//   球对称的分成一层层薄球壳、每层再分成一圈圈圆环（圆环轴线上的库仑场）；轴对称的分成一层层圆柱面、每层再分成无限长直线；
//   平板分成一层层薄圆盘（圆盘轴线上的电场取半径很大的极限）。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.gauss-applications.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, K_EXACT, agree, bisect, check, chosen, fieldAt, integrate, norm, type Charge, type V3 } from './physics.electromagnetism._es.ts';

/** 半径 a、总电荷 Q 的均匀球面，在离球心 r 处的径向电场：分成圆环，对极角积分；r 靠近 a 时自动加密。 */
function shellField(Q: number, a: number, r: number): number {
  const gap = Math.abs(r - a) / Math.max(a, r);
  const panels = Math.min(8192, Math.max(64, Math.ceil(8 / Math.max(gap, 1e-9))));
  return integrate(
    (th) => {
      const zc = a * Math.cos(th);
      const rho = a * Math.sin(th);
      return (K_EXACT * (Q / 2) * Math.sin(th) * (r - zc)) / ((r - zc) ** 2 + rho * rho) ** 1.5;
    },
    0,
    Math.PI,
    panels,
    16,
  );
}

/** 体电荷密度 rho(r′) 球对称分布在 [r1, r2] 里，离球心 r 处的电场：一层层薄球壳叠加，在 r 处把径向积分分段。 */
function sphericalField(rho: (rp: number) => number, r1: number, r2: number, r: number): number {
  const layer = (rp: number) => shellField(rho(rp) * 4 * Math.PI * rp * rp, rp, r);
  const pieces = r > r1 && r < r2 ? [[r1, r], [r, r2]] : [[r1, r2]];
  return pieces.reduce((s, [lo, hi]) => s + integrate(layer, lo, hi, 32, 16), 0);
}

/** 半径为 a 的均匀带电圆柱面（单位长度带电 lam），离轴 s 处的径向电场：分成一根根无限长直线，对方位角积分。 */
function cylShellField(lam: number, a: number, s: number): number {
  const gap = Math.abs(s - a) / Math.max(a, s);
  const panels = Math.min(8192, Math.max(64, Math.ceil(8 / Math.max(gap, 1e-9))));
  return integrate(
    (ph) => {
      const dx = s - a * Math.cos(ph);
      const dy = -a * Math.sin(ph);
      return ((lam / (2 * Math.PI)) * dx) / (2 * Math.PI * EPS0 * (dx * dx + dy * dy));
    },
    0,
    2 * Math.PI,
    panels,
    16,
  );
}

/** 带电的正方形薄片（中心 c，两条边的方向和半长由 u、v 给出）分成 n×n 个点电荷，取每格中点。 */
function squareCharges(sigma: number, c: V3, u: V3, v: V3, n: number): Charge[] {
  const out: Charge[] = [];
  const dq = (sigma * 4 * norm(u) * norm(v)) / (n * n);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const a = (2 * (i + 0.5)) / n - 1;
      const b = (2 * (j + 0.5)) / n - 1;
      out.push({ q: dq, r: [c[0] + a * u[0] + b * v[0], c[1] + a * u[1] + b * v[1], c[2] + a * u[2] + b * v[2]] });
    }
  return out;
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.gauss-applications',
  notes: {
    p1: '电荷在柱子里怎样分布取三种（均匀；密度和离轴距离的平方成正比；全在最外层附近），每种都把柱子分成一层层圆柱面、每层分成无限长直线，对库仑场直接积分，求柱子外缘的电场等于 3.0×10⁶ N/C 时的半径（二分法）；三种都和 λ/(2πε₀E) 一致。',
    p2: '球壳里取几个点，逐项看电场是不是零。A：均匀球面自己的一份用圆环积分是零，剩下点电荷的场（能察觉）；B：上半球面在球心处的竖直分量积分得 σ/(4ε₀)，不是零（能察觉）；C：正方体薄壳，六个面分成小格叠加，一个面中央里侧的电场约 0.15σ/ε₀，用正方形的立体角公式核对（能察觉）；D：电荷加倍的均匀球面，圆环积分为零（察觉不到）；E：左右两块平面当作半径 10⁹ m 的圆盘叠加，球里各处都抵消（察觉不到）。',
    p3: '把 a < r′ < 8 cm 和 8 cm < r′ < b 两段分成一层层薄球壳，每层分成圆环直接积分库仑场（不用高斯定律）；和 ρ(r³ − a³)/(3ε₀r²) 核对。',
    p4: '把平板分成一层层薄圆盘，用圆盘轴线上的电场（直接积分得到的那个式子）、半径取 10⁹ m 逼近无穷大，在场点处分段积分；和 ρx/ε₀ 核对。',
  },
  compute() {
    // p1
    const lam = 1.0e-3;
    const Eb = 3.0e6;
    // 三种分布：密度 ∝ r^m，柱子半径 R，总的线电荷密度都是 lam；外缘（稍外一点）的电场
    const edgeField = (m: number, R: number) => {
      const s = R * (1 + 1e-3);
      return integrate((a) => cylShellField((lam * (m + 2) * a ** (m + 1)) / R ** (m + 2), a, s), 0, R, 24, 8);
    };
    const exact1 = lam / (2 * Math.PI * EPS0 * Eb);
    const radii = [0, 2, 30].map((m) => bisect((R) => edgeField(m, R) * (1 + 1e-3) - Eb, 1, 30));
    const p1 = radii.map((R, i) => agree(R, exact1, `p1 分布 ${i}`, 1e-6))[0];

    // p2：球壳半径 1、总电荷 1 nC；球里取三个点
    const Q2 = 1e-9;
    const unit = K_EXACT * Q2;
    const pts: V3[] = [[0, 0, 0.3], [0.5, 0.2, -0.4], [-0.6, 0, 0.1]];
    const own = (Q: number, p: V3) => shellField(Q, 1, norm(p));
    const zero = (x: number) => Math.abs(x) < 1e-6 * unit;
    // A：点电荷在 (3, 0, 0)，球壳自己的一份为零
    const A2 = pts.every((p) => zero(own(Q2, p)) && zero(norm(fieldAt([{ q: Q2, r: [3, 0, 0] }], p))));
    // B：上半球面，球心处的竖直分量
    const sigB = Q2 / (2 * Math.PI);
    const Bz = integrate((th) => K_EXACT * sigB * 2 * Math.PI * Math.sin(th) * Math.cos(th), 0, Math.PI / 2, 32, 8);
    check(Math.abs(Bz - sigB / (4 * EPS0)) < 1e-9 * Bz, 'p2 B：球心处电场 σ/(4ε₀)');
    const B2 = zero(Bz);
    // C：边长 1 的正方体薄壳（σ = 1），顶面中央里侧
    const h = 0.5;
    const n2 = 200;
    const axes: V3[] = [[h, 0, 0], [0, h, 0], [0, 0, h]];
    const others: Charge[] = [];
    for (let i = 0; i < 3; i++)
      for (const sgn of [1, -1]) {
        if (i === 2 && sgn === 1) continue; // 顶面单独算
        const c = axes[i].map((x) => sgn * x) as V3;
        others.push(...squareCharges(1, c, axes[(i + 1) % 3], axes[(i + 2) % 3], n2));
      }
    const inner = fieldAt(others, [0, 0, h - 1e-9])[2] - 1 / (2 * EPS0); // 紧贴顶面里侧：顶面自己给 −σ/(2ε₀)
    // 核对：侧面在这一点的竖直分量积分是 [2asinh1 − 2asinh(1/√5)]/(4π)，底面用立体角
    const side = (2 * Math.asinh(1) - 2 * Math.asinh(1 / Math.sqrt(5))) / (4 * Math.PI * EPS0);
    const bottom = (4 * Math.atan((h * h) / Math.sqrt(2 * h * h + 1))) / (4 * Math.PI * EPS0);
    agree(inner, 4 * side + bottom - 1 / (2 * EPS0), 'p2 C：面中央里侧的电场', 1e-2);
    check(Math.abs(Math.abs(inner) * EPS0 - 0.15) < 0.01, 'p2 C：约 0.15σ/ε₀');
    const C2 = Math.abs(inner) * EPS0 < 1e-6;
    // D：电荷加倍
    const D2 = pts.every((p) => zero(own(2 * Q2, p)));
    // E：x = ±2 处两块 σ 相同的平面（半径 10⁹ 的圆盘）
    const disk = (d: number) => (Math.sign(d) / (2 * EPS0)) * (1 - Math.abs(d) / Math.hypot(d, 1e9));
    const E2 = pts.every((p) => zero(own(Q2, p)) && Math.abs(disk(p[0] + 2) + disk(p[0] - 2)) * EPS0 < 1e-8);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const rho3 = 2.0e-6;
    const p3 = agree(sphericalField(() => rho3, 0.05, 0.1, 0.08), (rho3 * (0.08 ** 3 - 0.05 ** 3)) / (3 * EPS0 * 0.08 ** 2), 'p3', 1e-7);

    // p4
    const rho4 = 1.0e-6;
    const x = 0.005;
    const Rbig = 1e9;
    const layer = (z: number) => {
      const h = x - z;
      return ((rho4 / (2 * EPS0)) * Math.sign(h) * (1 - Math.abs(h) / Math.sqrt(h * h + Rbig * Rbig)));
    };
    const p4 = agree(integrate(layer, -0.01, x, 16, 16) + integrate(layer, x, 0.01, 16, 16), (rho4 * x) / EPS0, 'p4', 1e-10);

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
