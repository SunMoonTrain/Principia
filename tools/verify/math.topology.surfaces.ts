// 独立验算 math.topology.surfaces 的 p1–p4（简单题、中等题），另附讲解的几处核对（单独运行时打印）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.surfaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

class DSU {
  parent: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }
  find(a: number): number {
    while (this.parent[a] !== a) {
      this.parent[a] = this.parent[this.parent[a]];
      a = this.parent[a];
    }
    return a;
  }
  union(a: number, b: number): void {
    this.parent[this.find(a)] = this.find(b);
  }
}

// ---------- 字 ----------
// 字写成字母串：小写是指数 1，大写是指数 −1（如 "abAB" 即 aba⁻¹b⁻¹）。

interface Letter {
  l: string;
  e: 1 | -1;
}
const parse = (w: string): Letter[] => [...w].map((c) => ({ l: c.toLowerCase(), e: c === c.toLowerCase() ? 1 : -1 }));
const show = (w: Letter[]) => w.map((x) => (x.e === 1 ? x.l : x.l.toUpperCase())).join('');

function checkPairs(w: Letter[]): void {
  const cnt = new Map<string, number>();
  for (const x of w) cnt.set(x.l, (cnt.get(x.l) ?? 0) + 1);
  for (const [l, c] of cnt) if (c !== 2) throw new Error(`字 ${show(w)} 里 ${l} 出现 ${c} 次`);
}

/**
 * 顶点类：第 i 条边从顶点 v_i 读到 v_{i+1}（下标模边数）。指数 1 时箭尾 v_i、箭头 v_{i+1}，指数 −1 时反过来。
 * 同一字母的两条边，箭尾粘箭尾、箭头粘箭头。
 */
function vertexClasses(w: Letter[]): number {
  checkPairs(w);
  const n = w.length;
  const d = new DSU(n);
  const ends = (i: number) => (w[i].e === 1 ? [i, (i + 1) % n] : [(i + 1) % n, i]);
  const seen = new Map<string, number>();
  w.forEach((x, i) => {
    const j = seen.get(x.l);
    if (j === undefined) seen.set(x.l, i);
    else {
      const [t1, h1] = ends(j);
      const [t2, h2] = ends(i);
      d.union(t1, t2);
      d.union(h1, h2);
    }
  });
  return new Set(Array.from({ length: n }, (_, i) => d.find(i))).size;
}

/** 讲解的判据：有一个字母两次出现的指数相同就不可定向；都相反时可定向（讲解里这一半不证）。 */
const allOpposite = (w: Letter[]) => {
  const first = new Map<string, number>();
  for (const x of w) {
    const e = first.get(x.l);
    if (e === undefined) first.set(x.l, x.e);
    else if (e === x.e) return false;
  }
  return true;
};

/** 只认「改名、一对边的箭头一起反过来」：按首次出现改名，并让每个字母首次出现的指数是 1。起点不动。 */
function canonFixedStart(w: Letter[]): string {
  const name = new Map<string, string>();
  const flip = new Map<string, number>();
  let k = 0;
  return w
    .map((x) => {
      if (!name.has(x.l)) {
        name.set(x.l, String.fromCharCode(97 + k++));
        flip.set(x.l, x.e);
      }
      const e = x.e * flip.get(x.l)!;
      const c = name.get(x.l)!;
      return e === 1 ? c : c.toUpperCase();
    })
    .join('');
}

// ---------- 由几何的粘合映射读出字 ----------
// 多边形顶点 P_0…P_{n−1} 逆时针排；第 i 条边从 P_i 到 P_{i+1}。给每一对边一个把边 i 送到边 j 的映射 g，
// 看 g(P_i) 是 P_j 还是 P_{j+1}：前者两条边按读的方向对上，指数相同；后者指数相反。

type V2 = [number, number];
const near = (a: V2, b: V2) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9;

function wordFromGluing(P: V2[], pairs: { i: number; j: number; g: (p: V2) => V2 }[]): Letter[] {
  const n = P.length;
  const w: (Letter | null)[] = Array(n).fill(null);
  pairs.forEach(({ i, j, g }, k) => {
    const l = String.fromCharCode(97 + k);
    // 边 i 上的点映到边 j 上：先验它真把边送到边上（取 11 个点）
    for (let s = 0; s <= 10; s++) {
      const p: V2 = [P[i][0] + ((P[(i + 1) % n][0] - P[i][0]) * s) / 10, P[i][1] + ((P[(i + 1) % n][1] - P[i][1]) * s) / 10];
      const q = g(p);
      const a = P[j];
      const b = P[(j + 1) % n];
      const cross = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
      if (Math.abs(cross) > 1e-9) throw new Error('粘合映射没把边送到对边上');
    }
    const gi = g(P[i]);
    let same: boolean;
    if (near(gi, P[j])) same = true;
    else if (near(gi, P[(j + 1) % n])) same = false;
    else throw new Error('粘合映射没把顶点送到顶点');
    w[i] = { l, e: 1 };
    w[j] = { l, e: same ? 1 : -1 };
  });
  if (w.some((x) => x === null)) throw new Error('有边没配对');
  return w as Letter[];
}

// ---------- 正方形字的三角剖分：不靠讲解的判据，直接查闭曲面、V−E+F、能否定向 ----------

interface Tri {
  V: number;
  E: number;
  F: number;
  closed: boolean; // 每条边恰在两个三角形里，每个顶点的链是一个圈
  orientable: boolean;
}

/** 正方形 [0,M]²（M=4N，顶点取 4 的倍数的格点，边的中点、四分点也是格点），按四个字母的字把边上的点照箭头按比例粘起来。 */
function triangulateSquare(word: Letter[], N = 4): Tri {
  checkPairs(word);
  if (word.length !== 4) throw new Error('只管正方形');
  const M = 4 * N;
  const id = (x: number, y: number) => x * (M + 1) + y;
  // 第 i 条边上，从读的起点量起 k 格（0…M）的格点
  const onEdge = (i: number, k: number): number =>
    [id(k, 0), id(M, k), id(M - k, M), id(0, M - k)][i];
  const d = new DSU((M + 1) ** 2);
  const seen = new Map<string, number>();
  word.forEach((x, i) => {
    const j = seen.get(x.l);
    if (j === undefined) {
      seen.set(x.l, i);
      return;
    }
    // 从箭尾量起 s 格：指数 1 时就是读的方向的 s 格，指数 −1 时是 M − s 格
    for (let s = 0; s <= M; s++) {
      const kj = word[j].e === 1 ? s : M - s;
      const ki = x.e === 1 ? s : M - s;
      d.union(onEdge(j, kj), onEdge(i, ki));
    }
  });
  const rep = (x: number, y: number) => d.find(id(x, y));
  type T = [V2, V2, V2];
  const tris: T[] = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const a: V2 = [4 * i, 4 * j];
      const b: V2 = [4 * i + 4, 4 * j];
      const c: V2 = [4 * i + 4, 4 * j + 4];
      const e: V2 = [4 * i, 4 * j + 4];
      tris.push([a, b, c], [a, c, e]);
    }
  const verts = new Set<number>();
  const edges = new Map<number, { ends: [number, number]; uses: { t: number; dir: number }[] }>();
  tris.forEach((t, ti) => {
    for (let k = 0; k < 3; k++) {
      const p = t[k];
      const q = t[(k + 1) % 3];
      const kp = rep(...p);
      const kq = rep(...q);
      verts.add(kp);
      const km = rep((p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      let r = edges.get(km);
      if (!r) {
        r = { ends: [kp, kq], uses: [] };
        edges.set(km, r);
      }
      const dir = r.ends[0] === kp && r.ends[1] === kq ? 1 : -1;
      if (dir === -1 && !(r.ends[0] === kq && r.ends[1] === kp)) throw new Error('边的两端对不上');
      r.uses.push({ t: ti, dir });
    }
  });
  let closed = [...edges.values()].every((r) => r.uses.length === 2);
  // 顶点的链：以 v 为一端的边的那一头当结点（用挨着 v 的四分点认，两头都在 v 的边算两个结点），含 v 的三角形把它在 v 处的两条边连起来；要每个结点度数 2、整体连通
  for (const v of verts) {
    const adj = new Map<number, number[]>();
    tris.forEach((t) => {
      const ks = t.map((p) => rep(...p));
      for (let k = 0; k < 3; k++) {
        if (ks[k] !== v) continue;
        const p = t[k];
        const prev = t[(k + 2) % 3];
        const next = t[(k + 1) % 3];
        const e1 = rep((3 * p[0] + next[0]) / 4, (3 * p[1] + next[1]) / 4);
        const e2 = rep((3 * p[0] + prev[0]) / 4, (3 * p[1] + prev[1]) / 4);
        adj.set(e1, [...(adj.get(e1) ?? []), e2]);
        adj.set(e2, [...(adj.get(e2) ?? []), e1]);
      }
    });
    if ([...adj.values()].some((a) => a.length !== 2)) closed = false;
    const start = adj.keys().next().value as number;
    const seenE = new Set([start]);
    const stack = [start];
    while (stack.length) for (const u of adj.get(stack.pop()!)!) if (!seenE.has(u)) (seenE.add(u), stack.push(u));
    if (seenE.size !== adj.size) closed = false;
  }
  // 定向：每个三角形一个符号 s，共用一条边的两个三角形 s1·dir1 = −s2·dir2
  const sign = new Map<number, number>([[0, 1]]);
  const queue = [0];
  let orientable = true;
  const byTri = new Map<number, { t: number; dir: number }[][]>();
  for (const r of edges.values()) for (const u of r.uses) byTri.set(u.t, [...(byTri.get(u.t) ?? []), r.uses]);
  while (queue.length) {
    const t = queue.shift()!;
    for (const uses of byTri.get(t)!) {
      const mine = uses.find((u) => u.t === t)!;
      for (const o of uses) {
        if (o === mine) continue;
        const want = -sign.get(t)! * mine.dir * o.dir;
        if (!sign.has(o.t)) (sign.set(o.t, want), queue.push(o.t));
        else if (sign.get(o.t) !== want) orientable = false;
      }
    }
  }
  return { V: verts.size, E: edges.size, F: tris.length, closed, orientable };
}

/** 用 χ 和能否定向认出闭曲面（四种以内）；只用来核对讲解的表。 */
function nameOf(chi: number, orientable: boolean): string {
  if (orientable && chi === 2) return '球面';
  if (orientable && chi === 0) return '环面';
  if (!orientable && chi === 1) return '射影平面';
  if (!orientable && chi === 0) return '克莱因瓶';
  return `χ=${chi}${orientable ? '可定向' : '不可定向'}`;
}

// ---------- 讲解的核对（单独运行时打印） ----------

function lessonChecks(): void {
  const lines: string[] = [];
  // 1. 正方形 12 种粘法
  const pairings = [
    { name: '相对的边配对', pos: ['a', 'b', 'a', 'b'] },
    { name: '相邻：下右、上左', pos: ['a', 'a', 'b', 'b'] },
    { name: '相邻：右上、左下', pos: ['a', 'b', 'b', 'a'] },
  ];
  const tally = new Map<string, number>();
  for (const pr of pairings)
    for (const ea of [1, -1] as const)
      for (const eb of [1, -1] as const) {
        // 每个字母第一次出现记 1，第二次记 ea / eb（两对各自同号、异号）
        const firstSeen = new Set<string>();
        const w: Letter[] = pr.pos.map((l) => {
          if (!firstSeen.has(l)) {
            firstSeen.add(l);
            return { l, e: 1 };
          }
          return { l, e: l === 'a' ? ea : eb };
        });
        const tri = triangulateSquare(w);
        const chi = tri.V - tri.E + tri.F;
        const Vw = vertexClasses(w);
        const chiW = Vw - 2 + 1;
        if (chi !== chiW) throw new Error(`${show(w)}：三角剖分 χ=${chi}，字算的 ${chiW}`);
        if (!tri.closed) throw new Error(`${show(w)}：三角剖分不是闭曲面`);
        if (tri.orientable !== allOpposite(w)) throw new Error(`${show(w)}：能否定向和讲解的判据不一致`);
        const same = [ea, eb].filter((e) => e === 1).length; // 指数相同的对数
        const nm = nameOf(chi, tri.orientable);
        const key = `${pr.name === '相对的边配对' ? '相对' : '相邻'}｜相同 ${same} 对｜${nm}`;
        tally.set(key, (tally.get(key) ?? 0) + 1);
        lines.push(`${pr.name} ${show(w)}：V=${Vw}，χ=${chi}，${tri.orientable ? '可定向' : '不可定向'} → ${nm}`);
      }
  lines.push('合计：');
  for (const [k, v] of [...tally].sort()) lines.push(`  ${k}：${v} 种`);

  // 2. 轮换、倒读（倒过来、每个指数改号）、改名不改 V、能否定向、三角剖分的不变量
  const rot = (w: Letter[], k: number) => [...w.slice(k), ...w.slice(0, k)];
  const rev = (w: Letter[]): Letter[] => [...w].reverse().map((x) => ({ l: x.l, e: (-x.e) as 1 | -1 }));
  const ren = (w: Letter[]): Letter[] => w.map((x) => ({ l: x.l === 'a' ? 'b' : x.l === 'b' ? 'a' : x.l, e: x.e }));
  for (const s of ['abAB', 'abaB', 'abab', 'aAbB', 'aabb', 'abBa']) {
    const w = parse(s);
    const base = triangulateSquare(w);
    for (const v of [rot(w, 1), rot(w, 2), rot(w, 3), rev(w), ren(w), rev(rot(w, 1))]) {
      const t = triangulateSquare(v);
      if (t.V - t.E + t.F !== base.V - base.E + base.F || t.orientable !== base.orientable || vertexClasses(v) !== vertexClasses(w))
        throw new Error(`${s} 改写成 ${show(v)} 后不变量变了`);
    }
  }
  lines.push('轮换、倒读、改名：6 个正方形字各 6 种改写，V、χ、能否定向都不变。');

  // 3. 例 1 每一步的字（剪口 c 从 P1 指向 P3；下面一块 P0P1P3，上面一块 P1P2P3）
  //   原字 aabb：P0→P1 a，P1→P2 a，P2→P3 b，P3→P0 b（都指数 1）。
  //   下块从 P0 逆时针：P0→P1（a，同向）、P1→P3（c，箭头 P1→P3，同向）、P3→P0（b，同向）= acb
  //   上块从 P1 逆时针：P1→P2（a）、P2→P3（b）、P3→P1（c，箭头反向）= abC
  //   翻过来 = 倒读 = cBA。把 A 贴到下块的 a 上。下块 acb 从 a 的终点 P1 读起是 cba；
  //   沿 a 拼接：新多边形的边界 = 下块去掉 a 后的 (c b)（从 P1 起）接上上块去掉 A 后的部分。
  const lower = parse('acb');
  const upper = parse('abC');
  const flipped = rev(upper);
  if (show(flipped) !== 'cBA') throw new Error('例 1 翻过来的字算错');
  // 拼接：两块沿一对边粘起，新字 = 下块从 a 之后读到 a 之前 + 翻过的上块从 A 之后读到 A 之前
  const after = (w: Letter[], l: string) => {
    const k = w.findIndex((x) => x.l === l);
    return [...w.slice(k + 1), ...w.slice(0, k)];
  };
  const glued = [...after(lower, 'a'), ...after(flipped, 'a')];
  lines.push(`例 1：下块 ${show(lower)}，上块 ${show(upper)}，翻过来 ${show(flipped)}，沿 a 拼成 ${show(glued)}（例 1 写 cbcB）。`);
  // 拼出的字和 abaB（克莱因瓶）只差改名
  const tK = triangulateSquare(parse('abaB'));
  const tG = triangulateSquare(glued);
  lines.push(
    `  ${show(glued)} 三角剖分：χ=${tG.V - tG.E + tG.F}，${tG.orientable ? '可定向' : '不可定向'}；abaB：χ=${tK.V - tK.E + tK.F}，${tK.orientable ? '可定向' : '不可定向'}；改名后相同：${canonFixedStart(glued) === canonFixedStart(parse('abaB'))}`,
  );
  // 不翻直接贴：下块 a 和上块 a 都沿逆时针，按箭头贴上两块落在同一侧（叠在一起），所以要翻；倒读后 A 与 a 方向相反，拼得上
  // 4. 例 2：abab 在 Q=[−1,1]² 上的粘法是 z ~ −z
  const Q: V2[] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  const neg = (p: V2): V2 => [-p[0], -p[1]];
  const w2 = wordFromGluing(Q, [
    { i: 0, j: 2, g: neg },
    { i: 1, j: 3, g: neg },
  ]);
  lines.push(`例 2：Q 上 z~−z 读出的字 ${show(w2)}（应为 abab）。`);
  // r(z) = ‖z‖∞ z/|z| 是到 D² 的双射、r(−z) = −r(z)：在格点上查单射、像在 D² 里、边送到圆周
  let rOk = true;
  const r = (z: V2): V2 => {
    const L = Math.hypot(...z);
    if (L === 0) return [0, 0];
    const m = Math.max(Math.abs(z[0]), Math.abs(z[1]));
    return [(m / L) * z[0], (m / L) * z[1]];
  };
  const pts: V2[] = [];
  for (let i = -20; i <= 20; i++) for (let j = -20; j <= 20; j++) pts.push([i / 20, j / 20]);
  const imgs = pts.map(r);
  for (let a = 0; a < pts.length; a++) {
    const im = imgs[a];
    const onBd = Math.max(Math.abs(pts[a][0]), Math.abs(pts[a][1])) === 1;
    if (Math.hypot(...im) > 1 + 1e-12 || (onBd && Math.abs(Math.hypot(...im) - 1) > 1e-12)) rOk = false;
    if (!near(r(neg(pts[a])), neg(im))) rOk = false;
    for (let b = a + 1; b < pts.length; b++) if (near(im, imgs[b])) rOk = false;
  }
  lines.push(`  r 在 41×41 格点上单射、边到圆周、r(−z)=−r(z)：${rOk}`);

  // 5. 「aa⁻¹ 是球面」的 h：|h|=1，弦两端同值，别处单射，映满（按纬线反解）
  const h = (x: number, y: number): [number, number, number] => {
    const rho = Math.sqrt(Math.max(0, 1 - x * x));
    if (rho === 0) return [x, 0, 0];
    return [x, rho * Math.cos((Math.PI * y) / rho), rho * Math.sin((Math.PI * y) / rho)];
  };
  let hOk = true;
  for (let i = -49; i <= 49; i++) {
    const x = i / 50;
    const rho = Math.sqrt(1 - x * x);
    const top = h(x, rho);
    const bot = h(x, -rho);
    if (Math.hypot(top[0] - bot[0], top[1] - bot[1], top[2] - bot[2]) > 1e-12) hOk = false; // 圆周上 (x,y)~(x,−y)
    const seenH: [number, number, number][] = [];
    for (let k = -39; k <= 39; k++) {
      const v = h(x, (rho * k) / 40);
      if (Math.abs(Math.hypot(...v) - 1) > 1e-12) hOk = false;
      if (seenH.some((u) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) < 1e-12)) hOk = false;
      seenH.push(v);
    }
  }
  // 两极 (±1,0) 附近连续：x→±1 时 h→(±1,0,0)
  const hp = h(0.999999, 0.001);
  if (Math.hypot(hp[0] - 1, hp[1], hp[2]) > 1e-2) hOk = false;
  // 映满：任取 S² 上的点 (w1,w2,w3)，x=w1，角 = atan2(w3,w2) ∈ (−π,π]，y = ρ·角/π
  for (let k = 0; k < 500; k++) {
    const th = Math.acos(1 - (2 * (k + 0.5)) / 500);
    const ph = 2.399963 * k;
    const w: [number, number, number] = [Math.cos(th), Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph)];
    const rho = Math.sqrt(1 - w[0] * w[0]);
    const ang = Math.atan2(w[2], w[1]);
    const back = h(w[0], (rho * ang) / Math.PI);
    if (Math.hypot(back[0] - w[0], back[1] - w[1], back[2] - w[2]) > 1e-9) hOk = false;
  }
  lines.push(`「aa⁻¹ 是球面」的 h：模长 1、弦两端同值、弦内单射、映满、两端连续：${hOk}`);

  // 6. 第 5 题：克莱因瓶 abaB（左右 (0,y)~(1,y)，上下 (x,0)~(1−x,1)）横剪与竖剪
  //   在 40×40 的格子上剪，数连通块，并查每块能否给格子一致地定向（剪下的是带边的条带：能定向是圆柱面，不能是莫比乌斯带）
  lines.push(...cutKlein());

  // 7. 第 2 题的顶点类（列出来）
  const w2p = parse('abcbcA');
  lines.push(`第 2 题 abcbca⁻¹：顶点类 ${vertexClasses(w2p)} 个，χ=${vertexClasses(w2p) - 3 + 1}，${allOpposite(w2p) ? '可定向' : '不可定向'}`);

  // 8. 第 3 题各选项的字和每个字母的两个指数
  const O: V2[] = Array.from({ length: 8 }, (_, k) => [Math.cos((k * Math.PI) / 4), Math.sin((k * Math.PI) / 4)]);
  const midO = (i: number): V2 => [(O[i][0] + O[(i + 1) % 8][0]) / 2, (O[i][1] + O[(i + 1) % 8][1]) / 2];
  const wA = wordFromGluing(O, [0, 1, 2, 3].map((i) => ({ i, j: i + 4, g: neg })));
  const wC = wordFromGluing(
    O,
    [0, 1, 2, 3].map((i) => {
      const T: V2 = [midO(i + 4)[0] - midO(i)[0], midO(i + 4)[1] - midO(i)[1]];
      return { i, j: i + 4, g: ([x, y]: V2): V2 => [x + T[0], y + T[1]] };
    }),
  );
  for (const [name, w] of [
    ['A', wA],
    ['B', parse('AbcBAC')],
    ['C', wC],
    ['D', parse('abcdBADc')],
    ['E', parse('abcCAB')],
  ] as const) {
    const ex = new Map<string, number[]>();
    for (const x of w) ex.set(x.l, [...(ex.get(x.l) ?? []), x.e]);
    const desc = [...ex].map(([l, es]) => `${l}:${es.map((e) => (e === 1 ? '+1' : '−1')).join('、')}`).join('；');
    lines.push(`第 3 题 ${name}：${show(w)}（${desc}）V=${vertexClasses(w)} → ${allOpposite(w) ? '可定向' : '不可定向'}`);
  }

  console.log(lines.join('\n'));
}

/** 克莱因瓶 abaB 的正方形 [0,1]²：沿 y=¼、y=¾ 横剪两刀，或沿 x=¼、x=¾ 竖剪两刀，各剩几块、每块能否定向。 */
function cutKlein(): string[] {
  const out: string[] = [];
  const N = 40; // 格子 N×N 小正方形
  // 小正方形 (i,j) 中心 ((i+½)/N, (j+½)/N)；粘合：右边一列 i=N−1 接左边 i=0 同一 j；上边一行 j=N−1 接下边 j=0、i 换成 N−1−i（翻过来）
  for (const dir of ['横', '竖'] as const) {
    const cuts = [N / 4, (3 * N) / 4]; // 剪在格线上：第 N/4、3N/4 条格线
    const d = new DSU(N * N);
    const cell = (i: number, j: number) => i * N + j;
    // 相邻关系带一个「翻不翻」：格内、左右平移粘合不翻，上下 (x,1)~(1−x,0) 翻
    const links: [number, number, number][] = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        // 横向邻居 (i+1,j)：隔着竖线 x=(i+1)/N
        if (i + 1 < N && !(dir === '竖' && cuts.includes(i + 1))) links.push([cell(i, j), cell(i + 1, j), 1]);
        if (j + 1 < N && !(dir === '横' && cuts.includes(j + 1))) links.push([cell(i, j), cell(i, j + 1), 1]);
      }
    // 左右粘：x=0 与 x=1（剪线不在这里），平移，不翻
    for (let j = 0; j < N; j++) links.push([cell(N - 1, j), cell(0, j), 1]);
    // 上下粘：(x,1) 接 (1−x,0)，左右翻了过来
    for (let i = 0; i < N; i++) links.push([cell(i, N - 1), cell(N - 1 - i, 0), -1]);
    for (const [u, v] of links) d.union(u, v);
    // 每块：给格子一个正负号，跨过一条连接乘上它的「翻不翻」；对不上的块不可定向（带边的条带即莫比乌斯带），对得上的是圆柱面
    const nbr = new Map<number, [number, number][]>();
    for (const [u, v, f] of links) {
      nbr.set(u, [...(nbr.get(u) ?? []), [v, f]]);
      nbr.set(v, [...(nbr.get(v) ?? []), [u, f]]);
    }
    const sgn = new Map<number, number>();
    const bad = new Set<number>();
    for (let k = 0; k < N * N; k++) {
      if (sgn.has(k)) continue;
      sgn.set(k, 1);
      const st = [k];
      while (st.length) {
        const u = st.pop()!;
        for (const [o, f] of nbr.get(u) ?? []) {
          const want = sgn.get(u)! * f;
          if (!sgn.has(o)) (sgn.set(o, want), st.push(o));
          else if (sgn.get(o) !== want) bad.add(d.find(k));
        }
      }
    }
    const comps = new Map<number, number[]>();
    for (let k = 0; k < N * N; k++) comps.set(d.find(k), [...(comps.get(d.find(k)) ?? []), k]);
    const descr: string[] = [];
    for (const cells of comps.values()) {
      const js = new Set(cells.map((k) => k % N));
      const is = new Set(cells.map((k) => Math.floor(k / N)));
      descr.push(`${cells.length} 格（行 ${Math.min(...js)}–${Math.max(...js)}，列 ${Math.min(...is)}–${Math.max(...is)}），${bad.has(d.find(cells[0])) ? '不可定向：莫比乌斯带' : '可定向：圆柱面'}`);
    }
    out.push(`第 5 题 克莱因瓶${dir}着剪两刀（${dir === '横' ? 'y' : 'x'}=¼、¾）：${comps.size} 块：${descr.join('；')}`);
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.topology.surfaces',
  notes: {
    p1:
      '不套讲解：在正方形顶点 P0=(0,0)…P3=(0,1) 上写出两个粘合映射 (x,0)↦(x,1)、(1,y)↦(0,1−y)，看把读的起点送到对边的起点还是终点，' +
      '读出字 abaB；起点固定在左下角，只允许改名和一对箭头一起反过来，按首次出现改名、首次指数取 1 规范化后逐项比。',
    p2: '六条边 v_i→v_{i+1}，指数 −1 时箭尾、箭头对调；同一字母箭尾粘箭尾、箭头粘箭头，并查集数顶点类。',
    p3:
      '复核时照新题面重写（正八边形 aba⁻¹b⁻¹cdc⁻¹d⁻¹）：顶点取 e^{ikπ/4}，每条边按箭头从箭尾到箭头参数化，' +
      '同一字母两条边的参数 0、1 两端用并查集并起来，数出顶点类；含 v0 的一类里各角的张角由坐标量出再相加，' +
      '缩放后合成 360°，k = 和 ÷ 360。错答 (1, 8)（角数）、(4, 3)、(1, 1080) 在 exact 下都判错。',
    p4:
      '朝向记成 {u, −u}；记下的 (u1,u2) 补上 u3=√(1−u1²−u2²) 还原 u。A、B、C、D 直接算；' +
      'E 在 D² 里取 21×21 格点和圆周上 24 个点，两两比「还原出的 u 相差 ±」与「都在圆周上且互为相反数」是否一致。',
  },
  compute() {
    // ---------- p1 ----------
    const S: V2[] = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    const rule = wordFromGluing(S, [
      { i: 0, j: 2, g: ([x]) => [x, 1] }, // 下边 (x,0) 接上边 (x,1)
      { i: 1, j: 3, g: ([, y]) => [0, 1 - y] }, // 右边 (1,y) 接左边 (0,1−y)
    ]);
    const target = canonFixedStart(rule);
    const opts1 = ['ABaB', 'Abab', 'bAba', 'baBa', 'aBAb'];
    const p1 = trueOptions(opts1.map((s) => canonFixedStart(parse(s)) === target));

    // ---------- p2 ----------
    const p2 = vertexClasses(parse('abcbcA'));

    // ---------- p3 ----------
    // 复核时照新题面重写：正八边形 aba⁻¹b⁻¹cdc⁻¹d⁻¹，（1）顶点粘成几个点，（2）含 v0 的一类里各角的张角之和（度）。
    // 不用 vertexClasses：在正八边形的坐标上，每条边按箭头写出「从箭尾到箭头」的参数化，
    // 同一字母的两条边把参数相同的点粘在一起；取参数 0（箭尾）和 1（箭头）两端，用并查集把顶点坐标并起来。
    // 张角从坐标直接量：顶点 v_k 处两条边的方向夹角。
    const word3 = parse('abABcdCD');
    checkPairs(word3);
    const O: V2[] = Array.from({ length: 8 }, (_, k) => [Math.cos((k * Math.PI) / 4), Math.sin((k * Math.PI) / 4)]);
    const edgeAt = (i: number, t: number): V2 => {
      const [from, to] = word3[i].e === 1 ? [O[i], O[(i + 1) % 8]] : [O[(i + 1) % 8], O[i]];
      return [from[0] + t * (to[0] - from[0]), from[1] + t * (to[1] - from[1])];
    };
    const idx = (p: V2) => O.findIndex((v) => near(v, p));
    const d3 = new DSU(8);
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++)
        if (word3[i].l === word3[j].l)
          for (const t of [0, 1]) d3.union(idx(edgeAt(i, t)), idx(edgeAt(j, t)));
    const roots3 = Array.from({ length: 8 }, (_, k) => d3.find(k));
    const classCount3 = new Set(roots3).size;
    const angleAt = (k: number) => {
      const a = O[(k + 7) % 8];
      const b = O[(k + 1) % 8];
      const u: V2 = [a[0] - O[k][0], a[1] - O[k][1]];
      const v: V2 = [b[0] - O[k][0], b[1] - O[k][1]];
      return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI;
    };
    const angleSum3 = Math.round(
      roots3.reduce((s, r, k) => (r === roots3[0] ? s + angleAt(k) : s), 0) * 1e6,
    ) / 1e6;
    // （2）缩放后这一类的角合起来是 360°，每个角缩成原来的 1/k，k = 原来的和 ÷ 360，要是整数才填得进 exact 的元组。
    const k3 = angleSum3 / 360;
    if (Math.abs(k3 - Math.round(k3)) > 1e-9) throw new Error(`p3 的 k 不是整数：${k3}`);
    const p3 = [classCount3, Math.round(k3)];

    // ---------- p4 ----------
    type V3 = [number, number, number];
    const sameDir = (u: V3, v: V3) =>
      Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) < 1e-6 || Math.hypot(u[0] + v[0], u[1] + v[1], u[2] + v[2]) < 1e-6; // 圆周上的点补出的 u3 是 √(10⁻¹⁶) 量级，容差放到 10⁻⁶
    const lift = ([a, b]: V2): V3 => [a, b, Math.sqrt(Math.max(0, 1 - a * a - b * b))];
    const record = (u: V3): V2 => (u[2] >= 0 ? [u[0], u[1]] : [-u[0], -u[1]]);
    const A4 = sameDir([0.6, 0, 0.8], [0.6, 0, -0.8]);
    const B4 = sameDir(lift([0.6, 0.8]), lift([-0.6, -0.8]));
    const C4 = sameDir(lift([0.3, 0.4]), lift([-0.3, -0.4]));
    const D4 = near(record([0.6, 0, -0.8]), [-0.6, 0]);
    const disk: V2[] = [];
    for (let i = -10; i <= 10; i++)
      for (let j = -10; j <= 10; j++) if (i * i + j * j < 100) disk.push([i / 10, j / 10]);
    for (let k = 0; k < 24; k++) disk.push([Math.cos((k * Math.PI) / 12), Math.sin((k * Math.PI) / 12)]);
    let E4 = true;
    for (let a = 0; a < disk.length; a++)
      for (let b = 0; b < disk.length; b++) {
        if (a === b) continue;
        const z = disk[a];
        const w = disk[b];
        const lhs = sameDir(lift(z), lift(w));
        const onC = (p: V2) => Math.abs(Math.hypot(...p) - 1) < 1e-12;
        const rhs = onC(z) && onC(w) && near(z, [-w[0], -w[1]]);
        if (lhs !== rhs) E4 = false;
      }
    const p4 = trueOptions([A4, B4, C4, D4, E4]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  lessonChecks();
  process.exitCode = runVerification(verification) ? 0 : 1;
}
