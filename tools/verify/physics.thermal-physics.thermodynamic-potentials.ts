// 独立验算 physics.thermal-physics.thermodynamic-potentials 的 p1–p4（简单题、中等题）。
// 算法一（闭式）：F = U − TS，G = U − TS + pV；dF = −S dT − p dV，dG = −S dT + V dp。
// 算法二（不用 U ± TS ± pV 这几个式子）：造两个满足题给状态的具体物质，只给它们的 U(S, V)：
//   一是单原子理想气体 U = U0 + 1.5nRT0 (V0/V)^(2/3) e^{2(S − S0)/(3nR)}，二是一个正定的二次函数；
//   热力学势用勒让德变换的极值刻画当场数值求：F(T, V) = min_S (U − TS)，
//   G(T, p) = min_V (F(T, V) + pV)，最小值用黄金分割法，极小点处再用中心差分核对 ∂U/∂S = T、∂U/∂V = −p。
// p3 另用两条路核对：等温下 ∫V dp 用高斯-勒让德积分；ΔG = ΔH − TΔS，ΔS 沿「先等压降温、再等容升温」的准静态过程积 δQ/T。
// p4 另用 U = ∫T dS（体积不变，从 0 K 积起，S 由 F 的数值差分得到）核对。
// 选择题逐条在上面两个物质上量（写明用了哪些例子）。
// 题面没给摩尔气体常量，按 CODATA：R = N_A·k_B（都是定义值）。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.thermodynamic-potentials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const R = 6.022_140_76e23 * 1.380_649e-23;

/** 黄金分割法求单峰函数在 [a, b] 上的最小值点；最小值点不许落在端点。 */
function argMin(g: (x: number) => number, a: number, b: number, what: string): number {
  const r = (Math.sqrt(5) - 1) / 2;
  let lo = a;
  let hi = b;
  let x1 = hi - r * (hi - lo);
  let x2 = lo + r * (hi - lo);
  let g1 = g(x1);
  let g2 = g(x2);
  for (let i = 0; i < 200; i++) {
    if (g1 > g2) {
      lo = x1;
      x1 = x2;
      g1 = g2;
      x2 = lo + r * (hi - lo);
      g2 = g(x2);
    } else {
      hi = x2;
      x2 = x1;
      g2 = g1;
      x1 = hi - r * (hi - lo);
      g1 = g(x1);
    }
  }
  const x = (lo + hi) / 2;
  check(x - a > 1e-6 * (b - a) && b - x > 1e-6 * (b - a), `${what}：最小值点不在端点`);
  return x;
}

/** 一种物质：只给 U(S, V)，另给搜索极小值的范围。 */
interface Matter {
  name: string;
  U: (S: number, V: number) => number;
  S: [number, number];
  V: [number, number];
}

const dS = (m: Matter, S: number, V: number, h = 1e-4) => (m.U(S + h, V) - m.U(S - h, V)) / (2 * h);
const dV = (m: Matter, S: number, V: number, h = 1e-8) => (m.U(S, V + h) - m.U(S, V - h)) / (2 * h);

/** F(T, V) = min_S (U − TS)，并核对极小点处 ∂U/∂S = T。 */
function helmholtz(m: Matter, T: number, V: number): number {
  const S = argMin((s) => m.U(s, V) - T * s, m.S[0], m.S[1], `${m.name} F(T, V)`);
  agree(dS(m, S, V), T, `${m.name}：极小点处 ∂U/∂S = T`, 1e-4);
  return m.U(S, V) - T * S;
}

/** G(T, p) = min_V (F(T, V) + pV)。 */
function gibbs(m: Matter, T: number, p: number): number {
  const V = argMin((v) => helmholtz(m, T, v) + p * v, m.V[0], m.V[1], `${m.name} G(T, p)`);
  return helmholtz(m, T, V) + p * V;
}

/** 单原子理想气体：状态 (T0, V0) 处熵取 S0、内能另加常数 U0。nR 由 p0 V0 = nRT0 定。 */
function idealGas(T0: number, p0: number, V0: number, S0: number, Utot: number, copies = 1): Matter {
  const nR = (p0 * V0) / T0; // 一份
  const U0 = Utot - 1.5 * nR * T0;
  return {
    name: copies === 1 ? '理想气体' : `${copies} 份理想气体`,
    // copies 份合在一起：每份的熵 S/copies、体积 V/copies
    U: (S, V) => copies * (U0 + 1.5 * nR * T0 * Math.pow(V0 / (V / copies), 2 / 3) * Math.exp((2 * (S / copies - S0)) / (3 * nR))),
    S: [copies * (S0 - 3), copies * (S0 + 1.2)],
    V: [copies * V0 * 0.3, copies * V0 * 3],
  };
}

/** 正定二次型的 U(S, V)：在 (S0, V0) 处取给定的 U、T、p。 */
function quadratic(T0: number, p0: number, V0: number, S0: number, Utot: number): Matter {
  const a = 40; // ∂²U/∂S²
  const c = 1e8; // ∂²U/∂V²
  const b = -2e4; // ∂²U/∂S∂V，a c − b² = 4e9 − 4e8 > 0
  check(a * c - b * b > 0, '二次型正定');
  return {
    name: '二次型物质',
    U: (S, V) => {
      const s = S - S0;
      const v = V - V0;
      return Utot + T0 * s - p0 * v + 0.5 * a * s * s + b * s * v + 0.5 * c * v * v;
    },
    S: [S0 - 5, S0 + 5],
    V: [V0 * 0.2, V0 * 3],
  };
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.thermodynamic-potentials',
  notes: {
    p1: '平板的 U 坐标（U 往下量，只影响图怎么摆，不影响数）沿 S、V 的变化率是 T = 473.15 K 和 −p = −1555 kJ/m³。另一点的 U 2594.2 − 473.15 × 4.099 + 1555 × 0.126043 ≈ 850.76 kJ（表上饱和水 850.46），S = V = 0 处 ≈ −250.36 kJ。第二套：造两个满足题给状态的物质（理想气体加常数、正定二次型），由 U(S, V) 数值求 G = min(U − TS + pV)，就是平板的截距；另一点的 U 由 G + TS − pV 得到；第三套：两点的表上数据各自算 G，相差不到 0.5 kJ。',
    p2: '在两个物质（单原子理想气体、正定二次型）上量：把整杯缩成半杯，U½(S, V) = U(2S, 2V)/2，同样的 T、p。A 数值求的 G 之比 0.5，对。B 杯里的水 G 变了，−S dT + V dp 却是 0；对一定量的物质，G 的数值差分和 −S dT + V dp 一致，对。C 同一对相邻平衡态之间，G 之差只由状态定，和过程无关，式子照样成立，错。D 数值求的 F 之比 0.5，不是增加 pV0/2，错。E 半杯在同样的 T、p 下算两次，G 相同，对。选 A、B、E。',
    p3: 'ΔG = nRT ln(p2/p1) = 1.5 × R × 350 × ln 4 ≈ 6051.3 J（R = N_A k_B；R 取 8.314 时 6051.0，8.31 时 6048.1，都在容差以内）。第二套：等温下 ∫V dp（V = nRT/p）用高斯-勒让德积；第三套：ΔG = ΔH − TΔS，理想气体 ΔH = 0，ΔS 沿先等压降温到 T·p1/p2、再等容升温回 T 的准静态路径积 nC_p dT/T、nC_V dT/T（单原子、双原子两种热容），都一致。',
    p4: 'p = −∂F/∂V = aT⁴/3 = 0.0204282 Pa，U = F + TS = F − T∂F/∂T = aVT⁴ = 0.0612846 J。第二套：对 F(T, V) 中心差分得 p、S；U 另用 ∫₀^T T′(∂S/∂T′)dT′（体积不变，绝对零度时没有热辐射，U = 0）积一遍；再核对 p = U/(3V)。',
  },
  compute() {
    // ---------- p1（K、kPa、kJ）----------
    const U1 = 2594.2;
    const T1 = 473.15;
    const S1 = 6.43;
    const p1_ = 1555;
    const V1 = 0.1272;
    const G1 = U1 - T1 * S1 + p1_ * V1;
    const [S1b, V1b] = [2.331, 0.001157];
    const U1b = U1 - T1 * (S1 - S1b) + p1_ * (V1 - V1b);
    {
      // 单位 kJ、kJ/K、m³、kPa
      const gas1 = idealGas(T1, p1_, V1, S1, U1);
      gas1.S = [S1 - 1, S1 + 0.6];
      const quad1: Matter = {
        name: '二次型物质',
        U: (S, V) => U1 + T1 * (S - S1) - p1_ * (V - V1) + 0.5 * 200 * (S - S1) ** 2 - 300 * (S - S1) * (V - V1) + 0.5 * 2e4 * (V - V1) ** 2,
        S: [S1 - 4, S1 + 4],
        V: [V1 * 0.2, V1 * 3],
      };
      for (const m of [gas1, quad1]) {
        agree(dS(m, S1, V1), T1, `p1 ${m.name}：S 方向的斜率`, 1e-6);
        agree(-dV(m, S1, V1, 1e-6), p1_, `p1 ${m.name}：V 方向的斜率`, 1e-5);
        agree(gibbs(m, T1, p1_), G1, `p1 ${m.name}：平板的截距`, 1e-6);
      }
      agree(G1 + T1 * S1b - p1_ * V1b, U1b, 'p1：另一点的 U 由截距倒推', 1e-9);
      agree(U1b, 850.46, 'p1：和表上饱和水的内能一致', 1e-3);
      agree(850.46 - T1 * S1b + p1_ * V1b, G1, 'p1：饱和水那一点的截距', 2e-3);
    }

    // ---------- p2 ----------
    const [T2, p2_, V2, S2, U2] = [300, 1.0e5, 2.0e-3, 8.0, 1500];
    const wholes = [idealGas(T2, p2_, V2, S2, U2), quadratic(T2, p2_, V2, S2, U2)];
    const verdicts = wholes.map((m) => {
      const half: Matter = {
        name: `半份${m.name}`,
        U: (S, V) => m.U(2 * S, 2 * V) / 2,
        S: [m.S[0] / 2, m.S[1] / 2],
        V: [m.V[0] / 2, m.V[1] / 2],
      };
      const G = gibbs(m, T2, p2_);
      const Gh = gibbs(half, T2, p2_);
      const F = helmholtz(m, T2, V2);
      const Fh = helmholtz(half, T2, V2 / 2);
      const A = Math.abs(Gh / G - 0.5) < 1e-3;
      // 一定量的物质：ΔG = −S ΔT + V Δp（只比两个平衡态，没有说经过什么过程）
      const fixedMass = (x: Matter, S: number, V: number) => {
        const [dT, dp] = [0.01, 5];
        const d = gibbs(x, T2 + dT, p2_ + dp) - gibbs(x, T2 - dT, p2_ - dp);
        return Math.abs(d / (2 * (-S * dT + V * dp)) - 1) < 1e-2;
      };
      const formula = fixedMass(m, S2, V2) && fixedMass(half, S2 / 2, V2 / 2);
      const B = formula && Math.abs(Gh - G) > 1; // 物质的量不变时成立，倒掉一半时算出的 0 不对
      const C = !formula; // 只比始末两个平衡态就成立，不要求过程可逆
      const D = Math.abs(Fh - F - 0.5 * p2_ * V2) < 1;
      agree(Fh / F, 0.5, 'p2 D：F 变为原来的一半', 1e-3);
      const Gkept = m.U(S2, V2) / 2 - (T2 * S2) / 2 + (p2_ * V2) / 2; // 倒之前，整杯里的那半杯
      const E = Math.abs(Gkept - Gh) < 1e-2;
      return [A, B, C, D, E];
    });
    const p2 = chosen([0, 1, 2, 3, 4].map((i) => {
      check(verdicts[0][i] === verdicts[1][i], `p2 第 ${i + 1} 项两种物质结论一致`);
      return verdicts[0][i];
    }));

    // ---------- p3（J）----------
    const n3 = 1.5;
    const T3 = 350;
    const pa = 1.0e5;
    const pb = 4.0e5;
    const p3 = n3 * R * T3 * Math.log(pb / pa);
    agree(
      integrate((p) => (n3 * R * T3) / p, pa, pb, 64),
      p3,
      'p3 ∫V dp',
      1e-10,
    );
    for (const cvOverR of [1.5, 2.5]) {
      const Tlow = (T3 * pa) / pb; // 等压降温到体积等于末态体积 nRT3/pb
      const dSisobar = integrate((T) => (n3 * (cvOverR + 1) * R) / T, T3, Tlow, 64);
      const dSisochor = integrate((T) => (n3 * cvOverR * R) / T, Tlow, T3, 64);
      const dH = 0; // 理想气体的焓只由温度决定
      agree(dH - T3 * (dSisobar + dSisochor), p3, `p3 ΔH − TΔS（C_V = ${cvOverR}R）`, 1e-9);
    }
    for (const r of [8.314, 8.31]) {
      check(Math.abs((n3 * r * T3 * Math.log(4)) / p3 - 1) < 1e-3, `p3 R 取 ${r} 时在容差以内`);
    }

    // ---------- p4（Pa，J）----------
    const a4 = 7.566e-16;
    const V4 = 1.0;
    const T4 = 3000;
    const F4 = (T: number, V: number) => -(1 / 3) * a4 * V * T ** 4;
    const press = (a4 * T4 ** 4) / 3;
    const ener = a4 * V4 * T4 ** 4;
    agree(-(F4(T4, V4 + 1e-3) - F4(T4, V4 - 1e-3)) / 2e-3, press, 'p4 −∂F/∂V', 1e-9);
    const S4 = (T: number) => -(F4(T + 1e-2, V4) - F4(T - 1e-2, V4)) / 2e-2;
    agree(F4(T4, V4) + T4 * S4(T4), ener, 'p4 F + TS', 1e-6);
    // U = ∫ T dS（体积不变，从 0 K 起，U(0) = 0）
    const dSdT = (T: number) => (S4(T + 1) - S4(T - 1)) / 2;
    agree(
      integrate((T) => T * dSdT(T), 0, T4, 64),
      ener,
      'p4 ∫T dS',
      1e-4,
    );
    agree(press, ener / (3 * V4), 'p4 p = U/(3V)', 1e-12);

    return {
      p1: { type: 'tuple', value: [U1b, G1] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [press, ener] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
