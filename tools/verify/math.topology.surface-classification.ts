// 独立验算 math.topology.surface-classification 的 p1–p4（简单题、中等题），另打印讲解、例题、难题、思考题用到的数的核对。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用讲解里的「χ(M#N) = χ(M)+χ(N)−2」「2−2g」「2−k」：
//   - 曲面做成带边号的三角形组（多边形从中心连到顶点和边的中点），连通和照定义挖掉一个三角形、把两圈边粘起来，再直接数 V − E + F、查能不能一致地定向；
//   - p2 另用纯顶点记号的三角剖分（三个 4×4 方格环面照定义接起来，再收缩合链接条件的边、卡住时翻边，收到 14 个顶点），
//     造出题面那样的三角剖分，查它合 euler-characteristic 的三角剖分定义。只三个 7 顶点环面接起来是 15 个顶点，单靠收缩下不去。
// p6 另枚举 2、4、6、8 边形的全部字，认出粘得出哪些曲面、最小的 χ。
// 认曲面时用分类定理（p3、p4 题面允许）：闭曲面由（χ, 可定向）定下；清单里的曲面都照定义一次次接出来，不用公式。
// 单独运行：npx tsx tools/verify/math.topology.surface-classification.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---------------- 带边号的三角形组（Δ 复形） ----------------

/** 带奇偶的并查集：parity[a] 是 a 相对父节点的方向（0 同向、1 反向）。 */
class PDSU {
  parent: number[];
  parity: number[];
  bad = false;
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.parity = new Array<number>(n).fill(0);
  }
  find(a: number): [number, number] {
    let p = 0;
    let x = a;
    while (this.parent[x] !== x) {
      p ^= this.parity[x];
      x = this.parent[x];
    }
    return [x, p];
  }
  union(a: number, b: number, rel: number): void {
    const [ra, pa] = this.find(a);
    const [rb, pb] = this.find(b);
    if (ra === rb) {
      if ((pa ^ pb) !== rel) this.bad = true;
      return;
    }
    this.parent[rb] = ra;
    this.parity[rb] = pa ^ pb ^ rel;
  }
}

/** 三角形的第 k 条边从 v[k] 走到 v[k+1]，边号 e[k]，s[k] = 0 表示与这条边的规定方向相同。 */
interface Tri {
  v: [number, number, number];
  e: [number, number, number];
  s: [number, number, number];
}
interface Complex {
  nV: number;
  nE: number;
  tris: Tri[];
}

/** 字 → 三角形组。字写成 a、A（大写表示 −1 次）。 */
function complexOfWord(word: string): Complex {
  const m = word.length;
  const letters = [...word].map((ch) => ch.toLowerCase());
  const sigma = [...word].map((ch) => (ch === ch.toLowerCase() ? 1 : -1));
  const P = (i: number) => 1 + (i % m);
  const M = (i: number) => 1 + m + i;
  const vd = new PDSU(1 + 2 * m);
  const ed = new PDSU(4 * m);
  for (let i = 0; i < m; i++) {
    const j = letters.findIndex((c, k) => k !== i && c === letters[i]);
    if (j < 0) throw new Error(`字母 ${letters[i]} 要出现两次`);
    if (sigma[i] === sigma[j]) {
      vd.union(P(i), P(j), 0);
      vd.union(P(i + 1), P(j + 1), 0);
      vd.union(M(i), M(j), 0);
      ed.union(2 * m + 2 * i, 2 * m + 2 * j, 0);
      ed.union(2 * m + 2 * i + 1, 2 * m + 2 * j + 1, 0);
    } else {
      vd.union(P(i), P(j + 1), 0);
      vd.union(P(i + 1), P(j), 0);
      vd.union(M(i), M(j), 0);
      ed.union(2 * m + 2 * i, 2 * m + 2 * j + 1, 1);
      ed.union(2 * m + 2 * i + 1, 2 * m + 2 * j, 1);
    }
  }
  const tris: Tri[] = [];
  for (let i = 0; i < m; i++) {
    tris.push({ v: [0, P(i), M(i)], e: [i, 2 * m + 2 * i, m + i], s: [0, 0, 1] });
    tris.push({ v: [0, M(i), P(i + 1)], e: [m + i, 2 * m + 2 * i + 1, (i + 1) % m], s: [0, 0, 1] });
  }
  return normalize({ nV: 1 + 2 * m, nE: 4 * m, tris }, vd, ed);
}

function normalize(c: Complex, vd: PDSU, ed: PDSU): Complex {
  if (ed.bad) throw new Error('边的粘法自相矛盾');
  const vMap = new Map<number, number>();
  const eMap = new Map<number, number>();
  const vid = (x: number) => {
    const r = vd.find(x)[0];
    if (!vMap.has(r)) vMap.set(r, vMap.size);
    return vMap.get(r)!;
  };
  const eid = (x: number) => {
    const r = ed.find(x)[0];
    if (!eMap.has(r)) eMap.set(r, eMap.size);
    return eMap.get(r)!;
  };
  const tris: Tri[] = c.tris.map((t) => ({
    v: t.v.map(vid) as [number, number, number],
    e: t.e.map(eid) as [number, number, number],
    s: t.e.map((x, k) => ed.find(x)[1] ^ t.s[k]) as [number, number, number],
  }));
  return { nV: vMap.size, nE: eMap.size, tris };
}

interface Inv {
  V: number;
  E: number;
  F: number;
  chi: number;
  orientable: boolean;
  closed: boolean;
  connected: boolean;
}

function invariants(c: Complex): Inv {
  const uses = new Map<number, { t: number; s: number }[]>();
  c.tris.forEach((t, ti) => t.e.forEach((e, k) => (uses.get(e) ?? uses.set(e, []).get(e)!).push({ t: ti, s: t.s[k] })));
  const closed = [...uses.values()].every((u) => u.length === 2);
  const eps = new Map<number, number>([[0, 0]]);
  const queue = [0];
  let orientable = true;
  while (queue.length) {
    const t = queue.shift()!;
    c.tris[t].e.forEach((e, k) => {
      const here = c.tris[t].s[k] ^ eps.get(t)!;
      let skipped = false;
      for (const u of uses.get(e)!) {
        if (u.t === t && u.s === c.tris[t].s[k] && !skipped) {
          skipped = true;
          continue;
        }
        const want = here ^ 1 ^ u.s;
        if (!eps.has(u.t)) {
          eps.set(u.t, want);
          queue.push(u.t);
        } else if (eps.get(u.t) !== want) orientable = false;
      }
    });
  }
  const V = new Set(c.tris.flatMap((t) => t.v)).size;
  const E = uses.size;
  const F = c.tris.length;
  return { V, E, F, chi: V - E + F, orientable, closed, connected: eps.size === F };
}

/** 连通和：两边各挖一个三个顶点、三条边都不同的三角形，按顶点次序把两圈边粘起来。只用定义。 */
function connectedSum(A: Complex, B: Complex): Complex {
  const ok = (c: Complex, t: Tri) =>
    new Set(t.v).size === 3 && new Set(t.e).size === 3 && t.e.every((e) => c.tris.filter((u) => u.e.includes(e)).length === 2);
  const ia = A.tris.findIndex((t) => ok(A, t));
  const ib = B.tris.findIndex((t) => ok(B, t));
  if (ia < 0 || ib < 0) throw new Error('找不到能挖的三角形');
  const vd = new PDSU(A.nV + B.nV);
  const ed = new PDSU(A.nE + B.nE);
  const ta = A.tris[ia];
  const tb = B.tris[ib];
  for (let k = 0; k < 3; k++) {
    vd.union(ta.v[k], A.nV + tb.v[k], 0);
    ed.union(ta.e[k], A.nE + tb.e[k], ta.s[k] ^ tb.s[k]);
  }
  const tris: Tri[] = [
    ...A.tris.filter((_, i) => i !== ia),
    ...B.tris
      .filter((_, i) => i !== ib)
      .map((t) => ({ v: t.v.map((x) => x + A.nV) as [number, number, number], e: t.e.map((x) => x + A.nE) as [number, number, number], s: t.s })),
  ];
  return normalize({ nV: A.nV + B.nV, nE: A.nE + B.nE, tris }, vd, ed);
}

const SPHERE = 'aA';
const RP2 = 'aa';
const TORUS = 'abAB';
const KLEIN = 'abaB';

/** 字的多边形顶点粘成的类（箭尾粘箭尾、箭头粘箭头）。 */
function vertexClasses(word: string): number[][] {
  const m = word.length;
  const L = [...word].map((ch) => ch.toLowerCase());
  const sg = [...word].map((ch) => (ch === ch.toLowerCase() ? 1 : -1));
  const par = Array.from({ length: m }, (_, i) => i);
  const f = (x: number): number => (par[x] === x ? x : (par[x] = f(par[x])));
  const tail = (i: number) => (sg[i] === 1 ? i : (i + 1) % m);
  const head = (i: number) => (sg[i] === 1 ? (i + 1) % m : i);
  for (let i = 0; i < m; i++) {
    const j = L.findIndex((c, k) => k !== i && c === L[i]);
    par[f(tail(i))] = f(tail(j));
    par[f(head(i))] = f(head(j));
  }
  const groups = new Map<number, number[]>();
  for (let i = 0; i < m; i++) (groups.get(f(i)) ?? groups.set(f(i), []).get(f(i))!).push(i);
  return [...groups.values()];
}

/** n 个同一种曲面依次作连通和（n ≥ 1），照定义一次次接。 */
function repeatSum(word: string, n: number): Complex {
  let c = complexOfWord(word);
  for (let i = 1; i < n; i++) c = connectedSum(c, complexOfWord(word));
  return c;
}

interface Named {
  name: string;
  inv: Inv;
}
/** 分类定理的清单：球面、亏格 1..G、1..K 个射影平面，都照定义接出来。 */
function classificationList(G: number, K: number): Named[] {
  const list: Named[] = [{ name: 'S2', inv: invariants(complexOfWord(SPHERE)) }];
  for (let g = 1; g <= G; g++) list.push({ name: `genus${g}`, inv: invariants(repeatSum(TORUS, g)) });
  for (let k = 1; k <= K; k++) list.push({ name: `${k}RP2`, inv: invariants(repeatSum(RP2, k)) });
  return list;
}
const same = (a: Inv, b: Inv) => a.chi === b.chi && a.orientable === b.orientable;
function identify(inv: Inv, list: Named[]): string {
  if (!inv.closed || !inv.connected) throw new Error('不是闭曲面');
  const hits = list.filter((s) => same(s.inv, inv));
  if (hits.length !== 1) throw new Error(`清单里对上 ${hits.length} 个`);
  return hits[0].name;
}

// ---------------- 纯顶点记号的三角剖分（p2 的存在性） ----------------

type T3 = [number, number, number];
const ekey = (a: number, b: number) => (a < b ? `${a},${b}` : `${b},${a}`);

/** 照 euler-characteristic 的定义查三角剖分：每条边恰在两个三角形里，三个顶点各不相同，两个三角形不共三个顶点；另查每个顶点处的三角形接成一圈、能不能一致定向。 */
function checkSimplicial(tris: T3[]): { V: number; E: number; F: number; ok: boolean; orientable: boolean; connected: boolean } {
  const em = new Map<string, number[]>();
  let ok = tris.every((t) => new Set(t).size === 3);
  tris.forEach((t, i) => {
    for (let k = 0; k < 3; k++) {
      const key = ekey(t[k], t[(k + 1) % 3]);
      (em.get(key) ?? em.set(key, []).get(key)!).push(i);
    }
  });
  if (![...em.values()].every((u) => u.length === 2)) ok = false;
  const seen = new Set<string>();
  for (const t of tris) {
    const k = [...t].sort((a, b) => a - b).join(',');
    if (seen.has(k)) ok = false;
    seen.add(k);
  }
  const verts = [...new Set(tris.flat())];
  for (const v of verts) {
    const link = new Map<number, number[]>();
    for (const t of tris.filter((t) => t.includes(v))) {
      const o = t.filter((x) => x !== v);
      (link.get(o[0]) ?? link.set(o[0], []).get(o[0])!).push(o[1]);
      (link.get(o[1]) ?? link.set(o[1], []).get(o[1])!).push(o[0]);
    }
    if (![...link.values()].every((a) => a.length === 2)) {
      ok = false;
      continue;
    }
    const start = link.keys().next().value as number;
    let prev = -1;
    let cur = start;
    let len = 0;
    do {
      const nx = link.get(cur)!.find((x) => x !== prev)!;
      prev = cur;
      cur = nx;
      len++;
    } while (cur !== start && len < 1000);
    if (len !== link.size) ok = false;
  }
  const dir = (t: T3, a: number, b: number) => {
    for (let k = 0; k < 3; k++) {
      if (t[k] === a && t[(k + 1) % 3] === b) return 1;
      if (t[k] === b && t[(k + 1) % 3] === a) return -1;
    }
    return 0;
  };
  const eps = new Map<number, number>([[0, 1]]);
  const q = [0];
  let orientable = true;
  while (q.length) {
    const i = q.shift()!;
    const t = tris[i];
    for (let k = 0; k < 3; k++) {
      const a = t[k];
      const b = t[(k + 1) % 3];
      const j = em.get(ekey(a, b))!.find((x) => x !== i);
      if (j === undefined) continue;
      const want = -eps.get(i)! * dir(t, a, b) * dir(tris[j], a, b);
      if (!eps.has(j)) {
        eps.set(j, want);
        q.push(j);
      } else if (eps.get(j) !== want) orientable = false;
    }
  }
  return { V: verts.length, E: em.size, F: tris.length, ok, orientable, connected: eps.size === tris.length };
}

/** 7 个顶点的环面：Z_7 上的 {i,i+1,i+3}、{i,i+2,i+3}。 */
function torus7(): T3[] {
  const t: T3[] = [];
  for (let i = 0; i < 7; i++) {
    t.push([i, (i + 1) % 7, (i + 3) % 7]);
    t.push([i, (i + 3) % 7, (i + 2) % 7]);
  }
  return t;
}

/** n×n 方格环面（n ≥ 3），每个小方格沿对角线切成两个三角形。 */
function gridTorus(n: number): T3[] {
  const id = (i: number, j: number) => ((i + n) % n) * n + ((j + n) % n);
  const t: T3[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      t.push([id(i, j), id(i + 1, j), id(i + 1, j + 1)]);
      t.push([id(i, j), id(i + 1, j + 1), id(i, j + 1)]);
    }
  return t;
}

/** 纯顶点记号的连通和：挖去 A 的第一个三角形、B 的第一个三角形，B 的三个顶点按反的次序认成 A 的三个顶点。 */
function simplicialSum(A: T3[], B: T3[]): T3[] {
  const off = Math.max(...A.flat()) + 1;
  const [a0, a1, a2] = A[0];
  const [b0, b1, b2] = B[0];
  const map = new Map<number, number>([
    [b0, a0],
    [b1, a2],
    [b2, a1],
  ]);
  const Bm = B.slice(1).map((t) => t.map((x) => map.get(x) ?? x + off) as T3);
  // 重新编号成 0..n−1
  const all = [...A.slice(1), ...Bm];
  const ids = new Map<number, number>();
  return all.map((t) => t.map((x) => (ids.has(x) ? ids.get(x)! : (ids.set(x, ids.size), ids.size - 1))) as T3);
}

/** 收缩一条满足链接条件的边（两端共同的邻点恰是边旁两个三角形的第三个顶点）。 */
function contractOne(tris: T3[], rand: () => number): T3[] | null {
  const nb = (v: number) => new Set(tris.filter((t) => t.includes(v)).flatMap((t) => t.filter((x) => x !== v)));
  const edges = new Set<string>();
  for (const t of tris) for (let k = 0; k < 3; k++) edges.add(ekey(t[k], t[(k + 1) % 3]));
  const good: [number, number][] = [];
  for (const key of edges) {
    const [u, v] = key.split(',').map(Number);
    const common = [...nb(u)].filter((x) => nb(v).has(x));
    const opp = tris.filter((t) => t.includes(u) && t.includes(v)).map((t) => t.find((x) => x !== u && x !== v)!);
    if (common.length === 2 && opp.length === 2 && common.every((x) => opp.includes(x))) good.push([u, v]);
  }
  if (!good.length) return null;
  const [u, v] = good[Math.floor(rand() * good.length)];
  return tris.filter((t) => !(t.includes(u) && t.includes(v))).map((t) => t.map((x) => (x === v ? u : x)) as T3);
}

/** 随机翻一条边：边 uv 旁的两个三角形 uvx、vuy 换成 xyu、yxv（x、y 原来不相邻才翻）。顶点数不变。 */
function flipOne(tris: T3[], rand: () => number): T3[] {
  for (let tries = 0; tries < 50; tries++) {
    const i = Math.floor(rand() * tris.length);
    const k = Math.floor(rand() * 3);
    const t = tris[i];
    const u = t[k];
    const v = t[(k + 1) % 3];
    const x = t[(k + 2) % 3];
    const j = tris.findIndex((w, jj) => jj !== i && w.includes(u) && w.includes(v));
    const y = tris[j].find((z) => z !== u && z !== v)!;
    if (x === y || tris.some((w) => w.includes(x) && w.includes(y))) continue;
    // t 的走向 u→v→x，翻成 x→y→v 和 y→x→u 保持走向一致
    return tris.flatMap((w, ii) => (ii === i ? [[x, u, y] as T3, [y, v, x] as T3] : ii === j ? [] : [w]));
  }
  return tris;
}

/** 从一个三角剖分出发，随机地收缩合链接条件的边，卡住时随机翻几条边再收缩，直到 target 个顶点。 */
function shrinkTo(start: T3[], target: number): { tris: T3[]; seed: number } {
  let best = Infinity;
  for (let seed = 1; seed <= 50; seed++) {
    let s = seed;
    const rand = () => ((s = (s * 48271) % 2147483647) / 2147483647);
    let t = start;
    for (let round = 0; round < 200 && new Set(t.flat()).size > target; round++) {
      for (;;) {
        if (new Set(t.flat()).size <= target) break;
        const c = contractOne(t, rand);
        if (!c) break;
        t = c;
      }
      if (new Set(t.flat()).size > target) for (let f = 0; f < 5; f++) t = flipOne(t, rand);
    }
    best = Math.min(best, new Set(t.flat()).size);
    if (new Set(t.flat()).size === target) return { tris: t, seed };
  }
  throw new Error(`收缩不到目标顶点数，最少到 ${best}`);
}

export const verification: Verification = {
  lesson: 'math.topology.surface-classification',
  notes: {
    p1: '环面 abAB、克莱因瓶 abaB、射影平面 aa 各剖成三角形组；照定义先接前两个、再接射影平面（各挖一个三个顶点、三条边都不同的三角形，两圈边按顶点次序粘），直接数 V − E + F。',
    p2:
      '剖分的边两两配对，三角剖分 3F = 2E，E = 54，χ = 14 − 54 + 36。亏格：照定义接出亏格 0–8 的曲面，找可定向、χ 相同的那一个。' +
      '另把三个 4×4 方格环面照定义接起来（42 个顶点），再收缩合链接条件的边（卡住时随机翻几条边），直到 14 个顶点，造出 14 个顶点、36 个三角形的可定向三角剖分，查过它合定义，题面的三角剖分存在。',
    p3: '把清单（球面、亏格 1–8、1–10 个射影平面，都照定义接出）里的每个 X 与环面照定义作连通和，和 6 个射影平面比（χ、可定向都同）；对上的只有 4 个射影平面。',
    p4:
      'A：3 个射影平面、克莱因瓶 # 射影平面都照定义接出，比（χ, 可定向）。B：两个克莱因瓶照定义接出连通和，和 3 个射影平面比。C、D、E 是「都」的说法：在清单（球面、亏格 1–8、1–8 个射影平面）上逐个查；' +
      '清单以外没有别的闭曲面，这是分类定理（题面允许）。',
  },
  compute() {
    const inv = (w: string) => invariants(complexOfWord(w));
    const list = classificationList(8, 10);
    console.log(`  [清单] ${list.map((s) => `${s.name}:${s.inv.chi}${s.inv.orientable ? 'o' : 'n'}`).join(' ')}`);

    // ---------- 讲解的核对 ----------
    for (const [a, b] of [
      [TORUS, SPHERE],
      [RP2, SPHERE],
      [TORUS, TORUS],
      [KLEIN, KLEIN],
      [RP2, RP2],
    ] as [string, string][]) {
      const s = invariants(connectedSum(complexOfWord(a), complexOfWord(b)));
      console.log(`  [讲解] ${a} # ${b}：V ${s.V} E ${s.E} F ${s.F}，χ ${s.chi}（两者 ${inv(a).chi}、${inv(b).chi}），可定向 ${s.orientable} → ${identify(s, list)}`);
    }
    // 讲解 :56 的两种字
    for (const w of ['abABcdCD', 'abABcdCDefEF', 'aabb', 'aabbcc']) {
      const i = inv(w);
      console.log(`  [讲解] 字 ${w}：顶点类 ${vertexClasses(w).length}，χ ${i.chi}，可定向 ${i.orientable} → ${identify(i, list)}`);
    }

    // ---------- 例题 ----------
    const ex1 = invariants(connectedSum(complexOfWord(TORUS), complexOfWord(RP2)));
    console.log(`  [例 1] 环面 # 射影平面：χ ${ex1.chi}，可定向 ${ex1.orientable} → ${identify(ex1, list)}`);
    const ex1b = invariants(connectedSum(complexOfWord(KLEIN), complexOfWord(TORUS)));
    const ex1c = invariants(connectedSum(connectedSum(complexOfWord(KLEIN), complexOfWord(RP2)), complexOfWord(RP2)));
    console.log(`  [旁证] 克莱因瓶 # 环面 ${identify(ex1b, list)}，克莱因瓶 # 射影平面 # 射影平面 ${identify(ex1c, list)}`);
    const w2 = 'abcdABDC';
    const i2 = inv(w2);
    console.log(`  [例 2] ${w2}：顶点类 ${JSON.stringify(vertexClasses(w2))}，χ ${i2.chi}，可定向 ${i2.orientable} → ${identify(i2, list)}`);

    // ---------- p1 ----------
    const p1c = invariants(connectedSum(connectedSum(complexOfWord(TORUS), complexOfWord(KLEIN)), complexOfWord(RP2)));
    if (!p1c.closed || !p1c.connected) throw new Error('p1 应是闭曲面');
    console.log(`  [p1] (环面#克莱因瓶)#射影平面：V ${p1c.V} E ${p1c.E} F ${p1c.F}，χ ${p1c.chi}，可定向 ${p1c.orientable} → ${identify(p1c, list)}`);

    // ---------- p2 ----------
    const V2 = 14;
    const F2 = 36;
    const E2 = (3 * F2) / 2;
    const chi2 = V2 - E2 + F2;
    const g2 = list.filter((s) => s.inv.orientable && s.inv.chi === chi2);
    if (g2.length !== 1) throw new Error('p2 对不上唯一的可定向曲面');
    const genus2 = g2[0].name === 'S2' ? 0 : Number(g2[0].name.replace('genus', ''));
    const t7sum = simplicialSum(simplicialSum(torus7(), torus7()), torus7());
    const t7c = checkSimplicial(t7sum);
    console.log(`  [p2] 旁证：三个 7 顶点环面接起来 V ${t7c.V} E ${t7c.E} F ${t7c.F}，χ ${t7c.V - t7c.E + t7c.F}，三角剖分 ${t7c.ok}，可定向 ${t7c.orientable}`);
    const g3start = simplicialSum(simplicialSum(gridTorus(4), gridTorus(4)), gridTorus(4));
    const before = checkSimplicial(g3start);
    const shrunk = shrinkTo(g3start, V2);
    const after = checkSimplicial(shrunk.tris);
    if (!after.ok || !after.orientable || !after.connected || after.V !== 14 || after.F !== 36) throw new Error('p2：造出的不是题面那样的三角剖分');
    console.log(
      `  [p2] E ${E2}，χ ${chi2} → ${g2[0].name}；造例：三个 4×4 方格环面接出 V ${before.V} E ${before.E} F ${before.F}（三角剖分 ${before.ok}，可定向 ${before.orientable}），` +
        `收缩到 V ${after.V} E ${after.E} F ${after.F}（种子 ${shrunk.seed}），χ ${after.V - after.E + after.F}，三角剖分 ${after.ok}，可定向 ${after.orientable}，连通 ${after.connected}`,
    );

    // ---------- p3 ----------
    const six = invariants(repeatSum(RP2, 6));
    const xs: string[] = [];
    const lists3: [string, Complex][] = [['S2', complexOfWord(SPHERE)]];
    for (let g = 1; g <= 8; g++) lists3.push([`genus${g}`, repeatSum(TORUS, g)]);
    for (let k = 1; k <= 10; k++) lists3.push([`${k}RP2`, repeatSum(RP2, k)]);
    for (const [name, X] of lists3) if (same(invariants(connectedSum(X, complexOfWord(TORUS))), six)) xs.push(name);
    console.log(`  [p3] 6 个射影平面 χ ${six.chi}；X # 环面与它同胚的 X：${xs.join('、')}`);
    const opts3 = ['genus2', '2RP2', '3RP2', '4RP2', 'genus3'];
    // 克莱因瓶即 2 个射影平面：清单里与它（χ, 可定向）相同的
    if (identify(inv(KLEIN), list) !== '2RP2') throw new Error('克莱因瓶认错');
    const p3 = opts3.flatMap((o, i) => (xs.includes(o) ? [i + 1] : []));

    // ---------- p4 ----------
    const optA = same(invariants(repeatSum(RP2, 3)), invariants(connectedSum(complexOfWord(KLEIN), complexOfWord(RP2))));
    const optB = same(invariants(connectedSum(complexOfWord(KLEIN), complexOfWord(KLEIN))), invariants(repeatSum(RP2, 3)));
    const chi1 = list.filter((s) => s.inv.chi === 1);
    const optC = chi1.length > 0 && chi1.every((s) => s.name === '1RP2');
    const optD = list.filter((s) => s.inv.chi < 0).every((s) => !s.inv.orientable);
    const optE = list.filter((s) => s.inv.orientable).every((s) => s.inv.chi <= 2 && s.inv.chi % 2 === 0);
    console.log(`  [p4] A ${optA}，B ${optB}（K#K 是 ${identify(invariants(connectedSum(complexOfWord(KLEIN), complexOfWord(KLEIN))), list)}），C ${optC}，D ${optD}，E ${optE}`);
    const p4 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // ---------- 难题、思考题的核对（只打印） ----------
    // p6：2n 边形单面剖分的 χ = V − n + 1，V ≤ n + 1；n = 2 的 12 种粘法逐个认
    const words2: string[] = [];
    const pairings = [
      [0, 1, 0, 1],
      [0, 0, 1, 1],
      [0, 1, 1, 0],
    ];
    for (const p of pairings)
      for (const sa of [1, -1])
        for (const sb of [1, -1]) {
          const seen = [false, false];
          words2.push(
            p
              .map((x) => {
                const first = !seen[x];
                seen[x] = true;
                const ch = 'ab'[x];
                const sign = first ? 1 : x === 0 ? sa : sb;
                return sign === 1 ? ch : ch.toUpperCase();
              })
              .join(''),
          );
        }
    console.log(`  [p6] 正方形 12 种：${words2.map((w) => `${w}→${identify(inv(w), list)}`).join(' ')}`);
    for (const n of [1, 2, 3, 4]) {
      // 枚举 2n 边形的全部字（配对 × 指数），数出得到的曲面
      const got = new Set<string>();
      let minChi = Infinity;
      const m = 2 * n;
      const rec = (slots: (number | null)[], next: number) => {
        const i = slots.indexOf(null);
        if (i < 0) {
          // 每对的第二次出现取 ±
          for (let mask = 0; mask < 1 << n; mask++) {
            const seen = new Array<boolean>(n).fill(false);
            const w = slots
              .map((x) => {
                const xi = x as number;
                const first = !seen[xi];
                seen[xi] = true;
                const ch = 'abcdefgh'[xi];
                return first || ((mask >> xi) & 1) === 0 ? ch : ch.toUpperCase();
              })
              .join('');
            const I = inv(w);
            minChi = Math.min(minChi, I.chi);
            got.add(identify(I, list));
          }
          return;
        }
        for (let j = i + 1; j < m; j++)
          if (slots[j] === null) {
            const s = slots.slice();
            s[i] = next;
            s[j] = next;
            rec(s, next + 1);
          }
      };
      rec(new Array<number | null>(m).fill(null), 0);
      console.log(`  [p6] ${m} 边形：最小 χ ${minChi}（2 − n = ${2 - n}），粘得出 ${[...got].sort().join('、')}`);
    }
    // p7：六角格（每点三条边、每面六条边）粘成闭曲面 χ = 0
    for (const w of ['abcABC', 'abacBc']) {
      const I = inv(w);
      console.log(`  [p7] ${w}：顶点类 ${JSON.stringify(vertexClasses(w))}，χ ${I.chi}，可定向 ${I.orientable} → ${identify(I, list)}`);
    }

    return {
      p1: { type: 'number', value: p1c.chi },
      p2: { type: 'number', value: genus2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
