// 独立验算 physics.electromagnetism.larmor-formula 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的拉莫尔公式 P = q²a²/(6πε₀c³)；
// 二是不用它：辐射场取李纳-维谢尔场里此刻静止时的辐射项 E = q/(4πε₀c²R) · R̂ × (R̂ × a)，
// 能流 S = ε₀cE²（|B| = |E|/c、两者垂直），在半径 R 的球面上数值积分（对 θ 用高斯-勒让德，绕加速度方向对称）。
// p3 另用龙格-库塔法积分电子的运动，同时累加辐射掉的能量，到走完 2.0 cm 为止；动能用 ½mv² 算，不用 eU。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.larmor-formula.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, cross, integrate, norm, rk4Until, scale, type V3 } from './physics.electromagnetism._es.ts';

const E_GIVEN = 1.602e-19;
const EPS0_GIVEN = 8.854e-12;
const C_GIVEN = 3.0e8;
const ME_GIVEN = 9.109e-31;
const MP_GIVEN = 1.673e-27;

/** 此刻静止、加速度为 a（沿 z）的电荷在 (R, θ) 处的辐射电场。 */
function radField(q: number, a: number, R: number, theta: number): V3 {
  const n: V3 = [Math.sin(theta), 0, Math.cos(theta)];
  const acc: V3 = [0, 0, a];
  return scale(q / (4 * Math.PI * EPS0_GIVEN * C_GIVEN * C_GIVEN * R), cross(n, cross(n, acc)));
}

/** 辐射功率：S = ε₀cE² 在半径 R 的球面上积分。 */
function radiatedPower(q: number, a: number, R = 1.0): number {
  return integrate((th) => EPS0_GIVEN * C_GIVEN * norm(radField(q, a, R, th)) ** 2 * 2 * Math.PI * R * R * Math.sin(th), 0, Math.PI, 16, 16);
}

const larmor = (q: number, a: number) => (q * q * a * a) / (6 * Math.PI * EPS0_GIVEN * C_GIVEN ** 3);

export const verification: Verification = {
  lesson: 'physics.electromagnetism.larmor-formula',
  notes: {
    p1: 'P = q²⟨a²⟩/(6πε₀c³)，a 的最大值 (2πf)²A，除以 hf；和数值核对：把球面积分得到的辐射功率在一个周期里再对时间积分，得到一个周期辐射的能量，乘 f，除以 hf。',
    p2: '逐条用例子（匀强电场里减速再返回的电子）：A 对李纳-维谢尔场的辐射项取 β = 10⁻³，加速度和速度反向（去）、同向（回）各做一次球面积分，两者相等（错）；B 辐射场和速度场之比在 R 和 2R 处是 1:2，越近越小（错）；C 加速度垂直于速度时，同样积分，和平行时之比是 1（错）；D β = 0 时的积分和 A 的两个相等（对）；E 质子和 α 粒子的功率之比 (2²/1)·(2/4)² = 1（对）。',
    p3: 'W/K = [e²a²/(6πε₀c³)]·√(2d/a)/(eU)，a = eU/(md)；和龙格-库塔法核对：积分 dx/dt = v、dv/dt = eU/(md)、dW/dt = 球面积分得到的辐射功率，到 x = d 为止，动能取 ½mv²。',
    p4: '(m_p/m_e)²；和数值核对：取同一个力，分别算两者的加速度，再用球面积分求辐射功率，相除。',
  },
  compute() {
    // p1：一个周期里先对球面、再对时间积分
    const q1 = 1.0e-7;
    const f1 = 3.0;
    const A1 = 0.1;
    const aMax = (2 * Math.PI * f1) ** 2 * A1;
    const W1 = integrate((t) => radiatedPower(q1, aMax * Math.cos(2 * Math.PI * f1 * t)), 0, 1 / f1, 8, 16);
    const hf = 6.63e-34 * f1;
    const p1 = agree((W1 * f1) / hf / 1e5, larmor(q1, aMax) / 2 / hf / 1e5, 'p1', 1e-9);

    // p2
    const field2 = 5.0e4;
    const aE = (E_GIVEN * field2) / ME_GIVEN;
    // 用完整的辐射项 R × (u × a)，按电荷自己的时间算功率（只差公共系数）；速度沿 +z，大小 βc，加速度方向 aDir
    const full = (aDir: V3, beta: number) => {
      const N = 60;
      let sum = 0;
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const mu = -1 + (2 * (i + 0.5)) / N;
          const ph = (2 * Math.PI * (j + 0.5)) / N;
          const s = Math.sqrt(1 - mu * mu);
          const n: V3 = [s * Math.cos(ph), s * Math.sin(ph), mu];
          const u: V3 = [n[0], n[1], n[2] - beta];
          sum += norm(cross(n, cross(u, aDir))) ** 2 / (1 - beta * mu) ** 5;
        }
      }
      return sum;
    };
    const go = full([0, 0, -1], 1e-3); // 去程：加速度和速度反向
    const back = full([0, 0, 1], 1e-3); // 回程：同向
    const stop = full([0, 0, 1], 0); // 停住的那一刻
    const A = go > 0 && back < 0.01 * go;
    check(Math.abs(back / go - 1) < 1e-4, 'p2 A：去和回辐射得一样多');
    // B：辐射场 / 速度场 = (a sinθ/c²R)/(1/R²) = aR sinθ/c²
    const share = (R: number) => norm(radField(E_GIVEN, aE, R, 1)) / (E_GIVEN / (4 * Math.PI * EPS0_GIVEN * R * R));
    const B = share(1) > share(2);
    check(Math.abs(share(2) / share(1) - 2) < 1e-12, 'p2 B：两份之比正比于 R');
    // C：比较 a ∥ v 和 a ⟂ v
    const turn = full([1, 0, 0], 1e-3) / back;
    const C = turn < 0.99;
    check(Math.abs(turn - 1) < 2e-3, 'p2 C：两种方向一样');
    const D = Math.abs(stop / go - 1) < 1e-4 && Math.abs(stop / back - 1) < 1e-4;
    const alpha = radiatedPower(2 * E_GIVEN, (2 * E_GIVEN * field2) / (4 * MP_GIVEN));
    const proton = radiatedPower(E_GIVEN, (E_GIVEN * field2) / MP_GIVEN);
    const E = Math.abs(alpha / proton - 1) < 1e-9;
    check(!A && !B && !C && D && E, 'p2');
    const p2 = chosen([A, B, C, D, E]);
    const F = 1e-15;
    const ratio = radiatedPower(E_GIVEN, F / ME_GIVEN) / radiatedPower(E_GIVEN, F / MP_GIVEN);

    // p3
    const U = 1000;
    const d = 0.02;
    const acc3 = (E_GIVEN * U) / (ME_GIVEN * d);
    const P3 = radiatedPower(E_GIVEN, acc3);
    const hit = rk4Until((_t, y) => [y[1], acc3, P3], [0, 0, 0], 0, 1e-12, 1e7, (_t, y) => y[0] - d);
    const K = 0.5 * ME_GIVEN * hit.y[1] ** 2;
    const exact3 = (larmor(E_GIVEN, acc3) * Math.sqrt((2 * d) / acc3)) / (E_GIVEN * U);
    const p3 = agree((hit.y[2] / K) / 1e-15, exact3 / 1e-15, 'p3', 1e-8);

    // p4
    const p4 = agree(ratio / 1e6, (MP_GIVEN / ME_GIVEN) ** 2 / 1e6, 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
