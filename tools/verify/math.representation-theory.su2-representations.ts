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
// p1：办法一，每个不可约表示取那么多维的齐次多项式，真用转一圈的矩阵去作用，读出它乘的数；
// 几样合在一起就把数相乘，看哪些选项使衰变前后相等。
// 办法二，不用矩阵：绕 z 轴转一圈乘 e^{-2 pi i m}，几样合在一起时 m 相加。
// 列出看得见、看不见的全部 m 之和，前后都是整数才对得上。
// ---------------------------------------------------------------------------

const UNSEEN = [[2], [4], [3], [2, 2], [2, 2, 2]];
const BEFORE = [1];
const SEEN = [3, 2];

function fullTurnSign(dimension: number): number {
  const M = onPolynomials(spinor([0.6, 0, 0.8], 2 * Math.PI), dimension - 1);
  const sign = Math.round(M[0][0][0]);
  if (!M.every((row, i) => row.every((x, j) => Math.hypot(x[0] - (i === j ? sign : 0), x[1]) < 1e-9))) throw new Error('p1：转一圈不是数量矩阵');
  return sign;
}

/** 几样东西合在一起，2m 之和能取的值。 */
function twiceWeights(dimensions: number[]): number[] {
  return dimensions.reduce<number[]>((sums, d) => sums.flatMap((x) => Array.from({ length: d }, (_, k) => x + d - 1 - 2 * k)), [0]);
}

function p1Possible(): number[] {
  const sign = (dims: number[]): number => dims.reduce((p, d) => p * fullTurnSign(d), 1);
  const even = (dims: number[]): boolean => twiceWeights(dims).every((x) => Math.abs(x) % 2 === 0);
  if (!even(BEFORE)) throw new Error('p1：碳-14 应当是整数');
  return UNSEEN.flatMap((unseen, i) => {
    const bySign = sign([...SEEN, ...unseen]) === sign(BEFORE);
    if (bySign !== even([...SEEN, ...unseen])) throw new Error('p1：两种办法不一样');
    return bySign ? [i + 1] : [];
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
// (1+cos β)(1+cos(α+γ)) - 1，由 1 + 2cos θ 读出 θ，在 cos β 和 α+γ 上取格子平均，
// 顺便数 θ 小于 90 度的占多少。
// 对照：在四维单位球面上随机取点，直接把矩阵连乘出来的迹读成转角。
// ---------------------------------------------------------------------------

function p3(): number[] {
  const mean = (N: number): number[] => {
    let sum = 0;
    let small = 0;
    for (let i = 0; i < N; i++) {
      const u = (i + 0.5) / N; // (1 + cos β)/2
      for (let k = 0; k < N; k++) {
        const v = (1 + Math.cos((Math.PI * (k + 0.5)) / N)) / 2;
        const c = 2 * u * v - 1;
        sum += Math.acos(Math.max(-1, Math.min(1, c)));
        if (c > 0) small++;
      }
    }
    return [((sum / N / N) * 180) / Math.PI, (small / N / N) * 100];
  };
  const [a, b] = [mean(1500), mean(3000)];
  if (Math.abs(a[0] - b[0]) > 1e-4 || Math.abs(a[1] - b[1]) > 2e-2) throw new Error('p3：格子不够细');
  let seed = 20260105;
  const random = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  let total = 0;
  let below = 0;
  let got = 0;
  while (got < 400_000) {
    const x = [0, 1, 2, 3].map(() => 2 * random() - 1);
    const r = Math.hypot(...x);
    if (r > 1 || r < 0.05) continue;
    const angle = 2 * Math.acos(Math.min(1, Math.abs(x[0]) / r));
    total += angle;
    if (angle < Math.PI / 2) below++;
    got++;
  }
  const sampled = ((total / got) * 180) / Math.PI;
  const share = (below / got) * 100;
  if (Math.abs(sampled - b[0]) > 0.3 || Math.abs(share - b[1]) > 0.3) throw new Error(`p3：抽样得 ${sampled}、${share}`);
  // 第二个数：对 cos β 积分一次，剩下的一重用细格子算，去掉计点数的误差。
  const n = 2_000_000;
  let exact = 0;
  for (let k = 0; k < n; k++) {
    const v = (1 + Math.cos((Math.PI * (k + 0.5)) / n)) / 2;
    exact += Math.max(0, 1 - 1 / (2 * v)) / n;
  }
  if (Math.abs(exact * 100 - b[1]) > 2e-2) throw new Error('p3：两种格子不一样');
  return [b[0], exact * 100];
}

// ---------------------------------------------------------------------------
// p4：两个矩阵（绕 z 转 90 度、绕 (1,1,1) 转 120 度）反复相乘，生成 48 个。
// 每个矩阵作用在 2j 次齐次多项式上，算迹的模平方的平均，它等于各份重数的平方和；
// 等于 2 或 3 时每种只出现一次，份数就是这个数。
// 对照：和两个生成矩阵都交换的方阵组成的空间，直接解线性方程组求维数，不经过特征标；
// 它也等于各份重数的平方和。
// 每份几维：随手取一个厄米矩阵，在 48 个元素上求平均，它在每一份上只乘一个数，
// 各特征值的重数就是各份的维数。没有用题面的「都是偶数维」。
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

/** 实对称矩阵的全部特征值（雅可比旋转），从小到大。 */
function symmetricEigenvalues(input: number[][]): number[] {
  const A = input.map((row) => [...row]);
  const n = A.length;
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        off += A[p][q] ** 2;
        if (Math.abs(A[p][q]) < 1e-15) continue;
        const angle = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]);
        const [c, s] = [Math.cos(angle), Math.sin(angle)];
        for (let k = 0; k < n; k++) [A[k][p], A[k][q]] = [c * A[k][p] - s * A[k][q], s * A[k][p] + c * A[k][q]];
        for (let k = 0; k < n; k++) [A[p][k], A[q][k]] = [c * A[p][k] - s * A[q][k], s * A[p][k] + c * A[q][k]];
      }
    if (off < 1e-24) break;
  }
  return A.map((row, i) => row[i]).sort((x, y) => x - y);
}

/** 各份的维数。先把单项式除以长度，群的矩阵就成了酉矩阵。 */
function pieceDimensions(images: CMatrix[], n: number): number[] {
  const d = n + 1;
  const factorial = (k: number): number => (k < 2 ? 1 : k * factorial(k - 1));
  const length = Array.from({ length: d }, (_, k) => Math.sqrt(factorial(k) * factorial(n - k)));
  // onPolynomials 的第 k 行是第 k 个单项式的像，所以第 i 行除以、第 j 列乘以长度。
  const unitary = images.map((M) => M.map((row, i) => row.map<Complex>(([x, y], j) => [(x * length[j]) / length[i], (y * length[j]) / length[i]])));
  const dagger = (M: CMatrix): CMatrix => M.map((_, i) => M.map<Complex>((row) => [row[i][0], -row[i][1]]));
  if (!unitary.every((M) => near(matMul(M, dagger(M)), M.map((_, i) => M.map<Complex>((__, j) => [i === j ? 1 : 0, 0]))))) throw new Error('p4：不是酉矩阵');
  const X: CMatrix = Array.from({ length: d }, (_, i) =>
    Array.from({ length: d }, (__, j): Complex => {
      const [a, b] = [Math.min(i, j), Math.max(i, j)];
      return [Math.sin(1 + 3.7 * a + 1.9 * b * b), i === j ? 0 : (i < j ? 1 : -1) * Math.cos(2 + 2.3 * a * b + b)];
    }),
  );
  const average: CMatrix = X.map((row) => row.map<Complex>(() => [0, 0]));
  for (const M of unitary) matMul(matMul(M, X), dagger(M)).forEach((row, i) => row.forEach((x, j) => (average[i][j] = add(average[i][j], x))));
  // 厄米矩阵 P + iQ 写成实对称矩阵 [[P, -Q], [Q, P]]，每个特征值出现两遍。
  const real = Array.from({ length: 2 * d }, (_, i) =>
    Array.from({ length: 2 * d }, (__, j) => {
      const [re, im] = average[i % d][j % d];
      return i < d === j < d ? re : i < d ? -im : im;
    }),
  );
  const values = symmetricEigenvalues(real);
  const sizes: number[] = [];
  values.forEach((x, i) => (i > 0 && x - values[i - 1] < 1e-7 ? sizes[sizes.length - 1]++ : sizes.push(1)));
  return sizes.map((k) => k / 2).sort((x, y) => y - x);
}

function p4Pieces(): number[] {
  const group = doubledCube();
  if (group.length !== 48) throw new Error(`p4：生成了 ${group.length} 个`);
  // 核对题面的 24 个旋转：迹 2cos(θ/2) 取绝对值，数每种转角各几个（每个旋转两个矩阵）。
  const angles = group.map((U) => Math.round((2 * Math.acos(Math.min(1, Math.abs(trace(U)[0]) / 2)) * 180) / Math.PI));
  const count = (a: number): number => angles.filter((x) => x === a).length / 2;
  if ([count(0), count(90), count(180), count(120)].join() !== '1,6,9,8') throw new Error('p4：转角的个数和题面不一样');
  return [5, 7].flatMap((n) => {
    const images = group.map((U) => onPolynomials(U, n));
    const squares = images.reduce((s, M) => s + trace(M)[0] ** 2 + trace(M)[1] ** 2, 0) / 48;
    const pieces = Math.round(squares);
    if (Math.abs(squares - pieces) > 1e-9 || commutantDimension([images[1], images[2]]) !== pieces || pieces > 3) throw new Error('p4：平方和不对');
    const sizes = pieceDimensions(images, n);
    if (sizes.length !== pieces || sizes.some((k) => k % 2 !== 0) || sizes.reduce((x, y) => x + y, 0) !== n + 1) throw new Error(`p4：各份的维数是 ${sizes}`);
    return [pieces, sizes[0]];
  });
}

export const verification: Verification = {
  lesson: 'math.representation-theory.su2-representations',
  notes: {
    p1: '每个粒子用齐次多项式真算转一圈的矩阵，读出正负号再相乘；另把各样的权 m 相加，看衰变前后是不是都是整数，两种办法一致。',
    p2: '列出 120 个状态，从最大的 M_S、M_L 起一项一项剥；另数 (0, 1/2) 那一格的状态数，每一项在那里恰好出现一次。',
    p3: '随机朝向用三个角写，由 3×3 矩阵的迹读转角，在格子上平均，并数小于 90 度的份额；另在四维球面上抽样 40 万次对照。没有用类函数的积分公式。',
    p4: '两个矩阵反复相乘生成 48 个，核对转角的个数；作用在齐次多项式上，算迹的模平方的平均，2 和 3 只能是每种各一份；另解线性方程组，求和两个生成矩阵都交换的方阵有几维，对得上。每份几维，由随手取的厄米矩阵在群上平均以后特征值的重数读出，没有用「都是偶数维」。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1Possible() },
      p2: { type: 'number', value: p2Terms() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4Pieces() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
