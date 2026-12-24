// 独立验算 physics.thermal-physics.adiabatic-processes 的 p1–p4（简单题、中等题）。
// 两套算法：一是闭式（准静态绝热过程 TV^(γ−1)、pV^γ 不变，功 W = (p1V1 − p2V2)/(γ − 1)；等温时 pV 不变）；
// 二是不用这些闭式，以体积 V 为自变量，把准静态绝热过程的热力学第一定律 nC_{V,m} dT = −p dV（p = nRT/V）交给
// 四阶龙格-库塔法一步步积分，得到 T(V)、p(V)；功 ∫p dV 用复合高斯-勒让德沿积出的 p(V) 另算，再和 −ΔU = nC_{V,m}(T1 − T2)
// 对一遍（第一定律的核对）；p1 温度到 700 K 时空气柱的长用二分求。
// 选择题逐条在具体的 γ、状态上量（γ 取 1.40、5/3），脚本里写明了例子。
// 题面没给摩尔气体常量，按 CODATA：R = N_A·k_B（都是定义值）；它只用来把 n、T 换成 pV，答案和 R 的取值无关。
// 单原子理想气体的 C_{V,m} = 3R/2（链上 heat-capacity 由 kinetic-theory 得出），C_{p,m} = C_{V,m} + R（迈耶公式），γ = 5/3；
// 空气按题面 γ = 1.40，C_{V,m} = R/(γ − 1)。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.adiabatic-processes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate, rk4 } from './physics.newtonian-mechanics._nm.ts';

const R = 6.022_140_76e23 * 1.380_649e-23;
const LITRE = 1e-3; // m³

/** 理想气体：给 C_{V,m}/R，返回比热容比（迈耶公式 C_{p,m} = C_{V,m} + R）。 */
const gammaOf = (cvOverR: number) => (cvOverR + 1) / cvOverR;

/**
 * 准静态绝热过程，自变量取 V：nC_{V,m} dT = −p dV、p = nRT/V ⇒ dT/dV = −(R/C_{V,m})·T/V。
 * 从 (T0, V0) 积到 V1，返回 T1。只用到第一定律和状态方程，不用 TV^(γ−1) 不变。
 */
function adiabatT(cvOverR: number, T0: number, V0: number, V1: number, steps = 4000): number {
  const rhs = (V: number, y: number[]) => [-(y[0] / cvOverR) / V];
  return rk4(rhs, [T0], V0, V1, steps)[0];
}

/** 沿准静态绝热过程，体积为 V 时的压强（n mol，从 (T0, V0) 出发）。 */
function adiabatP(n: number, cvOverR: number, T0: number, V0: number, V: number): number {
  return (n * R * adiabatT(cvOverR, T0, V0, V, 400)) / V;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.adiabatic-processes',
  notes: {
    p1: '剩下的长度 = 10 × (300/700)^2.5 = 1.2024 cm（体积和长度成正比）。第二套：以空气柱的长为自变量 RK4 积第一定律 dT/dL = −(γ−1)T/L，二分末了的长度，使温度正好是 700 K。另核对解答：只压到 1/2.33 时温度约 420 K。',
    p2: '逐条用 RK4 积出的准静态绝热过程量：A 吸进 270 K 和 300 K 的空气，都压到 1/15，末温相差约 89 K，不是 30 K（错）；B 1 mol、300 K 压到一半体积，绝热的功（−∫p dV 数值积分）约是等温的 1.15 倍，等温的不更多（错）；C 猛压到一半压强变为 2.64 倍，再等容降回原温由 pV = nRT 得 2 倍（对）；D 都从 300 K 压到 1/5，氩气（γ = 5/3）末温约 877 K，空气约 571 K（对）。',
    p3: 'p1V1 = 600 J，W = (p1V1 − p2V2)/(γ − 1) = 1500 × (1 − 0.5^0.4) ≈ 363.21 J。第二套：取 T1 = 300 K 定出 n = p1V1/(RT1)，对 RK4 积出的 p(V) 用高斯-勒让德积分 ∫p dV（3 L 到 6 L），再和 nC_{V,m}(T1 − T2) 对一遍（第一定律 Q = 0）；另取 T1 = 500 K，结果相同。',
    p4: '干绝热递减率：绝热时 T ∝ p^((γ−1)/γ)，周围 dp/dz = −ρg = −pMg/(RT)（气团温度和周围相同），dT/dz = −((γ−1)/γ)·Mg/R，γ = 1.40、M = 29 g/mol、g = 9.8，R 取精确值，每千米 9.7661 K（R 取 8.314 时 9.7667，三位有效数字一样）。第二套：以高度 z 为自变量，RK4 同时积静力学平衡 dp/dz = −pMg/(RT) 和每摩尔气团的第一定律 C_{V,m} dT = −p dV（V = RT/p，即 (C_{V,m} + R) dT = RT dp/p，不用 TV^(γ−1) 不变），从地面 101 325 Pa、288 K 和 80 000 Pa、260 K 两个起点各积 1 km，温度差都和闭式一致（递减率和起点无关）。第 1 轮修订换的题（原题求压强都变为 4 倍时绝热、等温末体积之比）。',
  },
  compute() {
    const mono = 1.5; // 单原子 C_{V,m}/R
    const gMono = gammaOf(mono);
    check(Math.abs(gMono - 5 / 3) < 1e-15, '单原子 γ = 5/3');
    const air = 1 / (1.4 - 1); // 空气 C_{V,m}/R，使 γ = 1.40
    check(Math.abs(gammaOf(air) - 1.4) < 1e-12, '空气 γ = 1.40');

    // p1（cm）：二分末了的长度，使 RK4 积出的温度是 700 K（长度越短温度越高）
    let short = 0.5;
    let long = 10;
    for (let k = 0; k < 60; k++) {
      const mid = (short + long) / 2;
      if (adiabatT(air, 300, 10, mid) > 700) short = mid;
      else long = mid;
    }
    const p1 = agree((short + long) / 2, 10 * (300 / 700) ** 2.5, 'p1 空气柱剩下的长度', 1e-8);
    check(Math.abs(adiabatT(air, 300, 10, (10 * 300) / 700) - 421) < 0.5, 'p1 只压到 1/2.33 时约 420 K');

    // p2
    const V0 = 1 * LITRE;
    // A：冬天、夏天吸进的空气差 30 K，压到 1/15 以后还差 30 K？
    const gapA = adiabatT(air, 300, V0, V0 / 15) - adiabatT(air, 270, V0, V0 / 15);
    agree(gapA, 30 * 15 ** 0.4, 'p2 A 末温之差', 1e-8);
    const optA = Math.abs(gapA - 30) < 1;
    // B：压到一半体积，等温（慢慢压）的功比绝热（猛压）的多？
    const wSlow = integrate((V) => (R * 300) / V, V0 / 2, V0, 16, 12);
    const wFast = integrate((V) => adiabatP(1, air, 300, V0, V), V0 / 2, V0, 16, 12);
    agree(wFast, air * R * 300 * (2 ** 0.4 - 1), 'p2 B 绝热的功', 1e-8);
    check(Math.abs(wFast / wSlow - 1.15) < 0.005, `p2 B 绝热是等温的 ${wFast / wSlow} 倍`);
    const optB = wSlow > wFast;
    // C：猛压到一半，压强先到 2 倍多，等容凉回原温后落回 2 倍？
    const pC0 = (R * 300) / V0;
    const pPeak = adiabatP(1, air, 300, V0, V0 / 2) / pC0;
    const pEnd = (R * 300) / (V0 / 2) / pC0;
    agree(pPeak, 2 ** 1.4, 'p2 C 压强升到的倍数', 1e-9);
    const optC = pPeak > 2 && Math.abs(pEnd - 2) < 1e-12;
    // D：都压到 1/5，氩气（单原子）的末温更高？
    const tAr = adiabatT(mono, 300, V0, V0 / 5);
    const tAir = adiabatT(air, 300, V0, V0 / 5);
    agree(tAr, 300 * 5 ** (2 / 3), 'p2 D 氩气末温', 1e-8);
    agree(tAir, 300 * 5 ** 0.4, 'p2 D 空气末温', 1e-8);
    const optD = tAr > tAir;
    const p2 = chosen([optA, optB, optC, optD]);

    // p3（J）
    const p1V1 = 2.0e5 * 3.0 * LITRE;
    const p3Exact = (p1V1 - 2.0e5 * (3.0 / 6.0) ** 1.4 * 6.0 * LITRE) / (1.4 - 1);
    for (const T1 of [300, 500]) {
      const n3 = p1V1 / (R * T1);
      const W = integrate((V) => adiabatP(n3, air, T1, 3.0 * LITRE, V), 3.0 * LITRE, 6.0 * LITRE, 16, 12);
      const T2 = adiabatT(air, T1, 3.0 * LITRE, 6.0 * LITRE);
      agree(W, p3Exact, `p3 积分 ∫p dV（T1 = ${T1} K）`, 1e-9);
      agree(n3 * air * R * (T1 - T2), p3Exact, `p3 第一定律 −ΔU（T1 = ${T1} K）`, 1e-9);
    }
    const p3 = p3Exact;

    // p4（K）：干燥空气上升 1 km 降温多少（干绝热递减率）
    const M4 = 0.029;
    const g4 = 9.8;
    const p4Exact = ((1.4 - 1) / 1.4) * ((M4 * g4) / R) * 1000;
    // 第二套：z 为自变量，y = [p, T]；dp/dz = −pMg/(RT)，(C_{V,m} + R) dT = RT dp/p（第一定律 + 状态方程）
    const cv4 = air * R;
    const rhs4 = (_z: number, y: number[]) => {
      const [p, T] = y;
      const dp = (-p * M4 * g4) / (R * T);
      return [dp, ((R * T) / (cv4 + R)) * (dp / p)];
    };
    for (const [pz0, Tz0] of [
      [101325, 288],
      [80000, 260],
    ]) {
      const [, T1km] = rk4(rhs4, [pz0, Tz0], 0, 1000, 2000);
      agree(Tz0 - T1km, p4Exact, `p4 RK4 积 1 km（起点 ${pz0} Pa、${Tz0} K）`, 1e-9);
    }
    check(Math.abs(((0.4 / 1.4) * ((M4 * g4) / 8.314) * 1000) - p4Exact) < 5e-3, 'p4 R 取 8.314 时三位有效数字一样');
    const p4 = p4Exact;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
