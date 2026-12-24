// 独立验算 math.representation-theory.schur-lemma 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.schur-lemma.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

type V3 = readonly [number, number, number];
type Mat = number[][];
const mmul = (a: Mat, b: Mat): Mat => a.map((r) => b[0].map((_x, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
const transpose = (a: Mat): Mat => a[0].map((_x, j) => a.map((r) => r[j]));
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const n = Math.hypot(...a);
  return [a[0] / n, a[1] / n, a[2] / n];
};
const same = (a: Mat, b: Mat, eps = 1e-9): boolean => a.every((r, i) => r.every((x, j) => Math.abs(x - b[i][j]) < eps));

/** 固定种子的伪随机数，结果可重复。 */
function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

// ---------------------------------------------------------------------------
// p1：石英垂直于主轴的那片，和三种晶体的三片
// ---------------------------------------------------------------------------
/** 绕过原点的轴转 deg 度。 */
function rotation(axis: V3, deg: number): Mat {
  const [x, y, z] = unit(axis);
  const t = (deg * Math.PI) / 180;
  const [c, s] = [Math.cos(t), Math.sin(t)];
  const d = 1 - c;
  return [
    [c + x * x * d, x * y * d - z * s, x * z * d + y * s],
    [y * x * d + z * s, c + y * y * d, y * z * d - x * s],
    [z * x * d - y * s, z * y * d + x * s, c + z * z * d],
  ];
}
function generate(gens: Mat[]): Mat[] {
  const group: Mat[] = [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]];
  for (let i = 0; i < group.length; i++)
    for (const g of gens) {
      const next = mmul(g, group[i]);
      if (!group.some((h) => same(h, next))) group.push(next);
      assert(group.length <= 48, 'p1 的群没有封闭');
    }
  return group;
}
/**
 * 两面不散热的薄片：沿法向的热流是 0，沿法向的温度梯度随之定下来。
 * 直接解「热流没有法向分量」，返回片子里「梯度 → 热流」的 2 阶矩阵。
 */
function sheet(k: Mat, normal: V3): Mat {
  const n = unit(normal);
  const u = unit(Math.abs(n[0]) < 0.8 ? cross(n, [1, 0, 0]) : cross(n, [0, 1, 0]));
  const v = cross(n, u);
  const form = (a: V3, b: V3): number => dot(a, [dot(k[0] as unknown as V3, b), dot(k[1] as unknown as V3, b), dot(k[2] as unknown as V3, b)]);
  const basis = [u, v];
  return basis.map((a) => basis.map((b) => form(a, b) - (form(a, n) * form(n, b)) / form(n, n)));
}
/** 蜡的边界在片子里最远处是最近处的几倍：等温线是 q⁻¹ 定的椭圆，轴长之比是特征值之比的平方根。反对称的一份不影响等温线。 */
function stretch(q: Mat): number {
  const [a, b, d] = [q[0][0], (q[0][1] + q[1][0]) / 2, q[1][1]];
  const r = Math.hypot((a - d) / 2, b);
  return Math.sqrt(((a + d) / 2 + r) / ((a + d) / 2 - r));
}
/** 换先后的条件写成 9 个未知数的一次方程，返回解空间的一组基（3 阶矩阵）。 */
function commutant(gens: Mat[]): Mat[] {
  const rows: number[][] = [];
  for (const g of gens)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const row = Array.from({ length: 9 }, () => 0);
        for (let k = 0; k < 3; k++) {
          row[3 * k + j] += g[i][k];
          row[3 * i + k] -= g[k][j];
        }
        rows.push(row);
      }
  const pivots: number[] = [];
  let r = 0;
  for (let c = 0; c < 9 && r < rows.length; c++) {
    let p = r;
    for (let i = r; i < rows.length; i++) if (Math.abs(rows[i][c]) > Math.abs(rows[p][c])) p = i;
    if (Math.abs(rows[p][c]) < 1e-9) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    const lead = rows[r][c];
    rows[r] = rows[r].map((e) => e / lead);
    for (let i = 0; i < rows.length; i++) {
      const f = rows[i][c];
      if (i !== r && f !== 0) rows[i] = rows[i].map((e, k) => e - f * rows[r][k]);
    }
    pivots.push(c);
    r++;
  }
  return Array.from({ length: 9 }, (_x, c) => c).filter((c) => !pivots.includes(c)).map((free) => {
    const v = Array.from({ length: 9 }, () => 0);
    v[free] = 1;
    pivots.forEach((c, i) => { v[c] = -rows[i][free]; });
    return [v.slice(0, 3), v.slice(3, 6), v.slice(6, 9)];
  });
}
function p1(): number[] {
  const x: V3 = [1, 0, 0];
  const y: V3 = [0, 1, 0];
  const z: V3 = [0, 0, 1];
  const tilt = (n: V3, axis: V3, deg: number): V3 => {
    const m = rotation(axis, deg);
    return [dot(m[0] as unknown as V3, n), dot(m[1] as unknown as V3, n), dot(m[2] as unknown as V3, n)];
  };
  const oblique = [x, y, z].map((n) => tilt(tilt(n, [1, 2, 3], 37), [2, -1, 1], 71));
  const crystals: { gens: Mat[]; order: number; triples: V3[][] }[] = [
    { gens: [rotation(z, 90), rotation(x, 90)], order: 24, triples: [[x, y, z], oblique] }, // 食盐
    { gens: [rotation(z, 120), rotation(x, 180)], order: 6, triples: [0, 17, 45].map((t) => [tilt(x, z, t), tilt(y, z, t), z]) }, // 石英
    { gens: [rotation(z, 180), rotation(x, 180)], order: 4, triples: [[x, y, z], oblique] }, // 文石
  ];
  const rnd = random(20261225);
  // 办法一：随机的正定矩阵按群平均。办法二：直接解换先后的方程组，取解空间里正定的随机组合。
  const byAverage = (gens: Mat[], order: number): Mat => {
    const group = generate(gens);
    assert(group.length === order, `p1 的转动应有 ${order} 个，算出 ${group.length}`);
    const b: Mat = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => rnd() - 0.5));
    const pos = mmul(b, transpose(b)).map((r, a) => r.map((e, j) => e + (a === j ? 0.1 : 0)));
    const k: Mat = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (const g of group)
      mmul(mmul(g, pos), transpose(g)).forEach((r, a) => r.forEach((e, j) => { k[a][j] += e / group.length; }));
    return k;
  };
  const bySolving = (gens: Mat[]): Mat => {
    const k: Mat = [[5, 0, 0], [0, 5, 0], [0, 0, 5]];
    for (const m of commutant(gens)) {
      const w = rnd() - 0.5;
      m.forEach((r, a) => r.forEach((e, j) => { k[a][j] += w * e; }));
    }
    return k;
  };
  const answers = [byAverage, bySolving].map((make) => {
    let widest = 0;
    let out = 0;
    crystals.forEach(({ gens, order, triples }, i) => {
      let allEllipses = false;
      for (let trial = 0; trial < 40; trial++) {
        const k = make(gens, order);
        if (i === 1) widest = Math.max(widest, stretch(sheet(k, z)));
        for (const t of triples) if (t.every((n) => stretch(sheet(k, n)) > 1 + 1e-6)) allEllipses = true;
      }
      if (!allEllipses) out++;
    });
    return [Number(widest.toFixed(6)), out];
  });
  assert(answers[0].every((v, i) => v === answers[1][i]), 'p1 两种办法不一致');
  return answers[0];
}

// ---------------------------------------------------------------------------
// p2：3×3、5×5 的权重表，和转 90°、照镜子换先后
// ---------------------------------------------------------------------------
function rank(rows: number[][]): number {
  const w = rows.map((r) => [...r]);
  let rk = 0;
  for (let j = 0; j < (w[0]?.length ?? 0) && rk < w.length; j++) {
    let p = rk;
    for (let i = rk; i < w.length; i++) if (Math.abs(w[i][j]) > Math.abs(w[p][j])) p = i;
    if (Math.abs(w[p][j]) < 1e-9) continue;
    [w[rk], w[p]] = [w[p], w[rk]];
    for (let i = rk + 1; i < w.length; i++) {
      const f = w[i][j] / w[rk][j];
      if (f !== 0) w[i] = w[i].map((e, k) => e - f * w[rk][k]);
    }
    rk++;
  }
  return rk;
}
/** 办法一：逐格试照片，列方程，数自由的权重。m 是表的边长。 */
function byPhotos(m: number): number[] {
  const half = (m - 1) / 2;
  const cells = m * m;
  // 用小照片直接试：只有一个亮点、别处全黑的 H×W 照片，亮点取遍每一格。滤镜和转、照镜子都是线性的，够了。
  const [H, W] = [6, 7];
  type Photo = Map<string, number>;
  const key = (r: number, c: number): string => `${r},${c}`;
  /** 滤镜的结果，每个像素写成各个权重的一次式：只有一个亮点时就是「用到第几个权重」，用不到记 −1。 */
  const filter = (lit: [number, number], h: number, w: number): Photo => {
    const out: Photo = new Map();
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        const [dr, dc] = [lit[0] - r + half, lit[1] - c + half];
        out.set(key(r, c), dr >= 0 && dr < m && dc >= 0 && dc < m ? m * dr + dc : -1);
      }
    return out;
  };
  // 顺时针转 90°：h×w 的照片变成 w×h，(r, c) 到 (c, h−1−r)；左右照镜子：(r, c) 到 (r, w−1−c)
  const turn = (r: number, c: number, h: number, _w: number): [number, number] => [c, h - 1 - r];
  const mirror = (r: number, c: number, _h: number, w: number): [number, number] => [r, w - 1 - c];
  const equations = (move: typeof turn, swap: boolean): number[][] => {
    const eqs: number[][] = [];
    for (let a = 0; a < H; a++)
      for (let b = 0; b < W; b++) {
        const first = filter([a, b], H, W); // 先滤镜，再移动
        const then = filter(move(a, b, H, W), swap ? W : H, swap ? H : W); // 先移动，再滤镜
        for (let r = 0; r < H; r++)
          for (let c = 0; c < W; c++) {
            const i = first.get(key(r, c)) ?? -1;
            const [r2, c2] = move(r, c, H, W);
            const j = then.get(key(r2, c2)) ?? -1;
            if (i === j) continue;
            const row = Array.from({ length: cells }, () => 0);
            if (i >= 0) row[i] += 1;
            if (j >= 0) row[j] -= 1;
            eqs.push(row);
          }
      }
    return eqs;
  };
  const turned = equations(turn, true);
  const both = [...turned, ...equations(mirror, false)];
  return [cells - rank(turned), cells - rank(both)];
}
/** 办法二：表上的格子，转 90°、照镜子能互相到的归一组，数组数。 */
function byOrbits(m: number): number[] {
  const turn = (r: number, c: number): number => m * c + (m - 1 - r);
  const mirror = (r: number, c: number): number => m * r + (m - 1 - c);
  return [[turn], [turn, mirror]].map((moves) => {
    const seen = new Set<number>();
    let groups = 0;
    for (let start = 0; start < m * m; start++) {
      if (seen.has(start)) continue;
      groups++;
      const todo = [start];
      while (todo.length > 0) {
        const at = todo.pop() as number;
        if (seen.has(at)) continue;
        seen.add(at);
        for (const move of moves) todo.push(move(Math.floor(at / m), at % m));
      }
    }
    return groups;
  });
}
function p2(): number[] {
  const photos = [3, 5].flatMap(byPhotos);
  const orbits = [3, 5].flatMap(byOrbits);
  assert(photos.every((v, i) => v === orbits[i]), 'p2 两种办法不一致');
  return photos;
}

// ---------------------------------------------------------------------------
// p3：30 格的条纹，换成 5 格的平均
// ---------------------------------------------------------------------------
function p3(): number[] {
  const n = 30;
  let flat = 0;
  let flipped = 0;
  for (let k = 1; k <= 15; k++) {
    const before = Array.from({ length: n }, (_x, j) => Math.cos((2 * Math.PI * ((k * j) % n)) / n));
    const after = before.map((_x, j) => [-2, -1, 0, 1, 2].reduce((s, d) => s + before[(j + d + n) % n], 0) / 5);
    const sign = (v: number): number => (Math.abs(v) < 1e-9 ? 0 : Math.sign(v));
    if (after.every((v) => sign(v) === 0)) flat++;
    // 照题面的定义逐格看：亮的变暗、暗的变亮
    if (before.every((v, j) => sign(v) === 0 || sign(after[j]) === -sign(v))) flipped++;
  }
  return [flat, flipped];
}

// ---------------------------------------------------------------------------
// p4：末位 1、3、7、9 的能乘的标法
// ---------------------------------------------------------------------------
type C = readonly [number, number];
const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cdiv = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const cabs = (a: C): number => Math.hypot(a[0], a[1]);
function solve(a: C[][], b: C[]): C[] {
  const w = a.map((r, i) => [...r, b[i]]);
  const n = w.length;
  for (let j = 0; j < n; j++) {
    let p = j;
    for (let i = j; i < n; i++) if (cabs(w[i][j]) > cabs(w[p][j])) p = i;
    assert(cabs(w[p][j]) > 1e-9, 'p4 的方程组应当有唯一解');
    [w[j], w[p]] = [w[p], w[j]];
    for (let i = 0; i < n; i++) {
      if (i === j) continue;
      const f = cdiv(w[i][j], w[j][j]);
      w[i] = w[i].map((e, k) => cadd(e, cmul([-1, 0], cmul(f, w[j][k]))));
    }
  }
  return w.map((r, i) => cdiv(r[n], r[i]));
}
function p4(): number[] {
  const digits = [1, 3, 7, 9];
  // 每个末位乘自己四次，末位都回到 1，所以标的数的四次方是 1，候选只有 1、i、−1、−i。4^4 种逐个试。
  for (const d of digits) assert(d ** 4 % 10 === 1, 'p4 四次方末位应是 1');
  const roots: C[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const labels: C[][] = [];
  for (let s = 0; s < 256; s++) {
    const mark = digits.map((_d, i) => roots[(s >> (2 * i)) & 3]);
    const at = (d: number): C => mark[digits.indexOf(d)];
    const ok = digits.every((a) =>
      digits.every((b) => cabs(cadd(at((a * b) % 10), cmul([-1, 0], cmul(at(a), at(b))))) < 1e-12));
    if (ok) labels.push(mark);
  }
  assert(labels.length === 4, `p4 能乘的标法应有 4 种，算出 ${labels.length}`);
  const coef = solve(
    digits.map((_d, row) => labels.map((m) => m[row])),
    digits.map((d): C => [d === 7 ? 1 : 0, 0]),
  );
  const which = labels.findIndex((m) => cabs(cadd(m[1], [0, -1])) < 1e-12);
  const real = labels.filter((m) => m.every((v) => Math.abs(v[1]) < 1e-12));
  const stuck = digits.filter((d, i) => d !== 7 && real.every((m) => cabs(cadd(m[i], cmul([-1, 0], m[2]))) < 1e-12));
  assert(stuck.length === 1, 'p4 分不开的末位应当恰好一个');
  return [coef[which][0], coef[which][1], stuck[0]];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.schur-lemma',
  notes: {
    p1: '由题面的转动生成群，把随机的正定导热矩阵按群平均；另一种办法直接解换先后的方程组。都解「薄片法向热流为 0」得到片内的矩阵，算最远与最近之比，再看三片能不能同时是椭圆',
    p2: '3×3、5×5 各拿只有一个亮点的 6×7 照片逐格试，列出权重要满足的全部一次方程，格数减去秩；另一种办法数格子在转动、照镜子下分成几组',
    p3: '30 格逐个 k 直接平均，照题面的定义逐格比亮暗',
    p4: '枚举 4^4 种标法挑出能乘的，解 4 元复系数方程组；再在实数的标法里找和 7 标数总相同的末位',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
