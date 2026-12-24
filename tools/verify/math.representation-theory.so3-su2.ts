// 独立验算 math.representation-theory.so3-su2 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.so3-su2.ts

import { fileURLToPath } from 'node:url';
import { cconjT, cmatMul, cross, det, dot, identity, inverse, matMul, matVec, norm, rng, scale, trace, transpose, type CMat, type Mat, type Vec } from './math.linear-algebra._la.ts';
import { rootsOf, runVerification, type Verification } from './lib.ts';

const degree = Math.PI / 180;
const maxDiff = (A: Mat, B: Mat): number => Math.max(...A.flatMap((r, i) => r.map((x, j) => Math.abs(x - B[i][j]))));

/** 绕单位矢量 n 照右手转 t：直接拆成平行、垂直两部分去转，不经过 SU(2)。 */
function turn(n: Vec, t: number): Mat {
  const columns = identity(3).map((e) => {
    const along = scale(dot(e, n), n);
    const across = e.map((x, i) => x - along[i]);
    const side = cross(n, e);
    return along.map((x, i) => x + Math.cos(t) * across[i] + Math.sin(t) * side[i]);
  });
  return transpose(columns);
}

/** 转动的角，0 到 π。 */
function angleOf(R: Mat): number {
  const w = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]];
  return Math.atan2(norm(w) / 2, (trace(R) - 1) / 2);
}

const unitVector = (rnd: () => number): Vec => {
  for (;;) {
    const v = [0, 1, 2].map(() => 2 * rnd() - 1);
    if (norm(v) > 0.1 && norm(v) < 1) return scale(1 / norm(v), v);
  }
};

/** 四个实数 (x0, x1, x2, x3) 写成 2×2 的复矩阵；行列式是平方和。 */
const special = ([a, b, c, d]: Vec): CMat => [[[a, -d], [-c, -b]], [[c, -b], [a, d]]];
/** 把空间的点写成厄米矩阵，两边乘 U 和 U 的共轭转置，再读回一个点。 */
function conjugation(U: CMat): Mat {
  const columns = identity(3).map(([x, y, z]) => {
    const H: CMat = [[[z, 0], [x, -y]], [[x, y], [-z, 0]]];
    const K = cmatMul(cmatMul(U, H), cconjT(U));
    if (Math.abs(K[0][0][0] + K[1][1][0]) > 1e-12 || Math.abs(K[0][0][1]) > 1e-12) throw new Error('读不回一个点');
    return [K[1][0][0], K[1][0][1], K[0][0][0]];
  });
  return transpose(columns);
}

// ---------------------------------------------------------------------------
// p1：迹是 2x0。随便取三十个方向补足另外三个数，造出 SU(2) 的矩阵，
// 每个都真的去转空间，从 3×3 矩阵上量转角（0 到 180 度，就是最少要转的度数）。
// ---------------------------------------------------------------------------

function p1Angle(): number {
  const rnd = rng(1843);
  const x0 = -0.5176 / 2;
  const angles = Array.from({ length: 30 }, () => {
    const n = unitVector(rnd);
    const U = special([x0, ...scale(Math.sqrt(1 - x0 * x0), n)]);
    if (Math.abs(U[0][0][0] + U[1][1][0] + 0.5176) > 1e-12) throw new Error('p1：迹不对');
    const R = conjugation(U);
    if (maxDiff(matMul(R, transpose(R)), identity(3)) > 1e-12 || Math.abs(det(R) - 1) > 1e-12) throw new Error('p1：不是转动');
    return angleOf(R) / degree;
  });
  if (Math.max(...angles) - Math.min(...angles) > 1e-9) throw new Error('p1：转角和转轴有关');
  return angles[0];
}

// ---------------------------------------------------------------------------
// p2：把每种转法切成小步，得到一串 3×3 的转动矩阵。每个矩阵有两个相反的四元数，
// 从 1 出发，每一步取离前一个近的那个；走完看停在 1 还是 -1。停在 1 的解得开。
// 对照：三根轴互换、换成随便一副右手系，结果应当不变。
// ---------------------------------------------------------------------------

/** 从转动矩阵读出两个四元数中的一个：先取绝对值最大的分量，免得除以很小的数。 */
function quaternionOf(R: Mat): Vec {
  const t = trace(R);
  const squares = [1 + t, 1 + 2 * R[0][0] - t, 1 + 2 * R[1][1] - t, 1 + 2 * R[2][2] - t].map((x) => x / 4);
  const k = squares.indexOf(Math.max(...squares));
  const products = [
    [squares[0], (R[2][1] - R[1][2]) / 4, (R[0][2] - R[2][0]) / 4, (R[1][0] - R[0][1]) / 4],
    [(R[2][1] - R[1][2]) / 4, squares[1], (R[0][1] + R[1][0]) / 4, (R[0][2] + R[2][0]) / 4],
    [(R[0][2] - R[2][0]) / 4, (R[0][1] + R[1][0]) / 4, squares[2], (R[1][2] + R[2][1]) / 4],
    [(R[1][0] - R[0][1]) / 4, (R[0][2] + R[2][0]) / 4, (R[1][2] + R[2][1]) / 4, squares[3]],
  ];
  return scale(1 / Math.sqrt(squares[k]), products[k]);
}

/** 依次照 [第几根轴, 转多少度] 转，轴在屋里不动；返回沿途接下来的四元数最后停在 +1 还是 -1。 */
function endSign(moves: [number, number][], frame: Vec[]): number {
  let R = identity(3);
  let q: Vec = [1, 0, 0, 0];
  for (const [axis, angle] of moves) {
    const start = R;
    const steps = Math.abs(angle); // 每步 1 度
    for (let k = 1; k <= steps; k++) {
      R = matMul(turn(frame[axis], ((angle * k) / steps) * degree), start);
      const next = quaternionOf(R);
      q = dot(next, q) < 0 ? scale(-1, next) : next;
    }
  }
  if (maxDiff(R, identity(3)) > 1e-12) throw new Error('p2：没有回到开始的朝向');
  if (Math.abs(Math.abs(q[0]) - 1) > 1e-9) throw new Error('p2：四元数没有停在 1 或 -1');
  return Math.sign(q[0]);
}

function p2Untangles(): number[] {
  const [x, y, z] = [0, 1, 2];
  const options: [number, number][][] = [
    [[x, 180], [y, 180], [x, -180], [y, -180]],
    [[x, 360], [y, 360]],
    [[z, 180], [y, 180], [x, 180]],
    [[x, 180], [y, 180], [z, 180]],
    [[x, 180], [y, 360], [x, 180]],
  ];
  const rnd = rng(1935);
  const u = unitVector(rnd);
  const w0 = cross(u, unitVector(rnd));
  const w = scale(1 / norm(w0), w0);
  const frames = [identity(3), [u, w, cross(u, w)]];
  const signs = frames.map((frame) => options.map((moves) => endSign(moves, frame)));
  if (signs[0].some((s, i) => s !== signs[1][i])) throw new Error('p2：换一副右手系，结果变了');
  // 夹在两头的对照：同一根轴转一圈解不开，转两圈解得开。
  if (endSign([[z, 360]], frames[1]) !== -1 || endSign([[z, 720]], frames[1]) !== 1) throw new Error('p2：对照不对');
  return signs[0].flatMap((s, i) => (s > 0 ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：两根轴夹 φ，直接乘 3×3 矩阵得一轮。五轮回到原样，就是一轮的转角是 72 或 144 度；
// 在 0 到 180 度里扫 φ、二分。再把矩阵连乘，查第一到第四轮都没回去、第五轮回去了。
// 图纸上的 90 度也连乘一遍，应是第三轮头一次回去。
// ---------------------------------------------------------------------------

const oneRound = (phi: number): Mat => matMul(turn([Math.cos(phi), Math.sin(phi), 0], 90 * degree), turn([1, 0, 0], 90 * degree));

function firstReturn(M: Mat): number {
  let P = M;
  for (let k = 1; k <= 60; k++) {
    if (maxDiff(P, identity(3)) < 1e-9) return k;
    P = matMul(P, M);
  }
  return Infinity;
}

function p3Angle(): number {
  if (firstReturn(oneRound(90 * degree)) !== 3) throw new Error('p3：图纸上不是三轮');
  const found = [72, 144].flatMap((a) => rootsOf((phi) => angleOf(oneRound(phi * degree)) / degree - a, 0.01, 180));
  if (found.some((phi) => firstReturn(oneRound(phi * degree)) !== 5)) throw new Error('p3：不是第五轮头一次回去');
  const allowed = found.filter((phi) => phi <= 90);
  if (allowed.length !== 1) throw new Error(`p3：不超过 90 度的有 ${allowed.length} 个：${found.join('、')}`);
  return allowed[0];
}

// ---------------------------------------------------------------------------
// p4：24 个顶点逐个去转空间，3×3 矩阵两两比，数不同的；转 180 度的就是平方为单位阵、自己不是的。
// 对照：正四面体四个顶点取 (1,1,1) 等，逐个查这些转动是不是都把它转回原地，
// 再把四个顶点的 24 种排列逐个试，数出来的转动个数应当一样。
// ---------------------------------------------------------------------------

function p4Counts(): number[] {
  const vertices: Vec[] = [];
  for (let k = 0; k < 4; k++) for (const s of [1, -1]) vertices.push([0, 1, 2, 3].map((j) => (j === k ? s : 0)));
  for (let m = 0; m < 16; m++) vertices.push([0, 1, 2, 3].map((j) => ((m >> j) & 1 ? 0.5 : -0.5)));
  if (vertices.length !== 24) throw new Error('p4：顶点不是 24 个');
  const turns: Mat[] = [];
  for (const v of vertices) {
    const R = conjugation(special(v));
    if (turns.every((T) => maxDiff(T, R) > 1e-9)) turns.push(R);
  }
  const half = turns.filter((R) => maxDiff(R, identity(3)) > 1e-9 && maxDiff(matMul(R, R), identity(3)) < 1e-9);

  const corners: Vec[] = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
  const at = (p: Vec): number => corners.findIndex((c) => norm(c.map((x, i) => x - p[i])) < 1e-9);
  if (turns.some((R) => corners.some((c) => at(matVec(R, c)) < 0))) throw new Error('p4：有的转动不保正四面体');
  let symmetries = 0;
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 4; b++)
      for (let c = 0; c < 4; c++) {
        if (a === b || b === c || a === c) continue;
        // 前三个顶点线性无关，它们的去处定下一个线性变换。
        const A = matMul(transpose([corners[a], corners[b], corners[c]]), inverse(transpose(corners.slice(0, 3))));
        if (maxDiff(matMul(A, transpose(A)), identity(3)) < 1e-9 && det(A) > 0) symmetries++;
      }
  if (symmetries !== turns.length) throw new Error(`p4：正四面体的转动有 ${symmetries} 个`);
  return [turns.length, half.length];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.so3-su2',
  notes: {
    p1: '取三十个随机的转轴，各造一个迹为 -0.5176 的 SU(2) 矩阵，真的去转空间，从 3×3 矩阵上量出 0 到 180 度的转角；四舍五入是 150。',
    p2: '每种转法切成一度一步的 3×3 矩阵，每步从两个相反的四元数里取离前一个近的，走完停在 1 的解得开；换一副右手系重做一遍。',
    p3: '两个 3×3 矩阵相乘得一轮，扫两轴的夹角，二分出一轮转 72 或 144 度的地方，再连乘核对第五轮才头一次回去。',
    p4: '24 个四元数逐个化成 3×3 矩阵，两两比较数不同的，再数平方为单位阵的；另把正四面体四个顶点的排列逐个试，转动个数一致。',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1Angle() },
      p2: { type: 'choice', value: p2Untangles() },
      p3: { type: 'number', value: p3Angle() },
      p4: { type: 'tuple', value: p4Counts() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
