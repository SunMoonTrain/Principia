// 独立验算 math.representation-theory.clebsch-gordan 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用三角形规则，也不查系数表：角动量的矩阵直接写出来，解线性方程组、求特征值，或逐个去数。
// 单独运行：npx tsx tools/verify/math.representation-theory.clebsch-gordan.ts

import { fileURLToPath } from 'node:url';
import { rref } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

type Matrix = number[][];

/** 自旋 n/2 的 z 分量、升算符、降算符，行列按 m 从大到小排，单位取 ħ = 1，都是实数。 */
interface Spin {
  z: Matrix;
  up: Matrix;
  down: Matrix;
}

const zeros = (rows: number, cols: number): Matrix => Array.from({ length: rows }, () => new Array<number>(cols).fill(0));

function spin(n: number): Spin {
  const j = n / 2;
  const z = zeros(n + 1, n + 1);
  const up = zeros(n + 1, n + 1);
  const down = zeros(n + 1, n + 1);
  for (let k = 0; k <= n; k++) {
    const m = j - k;
    z[k][k] = m;
    if (k > 0) up[k - 1][k] = Math.sqrt(j * (j + 1) - m * (m + 1));
    if (k < n) down[k + 1][k] = Math.sqrt(j * (j + 1) - m * (m - 1));
  }
  return { z, up, down };
}

function kron(A: Matrix, B: Matrix): Matrix {
  const out = zeros(A.length * B.length, A[0].length * B[0].length);
  A.forEach((row, i) => row.forEach((a, j) => B.forEach((r, k) => r.forEach((b, l) => (out[i * B.length + k][j * B[0].length + l] = a * b)))));
  return out;
}

const identity = (n: number): Matrix => zeros(n, n).map((row, i) => row.map((_, j) => (i === j ? 1 : 0)));
const plus = (A: Matrix, B: Matrix): Matrix => A.map((row, i) => row.map((x, j) => x + B[i][j]));

/** 两份合起来：同一个生成元在两边相加。 */
function together(a: Spin, b: Spin): Spin {
  const [p, q] = [identity(a.z.length), identity(b.z.length)];
  const both = (x: Matrix, y: Matrix): Matrix => plus(kron(x, q), kron(p, y));
  return { z: both(a.z, b.z), up: both(a.up, b.up), down: both(a.down, b.down) };
}

/** 实对称矩阵的全部特征值（雅可比旋转），从小到大。 */
function symmetricEigenvalues(input: Matrix): number[] {
  const A = input.map((row) => [...row]);
  const n = A.length;
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        off += A[p][q] ** 2;
        if (Math.abs(A[p][q]) < 1e-14) continue;
        const angle = 0.5 * Math.atan2(2 * A[p][q], A[q][q] - A[p][p]);
        const [c, s] = [Math.cos(angle), Math.sin(angle)];
        for (let k = 0; k < n; k++) [A[k][p], A[k][q]] = [c * A[k][p] - s * A[k][q], s * A[k][p] + c * A[k][q]];
        for (let k = 0; k < n; k++) [A[p][k], A[q][k]] = [c * A[p][k] - s * A[q][k], s * A[p][k] + c * A[q][k]];
      }
    if (off < 1e-20) break;
  }
  return A.map((row, i) => row[i]).sort((x, y) => x - y);
}

// ---------------------------------------------------------------------------
// p1：设核和电子之间的作用正比于两份角动量的点积，它在各级上取不同的值。
// 点积写成矩阵 Jz Iz + (J+ I- + J- I+)/2，求特征值，数有几个不同的，就是分成几级。
// ---------------------------------------------------------------------------

function levels(twiceJ: number, twiceI: number): number {
  const [a, b] = [spin(twiceJ), spin(twiceI)];
  const swap = plus(kron(a.up, b.down), kron(a.down, b.up));
  const values = symmetricEigenvalues(plus(kron(a.z, b.z), swap.map((row) => row.map((x) => x / 2))));
  return values.filter((x, i) => i === 0 || x - values[i - 1] > 1e-7).length;
}

/** 总的 z 分量取 M 的次数减去取 M+1 的次数，就是编号 M 的份数。数份数不是 0 的编号。 */
function distinctTotals(twiceJ: number, twiceI: number): number {
  const times = new Map<number, number>();
  for (let a = -twiceJ; a <= twiceJ; a += 2) for (let b = -twiceI; b <= twiceI; b += 2) times.set(a + b, (times.get(a + b) ?? 0) + 1);
  return [...times.keys()].filter((M) => M >= 0 && (times.get(M) ?? 0) > (times.get(M + 2) ?? 0)).length;
}

function p1(): number[] {
  const seen = [[1, 2], [3, 4], [5, 6]];
  let least = 0;
  while (!seen.every(([twiceJ, count]) => levels(twiceJ, least) === count)) if (++least > 20) throw new Error('p1：找不到 I');
  // 「至少」：再大的 I 也都合得上这三个个数，所以单凭个数定不下来。
  for (let n = least; n <= 12; n++) if (!seen.every(([twiceJ, count]) => levels(twiceJ, n) === count)) throw new Error('p1：更大的 I 不合');
  // （2）真的 I 是 9/2。J 取半整数，从小往大试：和这个能级的级数合得上的 I，头一次只剩一个。
  for (let twiceJ = 1; twiceJ <= 21; twiceJ += 2) {
    const count = levels(twiceJ, 9);
    const fits = Array.from({ length: 25 }, (_, n) => n).filter((n) => levels(twiceJ, n) === count);
    // 另一种算法：总的 z 分量取各个值的次数，相邻相减，数出有几种编号。
    if (count !== distinctTotals(twiceJ, 9)) throw new Error('p1：两种数法不一样');
    if (fits.length === 1 && fits[0] === 9) return [least / 2, twiceJ / 2];
  }
  throw new Error('p1：找不到 J');
}

// ---------------------------------------------------------------------------
// p2：三个编号都是 j。不变的状态就是 z 分量、升、降三个算符都送成 0 的向量，解方程组找出来，再真的对调两个因子看正负号。
// 另一种算法：在 SU(2) 上求平均。个数是 χ(U)³ 的平均，对调两个在不变的状态上的迹是 χ(U²)χ(U) 的平均。
// ---------------------------------------------------------------------------

/** 三份 V_j 里不变的状态有几维，三种对调各乘上几。没有时正负号是空的。 */
function triple(twice: number): { count: number; signs: number[] } {
  const d = twice + 1;
  const total = [twice, twice, twice].map(spin).reduce(together);
  const { R, pivots } = rref([...total.z, ...total.up, ...total.down], 1e-9);
  const free = Array.from({ length: d ** 3 }, (_, c) => c).filter((c) => !pivots.includes(c));
  if (free.length !== 1) return { count: free.length, signs: [] };
  const v = new Array<number>(d ** 3).fill(0);
  v[free[0]] = 1;
  pivots.forEach((c, r) => (v[c] = -R[r][free[0]]));
  const at = (a: number, b: number, c: number): number => v[(a * d + b) * d + c];
  const swaps = [(a: number, b: number, c: number) => at(b, a, c), (a: number, b: number, c: number) => at(a, c, b), (a: number, b: number, c: number) => at(c, b, a)];
  const signs = swaps.map((swapped) => {
    for (const sign of [1, -1]) {
      let gap = 0;
      for (let a = 0; a < d; a++) for (let b = 0; b < d; b++) for (let c = 0; c < d; c++) gap = Math.max(gap, Math.abs(swapped(a, b, c) - sign * at(a, b, c)));
      if (gap < 1e-9) return sign;
    }
    throw new Error('p2：对调以后不是原来的倍数');
  });
  return { count: 1, signs };
}

/** 只和转角有关的函数在 SU(2) 上的平均，转角 0 到 2π，份量正比于 sin²(θ/2)。被积的是三角多项式，等分求和没有误差。 */
function average(f: (theta: number) => number): number {
  const n = 400;
  let sum = 0;
  for (let k = 0; k < n; k++) {
    const theta = (4 * Math.PI * k) / n;
    sum += f(theta) * 2 * Math.sin(theta / 2) ** 2;
  }
  return sum / n;
}

function p2(): number[] {
  const trace = (twice: number, theta: number): number =>
    Array.from({ length: twice + 1 }, (_, k) => Math.cos((twice / 2 - k) * theta)).reduce((x, y) => x + y, 0);
  const table = Array.from({ length: 7 }, (_, twice) => {
    const found = triple(twice);
    const count = average((t) => trace(twice, t) ** 3);
    const swapped = average((t) => trace(twice, 2 * t) * trace(twice, t));
    if (Math.abs(count - found.count) > 1e-9) throw new Error('p2：个数两种算法不一样');
    if (found.signs.some((sign) => Math.abs(sign - swapped) > 1e-9)) throw new Error('p2：正负号两种算法不一样');
    return found;
  });
  const every = (twice: number, sign: number): boolean => table[twice].count > 0 && table[twice].signs.every((x) => x === sign);
  // E 说的是每个 j，在 j = 0 到 3 里找反例。
  const options = [every(2, -1), every(4, 1), table[3].count > 0, table[1].count > 0, table.every((t) => t.signs.every((x) => x === 1))];
  return options.flatMap((ok, i) => (ok ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：把两两连线的办法一种一种全列出来，一对一对查有没有交叉，数不交叉的。
// 题面给的 15、945、135135 顺带核对。另对 6、10 个自旋直接解方程，求总自旋是 0 的空间有几维。
// ---------------------------------------------------------------------------

function matchings(n: number): { all: number; plane: number } {
  const chords: [number, number][] = [];
  const used = new Array<boolean>(n).fill(false);
  let all = 0;
  let plane = 0;
  const visit = (crossed: boolean): void => {
    const a = used.indexOf(false);
    if (a < 0) {
      all++;
      if (!crossed) plane++;
      return;
    }
    used[a] = true;
    for (let b = a + 1; b < n; b++) {
      if (used[b]) continue;
      used[b] = true;
      // 已有的线都从更小的点出发，所以只需看它的另一头是不是夹在 a、b 之间。
      const cuts = chords.some(([c, d]) => c < a && a < d && d < b);
      chords.push([a, b]);
      visit(crossed || cuts);
      chords.pop();
      used[b] = false;
    }
    used[a] = false;
  };
  visit(false);
  return { all, plane };
}

/** n 个自旋 1/2 里总自旋为 0 的空间的维数：一半朝上的状态里，升一次得 0 的。 */
function singletDimension(n: number): number {
  const states = (ups: number): number[] =>
    Array.from({ length: 2 ** n }, (_, s) => s).filter((s) => s.toString(2).replaceAll('0', '').length === ups);
  const [from, to] = [states(n / 2), states(n / 2 + 1)];
  const at = new Map(to.map((s, i) => [s, i]));
  const raise = zeros(to.length, from.length);
  from.forEach((s, col) => {
    for (let bit = 0; bit < n; bit++) if (!((s >> bit) & 1)) raise[at.get(s | (1 << bit)) ?? -1][col] = 1;
  });
  return from.length - rref(raise, 1e-9).pivots.length;
}

function p3(): number[] {
  const [six, ten, fourteen] = [6, 10, 14].map(matchings);
  if (six.all !== 15 || six.plane !== 5 || ten.all !== 945 || fourteen.all !== 135135) throw new Error('p3：题面给的个数不对');
  if (singletDimension(6) !== six.plane || singletDimension(10) !== ten.plane) throw new Error('p3：连法和维数不一样');
  return [ten.plane, fourteen.plane];
}

// ---------------------------------------------------------------------------
// p4：力不分电荷，就是从进来的空间到出去的空间的线性规则 T 和同位旋的三个算符都能换先后。
// 把 T 的每一格当未知数，解这组方程，不用系数表。解空间一维时，两格平方之比就是机会之比。
// ---------------------------------------------------------------------------

function commutingRules(from: Spin, to: Spin): { dimension: number; rule: Matrix } {
  const [n, m] = [from.z.length, to.z.length];
  const rows: Matrix = [];
  for (const key of ['z', 'up', 'down'] as const)
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        const row = new Array<number>(m * n).fill(0);
        for (let k = 0; k < m; k++) row[k * n + j] += to[key][i][k];
        for (let k = 0; k < n; k++) row[i * n + k] -= from[key][k][j];
        rows.push(row);
      }
  const { R, pivots } = rref(rows, 1e-9);
  const free = Array.from({ length: m * n }, (_, c) => c).filter((c) => !pivots.includes(c));
  const solution = new Array<number>(m * n).fill(0);
  if (free.length > 0) {
    solution[free[0]] = 1;
    pivots.forEach((c, r) => (solution[c] = -R[r][free[0]]));
  }
  return { dimension: free.length, rule: Array.from({ length: m }, (_, i) => solution.slice(i * n, (i + 1) * n)) };
}

/** 总同位旋的平方是 T² = (升降 + 降升)/2 + z²。π 和核子里 T = 1/2 的一份用 (15/4 − T²)/3 投出来，两个核子里 T = 1 的一份用 T²/2。 */
function shares(): { ratio: number; half: number } {
  const times = (A: Matrix, B: Matrix): Matrix => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => s + x * B[k][j], 0)));
  const square = (s: Spin): Matrix => {
    const [a, b, c] = [times(s.up, s.down), times(s.down, s.up), times(s.z, s.z)];
    return a.map((row, i) => row.map((x, j) => (x + b[i][j]) / 2 + c[i][j]));
  };
  const pionNucleon = square(together(spin(2), spin(1)));
  const project = (i: number): number => (15 / 4 - pionNucleon[i][i]) / 3;
  const pair = square(together(spin(1), spin(1)));
  // 次序：π+n（氚核）是 1，π0p（氦-3）是 2；pp 是 0，np 是 2。
  return { ratio: project(1) / project(2), half: pair[2][2] / pair[0][0] };
}

function p4(): number[] {
  const [scalar, nucleon, pion] = [0, 1, 2].map(spin);
  // 核子：0 是 p（氦-3），1 是 n（氚核）。π：0、1、2 依次是 π+、π0、π-。
  // （2）p d → 核 + π，出去的编号是 2 × π + 核。
  const first = commutingRules(together(nucleon, scalar), together(pion, nucleon));
  // （3）两个核子 → d + π，进来的编号是 2 × 前一个 + 后一个。
  const second = commutingRules(together(nucleon, nucleon), together(scalar, pion));
  // （1）d d → α + π0。
  const third = commutingRules(together(scalar, scalar), together(scalar, pion));
  if (first.dimension !== 1 || second.dimension !== 1) throw new Error('p4：规则不止一个倍数');
  const tritonPlus = first.rule[2 * 0 + 1][0] ** 2;
  const heliumZero = first.rule[2 * 1 + 0][0] ** 2;
  const protonProton = second.rule[0][2 * 0 + 0] ** 2;
  const neutronProton = second.rule[1][2 * 1 + 0] ** 2;
  const none = third.rule.flat().reduce((s, x) => s + x * x, 0);
  if (third.dimension !== 0 || none !== 0) throw new Error('p4：（1）应当只有零');
  // 另一种算法：先照题意取开头的状态，用总同位旋的平方造投影，再读出各种末态占多少。
  const share = shares();
  const same = (x: number, y: number): boolean => Math.abs(x - y) < 1e-9;
  if (!same(share.ratio, tritonPlus / heliumZero) || !same(share.half, neutronProton / protonProton)) throw new Error('p4：两种算法不一样');
  return [none, tritonPlus / heliumZero, neutronProton / protonProton];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.clebsch-gordan',
  notes: {
    p1: '把两份角动量的点积写成矩阵求特征值，不同的特征值有几个，就分成几级；I 从 0 起逐个试，另核对更大的 I 也合得上。（2）真的 I 取 9/2，J 从小往大试，直到合得上的 I 只剩一个；级数另用总 z 分量的次数相减再数一遍。没有用三角形规则。',
    p2: '三份的角动量矩阵相加，解「z 分量、升、降都送成 0」的方程组，再真的对调两个因子读正负号；另在 SU(2) 上对特征标求平均，个数和正负号都一样。E 在 j = 0 到 3 里找反例。',
    p3: '把 945 种、135135 种连法全列出来，逐对查交叉；另对 6 个、10 个自旋解方程求总自旋为 0 的空间的维数，和不交叉的种数一样。',
    p4: '把散射规则的每一格当未知数，解「和同位旋三个算符换先后」的方程组，读出两格平方之比；另用总同位旋的平方造投影，读出各种末态占多少。没有查系数表。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
