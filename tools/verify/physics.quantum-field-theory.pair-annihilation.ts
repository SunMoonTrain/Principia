// 独立验算 physics.quantum-field-theory.pair-annihilation 的 p1–p4（简单题、中等题）。
// 先只读题干算完，再和 problems.yaml 比对。
// 第 1 题把两个光子一步一步走到探测器，二分出早 200 皮秒的地方；穿出的机会一层一层乘。
// 第 2 题照题意「每立方厘米有多少个电子、各挡多少」数；汤姆孙的截面写成 e、m 的式子，再让 ne、e/m 不动，只换 e。
// 第 3 题两份多出来的由两栏解联立方程，再代到铝；另用扫描的办法重做一遍：猜铅里造对占多少，剩下归光电，直到锡对上。
// 解答里的 0.1255 靶不套克莱因-仁科公式：四阶矩阵把两张图照规则写出来，自旋、偏振逐个加，对方向积分。
// 第 4 题真的给两个盒子画直线，外推到表面积除以体积是 0 的地方。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.pair-annihilation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, solveLinear } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Matrix = readonly (readonly C[])[];
type V4 = readonly [number, number, number, number];

const plus = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const times = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const O: C = [0, 0];

const mul = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) => b[0]!.map((_, j) => row.reduce<C>((s, x, k) => plus(s, times(x, b[k]![j]!)), O)));
const add = (a: Matrix, b: Matrix, k = 1): Matrix =>
  a.map((row, i) => row.map((x, j) => plus(x, [k * b[i]![j]![0], k * b[i]![j]![1]])));

/** 泡利矩阵写成 (1, σ) 和 (1, −σ) 两块的手征表示：γ·a 的上右块是 a⁰ − a·σ，下左块是 a⁰ + a·σ。 */
function slash([t, x, y, z]: V4): Matrix {
  const block = (s: 1 | -1): C[][] => [
    [[t + s * z, 0], [s * x, -s * y]],
    [[s * x, s * y], [t - s * z, 0]],
  ];
  const [a, b] = [block(-1), block(1)];
  return [
    [O, O, ...a[0]!],
    [O, O, ...a[1]!],
    [...b[0]!, O, O],
    [...b[1]!, O, O],
  ];
}
const unit = (m: number): Matrix => [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j): C => (i === j ? [m, 0] : O)));
const trace = (a: Matrix) => a.reduce((s, row, i) => s + row[i]![0], 0);
const inner = (a: V4, b: V4) => a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3];
const sum = (a: V4, b: V4, k = 1): V4 => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2], a[3] + k * b[3]];

/** 电子静止（m = 1）、光子能量 w：每个电子的总截面，以 α² 为单位（r 是经典电子半径，再乘 r²）。 */
function scattering(w: number): number {
  const p: V4 = [1, 0, 0, 0];
  const k: V4 = [w, 0, 0, w];
  const n = 400;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const c = -1 + (2 * (i + 0.5)) / n;
    const s = Math.sqrt(1 - c * c);
    // 出去的光子的能量由守恒定：(p + k − k')² = 1，二分
    const left = (e: number) => {
      const q = sum(sum(p, k), [e, e * s, 0, e * c], -1);
      return inner(q, q) - 1;
    };
    const e = bisectN(left, 1e-9, w, 80);
    const out: V4 = [e, e * s, 0, e * c];
    const q = sum(sum(p, k), out, -1);
    let square = 0;
    for (const a of [[0, 1, 0, 0], [0, 0, 1, 0]] as V4[])
      for (const b of [[0, c, 0, -s], [0, 0, 1, 0]] as V4[]) {
        const [A, B] = [slash(a), slash(b)];
        const first = mul(mul(B, add(slash(sum(p, k)), unit(1))), A);
        const second = mul(mul(A, add(slash(sum(p, out, -1)), unit(1))), B);
        const over = (x: Matrix, d: number): Matrix => x.map((r) => r.map(([u, v]): C => [u / d, v / d]));
        const middle = (x: Matrix, y: Matrix) => add(over(x, 2 * inner(p, k)), over(y, 2 * inner(p, out)), -1);
        const M = middle(first, second);
        // 偏振都是实的，γ⁰M†γ⁰ 就是把矩阵的次序倒过来
        const back = middle(
          mul(mul(A, add(slash(sum(p, k)), unit(1))), B),
          mul(mul(B, add(slash(sum(p, out, -1)), unit(1))), A),
        );
        square += trace(mul(mul(mul(add(slash(q), unit(1)), M), add(slash(p), unit(1))), back));
      }
    // 进来的光子两种偏振、电子两种自旋取平均；静止靶的截面 dσ/dΩ = (ω'/ω)²·|𝓜|²/(64π²)，|𝓜|² 里有 e⁴ = 16π²α²
    total += ((square / 4) * (16 * Math.PI ** 2) * (e / w) ** 2) / (64 * Math.PI ** 2);
  }
  return (total * 2 * 2 * Math.PI) / n;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.pair-annihilation',
  notes: {
    p1: '二分「左边早 200 皮秒」的地方；两个光子各走各的，每毫米留下一点，乘到出皮肤',
    p2: '每厘米散开的份额除以每立方厘米的分子、再除以截面；第二问换 e、守住 ne 和 e/m',
    p3: '两栏多出的份额解二元一次方程，代到铝；又猜铅里造对的份额，二分到锡对上，再推铝。0.1255 靶另用四阶矩阵逐个偏振重算',
    p4: '两点连直线，读表面积除以体积是 0 的地方',
  },
  compute() {
    // ---------- p1 ----------
    const light = 3e10;
    const early = (left: number) => (50 + left) / light - (50 - left) / light - 200e-12;
    const place = bisectN(early, 0, 20, 100);
    const survive = (cm: number) => {
      const step = 1e-3;
      let left = 1;
      for (let i = 0; i < Math.round(cm / step); i++) left *= Math.exp(-0.096 * step);
      return left;
    };
    const p1 = [place, (survive(5) * survive(25)) / (survive(15) * survive(15)), survive(5) / survive(15)];

    // ---------- p2 ----------
    const each = 2.4e-4 / 2.5e19 / 6.65e-25;
    // σ ∝ (e²/m)² = (e/m)²e²；密度 n = (ne)/e
    const count = (e: number, ratio: number, ne: number) => 1 / ((ne / e) * (ratio * e) ** 2);
    const p2 = [each, count(1.1, 1, 1) / count(1.6, 1, 1)];

    // ---------- p3 ----------
    const radius = 2.8179403; // 费米
    const barn = scattering(2.6 / 0.51099895) * radius ** 2 * 0.01;
    agree(barn, 0.1255, 'p3：解答里的每个电子 0.1255 靶', 1e-3);
    agree((scattering(1e-3) * radius ** 2) / 100, 0.6652, '慢光回到 0.665 靶', 3e-3);
    const nuclear = 100 * ((13 + (27 - 13)) / 13 - 1);
    const tin = 0.279 / 0.231 - 1;
    const lead = 0.478 / 0.338 - 1;
    const [pair, inner4] = solveLinear([[50, 50 ** 4], [82, 82 ** 4]], [tin, lead]);
    agree(82 * pair! + 82 ** 4 * inner4!, lead, 'p3：两份加起来是铅多出的', 1e-9);
    const aluminium = 13 * pair! + 13 ** 4 * inner4!;
    // 另一种办法：每换一种金属，两份各自一步步缩，不解方程
    const shrink = (share: number, z: number) => (share * z) / 82 + (lead - share) * (z / 82) * (z / 82) * (z / 82) * (z / 82);
    const share = bisectN((x: number) => shrink(x, 50) - tin, 0, lead, 80);
    agree(share, 82 * pair!, 'p3：造对的一份两种算法', 1e-9);
    agree(shrink(share, 13), aluminium, 'p3：铝的两种算法', 1e-9);
    agree(82 * 0.1255 * share, 3.3, 'p3：解答里一个铅原子造对的 3.3 靶', 1e-2);
    agree(0.1026 / 0.0973 - 1, 0.054, 'p3：表里铝多出的 5.4%', 1e-2);
    const p3 = [nuclear, 100 * 82 * pair!, 100 * aluminium];

    // ---------- p4 ----------
    const truth = 7.04;
    const wall = (size: number, speed: number) => truth + 0.04 * size * speed;
    const line = (big: number, small: number) => big - (small - big) / (2 - 1);
    const both = line(wall(1, 1.1), wall(2, 1.1)) - truth;
    const one = line(wall(1, 1.1), wall(2, 1)) - truth;
    const p4 = [Math.abs(1000 * both) < 1e-9 ? 0 : 1000 * both, 1000 * one, (1000 * 0.0082) / 7.0482];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
