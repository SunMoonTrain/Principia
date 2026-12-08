// 独立验算 math.topology.closure-interior 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.closure-interior.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- 有限集 {0,…,n−1} 上的拓扑：子集写成位掩码，开集族写成掩码的列表 ----

function popcount(m: number): number {
  let c = 0;
  for (let x = m; x; x &= x - 1) c++;
  return c;
}

/** 有限的一族子集是不是拓扑：含 ∅ 和全集，两两的并、交还在族里（有限族，两两封闭就推出任意并、有限交封闭）。 */
function isTopology(family: number[], n: number): boolean {
  const full = (1 << n) - 1;
  const s = new Set(family);
  if (!s.has(0) || !s.has(full)) return false;
  for (const a of s) for (const b of s) if (!s.has(a | b) || !s.has(a & b)) return false;
  return true;
}

/** n 点集上的全部拓扑：在 ∅、全集之外的 2ⁿ − 2 个子集里任取一族，留下是拓扑的。 */
function allTopologies(n: number): number[][] {
  const full = (1 << n) - 1;
  const middle: number[] = [];
  for (let m = 1; m < full; m++) middle.push(m);
  const out: number[][] = [];
  for (let pick = 0; pick < 1 << middle.length; pick++) {
    const fam = [...new Set([0, full, ...middle.filter((_, i) => (pick >> i) & 1)])];
    if (isTopology(fam, n)) out.push(fam);
  }
  return out;
}

/** 闭包照定义：含 A 的闭集（开集在 X 里的补）之交。 */
function closureByDef(open: number[], n: number, A: number): number {
  const full = (1 << n) - 1;
  let out = full;
  for (const U of open) {
    const F = full & ~U;
    if ((A & ~F) === 0) out &= F;
  }
  return out;
}

/** 内部照定义：含于 A 的开集之并。 */
function interiorByDef(open: number[], A: number): number {
  let out = 0;
  for (const U of open) if ((U & ~A) === 0) out |= U;
  return out;
}

/** 闭包的另一种算法：逐点判「每个含 x 的开集都与 A 相交」。 */
function closureByNeighborhoods(open: number[], n: number, A: number): number {
  let out = 0;
  for (let x = 0; x < n; x++) {
    const bit = 1 << x;
    if (open.every((U) => (U & bit) === 0 || (U & A) !== 0)) out |= bit;
  }
  return out;
}

/** 内部的另一种算法：逐点判「有一个含 x 的开集整个落在 A 里」。 */
function interiorByNeighborhoods(open: number[], n: number, A: number): number {
  let out = 0;
  for (let x = 0; x < n; x++) {
    const bit = 1 << x;
    if (open.some((U) => (U & bit) !== 0 && (U & ~A) === 0)) out |= bit;
  }
  return out;
}

/** {a, b, …}（元素从 1 起编号）的掩码。 */
function maskOf(...elems: number[]): number {
  return elems.reduce((m, e) => m | (1 << (e - 1)), 0);
}

// ---- ℝ 的一类子集的精确表示：有限个断点，断点之间（连同两头无界的）各段只能是空、只有有理数、只有无理数、整段 ----
// 段的种类写成两位：第 0 位是有理数，第 1 位是无理数；并、交、补就是按位的或、与、异或 3。
// 一个开区间里有理数、无理数都稠密，所以这四种是开区间的四个不同子集，同一组断点下数组相等就是集合相等。

const NONE = 0;
const RAT = 1;
const IRR = 2;
const ALL = 3;

interface RSet {
  pts: number[]; // 严格递增的断点
  at: boolean[]; // 每个断点属不属于这个集合
  seg: number[]; // seg[0] 是 (−∞, pts[0])，seg[j] 是 (pts[j−1], pts[j])，seg[pts.length] 是 (pts[末], +∞)
}

function rset(pts: number[], at: boolean[], seg: number[]): RSet {
  if (at.length !== pts.length || seg.length !== pts.length + 1) throw new Error('RSet 的长度不对');
  for (let j = 1; j < pts.length; j++) if (!(pts[j - 1] < pts[j])) throw new Error('断点要严格递增');
  return { pts, at, seg };
}

/**
 * 闭包：断点 p 在闭包里，当且仅当 p 在集合里，或者紧挨着它的某一段不空（那一段里的点从这一侧任意靠近 p）；
 * 一段里的点在闭包里，当且仅当这一段不空（不空的三种在这一段里都稠密；空的一段本身是开区间、和集合不相交）。
 */
function rClosure(A: RSet): RSet {
  return {
    pts: A.pts,
    at: A.at.map((b, j) => b || A.seg[j] !== NONE || A.seg[j + 1] !== NONE),
    seg: A.seg.map((k) => (k === NONE ? NONE : ALL)),
  };
}

/**
 * 内部：断点 p 在内部，当且仅当 p 在集合里、两侧紧挨着的段都是整段；
 * 一段里的点在内部，当且仅当这一段是整段（只有有理数、只有无理数的段里，每个小区间都有不在集合里的点）。
 */
function rInterior(A: RSet): RSet {
  return {
    pts: A.pts,
    at: A.at.map((b, j) => b && A.seg[j] === ALL && A.seg[j + 1] === ALL),
    seg: A.seg.map((k) => (k === ALL ? ALL : NONE)),
  };
}

function rComplement(A: RSet): RSet {
  return { pts: A.pts, at: A.at.map((b) => !b), seg: A.seg.map((k) => k ^ ALL) };
}

function sameBreakpoints(A: RSet, B: RSet): void {
  if (A.pts.length !== B.pts.length || A.pts.some((p, j) => p !== B.pts[j])) throw new Error('两个集合的断点不同');
}

function rUnion(A: RSet, B: RSet): RSet {
  sameBreakpoints(A, B);
  return { pts: A.pts, at: A.at.map((b, j) => b || B.at[j]), seg: A.seg.map((k, j) => k | B.seg[j]) };
}

function rIntersection(A: RSet, B: RSet): RSet {
  sameBreakpoints(A, B);
  return { pts: A.pts, at: A.at.map((b, j) => b && B.at[j]), seg: A.seg.map((k, j) => k & B.seg[j]) };
}

function rEqual(A: RSet, B: RSet): boolean {
  sameBreakpoints(A, B);
  return A.at.every((b, j) => b === B.at[j]) && A.seg.every((k, j) => k === B.seg[j]);
}

/** 边界 = 闭包去掉内部。 */
function rBoundary(A: RSet): RSet {
  return rIntersection(rClosure(A), rComplement(rInterior(A)));
}

/** 有限集合的元素个数；含有一整段（或一段里的有理数、无理数）的是无限集，返回 Infinity。 */
function rCount(A: RSet): number {
  if (A.seg.some((k) => k !== NONE)) return Infinity;
  return A.at.filter(Boolean).length;
}

function rKey(A: RSet): string {
  return A.at.map((b) => (b ? '1' : '0')).join('') + '|' + A.seg.join('');
}

function rShow(A: RSet): string {
  const names = ['∅', 'ℚ', '无理数', '整段'];
  const parts: string[] = [];
  const n = A.pts.length;
  for (let j = 0; j <= n; j++) {
    const lo = j === 0 ? '−∞' : String(A.pts[j - 1]);
    const hi = j === n ? '+∞' : String(A.pts[j]);
    if (A.seg[j] !== NONE) parts.push(`(${lo},${hi}):${names[A.seg[j]]}`);
    if (j < n && A.at[j]) parts.push(`{${A.pts[j]}}`);
  }
  return parts.length ? parts.join(' ∪ ') : '∅';
}

// ---- p3 的五个说法 ----

type Ops = {
  cl: (A: number) => number;
  int: (A: number) => number;
};

function boundaryOf(ops: Ops, A: number): number {
  return ops.cl(A) & ~ops.int(A);
}

const P3_OPTIONS: ((o: Ops, A1: number, A2: number) => boolean)[] = [
  (o, A1, A2) => o.cl(A1 & A2) === (o.cl(A1) & o.cl(A2)),
  (o, A1, A2) => o.cl(A1 | A2) === (o.cl(A1) | o.cl(A2)),
  (o, A1, A2) => o.int(A1 | A2) === (o.int(A1) | o.int(A2)),
  (o, A1, A2) => boundaryOf(o, A1 | A2) === (boundaryOf(o, A1) | boundaryOf(o, A2)),
  (o, A1, A2) => o.int(A1 & A2) === (o.int(A1) & o.int(A2)),
];

export const verification: Verification = {
  lesson: 'math.topology.closure-interior',
  notes: {
    p1:
      'ℝ 的子集写成「断点 + 各段的种类」的精确表示（断点 0、2、4、5；段 (0,2)、(5,+∞) 是整段，其余空；0、4 在集合里，2、5 不在）。' +
      '闭包 = [0,2] ∪ {4} ∪ [5,+∞)，内部 = (0,2) ∪ (5,+∞)，边界 = 闭包去掉内部 = {0,2,4,5}，再用「闭包 ∩ 补集的闭包」算一遍，结果相同。' +
      '另做数值核对：在 [−3,10] 上以 2⁻¹⁰ 为步长取点，看半径 2⁻¹¹ 的小区间里同时有 A 里的点和 A 外的点的格点，恰是 0、2、4、5 四个。',
    p2:
      '在 X = {1,2,3,4} 上先核对这一族是拓扑（含 ∅、X，两两的并、交封闭），闭集是 X、{2,3,4}、{1,3,4}、{3,4}、{4}、∅。' +
      '照定义算：{1} 的闭包是含 1 的闭集 X、{1,3,4} 之交 {1,3,4}；{3} 的闭包是 X、{2,3,4}、{1,3,4}、{3,4} 之交 {3,4}；{1,3,4} 的内部是含于它的开集 ∅、{1} 之并 {1}。' +
      '再按「每个含 x 的开集都与 A 相交」「有含 x 的开集落在 A 里」逐点各算一遍，结果相同。个数是 3、2、1。',
    p3:
      '枚举 1 到 4 个点的全部拓扑（1、4、29、355 个，和已知的数一致）和每个拓扑下的全部子集对 (A1, A2)，闭包、内部照定义算，五个等式逐对判。' +
      'A、C、D 在枚举里都有反例，再在 ℝ 上用 p1 的精确表示核对：A 取 A1 = (0,1)、A2 = (1,2)，左边 ∅，右边 {1}（[0,1]、[1,2] 两边都是 {1}，不是反例）；' +
      'C 取 A1 = [0,1]、A2 = [1,2]，左边 (0,2)，右边 (0,1) ∪ (1,2)；D 同一对，左边 {0,2}，右边 {0,1,2}；另取 A1 = ℚ、A2 = 无理数集，A、C、D 三个都不成立。' +
      'B、E 有限枚举里没有反例，而且一定成立：两个闭集的并是闭集，所以 cl A1 ∪ cl A2 是含 A1 ∪ A2 的闭集，反方向由闭包保持包含；E 由两个开集的交是开集同理。选 B、E。',
    p4:
      'A = (ℚ∩(0,1)) ∪ (1,2) 用精确表示（断点 0、1、2，都不在 A 里；段 (0,1) 只有有理数，(1,2) 整段）。从 A 出发对已得到的集合反复取闭包、取内部，直到不再出现新集合（广度优先，长度到 12 的取法都试过）。' +
      '得到 5 个：A、闭包 [0,2]、内部 (1,2)、内部的闭包 [1,2]、闭包的内部 (0,2)；再取一次都回到已有的（[0,2] 的内部的闭包仍是 [0,2]，[1,2] 的内部仍是 (1,2)）。和手写出的这 5 个集合逐个核对。',
  },
  compute() {
    // ---- p1 ----
    const A1set = rset([0, 2, 4, 5], [true, false, true, false], [NONE, ALL, NONE, NONE, ALL]);
    const cl1 = rClosure(A1set);
    const int1 = rInterior(A1set);
    const bd1 = rBoundary(A1set);
    const bd1b = rIntersection(rClosure(A1set), rClosure(rComplement(A1set)));
    if (!rEqual(bd1, bd1b)) throw new Error('p1：两种方法算出的边界不同');
    if (rShow(cl1) !== '{0} ∪ (0,2):整段 ∪ {2} ∪ {4} ∪ {5} ∪ (5,+∞):整段') throw new Error(`p1：闭包是 ${rShow(cl1)}`);
    if (rShow(int1) !== '(0,2):整段 ∪ (5,+∞):整段') throw new Error(`p1：内部是 ${rShow(int1)}`);
    const p1 = rCount(bd1);
    // 数值核对：格点 x 处半径 δ 的小区间里同时有 A 里、A 外的点
    const inA1 = (x: number): boolean => (x >= 0 && x < 2) || x === 4 || x > 5;
    const h = 2 ** -10;
    const delta = h / 2;
    const offsets = [-0.99, -0.5, -0.25, 0, 0.25, 0.5, 0.99];
    const found: number[] = [];
    for (let i = -3 * 1024; i <= 10 * 1024; i++) {
      const x = i * h;
      const vals = offsets.map((t) => inA1(x + t * delta));
      if (vals.some(Boolean) && vals.some((v) => !v)) found.push(x);
    }
    if (found.join(',') !== '0,2,4,5' || found.length !== p1) throw new Error(`p1：数值扫出的边界点是 ${found.join(',')}`);

    // ---- p2 ----
    const open2 = [0, maskOf(1), maskOf(2), maskOf(1, 2), maskOf(1, 2, 3), maskOf(1, 2, 3, 4)];
    if (!isTopology(open2, 4)) throw new Error('p2：题给的一族不是拓扑');
    const targets: [string, number][] = [
      ['cl', maskOf(1)],
      ['cl', maskOf(3)],
      ['int', maskOf(1, 3, 4)],
    ];
    const p2 = targets.map(([op, A]) => {
      const byDef = op === 'cl' ? closureByDef(open2, 4, A) : interiorByDef(open2, A);
      const byNbhd = op === 'cl' ? closureByNeighborhoods(open2, 4, A) : interiorByNeighborhoods(open2, 4, A);
      if (byDef !== byNbhd) throw new Error('p2：两种方法不一致');
      return popcount(byDef);
    });
    if (closureByDef(open2, 4, maskOf(1)) !== maskOf(1, 3, 4)) throw new Error('p2：{1} 的闭包不是 {1,3,4}');
    if (closureByDef(open2, 4, maskOf(3)) !== maskOf(3, 4)) throw new Error('p2：{3} 的闭包不是 {3,4}');
    if (interiorByDef(open2, maskOf(1, 3, 4)) !== maskOf(1)) throw new Error('p2：{1,3,4} 的内部不是 {1}');

    // ---- p3 ----
    const known = [1, 4, 29, 355];
    const verdict = P3_OPTIONS.map(() => true);
    let pairs = 0;
    for (let n = 1; n <= 4; n++) {
      const tops = allTopologies(n);
      if (tops.length !== known[n - 1]) throw new Error(`p3：${n} 点集上的拓扑数是 ${tops.length}`);
      for (const open of tops) {
        const ops: Ops = { cl: (A) => closureByDef(open, n, A), int: (A) => interiorByDef(open, A) };
        for (let A1 = 0; A1 < 1 << n; A1++)
          for (let A2 = 0; A2 < 1 << n; A2++) {
            pairs++;
            P3_OPTIONS.forEach((opt, i) => {
              if (!opt(ops, A1, A2)) verdict[i] = false;
            });
          }
      }
    }
    if (pairs < 90000) throw new Error('p3：枚举的子集对比预期少');
    // ℝ 上的反例：断点 0、1、2
    const P = [0, 1, 2];
    const closed01 = rset(P, [true, true, false], [NONE, ALL, NONE, NONE]);
    const closed12 = rset(P, [false, true, true], [NONE, NONE, ALL, NONE]);
    const open01 = rset(P, [false, false, false], [NONE, ALL, NONE, NONE]);
    const open12 = rset(P, [false, false, false], [NONE, NONE, ALL, NONE]);
    const rOps = {
      a: (X: RSet, Y: RSet) => rEqual(rClosure(rIntersection(X, Y)), rIntersection(rClosure(X), rClosure(Y))),
      c: (X: RSet, Y: RSet) => rEqual(rInterior(rUnion(X, Y)), rUnion(rInterior(X), rInterior(Y))),
      d: (X: RSet, Y: RSet) => rEqual(rBoundary(rUnion(X, Y)), rUnion(rBoundary(X), rBoundary(Y))),
    };
    if (rOps.a(open01, open12)) throw new Error('p3：A 的反例 (0,1)、(1,2) 没起作用');
    if (!rOps.a(closed01, closed12)) throw new Error('p3：[0,1]、[1,2] 在 A 上本应两边相等');
    if (rOps.c(closed01, closed12)) throw new Error('p3：C 的反例没起作用');
    if (rOps.d(closed01, closed12)) throw new Error('p3：D 的反例没起作用');
    const Q = rset([], [], [RAT]);
    const notQ = rComplement(Q);
    if (notQ.seg[0] !== IRR) throw new Error('p3：ℚ 的补不是无理数集');
    if (rOps.a(Q, notQ) || rOps.c(Q, notQ) || rOps.d(Q, notQ)) throw new Error('p3：ℚ 和无理数集的反例没起作用');
    const p3 = trueOptions(verdict);

    // ---- p4 ----
    const P4 = [0, 1, 2];
    const A4 = rset(P4, [false, false, false], [NONE, RAT, ALL, NONE]);
    const seen = new Map<string, RSet>([[rKey(A4), A4]]);
    let frontier = [A4];
    for (let depth = 0; depth < 12 && frontier.length; depth++) {
      const next: RSet[] = [];
      for (const S of frontier)
        for (const T of [rClosure(S), rInterior(S)])
          if (!seen.has(rKey(T))) {
            seen.set(rKey(T), T);
            next.push(T);
          }
      frontier = next;
    }
    if (frontier.length) throw new Error('p4：取到第 12 步还有新集合');
    const byHand = [
      A4,
      rset(P4, [true, true, true], [NONE, ALL, ALL, NONE]), // [0,2]
      rset(P4, [false, false, false], [NONE, NONE, ALL, NONE]), // (1,2)
      rset(P4, [false, true, true], [NONE, NONE, ALL, NONE]), // [1,2]
      rset(P4, [false, true, false], [NONE, ALL, ALL, NONE]), // (0,2)
    ];
    if (byHand.length !== seen.size || byHand.some((S) => !seen.has(rKey(S))))
      throw new Error(`p4：得到的集合是 ${[...seen.values()].map(rShow).join('；')}`);
    const p4 = seen.size;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
