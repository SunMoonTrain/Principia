// 独立验算 math.topology.orientability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用讲解里的「有一对指数相同就不可定向」「拉拉链」「剪开再粘」这几条：
// 粘出的曲面一律剖成三角形，数 V − E + F、查三角形能不能一致地定向，再按（χ, 可定向）认是哪一种。
// 单独运行：npx tsx tools/verify/math.topology.orientability.ts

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

/**
 * 一种粘法：2n 条边（逆时针编号，第 i 条从顶点 i 走到顶点 i+1），partner[i] 是和第 i 条粘的边，
 * flip[i] 为真表示第 i 条上逆时针比例 t 的点粘到 partner 上逆时针比例 1−t 的点，为假表示粘到比例 t 的点。
 */
export interface Gluing {
  partner: number[];
  flip: boolean[];
}

/** 字 → 粘法。字写成 [字母, 指数] 的数组。箭头比例 s：指数 +1 的边逆时针比例 t = s，指数 −1 的 t = 1 − s。 */
export function gluingOfWord(word: [string, number][]): Gluing {
  const m = word.length;
  const partner = new Array<number>(m).fill(-1);
  const flip = new Array<boolean>(m).fill(false);
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m; j++)
      if (i !== j && word[i][0] === word[j][0]) {
        partner[i] = j;
        flip[i] = word[i][1] !== word[j][1]; // 指数不同：t ↦ 1 − t
      }
  if (partner.some((p) => p < 0)) throw new Error('每个字母要恰好出现两次');
  return { partner, flip };
}

/** 读字："ab^-1c" 这类写法太麻烦，直接用 a, A（大写表示 −1 次）。 */
export function w(s: string): [string, number][] {
  return [...s].map((ch) => [ch.toLowerCase(), ch === ch.toLowerCase() ? 1 : -1]);
}

export interface Invariants {
  chi: number;
  orientable: boolean;
  /** 每条边都恰好属于两个三角形（没有边界）。 */
  closed: boolean;
  connected: boolean;
}

/**
 * 多边形从中心向每条边上比例 0、½ 的点连线，剖成 4n 个三角形；边上的点按粘法合并。
 * 点的编号：中心 0；第 i 条边上比例 u/4（u = 0…3）的点 1 + 4i + u（u = 4 记成下一条边的 u = 0）。
 */
export function invariants(g: Gluing): Invariants {
  const m = g.partner.length;
  const nPts = 1 + 4 * m;
  const bp = (i: number, u: number) => (u === 4 ? 1 + 4 * ((i + 1) % m) : 1 + 4 * i + u);
  const dsu = new DSU(nPts);
  for (let i = 0; i < m; i++)
    for (let u = 0; u <= 4; u++) {
      const j = g.partner[i];
      dsu.union(bp(i, u), bp(j, g.flip[i] ? 4 - u : u));
    }
  const cls = (p: number) => dsu.find(p);

  // 三角形（逆时针）：(中心, 第 i 条的 0, ½)、(中心, ½, 1)
  type Tri = [number, number, number];
  const tris: Tri[] = [];
  for (let i = 0; i < m; i++) {
    tris.push([0, bp(i, 0), bp(i, 2)]);
    tris.push([0, bp(i, 2), bp(i, 4)]);
  }
  // 边的名字：径向边用它在多边形上的位置（不粘），边上的小段用它中点所在的类
  const edgeKey = (a: number, b: number): string => {
    if (a === 0 || b === 0) return `r${a + b}`;
    // 边上的一小段：a、b 是同一条边上相邻的两个比例点，中点的编号介于两者之间
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    const mid = hi - lo === 2 ? lo + 1 : hi + 1; // 跨过编号回绕的那一段（最后一条边的 ½ 到第 0 条的 0）
    return `b${cls(mid)}`;
  };
  const edges = new Map<string, { ends: [number, number]; uses: { t: number; dir: number }[] }>();
  tris.forEach((t, ti) => {
    for (let e = 0; e < 3; e++) {
      const a = t[e];
      const b = t[(e + 1) % 3];
      const k = edgeKey(a, b);
      const ca = cls(a);
      const cb = cls(b);
      let rec = edges.get(k);
      if (!rec) {
        rec = { ends: [ca, cb], uses: [] };
        edges.set(k, rec);
      }
      if (ca === cb) throw new Error('一条小段的两端粘成了一点，剖分要加细');
      const dir = rec.ends[0] === ca && rec.ends[1] === cb ? 1 : rec.ends[0] === cb && rec.ends[1] === ca ? -1 : NaN;
      if (Number.isNaN(dir)) throw new Error('同名的边两端对不上');
      rec.uses.push({ t: ti, dir });
    }
  });
  // 顶点只有中心和边上比例 0、½ 的点；比例 ¼、¾ 的点只用来给小段起名
    const V = new Set(tris.flat().map(cls)).size;
  const E = edges.size;
  const F = tris.length;
  const closed = [...edges.values()].every((r) => r.uses.length === 2);

  // 一致定向：共用一条边的两个三角形，符号乘走向要相反
  const sign = new Map<number, number>([[0, 1]]);
  const queue = [0];
  let orientable = true;
  const byTri = new Map<number, { rec: { uses: { t: number; dir: number }[] }; dir: number }[]>();
  for (const rec of edges.values()) for (const u of rec.uses) (byTri.get(u.t) ?? byTri.set(u.t, []).get(u.t)!).push({ rec, dir: u.dir });
  while (queue.length) {
    const t = queue.shift()!;
    for (const { rec, dir } of byTri.get(t)!) {
      let skipped = false;
      for (const o of rec.uses) {
        if (o.t === t && o.dir === dir && !skipped) {
          skipped = true;
          continue;
        }
        const want = -(sign.get(t)! * dir) * o.dir;
        if (!sign.has(o.t)) {
          sign.set(o.t, want);
          queue.push(o.t);
        } else if (sign.get(o.t) !== want) orientable = false;
      }
    }
  }
  return { chi: V - E + F, orientable, closed, connected: sign.size === F };
}

/** 按（χ, 可定向）认出正方形能粘出的四种：只在这四种之间判，别的情形返回 null。 */
export function name(inv: Invariants): 'sphere' | 'torus' | 'projective-plane' | 'klein-bottle' | null {
  if (!inv.closed || !inv.connected) return null;
  if (inv.chi === 2 && inv.orientable) return 'sphere';
  if (inv.chi === 0 && inv.orientable) return 'torus';
  if (inv.chi === 1 && !inv.orientable) return 'projective-plane';
  if (inv.chi === 0 && !inv.orientable) return 'klein-bottle';
  return null;
}

/**
 * 正 2n 边形（中心在原点，顶点 k 在角 2πk/2n）把第 i 条边用平面上的变换 T 送到第 j 条上：
 * 量 T(顶点 i) 落在第 j 条的哪一端，定出 flip。
 */
export function geometricGluing(m: number, pairOf: (i: number) => number, T: (i: number, p: [number, number]) => [number, number]): Gluing {
  const vtx = (k: number): [number, number] => [Math.cos((2 * Math.PI * k) / m), Math.sin((2 * Math.PI * k) / m)];
  const partner: number[] = [];
  const flip: boolean[] = [];
  for (let i = 0; i < m; i++) {
    const j = pairOf(i);
    const img0 = T(i, vtx(i));
    const img1 = T(i, vtx(i + 1));
    const near = (a: [number, number], b: [number, number]) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-9;
    let f: boolean;
    if (near(img0, vtx(j)) && near(img1, vtx(j + 1))) f = false;
    else if (near(img0, vtx(j + 1)) && near(img1, vtx(j))) f = true;
    else throw new Error(`变换没有把第 ${i} 条边送到第 ${j} 条上`);
    partner.push(j);
    flip.push(f);
  }
  return { partner, flip };
}

/**
 * 两块多边形沿一对 x 拼起来（p2）：每块的顶点逆时针编号，第 k 条边从顶点 k 走到 k+1；
 * 两条 x 照箭头重合（箭尾对箭尾），要求两块的逆时针走向在 x 上相反（两块分在两侧，不用翻）。
 * 拼好后外圈从某个顶点起逆时针走一圈，记下每条边的字母和指数。
 */
export function joinAlong(x: string, w1: [string, number][], w2: [string, number][]): [string, number][] {
  const i1 = w1.findIndex(([c]) => c === x);
  const i2 = w2.findIndex(([c]) => c === x);
  const m1 = w1.length;
  const m2 = w2.length;
  // 顶点名：A k、B k；先按箭头把 x 的两端粘起来
  const tailHead = (wd: [string, number][], i: number, m: number, P: string) =>
    wd[i][1] === 1 ? [`${P}${i}`, `${P}${(i + 1) % m}`] : [`${P}${(i + 1) % m}`, `${P}${i}`];
  const [t1, h1] = tailHead(w1, i1, m1, 'A');
  const [t2, h2] = tailHead(w2, i2, m2, 'B');
  const alias = new Map<string, string>([
    [t2, t1],
    [h2, h1],
  ]);
  const nm = (v: string) => alias.get(v) ?? v;
  // 逆时针走向：A 块在 x 上从 A i1 走到 A i1+1；B 块从 B i2 走到 B i2+1。两块分在两侧 ⇔ 这两个走向相反
  if (!(nm(`B${i2}`) === `A${(i1 + 1) % m1}` && nm(`B${(i2 + 1) % m2}`) === `A${i1}`)) throw new Error('两块在 x 同侧，要先翻一块');
  // 外圈的有向边：两块除 x 外的边，都按各自的逆时针走向
  const out = new Map<string, { to: string; label: [string, number] }>();
  for (let k = 0; k < m1; k++) if (k !== i1) out.set(`A${k}`, { to: `A${(k + 1) % m1}`, label: w1[k] });
  for (let k = 0; k < m2; k++) if (k !== i2) out.set(nm(`B${k}`), { to: nm(`B${(k + 1) % m2}`), label: w2[k] });
  if (out.size !== m1 + m2 - 2) throw new Error('外圈某个顶点出了两条边');
  const word: [string, number][] = [];
  let v = `A${(i1 + 1) % m1}`;
  for (let s = 0; s < m1 + m2 - 2; s++) {
    const e = out.get(v)!;
    word.push(e.label);
    v = e.to;
  }
  if (v !== `A${(i1 + 1) % m1}`) throw new Error('外圈没有走回出发点');
  return word;
}

/** 两个字只差一个轮换（从另一个顶点起读）。 */
export function sameUpToRotation(a: [string, number][], b: [string, number][]): boolean {
  if (a.length !== b.length) return false;
  const key = (x: [string, number][]) => x.map(([c, e]) => (e === 1 ? c : c.toUpperCase())).join('');
  const ka = key(a);
  const kb = key(b);
  return (kb + kb).includes(ka);
}

export const verification: Verification = {
  lesson: 'math.topology.orientability',
  notes: {
    p1:
      '正六边形第 i 条边配第 i+3 条，64 种箭头画法逐个照粘法把多边形从中心剖成 24 个三角形、边上的点并起来，' +
      '查三角形能不能一致地定向（不用讲解里看指数的那两条）；数不能的。',
    p2:
      '两块的顶点各自编号，两条 x 照箭头把端点粘起来，查两块在 x 两侧（逆时针走向相反），把其余四条边按各自的逆时针走向接成外圈读一遍，' +
      '和五个选项逐个比是不是只差一个轮换。',
    p3:
      'A、D 用坐标：正八边形顶点 k 在角 πk/4，第 i 条配第 i+4 条，A 用平移（把第 i 条的中点挪到第 i+4 条的中点）、D 用 z↦−z，量顶点落到对边的哪一端定出粘的方向；' +
      'B、C、E 照字。都剖成三角形查能不能一致定向。',
    p4: '各字剖成三角形，算 V−E+F 和能否一致定向，（χ, 可定向）=(1, 否) 的才是射影平面。算得 A (2,是) 球面、B (1,否)、C (0,否) 克莱因瓶、D (0,是) 环面、E (1,否)。',
  },
  compute() {
    // ---------- p1 ----------
    let p1 = 0;
    for (let mask = 0; mask < 64; mask++) {
      // 第 i 条边的箭头：第 i 位为 0 沿逆时针（指数 +1），为 1 沿顺时针（指数 −1）
      const word: [string, number][] = Array.from({ length: 6 }, (_, i) => ['abc'[i % 3], (mask >> i) & 1 ? -1 : 1]);
      const inv = invariants(gluingOfWord(word));
      if (!inv.closed || !inv.connected) throw new Error('p1：粘出来应当是闭曲面');
      if (!inv.orientable) p1++;
    }

    // ---------- p2 ----------
    const joined = joinAlong('x', w('xbc'), w('Xcb'));
    const opts2 = ['bcbc', 'bcBC', 'ccbb', 'bcCB', 'cbcb'].map((s) => sameUpToRotation(w(s), joined));
    const p2 = trueOptions(opts2);

    // ---------- p3 ----------
    const m8 = 8;
    const mid = (i: number): [number, number] => {
      const a = (2 * Math.PI * i) / m8;
      const b = (2 * Math.PI * (i + 1)) / m8;
      return [(Math.cos(a) + Math.cos(b)) / 2, (Math.sin(a) + Math.sin(b)) / 2];
    };
    // A：平移。第 i 条用把它的中点挪到第 i+4 条中点的那个平移
    const A = invariants(
      geometricGluing(m8, (k) => (k + 4) % m8, (i, p) => {
        const j = (i + 4) % m8;
        return [p[0] + mid(j)[0] - mid(i)[0], p[1] + mid(j)[1] - mid(i)[1]];
      }),
    );
    const D = invariants(geometricGluing(m8, (k) => (k + 4) % m8, (_i, p) => [-p[0], -p[1]]));
    const B = invariants(gluingOfWord(w('AbcBAC')));
    const C = invariants(gluingOfWord(w('abcCAB')));
    const E = invariants(gluingOfWord(w('abcdBADc')));
    for (const inv of [A, B, C, D, E]) if (!inv.closed || !inv.connected) throw new Error('p3：应当是闭曲面');
    const p3 = trueOptions([A, B, C, D, E].map((x) => x.orientable));

    // ---------- p4 ----------
    const words4 = ['aAbcCB', 'abcCBa', 'abcCaB', 'abcBCA', 'aAbcbc'];
    const p4 = trueOptions(words4.map((s) => name(invariants(gluingOfWord(w(s)))) === 'projective-plane'));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
