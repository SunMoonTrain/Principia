// 独立验算 physics.thermal-physics.third-law 的 p1–p4（简单题、中等题）。
// 算法一（闭式）：压强不变时 δQ = C dT，dS = C dT/T，取 T → 0 时 S = 0；等温、绝热交替用「绝热可逆时熵不变」。
// 算法二（不用上面的原函数）：
//   p1、p3 把加热过程分成许多小段，每一小段按「热容 × 升高的温度」和「吸的热 ÷ 这一段的温度」一段段加起来（步长减半作理查森外推），
//     p1 的下限取 ε = 4 K × 10⁻¹² … 10⁻² 一串，看熵差随 ε → 0 的极限（外推掉与 ε 成正比的一项）；
//     p1 再从微观走一遍：电子的态密度在费米能附近是常数 g，用费米-狄拉克分布数值积分出内能，数值求导得热容，
//     确认它和 T 成正比，再由 C/T 的数值积分得熵，定出的 g 满足 C = bT 里题给的 b。
//   p4 除了二分解 S(T_{n+1}, X_A) = S(T_n, X_B)，再把绝热改 X 的一步当成一条连续的可逆路径，用四阶龙格-库塔法积
//     dT/dλ = −(∂S/∂λ)/(∂S/∂T)（S = (1 + λ)aT³，λ 从 0 到 1），一步步数到第一次低于 1 mK。
// 选择题拿几种具体的顺磁盐逐条对照（数写在 notes 里）：
//   硫酸钆：每摩尔一份 J = 7/2、g = 2 的磁矩，加上晶格的 T³ 项；磁矩之间的作用用内场 b 代替（外场 B 换成 √(B² + b²)），所以 T → 0 时熵趋于零。
//   内场取到使 3.4 K、0.8 T 撤到零场正好是 0.53 K；另取两种自旋 1/2 的盐。热量由内能和 ∫M dB 按第一定律另算一遍，不用 TΔS。
//   题 4 的系统：S(T, X_A) = 2aT³，S(T, X_B) = aT³。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.third-law.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate, rk4 } from './physics.newtonian-mechanics._nm.ts';

const R = 6.022_140_76e23 * 1.380_649e-23;
const MU_B_OVER_KB = 0.671_713_815; // 玻尔磁子 ÷ 玻尔兹曼常量，K/T（μ_B = 9.274 010 078 3e-24 J/T，k_B = 1.380 649e-23 J/K）

/** 把 [T0, T1] 分成 n 段，逐段累加 f(热容, 段的中点温度, 段长)；再和 2n 段的结果作理查森外推（中点法，误差与段长平方成正比）。 */
function heatInSteps(C: (T: number) => number, f: (c: number, T: number, dT: number) => number, T0: number, T1: number, n: number): number {
  const sum = (m: number) => {
    const h = (T1 - T0) / m;
    let s = 0;
    for (let i = 0; i < m; i++) {
      const T = T0 + (i + 0.5) * h;
      s += f(C(T), T, h);
    }
    return s;
  };
  const a = sum(n);
  const b = sum(2 * n);
  return (4 * b - a) / 3;
}

interface Model {
  name: string;
  /** 熵 S(T, X)；X_A 是绝热改回的那个值，X_B 是等温改到的那个值（熵较小）。 */
  S: (T: number, X: number) => number;
  XA: number;
  XB: number;
  T0: number;
}

/** 角动量 J、g = 2 的磁矩：熵、内能（含和有效场的作用能）、磁矩的投影，都由配分和直接求。每摩尔。 */
function levels(T: number, Beff: number, J: number): { S: number; U: number; M: number } {
  let z = 0;
  let e = 0;
  const w: number[] = [];
  const es: number[] = [];
  for (let m = -J; m <= J + 1e-9; m += 1) {
    const en = 2 * MU_B_OVER_KB * Beff * (J - m); // 从最低能级算起，K
    const f = Math.exp(-en / T);
    es.push(en);
    w.push(f);
    z += f;
    e += en * f;
  }
  const mean = e / z;
  const ground = -2 * MU_B_OVER_KB * Beff * J;
  return { S: R * (mean / T + Math.log(z)), U: R * (ground + mean), M: Beff > 0 ? (-R * (ground + mean)) / Beff : 0 };
}

interface Salt extends Model {
  J: number;
  b: number;
  aLattice: number;
}
const salt = (name: string, J: number, b: number, aLattice: number, XB: number, T0: number): Salt => ({
  name,
  J,
  b,
  aLattice,
  XA: 0,
  XB,
  T0,
  S: (T, B) => levels(T, Math.hypot(B, b), J).S + (aLattice / 3) * T ** 3,
});
/** 硫酸钆的内场：使 3.4 K、0.8 T 可逆地撤到零场时正好是 0.53 K。 */
const bGd = bisect((b) => coolStep(salt('试', 3.5, b, 2e-4, 0.8, 3.4), 3.4) - 0.53, 0.02, 0.6);
const salts: Salt[] = [
  salt(`硫酸钆（内场 ${bGd.toFixed(3)} T）`, 3.5, bGd, 2e-4, 0.8, 3.4),
  salt('自旋 1/2（内场 0.05 T）', 0.5, 0.05, 2e-4, 0.8, 3.4),
  salt('自旋 1/2（内场 0.01 T，5 T）', 0.5, 0.01, 1e-3, 5, 1),
];
const system4: Model = { name: '题 4：2aT³ 与 aT³', S: (T, X) => (X === 0 ? 2 : 1) * 1e-3 * T ** 3, XA: 0, XB: 1, T0: 1 };

/**
 * 等温改 X、再绝热改回（extra 是绝热那一步里多产生的熵，可逆时为 0），返回末温。
 * 末态要在 X_A 那条曲线上找熵等于 target 的温度；那条曲线在 T → 0 时的熵（取 T·10⁻¹² 处的值代替）已经不小于 target 时，
 * 找不到 T > 0 的末态，返回 0（就是一步降到绝对零度）。
 */
function coolStep(m: Model, T: number, extra = 0): number {
  const target = m.S(T, m.XB) + extra;
  const lo = T * 1e-12;
  if (m.S(lo, m.XA) >= target) return 0;
  return bisect((u) => m.S(u, m.XA) - target, lo, T);
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.third-law',
  notes: {
    p1: 'dS = C dT/T = b dT，S(4.0 K) = b·4.0 = 2.76×10⁻³；分段累加（吸的热 ÷ 温度）从 ε 加到 4 K，ε → 0 外推核对；微观：费米-狄拉克分布、常数态密度，数值求 C ∝ T，再积 C/T 得熵核对。',
    p2: '硫酸钆的模型（J = 7/2、g = 2，内场约 0.126 T，晶格 T³ 项）由 3.4 K、0.8 T 撤到零场正好 0.53 K，另有两种自旋 1/2 的盐。A：等温加磁场，Q = ΔU + ∫M dB（第一定律）为负，和 TΔS 对得上，对。B：沿熵不变的路径分小步撤磁场，按第一定律累加的热量是 0；单看小磁针的熵（不算晶格），末态和加着磁场时几乎一样，比加磁场以前小，错。C：撤磁场时多产生 1%、5%、20% 的熵，末温都更高，错。D：零磁场下从末温升回起点吸的热由内能之差算，再把热容沿温度累加核对，都比加磁场时放的热少（硫酸钆 1.77 对 6.34 J/mol，每摩尔钆），对。E：硫酸钆从 1.5 K 起步到约 0.23 K，只降约 1.27 K，比 2.87 K 少（当年的记录约 0.25 K）；另两种盐按同样的比例降低起点，也都降得少，错。所以选 A、D。',
    p3: 'Q = ∫C dT = (a/4)(5⁴ − 2⁴) + (b/2)(5² − 2²) = 0.04095 J，ΔS = ∫(C/T) dT = (a/3)(5³ − 2³) + b(5 − 2) = 0.0108 J/K；中点法分段累加（理查森外推）核对。',
    p4: '每一步可逆绝热：2aT_{n+1}³ = aT_n³，T_n = 2^{−n/3} K；n > 3 log₂1000 ≈ 29.9，最少 30 步（第 29 步 1.23 mK，第 30 步 1/1024 K ≈ 0.977 mK）；二分解熵相等、RK4 积连续的绝热路径各数一遍。',
  },
  compute() {
    // ---------- p1：S(4.0 K) ----------
    const b1 = 6.9e-4;
    const T1 = 4.0;
    const C1 = (T: number) => b1 * T;
    const exact1 = b1 * T1;
    for (const frac of [1e-2, 1e-4, 1e-6, 1e-8, 1e-10, 1e-12]) {
      const eps = T1 * frac;
      const dS = heatInSteps(C1, (c, T, dT) => (c / T) * dT, eps, T1, 2000);
      agree(dS + b1 * eps, exact1, `p1：从 ε = ${eps} K 分段累加到 4 K，补回 bε`, 1e-9);
    }
    // 微观：费米-狄拉克、常数态密度 g（能量以 k_B·1 K 为单位，费米能 1000 倍于温度尺度），U(T) = g∫E f(E)dE，C = dU/dT
    {
      // 只看费米面附近：E = E_F + T·y（能量用 k_B·1 K 作单位），常数态密度时化学势不动，
      // 内能的改变量 ∝ ∫(E − E_F)[f − θ(E_F − E)]dE = T²∫ y[1/(e^y + 1) − θ(−y)]dy，两边各取 60 个 k_BT
      const uPerG =
        integrate((y) => y * (1 / (Math.exp(y) + 1) - 1), -60, 0, 256, 16) + integrate((y) => y / (Math.exp(y) + 1), 0, 60, 256, 16);
      const u = (T: number) => T * T * uPerG;
      const cNum = (T: number) => (u(T * 1.001) - u(T * 0.999)) / (T * 0.002);
      agree(uPerG * 6, Math.PI ** 2, 'p1：∫ y[f − θ]dy = π²/6', 1e-9);
      const c4 = cNum(4);
      const c2 = cNum(2);
      const c1 = cNum(1);
      agree(c4 / c2, 2, 'p1：微观算的热容和 T 成正比（4 K 对 2 K）', 1e-6);
      agree(c2 / c1, 2, 'p1：微观算的热容和 T 成正比（2 K 对 1 K）', 1e-6);
      const g = (b1 * 4) / c4; // 每摩尔的态密度系数，使 C(4 K) = b·4 K
      const Cm = (T: number) => g * cNum(T);
      const Sm = heatInSteps(Cm, (c, T, dT) => (c / T) * dT, T1 * 1e-6, T1, 400);
      agree(Sm, exact1, 'p1：微观热容积分出的熵', 3e-6);
    }
    const p1 = exact1;

    // ---------- p2 ----------
    let optA = true;
    let optB = false;
    let optC = false;
    let optD = true;
    let optE = false;
    for (const m of salts) {
      const Beff = (B: number) => Math.hypot(B, m.b);
      const U = (T: number, B: number) => levels(T, Beff(B), m.J).U + (m.aLattice * T ** 4) / 4;
      // dU|_S = −M dB，M 是沿外场的分量
      const M = (T: number, B: number) => (levels(T, Beff(B), m.J).M * B) / Beff(B);
      const SA = m.S(m.T0, 0);
      const SB = m.S(m.T0, m.XB);
      // A：等温加磁场吸的热，按第一定律
      const q = U(m.T0, m.XB) - U(m.T0, 0) + integrate((B) => M(m.T0, B), 0, m.XB, 128, 16);
      agree(q, m.T0 * (SB - SA), `p2 A ${m.name}：ΔU + ∫M dB = TΔS`, 1e-8);
      if (!(q < 0)) optA = false;
      // 沿等熵路径撤磁场，按第一定律分段累加热量，核对它确实是绝热的
      const Tend = coolStep(m, m.T0);
      const tOf = (B: number) => bisect((t) => m.S(t, B) - SB, Tend * 0.5, m.T0 * 1.5);
      const heat = U(Tend, 0) - U(m.T0, m.XB) - integrate((B) => M(tOf(B), B), 0, m.XB, 64, 16);
      check(Math.abs(heat) < 1e-6 * Math.abs(q), `p2 ${m.name}：撤磁场时热量是 0`);
      check(Tend < m.T0, `p2 ${m.name}：撤磁场后变冷`);
      // B：只看小磁针自己的熵（不算晶格），撤光磁场以后有没有回到加磁场以前
      const spin = (T: number, B: number) => levels(T, Beff(B), m.J).S;
      if (spin(Tend, 0) > spin(m.T0, 0) - 0.05 * (SA - SB)) optB = true;
      agree(spin(Tend, 0), spin(m.T0, m.XB), `p2 B ${m.name}：小磁针差不多还是加着磁场时那么乱`, 5e-3);
      check(m.S(m.T0, 0) - spin(m.T0, 0) < 5e-3 * m.S(m.T0, 0), `p2 ${m.name}：熵几乎全来自小磁针`);
      // C
      for (const frac of [0.01, 0.05, 0.2]) if (coolStep(m, m.T0, frac * (SA - SB)) <= Tend) optC = true;
      // D：零磁场下从末温升回起点吸的热，一套由内能之差，一套把零磁场的热容（内能的差商）沿温度累加
      const qBack = U(m.T0, 0) - U(Tend, 0);
      const cap = (T: number) => (U(T * 1.0001, 0) - U(T * 0.9999, 0)) / (0.0002 * T);
      agree(integrate(cap, Tend, m.T0, 128, 16), qBack, `p2 D ${m.name}：升回起点吸的热`, 1e-6);
      agree(integrate((T) => cap(T) / T, Tend, m.T0, 128, 16), SA - SB, `p2 D ${m.name}：两次熵变大小相等`, 1e-6);
      if (!(qBack > 0 && qBack < -q)) optD = false;
      // E：起点降到 1.5/3.4 倍（硫酸钆就是 1.5 K），以及更低
      for (const r of [1.5 / 3.4, 0.2, 0.05]) if (r * m.T0 - coolStep(m, r * m.T0) >= m.T0 - Tend) optE = true;
    }
    agree(coolStep(salts[0], 3.4), 0.53, 'p2：硫酸钆的模型从 3.4 K 到 0.53 K', 1e-9);
    // 当年从 1.5 K 起步冷到约 0.25 K，模型给 0.23 K
    check(Math.abs(coolStep(salts[0], 1.5) - 0.25) < 0.03, 'p2 E：硫酸钆的模型从 1.5 K 起步，末温接近当年的 0.25 K');
    // 题面的数本身就够：末温总大于零，所以降的不到 1.5 K，而 3.4 − 0.53 = 2.87 K
    check(3.4 - 0.53 > 1.5, 'p2 E：1.5 K 起步降不到 2.87 度');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const a3 = 2.0e-4;
    const b3 = 1.0e-3;
    const Ti = 2.0;
    const Tf = 5.0;
    const C3 = (T: number) => a3 * T ** 3 + b3 * T;
    const Qsum = heatInSteps(C3, (c, _T, dT) => c * dT, Ti, Tf, 3000);
    const Ssum = heatInSteps(C3, (c, T, dT) => (c / T) * dT, Ti, Tf, 3000);
    const Q3 = agree(Qsum, (a3 / 4) * (Tf ** 4 - Ti ** 4) + (b3 / 2) * (Tf ** 2 - Ti ** 2), 'p3 吸收的热量', 1e-9);
    const S3 = agree(Ssum, (a3 / 3) * (Tf ** 3 - Ti ** 3) + b3 * (Tf - Ti), 'p3 熵变', 1e-9);
    agree(integrate(C3, Ti, Tf, 32, 16), Q3, 'p3 热量（高斯-勒让德）', 1e-12);

    // ---------- p4 ----------
    const target = 1.0e-3;
    const m4 = system4;
    // 方法一：每步二分解 S(T_{n+1}, X_A) = S(T_n, X_B)
    let T = 1.0;
    let nBisect = 0;
    while (!(T < target)) {
      T = coolStep(m4, T);
      nBisect += 1;
      agree(T, 2 ** (-nBisect / 3), `p4：第 ${nBisect} 步的温度（闭式 2^(-n/3)）`, 1e-9);
      if (nBisect > 200) throw new Error('p4：没有降到 1 mK 以下');
    }
    // 方法二：绝热那一步是连续的可逆路径，λ 从 0（X_B，熵系数 1）到 1（X_A，熵系数 2）
    const dTdl = (_l: number, y: number[]) => [-(1e-3 * y[0] ** 3) / (3 * (1 + _l) * 1e-3 * y[0] ** 2)];
    let Tr = 1.0;
    let nRk = 0;
    while (!(Tr < target)) {
      Tr = rk4(dTdl, [Tr], 0, 1, 400)[0];
      nRk += 1;
      if (nRk > 200) throw new Error('p4：RK4 没有降到 1 mK 以下');
    }
    agree(Tr, T, 'p4：两种算法在同一步的温度', 1e-8);
    check(nRk === nBisect, 'p4：两种算法数出的步数相同');
    check(2 ** (-29 / 3) > target && 2 ** (-30 / 3) < target, 'p4：第 29 步还不低于 1 mK，第 30 步低于');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [Q3, S3] },
      p4: { type: 'number', value: nBisect },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
