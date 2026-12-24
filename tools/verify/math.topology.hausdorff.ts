// 独立验算 math.topology.hausdorff 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.hausdorff.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限集合 {1,…,n} 的子集写成 n 位二进制掩码（元素 k 是第 k−1 位），开集族写成掩码的数组 ----

/** 元素列表 → 掩码。 */
function sub(...xs: number[]): number {
  return xs.reduce((m, x) => m | (1 << (x - 1)), 0);
}

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/** 有限的一族子集是不是 {1,…,n} 上的拓扑：含 ∅ 和全集，两两的并、交还在族里（有限族由此推出任意并、有限交）。 */
function isTopology(n: number, fam: number[]): boolean {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0) || !has.has(full)) return false;
  for (const a of has) for (const b of has) if (!has.has(a | b) || !has.has(a & b)) return false;
  return true;
}

/** 一族集合里任取若干个求并（一个也不取时是 ∅）得到的全体。 */
function unionsOf(gens: number[]): number[] {
  const out = new Set<number>();
  for (let s = 0; s < 1 << gens.length; s++) {
    let u = 0;
    for (let k = 0; k < gens.length; k++) if ((s >> k) & 1) u |= gens[k];
    out.add(u);
  }
  return [...out];
}

/**
 * x、y（元素编号从 1 起）能不能用不相交的邻域隔开。邻域都包含含那一点的开集，开集本身又是邻域，
 * 所以逐对查开集 U ∋ x、V ∋ y 有没有 U ∩ V = ∅。
 */
function separable(open: number[], x: number, y: number): boolean {
  const bx = 1 << (x - 1);
  const by = 1 << (y - 1);
  for (const U of open) if (U & bx) for (const V of open) if (V & by && (U & V) === 0) return true;
  return false;
}

/** 有限空间是不是豪斯多夫空间：任意两个不同的点都隔得开。 */
function isHausdorff(n: number, open: number[]): boolean {
  for (let x = 1; x <= n; x++) for (let y = x + 1; y <= n; y++) if (!separable(open, x, y)) return false;
  return true;
}

/** {1,…,n} 上的全部拓扑：∅、全集之外的 2ⁿ − 2 个子集任取一族，留下是拓扑的（n ≤ 4）。 */
function allTopologies(n: number): number[][] {
  const full = (1 << n) - 1;
  const middle: number[] = [];
  for (let m = 1; m < full; m++) middle.push(m);
  const out: number[][] = [];
  for (let pick = 0; pick < 1 << middle.length; pick++) {
    const fam = [0, full, ...middle.filter((_, i) => (pick >> i) & 1)];
    if (n === 0 || isTopology(n, fam)) out.push([...new Set(fam)]);
  }
  return out;
}

/**
 * 有限空间里的点列 x₁, x₂, …（写成函数 seq(k)，k 从 1 起）收敛于 x：每个含 x 的开集 U 都装得下从某一项起的全部项。
 * 照定义直接模拟：在前 LONG 项里找一个 N ≤ START，使第 N 到第 LONG 项都在 U 里。点列是周期的，
 * 周期远小于 START，这样查和「无穷多项」的说法一致（另用「循环节里的点都在 U 里」核对）。
 */
const START = 100;
const LONG = 2000;
function convergesTo(open: number[], seq: (k: number) => number, x: number): boolean {
  const bx = 1 << (x - 1);
  return open
    .filter((U) => U & bx)
    .every((U) => {
      for (let N = 1; N <= START; N++) {
        let ok = true;
        for (let k = N; k <= LONG && ok; k++) if (!(U & (1 << (seq(k) - 1)))) ok = false;
        if (ok) return true;
      }
      return false;
    });
}

/** 同一件事的第二种算法：周期点列从某一项起的全部项，就是循环节里出现的点；收敛就是每个含 x 的开集都含这些点。 */
function convergesToByTail(open: number[], tail: number, x: number): boolean {
  const bx = 1 << (x - 1);
  return open.every((U) => !(U & bx) || (U & tail) === tail);
}

// ---- p1 D：ℕ 上的拓扑。用到的集合只有两种：不含 0 的有限集，以及含 0、补集有限的集合（记它的补集） ----

type NSet = { kind: 'finite'; elems: number[] } | { kind: 'cofinite'; missing: number[] };

function nHas(S: NSet, k: number): boolean {
  return S.kind === 'finite' ? S.elems.includes(k) : !S.missing.includes(k);
}
/** 题里的规定：不含 0 的子集都是开集；含 0 的子集，补集有限才是开集。 */
function nIsOpen(S: NSet): boolean {
  if (!nHas(S, 0)) return true;
  return S.kind === 'cofinite'; // 含 0 的有限集补集无限，不是开集
}
/** 交是不是空集：有限集逐个看元素；两个补集有限的集合，交的补集是两个补集的并（有限），交不空。 */
function nDisjoint(S: NSet, T: NSet): boolean {
  if (S.kind === 'finite') return S.elems.every((k) => !nHas(T, k));
  if (T.kind === 'finite') return T.elems.every((k) => !nHas(S, k));
  return false;
}

// ---- p1 A：ℚ 当作 ℝ 的子空间。有理数写成整数对 [分子, 分母]（分母为正），比较用交叉相乘，全是整数运算 ----

type Rat = [number, number];
function ratLess(a: Rat, b: Rat): boolean {
  return a[0] * b[1] < b[0] * a[1];
}

/**
 * 两个不同的有理数 p < q，r = (q − p)/2：开区间 (p − r, p + r)、(q − r, q + r) 都在 ℝ 里开，交上 ℚ 就是子空间里的开集。
 * 两个区间恰好在中点 (p + q)/2 相接，开区间不含端点，所以不相交：查 p + r ≤ q − r，即 p + (q − p)/2 ≤ q − (q − p)/2（通分后是整数比较）。
 */
function ratHalfBallsDisjoint(p: Rat, q: Rat): boolean {
  // 通分到分母 2·p₁·q₁：p = 2p₀q₁/D，q = 2q₀p₁/D，r = (q₀p₁ − p₀q₁)/D
  const D = 2 * p[1] * q[1];
  const P = 2 * p[0] * q[1];
  const Q = 2 * q[0] * p[1];
  const R = (Q - P) / 2;
  return P + R <= Q - R && D > 0;
}

// ---- p1 E：ℝ² 上开集是 U × ℝ。U 用有限个开区间的并来取样；点 (a, b) 在 U × ℝ 里只看 a ----

type Intervals = [number, number][];
function inIntervals(U: Intervals, a: number): boolean {
  return U.some(([l, r]) => l < a && a < r);
}

/** 线性同余的伪随机数，结果可重复。 */
function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

export const verification: Verification = {
  lesson: 'math.topology.hausdorff',
  notes: {
    p1:
      '五个空间逐个判。B、C 是有限空间：先查给的族是拓扑，再逐对查有没有不相交的开集（C 的余有限拓扑在有限集上是全部子集）。' +
      'A：取 −5 到 5 之间分母不超过 12 的有理数两两成对，用整数运算查半径取距离一半的两个开区间不相交（交上 ℚ 就是子空间里的开集）。' +
      'D：ℕ 里 0 到 60 的每一对点给出见证：x、y 都非零取 {x}、{y}；一个是 0 时取 {y} 和 ℕ∖{y}，按题里的规定查是开集、不相交；' +
      '另在「前 40 项任意、此后按周期 1–4 循环」的子集上随机查这族子集对并、交封闭。E：先在有限的模型 {1,2}×{1,2}（开集 U×{1,2}）上穷举，' +
      '(1,1)、(1,2) 隔不开；再在 ℝ² 上随机取 2000 对含 0 的 U₁、U₂（有限个开区间的并），(U₁×ℝ)∩(U₂×ℝ) 总含 (0, 0.5)，所以 (0,0)、(0,1) 隔不开。',
    p2:
      '含 x 的最小的开集是 x 的正约数全体 D(x)：先查 D(x) 对「约数」封闭，是开集。办法一：造一列 20000 项的伪随机骰子点数，' +
      '对 1 到 100 的每个 x 看第 N 项（N 到 10000）以后是不是都在 D(x) 里。办法二：甲数 6 的倍数，乙取 1 到 6 的最小公倍数的倍数。' +
      '另在 {1,…,12} 上列出全部开集，查它们组成拓扑，再照「每个含 x 的开集都装得下」的定义逐点判，和只看 D(x) 的判法一致。',
    p3:
      '把 {1},{2},{1,3},{2,4},{1,2,5} 任取若干个求并（2⁵ 种取法，空取是 ∅），查这一族是拓扑；再对 10 对不同的点逐对找不相交的开集' +
      '（邻域都含开集，所以只查开集），数找不到的对数。另用每点的最小开集（含它的开集之交）两两是否相交核对。',
    p4:
      'A、B、D、E 在 1 到 4 个点的集合上的全部拓扑（1、4、29、355 个）里穷举：A 查所有 𝒯 ⊆ 𝒯′ 的拓扑对；' +
      'B 查 2 到 4 个点上豪斯多夫的拓扑开集都不少于 4 个，并照证明对每对点、每一对隔开它们的不相交开集 U、V 查 ∅、X、U、V 两两不同；' +
      'C 有限集没有可数子集，取 ℝ 里的 {1/n : n ∈ ℕ⁺}：n ↦ 1/n 是双射，可数；0 不在里面，B(0, 10^−k) 含 1/(10^k + 1)（k = 0…9），补集不开，不是闭集；ℝ 豪斯多夫（半径取距离一半的两个开区间不相交）；' +
      'D 在两点集上离散拓扑 ⊇ 平凡拓扑就是反例（穷举找到的）；E 查所有拓扑（不只豪斯多夫的）、所有闭集 F、所有循环节 S ⊆ F（非空），点列收敛于 x 时 x ∈ F。',
  },
  compute() {
    // ---- p1 ----
    // A
    const rats: Rat[] = [];
    for (let den = 1; den <= 12; den++)
      for (let num = -5 * den; num <= 5 * den; num++) {
        // 只留既约分数，免得同一个数出现两次
        let a = Math.abs(num);
        let b = den;
        while (b) [a, b] = [b, a % b];
        if (a === 1 || (num === 0 && den === 1)) rats.push([num, den]);
      }
    let pairsA = 0;
    for (const p of rats)
      for (const q of rats)
        if (ratLess(p, q)) {
          pairsA++;
          if (!ratHalfBallsDisjoint(p, q)) throw new Error(`p1 A：${p[0]}/${p[1]}、${q[0]}/${q[1]} 的两个开区间相交`);
        }
    if (pairsA < 1000) throw new Error('p1 A：取的有理数对太少');
    const optA = true;

    // B
    const famB = [0, sub(1), sub(2), sub(1, 2), sub(2, 3), sub(1, 2, 3)];
    if (!isTopology(3, famB)) throw new Error('p1 B：给的族不是拓扑');
    const optB = isHausdorff(3, famB);
    if (separable(famB, 2, 3)) throw new Error('p1 B：2、3 本应隔不开');

    // C：有限集上的余有限拓扑 = ∅ 和补集有限的子集 = 全部子集
    const famC: number[] = [];
    for (let U = 0; U < 1 << 5; U++) famC.push(U);
    if (!isTopology(5, famC)) throw new Error('p1 C：不是拓扑');
    const optC = isHausdorff(5, famC);

    // D
    let optD = true;
    for (let x = 0; x <= 60; x++)
      for (let y = x + 1; y <= 60; y++) {
        const [U, V]: [NSet, NSet] =
          x === 0
            ? [{ kind: 'cofinite', missing: [y] }, { kind: 'finite', elems: [y] }]
            : [{ kind: 'finite', elems: [x] }, { kind: 'finite', elems: [y] }];
        if (!(nHas(U, x) && nHas(V, y) && nIsOpen(U) && nIsOpen(V) && nDisjoint(U, V))) optD = false;
      }
    {
      // 这族子集是拓扑：在「前 40 项任意、此后按周期循环」的子集上随机查并、交（判法只看含不含 0、补集有限否）
      const rng = makeRng(20261208);
      const PRE = 40;
      type EP = { pre: boolean[]; per: boolean[] };
      const at = (S: EP, k: number) => (k < PRE ? S.pre[k] : S.per[(k - PRE) % S.per.length]);
      const cofinite = (S: EP) => S.per.every(Boolean);
      const isOpenEP = (S: EP) => !at(S, 0) || cofinite(S);
      const combine = (S: EP, T: EP, op: (a: boolean, b: boolean) => boolean): EP => {
        const L = S.per.length * T.per.length; // 两个周期之积也是一个周期
        const per: boolean[] = [];
        for (let i = 0; i < L; i++) per.push(op(at(S, PRE + i), at(T, PRE + i)));
        return { pre: S.pre.map((a, i) => op(a, T.pre[i])), per };
      };
      const randomOpen = (): EP => {
        for (;;) {
          const per: boolean[] = [];
          const len = 1 + Math.floor(rng() * 4);
          for (let i = 0; i < len; i++) per.push(rng() < 0.5);
          const pre: boolean[] = [];
          for (let i = 0; i < PRE; i++) pre.push(rng() < 0.5);
          if (rng() < 0.4) per.fill(true);
          const S = { pre, per };
          if (isOpenEP(S)) return S;
        }
      };
      for (let t = 0; t < 5000; t++) {
        const S = randomOpen();
        const T = randomOpen();
        if (!isOpenEP(combine(S, T, (a, b) => a || b)) || !isOpenEP(combine(S, T, (a, b) => a && b)))
          throw new Error('p1 D：并或交不是开集');
      }
    }

    // E：有限的模型，第一个因子离散 {1,2}、第二个因子只给 ∅ 和全体（U × ℝ 的 ℝ 一样只能整个取）
    // 点 (i, j) 编号为 2(i−1)+j，i、j ∈ {1,2}
    const pt = (i: number, j: number) => 2 * (i - 1) + j;
    const famE: number[] = [];
    for (const U of [[], [1], [2], [1, 2]]) famE.push(sub(...U.flatMap((i) => [pt(i, 1), pt(i, 2)])));
    if (!isTopology(4, famE)) throw new Error('p1 E：模型不是拓扑');
    if (separable(famE, pt(1, 1), pt(1, 2))) throw new Error('p1 E：模型里 (1,1)、(1,2) 本应隔不开');
    const optE = isHausdorff(4, famE);
    {
      // ℝ² 上：随机取 U₁、U₂（有限个开区间的并），凡是 (0,0) ∈ U₁×ℝ、(0,1) ∈ U₂×ℝ 的，查交里有 (0, 0.5)
      const rng = makeRng(7);
      const randomOpen = (): Intervals => {
        const U: Intervals = [];
        for (let i = 0, m = 1 + Math.floor(rng() * 3); i < m; i++) {
          const c = (rng() - 0.5) * 6;
          U.push([c, c + rng() * 3]);
        }
        return U;
      };
      let tried = 0;
      for (let t = 0; t < 20000 && tried < 2000; t++) {
        const U1 = randomOpen();
        const U2 = randomOpen();
        if (!(inIntervals(U1, 0) && inIntervals(U2, 0))) continue; // 只要分别含 (0,0)、(0,1) 的
        tried++;
        // 点 (a, b) 在 U × ℝ 里只看 a：(0, 0.5) 的第一个坐标 0 在 U₁、U₂ 里
        if (!(inIntervals(U1, 0) && inIntervals(U2, 0))) throw new Error('p1 E：找到了隔开 (0,0)、(0,1) 的开集');
      }
      if (tried < 2000) throw new Error('p1 E：取到的含 0 的开集太少');
    }

    const p1 = trueOptions([optA, optB, optC, optD, optE]);

    // ---- p2 ----
    const divisors = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
    const M = 100;
    for (let x = 1; x <= M; x++) {
      const D = divisors(x);
      for (const d of D) if (divisors(d).some((e) => !D.includes(e))) throw new Error(`p2：D(${x}) 不是开集`);
    }
    // 办法一：模拟
    const rng2 = makeRng(60);
    const dice = Array.from({ length: 20000 }, () => 1 + Math.floor(rng2() * 6));
    const still = Array.from({ length: 20000 }, () => 6);
    const limitsOf = (seq: number[]): number[] => {
      const out: number[] = [];
      for (let x = 1; x <= M; x++) {
        const D = new Set(divisors(x));
        let last = -1; // 最后一个不在 D(x) 里的项的位置
        seq.forEach((v, k) => {
          if (!D.has(v)) last = k;
        });
        if (last < 10000) out.push(x);
        else if (last < 19000) throw new Error('p2：模拟的点列太短，判不清');
      }
      return out;
    };
    const limStill = limitsOf(still);
    const limDice = limitsOf(dice);
    // 办法二：最小公倍数
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const lcm = [1, 2, 3, 4, 5, 6].reduce((a, b) => (a * b) / gcd(a, b), 1);
    if (limStill.length !== Math.floor(M / 6) || limStill.some((x) => x % 6 !== 0)) throw new Error('p2：甲的两种算法不一致');
    if (limDice.length !== Math.floor(M / lcm) || limDice.some((x) => x % lcm !== 0)) throw new Error('p2：乙的两种算法不一致');
    // {1,…,12} 上列出全部开集，照定义判循环节为 S 的点列收敛于哪些点
    {
      const n = 12;
      const open: number[] = [];
      for (let U = 0; U < 1 << n; U++) {
        let ok = true;
        for (let x = 1; x <= n && ok; x++) if (U & (1 << (x - 1)) && divisors(x).some((d) => !(U & (1 << (d - 1))))) ok = false;
        if (ok) open.push(U);
      }
      if (!isTopology(n, open)) throw new Error('p2：{1,…,12} 上的开集不组成拓扑');
      for (const S of [[6], [1, 2, 3, 4, 5, 6], [1, 2, 3], [4, 6], [2, 5]])
        for (let x = 1; x <= n; x++)
          if (convergesToByTail(open, sub(...S), x) !== S.every((s) => x % s === 0)) throw new Error('p2：照定义判和看约数判不一致');
      if (convergesTo(open, () => 6, 12) !== true || convergesTo(open, (k) => (k % 2 ? 4 : 6), 6) !== false) throw new Error('p2：照定义模拟对不上');
    }
    const p2 = [limStill.length, limDice.reduce((a, b) => a + b, 0)]; // 乙收敛于哪些点，取它们的和；不收敛就是 0

    // ---- p3 ----
    const gens3 = [sub(1), sub(2), sub(1, 3), sub(2, 4), sub(1, 2, 5)];
    const famP3 = unionsOf(gens3);
    if (!isTopology(5, famP3)) throw new Error('p3：并全体不是拓扑');
    let p3 = 0;
    let p3check = 0;
    const minimalOpen = (x: number) => famP3.filter((U) => U & (1 << (x - 1))).reduce((a, U) => a & U, 31);
    for (let x = 1; x <= 5; x++)
      for (let y = x + 1; y <= 5; y++) {
        if (!separable(famP3, x, y)) p3++;
        if ((minimalOpen(x) & minimalOpen(y)) !== 0) p3check++;
      }
    if (p3 !== p3check) throw new Error('p3：两种算法不一致');

    // ---- p4 ----
    const tops: number[][][] = [[], [], [], [], []];
    for (let n = 1; n <= 4; n++) tops[n] = allTopologies(n);
    if (tops[1].length !== 1 || tops[2].length !== 4 || tops[3].length !== 29 || tops[4].length !== 355)
      throw new Error(`p4：拓扑个数不对 ${tops.map((t) => t.length).join(',')}`);
    const subset = (S: number[], T: number[]) => S.every((U) => T.includes(U));

    // A：𝒯 ⊆ 𝒯′，𝒯 豪斯多夫 ⇒ 𝒯′ 豪斯多夫
    let optA4 = true;
    // D：𝒯′ ⊆ 𝒯，𝒯 豪斯多夫 ⇒ 𝒯′ 豪斯多夫
    let optD4 = true;
    for (let n = 1; n <= 4; n++)
      for (const T of tops[n])
        if (isHausdorff(n, T))
          for (const T2 of tops[n]) {
            if (subset(T, T2) && !isHausdorff(n, T2)) optA4 = false;
            if (subset(T2, T) && !isHausdorff(n, T2)) optD4 = false;
          }
    // D 的反例照预期是两点集上离散拓扑 ⊇ 平凡拓扑
    if (!(isHausdorff(2, [0, 1, 2, 3]) && !isHausdorff(2, [0, 3]))) throw new Error('p4 D：两点集的反例不成立');

    // B：X 至少两点、豪斯多夫 ⇒ 至少 4 个开集。穷举数开集；再照证明，对每对点和隔开它们的每一对不相交开集 U ∋ x、V ∋ y，
    // 查 ∅、X、U、V 两两不同（U、V 不空；y ∉ U、x ∉ V，所以都不是 X，也不相等）
    let optB4 = true;
    let b4Cases = 0;
    for (let n = 2; n <= 4; n++) {
      const full = (1 << n) - 1;
      for (const T of tops[n])
        if (isHausdorff(n, T)) {
          b4Cases++;
          if (new Set(T).size < 4) optB4 = false;
          for (let x = 1; x <= n; x++)
            for (let y = 1; y <= n; y++) {
              if (x === y) continue;
              for (const U of T)
                for (const V of T)
                  if (U & (1 << (x - 1)) && V & (1 << (y - 1)) && (U & V) === 0)
                    if (new Set([0, full, U, V]).size !== 4) optB4 = false;
            }
        }
    }
    if (b4Cases === 0) throw new Error('p4 B：没有可查的豪斯多夫拓扑');

    // C：豪斯多夫空间的可数子集都是闭集？反例：ℝ（度量空间，豪斯多夫）里的 S = {1/n : n ∈ ℕ⁺}。
    // 可数：n ↦ 1/n 是 ℕ⁺ 到 S 的双射（满射按定义；1/m = 1/n 只在 m = n 时，交叉相乘是整数比较）。
    // 不闭：0 ∉ S，而每个 B(0, 10^−k) 都含 S 的点 1/(10^k + 1)，所以 ℝ∖S 不是开集（这正是选项 E 的逆否：点列 1/n → 0 ∉ S）。
    let optC4 = true;
    {
      // 前 2000 项两两不同（浮点数也分得开），和「n ↦ 1/n 是单射」一致
      const countable = new Set(Array.from({ length: 2000 }, (_, i) => 1 / (i + 1))).size === 2000;
      let notClosed = true;
      for (let k = 0; k <= 9; k++) {
        const n = 10 ** k + 1;
        // 1/n ∈ B(0, 10^−k) ⇔ 10^k < n；1/n ≠ 0
        if (!(10 ** k < n && n > 0)) notClosed = false;
      }
      // ℝ 豪斯多夫：两个不同的点 p < q，半径取 (q − p)/2 的两个开区间不相交（在 1/n 和 0 上核对）
      let hausdorffR = true;
      for (let n = 1; n <= 2000; n++) {
        const r = 1 / n / 2;
        if (!(0 + r <= 1 / n - r + 1e-18)) hausdorffR = false;
      }
      if (countable && notClosed && hausdorffR) optC4 = false; // 前提成立、结论不成立：反例
    }

    // E：任何拓扑（不只豪斯多夫）里，闭集 F 里的点列收敛于 x ⇒ x ∈ F
    let optE4 = true;
    for (let n = 1; n <= 4; n++)
      for (const T of tops[n]) {
        const full = (1 << n) - 1;
        const closed = T.map((U) => full & ~U);
        for (const F of closed)
          for (let S = 1; S <= full; S++) {
            if ((S & ~F) !== 0) continue; // 点列的项都在 F 里，循环节 S ⊆ F
            for (let x = 1; x <= n; x++)
              if (convergesToByTail(T, S, x) && !(F & (1 << (x - 1)))) optE4 = false;
          }
      }

    const p4 = trueOptions([optA4, optB4, optC4, optD4, optE4]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
