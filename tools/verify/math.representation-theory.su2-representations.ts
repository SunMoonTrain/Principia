// 独立验算 math.representation-theory.su2-representations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.su2-representations.ts

import { fileURLToPath } from 'node:url';
import { rref } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

type Complex = [number, number];
type CMatrix = Complex[][];

const add = (a: Complex, b: Complex): Complex => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const matMul = (A: CMatrix, B: CMatrix): CMatrix =>
  A.map((row) => B[0].map((_, j) => row.reduce<Complex>((s, x, k) => add(s, mul(x, B[k][j])), [0, 0])));
const trace = (A: CMatrix): Complex => A.reduce<Complex>((s, row, i) => add(s, row[i]), [0, 0]);
const near = (A: CMatrix, B: CMatrix): boolean =>
  A.every((r, i) => r.every((x, j) => Math.hypot(x[0] - B[i][j][0], x[1] - B[i][j][1]) < 1e-9));

/** 绕单位矢量 (x, y, z) 转 t 弧度的 SU(2) 矩阵：cos(t/2) I - i sin(t/2)(xσx + yσy + zσz)。 */
function spinor([x, y, z]: number[], t: number): CMatrix {
  const c = Math.cos(t / 2);
  const s = Math.sin(t / 2);
  return [[[c, -s * z], [-s * y, -s * x]], [[s * y, -s * x], [c, s * z]]];
}

/** 两个变量的 n 次齐次多项式，变量换成矩阵的两行给出的一次式，写成 (n+1)×(n+1) 的矩阵。 */
function onPolynomials(U: CMatrix, n: number): CMatrix {
  const times = (p: Complex[], q: Complex[]): Complex[] => {
    const out: Complex[] = Array.from({ length: p.length + q.length - 1 }, () => [0, 0]);
    p.forEach((a, i) => q.forEach((b, j) => (out[i + j] = add(out[i + j], mul(a, b)))));
    return out;
  };
  return Array.from({ length: n + 1 }, (_, k) => {
    let p: Complex[] = [[1, 0]];
    for (let i = 0; i < n; i++) p = times(p, i < k ? U[1] : U[0]);
    return p;
  });
}

// ---------------------------------------------------------------------------
// p1：办法一，把 n 拆成几个正整数之和（不计次序），每一块取那么多维的齐次多项式，
// 用转一圈的矩阵真去作用，看整个是 +1 还是 -1。
// 办法二，不用分类定理的「块」：绕 z 轴转一圈的本征值写成 e^{-2πi m}，只看 m 的清单。
// 清单要关于 0 对称，从 m >= 0 往外每隔 1 份数不增（升降算符从里往外是满射）；
// 数出合条件的清单有几张。两种办法要一样。
// ---------------------------------------------------------------------------

function partitions(n: number, largest = n): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (let k = Math.min(n, largest); k >= 1; k--) for (const rest of partitions(n - k, k)) out.push([k, ...rest]);
  return out;
}

function countByBlocks(n: number, sign: number): number {
  const fullTurn = spinor([0.6, 0, 0.8], 2 * Math.PI);
  return partitions(n).filter((parts) =>
    parts.every((d) => onPolynomials(fullTurn, d - 1).every((row, i) => row.every((x, j) => Math.hypot(x[0] - (i === j ? sign : 0), x[1]) < 1e-9))),
  ).length;
}

/** 清单：twice 是 2m 的奇偶，copies[k] 是 m = twice/2 + k 的份数，负的那一半照抄。 */
function countByWeights(n: number, sign: number): number {
  const twice = sign < 0 ? 1 : 0;
  let count = 0;
  const go = (left: number, previous: number, k: number): void => {
    if (left === 0) {
      count++;
      return;
    }
    const weight = twice === 0 && k === 0 ? 1 : 2; // m = 0 没有另一半
    for (let c = 1; c <= previous && c * weight <= left; c++) go(left - c * weight, c, k + 1);
  };
  go(n, n, 0);
  return count;
}

function p1Counts(): number[] {
  const asked: [number, number][] = [[6, -1], [7, -1], [6, 1]];
  return asked.map(([n, sign]) => {
    const a = countByBlocks(n, sign);
    if (a !== countByWeights(n, sign)) throw new Error('p1：两种数法不一样');
    return a;
  });
}

// ---------------------------------------------------------------------------
// p2：列出 120 个状态，数每一格 (M_L, M_S) 有几个，再从最大的 M_S、最大的 M_L 起一项一项剥。
// 对照：三个半整数加起来还是半整数，所以每一项在 (0, 1/2) 这一格恰好出现一次，
// 那一格的状态数就是项数。
// ---------------------------------------------------------------------------

function p2Terms(): number {
  const seats: [number, number][] = [];
  for (let m = -2; m <= 2; m++) for (const twiceS of [-1, 1]) seats.push([m, twiceS]);
  const table = new Map<string, number>();
  let states = 0;
  for (let a = 0; a < 10; a++)
    for (let b = a + 1; b < 10; b++)
      for (let c = b + 1; c < 10; c++) {
        const key = `${seats[a][0] + seats[b][0] + seats[c][0]},${seats[a][1] + seats[b][1] + seats[c][1]}`;
        table.set(key, (table.get(key) ?? 0) + 1);
        states++;
      }
  if (states !== 120) throw new Error('p2：状态数不是 120');
  const centre = table.get('0,1') ?? 0;
  const terms: string[] = [];
  for (let twiceS = 3; twiceS >= 0; twiceS--)
    for (let L = 6; L >= 0; L--)
      while ((table.get(`${L},${twiceS}`) ?? 0) > 0) {
        terms.push(`(${L},${twiceS}/2)`);
        for (let m = -L; m <= L; m++)
          for (let s = -twiceS; s <= twiceS; s += 2) {
            const rest = (table.get(`${m},${s}`) ?? 0) - 1;
            if (rest < 0) throw new Error('p2：剥成负数');
            table.set(`${m},${s}`, rest);
          }
      }
  if ([...table.values()].some((x) => x !== 0)) throw new Error('p2：没有剥干净');
  if (terms.length !== centre) throw new Error('p2：两种数法不一样');
  return terms.length;
}

// ---------------------------------------------------------------------------
// p3：不用类函数的积分公式。随机的朝向用三个角写：先绕 z 转 α，再绕 y 转 β，再绕 z 转 γ，
// α、γ 均匀，z 轴转到的方向在球面上均匀（cos β 均匀）。3×3 矩阵的迹是
// (1+cos β)(1+cos(α+γ)) - 1，由 1 + 2cos θ 读出 θ，在 cos β 和 α+γ 上取格子平均。
// 对照：在四维单位球面上随机取点，直接把矩阵连乘出来的迹读成转角。
// ---------------------------------------------------------------------------

function p3Mean(): number {
  const mean = (N: number): number => {
    let sum = 0;
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N; // (1 + cos β)/2
      for (let k = 0; k < N; k++) {
        const v = (1 + Math.cos((Math.PI * (k + 0.5)) / N)) / 2;
        sum += Math.acos(Math.max(-1, Math.min(1, 2 * u * v - 1)));
      }
    }
    return ((sum / N / N) * 180) / Math.PI;
  };
  const [a, b] = [mean(1500), mean(3000)];
  if (Math.abs(a - b) > 1e-4) throw new Error('p3：格子不够细');
  let seed = 20260105;
  const random = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  let total = 0;
  let got = 0;
  while (got < 400_000) {
    const x = [0, 1, 2, 3].map(() => 2 * random() - 1);
    const r = Math.hypot(...x);
    if (r > 1 || r < 0.05) continue;
    total += 2 * Math.acos(Math.min(1, Math.abs(x[0]) / r));
    got++;
  }
  const sampled = ((total / got) * 180) / Math.PI;
  if (Math.abs(sampled - b) > 0.3) throw new Error(`p3：抽样得 ${sampled}`);
  return b;
}

// ---------------------------------------------------------------------------
// p4：两个矩阵（绕 z 转 90 度、绕 (1,1,1) 转 120 度）反复相乘，生成 48 个。
// 每个矩阵作用在 2j 次齐次多项式上，算迹的模平方的平均，它等于各份重数的平方和；
// 等于 2 或 3 时每种只出现一次，份数就是这个数。
// 对照：和两个生成矩阵都交换的方阵组成的空间，直接解线性方程组求维数，不经过特征标；
// 它也等于各份重数的平方和。
// ---------------------------------------------------------------------------

function doubledCube(): CMatrix[] {
  const r = 1 / Math.sqrt(3);
  const generators = [spinor([0, 0, 1], Math.PI / 2), spinor([r, r, r], (2 * Math.PI) / 3)];
  const group: CMatrix[] = [spinor([0, 0, 1], 0)];
  for (let k = 0; k < group.length; k++)
    for (const g of generators) {
      const next = matMul(g, group[k]);
      if (!group.some((h) => near(h, next))) group.push(next);
      if (group.length > 100) throw new Error('p4：生成的矩阵太多');
    }
  return group;
}

/** 满足 XM = MX 的复方阵 X 组成的空间的维数：未知数是 X 的矩阵元，实部虚部拆开列方程。 */
function commutantDimension(matrices: CMatrix[]): number {
  const d = matrices[0].length;
  const rows: number[][] = [];
  for (const M of matrices)
    for (let i = 0; i < d; i++)
      for (let j = 0; j < d; j++) {
        const real = new Array<number>(2 * d * d).fill(0);
        const imaginary = new Array<number>(2 * d * d).fill(0);
        const put = (at: number, [x, y]: Complex, sign: number): void => {
          real[2 * at] += sign * x;
          real[2 * at + 1] -= sign * y;
          imaginary[2 * at] += sign * y;
          imaginary[2 * at + 1] += sign * x;
        };
        for (let k = 0; k < d; k++) {
          put(i * d + k, M[k][j], 1);
          put(k * d + j, M[i][k], -1);
        }
        rows.push(real, imaginary);
      }
  return d * d - rref(rows, 1e-8).pivots.length / 2;
}

function p4Pieces(): number[] {
  const group = doubledCube();
  if (group.length !== 48) throw new Error(`p4：生成了 ${group.length} 个`);
  // 核对题面的 24 个旋转：迹 2cos(θ/2) 取绝对值，数每种转角各几个（每个旋转两个矩阵）。
  const angles = group.map((U) => Math.round((2 * Math.acos(Math.min(1, Math.abs(trace(U)[0]) / 2)) * 180) / Math.PI));
  const count = (a: number): number => angles.filter((x) => x === a).length / 2;
  if ([count(0), count(90), count(180), count(120)].join() !== '1,6,9,8') throw new Error('p4：转角的个数和题面不一样');
  return [5, 7].map((n) => {
    const images = group.map((U) => onPolynomials(U, n));
    const squares = images.reduce((s, M) => s + trace(M)[0] ** 2 + trace(M)[1] ** 2, 0) / 48;
    const pieces = Math.round(squares);
    if (Math.abs(squares - pieces) > 1e-9 || commutantDimension([images[1], images[2]]) !== pieces || pieces > 3) throw new Error('p4：平方和不对');
    return pieces;
  });
}

export const verification: Verification = {
  lesson: 'math.representation-theory.su2-representations',
  notes: {
    p1: '列出 6、7 的全部拆法，每一块用齐次多项式真算转一圈的矩阵；另照本征值的清单（对称、从里往外不增）数一遍，两种数法一致。',
    p2: '列出 120 个状态，从最大的 M_S、M_L 起一项一项剥；另数 (0, 1/2) 那一格的状态数，每一项在那里恰好出现一次。',
    p3: '随机朝向用三个角写，由 3×3 矩阵的迹读转角，在格子上平均；另在四维球面上抽样 40 万次对照。没有用类函数的积分公式。',
    p4: '两个矩阵反复相乘生成 48 个，核对转角的个数；作用在齐次多项式上，算迹的模平方的平均，2 和 3 只能是每种各一份；另解线性方程组，求和两个生成矩阵都交换的方阵有几维，对得上。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1Counts() },
      p2: { type: 'number', value: p2Terms() },
      p3: { type: 'number', value: p3Mean() },
      p4: { type: 'tuple', value: p4Pieces() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
