// 独立验算 math.representation-theory.characters 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.characters.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

type V = number[];
type M = number[][];
const EPS = 1e-9;
const dot = (a: V, b: V): number => a.reduce((s, x, i) => s + x * b[i], 0);
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const scale = (a: V, k: number): V => a.map((x) => x * k);
const apply = (m: M, v: V): V => m.map((r) => dot(r, v));
const transpose = (a: M): M => a[0].map((_x, j) => a.map((r) => r[j]));
const mmul = (a: M, b: M): M => a.map((r) => transpose(b).map((c) => dot(r, c)));
const eye = (n: number): M => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_x, j) => (i === j ? 1 : 0)));
const near = (a: V, b: V, eps = 1e-7): boolean => a.every((x, i) => Math.abs(x - b[i]) < eps);
const same = (a: M, b: M, eps = 1e-7): boolean => a.every((r, i) => near(r, b[i], eps));
const det3 = (a: M): number => dot(a[0], cross(a[1], a[2]));
const deg = (t: number): number => (t * 180) / Math.PI;

/** 解方阵线性方程组（列主元消元），奇异时返回 null。 */
function solve(a: M, b: V): V | null {
  const n = b.length;
  const w = a.map((r, i) => [...r, b[i]]);
  for (let j = 0; j < n; j++) {
    let p = j;
    for (let i = j; i < n; i++) if (Math.abs(w[i][j]) > Math.abs(w[p][j])) p = i;
    if (Math.abs(w[p][j]) < EPS) return null;
    [w[j], w[p]] = [w[p], w[j]];
    for (let i = 0; i < n; i++) {
      if (i === j) continue;
      const f = w[i][j] / w[j][j];
      w[i] = w[i].map((x, k) => x - f * w[j][k]);
    }
  }
  return w.map((r, i) => r[n] / r[i]);
}
function inverse(a: M): M | null {
  const cols = eye(a.length).map((e) => solve(a, e));
  return cols.some((c) => c === null) ? null : transpose(cols as M);
}

/** 可重复的伪随机数。 */
let seed = 20261225;
const random = (): number => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};

/** 转轴：叠起来解 (R−I)v=0，取两行叉积里最长的一个。 */
function axisOf(r: M): V {
  const d = r.map((row, i) => row.map((x, j) => x - (i === j ? 1 : 0)));
  const c = [cross(d[0], d[1]), cross(d[1], d[2]), cross(d[0], d[2])].sort((a, b) => dot(b, b) - dot(a, a))[0];
  return scale(c, 1 / Math.sqrt(dot(c, c)));
}
/** 转角：拿一根垂直于轴的箭头真转一次，量它偏了多少度。不用迹。 */
function angleOf(r: M): number {
  if (same(r, eye(3))) return 0;
  const n = axisOf(r);
  const u = cross(n, Math.abs(n[0]) < 0.6 ? [1, 0, 0] : [0, 1, 0]);
  return deg(Math.acos(Math.max(-1, Math.min(1, dot(u, apply(r, u)) / dot(u, u)))));
}

// ---------------------------------------------------------------------------
// p1：三个互相垂直的方向各偏 60 度，数值求出全部可能的转动，再量转角
// ---------------------------------------------------------------------------
function rotation(q: V): M {
  // 单位四元数配的转动；这里不用转角和迹的关系
  const [w, x, y, z] = q;
  return [
    [w * w + x * x - y * y - z * z, 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), w * w - x * x + y * y - z * z, 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), w * w - x * x - y * y + z * z],
  ];
}
function p1(): number {
  const residual = (q: V): V => {
    const r = rotation(q);
    return [0, 1, 2].map((i) => dot(eye(3)[i], apply(r, eye(3)[i])) - 0.5).concat(dot(q, q) - 1);
  };
  const angles: number[] = [];
  for (let trial = 0; trial < 300; trial++) {
    let q = [0, 1, 2, 3].map(() => 2 * random() - 1);
    for (let step = 0; step < 60; step++) {
      const f = residual(q);
      const jac = transpose([0, 1, 2, 3].map((k) => {
        const plus = residual(q.map((x, i) => (i === k ? x + 1e-6 : x)));
        const minus = residual(q.map((x, i) => (i === k ? x - 1e-6 : x)));
        return plus.map((x, i) => (x - minus[i]) / 2e-6);
      }));
      const d = solve(jac, f);
      if (!d) break;
      q = q.map((x, i) => x - d[i]);
    }
    if (residual(q).every((x) => Math.abs(x) < 1e-10)) angles.push(angleOf(rotation(q)));
  }
  assert(angles.length > 100, 'p1：应当真有这样的转动');
  assert(angles.every((a) => Math.abs(a - angles[0]) < 1e-6), 'p1：各种解的转角应当相同');
  return angles[0];
}

// ---------------------------------------------------------------------------
// p2：S_3 的特征标行，枚举到 4 维
// ---------------------------------------------------------------------------
function p2(): number[] {
  const rows: V[] = [[2, 0, -2], [2, 0, 2], [4, 0, 1], [3, -3, 0], [3, 2, 0]];
  // 三个不可约表示的迹直接由矩阵算：平凡、奇偶、平面上的转动和翻折
  const c = Math.cos((2 * Math.PI) / 3);
  const s = Math.sin((2 * Math.PI) / 3);
  const turn: M = [[c, -s], [s, c]];
  const flip: M = [[1, 0], [0, -1]];
  const tr = (m: M): number => m.reduce((t, r, i) => t + r[i], 0);
  const plane = [2, tr(flip), tr(turn)];
  assert(same(mmul(flip, flip), eye(2)) && same(mmul(turn, mmul(turn, turn)), eye(2)) && same(mmul(flip, mmul(turn, flip)), transpose(turn)), 'p2：平面表示的关系');
  const base = [[1, 1, 1], [1, -1, 1], plane];
  const real = new Set<string>();
  for (let a = 0; a <= 4; a++) for (let b = 0; a + b <= 4; b++) for (let d = 0; a + b + 2 * d <= 4; d++) {
    real.add([0, 1, 2].map((k) => Math.round(a * base[0][k] + b * base[1][k] + d * base[2][k])).join());
  }
  const fake = rows.flatMap((r, i) => (real.has(r.join()) ? [] : [i + 1]));
  // 办法二：不用完全可约。翻折的特征值是 ±1，转动的特征值是三次单位根，只看单个元素能排除哪几行
  const single = rows.flatMap((r, i) => {
    const flips = new Set<number>();
    const turns = new Set<number>();
    for (let p = 0; p <= r[0]; p++) {
      flips.add(2 * p - r[0]);
      // 迹是整数：两个非实的三次单位根个数相同，各 k 个
      if (2 * p <= r[0]) turns.add(r[0] - 3 * p);
    }
    return flips.has(r[1]) && turns.has(r[2]) ? [] : [i + 1];
  });
  assert(single.every((i) => fake.includes(i)), 'p2：只看单个元素排除的，应当都是编的');
  // 剩下没排除掉的：三次翻折的迹等于负的维数，翻折全是 −I，两个翻折相乘是转动，迹应是 3
  assert(fake.filter((i) => !single.includes(i)).join() === '4' && rows[3][1] === -rows[3][0] && rows[3][2] !== rows[3][0], 'p2：D 要靠两页相乘');
  return fake;
}

// ---------------------------------------------------------------------------
// 保持一组点的全部转动
// ---------------------------------------------------------------------------
function rotationsOf(points: V[]): M[] {
  let base: V[] = [];
  for (const a of points) for (const b of points) for (const c of points) if (base.length === 0 && Math.abs(det3([a, b, c])) > 1e-6) base = [a, b, c];
  const inv = inverse(transpose(base));
  if (!inv) throw new Error('自检没过：基点应当不共面');
  const out: M[] = [];
  for (const a of points) for (const b of points) for (const c of points) {
    const m = mmul(transpose([a, b, c]), inv);
    if (Math.abs(det3(m) - 1) > 1e-7 || !same(mmul(transpose(m), m), eye(3))) continue;
    if (points.every((p) => points.some((q) => near(apply(m, p), q)))) out.push(m);
  }
  return out;
}

// ---------------------------------------------------------------------------
// p3：正十二面体转 72 度的迹；黄铁矿、绿柱石转 180 度的各有几个
// ---------------------------------------------------------------------------
function p3(): number[] {
  // 办法一：在合适的砖角组下，元素都可以取 −1、0、1。枚举 3^9 个矩阵，挑行列式为 1、有限阶的
  const orders = new Set<number>();
  for (let code = 0; code < 3 ** 9; code++) {
    const e = Array.from({ length: 9 }, (_, i) => (Math.floor(code / 3 ** i) % 3) - 1);
    const a: M = [e.slice(0, 3), e.slice(3, 6), e.slice(6, 9)];
    if (det3(a) !== 1) continue;
    let p = a;
    for (let n = 1; n <= 60; n++) {
      if (same(p, eye(3))) { orders.add(n); break; }
      p = mmul(p, a);
      if (p.flat().some((x) => Math.abs(x) > 1e6)) break;
    }
  }
  const byOrder = new Set<number>();
  // n 阶的转动，转角是 360k/n 度，k 和 n 互素，折到 0 到 180 之间
  for (const n of orders) for (let k = 1; k < n; k++) {
    if ([2, 3, 5, 7].some((d) => n % d === 0 && k % d === 0)) continue;
    byOrder.add(Math.min((360 * k) / n, 360 - (360 * k) / n));
  }
  // 办法二：整数矩阵的迹是整数，而迹换基不变。扫 0 到 180 度，数转动矩阵的迹经过几个整数
  const byTrace = new Set<number>();
  for (let t = 1; t <= 1800; t++) {
    const m = rotation([Math.cos((t * Math.PI) / 3600), 0, 0, Math.sin((t * Math.PI) / 3600)]);
    const x = m[0][0] + m[1][1] + m[2][2];
    if (Math.abs(x - Math.round(x)) < 1e-9) byTrace.add(t / 10);
  }
  const list = (s: Set<number>): string => [...s].sort((a, b) => a - b).join();
  assert(list(byOrder) === '60,90,120,180' && list(byTrace) === list(byOrder), `p3：两种办法不一致 ${list(byOrder)} ${list(byTrace)}`);

  assert(!orders.has(5), 'p3：有限阶的整数矩阵里，不该有五次才复原的');

  // 第（1）问。办法一：由 20 个顶点求正十二面体的全部转动，挑出绕面心轴转 72 度的，换到一组歪的基下再加对角元
  const gold = (1 + Math.sqrt(5)) / 2;
  const signs = [1, -1];
  const corners: V[] = signs.flatMap((a) => signs.flatMap((b) => [...signs.map((c) => [a, b, c]), [0, a / gold, b * gold], [a / gold, b * gold, 0], [b * gold, 0, a / gold]]));
  const dodecahedron = rotationsOf(corners);
  assert(corners.length === 20 && dodecahedron.length === 60, 'p3：正十二面体应有 20 个顶点、60 个转动');
  const fifth = dodecahedron.filter((m) => Math.abs(angleOf(m) - 72) < 1e-4);
  assert(fifth.length === 12, 'p3：转 72 度的应有 12 个');
  const skew: M = transpose([[1, 0.2, 0], [0.3, 1.1, 0.4], [-0.5, 0.7, 0.9]]);
  const skewInverse = inverse(skew);
  if (!skewInverse) throw new Error('自检没过：歪的基应当不共面');
  const traces = fifth.map((m) => {
    const x = mmul(skewInverse, mmul(m, skew));
    return x[0][0] + x[1][1] + x[2][2];
  });
  // 办法二：转 5 次复原，所以五次幂是 I。迹等于特征值之和，三个特征值是 1 和一对共轭的五次单位根
  const cos72 = Math.cos((2 * Math.PI) / 5);
  assert(traces.every((t) => Math.abs(t - (1 + 2 * cos72)) < 1e-6 && Math.abs(t - Math.round(t)) > 0.3), 'p3：迹应当都相同，而且不是整数');

  // 第（2）问。办法一：由晶体外形的面法向、顶点直接求全部转动，逐个量角
  const normals: V[] = [];
  for (const a of [2, -2]) for (const b of [1, -1]) normals.push([a, b, 0], [0, a, b], [b, 0, a]);
  const prism: V[] = signs.flatMap((z) => Array.from({ length: 6 }, (_, k) => [Math.cos((k * Math.PI) / 3), Math.sin((k * Math.PI) / 3), 0.8 * z]));
  const counts = [normals, prism].map((points) => {
    const group = rotationsOf(points);
    const count = (d: number): number => group.filter((m) => Math.abs(angleOf(m) - d) < 1e-4).length;
    const list = [0, 60, 120, 180].map(count);
    assert(group.length === 12 && list.reduce((x, y) => x + y, 0) === 12, 'p3：应有 12 个转动，转角只有题面说的几种');
    return list;
  });
  assert(counts[0][1] === 0 && counts[1][1] === 2, 'p3：转 60 度的个数和题面不符');
  // 办法二：只用题面给的数。迹之和除以 12 是不动向量的维数，轴不止一根时是 0
  const byAverage = [0, 2].map((sixty) => {
    const fit: number[] = [];
    for (let a = 0; a <= 11 - sixty; a++) if (3 + 2 * sixty + 0 * (11 - sixty - a) - a === 0) fit.push(a);
    return fit;
  });
  assert(byAverage.every((fit, k) => fit.length === 1 && fit[0] === counts[k][3]), 'p3：第（2）问两种办法不一致');
  return [traces[0], counts[0][3], counts[1][3]];
}

// ---------------------------------------------------------------------------
// p4：g 和 g⁻¹ 的迹
// ---------------------------------------------------------------------------
function p4(): number[] {
  const f = (1 + Math.sqrt(5)) / 2;
  const ring = (n: number, z: number): V[] => Array.from({ length: n }, (_, k) => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n), z]);
  const signs = [1, -1];
  const cube = signs.flatMap((a) => signs.flatMap((b) => signs.map((c) => [a, b, c])));
  const ico = signs.flatMap((a) => signs.flatMap((b) => [[0, a, b * f], [a, b * f, 0], [b * f, 0, a]]));
  // [顶点, 轴, 一格多少度, 群的大小]；棱锥把塔尖放在 z=1，底面放在 z=−1/5
  const solids: [V[], V, number, number][] = [
    [cube.filter((v) => v[0] * v[1] * v[2] > 0), [1, 1, 1], 120, 12],
    [cube, [1, 1, 1], 120, 24],
    [ico, [0, 1, f], 72, 60],
    [[...ring(6, 0.7), ...ring(6, -0.7)], [0, 0, 1], 60, 12],
    [[...ring(5, -0.2), [0, 0, 1]], [0, 0, 1], 72, 5],
  ];
  const right: number[] = [];
  solids.forEach(([points, axis, step, size], index) => {
    const g = rotationsOf(points);
    assert(g.length === size, `p4 第 ${index + 1} 项：应有 ${size} 个转动，实得 ${g.length}`);
    const find = (m: M): number => g.findIndex((x) => same(x, m));
    const x = g.findIndex((m) => near(apply(m, axis), axis) && Math.abs(angleOf(m) - step) < 1e-4);
    const inv = find(transpose(g[x]));
    assert(x >= 0 && inv >= 0 && x !== inv, 'p4：应当找得到这一格');
    // 有 h 使 h g h⁻¹ = g⁻¹ 时，任何表示里两个的迹都相等
    const conjugate = g.some((h) => same(mmul(mmul(h, g[x]), transpose(h)), g[inv]));
    // 反过来真造一个表示：给每个元素配一个单位根，要求乘法对得上，且 g 配的数不是实数
    const table = g.map((a) => g.map((b) => find(mmul(a, b))));
    const n = Math.round(360 / step);
    let separated = false;
    const id = find(eye(3));
    const generators: number[] = [x];
    const span = (list: number[]): Set<number> => {
      const s = new Set([id]);
      for (const y of s) for (const h of list) s.add(table[y][h]);
      return s;
    };
    for (let k = 0; k < g.length; k++) if (!span(generators).has(k)) generators.push(k);
    const tryAll = (powers: number[]): void => {
      if (powers.length < generators.length) {
        for (let p = 0; p < 60; p++) tryAll([...powers, p]);
        return;
      }
      const value = new Map([[id, 0]]);
      for (const [y, v] of value) for (let j = 0; j < generators.length; j++) {
        const z = table[y][generators[j]];
        const w = (v + powers[j]) % 60;
        if (!value.has(z)) value.set(z, w);
        else if (value.get(z) !== w) return;
      }
      if ((2 * powers[0]) % 60 !== 0) separated = true;
    };
    if (generators.length <= 2) tryAll([]);
    assert(conjugate !== separated, `p4 第 ${index + 1} 项（转 ${n} 格回原处）：两种办法不一致`);
    if (separated) right.push(index + 1);
  });
  return right;
}

export const verification: Verification = {
  lesson: 'math.representation-theory.characters',
  notes: {
    p1: '用牛顿法从 300 个随机起点解「三个互相垂直的方向各偏 60 度」，得到的转动都拿一根垂直于轴的箭头实际转一次量角，转角全相同。没有用迹。',
    p2: '用三个不可约表示拼出 4 维以内的全部特征标行，对照五个选项；另用特征值只能是 ±1、三次单位根，加上两个翻折相乘是转动，逐行排除，结果相同。',
    p3: '（1）由顶点坐标求正十二面体的 60 个转动，挑出转 72 度的，换到一组歪的基下加对角元，和特征值之和 1+2cos72° 对照；另枚举元素为 −1、0、1 的整数矩阵，有限阶的只有 1、2、3、4、6 阶。（2）黄铁矿由十二个法向 (2,1,0)、绿柱石由正六棱柱的顶点，直接求出 12 个转动逐个量角；另用迹之和为 0 从题面的数解出个数。',
    p4: '由顶点坐标求出每个物体的全部转动，查 g 和逆是否共轭；不共轭的，另外真找出一个一维表示，让两者的值不同。',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'choice', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
