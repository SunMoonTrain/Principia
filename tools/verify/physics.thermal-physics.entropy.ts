// 独立验算 physics.thermal-physics.entropy 的 p1–p4（简单题、中等题）。
// 算法一（闭式）：熵变 = ∫δQ可逆/T；等温时 Q/T；理想气体 ΔS = n(C_{V,m} ln(T2/T1) + R ln(V2/V1))；
// 循环 Σ Q_i/T_i ≤ 0（T_i 是热库的温度）。
// 算法二（不用上面的闭式）：把理想气体的可逆路径 (T(s), V(s)) 一小段一小段走，δQ = nC_{V,m} dT + p dV、p = nRT/V，
// 用复合高斯-勒让德把 δQ/T 加起来；同样两个端点之间换几条不同的路径，核对吸的热各不相同、∫δQ/T 都相同。
// p4 的最小值分两半：界——给每个热库配一台工作在 T0 和 T_i 之间的可逆热机，把净效果化成「只从一个热库 T0 吸热、全部做功」，
//   功是 T0·Σ Q_i/T_i，大于零就违反开尔文表述；放热比 625 J 少时这个功大于零（扫一遍，T0 换几个值）。
//   取得到——真的走两个理想气体卡诺循环（600 K/250 K 吸 900 J，400 K/250 K 吸 400 J），四段都数值积分，放的热加起来正好 625 J。
// 题面没给摩尔气体常量，按 CODATA：R = N_A·k_B；单原子理想气体 C_{V,m} = 3R/2（链上 heat-capacity 由 kinetic-theory 得出）。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.entropy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const R = 6.022_140_76e23 * 1.380_649e-23;
const LITRE = 1e-3; // m³

/** 一段可逆路径：参数 s 从 0 到 1，给出 (T, V) 和对 s 的导数。 */
interface Path {
  T: (s: number) => number;
  V: (s: number) => number;
  dT: (s: number) => number;
  dV: (s: number) => number;
}

/** 沿一段路径吸的热和 ∫δQ/T（理想气体，n mol，定容摩尔热容 cv）。 */
function along(n: number, cv: number, p: Path): { Q: number; S: number; W: number } {
  const dQ = (s: number) => n * cv * p.dT(s) + ((n * R * p.T(s)) / p.V(s)) * p.dV(s);
  return {
    Q: integrate(dQ, 0, 1, 64, 16),
    S: integrate((s) => dQ(s) / p.T(s), 0, 1, 64, 16),
    W: integrate((s) => ((n * R * p.T(s)) / p.V(s)) * p.dV(s), 0, 1, 64, 16),
  };
}

const total = (parts: { Q: number; S: number; W: number }[]) =>
  parts.reduce((a, b) => ({ Q: a.Q + b.Q, S: a.S + b.S, W: a.W + b.W }), { Q: 0, S: 0, W: 0 });

/** 等温、等容、等压，以及 (T, V) 平面上的直线和一条弯的路径。 */
const isotherm = (T: number, V1: number, V2: number): Path => ({ T: () => T, V: (s) => V1 + s * (V2 - V1), dT: () => 0, dV: () => V2 - V1 });
const isochore = (V: number, T1: number, T2: number): Path => ({ T: (s) => T1 + s * (T2 - T1), V: () => V, dT: () => T2 - T1, dV: () => 0 });
const isobar = (T1: number, V1: number, V2: number): Path => ({
  T: (s) => (T1 / V1) * (V1 + s * (V2 - V1)),
  V: (s) => V1 + s * (V2 - V1),
  dT: () => (T1 / V1) * (V2 - V1),
  dV: () => V2 - V1,
});
const straight = (T1: number, V1: number, T2: number, V2: number): Path => ({
  T: (s) => T1 + s * (T2 - T1),
  V: (s) => V1 + s * (V2 - V1),
  dT: () => T2 - T1,
  dV: () => V2 - V1,
});
const bent = (T1: number, V1: number, T2: number, V2: number): Path => ({
  T: (s) => T1 + s * (T2 - T1) + 0.3 * T1 * Math.sin(Math.PI * s),
  V: (s) => V1 + s * s * (V2 - V1),
  dT: (s) => T2 - T1 + 0.3 * T1 * Math.PI * Math.cos(Math.PI * s),
  dV: (s) => 2 * s * (V2 - V1),
});

/** 准静态绝热段：自变量 σ = ±ln(V/V0)，dT/d ln V = −(R/cv)·T，积到温度变为 Tend；返回终点体积。 */
function adiabatVolume(cv: number, V0: number, T0: number, Tend: number): number {
  const sign = Tend < T0 ? 1 : -1;
  const hit = rk4Until((_x, y) => [(-sign * R * y[0]) / cv], [T0], 0, 1e-4, 2_000_000, (_x, y) => sign * (Tend - y[0]));
  return V0 * Math.exp(sign * hit.t);
}

/** 理想气体卡诺循环：两个等温段用积分，两个绝热段用 RK4 定出体积，核对闭合。 */
function carnot(n: number, cv: number, TH: number, TL: number, VA: number, VB: number) {
  const VC = adiabatVolume(cv, VB, TH, TL);
  const VD = adiabatVolume(cv, VA, TH, TL);
  const ab = along(n, cv, isotherm(TH, VA, VB));
  const cd = along(n, cv, isotherm(TL, VC, VD));
  agree(adiabatVolume(cv, VD, TL, TH), VA, '卡诺循环回到出发点', 1e-8);
  // 绝热段 δQ = 0：功等于内能的减少，来回抵消
  const W = ab.W + n * cv * (TH - TL) + cd.W + n * cv * (TL - TH);
  return { QH: ab.Q, QL: -cd.Q, W, sum: ab.Q / TH + cd.Q / TL };
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.entropy',
  notes: {
    p1: '沸腾时压强、温度不变，Q = Δh = 2745.9 − 632.2 = 2113.7 kJ，ΔS = 6.837 − 1.842 = 4.995 kJ/K，T = Q/ΔS ≈ 423.163 K，即 150.01 ℃（IAPWS 的饱和表 150 ℃ 一行就是这几个数）。第二套：不用熵，由克拉珀龙方程 Δh = TΔv·dp/dT，拿 140、160 ℃ 的饱和压强（361.53、618.23 kPa）和 150 ℃ 的压强、两相体积（476.16 kPa，0.001091、0.39248 m³/kg）解出 T，也是约 150 ℃（差不到 0.3 K）。数取整到 0.05 kJ、0.0005 kJ/K 时，温度的误差不到 0.1 ℃。',
    p2: '都真的算熵变：A 1 mol 理想气体 288 K 可逆等温压到一半，沿路径积 δQ/T = −R ln 2 < 0，内能不变，减少。B 0.25 kg 的 0 ℃ 水结成 0 ℃ 的冰，沿可逆路径 −mL/273.15 < 0（冷冻室 255 K 得 mL/255，总熵变为正，和不可逆一致），减少。C 绝热猛推到一半体积：外压一直等于末态压强时由第一定律 T 变为原来的 3 倍，熵增加 1.5R ln3 − R ln2 > 0；外压再取大些，熵增得更多；对照 RK4 走的准静态绝热压缩，熵变为 0，同体积时更凉。D 循环回到原状态，拿卡诺制冷机真走一圈，∮dS = 0 而净放热 > 0，不变。E 一滴汗（0.05 g，306 K，汽化热 2.42e6 J/kg）吸热，增加。选 A、B。',
    p3: 'ΔS = nR(1.5 ln(450/300) + ln(25/10)) ≈ 25.35 J/K（R 取 CODATA）；R 取 8.31、8.314 时 25.34、25.35，都在默认容差 1e-3 以内。第二套：五条可逆路径数值积分 ∫δQ/T 都一致，吸的热各不相同（熵是状态函数，实际走什么过程不要紧）。',
    p4: '900/600 + 400/400 − Q/250 ≤ 0 ⇒ Q ≥ 625 J，W = 1300 − Q ≤ 675 J。界：扫放热 500–624.9 J，配上 T0 = 700、1000、1500 K 的可逆热机后净效果都是从单一热库吸热全部做功（功 > 0），违反开尔文表述；625 J 时功正好是 0。取得到：两个理想气体卡诺循环（600/250 吸 900 J、400/250 吸 400 J）数值走一遍，放热 375 J + 250 J = 625 J，功 525 J + 150 J = 675 J。',
  },
  compute() {
    const cvMono = 1.5 * R;
    const cvDi = 2.5 * R;

    // ---------- p1（℃）----------
    const [hf, hg, sf, sg] = [632.2, 2745.9, 1.842, 6.837];
    const p1 = (hg - hf) / (sg - sf) - 273.15;
    {
      // 克拉珀龙方程：Δh = TΔv·dp/dT，饱和线上 ln p 对 1/T 近似是直线，dp/dT = pB/T²，所以 T = pΔvB/Δh
      const [pLo, pHi, pMid] = [361.53, 618.23, 476.16]; // 140、160、150 ℃ 的饱和压强，kPa
      const dv = 0.39248 - 0.001091; // 150 ℃，m³/kg
      const B = Math.log(pHi / pLo) / (1 / 413.15 - 1 / 433.15);
      check(Math.abs((pMid * dv * B) / (hg - hf) - 273.15 - p1) < 0.3, 'p1 克拉珀龙方程给出同一个温度');
      const worst = (hg - hf + 0.1) / (sg - sf - 0.001) - 273.15;
      check(Math.abs(worst - p1) < 0.15, 'p1 表上取整带来的误差远小于容差');
      check(Math.abs(p1 - 150) < 0.05, 'p1 就是 150 ℃ 那一行');
    }

    // ---------- p2 ----------
    const S = (n: number, cv: number, T: number, V: number) => n * cv * Math.log(T) + n * R * Math.log(V);
    // A：恒温湖水里可逆等温压到一半
    const lake = along(1, cvMono, isotherm(288, 20 * LITRE, 10 * LITRE));
    agree(lake.S, S(1, cvMono, 288, 10 * LITRE) - S(1, cvMono, 288, 20 * LITRE), 'A：路径积分和熵的式子', 1e-9);
    agree(lake.Q, lake.W, 'A：内能不变，放的热等于外界做的功', 1e-9);
    const dA = lake.S;
    // B：水结冰
    const mB = 0.25;
    const heatB = mB * 3.34e5;
    const dB = -heatB / 273.15;
    check(dB + heatB / 255 > 0, 'B：连冷冻室一起，总熵增加，过程不可逆');
    // C：准静态绝热压到一半，用 RK4 由体积反推末温
    let loC = 288;
    let hiC = 700;
    for (let k = 0; k < 60; k++) {
      const mid = (loC + hiC) / 2;
      if (adiabatVolume(cvMono, 20 * LITRE, 288, mid) > 10 * LITRE) loC = mid;
      else hiC = mid;
    }
    const slowC = S(1, cvMono, loC, 10 * LITRE) - S(1, cvMono, 288, 20 * LITRE);
    check(Math.abs(slowC) < 1e-6, 'C 对照：准静态绝热压缩熵不变');
    // 猛推：外压一直是 k × 末态压强，cv(T2 − 288) = pExt·ΔV
    const pushed = [1, 1.2, 1.4].map((k) => {
      const T2 = (cvMono * 288) / (cvMono - k * R); // 末态压强 RT2/V2，ΔV = V2
      check(T2 > loC, 'C：猛推比慢压更热');
      return S(1, cvMono, T2, 10 * LITRE) - S(1, cvMono, 288, 20 * LITRE);
    });
    agree(pushed[0], cvMono * Math.log(3) - R * Math.log(2), 'C：T 变为 3 倍', 1e-9);
    const dC = Math.min(...pushed);
    // D：制冷机走一圈
    const cD = carnot(1, cvMono, 300, 275, 1 * LITRE, 2 * LITRE);
    check(cD.QH - cD.QL > 100, 'D：倒着走一圈净放热');
    const dD = -cD.sum;
    check(120 / 278 < 160 / 300, 'D：题面的 120 J、160 J 不违反第二定律');
    // E：汗水蒸发
    const dE = (5e-5 * 2.42e6) / 306;
    const p2 = chosen([dA, dB, dC, dD, dE].map((d) => d < -1e-6));
    check(dC > 1 && Math.abs(dD) < 1e-6 && dE > 0, 'C、E 增加，D 不变');

    // ---------- p3（J/K）----------
    const n3 = 2;
    const ends = { T1: 300, V1: 10 * LITRE, T2: 450, V2: 25 * LITRE };
    const five = (n: number, cv: number) => [
      total([along(n, cv, isochore(ends.V1, ends.T1, ends.T2)), along(n, cv, isotherm(ends.T2, ends.V1, ends.V2))]),
      total([along(n, cv, isotherm(ends.T1, ends.V1, ends.V2)), along(n, cv, isochore(ends.V2, ends.T1, ends.T2))]),
      total([along(n, cv, isobar(ends.T1, ends.V1, ends.V2)), along(n, cv, isochore(ends.V2, (ends.T1 / ends.V1) * ends.V2, ends.T2))]),
      along(n, cv, straight(ends.T1, ends.V1, ends.T2, ends.V2)),
      along(n, cv, bent(ends.T1, ends.V1, ends.T2, ends.V2)),
    ];
    const p3 = n3 * R * (1.5 * Math.log(450 / 300) + Math.log(25 / 10));
    for (const r of five(n3, cvMono)) agree(r.S, p3, 'p3 ∫δQ/T', 1e-9);
    for (const Rr of [8.31, 8.314, 8.3145]) {
      check(Math.abs((p3 * Rr) / R - p3) < 1e-3 * p3, 'p3 R 的常见取值都在默认容差内');
    }

    // ---------- p4（J）----------
    const QL4 = 250 * (900 / 600 + 400 / 400);
    const W4 = 900 + 400 - QL4;
    for (const T0 of [700, 1000, 1500]) {
      // 每个热库配一台工作在 T0 和 T_i 之间的可逆热机：从 T0 吸 (T0/T_i)·Q_i，把 Q_i 送还热库 T_i
      const net = (Q: number) => T0 * (900 / 600 + 400 / 400 - Q / 250);
      for (let Q = 500; Q < 624.95; Q += 0.1) check(net(Q) > 0, 'p4 放热不到 625 J 就违反开尔文表述');
      check(Math.abs(net(QL4)) < 1e-9, 'p4 625 J 时净功为零');
      check(net(626) < 0, 'p4 多放一些是允许的（不可逆）');
      // 第一定律核对：系统的功 + 各台可逆热机的功 = 从 T0 吸的净热
      const engines = [
        [600, 900],
        [400, 400],
        [250, -QL4],
      ].map(([Ti, Qi]) => (T0 / Ti) * Qi - Qi);
      agree(900 + 400 - QL4 + engines.reduce((a, b) => a + b, 0) + 1, net(QL4) + 1, 'p4 合起来的功', 1e-9);
    }
    const c1 = carnot(1, cvMono, 600, 250, 1 * LITRE, 2 * LITRE);
    const c2 = carnot(0.5, cvDi, 400, 250, 1 * LITRE, 3 * LITRE);
    const s1 = 900 / c1.QH;
    const s2 = 400 / c2.QH;
    agree(c1.QL * s1, 375, 'p4 600/250 的卡诺循环放热', 1e-7);
    agree(c2.QL * s2, 250, 'p4 400/250 的卡诺循环放热', 1e-7);
    agree(c1.QL * s1 + c2.QL * s2, QL4, 'p4 放热取得到', 1e-7);
    agree(c1.W * s1 + c2.W * s2, W4, 'p4 功取得到', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [QL4, W4] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
