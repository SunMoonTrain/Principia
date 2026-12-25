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
// p1：把每一格的正负号翻一次，看哪一次能让表合得上
// ---------------------------------------------------------------------------
function p1(): number[] {
  const sizes = [1, 1, 2, 2, 3, 3];
  const table = [
    [1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, -1, -1],
    [1, -1, -1, 1, 1, -1],
    [1, -1, -1, 1, -1, 1],
    [2, -2, 1, 1, 0, 0],
    [2, 2, -1, -1, 0, 0],
  ];
  const order = sizes.reduce((s, x) => s + x, 0);
  const rowsOk = (t: number[][]): boolean => t.every((r, i) => t.every((q, k) => r.reduce((s, x, j) => s + sizes[j] * x * q[j], 0) === (i === k ? order : 0)));
  const colsOk = (t: number[][]): boolean => sizes.every((c, j) => sizes.every((_d, k) => t.reduce((s, r) => s + r[j] * r[k], 0) === (j === k ? order / c : 0)));
  assert(!rowsOk(table), 'p1：印出来的表不该合得上');
  const hits: number[][] = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    if (table[i][j] <= 0) continue; // 漏了负号，印着的是正数
    const t = table.map((r) => [...r]);
    t[i][j] = -t[i][j];
    const ok = rowsOk(t);
    assert(ok === colsOk(t), 'p1：横着查和竖着查应当一致');
    if (ok) hits.push([i + 1, j + 1]);
  }
  assert(hits.length === 1, 'p1：改法应当只有一处');
  // 真有这样的群：六边形的 12 个对称，类的大小正是 1、1、2、2、3、3
  const hex = group([[1, 2, 3, 4, 5, 0], [0, 5, 4, 3, 2, 1]], 6, 12);
  assert(classSizes(hex).join() === sizes.join(), 'p1：六边形对称的类');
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
  return [abelianOrder(symmetricRelations(52), 51), abelianOrder(alternatingRelations(52), 50)];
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
// p4：恰有三个共轭类的群
// ---------------------------------------------------------------------------
function p4(): number[] {
  // 类方程除以群的大小：1 = 1/n + 1/b + 1/c，n 是群的大小，n≥b≥c≥1，b、c 整除 n。
  // c≤3（否则三项都不到 1/3），c≥2；1/b ≥ (1−1/c)/2，所以 b≤4。
  const orders: number[] = [];
  for (let c = 2; c <= 3; c++) for (let b = c; b <= 4; b++) {
    const rest = b * c - b - c; // 1/n = rest/(bc)
    if (rest <= 0 || (b * c) % rest !== 0) continue;
    const n = (b * c) / rest;
    if (n >= b && n % b === 0 && n % c === 0) orders.push(n);
  }
  const top = Math.max(...orders);
  assert(top <= 6, 'p4：候选的大小都不超过 6');
  // 6 个元素以内的群都嵌得进 S_6，又都由两个元素生成。把 S_6 里两个元素生成的小子群全造出来。
  const all = group([[1, 2, 3, 4, 5, 0], [1, 0, 2, 3, 4, 5]], 6, 720);
  const ordOf = (g: Perm): number => {
    let k = 1;
    let x = g;
    while (pkey(x) !== '0,1,2,3,4,5') { x = compose(g, x); k++; }
    return k;
  };
  const small = all.filter((g) => ordOf(g) <= 6);
  const types = new Map<string, number>(); // 各元素的阶排成一串；6 个元素以内，它把同构类分得开
  for (const a of small) for (const b of small) {
    const g = closure([a, b], 6, 6);
    if (g === null || classSizes(g).length !== 3) continue;
    types.set(g.map(ordOf).sort((x, y) => x - y).join(), g.length);
  }
  const sizes = [...types.values()];
  assert(sizes.every((n) => orders.includes(n)), 'p4：实际的群都在候选里');
  // 两个群大小不同，表里第一列的平方和就不同，所以表也不同
  assert(new Set(sizes).size === sizes.length, 'p4：各群大小不同');
  return [Math.max(...sizes), sizes.length];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.character-tables',
  notes: {
    p1: '印着正数的格子逐个翻成负数，横着、竖着各查一遍正交，只有一处改法合得上；另造六边形的 12 个对称，核对各类的个数。',
    p2: '把 S_52、A_52 写成生成元和关系，每条关系变成一个整数方程，做整数消去，数出解的个数。3 到 7 张牌直接造群，用全群除以换位子群核对。',
    p3: '各类的大小当未知数枚举，用和平凡行垂直、自己乘自己两条，定出群的大小；再造出 21 个元素的群，直接数中心和换位子群。',
    p4: '枚举 1=1/n+1/b+1/c 的正整数解，得候选的大小；再把 S_6 里两个元素生成的、不超过 6 个元素的子群全造出来，数恰有三类的有几种。',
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
