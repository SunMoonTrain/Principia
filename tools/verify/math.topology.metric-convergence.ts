// 独立验算 math.topology.metric-convergence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.metric-convergence.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, logGrid, supAbs } from './math.analysis._numeric.ts';

const BIG = 1e15;

/** 数列 c(k) 的极限：k 取 10³、10⁴、…、10¹⁵ 和它们各加 1（奇偶两种都看），相邻两级的最大差最后小于 10⁻⁶，取 k = 10¹⁵ 的值。 */
function sequenceLimit(c: (k: number) => number, label: string): number {
  const levels = Array.from({ length: 13 }, (_, i) => [c(10 ** (i + 3)), c(10 ** (i + 3) + 1)]);
  const spread = levels.map((v, i) => (i === 0 ? Infinity : Math.max(...v, ...levels[i - 1]) - Math.min(...v, ...levels[i - 1])));
  const last = spread[spread.length - 1];
  if (!(last < 1e-6)) throw new Error(`${label}：k = 10¹⁵ 附近还在变（${last}）`);
  return levels[levels.length - 1][0];
}

// ---------- p2：哪些点列在给出的度量空间里收敛 ----------

/**
 * 每个选项的空间都经一个等距映射 φ 放进 ℝᵐ（取 d₁ 或 d₂）或函数空间（上确界度量）：
 * φ 保距离，所以点列在原空间里收敛 ⇔ φ(xₙ) 在大空间里收敛、极限又在 φ 的像里（极限唯一）。
 */
interface Option2 {
  name: string;
  /** 大空间里的点：ℝᵐ 的坐标；函数空间的点用 [0, 1] 上取样点处的值表示。 */
  point: (n: number) => number[];
  dist: (p: number[], q: number[]) => number;
  /** 大空间里的点在不在 φ 的像里。 */
  inImage: (p: number[]) => boolean;
}

const d1 = (p: number[], q: number[]): number => p.reduce((s, v, i) => s + Math.abs(v - q[i]), 0);
const d2 = (p: number[], q: number[]): number => Math.sqrt(p.reduce((s, v, i) => s + (v - q[i]) ** 2, 0));
const dSup = (p: number[], q: number[]): number => p.reduce((s, v, i) => Math.max(s, Math.abs(v - q[i])), 0);

/** [0, 1] 上的取样点：2×10⁵ 等分，再在 0 附近按对数加密（√ 在 0 附近最陡）。 */
const unitXs = [...new Set([...grid(0, 1, 200_000), ...logGrid(1e-12, 1, 6000)])].sort((a, b) => a - b);

const options2: Option2[] = [
  {
    name: 'A 单位圆周上的 (cos(1/k), sin(1/k))',
    point: (k) => [Math.cos(1 / k), Math.sin(1 / k)],
    dist: d2,
    inImage: (p) => Math.abs(p[0] ** 2 + p[1] ** 2 - 1) < 1e-12,
  },
  {
    // φ(x) = 2ˣ 把 (ℤ, |2ˣ − 2ʸ|) 等距地放进 ℝ，像是 {2ᵐ : m ∈ ℤ}，都是正数
    name: 'B ℤ 配 |2ˣ − 2ʸ|，xₙ = −n',
    point: (n) => [2 ** -n],
    dist: d1,
    inImage: (p) => p[0] > 0 && Number.isInteger(Math.log2(p[0])),
  },
  {
    // 函数空间：点就是函数在取样点上的值；像集有上界也有下界才在空间里
    name: 'C √(x + 1/n)，上确界度量',
    point: (n) => unitXs.map((x) => Math.sqrt(x + 1 / n)),
    dist: dSup,
    inImage: (p) => p.every(Number.isFinite) && p.reduce((s, v) => Math.max(s, Math.abs(v)), 0) < 1e6,
  },
  {
    name: 'D ℤ ⊂ ℝ 里的 ⌊100/n⌋',
    point: (n) => [Math.floor(100 / n)],
    dist: d1,
    inImage: (p) => Number.isInteger(p[0]),
  },
  {
    name: 'E (ℝ², d₁) 里的 ((−1)ᵏ k/(k+1), 1/k)',
    point: (k) => [(-1) ** k * (k / (k + 1)), 1 / k],
    dist: d1,
    inImage: () => true,
  },
];

/**
 * 收敛的判据：先看大空间里是不是柯西列（m = 10…10⁵ 时 d(x_m, x_{m+1}) 和 d(x_m, x_{2m}) 一路不增、最后小于 10⁻²；
 * 否则不收敛）；是的话取 n = 10¹⁵（函数空间取 10¹²）的项当大空间里的极限 L，核对 d(xₙ, L) 一路变小、最后小于 10⁻²，再看 L 在不在像里。
 */
function converges2(o: Option2, far: number): boolean {
  const ms = [10, 100, 1000, 10_000, 100_000];
  const gaps = ms.map((m) => Math.max(o.dist(o.point(m), o.point(m + 1)), o.dist(o.point(m), o.point(2 * m))));
  const cauchy = gaps.every((v, i) => i === 0 || v <= gaps[i - 1] * 1.0001 + 1e-15) && gaps[gaps.length - 1] < 1e-2;
  if (!cauchy) return false;
  const L = o.point(far);
  if (o.dist(L, o.point(far + 1)) > 1e-6) throw new Error(`p2：${o.name} 在 n = ${far} 处还没收敛`);
  const tail = ms.map((m) => o.dist(o.point(m), L));
  if (!(tail.every((v, i) => i === 0 || v <= tail[i - 1] * 1.0001 + 1e-15) && tail[tail.length - 1] < 1e-2)) {
    throw new Error(`p2：${o.name} 是柯西列，到 L 的距离却不趋于 0`);
  }
  return o.inImage(L);
}

// ---------- p4：[0, 1] 上有界实函数、上确界度量，哪些子集是闭集 ----------

/** 一个具体的函数：取值，以及值和附近不一样的「特殊点」（取样时一定带上）。 */
interface Fn {
  f: (x: number) => number;
  special: number[];
}

/** 检验点列：第 n 项和极限都是具体的函数。 */
interface TestSequence {
  name: string;
  term: (n: number) => Fn;
  limit: Fn;
}

const testSequences: TestSequence[] = [
  { name: '常数 1/n → 0', term: (n) => ({ f: () => 1 / n, special: [] }), limit: { f: () => 0, special: [] } },
  { name: '⌊nx⌋/n → x', term: (n) => ({ f: (x) => Math.floor(n * x) / n, special: [] }), limit: { f: (x) => x, special: [] } },
  {
    // g(0) = 1、其余 g(x) = x，没有零点；fₙ 只在 1/n 处改成 0，d∞(fₙ, g) = 1/n
    name: 'g 在 1/n 处改成 0 → g（g(0) = 1，其余 g(x) = x）',
    term: (n) => ({ f: (x) => (x === 1 / n ? 0 : x === 0 ? 1 : x), special: [0, 1 / n] }),
    limit: { f: (x) => (x === 0 ? 1 : x), special: [0] },
  },
  { name: 'x/n → 0', term: (n) => ({ f: (x) => x / n, special: [] }), limit: { f: () => 0, special: [] } },
  { name: 'x − 1/n → x', term: (n) => ({ f: (x) => x - 1 / n, special: [1 / n] }), limit: { f: (x) => x, special: [] } },
  { name: 'x + sin(2πx)/n → x', term: (n) => ({ f: (x) => x + Math.sin(2 * Math.PI * x) / n, special: [] }), limit: { f: (x) => x, special: [] } },
  { name: '1/2 + (x − 1/2)/n → 1/2', term: (n) => ({ f: (x) => 0.5 + (x - 0.5) / n, special: [] }), limit: { f: () => 0.5, special: [] } },
  { name: 'x² + 1/n → x²', term: (n) => ({ f: (x) => x * x + 1 / n, special: [] }), limit: { f: (x) => x * x, special: [] } },
];

/** 取样点：K 等分，加上特殊点和它们关于 1/2 的对称点（E 要用 f(1 − x)）。 */
function samplePoints(K: number, fn: Fn): number[] {
  return [...new Set([...grid(0, 1, K), ...fn.special, ...fn.special.map((s) => 1 - s)])].sort((a, b) => a - b);
}

/** 五个子集的隶属判断（都在取样点上判；B 看不同取值的个数随取样加密是否不再增加）。 */
const members: ((fn: Fn) => boolean)[] = [
  // A：f(0) = 0
  (fn) => Math.abs(fn.f(0)) < 1e-12,
  // B：只取有限个不同的值
  (fn) => {
    const counts = [1000, 10_000, 100_000].map((K) => new Set(samplePoints(K, fn).map((x) => Math.round(fn.f(x) * 1e12))).size);
    return counts[0] === counts[2];
  },
  // C：处处 f(x) > 0
  (fn) => samplePoints(100_000, fn).every((x) => fn.f(x) > 0),
  // D：至少一点处取值为 0
  (fn) => samplePoints(100_000, fn).some((x) => fn.f(x) === 0),
  // E：f(x) + f(1 − x) = 1
  (fn) => samplePoints(100_000, fn).every((x) => Math.abs(fn.f(x) + fn.f(1 - x) - 1) < 1e-12),
];

/** 检验点列在上确界度量下收敛到它的 limit：n = 10…10⁴ 时 d∞(fₙ, f) 一路不增、最后小于 10⁻²（取样带上两边的特殊点）。 */
function checkUniform(s: TestSequence): void {
  const ds = [10, 100, 1000, 10_000].map((n) => {
    const t = s.term(n);
    const xs = samplePoints(100_000, { f: t.f, special: [...t.special, ...s.limit.special] });
    return xs.reduce((m, x) => Math.max(m, Math.abs(t.f(x) - s.limit.f(x))), 0);
  });
  if (!(ds.every((v, i) => i === 0 || v <= ds[i - 1] * 1.0001 + 1e-15) && ds[ds.length - 1] < 1e-2)) {
    throw new Error(`p4：${s.name} 在上确界度量下不收敛到给的极限`);
  }
}

export const verification: Verification = {
  lesson: 'math.topology.metric-convergence',
  notes: {
    p1: '三个坐标各算 k = 10³…10¹⁵（各加 1 看奇偶两种），相邻两级的最大差一路变小、最后小于 10⁻⁶，取 k = 10¹⁵ 的值，离整数不到 10⁻⁶ 才取整。',
    p2:
      '每个空间经等距映射放进大空间：A 圆周 ⊂ (ℝ², d₂)，B 用 φ(x) = 2ˣ 放进 ℝ（像是 {2ᵐ}，都大于 0），C 函数在 [0, 1] 上的取值（2×10⁵ 等分加对数加密）配上确界距离，' +
      'D ℤ ⊂ ℝ，E 就是 (ℝ², d₁)。先看是不是柯西列（m = 10…10⁵ 时 d(x_m, x_{m+1})、d(x_m, x_{2m}) 一路不增、最后小于 10⁻²），' +
      '是的话取 n = 10¹⁵（C 取 10¹²）的项当极限 L，核对到 L 的距离趋于 0，再看 L 在不在像里：在像里才收敛（等距映射保收敛，极限唯一）。',
    p3:
      '对 n = 1…3000 在 [0, 2] 上 2×10⁴ 等分取样并细找 |fₙ(x) − x| 的上确界 s(n)，找最后一个 s(n) ≥ 1/20 的 n，N 是它加 1；' +
      '再核对 n 从 N 到 3000、以及按对数取到 10⁷ 的 n，s(n) 都小于 1/20。',
    p4:
      '在 8 个检验点列上逐条找反例（先核对它们在上确界度量下收敛到给的极限）：常数 1/n → 0、⌊nx⌋/n → x、' +
      '「g(0) = 1、其余 g(x) = x，fₙ 只在 1/n 处改成 0」→ g、x/n → 0、x − 1/n → x、x + sin(2πx)/n → x、1/2 + (x − 1/2)/n → 1/2、x² + 1/n → x²。' +
      '隶属在取样点（10⁵ 等分加特殊点和对称点）上判，B 看不同取值的个数随取样从 10³ 加密到 10⁵ 是否不变。前 50 项都在子集里、极限却不在的就是反例；没找到反例的算闭集' +
      '（A、E 是逐点的等式，一致收敛推出逐点收敛，取极限保持等式）。',
  },
  compute() {
    // p1
    const coords = [
      (k: number) => (2 * k - 1) / (k + 3),
      (k: number) => (-1) ** k / Math.sqrt(k),
      (k: number) => (1 + 1 / k) ** 2,
    ];
    const p1 = coords.map((c, i) => {
      const L = sequenceLimit(c, `p1 第 ${i + 1} 个坐标`);
      const r = Math.round(L);
      if (Math.abs(L - r) > 1e-6) throw new Error(`p1：第 ${i + 1} 个坐标的极限 ${L} 不是整数`);
      return r === 0 ? 0 : r; // 去掉 −0
    });

    // p2
    const p2: number[] = [];
    options2.forEach((o, i) => {
      if (converges2(o, o.name.startsWith('C') ? 1e12 : BIG)) p2.push(i + 1);
    });

    // p3：fₙ(x) = nx²/(1 + nx)，f(x) = x，[0, 2]
    const xs3 = grid(0, 2, 20_000);
    const s3 = (n: number): number => supAbs((x) => (n * x * x) / (1 + n * x) - x, xs3);
    let lastBad = 0;
    for (let n = 1; n <= 3000; n++) if (s3(n) >= 1 / 20) lastBad = n;
    const N3 = lastBad + 1;
    for (const n of logGrid(N3, 1e7, 200).map(Math.round)) {
      if (!(s3(n) < 1 / 20)) throw new Error(`p3：n = ${n} 时上确界不小于 1/20`);
    }

    // p4
    testSequences.forEach(checkUniform);
    const p4: number[] = [];
    members.forEach((inSet, i) => {
      const counterexample = testSequences.find((s) => {
        for (let n = 1; n <= 50; n++) if (!inSet(s.term(n))) return false;
        return !inSet(s.limit);
      });
      if (!counterexample) p4.push(i + 1);
    });

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: N3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
