// 独立验算 physics.electromagnetism.dc-circuits 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式（回路定律、并联电阻、解出的求根公式）；
// 二是不用这些式子：把电路写成节点电势的线性方程组（每个节点流出的电流之和为零，支路电流 = (φ_a − φ_b + ℰ)/R），
// 用高斯消元解出来（_es.ts 的 solveCircuit）。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.dc-circuits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, solveCircuit, solveLinear } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.dc-circuits',
  notes: {
    p1: '单回路 I = Σℰ/ΣR、旧电池两极 ℰ − Ir；和节点法核对：三节电池和灯泡各是一条支路，读旧电池两端的电势差；换成铜棒后重解，读灯泡的电流。',
    p2: '((R + r)/(R + 10r))²；和节点法核对：电源串 0.50 Ω，外面并联 1 盏或 10 盏灯（各是一条支路），读一盏灯的 I²R 相除。',
    p3: 'x = c − √((a − c)(b − c))，a = 2160、b = 1040、c = 970；和节点法核对：对每个猜的 x 取漏点电阻 1040 − x，搭出丹麦那头接海水的电路，由电流求总电阻，二分到 970 Ω；并核对另一个根使漏点电阻为负。',
    p4: '两个方程 ℰ = I₁(R₁ + r) = I₂(R₂ + r) 消元；和把它写成矩阵、高斯消元解出的 (ℰ, r) 核对，再把解代回节点法电路，两种外电阻下的电流分别是 1.0 A、0.50 A。',
  },
  compute() {
    // p1
    const series = solveCircuit(4, [
      { a: 0, b: 1, R: 0.2, emf: 1.5 },
      { a: 1, b: 2, R: 0.2, emf: 1.5 },
      { a: 2, b: 3, R: 4.6, emf: 1.2 },
      { a: 3, b: 0, R: 5.0 },
    ]);
    const Iall = (1.5 + 1.5 + 1.2) / (0.2 + 0.2 + 4.6 + 5.0);
    const oldCell = agree(series.phi[3] - series.phi[2], 1.2 - Iall * 4.6, 'p1 旧电池');
    const without = solveCircuit(3, [
      { a: 0, b: 1, R: 0.2, emf: 1.5 },
      { a: 1, b: 2, R: 0.2, emf: 1.5 },
      { a: 2, b: 0, R: 5.0 },
    ]);
    const bulb = agree(without.I[2], 3.0 / 5.4, 'p1 灯泡');
    check(oldCell < 0 && Math.abs((bulb / Iall) ** 2 - 1.75) < 0.005, 'p1 解答里的 1.75 倍');
    // 解答末段：20 Ω 的小灯，带旧电池更亮；电流正好 1.2/4.6 A 时带不带旧电池一样
    const lampI = (R: number, old: boolean) =>
      solveCircuit(2, [
        { a: 0, b: 1, R: old ? 5.0 : 0.4, emf: old ? 4.2 : 3.0 },
        { a: 1, b: 0, R },
      ]).I[1];
    check(lampI(20, true) > lampI(20, false) && lampI(20, true) < 1.2 / 4.6, 'p1 解答：20 Ω 的灯，凑上旧电池更亮');
    const Rsame = bisect((R) => lampI(R, true) - lampI(R, false), 5, 20);
    agree(lampI(Rsame, false), 1.2 / 4.6, 'p1 解答：界线 0.26 A', 1e-8);

    // p2
    const lampPower = (R: number, n: number) => {
      const c = solveCircuit(2, [{ a: 0, b: 1, R: 0.5, emf: 1 }, ...Array.from({ length: n }, () => ({ a: 1, b: 0, R }))]);
      return c.I[1] ** 2 * R;
    };
    const p2 = [1.0, 100].map((R) => agree(lampPower(R, 10) / lampPower(R, 1), ((R + 0.5) / (R + 10 * 0.5)) ** 2, 'p2'));

    // p3：节点 0 = 海水，1 = 漏点，2 = 英国那头
    const aAll = 360 * 6.0;
    const bOpen = 1040;
    const cEarth = 970;
    const seen = (x: number) => {
      const c = solveCircuit(3, [
        { a: 0, b: 2, R: 1, emf: 1 },
        { a: 2, b: 1, R: x },
        { a: 1, b: 0, R: bOpen - x },
        { a: 1, b: 0, R: aAll - x },
      ]);
      return 1 / c.I[1] - 1; // 减去测试电源的 1 Ω 内阻
    };
    const xNum = bisect((x) => seen(x) - cEarth, 1, 1039);
    const root = Math.sqrt((aAll - cEarth) * (bOpen - cEarth));
    check(cEarth + root > bOpen, 'p3：另一个根使漏点电阻为负');
    const p3 = agree(xNum, cEarth - root, 'p3', 1e-8) / 6.0;

    // p4
    const I1 = 1.0;
    const R1 = 4.0;
    const I2 = 0.5;
    const R2 = 9.0;
    const [emf, r] = solveLinear(
      [
        [1, -I1],
        [1, -I2],
      ],
      [I1 * R1, I2 * R2],
    );
    const rFormula = (I1 * R1 - I2 * R2) / (I2 - I1);
    const p4r = agree(r, rFormula, 'p4 内阻');
    const p4e = agree(emf, I1 * (R1 + rFormula), 'p4 电动势');
    for (const [R, I] of [
      [R1, I1],
      [R2, I2],
    ]) {
      const c = solveCircuit(2, [
        { a: 0, b: 1, R: p4r, emf: p4e },
        { a: 1, b: 0, R },
      ]);
      agree(c.I[1], I, `p4 代回 R = ${R}`);
    }

    return {
      p1: { type: 'tuple', value: [oldCell, bulb] },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [p4e, p4r] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
