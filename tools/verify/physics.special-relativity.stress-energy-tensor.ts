// 独立验算 physics.special-relativity.stress-energy-tensor 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（T = mn₀UU、理想流体的 T、T′ = ΛTΛᵀ）；
// 二是数粒子：按「粒子流 × 每个粒子带的量」算流密度；光子气体按方向把各束光子加起来（雷达法变换）。
// 单独运行：npx tsx tools/verify/physics.special-relativity.stress-energy-tensor.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.special-relativity._relativity.ts';
import { ETA, boostDir, mul, photonGasT, transpose, type M4 } from './physics.special-relativity._em.ts';

const C = 299792458;

/** 尘埃（m = n₀ = c = 1）以速度 u = (ux, uy, uz) 运动时的 T^{μν} = UU。 */
function dustT(u: [number, number, number]): M4 {
  const g = 1 / Math.sqrt(1 - (u[0] ** 2 + u[1] ** 2 + u[2] ** 2));
  const U = [g, g * u[0], g * u[1], g * u[2]];
  return U.map((a) => U.map((b) => a * b));
}

/** 理想流体（c = 1）以 β 沿 x 轴运动时的 T^{μν}：静止系的 diag(ε, p, p, p) 用 Λ(−β) 变过来。 */
function fluidT(eps: number, p: number, beta: number): M4 {
  const L = boostDir(-beta);
  return mul(mul(L, [[eps, 0, 0, 0], [0, p, 0, 0], [0, 0, p, 0], [0, 0, 0, p]]), transpose(L));
}

/** η_{μν}T^{μν}：对两个指标都求和，η 只有对角元。 */
const contract = (T: M4): number => T.reduce((s, row, a) => s + row.reduce((t, x, b) => t + ETA[a][b] * x, 0), 0);

export const verification: Verification = {
  lesson: 'physics.special-relativity.stress-energy-tensor',
  notes: {
    p1: '按题面的数。阳光：任取光子能量（2 eV 和 0.5 eV），数每秒每平方米打来的光子，乘每个的动量 hν/c；太阳风：数每秒每平方米打来的质子，乘每个的动量。和 T^{11} 的式子（光 I/c，尘埃 mn₀U¹U¹）核对。',
    p2: 'A：由 T^{01}/T^{00} 得 u，用 T = mn₀UU 倒推静止时的能量密度；B：数每秒打在每平方米舱壁上的粒子，乘每粒的动量，和 T^{11} 核对；C：把 u = 0.6c 的表再推进到 ±0.99c 之间的各个惯性系，T^{00} 有小于 25 的，最小是 16；D：粒子质量减半、数密度加倍，表不变（反例）；E：ε = 17.5、p = 5、β = 0.5 的流体给出同样的 25 和 15，T^{11} 是 12.5；另取一串 β（0.35 到 0.59），解出的 ε、p 都为正，T^{11} 都不是 9。',
    p3: '光子气体按方向 μ = cos θ 均匀分布的各束光子加起来（数流和四维动量都用雷达法变换），对 β 二分使 T^{00} = 2ε；和理想流体的式子 γ²(ε + β²ε/3) = 2ε 解出的 √(3/7) 核对。',
    p4: '取横截面积为 1，静止系的 T = diag(μc², −F, 0, 0)。用 ΛTΛᵀ 对一串接近 1 的 β 算 T^{00}，二分出不出现负值的最大 F；和类光方向的极限 T^{00} + T^{11} = 0 给出的 F = μc² 核对。再除以 g，换成万吨。',
  },
  compute() {
    // p1
    const c1 = 3.0e8;
    const light = [2, 0.5].map((eV) => {
      const e = eV * 1.602176634e-19;
      return (1361 / e) * (e / c1);
    });
    agree(light[0], light[1], 'p1：和光子能量无关', 1e-12);
    const u1 = 4.5e5;
    const wind = 6.6e6 * u1 * (1.67e-27 * u1);
    // 尘埃的式子（c = 1 单位的 UU 乘 mn₀c²）；差 γ² − 1，约 2×10⁻⁶
    agree(dustT([u1 / c1, 0, 0])[1][1] * 6.6e6 * 1.67e-27 * c1 * c1, wind, 'p1 太阳风', 1e-5);
    const p1 = agree(light[0], 1361 / c1, 'p1 阳光', 1e-12) / wind;

    // p2
    const u2 = 15 / 25;
    const eps2 = 25 / dustT([u2, 0, 0])[0][0];
    const table = dustT([u2, 0, 0]).map((row) => row.map((x) => x * eps2));
    check(Math.abs(table[0][0] - 25) < 1e-9 && Math.abs(table[0][1] - 15) < 1e-9, 'p2：表里的两格');
    agree(contract(table), eps2, 'p2：η_{μν}T^{μν} 就是静止时的能量密度', 1e-12);
    const A2 = Math.abs(eps2 - 20) < 1e-9;
    // 舱壁：每粒质量 1（c = 1），静止数密度 16，每秒打来 γn₀u 粒，每粒动量 γu
    const g2 = 1 / Math.sqrt(1 - u2 * u2);
    const push = g2 * eps2 * u2 * (g2 * u2);
    agree(push, table[1][1], 'p2 B：数粒子和 T^{11}', 1e-12);
    const B2 = Math.abs(push - 9) < 1e-9;
    const seen = Array.from({ length: 199 }, (_, i) => (i - 99) / 100).map((b) => {
      const L = boostDir(b);
      return mul(mul(L, table), transpose(L))[0][0];
    });
    const C2 = seen.some((x) => x < 25 - 1e-6);
    check(Math.abs(Math.min(...seen) - 16) < 1e-9, 'p2：最小正好是 16');
    // D：表只由 mn₀ 定；(m, n₀) = (1, 16) 和 (0.5, 32) 给出同一张表
    const tableOf = (m: number, n0: number): M4 => dustT([u2, 0, 0]).map((row) => row.map((x) => x * m * n0));
    const D2 = Math.abs(tableOf(1, 16)[0][0] - tableOf(0.5, 32)[0][0]) > 1e-9;
    const fluid = fluidT(17.5, 5, 0.5);
    check(Math.abs(fluid[0][0] - 25) < 1e-9 && Math.abs(fluid[0][1] - 15) < 1e-9, 'p2 E：流体的两格');
    // 由 T^{00} = γ²(ε + β²p) = 25、T^{01} = γ²(ε + p)β = 15 解出 ε、p
    const flows = Array.from({ length: 25 }, (_, i) => 0.35 + 0.01 * i).map((b) => {
      const sum = (15 * (1 - b * b)) / b;
      const p = (sum - 25 * (1 - b * b)) / (1 - b * b);
      check(p > 0 && sum - p > 0, 'p2 E：能量密度和压强都为正');
      const T = fluidT(sum - p, p, b);
      check(Math.abs(T[0][0] - 25) < 1e-9 && Math.abs(T[0][1] - 15) < 1e-9, 'p2 E：两个读数不变');
      return T[1][1];
    });
    const E2 = [fluid[1][1], ...flows].some((x) => Math.abs(x - 9) < 1e-6);
    agree(fluid[1][1], 12.5, 'p2 E：流体的 T^{11}', 1e-12);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3（ε = 1）
    const bGas = bisect((b) => photonGasT(b)[0][0] - 2, 0, 0.99);
    const bFluid = bisect((b) => fluidT(1, 1 / 3, b)[0][0] - 2, 0, 0.99);
    agree(bGas, bFluid, 'p3 两种算法', 1e-10);
    check(Math.abs(photonGasT(0.4)[1][1] - fluidT(1, 1 / 3, 0.4)[1][1]) < 1e-12, 'p3：光子气体的 T^{11} 和理想流体的式子一致');
    const p3 = agree(bGas, Math.sqrt(3 / 7), 'p3', 1e-10);

    // p4（以 μc² 为单位求拉力的上限）
    const lowest = (F: number): number =>
      Math.min(
        ...[0, 0.5, 0.9, 0.99, 0.9999, 0.999999, 0.99999999].map((b) => {
          const L = boostDir(b);
          return mul(mul(L, [[1, 0, 0, 0], [0, -F, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), transpose(L))[0][0];
        }),
      );
    const Fmax = agree(bisect(lowest, 0.5, 2), 1, 'p4：拉力的上限是 μc²', 1e-6);
    const p4 = (Fmax * 5.0e-6 * C * C) / 9.8 / 1000 / 1.0e4;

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
