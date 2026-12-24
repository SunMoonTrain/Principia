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
// p1：盘子绕竖直的轴每次多转 1 度，一直转到两圈以前，记下每一度的 3×3 矩阵（照片）和证人的迹。
// 证人用两种办法跟：（一）把转 1 度的 SU(2) 矩阵一次次乘上去；（二）从 3×3 矩阵读出两个相反的
// 四元数，每步取离前一个近的那个。两种跟法都要给出同样的迹。再在所有的成对度数里，挑第一只的迹是
// -1、第二只的迹是 1、两张照片一样、第一只不到一圈的。照片一样另用红点的位置核一遍。
// ---------------------------------------------------------------------------

function p1Angles(): number[] {
  const z: Vec = [0, 0, 1];
  const dot0: Vec = [1, 0, 0];
  const step = special([Math.cos(degree / 2), 0, 0, Math.sin(degree / 2)]);
  let U = special([1, 0, 0, 0]);
  let q: Vec = [1, 0, 0, 0];
  const states: { t: number; R: Mat; tr: number }[] = [];
  for (let t = 1; t < 720; t++) {
    U = cmatMul(step, U);
    const R = turn(z, t * degree);
    if (maxDiff(conjugation(U), R) > 1e-9) throw new Error('p1：矩阵没有跟着盘子');
    const next = quaternionOf(R);
    q = dot(next, q) < 0 ? scale(-1, next) : next;
    const tr = U[0][0][0] + U[1][1][0];
    if (Math.abs(tr - 2 * q[0]) > 1e-9) throw new Error('p1：两种跟法的迹不一样');
    states.push({ t, R, tr });
  }
  const first = states.filter((s) => s.t < 360 && Math.abs(s.tr + 1) < 1e-9);
  const second = states.filter((s) => Math.abs(s.tr - 1) < 1e-9);
  const pairs = first.flatMap((a) => second.filter((b) => maxDiff(a.R, b.R) < 1e-9).map((b) => [a, b]));
  if (pairs.length !== 1) throw new Error(`p1：合条件的有 ${pairs.length} 对`);
  const [a, b] = pairs[0];
  if (norm(matVec(a.R, dot0).map((x, i) => x - matVec(b.R, dot0)[i])) > 1e-9) throw new Error('p1：红点不在同一处');
  return [a.t, b.t];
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
    [[x, 180], [y, 180], [x, 180], [y, 180]],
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
  // 第二种办法：把每一次转动直接写成 SU(2) 的矩阵，依次左乘，看乘出来的迹是 2 还是 -2。
  options.forEach((moves, i) => {
    const product = moves.reduce((acc, [axis, angle]) => {
      const h = (angle * degree) / 2;
      return cmatMul(special([Math.cos(h), ...scale(Math.sin(h), identity(3)[axis])]), acc);
    }, special([1, 0, 0, 0]));
    if (Math.abs(product[0][0][0] + product[1][1][0] - 2 * signs[0][i]) > 1e-9) throw new Error('p2：两种办法不一样');
  });
  return signs[0].flatMap((s, i) => (s > 0 ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：两根轴夹 φ，直接乘 3×3 矩阵得一轮。五轮回到原样，就是一轮的转角是 72 或 144 度；
// 在 0 到 180 度里扫 φ、二分。再把矩阵连乘，查第一到第四轮都没回去、第五轮回去了。
// 没有掰的时候夹 90 度，也连乘一遍，应是第三轮头一次回去。
// 另用 SU(2) 的矩阵连乘五轮，查同一个夹角上乘出来是 I 或 -I。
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
  if (firstReturn(oneRound(90 * degree)) !== 3) throw new Error('p3：没掰时不是三轮');
  const found = [72, 144].flatMap((a) => rootsOf((phi) => angleOf(oneRound(phi * degree)) / degree - a, 0.01, 180));
  if (found.some((phi) => firstReturn(oneRound(phi * degree)) !== 5)) throw new Error('p3：不是第五轮头一次回去');
  const allowed = found.filter((phi) => phi <= 90);
  if (allowed.length !== 1) throw new Error(`p3：不超过 90 度的有 ${allowed.length} 个：${found.join('、')}`);
  const c = Math.SQRT1_2;
  const phi = allowed[0] * degree;
  const round = cmatMul(special([c, c * Math.cos(phi), c * Math.sin(phi), 0]), special([c, c, 0, 0]));
  let five = special([1, 0, 0, 0]);
  for (let k = 0; k < 5; k++) five = cmatMul(round, five);
  if (Math.abs(Math.abs(five[0][0][0] + five[1][1][0]) - 2) > 1e-9) throw new Error('p3：SU(2) 里五轮没有回去');
  return allowed[0];
}

// ---------------------------------------------------------------------------
// p4：每种正立体写出顶点。取一个顶点和它的两个相邻顶点，试着送到每一个顶点和它的每一对相邻顶点，
// 定下的线性变换是转动、又把顶点都送回顶点的，就算一种转法。每种转法读出两个四元数，数不同的点。
// 对照：另用两个四元数反复相乘，生成的点数应当一样；24 个点应是 ±1、±i、±j、±k 和 16 个半的；
// 正方体的 48 个点应是这 24 个，加上它们乘 (1+i)/√2。
// ---------------------------------------------------------------------------

const near = (a: Vec, b: Vec): boolean => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);
const distinct = (points: Vec[]): Vec[] => points.filter((p, i) => points.findIndex((r) => near(r, p)) === i);
const samePoints = (a: Vec[], b: Vec[]): boolean => a.length === b.length && a.every((p) => b.some((r) => near(p, r)));

/** 两个四元数相乘：借 SU(2) 的矩阵乘法，再把四个数读回来。 */
function times(p: Vec, q: Vec): Vec {
  const M = cmatMul(special(p), special(q));
  return [M[0][0][0], -M[1][0][1], M[1][0][0], -M[0][0][1]];
}

function generated(generators: Vec[]): Vec[] {
  const points: Vec[] = [[1, 0, 0, 0]];
  for (let k = 0; k < points.length; k++)
    for (const g of generators) {
      const next = times(g, points[k]);
      if (!points.some((p) => near(p, next))) points.push(next);
      if (points.length > 500) throw new Error('p4：生成的点太多');
    }
  return points;
}

function solidRotations(corners: Vec[]): Mat[] {
  const distance = (a: Vec, b: Vec): number => norm(a.map((x, i) => x - b[i]));
  const edge = Math.min(...corners.slice(1).map((c) => distance(c, corners[0])));
  const next = (c: Vec): Vec[] => corners.filter((d) => Math.abs(distance(c, d) - edge) < 1e-9);
  const [a, b] = next(corners[0]);
  const back = inverse(transpose([corners[0], a, b]));
  const out: Mat[] = [];
  for (const c of corners)
    for (const d of next(c))
      for (const e of next(c)) {
        if (d === e) continue;
        const R = matMul(transpose([c, d, e]), back);
        if (maxDiff(matMul(R, transpose(R)), identity(3)) > 1e-9 || det(R) < 0) continue;
        if (corners.every((p) => corners.some((r) => near(matVec(R, p), r)))) out.push(R);
      }
  return out;
}

function p4Counts(): number[] {
  const signs = [1, -1];
  const g = (1 + Math.sqrt(5)) / 2;
  const cube: Vec[] = signs.flatMap((x) => signs.flatMap((y) => signs.map((z) => [x, y, z])));
  const tetrahedron = cube.filter(([x, y, z]) => x * y * z > 0);
  const dodecahedron = [
    ...cube,
    ...signs.flatMap((s) => signs.flatMap((t) => [[0, s / g, t * g], [s / g, t * g, 0], [t * g, 0, s / g]])),
  ];
  const points = [tetrahedron, cube, dodecahedron].map((corners) =>
    distinct(solidRotations(corners).flatMap((R) => [quaternionOf(R), scale(-1, quaternionOf(R))])),
  );

  const half: Vec = [0.5, 0.5, 0.5, 0.5];
  const r = Math.SQRT1_2;
  const groups = [
    generated([half, [0, 1, 0, 0]]),
    generated([half, [r, r, 0, 0]]),
    generated([half, [g / 2, 1 / (2 * g), 0.5, 0]]),
  ];
  if (groups.some((G, i) => G.length !== points[i].length)) throw new Error(`p4：生成的点数是 ${groups.map((G) => G.length).join('、')}`);

  const listed: Vec[] = [];
  for (let k = 0; k < 4; k++) for (const s of signs) listed.push([0, 1, 2, 3].map((j) => (j === k ? s : 0)));
  for (let m = 0; m < 16; m++) listed.push([0, 1, 2, 3].map((j) => ((m >> j) & 1 ? 0.5 : -0.5)));
  if (!samePoints(points[0], listed)) throw new Error('p4：正四面体的 24 个点不对');
  if (!samePoints(points[1], [...listed, ...listed.map((q) => times(q, [r, r, 0, 0]))])) throw new Error('p4：48 个点不是两套拼成的');
  return points.map((p) => p.length);
}

export const verification: Verification = {
  lesson: 'math.representation-theory.so3-su2',
  notes: {
    p1: '盘子一度一度地转到两圈以前，SU(2) 的矩阵用逐步相乘、取较近的四元数两种办法跟；迹依次是 -1 和 1、3×3 矩阵一样、第一只不到一圈的，只有一对度数。',
    p2: '每种转法切成一度一步的 3×3 矩阵，每步从两个相反的四元数里取离前一个近的，走完停在 1 的解得开；换一副右手系重做一遍，再把几个 SU(2) 矩阵直接相乘对照。',
    p3: '两个 3×3 矩阵相乘得一轮，扫两轴的夹角，二分出一轮转 72 或 144 度的地方，再连乘核对第五轮才头一次回去；另用 SU(2) 矩阵连乘五轮对照。',
    p4: '由三种正立体的顶点找出全部转法，每种读出两个四元数，数不同的点；另用两个四元数反复相乘生成，点数一致。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1Angles() },
      p2: { type: 'choice', value: p2Untangles() },
      p3: { type: 'number', value: p3Angle() },
      p4: { type: 'tuple', value: p4Counts() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
