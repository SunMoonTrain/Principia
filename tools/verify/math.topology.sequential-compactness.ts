// 独立验算 math.topology.sequential-compactness 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.sequential-compactness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, supOfPredicate, type Verification } from './lib.ts';

type Pt = [number, number];

function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1（复核时按新题面重写）：给定度量空间和点列，有没有收敛于这个空间中一点的子列 ----
// 不行的两种见证：
//   spread：任意两项（下标不同）相距至少 1。收敛的子列从某项起离极限都不到 ½，其中两项就相距不到 1，所以没有。
//   twoTails：奇数项、偶数项在 ℝ 里各收敛于 l1、l2，两个都不在空间里。任一子列有无穷多个奇数项或偶数项，
//     它在空间里收敛于 L 的话，在 ℝ 里也收敛于 L，那无穷多项组成的子列也收敛于 L，L 只能是 l1 或 l2，矛盾。
// 行的两种见证：
//   tail：偶数项都在空间里，在 ℝ 里收敛于空间里的一点（数值核对）。
//   explicit：直接造出子列：n_k 取比 n_{k−1} 大、使 x_n 离目标点不到 1/k 的最小的 n（逐个往上找），目标点在空间里。
//     C 的 (cos n, sin n) 落在单位圆周上，圆周是 ℝ² 的有界闭集，由讲解 :111 列紧，所以一定有；这里另外具体找出一列趋于 (1, 0) 的。
type Seq1 = (n: number) => number[];
interface P1Case {
  name: string;
  inSpace: (p: number[]) => boolean;
  x: Seq1;
  dist: (p: number[], q: number[]) => number;
  spread?: true;
  twoTails?: { odd: number; even: number };
  tail?: number;
  explicit?: number[];
}
const euclid = (p: number[], q: number[]): number => Math.hypot(...p.map((t, i) => t - q[i]));
function judgeP1(c: P1Case, tag: string): boolean {
  for (let n = 1; n <= 2000; n++) if (!c.inSpace(c.x(n))) throw new Error(`${tag}：第 ${n} 项不在空间里`);
  if (c.spread) {
    for (let n = 1; n <= 300; n++)
      for (let m = n + 1; m <= 300; m++) if (c.dist(c.x(n), c.x(m)) < 1) throw new Error(`${tag}：第 ${n}、${m} 项相距不到 1`);
    return false;
  }
  if (c.twoTails) {
    const { odd, even } = c.twoTails;
    if (c.inSpace([odd]) || c.inSpace([even])) throw new Error(`${tag}：极限在空间里`);
    if (Math.abs(c.x(2e7 + 1)[0] - odd) > 1e-6 || Math.abs(c.x(2e7)[0] - even) > 1e-6) throw new Error(`${tag}：奇偶项的极限不对`);
    return false;
  }
  if (c.tail !== undefined) {
    if (!c.inSpace([c.tail])) throw new Error(`${tag}：偶数项的极限不在空间里`);
    if (Math.abs(c.x(2e7)[0] - c.tail) > 1e-6) throw new Error(`${tag}：偶数项不收敛于 ${c.tail}`);
    return true;
  }
  if (c.explicit) {
    const target = c.explicit;
    if (!c.inSpace(target)) throw new Error(`${tag}：目标点不在空间里`);
    let prev = 0;
    for (let k = 1; k <= 60; k++) {
      let n = prev + 1;
      while (c.dist(c.x(n), target) >= 1 / k) n++;
      prev = n;
    }
    console.log(`    p1 ${tag}：找到子列的第 60 项下标 ${prev}，离 (${target}) 不到 1/60`);
    return true;
  }
  throw new Error(`${tag}：没有见证`);
}
const P1: P1Case[] = [
  {
    name: 'A ℕ 配离散度量，x_n = n',
    inSpace: (p) => Number.isInteger(p[0]) && p[0] >= 0,
    x: (n) => [n],
    dist: (p, q) => (p[0] === q[0] ? 0 : 1),
    spread: true,
  },
  {
    name: 'B (0,1) 里 ½ + (−1)ⁿ(½ − 1/(n+2))',
    inSpace: (p) => p.length === 1 && p[0] > 0 && p[0] < 1,
    x: (n) => [0.5 + (-1) ** n * (0.5 - 1 / (n + 2))],
    dist: euclid,
    twoTails: { odd: 0, even: 1 },
  },
  {
    name: 'C ℝ² 里 (cos n, sin n)',
    inSpace: (p) => p.length === 2 && p.every(Number.isFinite),
    x: (n) => [Math.cos(n), Math.sin(n)],
    dist: euclid,
    explicit: [1, 0],
  },
  {
    name: 'D (0,1) 里 ½ + (−1)ⁿ(¼ + 1/(n+4))',
    inSpace: (p) => p.length === 1 && p[0] > 0 && p[0] < 1,
    x: (n) => [0.5 + (-1) ** n * (0.25 + 1 / (n + 4))],
    dist: euclid,
    tail: 0.75,
  },
  {
    name: 'E ℝ² 里 (n, 1/n)',
    inSpace: (p) => p.length === 2 && p.every(Number.isFinite),
    x: (n) => [n, 1 / n],
    dist: euclid,
    spread: true,
  },
];

// ---- 有限度量空间上的勒贝格数：逐个开球直接查 ----
function isLebesgue(points: number[], cover: number[][], delta: number): boolean {
  for (const x of points) {
    const ball = points.filter((y) => Math.abs(y - x) < delta);
    if (!cover.some((U) => ball.every((y) => U.includes(y)))) return false;
  }
  return true;
}

// ---- p3：单位圆周取弦长，U = {y > −1/2}、V = {y < 1/2} ----
// B(p, δ) 含于 U ⇔ 开球里没有 y ≤ −1/2 的点 ⇔ p 到闭弧 A = {y ≤ −1/2} 的弦长距离 ≥ δ（A 紧致，距离取得到）；V 同理。
// 于是 δ 是勒贝格数 ⇔ 对每个 p，max(d(p, A), d(p, B)) ≥ δ；最大的勒贝格数 = min_p max(d(p, A), d(p, B))，取得到。
// d(p, A) 在 A 上取 4001 个点（含两端）求最小，再验一遍「开球逐点查」的说法在几个 δ 上一致。
const onCircle = (t: number): Pt => [Math.cos(t), Math.sin(t)];
const chord = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
function arcPoints(a: number, b: number, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => onCircle(a + ((b - a) * i) / n));
}
const A_ARC = arcPoints((7 * Math.PI) / 6, (11 * Math.PI) / 6, 4000); // y ≤ −1/2
const B_ARC = arcPoints(Math.PI / 6, (5 * Math.PI) / 6, 4000); // y ≥ 1/2
const distTo = (p: Pt, S: Pt[]): number => Math.min(...S.map((q) => chord(p, q)));
function p3Value(): { value: number; at: number } {
  const N = 7200;
  let best = { value: Infinity, at: 0 };
  for (let i = 0; i < N; i++) {
    const t = (2 * Math.PI * i) / N;
    const p = onCircle(t);
    const v = Math.max(distTo(p, A_ARC), distTo(p, B_ARC));
    if (v < best.value) best = { value: v, at: t };
  }
  return best;
}
/** 直接逐点查：圆周上取 N 个中心，开球用 M 个圆周上的点代表，看是否整个落在 U 或 V 里。 */
function p3Direct(delta: number, N = 720, M = 7200): boolean {
  const circ = Array.from({ length: M }, (_, i) => onCircle((2 * Math.PI * i) / M));
  for (let i = 0; i < N; i++) {
    const c = onCircle((2 * Math.PI * i) / N);
    const ball = circ.filter((q) => chord(c, q) < delta);
    if (!(ball.every((q) => q[1] > -0.5) || ball.every((q) => q[1] < 0.5))) return false;
  }
  return true;
}

// ---- p4：ℝ 的子空间里，每个开覆盖都有勒贝格数吗 ----
// 对：A 紧致（有界闭集），由勒贝格数引理；B ℕ，δ = 1/2 时 B(n, δ) = {n}，含于覆盖里含 n 的那个开集。
// 不对：给一个开覆盖，对一串 δ 各找出一个不含于任何成员的开球（用开球里的两个点作见证）。
type Member = (x: number) => boolean;
interface NoCase {
  name: string;
  inX: (x: number) => boolean;
  cover: (k: number) => Member; // 覆盖的第 k 个成员（k = 0, 1, 2, …）
  witness: (delta: number) => { center: number; p: number; q: number; checkUpTo: number };
  coverCheck: number[]; // 抽查被覆盖的点
}
function judgeNo(c: NoCase, tag: string): boolean {
  for (const x of c.coverCheck) {
    if (!c.inX(x)) continue;
    let ok = false;
    for (let k = 0; k < 5000 && !ok; k++) if (c.cover(k)(x)) ok = true;
    if (!ok) throw new Error(`${tag}：${x} 没被盖住`);
  }
  for (const delta of [1, 0.5, 0.1, 0.01, 1e-3]) {
    const { center, p, q, checkUpTo } = c.witness(delta);
    for (const z of [center, p, q]) if (!c.inX(z)) throw new Error(`${tag}：见证点 ${z} 不在空间里`);
    if (Math.abs(p - center) >= delta || Math.abs(q - center) >= delta) throw new Error(`${tag}：见证点不在 B(c, δ) 里`);
    for (let k = 0; k <= checkUpTo; k++) if (c.cover(k)(p) && c.cover(k)(q)) throw new Error(`${tag}：第 ${k} 个成员同时含两个见证点`);
  }
  return false;
}
const P4_NO: Record<string, NoCase> = {
  C: {
    name: '(0,1) ∪ (1,2)，覆盖 {(0,1), (1,2)}',
    inX: (x) => (x > 0 && x < 1) || (x > 1 && x < 2),
    cover: (k) => (k === 0 ? (x) => x > 0 && x < 1 : k === 1 ? (x) => x > 1 && x < 2 : () => false),
    witness: (d) => {
      const r = Math.min(d, 0.5);
      return { center: 1 - r / 2, p: 1 - r / 2, q: 1 + r / 4, checkUpTo: 1 };
    },
    coverCheck: Array.from({ length: 2001 }, (_, i) => i / 1000),
  },
  D: {
    name: 'ℝ，覆盖 U₀ = (−∞, 2)，U_k = (k − 1, k + 1/k)（k ≥ 2）',
    inX: () => true,
    cover: (k) => (k === 0 ? (x) => x < 2 : k === 1 ? () => false : (x) => x > k - 1 && x < k + 1 / k),
    witness: (d) => {
      const k = Math.max(2, Math.ceil(1 / (2 * d)) + 1);
      return { center: k + 1 / (2 * k), p: k, q: k + 1 / k, checkUpTo: k + 10 };
    },
    coverCheck: Array.from({ length: 4001 }, (_, i) => -100 + i / 10),
  },
  E: {
    name: '{1/n}，覆盖是全部单点集（每点都孤立，单点集是开集）',
    inX: (x) => {
      const n = Math.round(1 / x);
      return n >= 1 && Math.abs(1 / n - x) < 1e-15;
    },
    cover: (k) => (x) => Math.abs(x - 1 / (k + 1)) < 1e-15,
    witness: (d) => {
      // 1/n − 1/(n+1) = 1/(n(n+1)) < δ
      let n = 1;
      while (1 / (n * (n + 1)) >= d) n++;
      return { center: 1 / n, p: 1 / n, q: 1 / (n + 1), checkUpTo: n + 5 };
    },
    coverCheck: Array.from({ length: 200 }, (_, i) => 1 / (i + 1)),
  },
};
/** 1/n 孤立：B(1/n, r) 在 r = 1/(2n(n+1))（到右邻点距离的一半）时只含 1/n 一点。 */
function isolatedCheck(): void {
  for (let n = 1; n <= 300; n++) {
    const r = 1 / (2 * n * (n + 1));
    for (let m = 1; m <= 1000; m++) if (m !== n && Math.abs(1 / m - 1 / n) < r) throw new Error(`p4 E：1/${n} 不孤立`);
  }
}

export const verification: Verification = {
  lesson: 'math.topology.sequential-compactness',
  notes: {
    p1:
      '（复核时按新题面重写）A（ℕ 配离散度量）、E（(n, 1/n)）：前 300 项两两相距至少 1，没有收敛的子列；' +
      'B：2000 项都在 (0,1) 里，奇数项 → 0、偶数项 → 1，都不在 (0,1) 里，任一子列有无穷多个奇数项或偶数项，在 (0,1) 里不收敛；' +
      'D：偶数项 ¾ + 1/(n+4) 都在 (0,1) 里，→ ¾；C：在单位圆周上（有界闭，列紧），另逐个往上找出 60 项、第 k 项离 (1, 0) 不到 1/k 的子列。',
    p2:
      'X = {0, 1, 3}。对 δ 逐个开球直接查：B(1, δ) 在 δ > 2 时含 3，又含 0，两个开集都装不下；δ ≤ 2 时 B(0, δ) ⊆ {0, 1}，B(1, δ) ⊆ {0, 1}，B(3, δ) = {3}。' +
      '上确界 2，δ = 2 本身也是（开球不含距离恰为 2 的 3），最大是 2。',
    p3:
      'B(p, δ) 含于 U ⇔ p 到闭弧 {y ≤ −½} 的弦长 ≥ δ，V 同理，最大的勒贝格数 = min_p max(两个距离)。在圆周上 7200 个点、两段闭弧各 4001 个点上算，' +
      '最小值在 (±1, 0) 取到，是 2 sin 15° = (√6 − √2)/2 ≈ 0.517638；另在 δ = 0.517、0.5185 上逐个开球直接查，前者是、后者不是。' +
      '常见错法：按弧长算得 π/6 ≈ 0.5236，把重叠段的弦长折半得 0.5。',
    p4:
      'A 是有界闭集，紧致，由勒贝格数引理；B ℕ 取 δ = ½，开球都是单点。不对的各给开覆盖和见证（δ = 1、0.5、0.1、0.01、0.001 各找一个装不下的开球）：' +
      'C 用 {(0,1), (1,2)}，B(1 − δ/2, δ) 跨过 1 的两边；D 用 (−∞, 2) 和 (k − 1, k + 1/k)，在 k + 1/(2k) 处取开球，k 只在 U_k 里；E 用全部单点集，1/n 与 1/(n+1) 相距不到 δ。',
  },
  compute() {
    const p1 = trueOptions(P1.map((c, i) => judgeP1(c, `${'ABCDE'[i]}（${c.name}）`)));

    const X = [0, 1, 3];
    const cover2 = [
      [0, 1],
      [1, 3],
    ];
    const sup2 = supOfPredicate((d) => d > 0 && isLebesgue(X, cover2, d), 0, 10, 100_000);
    if (sup2 === null) throw new Error('p2：没有勒贝格数');
    const p2 = Math.round(sup2);
    if (Math.abs(sup2 - p2) > 1e-9) throw new Error(`p2：上确界 ${sup2} 不是整数`);
    if (!isLebesgue(X, cover2, p2)) throw new Error('p2：上确界取不到');
    console.log(`    p2：上确界 ${sup2}，δ = ${p2} 本身是勒贝格数：${isLebesgue(X, cover2, p2)}；δ = ${p2 + 1e-9} 是：${isLebesgue(X, cover2, p2 + 1e-9)}`);

    const r3 = p3Value();
    const exact3 = 2 * Math.sin(Math.PI / 12);
    if (Math.abs(r3.value - exact3) > 1e-6) throw new Error(`p3：数值 ${r3.value} 和 2 sin 15° 对不上`);
    if (!p3Direct(0.517) || p3Direct(0.5185)) throw new Error('p3：逐个开球直接查和距离的算法对不上');
    console.log(`    p3：数值最小 ${r3.value.toFixed(7)}，在角 ${((r3.at * 180) / Math.PI).toFixed(2)}° 取到；2 sin 15° = ${exact3.toFixed(7)}`);
    console.log(`    p3：逐个开球查：δ = 0.517 是勒贝格数 ${p3Direct(0.517)}，δ = 0.5185 是 ${p3Direct(0.5185)}`);
    for (const [label, v] of [
      ['照题面填 0.5176', 0.5176],
      ['弧长 π/6', Math.PI / 6],
      ['重叠段弦长折半 0.5', 0.5],
      ['弧长 π/6 四舍五入 0.5236', 0.5236],
    ] as const)
      console.log(`    p3：${label}，相对差 ${(Math.abs(v - exact3) / exact3).toExponential(2)}`);

    isolatedCheck();
    const p4res = [
      true, // A
      true, // B
      judgeNo(P4_NO.C, 'p4 C'),
      judgeNo(P4_NO.D, 'p4 D'),
      judgeNo(P4_NO.E, 'p4 E'),
    ];
    // B 的 δ = ½：每个 B(n, ½) 都是 {n}
    for (let n = 0; n < 1000; n++)
      for (let m = 0; m < 1000; m++) if (m !== n && Math.abs(m - n) < 0.5) throw new Error('p4 B：开球不是单点');
    const p4 = trueOptions(p4res);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: exact3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
