// 独立验算 math.representation-theory.lie-algebras 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.lie-algebras.ts

import { fileURLToPath } from 'node:url';
import { cross, det, dot, identity, matMul, matVec, norm, rng, rref, solve, spanDim, trace, type Mat, type Vec } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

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
// p2：三次推的量用两种办法求。一种把 e^{cX}e^{bY}e^{aX} 减去转 90° 的矩阵，从许多起点做阻尼最小二乘，
// 收敛到的都是同一组；另一种在 -4 到 4 的整数里逐组试，拿格点一步一步挪，看是不是都到了 (-y, x)。
// 维数也用两种办法：反复添对易子数到不再变大；再看迹（对易子的迹都是 0，所以至多 3 维）和 X、Y、[X,Y] 无关。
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

  // 办法一：最小二乘。
  const miss = ([a, b, c]: Vec): Vec =>
    add(matMul(expm(times(c, X)), matMul(expm(times(b, Y)), expm(times(a, X)))), [[0, -1], [1, 0]], -1).flat();
  const rnd = rng(1986);
  const found: Vec[] = [];
  for (let trial = 0; trial < 40; trial++) {
    let v: Vec = [0, 1, 2].map(() => 6 * rnd() - 3);
    let damp = 1;
    for (let step = 0; step < 300; step++) {
      const r = miss(v);
      const J = v.map((_, k) => {
        const up = miss(v.map((x, i) => x + (i === k ? 1e-6 : 0)));
        const down = miss(v.map((x, i) => x - (i === k ? 1e-6 : 0)));
        return up.map((x, i) => (x - down[i]) / 2e-6);
      }); // J[k] 是对第 k 个未知数的导数
      const A = J.map((p, i) => J.map((q, j) => dot(p, q) + (i === j ? damp : 0)));
      const delta = solve(A, J.map((p) => -dot(p, r)));
      const next = v.map((x, i) => x + delta[i]);
      if (norm(miss(next)) < norm(r)) {
        v = next;
        damp = Math.max(damp / 5, 1e-12);
      } else damp *= 4;
      if (norm(miss(v)) < 1e-11 || damp > 1e12) break;
    }
    if (norm(miss(v)) < 1e-8) found.push(v);
  }
  if (found.length < 5) throw new Error('p2：最小二乘收敛得太少');
  if (found.some((v) => norm(v.map((x, i) => x - found[0][i])) > 1e-6)) throw new Error('p2：三次推的量不唯一');

  // 办法二：整数里逐组试，拿格点挪。
  const hits: Vec[] = [];
  for (let a = -4; a <= 4; a++)
    for (let b = -4; b <= 4; b++)
      for (let c = -4; c <= 4; c++) {
        let ok = true;
        for (let x0 = -2; x0 <= 2 && ok; x0++)
          for (let y0 = -2; y0 <= 2 && ok; y0++) {
            let [x, y] = [x0, y0];
            x += a * y;
            y += b * x;
            x += c * y;
            ok = x + y0 === 0 && y === x0;
          }
        if (ok) hits.push([a, b, c]);
      }
  if (hits.length !== 1 || norm(hits[0].map((x, i) => x - found[0][i])) > 1e-6) throw new Error('p2：两种办法对不上');

  const H = bracket(X, Y);
  const dim = closureDim([X, Y]);
  if ([X, Y, H].some((M) => trace(M) !== 0) || spanDim([X, Y, H].map((M) => M.flat())) !== dim)
    throw new Error('p2：维数两种办法对不上');
  return [...hits[0], dim];
}

// ---------------------------------------------------------------------------
// p3：直接乘四个转动矩阵（机身的轴跟着转，后做的乘右边；另外也按固定的轴乘一遍），
// 取绕 z 的转角，除以 ε² 让 ε → 0，得二阶的系数；一圈就是系数乘 ε²，拿 90° 去除，得小圈的圈数。
// 大步的中间一步不套公式：从 -180° 到 180° 每 0.5° 试一个，看三步乘起来是不是绕 z 轴转 90°。
// 对照：小圈不取近似，把每步 5° 的一圈连乘下去，数到第几圈转角最接近 90°；大步按固定的轴再乘一遍。
// ---------------------------------------------------------------------------

const turnX = (t: number): Mat => [[1, 0, 0], [0, Math.cos(t), -Math.sin(t)], [0, Math.sin(t), Math.cos(t)]];
const turnY = (t: number): Mat => [[Math.cos(t), 0, Math.sin(t)], [0, 1, 0], [-Math.sin(t), 0, Math.cos(t)]];

/** 转动矢量：方向是转轴，长度是转角。 */
function rotationVector(R: Mat): Vec {
  const w = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]].map((v) => v / 2);
  const angle = Math.atan2(norm(w), (trace(R) - 1) / 2);
  return norm(w) === 0 ? [0, 0, 0] : w.map((v) => (v * angle) / norm(w));
}

function p3Ratio(): number {
  const degree = Math.PI / 180;
  const steps = (e: number): Mat[] => [turnX(e), turnY(e), turnX(-e), turnY(-e)];
  const bodyLoop = (e: number): Mat => steps(e).reduce((A, B) => matMul(A, B));
  const roomLoop = (e: number): Mat => steps(e).reduce((A, B) => matMul(B, A));
  const coefficient = (f: (e: number) => Mat): number =>
    (rotationVector(f(1e-3))[2] / 1e-6 + rotationVector(f(-1e-3))[2] / 1e-6) / 2;
  const [c, d] = [coefficient(bodyLoop), coefficient(roomLoop)];
  if (Math.abs(Math.abs(c) - 1) > 1e-5 || Math.abs(Math.abs(d) - 1) > 1e-5) throw new Error(`p3：二阶系数 ${c}、${d}`);
  const perLoop = (Math.round(Math.abs(c) * 1e4) / 1e4) * (5 * degree) ** 2; // 弧度
  const loops = (90 * degree) / perLoop;

  const one = bodyLoop(5 * degree);
  let R = identity(3);
  let best = 0;
  let gap = Infinity;
  for (let k = 1; k <= 300; k++) {
    R = matMul(R, one);
    const off = Math.abs(norm(rotationVector(R)) / degree - 90);
    if (off < gap) [gap, best] = [off, k];
  }
  if (Math.abs(best - loops) > 1) throw new Error(`p3：连乘数到 ${best} 圈，近似是 ${loops}`);

  // 大步：逐个试中间的角，三步乘起来要恰好绕 z 轴转 90°（正反都收）。
  const middle = new Set<number>();
  for (const order of ['body', 'room'])
    for (let half = -360; half <= 360; half++) {
      const three = [turnX(90 * degree), turnY((half / 2) * degree), turnX(-90 * degree)];
      const all = three.reduce((A, B) => (order === 'body' ? matMul(A, B) : matMul(B, A)));
      const v = rotationVector(all);
      if (Math.abs(v[0]) + Math.abs(v[1]) < 1e-9 && Math.abs(Math.abs(v[2]) / degree - 90) < 1e-9) middle.add(Math.abs(half / 2));
    }
  if (middle.size !== 1) throw new Error(`p3：大步中间的角有 ${middle.size} 种`);
  const bigStep = 90 + [...middle][0] + 90;
  const ratio = (loops * 20) / bigStep;
  const exact = (best * 20) / bigStep; // 不取近似，圈数取整
  if (Math.abs(exact - ratio) > 0.1) throw new Error(`p3：两种办法 ${exact}、${ratio}`);
  return ratio;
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
    [[-2, 0, 0], [0, -3, 0], [0, 0, 1]],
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
    p2: '三次推的量：从许多起点做最小二乘，都收敛到同一组；再在整数里逐组试，拿格点一步一步挪。维数：反复添对易子数到不再变大，再用迹和线性无关核一遍。',
    p3: '乘四个转动矩阵，取 z 方向转角的二阶系数（跟着机身的轴、固定的轴两种乘法只差正负），算出一圈剩多少，去除 90°，得圈数，每圈 20°。大步中间的角从 -180° 到 180° 逐个试出来。再不取近似，把每步 5° 的一圈连乘，数到转角最接近 90° 的那一圈，两种倍数相差不到 0.1。',
    p4:
      '办得到的造出实矩阵 X，核对 e^X 和分 2 到 41 步；办不到的两项连中间插一帧都不行：' +
      '一项行列式是负的，另一项和它交换的只有对角矩阵，实数的平方不会是负的。',
  },
  compute() {
    lessonChecks();
    return {
      p1: { type: 'tuple', value: p1Rates() },
      p2: { type: 'tuple', value: p2Values() },
      p3: { type: 'number', value: p3Ratio() },
      p4: { type: 'choice', value: p4Possible().flatMap((ok, i) => (ok ? [i + 1] : [])) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
