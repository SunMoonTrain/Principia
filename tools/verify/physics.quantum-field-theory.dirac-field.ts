// 独立验算 physics.quantum-field-theory.dirac-field 的 p1–p4（简单题、中等题）。
// 第 1 题不背「正负二分之一」：玻色子的一份由 (x² + p²)/2 的截断矩阵求最低的对角元，费米子的一份由四个状态上的反对易矩阵求 a†a − bb† 在没有粒子时的值，再按种数加。
// 第 2 题不背 (−1)^(l+s)：把夸克反夸克的两体状态写成「位置 × 自旋 × 谁是粒子」的数组，直接交换正反、再用反对易把次序换回来，读出整体乘的数。
// 第 3 题逐日累加；第 4 题由「力平衡、角动量是 nħ」解出轨道，不用题面给的两个比例式。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.dirac-field.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

type Matrix = number[][];
const times = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) => b[0]!.map((_, j) => row.reduce((s, x, k) => s + x * b[k]![j]!, 0)));
const transpose = (a: Matrix): Matrix => a[0]!.map((_, j) => a.map((row) => row[j]!));

/** 一架玻色梯子最低一级的能量（档距 1）：a 的截断矩阵，(aa† + a†a)/2 的 (0,0) 元。 */
function bosonFloor(): number {
  const n = 6;
  const a = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j === i + 1 ? Math.sqrt(j) : 0)));
  const up = transpose(a);
  return (times(a, up)[0]![0]! + times(up, a)[0]![0]!) / 2;
}

/** 一个电子状态配一个正电子状态：能量 a†a − bb†，a、b 用若尔当–维格纳矩阵。返回没有粒子时每一种分到的能量。 */
function fermionFloor(): number {
  // 状态次序：|00⟩、|01⟩、|10⟩、|11⟩，第一位是电子，第二位是正电子
  const a: Matrix = [[0, 0, 1, 0], [0, 0, 0, 1], [0, 0, 0, 0], [0, 0, 0, 0]];
  const b: Matrix = [[0, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, -1], [0, 0, 0, 0]];
  const [ad, bd] = [transpose(a), transpose(b)];
  const plus = (x: Matrix, y: Matrix) => x.map((row, i) => row.map((v, j) => v + y[i]![j]!));
  check(plus(times(a, bd), times(bd, a)).flat().every((v) => v === 0), 'p1：a 和 b† 反对易');
  check(plus(times(b, bd), times(bd, b)).every((r, i) => r.every((v, j) => v === (i === j ? 1 : 0))), 'p1：b 和 b† 反对易得 1');
  const energy = times(ad, a).map((row, i) => row.map((v, j) => v - times(b, bd)[i]![j]!));
  const levels = energy.map((row, i) => row[i]!);
  check(Math.min(...levels) === levels[0], 'p1：没有粒子时能量最低');
  return levels[0]! / 2;
}

/**
 * 粒子和反粒子绕在一起、轨道角动量 l、总自旋 s 的状态，换成电荷共轭以后整体乘多少。
 * 状态是 Σ ψ(r)χ(σ,τ) a†(r/2,σ) b†(−r/2,τ)|0⟩，把 a†、b† 互换，再用反对易换回原来的次序，和原来的系数逐个比。
 */
function chargeParity(l: number, s: number): number {
  const root = Math.SQRT1_2;
  const spin: Matrix = s === 0 ? [[0, root], [-root, 0]] : [[0, root], [root, 0]];
  const space = (x: number, y: number, z: number) =>
    l === 0 ? Math.exp(-(x * x + y * y + z * z)) : z * Math.exp(-(x * x + y * y + z * z));
  let ratio = NaN;
  for (const [x, y, z] of [[0.3, 0.2, 0.7], [-0.4, 0.9, -0.5], [0.1, -0.6, 0.4]] as const)
    for (const i of [0, 1])
      for (const j of [0, 1]) {
        const before = space(x, y, z) * spin[i]![j]!;
        if (before === 0) continue;
        const after = -space(-x, -y, -z) * spin[j]![i]!; // 负号来自 b†a† = −a†b†
        const r = after / before;
        check(Number.isNaN(ratio) || Math.abs(r - ratio) < 1e-12, 'p2：整个状态乘的是同一个数');
        ratio = r;
      }
  return Math.round(ratio);
}

/** 角动量 nħ、力平衡的圆轨道（ħ = m_e = e²/4πε₀ = 1）：半径和总能量。 */
function orbit(n: number, mu: number, charge: number): { r: number; energy: number } {
  const r = bisectN((x) => (n * n) / (mu * x ** 3) - charge / x ** 2, 1e-9, 100, 300);
  return { r, energy: (n * n) / (2 * mu * r * r) - charge / r };
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.dirac-field',
  notes: {
    p1: '玻色子每种 +½、费米子每种 −½，都由矩阵算出；只有光子、电子得 −1，全算上 28 种对 90 种得 −31。常见的错：漏了二分之一得 −2、−62，费米子也当正的得 3、59，exact 都会判错。',
    p2: '电荷共轭由交换正反粒子、再把反对易的次序换回来直接读出：ψ′、h_c、J/ψ 是 −1，χ_c、η_c 是 +1；放一个光子要变号，选 A、C、E。漏掉反对易那个负号时五个数全反过来，选的还是 A、C、E。',
    p3: '两个电子已在 1s 时少挡一份，低 0.56 keV；34 天进来 1.83×10²⁷ 个电子，被抓 3.3×10³² 次，乘机会得 5.6×10⁶ 条。常见的错：漏负号、把 k 取成 0 和 1 得 −0.58、十次抓一次当成每次都抓得 56。',
    p4: '折合质量 1466.8 m_e，轨道一样大时 n = 38.3；39 跳到 38 放 2.02 eV，合 613.5 nm，三位有效数字填 614。常见的错：不用折合质量得 43、490 nm，核电荷取 2 得 443 nm，核电荷取 1 得 1770 nm。',
  },
  compute() {
    // ---------- p1 ----------
    const [boson, fermion] = [bosonFloor(), fermionFloor()];
    const p1 = [2 * boson + 4 * fermion, (2 + 16 + 9 + 1) * boson + (72 + 12 + 6) * fermion].map(Math.round);
    check(2 * boson + 4 * fermion === p1[0], 'p1：合计是整数');
    // 种数由来：夸克 6 味 × 3 色 × 自旋 2 × 正反 2，带电轻子 3 × 2 × 2，中微子 3 × 2，胶子 8 × 2，W± 和 Z 各 3
    check(6 * 3 * 2 * 2 === 72 && 3 * 2 * 2 === 12 && 3 * 2 === 6 && 8 * 2 === 16 && 3 * 3 === 9, 'p1：种数');

    // ---------- p2 ----------
    const states = { psi2: [0, 1], hc: [1, 0], chi: [1, 1], jpsi: [0, 1], etac: [0, 0] } as const;
    const c = (k: keyof typeof states) => chargeParity(states[k][0], states[k][1]);
    const jumps: [keyof typeof states, keyof typeof states][] = [
      ['psi2', 'chi'],
      ['psi2', 'jpsi'],
      ['jpsi', 'etac'],
      ['hc', 'jpsi'],
      ['chi', 'jpsi'],
    ];
    const photon = -1; // 电荷全反号，电磁场跟着反号
    const p2 = jumps.flatMap(([from, to], i) => (c(from) === photon * c(to) ? [i + 1] : []));

    // ---------- p3 ----------
    const line = (sitting: number) => 0.0102 * (29 - sitting) ** 2;
    let electrons = 0;
    for (let day = 0; day < 34; day++) electrons += (100 * 24 * 3600) / 1.602e-19;
    const p3 = [line(2) - line(1), (electrons * (1.8e6 / 10) * 1.7e-26) / 1e6];

    // ---------- p4 ----------
    const mu = 1 / (1 / 1836 + 1 / 7294);
    const electron = orbit(1, 1, 1.7).r;
    const n = bisectN((x) => orbit(x, mu, 1.7).r - electron, 1, 200);
    agree(n ** 2, mu, 'p4：n² 就是折合质量之比', 1e-6);
    const quantum = (orbit(39, mu, 1.7).energy - orbit(38, mu, 1.7).energy) * 2 * 13.6;
    const p4 = [Math.round(n), 1240 / quantum];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
