// 独立验算 math.representation-theory.spherical-harmonics-so3 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.spherical-harmonics-so3.ts

import { fileURLToPath } from 'node:url';
import { rref } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

type Vec = [number, number, number];
type Mat = [Vec, Vec, Vec];
type OnSphere = (p: Vec) => number;

const DEGREE = Math.PI / 180;
const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const apply = (R: Mat, p: Vec): Vec => [dot(R[0], p), dot(R[1], p), dot(R[2], p)];

function randomNumbers(start: number): () => number {
  let seed = start;
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

/** 单位四元数给出的旋转矩阵。 */
function fromQuaternion(q: number[]): Mat {
  const r = Math.hypot(...q);
  const [w, x, y, z] = q.map((t) => t / r);
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}

/** 球面上差不多均匀的 n 个点（螺旋排列）。 */
function spiralPoints(n: number): Vec[] {
  return Array.from({ length: n }, (_, k): Vec => {
    const z = 1 - (2 * k + 1) / n;
    const s = Math.sqrt(1 - z * z);
    const a = k * Math.PI * (3 - Math.sqrt(5));
    return [s * Math.cos(a), s * Math.sin(a), z];
  });
}

/** 球面上几个函数在一批点上的值排成行，求它们张成几维。 */
const rank = (rows: number[][]): number => rref(rows, 1e-7).pivots.length;

// ---------------------------------------------------------------------------
// p1：只剩 m=0 又是正的一项，就是 c·cos(离新北极的角度)，c>0，所以新北极是花样最亮的一点。
// 办法一：在球面上直接找最大值，经纬度格子一层一层加细。
// 办法二：以新北极为 z 轴搭一副坐标，看 x、y 方向上的两个系数是不是 0。
// 和罗斯那一处的夹角：先用球面三角的半正矢公式，由两处的经纬度算；
// 再以罗斯那一处为 z 轴搭坐标，由花样在那里的值和朝北、朝东的斜率算。两个数要一样。
// ---------------------------------------------------------------------------

const GAUSS: Vec = [89.0, -178.7, 925.8];
const ROSS = [70.1, -96.8];

function p1(): number[] {
  const at = (lat: number, lon: number): Vec => [
    Math.cos(lat * DEGREE) * Math.cos(lon * DEGREE),
    Math.cos(lat * DEGREE) * Math.sin(lon * DEGREE),
    Math.sin(lat * DEGREE),
  ];
  let best = [0, 180];
  let step = 5;
  let reach = [90, 180];
  while (step > 1e-7) {
    let top = -Infinity;
    let next = best;
    for (let a = -reach[0]; a <= reach[0]; a += step)
      for (let b = -reach[1]; b <= reach[1]; b += step) {
        const lat = Math.max(-90, Math.min(90, best[0] + a));
        const value = dot(GAUSS, at(lat, best[1] + b));
        if (value > top) [top, next] = [value, [lat, best[1] + b]];
      }
    best = next;
    reach = [3 * step, 3 * step];
    step /= 4;
  }
  const [lat, lon] = best;
  const east: Vec = [-Math.sin(lon * DEGREE), Math.cos(lon * DEGREE), 0];
  const south = at(lat - 90, lon);
  if (Math.abs(dot(GAUSS, east)) > 1e-3 || Math.abs(dot(GAUSS, south)) > 1e-3 || dot(GAUSS, at(lat, lon)) <= 0) throw new Error('p1：还剩别的系数');

  const half = (d: number): number => Math.sin((d * DEGREE) / 2) ** 2;
  const apart = (2 * Math.asin(Math.sqrt(half(lat - ROSS[0]) + Math.cos(lat * DEGREE) * Math.cos(ROSS[0] * DEGREE) * half(lon - ROSS[1])))) / DEGREE;
  const h = 1e-4;
  const value = (a: number, b: number): number => dot(GAUSS, at(ROSS[0] + a, ROSS[1] + b));
  const north = (value(h, 0) - value(-h, 0)) / (2 * h * DEGREE);
  const eastward = (value(0, h) - value(0, -h)) / (2 * h * DEGREE * Math.cos(ROSS[0] * DEGREE));
  const again = Math.atan2(Math.hypot(north, eastward), value(0, 0)) / DEGREE;
  if (Math.abs(apart - again) > 1e-5) throw new Error('p1：两种办法算出的夹角不一样');
  return [lat, apart];
}

// ---------------------------------------------------------------------------
// p2：随机取 60 个转动，把转过的花样在 90 个点上的值排成行，它们张成一个空间；
// 60 远多于维数，再多取 40 个维数不变，就是全部方向张成的空间。
// 把要拼的花样添进去，维数不变就拼得出。
// ---------------------------------------------------------------------------

const P5: OnSphere = ([, , z]) => (63 * z ** 5 - 70 * z ** 3 + 15 * z) / 8;
const CASES: [OnSphere, OnSphere][] = [
  [([, , z]) => 5 * z ** 3 - 3 * z, ([, , z]) => z],
  [([x, y]) => x * y, ([, , z]) => z * z],
  [([, , z]) => z ** 3, ([, , z]) => z],
  [([x, y]) => x ** 5 - 10 * x ** 3 * y ** 2 + 5 * x * y ** 4, P5],
  [([, , z]) => z ** 4, ([, , z]) => z ** 3],
];

function p2(): number[] {
  const random = randomNumbers(20260117);
  const rotations = Array.from({ length: 100 }, () => fromQuaternion([0, 1, 2, 3].map(() => random() + random() + random() - 1.5)));
  const points = spiralPoints(90);
  return CASES.flatMap(([pattern, target], i) => {
    const rows = rotations.map((R) => points.map((p) => pattern(apply(R, p))));
    const d = rank(rows.slice(0, 60));
    if (rank(rows) !== d || d > 40) throw new Error('p2：转动取得不够多');
    return rank([...rows.slice(0, 60), points.map(target)]) === d ? [i + 1] : [];
  });
}

// ---------------------------------------------------------------------------
// p3：磁场取 z 轴。直接让连线绕轴转，等分一圈求平均，不用球谐函数的加法公式。
// 对好几条随手取的连线各算一次，要一齐变号的那个角才算数；再二分。
// 两层转子：小转子快得多，两个转角各自均匀，所以是对两个角的二重平均。
// ---------------------------------------------------------------------------

const P2 = (x: number): number => (3 * x * x - 1) / 2;
const P4 = (x: number): number => (35 * x ** 4 - 30 * x * x + 3) / 8;

const tilt = (a: number, [x, y, z]: Vec): Vec => [Math.cos(a) * x + Math.sin(a) * z, y, -Math.sin(a) * x + Math.cos(a) * z];
const spin = (a: number, [x, y, z]: Vec): Vec => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y, z];
const LINKS: Vec[] = [
  [0, 0, 1],
  [0.6, 0, 0.8],
  [0.48, 0.64, 0.6],
  [1, 0, 0],
];
const TURNS = Array.from({ length: 16 }, (_, k) => (2 * Math.PI * k) / 16);
const mean = (xs: number[]): number => xs.reduce((s, x) => s + x, 0) / xs.length;

const single = (P: (x: number) => number, axis: number, link: Vec): number => mean(TURNS.map((t) => P(tilt(axis, spin(t, link))[2])));
const double = (P: (x: number) => number, outer: number, inner: number, link: Vec): number =>
  mean(TURNS.flatMap((s) => TURNS.map((t) => P(tilt(outer, spin(s, tilt(inner, spin(t, link))))[2]))));

/** 0 到 90 度里，所有连线的平均一齐为 0 的角。 */
function commonZeros(f: (angle: number, link: Vec) => number): number[] {
  const found: number[] = [];
  for (let d = 0; d < 90; d++) {
    let [lo, hi] = [d * DEGREE, (d + 1) * DEGREE];
    if (f(lo, LINKS[0]) * f(hi, LINKS[0]) > 0) continue;
    for (let k = 0; k < 60; k++) {
      const mid = (lo + hi) / 2;
      if (f(lo, LINKS[0]) * f(mid, LINKS[0]) > 0) lo = mid;
      else hi = mid;
    }
    if (LINKS.every((link) => Math.abs(f(lo, link)) < 1e-12)) found.push(lo);
  }
  return found;
}

function p3(): number[] {
  const outer = commonZeros((a, link) => single(P2, a, link));
  if (outer.length !== 1) throw new Error('p3：第一个角不止一个');
  if (LINKS.every((link) => Math.abs(single(P4, outer[0], link)) < 1e-3)) throw new Error('p3：第二层转子没有必要');
  const inner = commonZeros((a, link) => double(P4, outer[0], a, link));
  if (inner.length !== 2) throw new Error('p3：第二个角不是两个');
  if (LINKS.some((link) => Math.abs(double(P2, outer[0], inner[0], link)) > 1e-12)) throw new Error('p3：第一项又冒出来了');
  return [outer[0] / DEGREE, inner[0] / DEGREE];
}

// ---------------------------------------------------------------------------
// p4：24 个旋转写成带正负号的置换矩阵。对次数不超过 d 的全部单项式求平均，得到球面上
// 所有转不动的花样；再连镜子一起（48 个）求平均。两个空间一样大时，花样照镜子不变，不合要求。
// 第一个不一样大的次数是候选；再取那里多出来的花样 q，在全部转动里搜
// 「转过的 q」和「镜像」最多能多像，确认永远到不了完全重合。
// ---------------------------------------------------------------------------

function signedPermutations(): Mat[] {
  const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const signs = [0, 1, 2, 3, 4, 5, 6, 7].map((b) => [b & 1 ? -1 : 1, b & 2 ? -1 : 1, b & 4 ? -1 : 1]);
  const row = (at: number, s: number): Vec => [at === 0 ? s : 0, at === 1 ? s : 0, at === 2 ? s : 0];
  return orders.flatMap((o) => signs.map((s): Mat => [row(o[0], s[0]), row(o[1], s[1]), row(o[2], s[2])]));
}

const determinant = ([a, b, c]: Mat): number =>
  a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);

const averaged = (group: Mat[], f: OnSphere): OnSphere => (p) => mean(group.map((R) => f(apply(R, p))));

function p4(): number {
  const all = signedPermutations();
  const rotations = all.filter((R) => determinant(R) > 0);
  // 核对题面给的个数：迹是 1 + 2cos(转角)。
  const count = (trace: number): number => rotations.filter((R) => R[0][0] + R[1][1] + R[2][2] === trace).length;
  if ([rotations.length, count(3), count(1), count(-1), count(0)].join() !== '24,1,6,9,8') throw new Error('p4：转角的个数和题面不一样');
  const points = spiralPoints(130).map(([x, y, z]) => apply(fromQuaternion([1, 0.3, -0.7, 0.45]), [x, y, z]));
  const monomials = (d: number): OnSphere[] => {
    const out: OnSphere[] = [];
    for (let i = 0; i <= d; i++) for (let j = 0; i + j <= d; j++) for (let k = 0; i + j + k <= d; k++) out.push(([x, y, z]) => x ** i * y ** j * z ** k);
    return out;
  };
  const dimension = (group: Mat[], d: number): number => rank(monomials(d).map((f) => points.map(averaged(group, f))));
  let degree = 0;
  while (dimension(rotations, degree) === dimension(all, degree)) if (++degree > 15) throw new Error('p4：没有找到');

  // 多出来的花样：旋转平均减去连镜子的平均，取第一个不恒为 0 的。
  const extra = monomials(degree)
    .map((f): OnSphere => (p) => averaged(rotations, f)(p) - averaged(all, f)(p))
    .find((g) => points.some((p) => Math.abs(g(p)) > 1e-6));
  if (!extra) throw new Error('p4：没有多出来的花样');
  // 多出来的花样照镜子变号。先列成单项式再搜，免得每次都求 24 个的平均。
  const mirror: Mat = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
  if (points.some((p) => Math.abs(extra(p) + extra(apply(mirror, p))) > 1e-12)) throw new Error('p4：镜像不是变号');
  const product: OnSphere = ([x, y, z]) => x * y * z * (x * x - y * y) * (y * y - z * z) * (z * z - x * x);
  const top = points.reduce((a, b) => (Math.abs(product(b)) > Math.abs(product(a)) ? b : a));
  const scale = extra(top) / product(top);
  if (points.some((p) => Math.abs(extra(p) - scale * product(p)) > 1e-10)) throw new Error('p4：多出来的不是那个九次式');
  const grid = spiralPoints(400);
  const own = grid.map(product);
  const size = own.reduce((s, x) => s + x * x, 0);
  const likeness = (q: number[]): number => {
    const R = fromQuaternion(q);
    return grid.reduce((s, p, i) => s - own[i] * product(apply(R, p)), 0) / size;
  };
  const random = randomNumbers(20260118);
  let highest = -1;
  for (let start = 0; start < 3000; start++) {
    let q = [0, 1, 2, 3].map(() => random() + random() + random() - 1.5);
    let value = likeness(q);
    if (value < 0.3) continue;
    for (let step = 0.1; step > 1e-4; step /= 2)
      for (let k = 0; k < 12; k++) {
        const next = q.map((x) => x + step * (random() - 0.5));
        const v = likeness(next);
        if (v > value) [q, value] = [next, v];
      }
    highest = Math.max(highest, value);
  }
  if (process.argv.includes('--show')) console.log(`p4：镜像转过以后最多像到 ${highest.toFixed(4)}（1 才是重合）`);
  if (highest > 0.95) throw new Error('p4：镜像转得回来');
  return degree;
}

export const verification: Verification = {
  lesson: 'math.representation-theory.spherical-harmonics-so3',
  notes: {
    p1: '新北极是花样最大的一点：在经纬度格子上一层层加细，直接找最大值；再换到新轴的坐标里看另外两个系数是 0。和罗斯那一处的夹角，由两处的经纬度用半正矢公式算，再由花样在那里的值和斜率另算一遍。',
    p2: '随机取 60 个转动，把转过的花样在 90 个点上的值排成行求秩，再把目标添进去看秩变不变；多取 40 个转动，秩不变。没有用不可约。',
    p3: '让连线真的绕轴转，等分一圈求平均，对四条连线同时求零点；两层转子对两个转角求二重平均。没有用平均等于乘积的公式。',
    p4: '24 个旋转（和连镜子的 48 个）各对全部单项式求平均、求秩，找第一个不一样大的次数；再在随机的转动里爬坡，确认那个九次花样转过以后到不了自己的镜像。没有用特征标。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
