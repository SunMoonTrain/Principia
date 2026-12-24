// 独立验算 physics.electromagnetism.dipole-radiation 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（平均辐射功率 μ₀p₀²ω⁴/(12πc)，辐射区电场振幅 μ₀p₀ω² sinθ/(4πr)，短天线 p₀ = I₀L/ω）；
// 二是不用这些式子：由点偶极子的推迟势 A = μ₀ṗ(t − r/c)/(4πr) ẑ、φ = cosθ/(4πε₀)·[p(t_r)/r² + ṗ(t_r)/(cr)]
// 数值求导得 E = −∇φ − ∂A/∂t、B = ∇ × A（不做 r ≫ λ 的近似），坡印亭矢量对一个周期取平均，再在球面上积分。
// 天线的 p₀ 由电流对时间积分出两端积累的电荷得到。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.dipole-radiation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, cross, dot, integrate, integrate2, norm, rk4, type V3 } from './physics.electromagnetism._es.ts';

const MU0_GIVEN = 4 * Math.PI * 1e-7;
const C_GIVEN = 3.0e8;
const EPS0_GIVEN = 1 / (MU0_GIVEN * C_GIVEN * C_GIVEN);

/** 振荡点偶极子 p(t) = p₀cos ωt ẑ 的场（由推迟势数值求导）。 */
function dipole(p0: number, w: number) {
  const p = (t: number) => p0 * Math.cos(w * t);
  const pd = (t: number) => -p0 * w * Math.sin(w * t);
  const phi = (x: V3, t: number) => {
    const r = norm(x);
    const tr = t - r / C_GIVEN;
    return ((x[2] / r) * (p(tr) / (r * r) + pd(tr) / (C_GIVEN * r))) / (4 * Math.PI * EPS0_GIVEN);
  };
  const Az = (x: V3, t: number) => {
    const r = norm(x);
    return (MU0_GIVEN / (4 * Math.PI * r)) * pd(t - r / C_GIVEN);
  };
  const lam = (2 * Math.PI * C_GIVEN) / w;
  const h = lam * 1e-4;
  const ht = (2 * Math.PI) / w / 1e4;
  const sh = (x: V3, i: number, d: number): V3 => {
    const y: V3 = [x[0], x[1], x[2]];
    y[i] += d;
    return y;
  };
  const E = (x: V3, t: number): V3 => {
    const g = [0, 1, 2].map((i) => (phi(sh(x, i, h), t) - phi(sh(x, i, -h), t)) / (2 * h));
    const dAz = (Az(x, t + ht) - Az(x, t - ht)) / (2 * ht);
    return [-g[0], -g[1], -g[2] - dAz];
  };
  const B = (x: V3, t: number): V3 => {
    const dAzdx = (Az(sh(x, 0, h), t) - Az(sh(x, 0, -h), t)) / (2 * h);
    const dAzdy = (Az(sh(x, 1, h), t) - Az(sh(x, 1, -h), t)) / (2 * h);
    return [dAzdy, -dAzdx, 0];
  };
  /** (r, θ) 处（xz 平面里）坡印亭矢量径向分量对一个周期的平均。 */
  const meanSr = (r: number, th: number) => {
    const x: V3 = [r * Math.sin(th), 0, r * Math.cos(th)];
    const n: V3 = [Math.sin(th), 0, Math.cos(th)];
    const T = (2 * Math.PI) / w;
    let s = 0;
    const N = 8;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * T;
      s += dot(cross(E(x, t), B(x, t)), n) / MU0_GIVEN;
    }
    return s / N;
  };
  /** 平均辐射功率：半径 r 的球面上积分。 */
  const power = (r: number) => integrate((th) => meanSr(r, th) * 2 * Math.PI * r * r * Math.sin(th), 0, Math.PI, 8, 16);
  /** 场点处 E_z 的振幅：相差四分之一周期的两个时刻合成。 */
  const ampEz = (x: V3) => {
    const T = (2 * Math.PI) / w;
    return Math.hypot(E(x, 0)[2], E(x, T / 4)[2]);
  };
  return { E, B, meanSr, power, ampEz, lam };
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.dipole-radiation',
  notes: {
    p1: 'p₀ = q₀d，⟨P⟩ = μ₀p₀²ω⁴/(12πc)，除以 736 W；和数值核对：由推迟势求出完整的 E、B，平均坡印亭矢量在半径 5λ 的球面上积分。',
    p2: '逐条用例子（λ = 300 m）：A 100λ 和 200λ 处电场振幅之比是 2（错）；B 100λ 处 30° 和 90° 的平均能流之比是 1/4（错）；C、D 两个相距 0.5 m 的偶极子同向、反向，球面积分的功率是一个的 4 倍、约 0 倍（C 对，D 错）；E 4 m 和 8 m 处完整电场的振幅之比是 8.1（对）。',
    p3: 'N = 32π³(n−1)²z/(3λ⁴ ln(1/0.80))；和数值核对：一个分子的散射功率用球面积分求，dI/dz = −N·P(I) 用龙格-库塔法积过 8.3 km，对 N 二分，使强度剩 0.80。',
    p4: 'E = μ₀I₀Lω/(4πr)；和数值核对：p₀ = I₀L/ω，由推迟势求 r = 10 km、θ = 90° 处的完整电场，用相差四分之一周期的两个时刻合成振幅。',
  },
  compute() {
    // p1
    const w1 = (2 * Math.PI * C_GIVEN) / 9.6;
    const q1 = 3.0e-7;
    const d1 = dipole(q1 * 1.0, w1);
    const p1 = agree(d1.power(5 * d1.lam) / 736, (MU0_GIVEN * q1 * q1 * w1 ** 4) / (12 * Math.PI * C_GIVEN) / 736, 'p1', 1e-5);

    // p2
    const w300 = (2 * Math.PI * C_GIVEN) / 300;
    const dd = dipole(1e-9, w300);
    const lam = dd.lam;
    const rA = dd.ampEz([200 * lam, 0, 0]) / dd.ampEz([100 * lam, 0, 0]);
    check(Math.abs(rA - 0.5) < 1e-3, 'p2 A 的倍数');
    const A = Math.abs(rA - 0.25) < 0.02;
    const rB = dd.meanSr(100 * lam, Math.PI / 6) / dd.meanSr(100 * lam, Math.PI / 2);
    check(Math.abs(rB - 0.25) < 1e-3, 'p2 B 的倍数');
    const B = Math.abs(rB - 0.5) < 0.02;
    /** 并排相距 0.5 m 的两个偶极子（第二个乘以 s）在半径 5λ 的球面上的总功率。 */
    const pairPower = (s: number) => {
      const R = 5 * lam;
      const T = (2 * Math.PI) / w300;
      const flux = (th: number, ph: number) => {
        const n: V3 = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
        const x1: V3 = [R * n[0] - 0.25, R * n[1], R * n[2]];
        const x2: V3 = [R * n[0] + 0.25, R * n[1], R * n[2]];
        let sum = 0;
        for (let i = 0; i < 4; i++) {
          const t = (i / 4) * T;
          const [e1, e2, b1, b2] = [dd.E(x1, t), dd.E(x2, t), dd.B(x1, t), dd.B(x2, t)];
          const e: V3 = [e1[0] + s * e2[0], e1[1] + s * e2[1], e1[2] + s * e2[2]];
          const b: V3 = [b1[0] + s * b2[0], b1[1] + s * b2[1], b1[2] + s * b2[2]];
          sum += dot(cross(e, b), n) / MU0_GIVEN / 4;
        }
        return sum * R * R * Math.sin(th);
      };
      return integrate2(flux, 0, Math.PI, 0, 2 * Math.PI, 1, 16);
    };
    const single = pairPower(0);
    const rC = pairPower(1) / single;
    const rD = pairPower(-1) / single;
    const C = Math.abs(rC - 4) < 0.01;
    check(rD < 1e-3, 'p2 D 的倍数');
    const D = Math.abs(rD - 0.25) < 0.02;
    const E = Math.abs(dd.ampEz([8, 0, 0]) / dd.ampEz([4, 0, 0]) - 1 / 8) < 0.005;
    check(!A && !B && C && !D && E, 'p2');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const lam3 = 600e-9;
    const nm1 = 3.0e-4;
    const H = 8.3e3;
    const d3 = dipole(1e-30, (2 * Math.PI * C_GIVEN) / lam3);
    const perP2 = d3.power(5 * d3.lam) / 1e-60; // p₀ = 1 C·m 时的功率
    const left = (N: number) =>
      rk4(
        (_z, y) => {
          const E02 = (2 * y[0]) / (EPS0_GIVEN * C_GIVEN);
          const p02 = ((2 * EPS0_GIVEN * nm1) / N) ** 2 * E02;
          return [-N * perP2 * p02];
        },
        [1],
        0,
        H,
        400,
      )[0];
    const n3 = bisect((N) => left(N) - 0.8, 1e24, 1e26);
    const p3 = agree(n3 / 1e24, (32 * Math.PI ** 3 * nm1 * nm1 * H) / (3 * lam3 ** 4 * Math.log(1 / 0.8)) / 1e24, 'p3', 1e-5);

    // p4
    const I4 = 10;
    const L = 1.0;
    const w4 = 2 * Math.PI * 30e6;
    const q4 = integrate((t) => I4 * Math.cos(w4 * t), 0, Math.PI / (2 * w4), 4, 16); // 一端积累的电荷振幅
    const d4 = dipole(q4 * L, w4);
    const E4 = d4.ampEz([1e4, 0, 0]);
    const p4 = agree(E4 * 1e3, ((MU0_GIVEN * I4 * L * w4) / (4 * Math.PI * 1e4)) * 1e3, 'p4', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
