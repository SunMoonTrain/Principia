// 独立验算 math.topology.topological-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.topological-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限集合 {1,…,n} 的子集写成 n 位二进制掩码（元素 k 是第 k−1 位），一族子集写成掩码的数组 ----

/** 元素列表 → 掩码。 */
function sub(...xs: number[]): number {
  return xs.reduce((m, x) => m | (1 << (x - 1)), 0);
}

/** 掩码 → 「{1,2,3}」这样的写法，报反例用。 */
function show(m: number, n: number): string {
  const xs: number[] = [];
  for (let k = 1; k <= n; k++) if ((m >> (k - 1)) & 1) xs.push(k);
  return `{${xs.join(',')}}`;
}

/**
 * 照拓扑的三条逐条查（有限族）：∅ 和 X 在族里；任意一些成员的并在族里（逐个子族求并，2^成员数 个，含空子族）；
 * 任意有限个成员的交在族里（逐个非空子族求交）。都成立返回 null，否则返回第一个反例。
 */
function topologyFailsFull(n: number, fam: number[]): string | null {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0)) return '缺 ∅';
  if (!has.has(full)) return '缺 X';
  for (let s = 0; s < 1 << fam.length; s++) {
    let u = 0;
    let i = full;
    for (let k = 0; k < fam.length; k++)
      if ((s >> k) & 1) {
        u |= fam[k];
        i &= fam[k];
      }
    if (!has.has(u)) return `并 ${show(u, n)} 不在族里`;
    if (s !== 0 && !has.has(i)) return `交 ${show(i, n)} 不在族里`;
  }
  return null;
}

/** 只查 ∅、X 和两两的并、交（有限族里由此归纳得任意并、有限交）。p3 要枚举 2^16 个族，用这个快的；p1 上两种查法核对一致。 */
function isTopologyPairwise(n: number, fam: number[]): boolean {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0) || !has.has(full)) return false;
  for (const a of fam) for (const b of fam) if (!has.has(a | b) || !has.has(a & b)) return false;
  return true;
}

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1：{1,2,3,4} 上的五个族 ----

const P1: number[][] = [
  [0, sub(1), sub(2, 3), sub(1, 2, 3), sub(4), sub(1, 2, 3, 4)],
  [0, sub(1), sub(1, 2), sub(1, 3), sub(1, 2, 3), sub(1, 2, 3, 4)],
  [0, sub(1, 2), sub(3, 4), sub(1, 2, 3, 4)],
  [0, sub(1, 2, 3), sub(2, 3, 4), sub(2, 3), sub(1, 2, 3, 4)],
  [0, sub(1), sub(2), sub(1, 2), sub(3, 4), sub(1, 2, 3, 4)],
];

// ---- p2：{1,…,5} 上的拓扑和五个候选的闭集 ----

const P2_N = 5;
const P2_T: number[] = [0, sub(1), sub(2, 3), sub(1, 2, 3), sub(1, 2, 3, 4, 5)];
const P2_OPTIONS: number[] = [sub(1), sub(4, 5), sub(2, 3), sub(2, 3, 4, 5), sub(1, 4, 5)];

// ---- p3：{1,2,3,4} 上全部 2^16 个子族逐个查 ----

/** n 元集上的全部拓扑（n ≤ 4：2^(2^n) 个族逐个查）。 */
function allTopologies(n: number): number[][] {
  const subsets = 1 << n;
  const out: number[][] = [];
  for (let F = 0; F < 2 ** subsets; F++) {
    const fam: number[] = [];
    for (let s = 0; s < subsets; s++) if ((F >> s) & 1) fam.push(s);
    if (isTopologyPairwise(n, fam)) out.push(fam);
  }
  return out;
}

// ---- p4：ℝ 上的五个族 ----
// ℝ 的子集写成谓词。检验点取 [−8, 8] 里分母为 8 的有理数（双精度下加 1、比较都精确），再加 √2−1、π−3、e−2 的整数平移。

type RSet = (x: number) => boolean;
const GRID: number[] = (() => {
  const xs: number[] = [];
  for (let k = -64; k <= 64; k++) xs.push(k / 8);
  for (const r of [Math.SQRT2 - 1, Math.PI - 3, Math.E - 2]) for (let j = -8; j <= 7; j++) xs.push(r + j);
  return xs;
})();
const GRID_SET = new Set(GRID);

/** 选项 A 的成员条件在检验点上查：x 和 x+1 都是检验点时，x ∈ U 推出 x+1 ∈ U。 */
function memberA(U: RSet): boolean {
  return GRID.every((x) => !GRID_SET.has(x + 1) || !U(x) || U(x + 1));
}

/**
 * 选项 A、C、E 都是只用集合运算证得的拓扑，换成有限集合时判法一字不改。在有限集合上把同样的规定穷举一遍：
 *  A 换成「X 到自己的任何映射 φ，满足 φ(U) ⊆ U 的全体 U」（ℝ 上是 φ(x) = x+1）；
 *  C 换成「∅ 和含某个定点 p 的全体子集」；E 换成「X 和不含 p 的全体子集」。
 */
function invariantFamily(n: number, phi: number[]): number[] {
  const fam: number[] = [];
  for (let U = 0; U < 1 << n; U++) {
    let ok = true;
    for (let x = 0; x < n && ok; x++) if ((U >> x) & 1 && !((U >> phi[x]) & 1)) ok = false;
    if (ok) fam.push(U);
  }
  return fam;
}
function allMaps(n: number): number[][] {
  const out: number[][] = [];
  for (let code = 0; code < n ** n; code++) {
    const phi: number[] = [];
    for (let x = 0, c = code; x < n; x++, c = Math.floor(c / n)) phi.push(c % n);
    out.push(phi);
  }
  return out;
}
function particularPoint(n: number, p: number): number[] {
  const fam = [0];
  for (let U = 1; U < 1 << n; U++) if ((U >> p) & 1) fam.push(U);
  return fam;
}
function excludedPoint(n: number, p: number): number[] {
  const full = (1 << n) - 1;
  const fam: number[] = [];
  for (let U = 0; U < 1 << n; U++) if (!((U >> p) & 1) || U === full) fam.push(U);
  return fam;
}

/** (0,+∞) 正是 ⋃_{m≥1}[1/m,+∞)：x > 0 时取 m > 1/x 就有 x ≥ 1/m；x ≤ 0 时每个 [1/m,+∞) 都不含 x。 */
function inUnionB(x: number): boolean {
  if (x <= 0) return false;
  const m = Math.ceil(1 / x) + 1;
  return x >= 1 / m;
}
/** 给定 a，找一个在 (0,+∞) 和 [a,+∞) 里归属不同的点：a ≤ 0 取 0，a > 0 取 a/2。 */
function witnessB(a: number): number {
  return a <= 0 ? 0 : a / 2;
}

export const verification: Verification = {
  lesson: 'math.topology.topological-spaces',
  notes: {
    p1:
      '五个族的子集写成 4 位掩码，照三条逐条查：∅、X 在不在；逐个子族求并（2^成员数 个，含空子族）；逐个非空子族求交。另用「只查两两的并、交」再判一遍，两种判法一致。' +
      '判「否」的反例：A 有 {1}∪{4} = {1,4} 不在族里；E 有 {1}∪{3,4} = {1,3,4} 不在族里。B、C、D 三条都成立。',
    p2:
      '闭集照定义是补集为开集：五个候选逐个求在 {1,…,5} 里的补集，查在不在 𝒯 里。' +
      '{1} 的补集 {2,3,4,5}、{2,3} 的补集 {1,4,5} 都不是开集；{4,5}、{2,3,4,5}、{1,4,5} 的补集 {1,2,3}、{1}、{2,3} 是开集。另把 𝒯 的五个补集列出来对照（∅、{4,5}、{1,4,5}、{2,3,4,5}、X）。',
    p3:
      '{1,2,3,4} 的 16 个子集，枚举 2^16 = 65536 个子族，逐个查是不是拓扑（∅、X、两两的并和交），数含 {1}、{2}、{3} 的。' +
      '同一程序数 1、2、3、4 元集上的全部拓扑得 1、4、29、355，和已知的数一致。' +
      '再按结构核对：{1}、{2}、{3} 开，则 {1,2,3} 的 8 个子集都开（并）；含 4 的开集之交 {4}∪M 是开集（有限交），含 4 的开集正是 {4}∪A（A ⊇ M）。' +
      'M 取遍 {1,2,3} 的 8 个子集，每个都给出拓扑、彼此不同，逐个和枚举出的拓扑对上。',
    p4:
      'ℝ 的子集写成谓词，检验点取 [−8,8] 里分母为 8 的有理数和 √2−1、π−3、e−2 的整数平移。' +
      'A、C、E 是拓扑：证法只用集合运算（A：x 在并里就在某个 U_i 里，x+1 也在 U_i 里，交同理；C：含 0 的集合之并、有限交仍含 0；E：不含 0 的集合之并、交仍不含 0，有 ℝ 参与的交是另一个），' +
      '在有限集合上把同样的规定穷举核对：1–4 元集上所有映射 φ 的「φ(U) ⊆ U 的全体」（共 1+4+27+256 个族）、1–5 元集上每个定点 p 的「∅ 和含 p 的全体」「X 和不含 p 的全体」都通过三条（任意并、有限交逐个子族查）；' +
      '另在检验点上核对 A 的三个成员 [0,+∞)、ℤ∪[1/2,+∞)、{x : x−⌊x⌋ = 1/4}∪[3,+∞) 两两、三个的并和交仍满足条件，[0,1] 不满足（族不是全部子集）；C、E 各取三个成员核对并、交。' +
      'B 不是：[1/m,+∞)（m = 1, 2, …）的并是 (0,+∞)，它不是 ∅、ℝ，和每个 [a,+∞) 都有归属不同的点（a ≤ 0 取 0，a > 0 取 a/2），在 a = −3, −1/8, 0, 10^−9, 1/8, 1, 5 上核对；有限并、有限交都还在族里（[min,+∞)、[max,+∞)），只坏在无限并。' +
      'D 不是：(−∞,0] 与 [0,+∞) 都无限（含全部非正、非负整数），交是 {0}，有限且非空；检验点上核对交只剩 0。',
  },
  compute() {
    // p1
    const n1 = 4;
    const p1Results = P1.map((fam) => topologyFailsFull(n1, fam) === null);
    P1.forEach((fam, i) => {
      if (p1Results[i] !== isTopologyPairwise(n1, fam)) throw new Error(`p1 选项 ${'ABCDE'[i]}：两种判法不一致`);
    });
    if (P1[0].includes(sub(1) | sub(4))) throw new Error('p1 A 的反例没起作用');
    if (P1[4].includes(sub(1) | sub(3, 4))) throw new Error('p1 E 的反例没起作用');
    const p1 = trueOptions(p1Results);

    // p2
    const full2 = (1 << P2_N) - 1;
    if (topologyFailsFull(P2_N, P2_T) !== null) throw new Error('p2 题给的 𝒯 应是拓扑');
    const closed2 = new Set(P2_T.map((U) => full2 & ~U));
    const expectedClosed = [0, sub(4, 5), sub(1, 4, 5), sub(2, 3, 4, 5), full2];
    if (closed2.size !== 5 || !expectedClosed.every((F) => closed2.has(F))) throw new Error('p2 闭集列表不对');
    const p2 = trueOptions(P2_OPTIONS.map((F) => P2_T.includes(full2 & ~F)));

    // p3
    const known = [1, 4, 29, 355];
    const tops: number[][][] = [];
    for (let n = 1; n <= 4; n++) {
      tops[n] = allTopologies(n);
      if (tops[n].length !== known[n - 1]) throw new Error(`p3 ${n} 元集上数出 ${tops[n].length} 个拓扑`);
    }
    const singles = [sub(1), sub(2), sub(3)];
    const good = tops[4].filter((fam) => singles.every((s) => fam.includes(s)));
    // 结构核对：每个 M ⊆ {1,2,3} 给出的族
    const four = sub(4);
    const byM = new Set<string>();
    for (let M = 0; M < 8; M++) {
      const fam: number[] = [];
      for (let A = 0; A < 8; A++) fam.push(A); // {1,2,3} 的子集
      for (let A = 0; A < 8; A++) if ((A & M) === M) fam.push(four | A);
      fam.sort((a, b) => a - b);
      if (topologyFailsFull(4, fam) !== null) throw new Error(`p3 M = ${show(M, 4)} 给出的族不是拓扑`);
      byM.add(fam.join());
    }
    if (byM.size !== 8) throw new Error('p3 八个 M 给出的拓扑有重合');
    const found = new Set(good.map((fam) => [...fam].sort((a, b) => a - b).join()));
    if (found.size !== byM.size || ![...byM].every((k) => found.has(k))) throw new Error('p3 枚举和结构对不上');
    for (const fam of good) {
      const smallest = fam.filter((U) => U & four).reduce((acc, U) => acc & U, 15);
      if (!fam.includes(smallest)) throw new Error('p3 含 4 的开集之交应是开集');
    }
    const p3 = good.length;

    // p4
    // A、C、E：有限集合上的同样规定，逐个族查三条
    let finiteA = true;
    let families = 0;
    for (let n = 1; n <= 4; n++)
      for (const phi of allMaps(n)) {
        families++;
        if (topologyFailsFull(n, invariantFamily(n, phi)) !== null) finiteA = false;
      }
    if (families !== 1 + 4 + 27 + 256) throw new Error('p4 A：映射数不对');
    let finiteC = true;
    let finiteE = true;
    for (let n = 1; n <= 5; n++)
      for (let p = 0; p < n; p++) {
        if (topologyFailsFull(n, particularPoint(n, p)) !== null) finiteC = false;
        if (topologyFailsFull(n, excludedPoint(n, p)) !== null) finiteE = false;
      }
    // A：ℝ 上几个成员和它们的并、交
    const frac = (x: number) => x - Math.floor(x);
    const membersA: RSet[] = [(x) => x >= 0, (x) => Number.isInteger(x) || x >= 0.5, (x) => frac(x) === 0.25 || x >= 3];
    let samplesA = membersA.every(memberA) && memberA(() => false) && memberA(() => true);
    for (const U of membersA)
      for (const V of membersA) if (!memberA((x) => U(x) || V(x)) || !memberA((x) => U(x) && V(x))) samplesA = false;
    if (!memberA((x) => membersA.some((U) => U(x))) || !memberA((x) => membersA.every((U) => U(x)))) samplesA = false;
    if (memberA((x) => x >= 0 && x <= 1)) throw new Error('p4 A：[0,1] 不该满足条件');
    const isTopA = finiteA && samplesA;
    // C、E：ℝ 上各取三个成员，核对并、交仍含 0（C）、仍不含 0（E）
    const membersC: RSet[] = [(x) => x === 0 || x > 5, (x) => x <= 0, (x) => Number.isInteger(x)];
    const membersE: RSet[] = [(x) => x > 0, (x) => x < 0 && x > -3, (x) => x !== 0 && Number.isInteger(x)];
    // 0 在并里 ⇔ some，0 在交里 ⇔ every
    const samplesC = membersC.some((U) => U(0)) && membersC.every((U) => U(0));
    const samplesE = !membersE.some((U) => U(0)) && !membersE.every((U) => U(0));
    const isTopC = finiteC && samplesC;
    const isTopE = finiteE && samplesE;
    // B：无限并 (0,+∞) 不是 [a,+∞)
    let unionOk = true;
    for (let m = 1; m <= 1000; m++) if (!inUnionB(1 / m)) unionOk = false;
    if (inUnionB(0) || inUnionB(-1)) unionOk = false;
    if (!unionOk) throw new Error('p4 B：并算错了');
    const separated = [-3, -1 / 8, 0, 1e-9, 1 / 8, 1, 5].every((a) => {
      const w = witnessB(a);
      return inUnionB(w) !== w >= a;
    });
    // 有限并、有限交都还在族里：[a,+∞)∪[b,+∞) = [min,+∞)，交 = [max,+∞)
    for (const a of [-2, 0, 1.5])
      for (const b of [-1, 0.5, 3])
        for (const x of GRID)
          if ((x >= a || x >= b) !== x >= Math.min(a, b) || (x >= a && x >= b) !== x >= Math.max(a, b)) throw new Error('p4 B：有限并、交');
    const isTopB = !separated;
    // D：(−∞,0] ∩ [0,+∞) = {0}
    const left: RSet = (x) => x <= 0;
    const right: RSet = (x) => x >= 0;
    let bothInfinite = true;
    for (let k = 0; k <= 1000; k++) if (!left(-k) || !right(k)) bothInfinite = false;
    const meet = GRID.filter((x) => left(x) && right(x));
    const isTopD = !(bothInfinite && meet.length === 1 && meet[0] === 0);
    const p4 = trueOptions([isTopA, isTopB, isTopC, isTopD, isTopE]);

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
