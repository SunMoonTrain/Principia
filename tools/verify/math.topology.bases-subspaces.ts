// 独立验算 math.topology.bases-subspaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.bases-subspaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- 有限集合 {1,…,n} 的子集用位掩码表示：第 i 位是 1 表示含元素 i+1 ----

type Mask = number;

/** 由元素列表（从 1 起编号）得到掩码。 */
function mask(elements: number[]): Mask {
  return elements.reduce((m, e) => m | (1 << (e - 1)), 0);
}

const isSub = (a: Mask, b: Mask): boolean => (a & ~b) === 0;
const has = (s: Mask, i: number): boolean => ((s >> i) & 1) === 1;

/** 照讲解的定义判断 family 是不是全集 full 上的拓扑基：(1) 每一点属于某个成员；(2) 两个成员的交里每一点，都有一个成员含它、又含于这个交。 */
function isBasis(family: Mask[], full: Mask, n: number): boolean {
  if (!family.every((b) => isSub(b, full))) return false;
  const cover = family.reduce((u, b) => u | b, 0);
  if (cover !== full) return false;
  for (const b1 of family)
    for (const b2 of family) {
      const inter = b1 & b2;
      for (let i = 0; i < n; i++) {
        if (!has(inter, i)) continue;
        if (!family.some((b) => has(b, i) && isSub(b, inter))) return false;
      }
    }
  return true;
}

/** family 中一些成员的并（一个也不取时是 ∅）全体：逐个成员把「并上它」的结果加进来。 */
function unionsOf(family: Mask[]): Set<Mask> {
  let out = new Set<Mask>([0]);
  for (const b of family) out = new Set([...out, ...[...out].map((s) => s | b)]);
  return out;
}

/** 有限集合上的拓扑：含 ∅ 和全集，两两的并、交都在里面（有限族，两两封闭就够）。 */
function isTopology(T: Set<Mask>, full: Mask): boolean {
  if (!T.has(0) || !T.has(full)) return false;
  for (const u of T)
    for (const v of T) {
      if (!T.has(u | v) || !T.has(u & v)) return false;
    }
  return true;
}

function sameFamily(a: Set<Mask>, b: Set<Mask>): boolean {
  return a.size === b.size && [...a].every((x) => b.has(x));
}

/** 子空间拓扑 T_A = {U ∩ A : U ∈ T}。 */
function subspace(T: Set<Mask>, A: Mask): Set<Mask> {
  return new Set([...T].map((u) => u & A));
}

/** {1,…,n} 上的全部拓扑：枚举含 ∅ 和全集的子集族，留下满足拓扑三条的。 */
function allTopologies(n: number): Set<Mask>[] {
  const full = (1 << n) - 1;
  const middle: Mask[] = [];
  for (let s = 1; s < full; s++) middle.push(s);
  const out: Set<Mask>[] = [];
  for (let pick = 0; pick < 1 << middle.length; pick++) {
    const T = new Set<Mask>([0, full]);
    middle.forEach((s, i) => {
      if ((pick >> i) & 1) T.add(s);
    });
    if (isTopology(T, full)) out.push(T);
  }
  return out;
}

/** 掩码 s 的全部子集。 */
function subsetsOfMask(s: Mask): Mask[] {
  const out: Mask[] = [];
  for (let t = s; ; t = (t - 1) & s) {
    out.push(t);
    if (t === 0) break;
  }
  return out;
}

// ---- p2：A = {0} ∪ {1/n}，截到 n ≤ N；选项按 n 给出 ----

interface P2Option {
  zero: boolean; // 含不含 0
  pick: (n: number) => boolean; // 含不含 1/n
}

const P2_OPTIONS: P2Option[] = [
  { zero: false, pick: (n) => n === 3 },
  { zero: false, pick: (n) => n % 2 === 0 },
  { zero: true, pick: (n) => n >= 5 },
  { zero: true, pick: () => false },
  { zero: true, pick: (n) => n % 2 === 0 },
];

/**
 * V 是不是子空间 A 的开集：照度量子空间的定理，看 V 的每一点 x 是否有 ε > 0 使 (x − ε, x + ε) ∩ A ⊆ V。
 * 1/n 取 ε 为它到相邻点的距离的一半，(x − ε, x + ε) ∩ A 只有它自己；
 * 0 要有 ε 使 A 里小于 ε 的点全在 V 里，即从某个 m 起 1/n 全在 V 里（在 m ≤ 100、n ≤ N 上查）。
 */
function openInA(opt: P2Option, N: number): boolean {
  const pts: { x: number; inV: boolean }[] = [{ x: 0, inV: opt.zero }];
  for (let n = 1; n <= N; n++) pts.push({ x: 1 / n, inV: opt.pick(n) });
  pts.sort((p, q) => p.x - q.x);
  for (let k = 0; k < pts.length; k++) {
    const p = pts[k];
    if (!p.inV) continue;
    if (p.x === 0) {
      let found = false;
      for (let m = 1; m <= 100 && !found; m++) {
        const eps = 1 / m;
        // A 里落进 (−ε, ε) 的点：0 和 1/n < ε（截到 n ≤ N）
        found = pts.every((q) => Math.abs(q.x) >= eps || q.inV);
      }
      if (!found) return false;
    } else {
      const left = k > 0 ? p.x - pts[k - 1].x : Infinity;
      const right = k + 1 < pts.length ? pts[k + 1].x - p.x : Infinity;
      const eps = Math.min(left, right) / 2;
      const inside = pts.filter((q) => Math.abs(q.x - p.x) < eps);
      if (!inside.every((q) => q.inV)) return false;
    }
  }
  return true;
}

// ---- p4 的选项 D 在无限集上：ℕ 的「最终周期」子集（前缀 + 周期段），能精确判断有限、算并交补 ----

interface EvPeriodic {
  prefix: boolean[]; // n < prefix.length 时的取舍
  period: boolean[]; // n ≥ prefix.length 时按 (n − prefix.length) mod period.length 取
}

function member(s: EvPeriodic, n: number): boolean {
  return n < s.prefix.length ? s.prefix[n] : s.period[(n - s.prefix.length) % s.period.length];
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** 逐点组合两个最终周期集：前缀取两者较长的，周期取最小公倍数，结果仍是最终周期集。 */
function combine(a: EvPeriodic, b: EvPeriodic, op: (x: boolean, y: boolean) => boolean): EvPeriodic {
  const L = Math.max(a.prefix.length, b.prefix.length);
  const p = (a.period.length * b.period.length) / gcd(a.period.length, b.period.length);
  const prefix = Array.from({ length: L }, (_, n) => op(member(a, n), member(b, n)));
  const period = Array.from({ length: p }, (_, k) => op(member(a, L + k), member(b, L + k)));
  return { prefix, period };
}

const isFinite_ = (s: EvPeriodic): boolean => s.period.every((v) => !v);
const isEmpty = (s: EvPeriodic): boolean => isFinite_(s) && s.prefix.every((v) => !v);
const NAT: EvPeriodic = { prefix: [], period: [true] };
const complementIn = (whole: EvPeriodic, s: EvPeriodic): EvPeriodic => combine(whole, s, (x, y) => x && !y);

/** 从谓词造最终周期集：前缀长 L、周期长 p。 */
function evp(L: number, p: number, pred: (n: number) => boolean): EvPeriodic {
  return {
    prefix: Array.from({ length: L }, (_, n) => pred(n)),
    period: Array.from({ length: p }, (_, k) => pred(L + k)),
  };
}

export const verification: Verification = {
  lesson: 'math.topology.bases-subspaces',
  notes: {
    p1:
      '五个子集族逐个照讲解的定义判：(1) 并集是 X；(2) 任取两个成员（可以相同）的交里每一点，查有没有成员含它又含于这个交。' +
      'A：{1,2}∩{2,3} = {2}，没有成员含 2 又含于 {2}，不是；D：成员的并是 {1,2,3}，漏了 4，不是；B（交只有 {3}，{3} 在族里）、C（交出 {2}、{4}，都在族里）、E（交出 {2,3}，在族里）三族两条都满足。' +
      '另把三族各自生成的拓扑（成员的全部并）算出来，核对满足拓扑的三条；A、D 的成员的并全体不是拓扑（A 缺 {2}，D 不含 X），和判法一致。',
    p2:
      '把 A 截到 n ≤ 2000，照度量子空间的说法逐点判：V 是 A 的开集，当且仅当 V 的每一点 x 都有 ε > 0 使 (x − ε, x + ε) ∩ A ⊆ V。' +
      '1/n 和相邻两点隔开，取 ε 为到相邻点距离的一半，小区间里只有它自己，所以不含 0 的子集都是开集（A、B 对）；含 0 的要从某个 m 起 1/n 全在里面（在 m ≤ 100 上找）：C 从 n = 5 起全在，是开集，取 U = (−1, 2/9) 就有 U∩A = C；D 一个 1/n 也不含，E 漏掉所有奇数的 n，都不是。' +
      '截断不影响结论：五个选项从 n = 5 起按 n 的奇偶周期重复。',
    p3:
      '先照定义核对这一族是基（并是 X；两两的交只有 ∅ 和 {1}，{1} 在族里），再把 2⁵ = 32 种取法的并全部算出来去重，数出 18 个，并核对它们满足拓扑的三条。' +
      '手算：{1}、{1,2}、{1,3}、{1,4} 的并是 ∅ 或 {1} 并上 {2,3,4} 的任意子集，共 1 + 8 = 9 种；再选并不并 {5}，9 × 2 = 18。',
    p4:
      '枚举 {1,…,n}（n = 1 到 4）上的全部拓扑（1、4、29、355 个），每个拓扑取遍非空子集 A 和 A 的子集 A₁，照子空间拓扑的定义 T_A = {U∩A} 判 A、B、C；E 再取遍这个拓扑的每个基 𝓑（T 的子族里生成 T 的那些），算 {B∩A} 是不是 A 上的基、生成的是不是 T_A。' +
      'A：X 的单点集都闭时，查 A 的每个 {a} 在 A 里闭。B：这里的 A 都有限，查 A 的每个子集在 A 里开。' +
      '反例：B 取 X = {1,2} 的平凡拓扑、A = X、A₁ = {1}（A 的开集只有 ∅、A）；对照：ℝ 的有限子集上，相邻点距离的一半做半径，单点集都开，B 在 ℝ 里成立。C 取 X = {1,2} 的离散拓扑、A = {1}（单点集上只有 ∅ 和 A）。' +
      'A、E 在枚举里没有反例，一般的证明：{a} = {a}∩A，{a} 是 X 的闭集；E 用讲解的判断基的定理。' +
      'D 在有限集上余有限拓扑就是离散拓扑，枚举说明不了多少，另在 X = ℕ 上用「最终周期」子集精确地查：U∩A = V 的开集 U 若存在，就含于 V ∪ (X∖A)，后者也余有限，所以 V 在 A 里开 ⇔ V = ∅ 或 V ∪ (X∖A) 余有限，逐个核对它和「A∖V 有限」一致（A 取偶数集、{n ≥ 3}、{0,1,2}、模 3 余 1 的数并上 {0}，V 取它们的各种子集）。',
  },
  compute() {
    // ---- p1 ----
    const n1 = 4;
    const full1 = (1 << n1) - 1;
    const families1: Mask[][] = [
      [mask([1, 2]), mask([2, 3]), mask([3, 4]), mask([1, 4])],
      [mask([1, 2, 3]), mask([3, 4]), mask([3])],
      [mask([1, 2]), mask([2]), mask([2, 3, 4]), mask([4])],
      [mask([1]), mask([1, 2]), mask([1, 2, 3])],
      [mask([1]), mask([2, 3]), mask([2, 3, 4])],
    ];
    const verdict1 = families1.map((f) => isBasis(f, full1, n1));
    // 交叉核对：是基的，成员的并全体是拓扑；不是基的这几族，成员的并全体也不是拓扑
    families1.forEach((f, i) => {
      if (isTopology(unionsOf(f), full1) !== verdict1[i]) throw new Error(`p1：第 ${i + 1} 族的两种判法不一致`);
    });
    const p1 = trueOptions(verdict1);

    // ---- p2 ----
    const p2 = trueOptions(P2_OPTIONS.map((o) => openInA(o, 2000)));
    // C 写成 ℝ 的开区间和 A 的交：(−1, 2/9) ∩ A 恰是 {0} ∪ {1/n : n ≥ 5}
    for (let n = 1; n <= 2000; n++) {
      const inU = 1 / n < 2 / 9;
      if (inU !== n >= 5) throw new Error('p2：(−1, 2/9) ∩ A 和选项 C 不一致');
    }

    // ---- p3 ----
    const n3 = 5;
    const full3 = (1 << n3) - 1;
    const B3 = [mask([1]), mask([1, 2]), mask([1, 3]), mask([1, 4]), mask([5])];
    if (!isBasis(B3, full3, n3)) throw new Error('p3：题给的族不是基');
    const T3 = unionsOf(B3);
    if (!isTopology(T3, full3)) throw new Error('p3：生成的不是拓扑');
    const byHand3 = (1 + 2 ** 3) * 2;
    if (T3.size !== byHand3) throw new Error(`p3：枚举 ${T3.size} 个，手算 ${byHand3} 个`);
    const p3 = T3.size;

    // ---- p4 ----
    const counts = [1, 2, 3, 4].map((n) => allTopologies(n).length);
    if (counts.join(',') !== '1,4,29,355') throw new Error(`p4：拓扑个数是 ${counts.join(',')}`);
    const ok4 = [true, true, true, true, true];
    let a4Cases = 0;
    for (let n = 1; n <= 4; n++) {
      const full = (1 << n) - 1;
      for (const T of allTopologies(n)) {
        const isClosed = (s: Mask): boolean => T.has(full & ~s);
        // A 的前提：X 的每个单点集都是闭集
        const singletonsClosedX = [...Array(n).keys()].every((i) => isClosed(1 << i));
        const trivialX = T.size === 2; // n ≥ 1，∅ ≠ X，只有两个开集就是平凡拓扑
        // 有限集上的余有限拓扑：∅ 和补集有限的集合，即全部子集
        const cofiniteX = subsetsOfMask(full).every((s) => T.has(s));
        const opensT = [...T].filter((s) => s !== 0);
        // T 的全部基：T 的非空成员组成的子族里，成员的全部并恰是 T 的那些
        const bases: Mask[][] = [];
        for (let pick = 0; pick < 1 << opensT.length; pick++) {
          const fam = opensT.filter((_, i) => (pick >> i) & 1);
          if (sameFamily(unionsOf(fam), T) && isBasis(fam, full, n)) bases.push(fam);
        }
        if (bases.length === 0) throw new Error('p4：T 自己（去掉 ∅）就是基，不该一个都找不到');
        for (const A of subsetsOfMask(full)) {
          if (A === 0) continue;
          const TA = subspace(T, A);
          if (!isTopology(TA, A)) throw new Error('p4：子空间拓扑不是拓扑');
          const openA = (s: Mask): boolean => TA.has(s);
          const closedA = (s: Mask): boolean => TA.has(A & ~s);
          const trivialA = TA.size === 2; // A 非空
          const cofiniteA = subsetsOfMask(A).every((s) => TA.has(s));
          // A：X 的单点集都闭 ⇒ A 的每个单点集 {a}（a ∈ A）都是 A 的闭集
          if (singletonsClosedX) {
            a4Cases++;
            for (let i = 0; i < n; i++) if (has(A, i) && !closedA(1 << i)) ok4[0] = false;
          }
          // B：A 只有有限个点（这里的 A 都是有限集）⇒ A 的每个子集 A₁ 都是 A 的开集
          for (const A1 of subsetsOfMask(A)) if (!openA(A1)) ok4[1] = false;
          if (trivialA && !trivialX) ok4[2] = false;
          if (cofiniteX && !cofiniteA) ok4[3] = false;
          for (const fam of bases) {
            const famA = fam.map((b) => b & A);
            if (!(isBasis(famA, A, n) && sameFamily(unionsOf(famA), TA))) ok4[4] = false;
          }
        }
      }
    }
    if (a4Cases === 0) throw new Error('p4：A 的前提一次也没成立');
    // notes 里写的两个反例要真的起作用
    {
      // B：X = {1,2} 取平凡拓扑，A = X，A₁ = {1} 不是 A 的开集
      const T = new Set<Mask>([0, mask([1, 2])]);
      const A = mask([1, 2]);
      const TA = subspace(T, A);
      if (!(isTopology(T, A) && !TA.has(mask([1])))) throw new Error('p4：B 的反例没起作用');
      // 对照：ℝ 的有限子集 A，子空间拓扑是离散的（相邻两点距离的一半做半径），B 在 ℝ 里成立
      const pts = [-2.5, -1, 0, 0.001, 0.3, 4];
      for (const p of pts) {
        const r = Math.min(...pts.filter((q) => q !== p).map((q) => Math.abs(q - p))) / 2;
        if (pts.filter((q) => Math.abs(q - p) < r).length !== 1) throw new Error('p4：ℝ 的有限子集的单点集应是开集');
      }
      const D = new Set<Mask>([0, mask([1]), mask([2]), mask([1, 2])]);
      const TD = subspace(D, mask([1]));
      if (!(TD.size === 2 && D.size !== 2)) throw new Error('p4：C 的反例没起作用');
    }
    // D 在 X = ℕ 上：V 在 A 里开（存在余有限的 U 或 U = ∅ 使 U∩A = V）⇔ V = ∅ 或 A∖V 有限
    const As: EvPeriodic[] = [
      evp(0, 2, (n) => n % 2 === 0),
      evp(3, 1, (n) => n >= 3),
      evp(3, 1, (n) => n <= 2),
      evp(1, 3, (n) => n === 0 || n % 3 === 1),
    ];
    let dCases = 0;
    for (const A of As) {
      const Vs: EvPeriodic[] = [
        A,
        combine(A, evp(0, 1, () => false), (x, y) => x && y),
        combine(A, evp(6, 1, (n) => n >= 6), (x, y) => x && y),
        combine(A, evp(0, 4, (n) => n % 4 !== 0), (x, y) => x && y),
        combine(A, evp(5, 1, (n) => n !== 2 && n !== 4), (x, y) => x && y),
        combine(A, evp(4, 1, (n) => n === 1 || n === 2), (x, y) => x && y),
        combine(A, evp(0, 6, (n) => n % 6 < 3), (x, y) => x && y),
      ];
      for (const V of Vs) {
        dCases++;
        const biggestU = combine(V, complementIn(NAT, A), (x, y) => x || y);
        const openInSub = isEmpty(V) || isFinite_(complementIn(NAT, biggestU));
        const cofiniteOnA = isEmpty(V) || isFinite_(complementIn(A, V));
        if (openInSub !== cofiniteOnA) ok4[3] = false;
      }
    }
    if (dCases !== 28) throw new Error('p4：D 的无限情形组数不对');
    const p4 = trueOptions(ok4);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
