// 独立验算 math.representation-theory.character-tables 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.character-tables.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

// ---------------------------------------------------------------------------
// 置换群：置换写成数组，第 i 格是 i 的去处
// ---------------------------------------------------------------------------
type Perm = readonly number[];
const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const invert = (a: Perm): Perm => {
  const r: number[] = a.map(() => 0);
  a.forEach((x, i) => { r[x] = i; });
  return r;
};
const identity = (n: number): Perm => Array.from({ length: n }, (_, i) => i);
const pkey = (a: Perm): string => a.join();

/** 由几个置换生成的群；超过 limit 个元素就放弃，返回 null。 */
function closure(gens: readonly Perm[], n: number, limit: number): Perm[] | null {
  const list: Perm[] = [identity(n)];
  const seen = new Set([pkey(list[0])]);
  for (let i = 0; i < list.length; i++) for (const g of gens) {
    const next = compose(g, list[i]);
    const k = pkey(next);
    if (seen.has(k)) continue;
    if (list.length >= limit) return null;
    seen.add(k);
    list.push(next);
  }
  return list;
}

function group(gens: readonly Perm[], n: number, limit: number): Perm[] {
  const g = closure(gens, n, limit);
  assert(g !== null, '置换群比预想的大');
  return g ?? [];
}

/** 各共轭类的大小。 */
function classSizes(g: readonly Perm[]): number[] {
  const done = new Set<string>();
  const sizes: number[] = [];
  for (const x of g) {
    if (done.has(pkey(x))) continue;
    const cls = new Set(g.map((t) => pkey(compose(compose(t, x), invert(t)))));
    cls.forEach((k) => done.add(k));
    sizes.push(cls.size);
  }
  return sizes.sort((a, b) => a - b);
}

/** 换位子生成的子群有几个元素。gens 是 g 的生成元；换位子取遍「任意元素和生成元」就够。 */
function derivedOrder(g: readonly Perm[], gens: readonly Perm[], n: number): number {
  let sub: Perm[] = [identity(n)];
  let inside = new Set(sub.map(pkey));
  const used: Perm[] = [];
  for (const a of g) for (const b of gens) {
    const c = compose(compose(a, b), compose(invert(a), invert(b)));
    if (inside.has(pkey(c))) continue;
    used.push(c);
    sub = group(used, n, g.length);
    inside = new Set(sub.map(pkey));
  }
  return sub.length;
}

const centerOrder = (g: readonly Perm[]): number => g.filter((z) => g.every((x) => pkey(compose(x, z)) === pkey(compose(z, x)))).length;

// ---------------------------------------------------------------------------
// p1：表头没有印。把每一格的正负号翻一次，看哪一次能让表合得上，再读出那一列的类有几个元素
// ---------------------------------------------------------------------------
function p1(): number[] {
  const table = [
    [1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, -1, -1],
    [1, -1, -1, 1, 1, -1],
    [1, -1, -1, 1, -1, 1],
    [2, -2, 1, 1, 0, 0],
    [2, 2, -1, -1, 0, 0],
  ];
  // 办法一：只看列。两列相乘，不同的列要是 0。类的大小不用知道。
  const dot = (t: number[][], j: number, k: number): number => t.reduce((s, r) => s + r[j] * r[k], 0);
  const colsOk = (t: number[][]): boolean => t.every((_r, j) => t.every((_q, k) => j === k || dot(t, j, k) === 0));
  // 办法二：只看行。类的大小当未知数，枚举加起来是 12、又整除 12、第一类是 1 的正整数组，要行行正交。
  const order = table.reduce((s, r) => s + r[0] * r[0], 0);
  const divisors = Array.from({ length: order }, (_, i) => i + 1).filter((d) => order % d === 0);
  const sizeChoices: number[][] = [];
  const extend = (head: number[], left: number): void => {
    if (head.length === 6) { if (left === 0) sizeChoices.push(head); return; }
    for (const d of divisors) if (d <= left) extend([...head, d], left - d);
  };
  extend([1], order - 1);
  const rowsOk = (t: number[][], sizes: readonly number[]): boolean => t.every((r, i) => t.every((q, k) => r.reduce((s, x, j) => s + sizes[j] * x * q[j], 0) === (i === k ? order : 0)));
  assert(!colsOk(table) && !sizeChoices.some((c) => rowsOk(table, c)), 'p1：印出来的表不该合得上');
  const hits: number[][] = [];
  let recovered: number[] = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    if (table[i][j] <= 0 || j === 0) continue; // 漏了负号，印着的是正数；第一列是维数，不会是负数
    const t = table.map((r) => [...r]);
    t[i][j] = -t[i][j];
    const fits = sizeChoices.filter((c) => rowsOk(t, c));
    assert(fits.length > 0 === colsOk(t), 'p1：横着查和竖着查应当一致');
    if (fits.length === 0) continue;
    assert(fits.length === 1 && fits[0][j] === order / dot(t, j, j), 'p1：类的大小两种算法应当一致，而且唯一');
    hits.push([i + 1, j + 1, fits[0][j]]);
    recovered = fits[0];
  }
  assert(hits.length === 1, 'p1：改法应当只有一处');
  // 真有这样的群：六边形的 12 个对称，类的大小正是 1、1、2、2、3、3
  const hex = group([[1, 2, 3, 4, 5, 0], [0, 5, 4, 3, 2, 1]], 6, 12);
  assert(classSizes(hex).join() === [...recovered].sort((a, b) => a - b).join(), 'p1：六边形对称的类');
  return hits[0];
}

// ---------------------------------------------------------------------------
// p2：给洗法配数。用生成元和关系，把每条关系取成整数方程，数解的个数
// ---------------------------------------------------------------------------
/** 有限生成交换群的元素个数：关系矩阵做整数行列消去，对角元相乘。 */
function abelianOrder(relations: readonly number[][], generators: number): number {
  const m = relations.map((r) => [...r]);
  let product = 1;
  for (let c = 0; c < generators; c++) {
    for (;;) {
      let pr = -1;
      let pc = -1;
      for (let i = c; i < m.length; i++) for (let j = c; j < generators; j++) {
        if (m[i][j] !== 0 && (pr < 0 || Math.abs(m[i][j]) < Math.abs(m[pr][pc]))) [pr, pc] = [i, j];
      }
      assert(pr >= 0, 'p2：交换化应当有限');
      [m[c], m[pr]] = [m[pr], m[c]];
      for (const r of m) [r[c], r[pc]] = [r[pc], r[c]];
      let clean = true;
      for (let i = c + 1; i < m.length; i++) {
        const f = Math.round(m[i][c] / m[c][c]);
        if (f !== 0) for (let j = c; j < generators; j++) m[i][j] -= f * m[c][j];
        if (m[i][c] !== 0) clean = false;
      }
      for (let j = c + 1; j < generators; j++) {
        const f = Math.round(m[c][j] / m[c][c]);
        if (f !== 0) for (let i = c; i < m.length; i++) m[i][j] -= f * m[i][c];
        if (m[c][j] !== 0) clean = false;
      }
      if (clean) break;
    }
    product *= Math.abs(m[c][c]);
  }
  return product;
}

/** S_n：相邻两张对调作生成元。s²=1，相邻的 (st)³=1，不相邻的 (st)²=1。 */
function symmetricRelations(n: number): number[][] {
  const g = n - 1;
  const row = (entries: [number, number][]): number[] => {
    const r = Array.from({ length: g }, () => 0);
    for (const [i, x] of entries) r[i] += x;
    return r;
  };
  const rel: number[][] = [];
  for (let i = 0; i < g; i++) {
    rel.push(row([[i, 2]]));
    for (let j = i + 1; j < g; j++) rel.push(row(j === i + 1 ? [[i, 3], [j, 3]] : [[i, 2], [j, 2]]));
  }
  return rel;
}

/** A_n：x_i = (i, n−1, n)，i=1,…,n−2。x³=1，(x_i x_j)²=1（Carmichael 的写法）。 */
function alternatingRelations(n: number): number[][] {
  const g = n - 2;
  const rel: number[][] = [];
  for (let i = 0; i < g; i++) {
    rel.push(Array.from({ length: g }, (_, k) => (k === i ? 3 : 0)));
    for (let j = i + 1; j < g; j++) rel.push(Array.from({ length: g }, (_, k) => (k === i || k === j ? 2 : 0)));
  }
  return rel;
}

function p2(): number[] {
  // 小的牌数直接造群，数「全群除以换位子生成的子群」，核对关系的写法
  for (let n = 3; n <= 7; n++) {
    const swaps = Array.from({ length: n - 1 }, (_, i) => identity(n).map((x) => (x === i ? i + 1 : x === i + 1 ? i : x)));
    const threes = Array.from({ length: n - 2 }, (_, i) => identity(n).map((x) => (x === i ? n - 2 : x === n - 2 ? n - 1 : x === n - 1 ? i : x)));
    const all = group(swaps, n, 5040);
    const even = group(threes, n, 2520);
    assert(all.length === 2 * even.length, 'p2：偶数次对调的占一半');
    assert(all.length / derivedOrder(all, swaps, n) === abelianOrder(symmetricRelations(n), n - 1), `p2：S_${n} 两种算法不一致`);
    if (n >= 4) assert(even.length / derivedOrder(even, threes, n) === abelianOrder(alternatingRelations(n), n - 2), `p2：A_${n} 两种算法不一致`);
  }
  assert(abelianOrder(alternatingRelations(4), 2) === 3, 'p2：四样东西应有三种');
  // （3）头一次只剩一种的牌数；到 7 张为止，上面已用直接造群核对过
  let first = 4;
  while (abelianOrder(alternatingRelations(first), first - 2) !== 1) first++;
  assert(first <= 7, 'p2：头一次只剩一种，应当落在直接造群核对过的范围里');
  return [abelianOrder(symmetricRelations(52), 51), abelianOrder(alternatingRelations(52), 50), first];
}

// ---------------------------------------------------------------------------
// p3：一行 3, 0, 0, α, ᾱ
// ---------------------------------------------------------------------------
function p3(): number[] {
  const re = -1 / 2;
  const square = re * re + 7 / 4; // |α|²
  const found: number[][] = [];
  // 五类的大小 1, p, q, a, b。和平凡那一行垂直，自己乘自己等于群的大小。
  for (let a = 1; a <= 100; a++) for (let b = 1; b <= 100; b++) {
    if (a !== b) continue; // 虚部 (a−b)·√7/2 要抵消
    if (Math.abs(3 + (a + b) * re) > 1e-9) continue;
    const order = Math.round(9 + (a + b) * square);
    for (let p = 1; p < order; p++) {
      const q = order - 1 - a - b - p;
      if (q < p) continue;
      if ([p, q, a, b].every((c) => order % c === 0)) found.push([order, p, q, a, b]);
    }
  }
  assert(found.every((f) => f[0] === 21), 'p3：群的大小应当唯一');
  // 造出来：x → 2^k x + t (mod 7)
  const gens: Perm[] = [identity(7).map((x) => (x + 1) % 7), identity(7).map((x) => (2 * x) % 7)];
  const g = group(gens, 7, 42);
  assert(g.length === 21 && classSizes(g).join() === '1,3,3,7,7', 'p3：21 个元素、五类');
  // 迹为 α 的那一行确实属于它：由 7 次单位根的三项和
  const w = (k: number): [number, number] => [Math.cos((2 * Math.PI * k) / 7), Math.sin((2 * Math.PI * k) / 7)];
  const sum = [1, 2, 4].map(w).reduce(([x, y], [u, v]) => [x + u, y + v], [0, 0]);
  assert(Math.abs(sum[0] - re) < 1e-12 && Math.abs(sum[1] - Math.sqrt(7) / 2) < 1e-12, 'p3：α 是三个 7 次单位根之和');
  // 21 个元素的群：7 阶子群只有一个，3 阶元在上面乘 1、2 或 4。乘 1 时交换，有 21 类；乘 2、乘 4 互为逆，是同一个群。
  return [found[0][0], centerOrder(g), derivedOrder(g, gens, 7)];
}

// ---------------------------------------------------------------------------
// p4：42 个元素、四类的那张表。补第四行，再数有几个群
// ---------------------------------------------------------------------------
function p4(): number[] {
  // 题面的前提：1 拆成四个单位分数，最大的分母是 42，只有 2、3、7、42 这一组取到
  const splits: number[][] = [];
  for (let a = 2; a <= 4; a++) for (let b = a; b <= 12; b++) for (let c = b; c <= 200; c++) {
    const rest = a * b * c - b * c - a * c - a * b; // 1/n = rest/(abc)
    if (rest > 0 && (a * b * c) % rest === 0 && (a * b * c) / rest >= c) splits.push([a, b, c, (a * b * c) / rest]);
  }
  const top = Math.max(...splits.map((x) => x[3]));
  assert(top === 42 && splits.filter((x) => x[3] === 42).map((x) => x.join()).join(';') === '2,3,7,42', 'p4：最大的分母');

  const sizes = [1, 6, 14, 21];
  const known = [[1, 1, 1, 1], [1, 1, 1, -1], [2, 2, -1, 0]];
  // 办法一：整数枚举第四行，要和前三行垂直、自己和自己是 42、第一格是正的
  const rows: number[][] = [];
  for (let d = 1; d <= 6; d++) for (let x = -d; x <= d; x++) for (let y = -d; y <= d; y++) for (let z = -d; z <= d; z++) {
    const r = [d, x, y, z];
    const dot = (q: readonly number[]): number => r.reduce((s, v, j) => s + sizes[j] * v * q[j], 0);
    if (known.every((q) => dot(q) === 0) && dot(r) === 42) rows.push(r);
  }
  assert(rows.length === 1, 'p4：第四行应当唯一');
  // 办法二：竖着补
  const d = Math.sqrt(42 - known.reduce((s, r) => s + r[0] * r[0], 0));
  const byColumns = [d, ...[1, 2, 3].map((j) => -known.reduce((s, r) => s + r[0] * r[j], 0) / d + 0)];
  assert(byColumns.join() === rows[0].join(), 'p4：横着补和竖着补应当一致');
  const full = [...known, rows[0]];
  assert(sizes.every((c, j) => sizes.every((_e, k) => full.reduce((s, r) => s + r[j] * r[k], 0) === (j === k ? 42 / c : 0))), 'p4：列的正交');

  // 数群，办法一：42 个元素的群，西罗 7 子群只有一个（个数除以 7 余 1、又整除 6），
  // 商群 6 个元素，和 7 互素，所以群是 Z_7 和 6 个元素的群 H 的半直积。
  // H 是 Z_6 或 S_3，由乘 1..6 的同态给出。逐个造出来，数共轭类。
  const h: Record<string, Perm[]> = {
    Z6: group([[1, 2, 3, 4, 5, 0]], 6, 6),
    S3: group([[1, 2, 0], [1, 0, 2]], 3, 6),
  };
  let count = 0;
  let made = 0;
  for (const H of Object.values(h)) {
    const index = new Map(H.map((x, i) => [pkey(x), i]));
    const times = H.map((x) => H.map((y) => index.get(pkey(compose(x, y))) ?? -1));
    for (let code = 0; code < 6 ** 6; code++) {
      const act = H.map((_x, i) => (Math.floor(code / 6 ** i) % 6) + 1);
      if (!times.every((row, i) => row.every((k, j) => act[k] === (act[i] * act[j]) % 7))) continue;
      made++;
      // 左乘给出 42 个点上的置换
      const at = (n: number, k: number): number => n * 6 + k;
      const left = (n: number, k: number): Perm => Array.from({ length: 42 }, (_, p) => at((n + act[k] * Math.floor(p / 6)) % 7, times[k][p % 6]));
      const g: Perm[] = [];
      for (let n = 0; n < 7; n++) for (let k = 0; k < 6; k++) g.push(left(n, k));
      if (classSizes(g).length === 4) count++;
    }
  }
  assert(made === 6 + 2, 'p4：到 Z_7 的乘法群的同态，Z_6 有 6 个，S_3 有 2 个');
  // 数群，办法二：只看表。x 在第二类，和它能换先后的有 42/6 个；换位子群有 42/2 个，却该全和 x 能换先后。
  const centralizer = 42 / sizes[1];
  const derived = 42 / full.filter((r) => r[0] === 1).length;
  assert((derived <= centralizer) === count > 0, 'p4：由表推和直接造群应当一致');
  return [...rows[0], count];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.character-tables',
  notes: {
    p1: '印着正数的格子逐个翻成负数。竖着查列的正交，再把各类的大小当未知数枚举、横着查行的正交，只有一处改法合得上，那一列的类的大小两边算得一样。另造六边形的 12 个对称，核对各类的个数。',
    p2: '把 S_52、A_52 写成生成元和关系，每条关系变成一个整数方程，做整数消去，数出解的个数。从 4 张起逐个加，找头一次只剩一种的牌数。3 到 7 张牌直接造群，用全群除以换位子群核对。',
    p3: '各类的大小当未知数枚举，用和平凡行垂直、自己乘自己两条，定出群的大小；再造出 21 个元素的群，直接数中心和换位子群。',
    p4: '整数枚举第四行，再用列的正交补一遍。42 个元素的群都是 Z_7 和 Z_6 或 S_3 的半直积，全造出来数共轭类，没有恰好四类的；另由表推换位子群和中心化子的大小，矛盾，两边一致。',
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

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
