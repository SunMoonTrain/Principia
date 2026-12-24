// 独立验算 physics.newtonian-mechanics.shell-theorem 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的结论（球壳内引力为零、球外如同质量集中在球心、均匀球体内引力和 r 成正比）；
// 二是不用球壳定理：对球体按 (r′, θ) 做二重数值积分求引力势能，再数值求导得到引力（_nm.ts 的 spherePotential、
// sphereField，只用万有引力定律和叠加）。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.shell-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate, sphereField } from './physics.newtonian-mechanics._nm.ts';

const G = 6.67e-11;
const uniform = () => 1;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.shell-theorem',
  notes: {
    p1: '均匀球体内 g ∝ r，井深 110 m，1 kg 差 110/R×10⁶ 毫克；和数值核对：R = 1 的均匀球体，对球面和深 0.02、0.05、0.1 处数值求引力，引力减少的比例除以深度都是 1，再按 110 m 折算。',
    p2: '逐条用例子（壳半径 1）：A、B、C 壳心离太阳 0.05、0.3、0.6、0.9 时，把太阳对壳上各个细环的引力直接加起来，合力都约为 0，壳就匀速漂（A 对，B、C 错）；D 壳漂歪 0.1，金星轨道上各处壳的引力数值求得约为 0（对）；E 漂歪 0.1，离壳心 1.4 的飞船，壳的引力是 M/1.4²，不是 M/1.5²（错）。',
    p3: 'g = (4/3)πGρR；和数值核对：ρ = 2.0×10³ kg/m³、R = 10 km 的均匀球体，在球面外侧用单侧差分对数值势能求导。',
    p4: 'g_核/g = (M_核/M)(R/R_核)²；和数值核对：取两种分层模型（地核均匀、地幔均匀；地核密度随 r 线性减小、地幔均匀），总质量和地核质量都按题给，数值求出地核表面和地面的引力之比，两种模型相同。',
  },
  compute() {
    // p1（毫克）：引力减少的比例和深度的比，在几个深度上数值求出都相同，再折算到 110 m
    const gSurf = sphereField(uniform, 1, 1, [], -1);
    const slopes = [0.02, 0.05, 0.1].map((d) => (1 - sphereField(uniform, 1, 1 - d) / gSurf) / d);
    check(slopes.every((s) => Math.abs(s - slopes[0]) < 1e-5), 'p1 引力随深度线性减小');
    const p1 = agree(slopes[2] * (110 / 6.37e6) * 1e6, (110 / 6.37e6) * 1e6, 'p1 井底少的砝码', 1e-5);

    // p2：壳的质量、半径、太阳的 GM 都取 1，壳心在 z = d，太阳在原点。
    // 直接把太阳对壳上每一个细环的引力加起来（只看 z 分量），不用球壳定理，也不用牛顿第三定律。
    const pull = (d: number) =>
      integrate((u) => {
        const z = d + u; // u = cosθ，环上各点的 z
        const s2 = 1 + d * d + 2 * d * u;
        return (-0.5 * z) / s2 ** 1.5;
      }, -1, 1);
    const drift = [0.05, 0.3, 0.6, 0.9].map(pull);
    const optB = drift.some((f) => f < -1e-9); // 往回拉
    const optC = drift.some((f) => f > 1e-9); // 越拉越偏
    check(integrate((u) => Math.abs((0.5 * (0.3 + u)) / (1.09 + 0.6 * u) ** 1.5), -1, 1) > 0.1, 'p2 两边各自的引力并不小，是抵消的');
    // 太阳不动、壳一直匀速漂，太阳到壳心的距离由 0 增大到 1 时碰上
    const optA = !optB && !optC;
    // 壳对 (x, z) 处质点的引力，用势能（对壳积分）数值求导；ρ 是到壳心的距离
    const shell = (rp: number) => (rp >= 0.95 ? 1 : 0);
    const Ms = (4 / 3) * Math.PI * (1 - 0.95 ** 3);
    const at = (rho: number) => sphereField(shell, 1, rho, [0.95]);
    // D：壳漂歪 0.1，金星（离太阳 0.72）在轨道上各处到壳心的距离在 0.62 到 0.82 之间
    const optD = [0.62, 0.7, 0.72, 0.82].every((rho) => Math.abs(at(rho) / Ms) < 1e-7);
    // E：壳漂歪 0.1，飞船在 z = 1.5，离壳心 1.4，离太阳 1.5
    const optE = Math.abs(at(1.4) / (Ms / 1.5 ** 2) - 1) < 1e-6;
    check(Math.abs(at(1.4) / (Ms / 1.4 ** 2) - 1) < 1e-6, 'p2 壳外如同质量集中在壳心');
    // 解答末尾：每秒一米，漂过一个日地距离约 4700 年
    check(Math.abs(1.496e11 / (365.25 * 86400) - 4740) < 5, 'p2 解答里的年数');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m/s²）
    const rho3 = 2.0e3;
    const R3 = 1.0e4;
    const g3 = G * sphereField(() => rho3, R3, R3, [], 1);
    const p3 = agree(g3, (4 / 3) * Math.PI * G * rho3 * R3, 'p3 小行星表面的重力加速度', 1e-6);

    // p4
    const R = 6.37e6;
    const Rc = 3.48e6;
    const Mc = 1.94e24;
    const M = 5.97e24;
    const x = Rc / R; // 以地球半径为长度单位
    const mantle = (M - Mc) / ((4 / 3) * Math.PI * (1 - x ** 3));
    const coreUniform = Mc / ((4 / 3) * Math.PI * x ** 3);
    const model1 = (rp: number) => (rp < x ? coreUniform : mantle);
    // 地核密度 a(1.5 − r′/x)：∫₀ˣ a(1.5 − r′/x)4πr′² dr′ = a·4π·x³(0.5 − 0.25) = Mc
    const a = Mc / (4 * Math.PI * x ** 3 * 0.25);
    const model2 = (rp: number) => (rp < x ? a * (1.5 - rp / x) : mantle);
    const ratio = (rho: (rp: number) => number) => sphereField(rho, 1, x, [x], -1) / sphereField(rho, 1, 1, [x], -1);
    const r1 = ratio(model1);
    const r2 = ratio(model2);
    agree(r1, r2, 'p4 两种分层模型', 1e-6);
    check(Math.abs(integrate((rp) => model2(rp) * 4 * Math.PI * rp * rp, 0, x) / Mc - 1) < 1e-12, 'p4 模型 2 的地核质量');
    const p4 = agree(r1, (Mc / M) * (R / Rc) ** 2, 'p4 地核表面和地面的重力加速度之比', 1e-6);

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
