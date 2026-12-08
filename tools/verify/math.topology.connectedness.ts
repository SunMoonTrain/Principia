// 独立验算 math.topology.connectedness 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.connectedness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------- 有限拓扑空间：{0,…,n−1} 的子集写成掩码 ----------------

type Mask = number;

/** {0,…,n−1} 上的全部拓扑：枚举子集族，留下含 ∅、全集，两两的并、交都在族里的（有限族由此得任意并、有限交）。 */
function allTopologies(n: number): Mask[][] {
  const full = (1 << n) - 1;
  const m = 1 << n;
  const out: Mask[][] = [];
  for (let fam = 0; fam < 2 ** m; fam++) {
    if (!(fam & 1) || !((fam >> full) & 1)) continue;
    const sets: Mask[] = [];
    for (let s = 0; s < m; s++) if ((fam >> s) & 1) sets.push(s);
    let ok = true;
    for (const a of sets) {
      for (const b of sets) {
        if (!((fam >> (a | b)) & 1) || !((fam >> (a & b)) & 1)) {
          ok = false;
          break;
        }
      }
      if (!ok) break;
    }
    if (ok) out.push(sets);
  }
  return out;
}

/** 照定义判子空间 A 连通：子空间的开集是 U ∩ A；没有两个不相交的非空开集并起来是 A。 */
function isConnectedSub(T: Mask[], A: Mask): boolean {
  const opens = [...new Set(T.map((U) => U & A))];
  for (const U of opens)
    for (const V of opens) if (U !== 0 && V !== 0 && (U & V) === 0 && (U | V) === A) return false;
  return true;
}

// ---------------- ℝ 上有限个区间的并 ----------------

interface Interval {
  lo: number;
  hi: number;
  loClosed: boolean;
  hiClosed: boolean;
}

const closedPt = (x: number): Interval => ({ lo: x, hi: x, loClosed: true, hiClosed: true });

/** 两个区间的交（空集返回 null）。 */
function intersect(I: Interval, J: Interval): Interval | null {
  let lo: number, loClosed: boolean, hi: number, hiClosed: boolean;
  if (I.lo > J.lo) [lo, loClosed] = [I.lo, I.loClosed];
  else if (I.lo < J.lo) [lo, loClosed] = [J.lo, J.loClosed];
  else [lo, loClosed] = [I.lo, I.loClosed && J.loClosed];
  if (I.hi < J.hi) [hi, hiClosed] = [I.hi, I.hiClosed];
  else if (I.hi > J.hi) [hi, hiClosed] = [J.hi, J.hiClosed];
  else [hi, hiClosed] = [I.hi, I.hiClosed && J.hiClosed];
  if (lo < hi || (lo === hi && loClosed && hiClosed)) return { lo, hi, loClosed, hiClosed };
  return null;
}

/** 区间在 ℝ 里的闭包。 */
const closureOf = (J: Interval): Interval => ({ lo: J.lo, hi: J.hi, loClosed: true, hiClosed: true });

/**
 * 有限个区间的并分成一段段：按左端排序，重叠、或在同一点相接且这一点属于其中一个时并成一段。
 * 每一段是区间（任意两数之间的数都在里面），由讲解的定理连通；不同段之间夹着不属于并集的点。
 */
function pieces(parts: Interval[]): Interval[] {
  const sorted = [...parts].sort((a, b) => a.lo - b.lo || Number(b.loClosed) - Number(a.loClosed));
  const out: Interval[] = [];
  for (const J of sorted) {
    const I = out[out.length - 1];
    if (I && (J.lo < I.hi || (J.lo === I.hi && (I.hiClosed || J.loClosed)))) {
      if (J.hi > I.hi || (J.hi === I.hi && J.hiClosed)) {
        I.hiClosed = J.hi > I.hi ? J.hiClosed : I.hiClosed || J.hiClosed;
        I.hi = J.hi;
      }
    } else out.push({ ...J });
  }
  return out;
}

/** 若干段（下标集合 S）的并在子空间 X 里是不是开集：S 里每一段都不碰 S 外各段在 ℝ 里的闭包。 */
function unionIsOpenInX(ps: Interval[], S: Set<number>): boolean {
  for (const i of S) for (let j = 0; j < ps.length; j++) if (!S.has(j) && intersect(ps[i], closureOf(ps[j]))) return false;
  return true;
}

// ---------------- 字母：平面上的图（顶点、边；边可以是圈、可以重边） ----------------

interface Graph {
  n: number;
  edges: [number, number][];
}

/** 每条边细分成三段（加两个点），得到没有圈、没有重边的简单图；返回邻接表和每条原边的一个内点。 */
function subdivide(g: Graph): { adj: number[][]; inner: number[] } {
  const adj: number[][] = Array.from({ length: g.n }, () => []);
  const inner: number[] = [];
  const link = (a: number, b: number) => {
    adj[a].push(b);
    adj[b].push(a);
  };
  for (const [u, v] of g.edges) {
    const p = adj.length;
    adj.push([], []);
    link(u, p);
    link(p, p + 1);
    link(p + 1, v);
    inner.push(p);
  }
  return { adj, inner };
}

/** 去掉顶点 x 以后剩下的连通块个数（x = −1 表示不去）。 */
function componentsWithout(adj: number[][], x: number): number {
  const seen = new Array<boolean>(adj.length).fill(false);
  if (x >= 0) seen[x] = true;
  let count = 0;
  for (let s = 0; s < adj.length; s++) {
    if (seen[s]) continue;
    count++;
    const stack = [s];
    seen[s] = true;
    while (stack.length) {
      const u = stack.pop()!;
      for (const w of adj[u])
        if (!seen[w]) {
          seen[w] = true;
          stack.push(w);
        }
    }
  }
  return count;
}

/**
 * 去掉一点后的连通块个数分布（同胚不变量）：k → 去掉后剩 k 块的点有几个；边的内点无穷多，记 Infinity。
 * 度为 2 的顶点和边的内点一样，被 Infinity 吸收。
 */
function cutProfile(g: Graph): string {
  const { adj, inner } = subdivide(g);
  const profile = new Map<number, number>();
  for (const p of inner) profile.set(componentsWithout(adj, p), Infinity);
  for (let v = 0; v < g.n; v++) {
    const k = componentsWithout(adj, v);
    if (profile.get(k) !== Infinity) profile.set(k, (profile.get(k) ?? 0) + 1);
  }
  return [...profile.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([k, c]) => `${k}:${c === Infinity ? '∞' : c}`)
    .join(' ');
}

/** 把度为 2、两头接两条不同边的顶点抹掉（两条边接成一条），直到抹不动；只剩一个圈时停在一个点上。 */
function reduce(g: Graph): Graph {
  let edges = g.edges.map((e) => [...e] as [number, number]);
  let alive = Array.from({ length: g.n }, (_, i) => i);
  for (;;) {
    const deg = (v: number) => edges.reduce((d, [a, b]) => d + (a === v ? 1 : 0) + (b === v ? 1 : 0), 0);
    const v = alive.find((x) => deg(x) === 2 && !edges.some(([a, b]) => a === x && b === x));
    if (v === undefined) break;
    const inc = edges.filter(([a, b]) => a === v || b === v);
    const ends = inc.map(([a, b]) => (a === v ? b : a));
    edges = edges.filter((e) => !inc.includes(e));
    edges.push([ends[0], ends[1]]);
    alive = alive.filter((x) => x !== v);
  }
  const index = new Map(alive.map((x, i) => [x, i]));
  return { n: alive.length, edges: edges.map(([a, b]) => [index.get(a)!, index.get(b)!]) };
}

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1))
    for (let pos = 0; pos <= p.length; pos++) out.push([...p.slice(0, pos), n - 1, ...p.slice(pos)]);
  return out;
}

/** 多重图同构：枚举顶点的排列，比较无序边的多重集。 */
function isomorphic(g: Graph, h: Graph): boolean {
  if (g.n !== h.n || g.edges.length !== h.edges.length) return false;
  const key = (es: [number, number][]) =>
    es
      .map(([a, b]) => (a <= b ? `${a}-${b}` : `${b}-${a}`))
      .sort()
      .join(',');
  const target = key(h.edges);
  return permutations(g.n).some((p) => key(g.edges.map(([a, b]) => [p[a], p[b]])) === target);
}

/** 不带衬线的大写字母当作平面上的图。 */
const LETTERS: Record<string, Graph> = {
  C: { n: 2, edges: [[0, 1]] }, // 一条弧
  D: { n: 2, edges: [[0, 1], [0, 1]] }, // 竖线和右边的弧，上下两头接在一起
  E: { n: 6, edges: [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]] }, // 竖线的上、中、下三点 0、1、2，三条横线右端 3、4、5
  I: { n: 2, edges: [[0, 1]] },
  O: { n: 1, edges: [[0, 0]] }, // 一个圈
  S: { n: 2, edges: [[0, 1]] },
  T: { n: 4, edges: [[0, 1], [0, 2], [0, 3]] }, // 交点 0，左、右、下三头
  U: { n: 2, edges: [[0, 1]] },
  X: { n: 5, edges: [[0, 1], [0, 2], [0, 3], [0, 4]] }, // 交叉点 0，四头
  Y: { n: 4, edges: [[0, 1], [0, 2], [0, 3]] }, // 分叉点 0，三头
};

// ---------------- ℝ² 的小工具 ----------------

type Pt = [number, number];
const d2 = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1]);

/** 在 [0,1] 上用二分找 g(t) = r（g 连续，g(0) < r < g(1)）。 */
function bisect(g: (t: number) => number, r: number): number {
  let a = 0;
  let b = 1;
  for (let k = 0; k < 200; k++) {
    const m = (a + b) / 2;
    if (g(m) < r) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 参数曲线 γ 在检验参数上的连续性：|δ| 取 10^−3…10^−9 时 d₂(γ(t), γ(t+δ)) ≤ L(t)|δ|。 */
function lipschitzNear(gamma: (t: number) => Pt, ts: number[], L: (t: number) => number, inDomain: (t: number) => boolean): boolean {
  for (const t of ts)
    for (let k = 3; k <= 9; k++)
      for (const s of [1, -1]) {
        const u = t + s * 10 ** -k;
        if (!inDomain(u)) continue;
        // 用实际取到的 u − t（浮点数相加有舍入），留 10^−6 的相对余量
        if (d2(gamma(t), gamma(u)) > L(t) * Math.abs(u - t) * (1 + 1e-6)) return false;
      }
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.connectedness',
  notes: {
    p1:
      '不连通的找分离：取 X 上连续的 g 和数 c，集合里没有 g = c 的点、两边都有点，则 {g<c}、{g>c} 落在集合里的部分是分离。' +
      'A：g(x) = x、c = 1/2（(1/2)³ = 1/8 < 1/2，用整数比较），0、1 在集合里；另在 k/100（|k| ≤ 2000）上用整数核对集合是 [−1,0]∪[1,+∞)；B：g = x²+y²、c = 1（集合正好去掉 g = 1），(0,0)、(2,0) 在里面；D：g = y、c = 1/2（⌊x⌋ 是整数），(0,0)、(1,1) 在里面；三条都在检验点上核对。' +
      '连通的写成区间的连续像：C 是 t ↦ (t, sin(1/t)) 在 (0,+∞) 上的像，E 是 t ↦ (cos t, sin 2t) 在 ℝ 上的像；在检验参数上核对局部利普希茨界（C 在 [t/2, 3t/2] 上 |γ′| ≤ √(1+16/t⁴)，E 处处 |γ′| ≤ √5），δ 取 10^−3…10^−9。由区间连通、连续像连通，C、E 连通。',
    p2:
      'X 的四块 {0}、[1,2)、(2,3]、{5} 写成区间，按左端排序、只在重叠或相接点属于其中一块时合并，合不起来：[1,2) 和 (2,3] 相接于不在 X 里的 2。' +
      '每一块是区间，连通；对 X 的既开又闭集 S，(S, X∖S) 是分离（S 非空非全集时），由「连通集落在分离的一边」每一块整个在 S 里或整个在外，S 是若干块的并。' +
      '反过来逐个核对 2⁴ 个并：每块不碰别的块在 ℝ 里的闭包（[1,2) 与 [2,3] 不交、(2,3] 与 [1,2] 不交），所以并和它的补都是 X 的开集；共 16 个。',
    p3:
      '字母当作图：C、I、S、U 一条边两个端点，D 两条边接同一对点，O 一个圈，E 是竖线上中下三点加三条横线（上下两角是度 2 的点），T、Y 一个三岔点，X 一个四岔点。' +
      '同一类：把度为 2 的点抹掉（两条边接成一条）以后多重图同构，就是「弯一弯、拉一拉」能重合。不同类：每条边细分成三段，数去掉一点后剩几块，得「去掉后剩 k 块的点有几个」（边的内点无穷多），这是同胚不变量；' +
      '弧 {1:2, 2:∞}，圆 {1:∞}，三岔 {1:3, 2:∞, 3:1}，四岔 {1:4, 2:∞, 4:1}，四类两两不同，同类的分布也一致。',
    p4:
      'A：z ↦ d(x,z) 满足 |d(x,z)−d(x,w)| ≤ d(z,w)，连续；X 连通，像是区间，含 0 和 d(x,y)，所以含 r。在四个连通度量空间上取连到 y 的路径 γ，二分找 d(x,γ(t)) = r：[0,5] 配 |·|、圆周配弦长、单位正方形配 d₁ 和 d∞、sin(1/x) 在 [0.05,1] 上的图像配 d₂，r 取 d(x,y) 的 1/7…6/7，误差都在 10^−9 内。对照：不连通的 [0,1]∪[2,3] 里 x=0、y=3、r=1.5 找不到 z。' +
      'B：余有限拓扑的两个非空开集 X∖F₁、X∖F₂ 相交（X 无限，F₁∪F₂ 有限），没有分离；在 X = ℕ、几组样本 F₁、F₂ 上核对 max(F₁∪F₂)+1 在两个开集里；对照：2–4 个点的有限集上余有限拓扑就是离散拓扑，不连通。' +
      'C、E 举反例，D 证明再在有限空间上穷举：枚举 1–4 个点上的全部拓扑（1、4、29、355 个）。C：找连通的 A₁、A₂ 而交不连通的，最小的在 4 个点上；连续的例子是圆周的上、下两个闭半圆，交是 (1,0)、(−1,0) 两点（B((1,0),1) 只含其中一点，两点离散）。' +
      'D：f(X) 是 ℝ 的连通集即区间；两个有理数 a < b 之间有无理数 a+(b−a)/√2，含两点的区间不在 ℚ 里，像只有一点；有限空间上穷举 X 连通、f 取值在 {0,1,2}（像有限，各值在 ℝ 里能用小开区间单独隔开，连续等价于每个纤维都开）时 f 都是常值。' +
      'E：两个点的离散空间去掉哪一点都只剩一点，连通，自己却不连通；穷举找到的最小反例正是它。',
  },
  compute() {
    // ---------- p1 ----------
    const grid: number[] = [];
    for (let k = -2000; k <= 2000; k++) grid.push(k / 100);
    // A：{x : x³ ≥ x}，x = num/den（den > 0）时 x³ ≥ x ⇔ num³ ≥ num·den²，全用整数比较
    const inA = (num: number, den: number) => num ** 3 >= num * den ** 2;
    // g(x) = x、c = 1/2：(1/2)³ = 1/8 < 1/2，1/2 不在集合里；0、1 在
    if (!(inA(0, 1) && inA(1, 1) && !inA(1, 2))) throw new Error('p1 A：分离的见证不对');
    // 在格点 k/100 上核对集合就是 [−1,0] ∪ [1,+∞)
    for (let k = -2000; k <= 2000; k++)
      if (inA(k, 100) !== ((k >= -100 && k <= 0) || k >= 100)) throw new Error(`p1 A：${k}/100 处和 [−1,0]∪[1,+∞) 不一致`);
    const p1A = false;
    // B：g = x²+y²，集合里没有 g = 1 的点
    const inB = (p: Pt) => p[0] ** 2 + p[1] ** 2 !== 1;
    if (!(inB([0, 0]) && inB([2, 0]))) throw new Error('p1 B：两块应都不空');
    const p1B = false;
    // D：g = y，⌊x⌋ 是整数，不等于 1/2
    for (const x of grid) if (Math.floor(x) === 0.5 || !Number.isInteger(Math.floor(x))) throw new Error('p1 D');
    const dPts: Pt[] = [
      [0, Math.floor(0)],
      [1, Math.floor(1)],
    ];
    if (!(dPts[0][1] < 0.5 && dPts[1][1] > 0.5)) throw new Error('p1 D：两块应都不空');
    const p1D = false;
    // C：(0,+∞) 上 t ↦ (t, sin(1/t))
    const gC = (t: number): Pt => [t, Math.sin(1 / t)];
    const tsC = [1e-3, 3e-3, 0.01, 0.05, 0.1, 0.3, 1, 2, 10, 100];
    const p1C = lipschitzNear(gC, tsC, (t) => Math.sqrt(1 + 16 / t ** 4), (t) => t > 0);
    // E：ℝ 上 t ↦ (cos t, sin 2t)
    const gE = (t: number): Pt => [Math.cos(t), Math.sin(2 * t)];
    const p1E = lipschitzNear(gE, grid.filter((_, i) => i % 37 === 0), () => Math.sqrt(5), () => true);
    const p1 = trueOptions([p1A, p1B, p1C, p1D, p1E]);

    // ---------- p2 ----------
    const X2: Interval[] = [closedPt(0), { lo: 1, hi: 2, loClosed: true, hiClosed: false }, { lo: 2, hi: 3, loClosed: false, hiClosed: true }, closedPt(5)];
    const ps = pieces(X2);
    if (ps.length !== 4) throw new Error('p2：应分成 4 块');
    let clopen = 0;
    for (let s = 0; s < 1 << ps.length; s++) {
      const S = new Set<number>();
      for (let i = 0; i < ps.length; i++) if ((s >> i) & 1) S.add(i);
      const comp = new Set<number>([...Array(ps.length).keys()].filter((i) => !S.has(i)));
      if (unionIsOpenInX(ps, S) && unionIsOpenInX(ps, comp)) clopen++;
    }
    // 对照：把 (2,3] 换成 [2,3]，两块并成一块，只剩 2³ 个
    const merged = pieces([X2[0], X2[1], { lo: 2, hi: 3, loClosed: true, hiClosed: true }, X2[3]]);
    if (merged.length !== 3) throw new Error('p2：对照应并成 3 块');

    // ---------- p3 ----------
    const names = Object.keys(LETTERS);
    const classes: string[][] = [];
    for (const name of names) {
      const r = reduce(LETTERS[name]);
      const cls = classes.find((c) => isomorphic(reduce(LETTERS[c[0]]), r));
      if (cls) cls.push(name);
      else classes.push([name]);
    }
    for (const c of classes) {
      const prof = new Set(c.map((x) => cutProfile(LETTERS[x])));
      if (prof.size !== 1) throw new Error(`p3：同一类 ${c.join('')} 的不变量应相同`);
    }
    const profiles = classes.map((c) => cutProfile(LETTERS[c[0]]));
    if (new Set(profiles).size !== classes.length) throw new Error('p3：不同类的不变量应两两不同');
    const p3 = classes.length;

    // ---------- p4 ----------
    const tops = [1, 2, 3, 4].map(allTopologies);
    if (tops.map((t) => t.length).join(',') !== '1,4,29,355') throw new Error('拓扑个数不对');

    // A：连通度量空间上沿路径二分
    type Space = { d: (p: Pt, q: Pt) => number; path: (t: number) => Pt };
    const spaces: Space[] = [
      { d: (p, q) => Math.abs(p[0] - q[0]), path: (t) => [0.3 + 4.4 * t, 0] },
      { d: d2, path: (t) => [Math.cos(2.5 * t), Math.sin(2.5 * t)] },
      { d: (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]), path: (t) => [t, t * t] },
      { d: (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])), path: (t) => [t, 1 - t] },
      { d: d2, path: (t) => [0.05 + 0.95 * t, Math.sin(1 / (0.05 + 0.95 * t))] },
    ];
    let p4A = true;
    for (const { d, path } of spaces) {
      const x = path(0);
      const y = path(1);
      const g = (t: number) => d(x, path(t));
      for (let j = 1; j <= 6; j++) {
        const r = (d(x, y) * j) / 7;
        // 二分要 g(0) < r < g(1)；g 连续，介值定理给出零点
        const t = bisect(g, r);
        if (Math.abs(d(x, path(t)) - r) > 1e-9) p4A = false;
      }
    }
    // 对照：不连通时会失败
    const inGap = (z: number) => (z >= 0 && z <= 1) || (z >= 2 && z <= 3);
    if ([1.5].some((r) => inGap(r) || inGap(-r))) throw new Error('p4 A：对照应找不到 z');

    // B：余有限拓扑，X = ℕ
    const samplesF: number[][] = [[], [0], [0, 1, 2, 3], [5, 17, 1000], Array.from({ length: 50 }, (_, i) => 2 * i)];
    let p4B = true;
    for (const F1 of samplesF)
      for (const F2 of samplesF) {
        const w = Math.max(-1, ...F1, ...F2) + 1;
        if (F1.includes(w) || F2.includes(w)) p4B = false; // w 应同在 ℕ∖F₁、ℕ∖F₂ 里
      }
    for (let n = 2; n <= 4; n++) {
      const discrete = Array.from({ length: 1 << n }, (_, s) => s); // 有限集上余有限拓扑 = 全部子集
      if (isConnectedSub(discrete, (1 << n) - 1)) throw new Error('p4 B：对照应不连通');
    }

    // C、D、E：有限空间穷举
    let cCounter: string | null = null;
    let dViolations = 0;
    let eCounter: string | null = null;
    for (let idx = 0; idx < tops.length; idx++) {
      const n = idx + 1;
      const full = (1 << n) - 1;
      for (const T of tops[idx]) {
        const opens = new Set(T);
        // C
        if (!cCounter)
          for (let A1 = 1; A1 <= full && !cCounter; A1++)
            for (let A2 = 1; A2 <= full && !cCounter; A2++)
              if (isConnectedSub(T, A1) && isConnectedSub(T, A2) && !isConnectedSub(T, A1 & A2))
                cCounter = `n=${n}，开集 ${JSON.stringify(T)}，A₁=${A1}，A₂=${A2}`;
        // D：X 连通，f 取值 {0,1,2}，连续 ⇔ 每个取值集合的原像都开
        if (isConnectedSub(T, full)) {
          for (let code = 0; code < 3 ** n; code++) {
            const f: number[] = [];
            for (let i = 0, c = code; i < n; i++, c = Math.floor(c / 3)) f.push(c % 3);
            let continuous = true;
            for (let W = 0; W < 8 && continuous; W++) {
              let pre = 0;
              f.forEach((v, i) => {
                if ((W >> v) & 1) pre |= 1 << i;
              });
              if (!opens.has(pre)) continuous = false;
            }
            if (continuous && new Set(f).size > 1) dViolations++;
          }
        }
        // E
        if (!eCounter && !isConnectedSub(T, full)) {
          let all = true;
          for (let p = 0; p < n; p++) if (!isConnectedSub(T, full & ~(1 << p))) all = false;
          if (all) eCounter = `n=${n}，开集 ${JSON.stringify(T)}`;
        }
      }
    }
    if (!cCounter || !eCounter) throw new Error('p4：C、E 应找到有限反例');
    console.log(`    p4 C 的有限反例：${cCounter}；E 的有限反例：${eCounter}；p3 的分类：${classes.map((c) => c.join('')).join(' / ')}`);
    // C 的连续例子：上、下闭半圆的交是两点，两点的子空间离散
    const P: Pt = [1, 0];
    const Q: Pt = [-1, 0];
    const upper = (t: number): Pt => [Math.cos(Math.PI * t), Math.sin(Math.PI * t)];
    const lower = (t: number): Pt => [Math.cos(Math.PI * (1 + t)), Math.sin(Math.PI * (1 + t))];
    if (d2(upper(0), P) > 1e-12 || d2(upper(1), Q) > 1e-12 || d2(lower(0), Q) > 1e-12 || d2(lower(1), P) > 1e-12) throw new Error('p4 C');
    if (!(d2(P, Q) > 1)) throw new Error('p4 C：B((1,0),1) 应只含一点');
    const p4C = false;
    const p4D = dViolations === 0;
    const p4E = false;
    const p4 = trueOptions([p4A, p4B, p4C, p4D, p4E]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: clopen },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
