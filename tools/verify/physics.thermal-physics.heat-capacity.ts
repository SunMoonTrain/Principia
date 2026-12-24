// 独立验算 physics.thermal-physics.heat-capacity 的 p1–p4（简单题、中等题）。
// 两套算法：一是课本的式子 Q = cmΔT、ΔU = nC_{V,m}ΔT、等压时 W = nRΔT、迈耶公式 C_{p,m} = C_{V,m} + R、γ = C_p/C_V；
// 二是不用这些式子，直接由定义算：理想气体的内能 U 只和温度有关（U(T) = n∫C_{V,m}dT，零点任取），状态方程 pV = nRT；
// 准静态过程沿路径 (T(s), V(s)) 数值积分 W = ∫p dV，再由第一定律 Q = ΔU + W；
// 定容热容是 V 不变时 U 对 T 的偏导数、定压热容是 p 不变时焓 H = U + pV 对 T 的偏导数，都用中心差分数值求；
// 已知 γ 求 C_{V,m} 时，在一族不同 C_{V,m} 的理想气体里用二分法找 C_p/C_V = γ 的那一个。
// 题面没给 R：取 R = N_A k_B（两个定义值的乘积，8.314 462 618…）。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.heat-capacity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate } from './physics.electromagnetism._es.ts';

const NA = 6.02214076e23;
const kB = 1.380649e-23;
const R = NA * kB;

/** n mol 理想气体：摩尔定容热容 cvm(T) 可以随温度变；内能只和温度有关；状态方程 pV = nRT。 */
function idealGas(n: number, cvm: (T: number) => number) {
  const U = (T: number, _V: number) => n * integrate(cvm, 1, T, 32); // V 不出现：理想气体的内能只和温度有关
  const pOf = (T: number, V: number) => (n * R * T) / V;
  const VOf = (T: number, p: number) => (n * R * T) / p;
  const H = (T: number, p: number) => U(T, VOf(T, p)) + p * VOf(T, p);
  const d = (f: (T: number) => number, T: number) => {
    const h = 1e-3 * T;
    return (f(T + h) - f(T - h)) / (2 * h);
  };
  /** 定容热容：V 不变，U 对 T 的偏导数。 */
  const CV = (T: number, V: number) => d((t) => U(t, V), T);
  /** 定压热容：p 不变，H 对 T 的偏导数。 */
  const Cp = (T: number, p: number) => d((t) => H(t, p), T);
  /** 沿准静态路径 s ↦ (T(s), V(s))（s 从 s0 到 s1）：W = ∫p dV，ΔU，Q = ΔU + W。 */
  const process = (Ts: (s: number) => number, Vs: (s: number) => number, s0: number, s1: number) => {
    const dV = (s: number) => {
      const h = 1e-6 * Math.max(1, Math.abs(s));
      return (Vs(s + h) - Vs(s - h)) / (2 * h);
    };
    const W = integrate((s) => pOf(Ts(s), Vs(s)) * dV(s), s0, s1, 64);
    const dU = U(Ts(s1), Vs(s1)) - U(Ts(s0), Vs(s0));
    return { W, dU, Q: dU + W, dH: H(Ts(s1), pOf(Ts(s1), Vs(s1))) - H(Ts(s0), pOf(Ts(s0), Vs(s0))) };
  };
  return { U, pOf, VOf, H, CV, Cp, process };
}

const close = (a: number, b: number, rel = 1e-6) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b));

export const verification: Verification = {
  lesson: 'physics.thermal-physics.heat-capacity',
  notes: {
    p1: '比热容约掉，ΔT = 51.3 × 38.9/0.0542 K；另一套不约：取三种比热容（300、385、450 J/(kg·K)），先积分出炮铜吸的热，再二分铜屑的末温，使它吸的热一样多，三种结果都相同。另用伦福德原来的单位（113.13 磅、837 格令、60→130 °F）核对，得约 6.62×10⁴ °F，和他自己算的 66360 °F 差不到 0.5%。',
    p2: '沿准静态路径数值积分 W = ∫p dV、Q = ΔU + W。A 1 mol 氦气（1.5R）在 1 atm、1 mol 氮气（2.5R）在 3 atm 下都等压从 300 K 升到 301 K，W 都是 8.314 J（对）；B 20 g 铝箔（c = 900）和 1.5 kg 铁盘（c = 450）都从 200 °C 凉到 20 °C，铝箔放热少得多（错）；C 两种气体各等压吸热 1000 J（二分末温），W 约 400 J 和 286 J，不一样（错）；D 1 mol 空气（2.5R）等容吸热 1000 J，ΔH 约 1400 J，大于 1000 J（对）。',
    p3: '等压路径：T 从 290 K 到 350 K、V = nRT/p₀，对 p₀ = 1.013×10⁵、2.0×10⁵ Pa 两种取法沿路径数值积分 W = ∫p dV，ΔU 由 U(T) 之差，Q = ΔU + W；和 ΔU = n·(5/2)R·ΔT、W = nRΔT、Q = n·(7/2)R·ΔT 核对，Q 再和 ∫(∂H/∂T)_p dT 核对。',
    p4: 'C_{V,m} = R/(γ − 1)；和在 C_{V,m} ∈ [0.5R, 100R] 上二分：数值求 (∂H/∂T)_p / (∂U/∂T)_V = 1.30 的那种气体核对。',
  },
  compute() {
    // p1（K）
    const chips = [300, 385, 450].map((c) => {
      const Q = integrate(() => c * 51.3, 288.7, 288.7 + 38.9, 8);
      return bisect((dT) => integrate(() => c * 0.0542, 288.7, 288.7 + dT, 8) - Q, 1, 1e6);
    });
    check(close(chips[0], chips[1], 1e-9) && close(chips[1], chips[2], 1e-9), 'p1 结果和比热容取多少无关');
    const p1 = agree(chips[1], (51.3 * 38.9) / 0.0542, 'p1 铜屑的升温', 1e-9);
    const p1F = ((113.13 * 7000) / 837) * (130 - 60); // 1 磅 = 7000 格令
    check(Math.abs(p1F / 1.8 / p1 - 1) < 5e-3 && Math.abs(p1F / 66360 - 1) < 5e-3, `p1 按 113.13 磅、837 格令、70 °F 算（${p1F} °F）`);

    // p2
    const ATM = 101325;
    const he = idealGas(1, () => 1.5 * R);
    const n2 = idealGas(1, () => 2.5 * R);
    const isobar = (g: typeof he, p: number, T1: number, T2: number) => g.process((s) => s, (s) => g.VOf(s, p), T1, T2);
    const wA = [isobar(he, ATM, 300, 301).W, isobar(n2, 3 * ATM, 300, 301).W];
    agree(wA[0], R, 'p2 A 氦气做的功', 1e-8);
    const optA = close(wA[0], wA[1], 1e-8);
    const optB = 900 * 0.02 * 180 > 450 * 1.5 * 180;
    const wC = [he, n2].map((g) => {
      const T2 = bisect((t) => isobar(g, ATM, 300, t).Q - 1000, 301, 500);
      return isobar(g, ATM, 300, T2).W;
    });
    check(close(wC[0], 400, 1e-6) && close(wC[1], 2000 / 7, 1e-6), `p2 C 做的功 ${wC[0]} J、${wC[1]} J`);
    const optC = close(wC[0], wC[1], 1e-3);
    const Vfix = n2.VOf(300, ATM);
    const isochor = (t: number) => n2.process((s) => s, () => Vfix, 300, t);
    const tD = bisect((t) => isochor(t).Q - 1000, 301, 500);
    check(close(isochor(tD).dH, 1400, 1e-6), 'p2 D 等容吸热 1000 J，ΔH = 1400 J');
    const optD = isochor(tD).dH > isochor(tD).Q;
    const p2 = chosen([optA, optB, optC, optD]);

    // p7（1）解答里的数：铜球 38.5 J/K、空气 0.72 J/K；1 g 空气升温 80 K 多凝约 26 mg 水
    check(Math.abs((0.1 * 385) / (0.001 * 720) - 53.5) < 0.1, 'p7 铜球吸热是空气的五十多倍');
    check(Math.abs(((0.001 * 720 * 80) / 2.26e6) * 1e6 - 25.5) < 0.1, 'p7 多凝约 26 mg 水');

    // p8（1）：绕一个矩形闭合路线（T 300→500、V 1→3，1 mol 氦气）积 ∮ w·δQ，w 是因子
    const loop = (w: (T: number, V: number) => number, cv: number) => {
      const a = integrate((T) => w(T, 1) * cv, 300, 500, 32) + integrate((V) => (w(500, V) * R * 500) / V, 1, 3, 32);
      const b = integrate((V) => (w(300, V) * R * 300) / V, 1, 3, 32) + integrate((T) => w(T, 3) * cv, 300, 500, 32);
      return (a - b) / (Math.abs(a) + Math.abs(b));
    };
    check(Math.abs(loop((T) => 1 / T, 1.5 * R)) < 1e-9 && Math.abs(loop((T) => 1 / T, 2.5 * R)) < 1e-9, 'p8 1/T 对两种气体都行');
    check([() => 1, (T: number) => 1 / T ** 2, (T: number) => 1 / Math.sqrt(T)].every((w) => Math.abs(loop(w, 1.5 * R)) > 1e-3), 'p8 1、1/T²、1/√T 不行');
    // p8（2）：由冰水里吸 500 J 定出 n，二分油温使油里吸 800 J；再沿两条路线积 ∫δQ/T
    const nOil = 500 / integrate((V) => (R * 273) / V, 1, 2, 32);
    const oilHeat = (T: number) => integrate((V) => (nOil * R * T) / V, 1, 2, 32);
    const Toil = bisect((T) => oilHeat(T) - 800, 273, 1000);
    agree(Toil, (273 * 8) / 5, 'p8 油温', 1e-9);
    const direct = 500 / 273;
    const detour = integrate((T) => (2.5 * nOil * R) / T, 273, Toil, 32) + oilHeat(Toil) / Toil + integrate((T) => (2.5 * nOil * R) / T, Toil, 273, 32);
    agree(detour, direct, 'p8 两条路线的 ∫δQ/T', 1e-9);

    // p3（J）
    const n3 = 1.2;
    const N2 = idealGas(n3, () => 2.5 * R);
    const runs = [1.013e5, 2.0e5].map((p0) => N2.process((s) => s, (s) => N2.VOf(s, p0), 290, 350));
    check(close(runs[0].Q, runs[1].Q, 1e-9) && close(runs[0].W, runs[1].W, 1e-9), 'p3 结果和取哪个压强无关');
    const QfromCp = integrate((T) => N2.Cp(T, 1.013e5), 290, 350, 16);
    check(close(QfromCp, runs[0].Q, 1e-6), 'p3 Q = ∫C_p dT');
    const dT = 350 - 290;
    const p3 = [
      agree(runs[0].dU, n3 * 2.5 * R * dT, 'p3 ΔU', 1e-9),
      agree(runs[0].W, n3 * R * dT, 'p3 W', 1e-9),
      agree(runs[0].Q, n3 * 3.5 * R * dT, 'p3 Q', 1e-9),
    ];

    // p4（J/(mol·K)）
    const gammaOf = (cvm: number) => {
      const g = idealGas(1, () => cvm);
      return g.Cp(300, 1e5) / g.CV(300, g.VOf(300, 1e5));
    };
    const cv4 = bisect((c) => gammaOf(c) - 1.3, 0.5 * R, 100 * R);
    const p4 = agree(cv4, R / (1.3 - 1), 'p4 C_{V,m}', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
