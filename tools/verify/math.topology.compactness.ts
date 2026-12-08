// 独立验算 math.topology.compactness 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.compactness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/** 线性同余的伪随机数，结果可重现。 */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** 从 [lo, hi] 里随机取 m 个整数（可重复）。 */
function randomInts(next: () => number, m: number, lo: number, hi: number): number[] {
  return Array.from({ length: m }, () => lo + Math.floor(next() * (hi - lo + 1)));
}

// ---- 有限集合 {1,…,n} 的子集写成掩码（元素 k 是第 k−1 位），p3 C 的反例用 ----

type Mask = number;

function sub(...xs: number[]): Mask {
  return xs.reduce((m, x) => m | (1 << (x - 1)), 0);
}

function isTopology(fam: Mask[], n: number): boolean {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0) || !has.has(full)) return false;
  for (const a of fam) for (const b of fam) if (!has.has(a | b) || !has.has(a & b)) return false;
  return true;
}

/** f[i] 是元素 i+1 的像的编号减 1。 */
function preimage(f: number[], B: Mask): Mask {
  let m = 0;
  f.forEach((y, i) => {
    if ((B >> y) & 1) m |= 1 << i;
  });
  return m;
}

function image(f: number[], A: Mask): Mask {
  let m = 0;
  f.forEach((y, i) => {
    if ((A >> i) & 1) m |= 1 << y;
  });
  return m;
}

function isContinuous(f: number[], TX: Mask[], TY: Mask[]): boolean {
  const open = new Set(TX);
  return TY.every((V) => open.has(preimage(f, V)));
}

/** 随机取 1 到 20 个整数下标，看「最大的加 1」是否不在其中：有限个前段（或单点、或 (−n,+∞)）的并漏掉的那一点。 */
function finiteSubfamiliesMiss(next: () => number, lo: number, hi: number, misses: (ns: number[]) => boolean): boolean {
  for (let t = 0; t < 2000; t++) {
    const ns = randomInts(next, 1 + Math.floor(next() * 20), lo, hi);
    if (!misses(ns)) return false;
  }
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.compactness',
  notes: {
    p1:
      'B、C、D、E 的开集两两可比（排成一条链），用判据：链状拓扑的空间紧致 ⇔ 有一点只落在 X 这一个开集里' +
      '（有这样的点，任何开覆盖都得含 X；没有，就用全部真开集去盖，有限个链元素的并是其中最大的那个，仍是真子集）。' +
      'B 平凡拓扑：真开集只有 ∅，0 只在 ℝ 里，紧致。C 尾段 T_n = {k ≥ n}：n = 0…1000 里含 0 的只有 T_0 = ℕ，紧致；随机 2000 对尾段核对并、交是下标取 min、max 的尾段。' +
      'D 前段 I_n = {0,…,n}：k ∈ I_k，前段盖住 ℕ；随机 2000 组有限个前段，并是 I_max，漏掉 max+1，不紧致。' +
      'E (a,+∞)：x ∈ (x−1,+∞)；随机 2000 组有限个 (−n,+∞) 的并 (−max,+∞) 漏掉 −max−1，不紧致。' +
      'A 不是链（{0,1}、{0,2} 不可比）：开覆盖 {{0,x} : x ∈ ℝ}，随机 2000 组有限个 {0,x_i} 的并只有有限个点，漏掉 1+max|x_i|，不紧致。',
    p2:
      '全用整数比较，不用浮点：1/n ∈ U ⇔ 1/n < 3/100 ⇔ 3n > 100 ⇔ n ≥ 34；1/n ∈ V_m ⇔ |1/n − 1/m| < 1/(2m(m+1)) ⇔ 2|m−n|(m+1) < n，' +
      '在 m, n ≤ 3000 上逐对算出只有 m = n 成立（一般地 m > n 时 2(m+1) > n，m < n 时 2(n−m)(m+1) − n = (n−m)(2m+1) − m ≥ m+1 > 0）；0 不在任何 V_m 里（1/m > 1/(2m(m+1))）。' +
      '于是 0 只在 U 里，1/n（n ≤ 33）只在 V_n 里：这 34 个点各自只被一个集合盖住、互不相同，任何子覆盖都要含 U、V_1…V_33；反过来这 34 个已经盖住 K（n ≥ 34 的点在 U 里，核对到 n = 10^5）。最少 34 个。',
    p3:
      'A 反例：ℕ 作 ℝ 的子空间，B(n,1/2) ∩ ℕ = {n}，单点集是开集，也紧致（有限集从覆盖里每点挑一个开集）；全部单点集的并 ℕ 不紧致：用单点集去盖，随机 2000 组有限个的并漏掉 max+1。' +
      'B 对：两个紧致集各取有限子覆盖，合起来是并集的有限子覆盖。另在 ℝ 取拓扑 {∅,ℝ}∪{(a,+∞)} 时核对（链状拓扑里子集 S 紧致 ⇔ S 空或有最小元）：随机 3000 对有限个区间的并（端点开闭随机），两个都紧致时并集也紧致。' +
      'C 反例：X = {a}，Y = {p,q} 取平凡拓扑，f(a) = p；X 有限所以紧致，Y 的开集 ∅、Y 的原像是 ∅、X，连续；A₁ = X 是闭集，f(A₁) = {p} 的补集 {q} 不是开集，不是闭集。' +
      'D 对：𝒯′ 的开集都是 𝒯 的开集，𝒯′ 的开覆盖就是 𝒯 的开覆盖，有有限子覆盖。另核对：ℕ 的尾段拓扑（紧致）随机只留一部分 T_n（总留 T_0 = ℕ）得到更粗的拓扑（任意一族留下的尾段之并是下标最小的那个，仍留着），0 仍只在 ℕ 里，照链状判据仍紧致。' +
      'E 对：是「紧致集的连续像紧致」的逆否：X 紧致则 Y = f(X) 紧致。另核对：ℕ 的尾段拓扑（紧致）到前段拓扑（不紧致）的恒等映射不连续（I_0 = {0} 的原像 {0} 不是尾段），和这一条不冲突。',
    p4:
      '连续像必紧致（本节定理），可五个集合都紧致，这一条排除不了哪一个，逐个造连续满射或找障碍。A：f(0) = 0、f(1) = 2、f(1/n) = 1/(n−1)（n ≥ 2），满射；1/n 在 K 里孤立（B(1/n, 1/(n(n+1))) ∩ K = {1/n}，用整数核对 |m−n|(n+1) ≥ m 对 m ≠ n 成立，n ≤ 2000、m ≤ 4000），只需查 0 处：ε = 10^−k（k = 0…6），δ = ε/2，1/n < δ 的 n（取到 1000/δ）都有 1/(n−1) ≤ 2/n < ε，连续。' +
      'B：集合含 0、1，二者都是集合里点的极限（1/n → 0、1+1/n → 1），而 K 的连续像 f(K) 里，f(0) 的半径 1/4 的邻域 W 的原像是含 0 的开集，装下从某项起的全部 1/n，所以 f(K) 在 W 外只有有限个点；' +
      '对集合里每个样本点 p（含 0、1、2 和 1/n、1+1/n，n ≤ 2000），集合在 B(p,1/4) 外的点都超过 1000 个（在 0 或 1 附近），矛盾，不是连续像。' +
      'C：1 ↦ 1，其余 ↦ 0；{1} 的原像 {1}（孤立点）、{0} 的原像 K∖{1}（含 0 和全部 1/n，n ≥ 2）都是 K 的开集，连续满射。' +
      'D：f(0) = 0，f(1/(2k)) = 1/k，f(1/(2k−1)) = −1/k；k ≤ 2000 核对每个 ±1/k 都有原像，m ≤ 4000 用整数核对 |f(1/m)| ≤ 2/m；1/m 孤立，只查 0 处：ε = 10^−k（k = 0…6），δ = ε/2，1/m < δ 的 m 都有 |f(1/m)| < ε，连续满射。' +
      'E：[0,1] 不行，论证同 B：f(0) 的半径 1/4 的邻域是长 1/2 的区间，在 c = f(0) 取 [0,1] 的 2×10⁴ 等分点时用整数核对它碰不到 [0,1/5]、[4/5,1] 中的一段（两段相隔 3/5 > 1/2），' +
      '又在其中每 10 个点取一个当 c，数 [0,1] 的等分点在它外面的都超过 1000 个，而 K 只有有限个点能送到外面，不是连续像。',
  },
  compute() {
    const next = rng(20261208);

    // ---------- p1 ----------
    // B：平凡拓扑，开集 ∅、ℝ；含 0 的开集只有 ℝ
    const trivialOpens: ((x: number) => boolean)[] = [() => false, () => true];
    const p1B = trivialOpens.filter((U) => U(0)).length === 1;

    // C：尾段 T_n = {k ≥ n}；含 0 的只有 n = 0；两两的并、交还是尾段
    let p1C = true;
    for (let n = 0; n <= 1000; n++) if (0 >= n !== (n === 0)) p1C = false;
    for (let t = 0; t < 2000; t++) {
      const [a, b] = randomInts(next, 2, 0, 500);
      for (let k = 0; k <= 600; k++) {
        if ((k >= a || k >= b) !== k >= Math.min(a, b)) p1C = false;
        if ((k >= a && k >= b) !== k >= Math.max(a, b)) p1C = false;
      }
    }

    // D：前段 I_n = {0,…,n}；有限个前段的并是 I_max，漏掉 max+1
    const p1D = !finiteSubfamiliesMiss(next, 0, 10000, (ns) => !ns.some((n) => Math.max(...ns) + 1 <= n));

    // E：(a,+∞)；有限个 (−n,+∞) 的并漏掉 −max−1
    const p1E = !finiteSubfamiliesMiss(next, 1, 10000, (ns) => !ns.some((n) => -Math.max(...ns) - 1 > -n));

    // A：开集是 ∅ 和含 0 的子集；开覆盖 {{0,x}}，有限个的并漏掉 1+max|x_i|
    let p1ANoFinite = true;
    for (let t = 0; t < 2000; t++) {
      const xs = Array.from({ length: 1 + Math.floor(next() * 20) }, () => (next() - 0.5) * 1e4);
      const miss = 1 + Math.max(...xs.map(Math.abs));
      if (miss === 0 || xs.includes(miss)) p1ANoFinite = false;
    }
    const p1A = !p1ANoFinite;
    const p1 = trueOptions([p1A, p1B, p1C, p1D, p1E]);

    // ---------- p2 ----------
    const inU = (n: number): boolean => 3 * n > 100; // 1/n < 3/100
    const inV = (m: number, n: number): boolean => 2 * Math.abs(m - n) * (m + 1) < n; // 1/n ∈ V_m
    for (let m = 1; m <= 3000; m++)
      for (let n = 1; n <= 3000; n++) if (inV(m, n) !== (m === n)) throw new Error(`p2：V_${m} 应只含 1/${m}`);
    // 0 ∈ V_m ⇔ 1/m − 1/(2m(m+1)) < 0 ⇔ 2(m+1) < 1，不成立
    for (let m = 1; m <= 3000; m++) if (2 * (m + 1) < 1) throw new Error('p2：0 不应在 V_m 里');
    // 只被一个集合盖住的点逼出的集合
    const forced = new Set<string>(['U']); // 0 只在 U 里
    for (let n = 1; n <= 100000; n++) {
      const containing = [...(inU(n) ? ['U'] : []), `V${n}`];
      if (containing.length === 1) forced.add(containing[0]);
    }
    // 逼出的集合已盖住 K
    for (let n = 1; n <= 100000; n++) if (!inU(n) && !forced.has(`V${n}`)) throw new Error('p2：逼出的集合没盖住');
    const p2 = forced.size;

    // ---------- p3 ----------
    // A：ℕ 离散，单点集的并不紧致
    let p3AWitness = true;
    for (let n = 0; n <= 2000; n++) for (const m of [n - 1, n + 1]) if (Math.abs(m - n) < 0.5) p3AWitness = false;
    if (!finiteSubfamiliesMiss(next, 0, 10000, (ns) => !ns.includes(Math.max(...ns) + 1))) p3AWitness = false;
    const p3A = !p3AWitness;

    // B：在 ℝ 取 {∅,ℝ}∪{(a,+∞)} 时核对；S 是有限个区间的并，紧致 ⇔ 空或有最小元
    type Interval = { lo: number; hi: number; loClosed: boolean; hiClosed: boolean };
    const randomIntervals = (): Interval[] =>
      Array.from({ length: Math.floor(next() * 4) }, () => {
        const lo = Math.floor(next() * 20) - 10;
        const hi = lo + Math.floor(next() * 5); // 可以退化成一点
        const loClosed = next() < 0.5;
        const hiClosed = lo === hi ? loClosed : next() < 0.5;
        return { lo, hi, loClosed, hiClosed };
      }).filter((I) => I.lo < I.hi || (I.loClosed && I.hiClosed));
    const compactInUpperTopology = (S: Interval[]): boolean => {
      if (S.length === 0) return true;
      const m = Math.min(...S.map((I) => I.lo));
      return S.some((I) => I.lo === m && I.loClosed);
    };
    let p3B = true;
    let p3BBothCompact = 0;
    for (let t = 0; t < 3000; t++) {
      const S1 = randomIntervals();
      const S2 = randomIntervals();
      if (compactInUpperTopology(S1) && compactInUpperTopology(S2)) {
        p3BBothCompact++;
        if (!compactInUpperTopology([...S1, ...S2])) p3B = false;
      }
    }
    if (p3BBothCompact < 100) throw new Error('p3 B：样本里两个都紧致的太少');

    // C：X = {a}，Y = {p,q} 平凡拓扑，f(a) = p
    const TX: Mask[] = [0, sub(1)];
    const TY: Mask[] = [0, sub(1, 2)];
    const f: number[] = [0];
    const closedInX = (A: Mask): boolean => TX.includes(sub(1) & ~A);
    const closedInY = (B: Mask): boolean => TY.includes(sub(1, 2) & ~B);
    const p3CWitness =
      isTopology(TX, 1) && isTopology(TY, 2) && isContinuous(f, TX, TY) && closedInX(sub(1)) && !closedInY(image(f, sub(1)));
    const p3C = !p3CWitness;

    // D：尾段拓扑只留一部分 T_n（总留 T_0 = ℕ）仍是拓扑，0 仍只在 ℕ 里
    let p3D = true;
    for (let t = 0; t < 500; t++) {
      const kept = [0, ...randomInts(next, 1 + Math.floor(next() * 30), 1, 1000)];
      const containing0 = kept.filter((n) => 0 >= n);
      if (!containing0.every((n) => n === 0)) p3D = false;
      const someFamily = kept.filter(() => next() < 0.5);
      if (someFamily.length > 0 && !kept.includes(Math.min(...someFamily))) p3D = false;
    }

    // E：尾段 → 前段的恒等映射不连续（I_0 = {0} 的原像 {0} 不是尾段，也不是 ∅）
    const isTailOrEmpty = (S: (k: number) => boolean): boolean => {
      for (let n = 0; n <= 50; n++) {
        let same = true;
        for (let k = 0; k <= 60; k++) if (S(k) !== k >= n) same = false;
        if (same) return true;
      }
      return [...Array(61).keys()].every((k) => !S(k));
    };
    const p3E = !isTailOrEmpty((k) => k === 0);
    const p3 = trueOptions([p3A, p3B, p3C, p3D, p3E]);

    // ---------- p4 ----------
    // 点 1/n 用正整数 n 表示，0 用 0 表示
    // A
    const fA = (n: number): number => (n === 0 ? 0 : n === 1 ? 2 : 1 / (n - 1));
    let p4A = true;
    for (let k = 0; k <= 6; k++) {
      const eps = 10 ** -k;
      const delta = eps / 2;
      const nStart = Math.max(2, Math.floor(1 / delta) + 1);
      for (let n = nStart; n <= nStart * 1000; n += Math.max(1, Math.floor(n / 500))) {
        if (!(1 / n < delta)) continue;
        if (!(Math.abs(fA(n) - fA(0)) < eps)) p4A = false;
      }
    }
    for (let n = 1; n <= 2000; n++)
      for (let m = 1; m <= 4000; m++) if (m !== n && Math.abs(m - n) * (n + 1) < m) p4A = false; // B(1/n, 1/(n(n+1))) 里没有别的 1/m
    if (fA(1) !== 2 || fA(0) !== 0) p4A = false;
    for (let m = 1; m <= 2000; m++) if (Math.abs(fA(m + 1) - 1 / m) > 1e-15) p4A = false;

    // B
    const setB: number[] = [0];
    for (let n = 1; n <= 20000; n++) setB.push(1 / n, 1 + 1 / n);
    let p4BObstructed = true;
    const samplesB = [
      0,
      1,
      2,
      ...Array.from({ length: 2000 }, (_, i) => 1 / (i + 1)),
      ...Array.from({ length: 2000 }, (_, i) => 1 + 1 / (i + 1)),
    ];
    for (const p of samplesB) {
      const outside = setB.filter((y) => Math.abs(y - p) >= 0.25).length;
      if (outside <= 1000) p4BObstructed = false;
    }
    const p4B = !p4BObstructed;

    // C
    const fC = (n: number): number => (n === 1 ? 1 : 0);
    // K 的子集 S 是开集 ⇔ 0 ∈ S 时从某项起的 1/n 都在 S 里（1/n 都是孤立点）；查 n = 2…100000
    const openInK = (S: (n: number) => boolean): boolean => {
      if (!S(0)) return true;
      for (let n = 2; n <= 100000; n++) if (!S(n)) return false;
      return true;
    };
    const p4C = openInK((n) => fC(n) === 1) && openInK((n) => fC(n) === 0) && fC(1) === 1 && fC(0) === 0;

    // D：{0} ∪ {1/n} ∪ {−1/n}。f(0) = 0，f(1/(2k)) = 1/k，f(1/(2k−1)) = −1/k，
    // 用 K 里点的编号 m 写：m 偶时 f = 2/m，m 奇时 f = −2/(m+1)；|f(1/m)| ≤ 2/m
    const fD = (m: number): number => (m === 0 ? 0 : m % 2 === 0 ? 2 / m : -2 / (m + 1));
    let p4D = true;
    // 满射：每个 1/k 是 1/(2k) 的像，每个 −1/k 是 1/(2k−1) 的像（k ≤ 2000），0 是 0 的像
    for (let k = 1; k <= 2000; k++) {
      if (Math.abs(fD(2 * k) - 1 / k) > 1e-15 || Math.abs(fD(2 * k - 1) + 1 / k) > 1e-15) p4D = false;
    }
    if (fD(0) !== 0) p4D = false;
    // 像都在集合里：m 偶时 2/m = 1/(m/2)，m 奇时 −2/(m+1) = −1/((m+1)/2)
    for (let m = 1; m <= 4000; m++) if (!Number.isInteger(m % 2 === 0 ? m / 2 : (m + 1) / 2)) p4D = false;
    // 1/m 在 K 里孤立（同选项 A），只看 0 处：ε = 10^−k，δ = ε/2，1/m < δ 时 |f(1/m)| ≤ 2/m < ε；整数核对 |f| ≤ 2·(1/m)
    for (let m = 1; m <= 4000; m++) {
      const [num, den] = m % 2 === 0 ? [1, m / 2] : [1, (m + 1) / 2]; // |f(1/m)| = num/den
      if (num * m > 2 * den) p4D = false; // num/den ≤ 2/m ⇔ num·m ≤ 2·den
    }
    for (let k = 0; k <= 6; k++) {
      const eps = 10 ** -k;
      const delta = eps / 2;
      const mStart = Math.floor(1 / delta) + 1;
      for (let m = mStart; m <= mStart * 1000; m += Math.max(1, Math.floor(m / 500))) {
        if (!(1 / m < delta)) continue;
        if (!(Math.abs(fD(m) - fD(0)) < eps)) p4D = false;
      }
    }

    // E：[0, 1]。f(0) 的半径 1/4 的邻域 W 是长 1/2 的区间与 [0, 1] 的交，碰不到 [0, 1/5]、[4/5, 1] 中的一个：
    // 照选项 B，K 只有有限个点送到 W 外，可两段都有无穷多个点。整数核对：c = i/N 时 c − 1/4 < 1/5 且 c + 1/4 > 4/5 不同时成立
    // （通分到 20N：20i − 5N < 4N 且 20i + 5N > 16N）。另在 [0, 1] 的 2×10⁴ 等分点上数 W 外的点。
    let p4EObstructed = true;
    const NE = 20000;
    for (let i = 0; i <= NE; i++) {
      if (20 * i - 5 * NE < 4 * NE && 20 * i + 5 * NE > 16 * NE) p4EObstructed = false;
      if (i % 10 !== 0) continue;
      let outside = 0;
      for (let j = 0; j <= NE; j++) if (Math.abs(j - i) * 4 >= NE) outside++;
      if (outside <= 1000) p4EObstructed = false;
    }
    const p4E = !p4EObstructed;
    const p4 = trueOptions([p4A, p4B, p4C, p4D, p4E]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
