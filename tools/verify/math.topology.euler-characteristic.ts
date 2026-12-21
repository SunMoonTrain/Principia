// 独立验算 math.topology.euler-characteristic 的 p1–p4（简单题、中等题），另打印讲解、例题、难题、思考题用到的数的核对。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 2026-12-21 拆节以后照现在的 8 道题重写（原来的第 2、4 题用连通和、分类定理，已归 surface-classification）。
// 同日修订：p4 的题面改成只给 180 块三角形板，答案仍由造出的穹顶直接数，不用 χ。
// 不套讲解的公式：字一律剖成带边号的三角形组（多边形从中心连到顶点和边的中点）直接数 V − E + F、查能不能一致地定向；
// 多面体照坐标造出来，棱、面、顶点直接数，查每条棱恰在两个面上、每个顶点处的面接成一圈。
// 单独运行：npx tsx tools/verify/math.topology.euler-characteristic.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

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
  /** 让 a、b 合成一类，b 相对 a 的方向是 rel。 */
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

/** 三角形组：三角形的第 k 条边从 v[k] 走到 v[k+1]，记成边号 e[k]，s[k] = 0 表示与这条边的规定方向相同。 */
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

/** 字 → 三角形组。字写成 a、A（大写表示 −1 次）。多边形顶点 p_i、边的中点 m_i、中心 c。 */
function complexOfWord(word: string): Complex {
  const m = word.length;
  const letters = [...word].map((ch) => ch.toLowerCase());
  const sigma = [...word].map((ch) => (ch === ch.toLowerCase() ? 1 : -1)); // 箭头沿逆时针为 +1
  const P = (i: number) => 1 + (i % m);
  const M = (i: number) => 1 + m + i;
  const vd = new PDSU(1 + 2 * m);
  // 边：径向 (c,p_i) = i，(c,m_i) = m + i；边上的半段 (p_i→m_i) = 2m + 2i，(m_i→p_{i+1}) = 2m + 2i + 1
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
  return {
    nV: 0,
    nE: 0,
    tris: tris.map((t) => ({
      v: t.v.map(vid) as [number, number, number],
      e: t.e.map(eid) as [number, number, number],
      s: t.e.map((x, k) => ed.find(x)[1] ^ t.s[k]) as [number, number, number],
    })),
  };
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

/** 字的顶点类（只看多边形的顶点）。 */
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

// 讲解里四种曲面的字（照 surfaces、orientability 两节）
const FOUR: { name: string; word: string }[] = [
  { name: '球面', word: 'aA' },
  { name: '环面', word: 'abAB' },
  { name: '射影平面', word: 'aa' },
  { name: '克莱因瓶', word: 'abaB' },
];

// ---------- 多面体：照坐标造，面是顶点的循环 ----------

type Vec = [number, number, number];
interface Poly {
  name: string;
  pts: Vec[];
  faces: number[][];
}

function box(name: string, lo: Vec, hi: Vec): Poly {
  const pts: Vec[] = [];
  for (let i = 0; i < 8; i++) pts.push([i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]]);
  return {
    name,
    pts,
    faces: [
      [0, 1, 3, 2],
      [4, 5, 7, 6],
      [0, 1, 5, 4],
      [2, 3, 7, 6],
      [0, 2, 6, 4],
      [1, 3, 7, 5],
    ],
  };
}
function tetra(): Poly {
  return { name: '四面体', pts: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]], faces: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]] };
}
function pyramid(): Poly {
  return { name: '四棱锥', pts: [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], [0, 0, 1]], faces: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] };
}
/** 例 1 的相框：外圈 ‖·‖∞ = 2、内圈 = 1，z ∈ [0,1]，上下两面各切成四个梯形。 */
function frame(): Poly {
  const corners: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  const pts: Vec[] = [];
  const id = (outer: boolean, k: number, z: number) => (z ? 8 : 0) + (outer ? 0 : 4) + (k % 4);
  for (const z of [0, 1]) for (const outer of [true, false]) for (const [x, y] of corners) pts.push([x * (outer ? 2 : 1), y * (outer ? 2 : 1), z]);
  const faces: number[][] = [];
  for (let k = 0; k < 4; k++) {
    for (const z of [0, 1]) faces.push([id(true, k, z), id(true, k + 1, z), id(false, k + 1, z), id(false, k, z)]);
    faces.push([id(true, k, 0), id(true, k + 1, 0), id(true, k + 1, 1), id(true, k, 1)]);
    faces.push([id(false, k, 0), id(false, k + 1, 0), id(false, k + 1, 1), id(false, k, 1)]);
  }
  return { name: '相框', pts, faces };
}

/** 两个多面体的表面放在一起（顶点、面重新编号）。 */
function union(name: string, A: Poly, B: Poly): Poly {
  return { name, pts: [...A.pts, ...B.pts], faces: [...A.faces, ...B.faces.map((f) => f.map((x) => x + A.pts.length))] };
}

/** 直接数：顶点 = 面上用到的点，棱 = 面的边（无序点对）去重。查每条棱恰在两个面上、每个顶点处的面接成一圈，并数连通的块。 */
function polyCounts(P: Poly): { V: number; E: number; F: number; edgesOk: boolean; linksOk: boolean; pieces: number } {
  const edges = new Map<string, number>();
  const key = (a: number, b: number) => (a < b ? `${a},${b}` : `${b},${a}`);
  for (const f of P.faces) for (let k = 0; k < f.length; k++) edges.set(key(f[k], f[(k + 1) % f.length]), (edges.get(key(f[k], f[(k + 1) % f.length])) ?? 0) + 1);
  const edgesOk = [...edges.values()].every((n) => n === 2);
  const used = [...new Set(P.faces.flat())];
  let linksOk = true;
  for (const v of used) {
    const fs = P.faces.filter((f) => f.includes(v));
    const nb = (f: number[]) => {
      const i = f.indexOf(v);
      return [f[(i + 1) % f.length], f[(i + f.length - 1) % f.length]];
    };
    const seen = new Set<number>([0]);
    let cur = 0;
    let prevEdge = nb(fs[0])[0];
    for (;;) {
      const other = nb(fs[cur]).find((x) => x !== prevEdge)!;
      const nxt = fs.findIndex((f, i) => i !== cur && nb(f).includes(other));
      if (nxt === 0) break;
      if (nxt < 0 || seen.has(nxt)) {
        linksOk = false;
        break;
      }
      seen.add(nxt);
      prevEdge = other;
      cur = nxt;
    }
    if (seen.size !== fs.length) linksOk = false;
  }
  // 连通的块：共一个顶点的面算连在一起
  const par = P.faces.map((_, i) => i);
  const f = (x: number): number => (par[x] === x ? x : (par[x] = f(par[x])));
  P.faces.forEach((a, i) => P.faces.forEach((b, j) => j > i && a.some((x) => b.includes(x)) && (par[f(i)] = f(j))));
  const pieces = new Set(P.faces.map((_, i) => f(i))).size;
  return { V: used.length, E: edges.size, F: P.faces.length, edgesOk, linksOk, pieces };
}

/** 照讲解的证明斜放（高度 h = c·x），算每个顶点的 1 − d(v) + t(v)，并数向下的棱分成几段。 */
function sweep(P: Poly, c: Vec): { total: number; contrib: number[]; runs: number[]; recordOk: boolean } {
  const h = (i: number) => P.pts[i][0] * c[0] + P.pts[i][1] * c[1] + P.pts[i][2] * c[2];
  const n = P.pts.length;
  const d = new Array<number>(n).fill(0);
  const t = new Array<number>(n).fill(0);
  const edges = new Set<string>();
  for (const f of P.faces)
    for (let k = 0; k < f.length; k++) {
      const a = f[k];
      const b = f[(k + 1) % f.length];
      const key = a < b ? `${a},${b}` : `${b},${a}`;
      if (!edges.has(key)) {
        edges.add(key);
        d[h(a) > h(b) ? a : b]++;
      }
    }
  let recordOk = true;
  for (const f of P.faces) {
    const top = f.reduce((x, y) => (h(y) > h(x) ? y : x));
    t[top]++;
    for (let k = 0; k < f.length; k++) {
      const v = f[k];
      const bothDown = h(f[(k + 1) % f.length]) < h(v) && h(f[(k + f.length - 1) % f.length]) < h(v);
      if (bothDown !== (v === top)) recordOk = false;
    }
  }
  const runs: number[] = [];
  for (let v = 0; v < n; v++) {
    const fs = P.faces.filter((f) => f.includes(v));
    const nb = (f: number[]) => {
      const i = f.indexOf(v);
      return [f[(i + 1) % f.length], f[(i + f.length - 1) % f.length]];
    };
    const cyc: number[] = [nb(fs[0])[0]];
    let cur = 0;
    for (let s = 0; s < fs.length - 1; s++) {
      const other = nb(fs[cur]).find((x) => x !== cyc[cyc.length - 1])!;
      cyc.push(other);
      cur = fs.findIndex((f, i) => i !== cur && nb(f).includes(other));
    }
    const down = cyc.map((x) => h(x) < h(v));
    let r = 0;
    for (let k = 0; k < down.length; k++) if (down[k] && !down[(k + down.length - 1) % down.length]) r++;
    if (down.every((x) => x)) r = 1;
    runs.push(r);
  }
  const contrib = d.map((dv, v) => 1 - dv + t[v]);
  return { total: contrib.reduce((a, b) => a + b, 0), contrib, runs, recordOk };
}

/** 一张三角形表是不是三角剖分：每条边恰在两个三角形里、每个顶点处的三角形接成一圈、两个三角形至多共一条边或一个顶点。 */
function checkTriangulation(tris: number[][]): { V: number; E: number; F: number; ok: boolean; orientable: boolean } {
  const key = (a: number, b: number) => (a < b ? `${a},${b}` : `${b},${a}`);
  const em = new Map<string, number[]>();
  tris.forEach((t, i) => {
    for (let k = 0; k < 3; k++) (em.get(key(t[k], t[(k + 1) % 3])) ?? em.set(key(t[k], t[(k + 1) % 3]), []).get(key(t[k], t[(k + 1) % 3]))!).push(i);
  });
  let ok = [...em.values()].every((u) => u.length === 2);
  for (let i = 0; i < tris.length; i++)
    for (let j = i + 1; j < tris.length; j++) if (tris[i].filter((x) => tris[j].includes(x)).length === 3) ok = false;
  const verts = [...new Set(tris.flat())];
  for (const v of verts) {
    const ts = tris.filter((t) => t.includes(v));
    const link = new Map<number, number[]>();
    for (const t of ts) {
      const o = t.filter((x) => x !== v);
      (link.get(o[0]) ?? link.set(o[0], []).get(o[0])!).push(o[1]);
      (link.get(o[1]) ?? link.set(o[1], []).get(o[1])!).push(o[0]);
    }
    if (![...link.values()].every((a) => a.length === 2)) ok = false;
    const start = ts[0].find((x) => x !== v)!;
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
  const eps = new Map<number, number>([[0, 1]]);
  const q = [0];
  let orientable = true;
  const dir = (t: number[], a: number, b: number) => {
    for (let k = 0; k < 3; k++) {
      if (t[k] === a && t[(k + 1) % 3] === b) return 1;
      if (t[k] === b && t[(k + 1) % 3] === a) return -1;
    }
    return 0;
  };
  while (q.length) {
    const i = q.shift()!;
    const t = tris[i];
    for (let k = 0; k < 3; k++) {
      const a = t[k];
      const b = t[(k + 1) % 3];
      const j = em.get(key(a, b))!.find((x) => x !== i)!;
      const want = -eps.get(i)! * dir(t, a, b) * dir(tris[j], a, b);
      if (!eps.has(j)) {
        eps.set(j, want);
        q.push(j);
      } else if (eps.get(j) !== want) orientable = false;
    }
  }
  return { V: verts.length, E: em.size, F: tris.length, ok, orientable };
}

// ---------- 正二十面体、正十二面体 ----------

const PHI = (1 + Math.sqrt(5)) / 2;
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: Vec) => Math.sqrt(dot(a, a));
const ptKey = (p: Vec) => p.map((x) => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(6)).join(',');

function icosaVertices(): Vec[] {
  const out: Vec[] = [];
  for (const s of [-1, 1]) for (const t of [-1, 1]) out.push([0, s, t * PHI], [s, t * PHI, 0], [t * PHI, 0, s]);
  return out;
}
/** 正二十面体的 20 个面：两两距离为 2 的三点。 */
function icosaFaces(V: Vec[]): number[][] {
  const adj = (i: number, j: number) => Math.abs(norm(sub(V[i], V[j])) - 2) < 1e-9;
  const out: number[][] = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (adj(i, j) && adj(j, k) && adj(i, k)) out.push([i, j, k]);
  return out;
}
/** 正十二面体：顶点 (±1,±1,±1)、(0,±1/φ,±φ) 的轮换；面的法向是 (0,±φ,±1) 的轮换，面 = 与法向内积最大的 5 个顶点，按绕法向的角排好。 */
function dodecahedron(): { pts: Vec[]; faces: number[][] } {
  const pts: Vec[] = [];
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) pts.push([a, b, c]);
  for (const s of [-1, 1]) for (const t of [-1, 1]) pts.push([0, s / PHI, t * PHI], [s / PHI, t * PHI, 0], [t * PHI, 0, s / PHI]);
  const faces: number[][] = [];
  const normals: Vec[] = [];
  for (const s of [-1, 1]) for (const t of [-1, 1]) normals.push([0, s * PHI, t], [s * PHI, t, 0], [t, 0, s * PHI]);
  for (const n of normals) {
    const ds = pts.map((p) => dot(p, n));
    const mx = Math.max(...ds);
    const f = pts.map((_, i) => i).filter((i) => Math.abs(ds[i] - mx) < 1e-9);
    if (f.length !== 5) throw new Error('十二面体的面不是五边形');
    // 绕法向排序
    const c: Vec = [0, 0, 0];
    const u = sub(pts[f[0]], c.map((_, k) => (n[k] * mx) / dot(n, n)) as Vec);
    const w: Vec = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    f.sort((i, j) => Math.atan2(dot(pts[i], w), dot(pts[i], u)) - Math.atan2(dot(pts[j], w), dot(pts[j], u)));
    faces.push(f);
  }
  return { pts, faces };
}

/** 一组多边形（面是顶点类的循环）当作剖分：数 V、E、F，查每条边恰用两次、每个顶点处的角接成一圈，并查能不能一致地定向。 */
function polygonComplex(faces: number[][]): { V: number; E: number; F: number; edgesOk: boolean; linksOk: boolean; orientable: boolean } {
  const key = (a: number, b: number) => (a < b ? `${a},${b}` : `${b},${a}`);
  const uses = new Map<string, { f: number; dir: number }[]>();
  faces.forEach((f, i) => f.forEach((a, k) => {
    const b = f[(k + 1) % f.length];
    (uses.get(key(a, b)) ?? uses.set(key(a, b), []).get(key(a, b))!).push({ f: i, dir: a < b ? 1 : -1 });
  }));
  const edgesOk = [...uses.values()].every((u) => u.length === 2);
  const verts = [...new Set(faces.flat())];
  let linksOk = true;
  for (const v of verts) {
    // 每个角是 (前一个点, 后一个点)，把角接成图，查是不是一圈
    const corners: [number, number][] = [];
    faces.forEach((f) => f.forEach((x, k) => x === v && corners.push([f[(k + f.length - 1) % f.length], f[(k + 1) % f.length]])));
    const deg = new Map<number, number>();
    for (const [a, b] of corners) {
      deg.set(a, (deg.get(a) ?? 0) + 1);
      deg.set(b, (deg.get(b) ?? 0) + 1);
    }
    if (![...deg.values()].every((d) => d === 2)) linksOk = false;
    const seen = new Set<number>([0]);
    let cur = 0;
    let via = corners[0][1];
    for (;;) {
      const nxt = corners.findIndex((c, i) => i !== cur && c.includes(via));
      if (nxt === 0 || nxt < 0) break;
      if (seen.has(nxt)) {
        linksOk = false;
        break;
      }
      seen.add(nxt);
      via = corners[nxt][0] === via ? corners[nxt][1] : corners[nxt][0];
      cur = nxt;
    }
    if (seen.size !== corners.length) linksOk = false;
  }
  const eps = new Map<number, number>([[0, 1]]);
  const q = [0];
  let orientable = true;
  while (q.length) {
    const i = q.shift()!;
    faces[i].forEach((a, k) => {
      const b = faces[i][(k + 1) % faces[i].length];
      const us = uses.get(key(a, b))!;
      const me = us.findIndex((u) => u.f === i);
      const other = us[1 - me];
      const want = -eps.get(i)! * us[me].dir * other.dir;
      if (!eps.has(other.f)) {
        eps.set(other.f, want);
        q.push(other.f);
      } else if (eps.get(other.f) !== want) orientable = false;
    });
  }
  return { V: verts.length, E: uses.size, F: faces.length, edgesOk, linksOk, orientable };
}

export const verification: Verification = {
  lesson: 'math.topology.euler-characteristic',
  notes: {
    p1: '八边形按字剖成三角形（中心连到顶点和边的中点），边上的点按箭头并起来，直接数 V − E + F；另外单独数多边形顶点的类。',
    p2:
      '题面的数：F = 6，边数 = 五边形的边数之和 ÷ 2，χ = V − E + F。四种曲面的 χ 不查讲解的表，各由字剖成三角形组直接数；取 χ 相同的那一种，查只有一种（E 不对）。' +
      '另外造出半个正十二面体（正十二面体的面按对径点配成 6 对、各取一个，顶点、棱按对径点并起来），查它真是这样的剖分：6 个五边形、10 个顶点、每条边用两次、每个顶点处的角接成一圈、不可定向。',
    p3: '题面：76 个顶点、每点三条棱，面是五边形或六边形，凸多面体。用欧拉多面体公式求 F，再解 p + h = F、5p + 6h = 2E；另枚举非负整数 (p, h) 核对只有一组。',
    p4:
      '题面只给 180 块三角形板、每根杆是两块板的公共边、组成球面的剖分。答案不由 χ 算：造出一个这样的穹顶（三频拼法：正二十面体 12 个顶点，面是两两距离 2 的三点；每个面上取 (iA + jB + kC)/3（i + j + k = 3）的点，按坐标去重，沿半径推到球面上），' +
      '查它真有 180 块板、每条边恰在两块里、是三角剖分，再直接数不同的点。另造二频、四频的同类穹顶（板数不是 180）只作打印，看连接件数和 (3F/2) − F + 2 一致。',
  },
  compute() {
    const inv = (w: string) => invariants(complexOfWord(w));

    // ---------- 讲解的核对 ----------
    console.log('  [讲解] 四种曲面的单面剖分：');
    for (const { name, word } of FOUR) {
      const vc = vertexClasses(word).length;
      const n = word.length / 2;
      const i = inv(word);
      console.log(`    ${name} ${word}: 顶点类 ${vc}、边 ${n}、面 1，V−E+F = ${vc - n + 1}；三角形组 χ = ${i.chi}、可定向 ${i.orientable}`);
    }
    const dirs: Vec[] = [
      [0.31, 0.17, 1],
      [-0.43, 0.29, 0.83],
      [0.7, -0.6, 0.2],
    ];
    for (const P of [tetra(), box('立方体', [0, 0, 0], [1, 1, 1]), pyramid(), frame()]) {
      const c = polyCounts(P);
      const sw = dirs.map((d) => sweep(P, d));
      const split = sw.map((s) => s.runs.filter((r) => r >= 2).length);
      const splitContrib = sw.flatMap((s) => s.contrib.filter((_, v) => s.runs[v] >= 2));
      console.log(
        `  [讲解] ${P.name}：V ${c.V}、E ${c.E}、F ${c.F}，V−E+F = ${c.V - c.E + c.F}；每条棱恰在两个面上 ${c.edgesOk}、每个顶点处的面接成一圈 ${c.linksOk}；` +
          `斜放三次的贡献之和 ${sw.map((s) => s.total).join('、')}；「两边都向下⇔记在这里」${sw.every((s) => s.recordOk)}；` +
          `向下的棱分成两段的顶点 ${split.join('、')} 个，它们的贡献 ${[...new Set(splitContrib)].join('、') || '无'}`,
      );
    }

    // ---------- 例 2：棱长 2 的立方体顶上正中叠棱长 1 的立方体 ----------
    {
      const big = box('大', [-1, -1, 0], [1, 1, 2]);
      const small = box('小', [-0.5, -0.5, 2], [0.5, 0.5, 3]);
      // 顶点：两块各 8 个（小立方体底面 4 个落在大立方体顶面里，不和大立方体的顶点重合）
      const pts: Vec[] = [...big.pts, ...small.pts];
      const S = (i: number) => 8 + i;
      // 大立方体顶面的外角 4、5、7、6（z = 2），小立方体底面的角 S(0)、S(1)、S(3)、S(2)
      const outer = [4, 5, 7, 6];
      const inner = [S(0), S(1), S(3), S(2)];
      const bigNoTop = big.faces.filter((f) => !f.every((x) => pts[x][2] === 2));
      const smallNoBottom = small.faces.filter((f) => !f.map((x) => x + 8).every((x) => pts[x][2] === 2)).map((f) => f.map((x) => x + 8));
      // 数法一：方环当一个面（两圈边界），棱 = 各面边界的线段去重
      const ringEdges = [0, 1, 2, 3].flatMap((k) => [
        [outer[k], outer[(k + 1) % 4]],
        [inner[k], inner[(k + 1) % 4]],
      ]);
      const segs = new Set<string>();
      const key = (a: number, b: number) => (a < b ? `${a},${b}` : `${b},${a}`);
      for (const f of [...bigNoTop, ...smallNoBottom]) f.forEach((a, k) => segs.add(key(a, f[(k + 1) % f.length])));
      ringEdges.forEach(([a, b]) => segs.add(key(a, b)));
      const used1 = new Set([...bigNoTop.flat(), ...smallNoBottom.flat(), ...outer, ...inner]);
      const F1 = bigNoTop.length + smallNoBottom.length + 1;
      console.log(`  [例 2] 方环当一个面：V ${used1.size}、E ${segs.size}、F ${F1}，V−E+F = ${used1.size - segs.size + F1}`);
      // 数法二：方环沿连接内外角的线段切成四个梯形
      const traps = [0, 1, 2, 3].map((k) => [outer[k], outer[(k + 1) % 4], inner[(k + 1) % 4], inner[k]]);
      const P2: Poly = { name: '叠块（切成梯形）', pts, faces: [...bigNoTop, ...smallNoBottom, ...traps] };
      const c2 = polyCounts(P2);
      console.log(`  [例 2] 切成梯形：V ${c2.V}、E ${c2.E}、F ${c2.F}，V−E+F = ${c2.V - c2.E + c2.F}；每条棱恰在两个面上 ${c2.edgesOk}、每个顶点处的面接成一圈 ${c2.linksOk}`);
      // 「取大立方体的中心作原点，每条射线恰好穿过表面一次」：沿 4000 条随机射线细分，数进出实心体的次数
      const inside = (p: Vec) =>
        (Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1 && p[2] >= 0 && p[2] <= 2) || (Math.abs(p[0]) <= 0.5 && Math.abs(p[1]) <= 0.5 && p[2] >= 2 && p[2] <= 3);
      let seed = 12345;
      const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648) * 2 - 1;
      let worst = 0;
      for (let r = 0; r < 4000; r++) {
        let u: Vec = [rnd(), rnd(), rnd()];
        const l = norm(u);
        u = [u[0] / l, u[1] / l, u[2] / l];
        let crossings = 0;
        let prev = true;
        for (let t = 0; t <= 4; t += 0.0005) {
          const now = inside([t * u[0], t * u[1], 1 + t * u[2]]);
          if (now !== prev) crossings++;
          prev = now;
        }
        worst = Math.max(worst, crossings);
      }
      console.log(`  [例 2] 从 (0,0,1) 出发的 4000 条射线，进出表面的次数最多 ${worst}（1 就是恰好穿过一次）`);
    }

    // ---------- p1 ----------
    const w1 = 'abacbdcd';
    const i1 = inv(w1);
    if (!i1.closed || !i1.connected) throw new Error('p1 应是闭曲面');
    console.log(`  [p1] 顶点类 ${JSON.stringify(vertexClasses(w1))}，三角形组 V ${i1.V} E ${i1.E} F ${i1.F}，χ ${i1.chi}，可定向 ${i1.orientable}；四种曲面的 χ ${FOUR.map((s) => inv(s.word).chi).join('、')}`);

    // ---------- p2 ----------
    const F2 = 6;
    const E2 = (6 * 5) / 2;
    const V2 = 10;
    const chi2 = V2 - E2 + F2;
    const match = FOUR.map((s, i) => ({ i, chi: inv(s.word).chi })).filter((s) => s.chi === chi2);
    if (match.length !== 1) throw new Error('p2：χ 相同的不止一种（或没有）');
    const p2 = [match[0].i + 1];
    // 半个正十二面体
    const dd = dodecahedron();
    const vClass = dd.pts.map((p) => dd.pts.findIndex((q) => ptKey([-q[0], -q[1], -q[2]]) === ptKey(p)));
    const rep = (i: number) => Math.min(i, vClass[i]);
    const faceKey = (f: number[]) => [...f].sort((a, b) => a - b).join(',');
    const anti = (f: number[]) => f.map((i) => vClass[i]);
    const chosen: number[][] = [];
    const taken = new Set<string>();
    for (const f of dd.faces) {
      if (taken.has(faceKey(anti(f)))) continue;
      taken.add(faceKey(f));
      chosen.push(f.map(rep));
    }
    const hemi = polygonComplex(chosen);
    const ddFull = polygonComplex(dd.faces);
    console.log(
      `  [p2] χ = ${V2} − ${E2} + ${F2} = ${chi2} → ${FOUR[match[0].i].name}；正十二面体 V ${ddFull.V} E ${ddFull.E} F ${ddFull.F}（剖分 ${ddFull.edgesOk && ddFull.linksOk}，可定向 ${ddFull.orientable}）；` +
        `半个正十二面体 V ${hemi.V} E ${hemi.E} F ${hemi.F}，每条边用两次 ${hemi.edgesOk}、顶点处的角接成一圈 ${hemi.linksOk}、可定向 ${hemi.orientable}`,
    );

    // ---------- p3 ----------
    const V3 = 76;
    const E3 = (3 * V3) / 2;
    const F3 = 2 - V3 + E3;
    const sols: [number, number][] = [];
    for (let p = 0; p <= F3; p++) {
      const h = F3 - p;
      if (5 * p + 6 * h === 2 * E3) sols.push([p, h]);
    }
    if (sols.length !== 1) throw new Error('p3 解不唯一');
    console.log(`  [p3] E = ${E3}、F = ${F3}，(五元环, 六元环) = ${JSON.stringify(sols[0])}`);

    // ---------- p4 ----------
    const IV = icosaVertices();
    const IF = icosaFaces(IV);
    /** n 频穹顶：正二十面体每个面切成 n² 块，按坐标去重，推到球面上。 */
    const dome = (n: number) => {
      const ptIndex = new Map<string, number>();
      const pts: Vec[] = [];
      const idx = (p: Vec) => {
        const l = norm(p);
        const q: Vec = [p[0] / l, p[1] / l, p[2] / l]; // 沿半径推到外接球面上（只差一个倍数）
        const k = ptKey(q);
        if (!ptIndex.has(k)) {
          ptIndex.set(k, pts.length);
          pts.push(q);
        }
        return ptIndex.get(k)!;
      };
      const tris: number[][] = [];
      for (const [a, b, c] of IF) {
        const P = (i: number, j: number, k: number) => idx([0, 1, 2].map((t) => (i * IV[a][t] + j * IV[b][t] + k * IV[c][t]) / n) as Vec);
        for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) P(i, j, n - i - j);
        for (let i = 0; i < n; i++)
          for (let j = 0; i + j < n; j++) {
            const k = n - 1 - i - j;
            tris.push([P(i + 1, j, k), P(i, j + 1, k), P(i, j, k + 1)]);
            if (k >= 1) tris.push([P(i, j + 1, k), P(i + 1, j, k), P(i + 1, j + 1, k - 1)]);
          }
      }
      return { pts, tris };
    };
    const { pts: pts4, tris: small } = dome(3);
    const tri4 = checkTriangulation(small);
    if (tri4.F !== 180 || !tri4.ok) throw new Error('p4：造出的穹顶不是 180 块板的三角剖分，和题面对不上');
    const deg4 = new Map<number, number>();
    for (let v = 0; v < pts4.length; v++) deg4.set(v, new Set(small.filter((t) => t.includes(v)).flat()).size - 1);
    const degCount = [...deg4.values()].reduce((m, d) => m.set(d, (m.get(d) ?? 0) + 1), new Map<number, number>());
    console.log(
      `  [p4] 三频穹顶：板 ${tri4.F} 块、杆 ${tri4.E} 根、直接数连接件 ${pts4.length} 个，V−E+F = ${tri4.V - tri4.E + tri4.F}，三角剖分 ${tri4.ok}、可定向 ${tri4.orientable}；` +
        `度数分布 ${JSON.stringify([...degCount.entries()].sort())}`,
    );
    for (const n of [2, 4]) {
      const d = dome(n);
      const c = checkTriangulation(d.tris);
      console.log(`  [p4] ${n} 频穹顶（只作对照）：板 ${c.F} 块、杆 ${c.E} 根、连接件 ${d.pts.length} 个；3F/2 − F + 2 = ${(3 * c.F) / 2 - c.F + 2}`);
    }

    // ---------- 难题、思考题的核对（只打印） ----------
    // p5：7 个顶点的环面（Z_7 上的 {i,i+1,i+3}、{i,i+2,i+3}）、6 个顶点的射影平面（半个正二十面体）
    const t7: number[][] = [];
    for (let i = 0; i < 7; i++) {
      t7.push([i, (i + 1) % 7, (i + 3) % 7]);
      t7.push([i, (i + 2) % 7, (i + 3) % 7]);
    }
    const c7 = checkTriangulation(t7);
    const rp6 = checkTriangulation([
      [1, 2, 3],
      [1, 3, 4],
      [1, 4, 5],
      [1, 5, 6],
      [1, 6, 2],
      [2, 3, 5],
      [3, 4, 6],
      [4, 5, 2],
      [5, 6, 3],
      [6, 2, 4],
    ]);
    console.log(`  [p5] 7 顶点环面：V ${c7.V} E ${c7.E} F ${c7.F} χ ${c7.V - c7.E + c7.F} 三角剖分 ${c7.ok} 可定向 ${c7.orientable}；6 顶点射影平面：V ${rp6.V} E ${rp6.E} F ${rp6.F} χ ${rp6.V - rp6.E + rp6.F} 三角剖分 ${rp6.ok} 可定向 ${rp6.orientable}`);
    const lower = (chi: number) => {
      for (let V = 3; V < 50; V++) if (3 * (V - chi) <= (V * (V - 1)) / 2) return V;
      return NaN;
    };
    console.log(`  [p5] 由 E = 3(V−χ) ≤ V(V−1)/2：环面 V ≥ ${lower(0)}，射影平面 V ≥ ${lower(1)}，球面 V ≥ ${lower(2)}`);
    // p6：正多面体
    const plat: string[] = [];
    for (let p = 3; p <= 30; p++)
      for (let q = 3; q <= 30; q++) {
        const euler = 1 / p + 1 / q > 1 / 2 + 1e-12;
        const angle = (q * ((p - 2) * 180)) / p < 360 - 1e-9;
        if (euler !== angle) throw new Error('p6：两个条件不一致');
        if (euler) {
          const E = Math.round(1 / (1 / p + 1 / q - 1 / 2));
          plat.push(`(${p},${q}):${(2 * E) / q},${E},${(2 * E) / p}`);
        }
      }
    console.log(`  [p6] ${plat.join(' ')}`);
    // p7：挖了空腔的立方体；挖了空腔的相框
    {
      const cav = union('立方体挖空腔', box('外', [0, 0, 0], [3, 3, 3]), box('腔', [1, 1, 1], [2, 2, 2]));
      const fr = frame();
      const frCav = union('相框挖空腔', fr, box('腔', [1.2, -0.4, 0.3], [1.8, 0.4, 0.7]));
      for (const P of [cav, frCav]) {
        const c = polyCounts(P);
        console.log(`  [p7] ${P.name}：V ${c.V} E ${c.E} F ${c.F}，V−E+F = ${c.V - c.E + c.F}；连通的块 ${c.pieces}，每条棱恰在两个面上 ${c.edgesOk}、每个顶点处的面接成一圈 ${c.linksOk}`);
      }
      // 空腔的小立方体整个在相框的实心部分里：‖(x,y)‖∞ ∈ [1,2]、z ∈ [0,1]
      const inFrame = (p: Vec) => Math.max(Math.abs(p[0]), Math.abs(p[1])) > 1 && Math.max(Math.abs(p[0]), Math.abs(p[1])) < 2 && p[2] > 0 && p[2] < 1;
      console.log(`  [p7] 相框里的空腔的 8 个角都在实心部分的内部 ${box('', [1.2, -0.4, 0.3], [1.8, 0.4, 0.7]).pts.every(inFrame)}`);
    }
    // p8：7 顶点环面的对偶：每个国家 6 条边、两两相邻
    const deg = Array.from({ length: 7 }, (_, v) => t7.filter((t) => t.includes(v)).length);
    console.log(`  [p8] 7 顶点环面每个顶点的度 ${deg.join(',')}（对偶里每国 6 条边、7 国两两相邻，因为 E = 21 = C(7,2)）`);

    return {
      p1: { type: 'number', value: i1.chi },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: sols[0][1] },
      p4: { type: 'number', value: pts4.length },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
