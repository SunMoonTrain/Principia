// 独立验算 math.representation-theory.lie-algebras 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.lie-algebras.ts

import { fileURLToPath } from 'node:url';
import { cross, det, dot, identity, matMul, matVec, norm, rng, rref, spanDim, trace, type Mat, type Vec } from './math.linear-algebra._la.ts';
import { rootsOf, runVerification, type Verification } from './lib.ts';

const add = (A: Mat, B: Mat, c = 1): Mat => A.map((r, i) => r.map((x, j) => x + c * B[i][j]));
const times = (c: number, A: Mat): Mat => A.map((r) => r.map((x) => c * x));
const bracket = (A: Mat, B: Mat): Mat => add(matMul(A, B), matMul(B, A), -1);
const maxDiff = (A: Mat, B: Mat): number => Math.max(...A.flatMap((r, i) => r.map((x, j) => Math.abs(x - B[i][j]))));

/** 矩阵指数：先除以 2^k 缩小，级数加 24 项，再平方 k 次。 */
function expm(A: Mat): Mat {
  const size = Math.max(...A.map((r) => r.reduce((s, x) => s + Math.abs(x), 0)));
  const k = Math.max(0, Math.ceil(Math.log2(Math.max(size, 1e-300))) + 2);
  const B = times(2 ** -k, A);
  let term = identity(A.length);
  let sum = identity(A.length);
  for (let m = 1; m <= 24; m++) {
    term = times(1 / m, matMul(term, B));
    sum = add(sum, term);
  }
  for (let i = 0; i < k; i++) sum = matMul(sum, sum);
  return sum;
}

/** 解空间的一组基：线性方程组 rows·x = 0。 */
function nullspace(rows: Mat): Vec[] {
  const n = rows[0].length;
  const { R, pivots } = rref(rows);
  const free = Array.from({ length: n }, (_, j) => j).filter((j) => !pivots.includes(j));
  return free.map((f) => {
    const v: Vec = Array.from({ length: n }, () => 0);
    v[f] = 1;
    pivots.forEach((p, i) => (v[p] = -R[i][f]));
    return v;
  });
}

// ---------------------------------------------------------------------------
// p1：九个未知数的线性方程组。平方和对每种颜色不变，在 t=0 处求导是 c·Xc = 0；
// 对 c = e_i、e_i+e_j 写出来就够。灰色不变是 X(1,1,1)=0。再加「第一列的绿 = 1」。
// 解出后拿 e^{tX} 在几个 t 上回验两条不变，并用差分取纯红的起步速度。
// ---------------------------------------------------------------------------

function p1Rates(): number[] {
  const rows: Mat = []; // 未知数 x[3i+j] = X_ij，最后一列是右边的负数
  const quadratic = (c: Vec): Vec => [...Array.from({ length: 9 }, (_, k) => c[Math.floor(k / 3)] * c[k % 3]), 0];
  for (let i = 0; i < 3; i++)
    for (let j = i; j < 3; j++) rows.push(quadratic([0, 1, 2].map((k) => (k === i ? 1 : 0) + (k === j && j !== i ? 1 : 0))));
  for (let i = 0; i < 3; i++) rows.push(Array.from({ length: 10 }, (_, k) => (k < 9 && Math.floor(k / 3) === i ? 1 : 0)));
  rows.push(Array.from({ length: 10 }, (_, k) => (k === 3 ? 1 : k === 9 ? -1 : 0)));
  const sol = nullspace(rows);
  if (sol.length !== 1 || Math.abs(sol[0][9]) < 1e-9) throw new Error('p1：X 没有唯一定下来');
  const x = sol[0].slice(0, 9).map((v) => v / sol[0][9]);
  const X: Mat = [x.slice(0, 3), x.slice(3, 6), x.slice(6, 9)];
  for (const t of [-2.3, 0.4, 1, 5]) {
    const E = expm(times(t, X));
    if (norm(matVec(E, [1, 1, 1]).map((v) => v - 1)) > 1e-10) throw new Error('p1：灰色变了');
    for (const c of [[1, 0, 0], [0.2, 0.7, 0.4], [-1, 3, 0.5]])
      if (Math.abs(norm(matVec(E, c)) - norm(c)) > 1e-10) throw new Error('p1：平方和变了');
  }
  const h = 1e-5;
  const rate = matVec(expm(times(h, X)), [1, 0, 0]).map((v, i) => (v - matVec(expm(times(-h, X)), [1, 0, 0])[i]) / (2 * h));
  if (Math.abs(rate[1] - 1) > 1e-8) throw new Error('p1：绿的变化率应是 1');
  return [rate[0], rate[2]].map((v) => Math.round(v * 1e6) / 1e6 + 0);
}

// ---------------------------------------------------------------------------
// p2：乘出对易子；从 {X, Y} 起反复添对易子，直到张成的空间不再变大，数维数。
// 顺带核题面：左右推、上下推、左右推，确实能凑出一个转动。
// ---------------------------------------------------------------------------

function closureDim(start: Mat[]): number {
  let list = [...start];
  for (;;) {
    const before = spanDim(list.map((M) => M.flat()));
    const more = list.flatMap((A) => list.map((B) => bracket(A, B)));
    const next: Mat[] = [];
    for (const M of [...list, ...more]) if (spanDim([...next, M].map((N) => N.flat())) > next.length) next.push(M);
    if (next.length === before) return before;
    list = next;
  }
}

function p2Values(): number[] {
  const X: Mat = [[0, 1], [0, 0]];
  const Y: Mat = [[0, 0], [1, 0]];
  for (const angle of [0.3, 1, -2]) {
    const s = -Math.tan(angle / 2);
    const turned = matMul(expm(times(s, X)), matMul(expm(times(Math.sin(angle), Y)), expm(times(s, X))));
    if (maxDiff(turned, [[Math.cos(angle), -Math.sin(angle)], [Math.sin(angle), Math.cos(angle)]]) > 1e-10)
      throw new Error('p2：三次推凑不出转动');
  }
  return [...bracket(X, Y)[0], closureDim([X, Y])];
}

// ---------------------------------------------------------------------------
// p3：直接乘四个转动矩阵（机身的轴跟着转，后做的乘右边；另外也按固定的轴乘一遍），
// 取绕 z 的转角，除以 ε² 让 ε → 0，得二阶的系数；再令它乘 ε² 等于 1°。
// 对照：不取近似，解「合成转动的转角恰好是 1°」和「转动矢量的 z 分量恰好是 1°」。
// ---------------------------------------------------------------------------

const turnX = (t: number): Mat => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]];
const turnY = (t: number): Mat => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]];

/** 转动矢量：方向是转轴，长度是转角。 */
function rotationVector(R: Mat): Vec {
  const w = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]].map((v) => v / 2);
  const angle = Math.atan2(norm(w), (trace(R) - 1) / 2);
  return norm(w) === 0 ? [0, 0, 0] : w.map((v) => (v * angle) / norm(w));
}

function p3Angle(): number {
  const degree = Math.PI / 180;
  const bodyAxes = (e: number): Vec => rotationVector([turnX(e), turnY(e), turnX(-e), turnY(-e)].reduce((A, B) => matMul(A, B)));
  const roomAxes = (e: number): Vec => rotationVector([turnX(e), turnY(e), turnX(-e), turnY(-e)].reduce((A, B) => matMul(B, A)));
  const coefficient = (f: (e: number) => Vec): number => (f(1e-3)[2] / 1e-6 + f(-1e-3)[2] / 1e-6) / 2;
  const [c, d] = [coefficient(bodyAxes), coefficient(roomAxes)];
  if (Math.abs(Math.abs(c) - 1) > 1e-5 || Math.abs(Math.abs(d) - 1) > 1e-5) throw new Error(`p3：二阶系数 ${c}、${d}`);
  const eps = Math.sqrt(degree / Math.round(Math.abs(c) * 1e4) * 1e4) / degree;
  for (const exact of [
    rootsOf((e) => norm(bodyAxes(e)) - degree, 0.05, 0.3)[0],
    rootsOf((e) => bodyAxes(e)[2] - degree, 0.05, 0.3)[0],
  ])
    if (Math.abs(exact / degree - eps) > 0.05) throw new Error(`p3：精确解 ${exact / degree} 离近似值太远`);
  return eps;
}

// ---------------------------------------------------------------------------
// p4：办得到的，造一个实矩阵 X，核对 e^X 就是最后一帧，再核对插 1 到 40 帧时每帧同一个实变换。
// 办不到的，查「只插一帧」：实矩阵 S 要满足 S² = M。S 必和 M 交换，
// 把和 M 交换的矩阵全体解出来看；再用行列式，det S² = (det S)² ≥ 0。
// 所以「每个帧数各自找得到变换」和「一条连续的 e^{tX}」两种读法，五项判法相同。
// ---------------------------------------------------------------------------

function p4Possible(): boolean[] {
  const last: Mat[] = [
    [[-2, 0, 0], [0, -2, 0], [0, 0, 0.25]],
    [[-2, 0, 0], [0, -0.5, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]],
    [[1, 1, 0], [0, 1, 0], [0, 0, 1]],
    [[-1, 0, 0], [0, -1, 0], [0, 0, -1]],
  ];
  const c = (2 * Math.PI) / 3 / Math.sqrt(3); // 绕 (1,1,1) 转 120°
  const generators: (Mat | null)[] = [
    [[Math.LN2, -Math.PI, 0], [Math.PI, Math.LN2, 0], [0, 0, -2 * Math.LN2]],
    null,
    [[0, -c, c], [c, 0, -c], [-c, c, 0]],
    [[0, 1, 0], [0, 0, 0], [0, 0, 0]],
    null,
  ];
  return last.map((M, k) => {
    const X = generators[k];
    if (X) {
      if (maxDiff(expm(X), M) > 1e-10) throw new Error(`p4：第 ${k + 1} 项的指数不对`);
      for (let n = 2; n <= 41; n++) {
        const step = expm(times(1 / n, X));
        let P = identity(3);
        for (let i = 0; i < n; i++) P = matMul(P, step);
        if (maxDiff(P, M) > 1e-9) throw new Error(`p4：第 ${k + 1} 项分 ${n} 步走不到`);
      }
      return true;
    }
    if (det(M) < 0) return false; // (det S)² 不会是负的
    // 和 M 交换的 S：九个未知数的齐次方程 SM − MS = 0。
    const rows: Mat = [];
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const row: Vec = Array.from({ length: 9 }, () => 0);
        for (let m = 0; m < 3; m++) {
          row[3 * i + m] += M[m][j];
          row[3 * m + j] -= M[i][m];
        }
        rows.push(row);
      }
    const commuting = nullspace(rows);
    const diagonalOnly = commuting.every((v) => v.every((x, idx) => idx % 4 === 0 || Math.abs(x) < 1e-12));
    if (!diagonalOnly) throw new Error(`p4：第 ${k + 1} 项和 M 交换的不只是对角矩阵`);
    // S 是实对角矩阵，S² 的对角元不小于 0，M 却有负的对角元。
    if (!M.some((r, i) => r[i] < 0)) throw new Error(`p4：第 ${k + 1} 项判不出来`);
    return false;
  });
}

// 讲解里几处当已知用的式子，拿随机矩阵查一遍：对易子的向量写法、雅可比恒等式、BCH 的三次项。
function lessonChecks(): void {
  const rnd = rng(20261225);
  const draw = (n: number, s: number): Mat => Array.from({ length: n }, () => Array.from({ length: n }, () => s * (2 * rnd() - 1)));
  const hat = (v: Vec): Mat => [[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]];
  for (let trial = 0; trial < 20; trial++) {
    const [u, v] = [0, 1].map(() => [0, 1, 2].map(() => 2 * rnd() - 1));
    if (maxDiff(bracket(hat(u), hat(v)), hat(cross(u, v))) > 1e-12) throw new Error('对易子和叉积对不上');
    if (Math.abs(dot(cross(u, v), u)) > 1e-12) throw new Error('叉积不垂直');
    const [X, Y, Z] = [draw(4, 1), draw(4, 1), draw(4, 1)];
    const jacobi = add(add(bracket(X, bracket(Y, Z)), bracket(Y, bracket(Z, X))), bracket(Z, bracket(X, Y)));
    if (maxDiff(jacobi, times(0, X)) > 1e-12) throw new Error('雅可比恒等式');
    const miss = (s: number): number => {
      const [A, B] = [times(s, X), times(s, Y)];
      const C = bracket(A, B);
      const cubic = add(bracket(A, bracket(A, B)), bracket(B, bracket(B, A)));
      return maxDiff(matMul(expm(A), expm(B)), expm(add(add(add(A, B), C, 1 / 2), cubic, 1 / 12)));
    };
    const ratio = miss(0.02) / miss(0.01); // 差从四次项起，缩小一半应剩十六分之一左右
    if (ratio < 11 || ratio > 21) throw new Error(`BCH 的余项不是四次：${ratio}`);
  }
}

export const verification: Verification = {
  lesson: 'math.representation-theory.lie-algebras',
  notes: {
    p1: '把两条「不变」写成关于 X 九个元素的线性方程组，加上绿的变化率 1，解唯一；在几个 t 上回验 e^{tX}，差分取纯红的起步速度。',
    p2: '乘出对易子，再从 X、Y 起反复添对易子，直到张成的空间不再变大，数维数；三次推能凑出转动也核过。',
    p3: '乘四个转动矩阵，取 z 方向转角的二阶系数（跟着机身的轴、固定的轴两种乘法只差正负），令它乘 ε² 等于 1°；不取近似的解相差不到 0.05°。',
    p4:
      '办得到的造出实矩阵 X，核对 e^X 和分 2 到 41 步；办不到的两项连中间插一帧都不行：' +
      '一项行列式是负的，另一项和它交换的只有对角矩阵，实数的平方不会是负的。',
  },
  compute() {
    lessonChecks();
    return {
      p1: { type: 'tuple', value: p1Rates() },
      p2: { type: 'tuple', value: p2Values() },
      p3: { type: 'number', value: p3Angle() },
      p4: { type: 'choice', value: p4Possible().flatMap((ok, i) => (ok ? [i + 1] : [])) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
