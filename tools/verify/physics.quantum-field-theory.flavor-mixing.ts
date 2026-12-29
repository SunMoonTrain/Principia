// 独立验算 physics.quantum-field-theory.flavor-mixing 的 p1–p4（简单题、中等题）。
// 第 1 题（1）不写 sin²：把一份作用当成单位向量转过 0.26 弧度，数落在余弦那一股上的机会少了多少；
//   （2）用整数做减法，不经过浮点数的相消。
// 第 2 题不用讲解的乘四格：给每个世界造具体的酉矩阵（验过 VV† = 1），沿一棵生成树逐个改夸克的相位，
//   把能改成正数的格子都改成正数，剩下的格子还有虚部才算 CP 破坏；再拿所有「两行两列」的四格乘积对一遍。
// 第 3 题（1）用四维动量求固有时间，按剩十分之一算一格来数；（3）不套 E²：矢量场的势在 K 自己的参考系里
//   放大 E/m 倍，拿两能级矩阵直接求出混进去的 K₁，再比两束的快慢。
// 第 4 题把几个反应写成「电子型、另两种」的线性方程组来解，误差由把差挪动一格误差重解得到，不套差值的公式。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.flavor-mixing.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

type Complex = readonly [number, number];
type Grid = Complex[][];
const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: Complex): Complex => [a[0], -a[1]];
const size = (a: Complex): number => Math.hypot(a[0], a[1]);
const turn = (angle: number): Complex => [Math.cos(angle), Math.sin(angle)];

function product(a: Grid, b: Grid): Grid {
  return a.map((row) =>
    b[0]!.map((_, j) =>
      row.reduce<Complex>((s, x, k) => {
        const p = mul(x, b[k]![j]!);
        return [s[0] + p[0], s[1] + p[1]];
      }, [0, 0]),
    ),
  );
}

function checkUnitary(v: Grid, name: string): void {
  const n = v.length;
  for (let i = 0; i < n; i++)
    for (let k = 0; k < n; k++) {
      const s = v[i]!.reduce<Complex>((t, x, j) => {
        const p = mul(x, conj(v[k]![j]!));
        return [t[0] + p[0], t[1] + p[1]];
      }, [0, 0]);
      check(size([s[0] - (i === k ? 1 : 0), s[1]]) < 1e-12, `p2：${name} 是酉矩阵`);
    }
}

/** 第 i、j 两维里转一个角，带一个相位。 */
function rotation(n: number, i: number, j: number, angle: number, phase = 0): Grid {
  const g: Grid = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b): Complex => [a === b ? 1 : 0, 0]));
  g[i]![i] = [Math.cos(angle), 0];
  g[j]![j] = [Math.cos(angle), 0];
  g[i]![j] = mul([Math.sin(angle), 0], turn(-phase));
  g[j]![i] = mul([-Math.sin(angle), 0], turn(phase));
  return g;
}

/** 每行、每列各乘一个相位：只是换了夸克场的记法。 */
const relabel = (v: Grid, rows: number[], cols: number[]): Grid =>
  v.map((row, i) => row.map((x, j) => mul(x, turn(rows[i]! + cols[j]!))));

/** 沿生成树把格子改成正数，返回剩下的格子里最大的虚部。0 就是全改成了实数。 */
function leftover(v: Grid): number {
  const n = v.length;
  const rows: (number | undefined)[] = Array(n).fill(undefined);
  const cols: (number | undefined)[] = Array(n).fill(undefined);
  const arg = (x: Complex): number => Math.atan2(x[1], x[0]);
  for (let start = 0; start < n; start++) {
    if (rows[start] !== undefined) continue;
    rows[start] = 0;
    for (let again = true; again; ) {
      again = false;
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const x = v[i]![j]!;
          if (size(x) < 1e-12) continue;
          if (rows[i] !== undefined && cols[j] === undefined) {
            cols[j] = -arg(x) - rows[i]!;
            again = true;
          } else if (rows[i] === undefined && cols[j] !== undefined) {
            rows[i] = -arg(x) - cols[j]!;
            again = true;
          }
        }
    }
  }
  const fixed = relabel(v, rows.map((x) => x ?? 0), cols.map((x) => x ?? 0));
  return Math.max(...fixed.flat().map((x) => Math.abs(x[1])));
}

/** 任取两行两列，四格交替取共轭相乘，虚部最大的一个。 */
function quartet(v: Grid): number {
  const n = v.length;
  let best = 0;
  for (let i = 0; i < n; i++)
    for (let k = i + 1; k < n; k++)
      for (let j = 0; j < n; j++)
        for (let l = j + 1; l < n; l++) {
          const q = mul(mul(v[i]![j]!, v[k]![l]!), mul(conj(v[i]![l]!), conj(v[k]![j]!)));
          best = Math.max(best, Math.abs(q[1]));
        }
  return best;
}

function worlds(): Record<'A' | 'B' | 'C' | 'D' | 'E', Grid> {
  const third = (2 * Math.PI) / 3;
  const A: Grid = [0, 1, 2].map((i) => [0, 1, 2].map((j) => mul([1 / Math.sqrt(3), 0], turn(third * i * j))));
  const B = relabel(product(rotation(4, 0, 1, 0.4), rotation(4, 2, 3, 0.9)), [0.3, 0.8, 1.1, 2.0], [0.5, 0.9, 0.2, 1.4]);
  // 一般的三代，再改相位使第一行、第一列都是正数
  const general = product(product(rotation(3, 1, 2, 0.7), rotation(3, 0, 2, 0.4, 1.2)), rotation(3, 0, 1, 0.5));
  const arg = (x: Complex): number => Math.atan2(x[1], x[0]);
  const cols = [0, 1, 2].map((j) => -arg(general[0]![j]!));
  const rows = [0, 1, 2].map((i) => (i === 0 ? 0 : -arg(general[i]![0]!) - cols[0]!));
  const C = relabel(general, rows, cols);
  // 两次实转动相乘，右上角是 0，再给每行每列乘相位
  const D = relabel(product(rotation(3, 1, 2, 0.7), rotation(3, 0, 1, 0.5)), [0.4, 0.7, 1.9], [0.3, 0.6, 0.35]);
  // 前两行实、正交归一，第三行和它们都垂直，只能是实向量乘一个相位
  const real = product(product(rotation(3, 1, 2, 0.7), rotation(3, 0, 2, 0.4)), rotation(3, 0, 1, 0.5));
  const E = relabel(real, [0, 0, 1.1], [0, 0, 0]);
  return { A, B, C, D, E };
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.flavor-mixing',
  notes: {
    p1: '6.609、16.52、0.9162，照两位填 6.6、17、0.92（第二个填 16.5 也判）。常见的错：忘了平方、用 1 减余弦得 3.4；第二个只减 |V_ud|² 得 520；第三个拿 |V_ub| 本身去比得 236，都判错。（小角近似 0.26² 得 6.8，在容差里，不算错。）',
    p2: '五个世界各造了具体的酉矩阵，沿生成树抹相位，和两行两列的乘积对得上，选 A、C。',
    p3: '127.4、5.067、78.5，照题面填 127、5.1、79（填 78 也判对）。常见的错：忘了时间变慢得 281 上下；用 e 的次方得 293；第三个把动量当能量得 94.6，忘了平方得 8.9，都判错。10.7 当动量算是 78.7，不影响。',
    p4: '5.4513、1.1039、0.34578，照题面填 5.45、1.1、0.346。常见的错：总数只加 0.57 得 2.32，忘了加电子型得 3.70，误差不放大填 0.17，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const v = product(rotation(2, 0, 1, 0.26), rotation(2, 0, 1, 0));
    const less = 100 * (1 - size(v[0]![0]!) ** 2);
    agree(less, 100 * size(v[0]![1]!) ** 2, 'p1：少掉的落在另一股', 1e-12);
    // 以 10⁻¹⁰ 为单位的整数
    const gap = 10n ** 10n - 97367n ** 2n - 22431n ** 2n;
    const filled = 389n ** 2n;
    const gapTenThousandths = Number(gap) / 1e6;
    const percent = (100 * Number(filled)) / Number(gap);

    // ---------- p2 ----------
    const w = worlds();
    for (const [name, grid] of Object.entries(w)) checkUnitary(grid, name);
    check(w.B.flat().filter((x) => size(x) > 1e-12).every((x) => Math.abs(x[1]) > 1e-3), 'p2：B 的八格虚部都不是 0');
    check(w.B.flat().filter((x) => size(x) < 1e-12).length === 8, 'p2：B 有八格是 0');
    check([w.C[0]![0]!, w.C[0]![1]!, w.C[0]![2]!, w.C[1]![0]!, w.C[2]![0]!].every((x) => x[0] > 0 && Math.abs(x[1]) < 1e-12), 'p2：C 的五格是正数');
    check(Math.abs(w.C[1]![1]![1]) > 1e-3, 'p2：C 正中间有虚部');
    check(w.D.flat().filter((x) => size(x) < 1e-12).length === 1, 'p2：D 正好一格是 0');
    check(w.D.flat().filter((x) => size(x) > 1e-12).every((x) => Math.abs(x[1]) > 1e-3), 'p2：D 另外八格虚部都不是 0');
    check(w.E[2]!.every((x) => Math.abs(x[1]) > 1e-3) && w.E.slice(0, 2).flat().every((x) => x[1] === 0), 'p2：E 前两行实、第三行有虚部');
    const chosen = Object.values(w).flatMap((grid, i) => {
      const byPhase = leftover(grid) > 1e-9;
      check(byPhase === quartet(grid) > 1e-9, 'p2：抹相位和乘四格说的一样');
      return byPhase ? [i + 1] : [];
    });

    // ---------- p3 ----------
    const mass = 0.498;
    const momentum = 1.1;
    const energy = Math.hypot(mass, momentum);
    const lab = 17.4 / ((momentum / energy) * 3e8);
    const proper = Math.sqrt(lab ** 2 - (17.4 / 3e8) ** 2);
    // 剩十分之一要几个寿命：对分
    const tenth = bisectN((x) => Math.exp(-x) - 0.1, 0, 10, 200);
    const powers = proper / 8.95e-11 / tenth;
    const long = 0.002 / 5.12e-8;
    const short = 0.69 / 8.95e-11;
    const ratio = long / short;
    // 长程场在实验室里给 K⁰、反 K⁰ 一对相反的势 ±u。K 自己的参考系里是 ±uγ，在 K₁、K₂ 的一组里就是对角线外的一格。
    // 对角线上两种差 Δm 和半个宽度。返回长命的本征态里 K₁ 对 K₂ 的机会之比。取 u 使普林斯顿那一束正好是量到的快慢之比。
    const admixture = (total: number, u: number): number => {
      const off = (u * total) / mass;
      // 以短命的宽度为单位：K₂ 比 K₁ 重 0.47，K₁ 多出 −i/2。解 (0.47 + i/2)x = off·(1 − x²)，迭代
      let x: Complex = [0, 0];
      const gap: Complex = [0.47, 0.5];
      for (let i = 0; i < 60; i++) {
        const right: Complex = mul([off, 0], [1 - (x[0] ** 2 - x[1] ** 2), -2 * x[0] * x[1]]);
        const n = gap[0] ** 2 + gap[1] ** 2;
        x = mul(right, [gap[0] / n, -gap[1] / n]);
      }
      return x[0] ** 2 + x[1] ** 2;
    };
    const strength = bisectN((u) => admixture(energy, u) - ratio, 0, 0.01, 200);
    const actual = admixture(10.7, strength) / admixture(energy, strength);
    // 正比于平方是场很弱时的说法：取场弱到千分之一再比，和真的强弱算出来的只差万分之一以内
    const faster = admixture(10.7, strength / 1000) / admixture(energy, strength / 1000);
    agree(actual, faster, 'p3：真的强弱下也几乎正比于平方', 1e-4);

    // ---------- p4 ----------
    const solve = (a: number[], b: number[]): [number, number] => {
      const det = a[0]! * b[1]! - a[1]! * b[0]!;
      return [(a[2]! * b[1]! - a[1]! * b[2]!) / det, (a[0]! * b[2]! - a[2]! * b[0]!) / det];
    };
    const total = (scatter: number): number => {
      const [e, x] = solve([1, 0, 1.75], [1, 0.154, scatter]);
      return e + x;
    };
    const predicted = total(2.32);
    const spread = (total(2.32 + 0.17) - total(2.32 - 0.17)) / 2;
    const [electron, others] = solve([1, 0, 1.76], [1, 1, 5.09]);

    return {
      p1: { type: 'tuple', value: [less, gapTenThousandths, percent] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [powers, ratio * 1e6, faster] },
      p4: { type: 'tuple', value: [predicted, spread, electron / (electron + others)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
