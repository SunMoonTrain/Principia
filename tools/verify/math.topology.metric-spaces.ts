// 独立验算 math.topology.metric-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.metric-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1：巴黎星形铁路，由城与城之间的路程倒推到巴黎的路程 ----
// 题面给的数（千米）。各条干线只在巴黎碰头，四座城都在干线上、都不是巴黎。

const P1 = { lyonLille: 762, lyonStras: 1013, lilleStras: 753, lyonMars: 352, strasMars: 1365 };

interface Stop {
  line: number;
  toParis: number;
}

/** 照定义：同一条干线上相减，不同的干线上相加。 */
function rail(a: Stop, b: Stop): number {
  return a.line === b.line ? Math.abs(a.toParis - b.toParis) : a.toParis + b.toParis;
}

/** 到 a 的路程恰好是 dist 的所有可能位置（到巴黎的路程是正数）。干线编号 0 到 3，不多于四座城，够用。 */
function placesAt(a: Stop, dist: number): Stop[] {
  const out: Stop[] = [];
  for (let line = 0; line < 4; line++) {
    const kms = line === a.line ? [a.toParis - dist, a.toParis + dist] : [dist - a.toParis];
    for (const toParis of kms) if (toParis > 0) out.push({ line, toParis });
  }
  return out;
}

/** 办法一：谁和谁同线、各在哪里都不假定，全部试遍。里昂放在 0 号干线，到巴黎的路程取半千米的倍数。返回所有合表的 (里昂到巴黎, 马赛到里尔)。 */
function p1BySearch(): string[] {
  const found = new Set<string>();
  for (let h = 1; h <= 6000; h++) {
    const lyon: Stop = { line: 0, toParis: h / 2 };
    for (const lille of placesAt(lyon, P1.lyonLille))
      for (const stras of placesAt(lyon, P1.lyonStras)) {
        if (rail(lille, stras) !== P1.lilleStras) continue;
        for (const mars of placesAt(lyon, P1.lyonMars)) if (rail(mars, stras) === P1.strasMars) found.add(`${lyon.toParis},${rail(mars, lille)}`);
      }
  }
  return [...found];
}

/** 办法二：三角不等式。三个距离都不取等号，巴黎就是三条路的交点；马赛、里昂、斯特拉斯堡取等号，里昂就在路上。 */
function p1ByTriangle(): number[] {
  const { lyonLille: x, lyonStras: y, lilleStras: z, lyonMars: m } = P1;
  if (!(x + y > z && x + z > y && y + z > x)) throw new Error('p1：三座城里有两座同线');
  if (m + y !== P1.strasMars) throw new Error('p1：里昂不在马赛去斯特拉斯堡的路上');
  return [(x + y - z) / 2, m + x];
}

// ---- p3：ℝⁿ 上的三种度量 ----

function d1(x: number[], y: number[]): number {
  return x.reduce((s, xi, i) => s + Math.abs(xi - y[i]), 0);
}

function d2(x: number[], y: number[]): number {
  return Math.sqrt(x.reduce((s, xi, i) => s + (xi - y[i]) ** 2, 0));
}

function dInf(x: number[], y: number[]): number {
  return Math.max(...x.map((xi, i) => Math.abs(xi - y[i])));
}

// ---- p2：ℝ 上的候选函数，在一组检验点上逐条查三条公理 ----

type Candidate = (x: number, y: number) => number;

/** 选项 E：d(x,x)=0，0<|x−y|<1 时取 1，|x−y|≥1 时取 3。 */
function optionE(x: number, y: number): number {
  const t = Math.abs(x - y);
  if (t === 0) return 0;
  return t < 1 ? 1 : 3;
}

const P2_OPTIONS: Candidate[] = [
  (x, y) => Math.sqrt(Math.abs(x - y)), // A
  (x, y) => Math.abs(x ** 3 - y ** 3), // B
  (x, y) => Math.abs(x - 2 * y), // C
  (x, y) => Math.abs(x * x - y * y), // D
  optionE, // E
];

/** 检验点：−4 到 4 步长 1/8（二进制精确），再加几个无理数和小数。 */
function testPoints(): number[] {
  const pts: number[] = [];
  for (let k = -32; k <= 32; k++) pts.push(k / 8);
  pts.push(Math.SQRT2, -Math.SQRT2, Math.PI, -Math.E, 0.3, -0.7, 1e-3, 2.5e3, -1e3);
  return pts;
}

interface AxiomReport {
  ok: boolean;
  /** 第一个违反公理的例子，没有则为空。 */
  witness: string;
}

function checkMetric(d: Candidate, pts: number[]): AxiomReport {
  for (const x of pts) {
    if (d(x, x) !== 0) return { ok: false, witness: `d(${x}, ${x}) = ${d(x, x)} ≠ 0` };
  }
  for (const x of pts)
    for (const y of pts) {
      const v = d(x, y);
      if (!(v >= 0)) return { ok: false, witness: `d(${x}, ${y}) = ${v} < 0` };
      if (x !== y && v === 0) return { ok: false, witness: `d(${x}, ${y}) = 0 而 ${x} ≠ ${y}` };
      if (Math.abs(v - d(y, x)) > 1e-12 * (1 + Math.abs(v))) return { ok: false, witness: `d(${x}, ${y}) = ${v} ≠ d(${y}, ${x}) = ${d(y, x)}` };
    }
  for (const x of pts)
    for (const y of pts)
      for (const z of pts) {
        const lhs = d(x, z);
        const rhs = d(x, y) + d(y, z);
        // 浮点舍入的余量：B 的 y 在 x、z 之间时三角不等式取等号
        if (lhs > rhs + 1e-9 * (1 + Math.abs(rhs))) return { ok: false, witness: `d(${x}, ${z}) = ${lhs} > d(${x}, ${y}) + d(${y}, ${z}) = ${rhs}` };
      }
  return { ok: true, witness: '' };
}

export const verification: Verification = {
  lesson: 'math.topology.metric-spaces',
  notes: {
    p1:
      '办法一：不假定谁和谁同线，里昂到巴黎的路程取 0.5 到 3000 千米里每个半千米的倍数，另三座城由到里昂的路程列出所有可能的位置，留下和表里五个数全合的，只剩一组。' +
      '办法二：里昂、里尔、斯特拉斯堡之间三角不等式都不取等号，巴黎是三条路的交点，(762 + 1013 − 753)/2 = 511；1365 = 352 + 1013 取等号，里昂在路上，马赛到里尔 352 + 762 = 1114。',
    p2:
      '在检验点集（−4 到 4 步长 1/8 共 65 个二进制精确的数，加 ±√2、π、−e、0.3、−0.7、10⁻³、2500、−1000）上，' +
      '对每个候选函数逐个查 d(x,x)=0、x≠y 时 d(x,y)>0、对称、全部有序三元组的三角不等式（浮点余量 10⁻⁹）。' +
      'A、B 全部通过，理由：A 由 √(a+b) ≤ √a + √b；B 是 |u − v| 在单射 x ↦ x³ 下的拉回。' +
      '反例：C 的 d(1,1) = 1 ≠ 0，也不对称（d(0,1) = 2，d(1,0) = 1）；D 的 d(1,−1) = 0；E 取 x = 0、y = 0.75、z = 1.5，d(x,z) = 3 > 1 + 1。',
    p3:
      '用整数精确判断：d₁ 是 2(|a|+|b|) < 5，d₂ 是 4(a²+b²) < 25，d_∞ 是 2·max(|a|,|b|) < 5，在 −5 ≤ a, b ≤ 5 里逐个数格点。' +
      '手算核对：d₁ 是 |a|+|b| ≤ 2，1 + 4 + 8 = 13 个；d₂ 是 a²+b² ≤ 6，a = 0、±1、±2 各 5、5、3 个，5 + 10 + 6 = 21 个；d_∞ 是 5×5 = 25 个。',
    p4:
      'h(x) = f(x) − g(x) = (3x − 1)/(1 + x) = 3 − 4/(1 + x)，x ≥ 0 时严格增，h(0) = −1，x → +∞ 时趋于 3 但取不到，所以 |h| 的上确界是 max(1, 3) = 3。' +
      '数值核对：在 [0, 10¹²] 上按对数取 2×10⁵ 个点，|h| 都小于 3，最大的离 3 不到 10⁻¹¹；h 在取样点上单调增；f、g 的像集分别在 [0, 3)、(0, 1] 里。',
  },
  compute() {
    // ---- p1 ----
    const p1 = p1ByTriangle();
    const all = p1BySearch();
    console.log(`    p1 合表的（里昂到巴黎, 马赛到里尔）：${all.join('；')}`);
    if (all.length !== 1 || all[0] !== p1.join(',')) throw new Error('p1：两种办法不一致，或者答案不唯一');

    // ---- p2 ----
    const pts = testPoints();
    const reports = P2_OPTIONS.map((d) => checkMetric(d, pts));
    // notes 里写的反例要真的起作用
    if (P2_OPTIONS[2](1, 1) !== 1 || P2_OPTIONS[2](0, 1) !== 2 || P2_OPTIONS[2](1, 0) !== 1) throw new Error('p2：C 的反例不对');
    if (P2_OPTIONS[3](1, -1) !== 0) throw new Error('p2：D 的反例不对');
    if (!(optionE(0, 1.5) > optionE(0, 0.75) + optionE(0.75, 1.5))) throw new Error('p2：E 的反例不对');
    for (const [i, r] of reports.entries()) console.log(`    p2 选项 ${'ABCDE'[i]}：${r.ok ? '三条公理在检验点上都成立' : '不是度量，' + r.witness}`);
    const p2 = trueOptions(reports.map((r) => r.ok));

    // ---- p3 ----
    let c1 = 0;
    let c2 = 0;
    let cInf = 0;
    for (let a = -5; a <= 5; a++)
      for (let b = -5; b <= 5; b++) {
        if (2 * (Math.abs(a) + Math.abs(b)) < 5) c1++;
        if (4 * (a * a + b * b) < 25) c2++;
        if (2 * Math.max(Math.abs(a), Math.abs(b)) < 5) cInf++;
      }
    // 浮点距离再数一遍，和整数判断一致
    let f1 = 0;
    let f2 = 0;
    let fInf = 0;
    for (let a = -5; a <= 5; a++)
      for (let b = -5; b <= 5; b++) {
        if (d1([a, b], [0, 0]) < 2.5) f1++;
        if (d2([a, b], [0, 0]) < 2.5) f2++;
        if (dInf([a, b], [0, 0]) < 2.5) fInf++;
      }
    if (f1 !== c1 || f2 !== c2 || fInf !== cInf) throw new Error('p3：两种数法不一致');
    const p3 = [c1, c2, cInf];

    // ---- p4 ----
    const f4 = (x: number): number => (3 * x) / (1 + x);
    const g4 = (x: number): number => 1 / (1 + x);
    const h4 = (x: number): number => f4(x) - g4(x);
    const xs: number[] = [0];
    const N = 200_000;
    for (let k = 0; k <= N; k++) xs.push(10 ** (-6 + (18 * k) / N)); // 10⁻⁶ 到 10¹²
    let supAbs = 0;
    let prev = -Infinity;
    let fMin = Infinity;
    let fMax = -Infinity;
    let gMin = Infinity;
    let gMax = -Infinity;
    for (const x of xs) {
      const v = h4(x);
      if (v < prev - 1e-15) throw new Error(`p4：h 在 x = ${x} 处不增`);
      prev = v;
      supAbs = Math.max(supAbs, Math.abs(v));
      fMin = Math.min(fMin, f4(x));
      fMax = Math.max(fMax, f4(x));
      gMin = Math.min(gMin, g4(x));
      gMax = Math.max(gMax, g4(x));
    }
    if (!(supAbs < 3 && 3 - supAbs < 1e-11)) throw new Error(`p4：取样得到的上确界 ${supAbs} 和 3 对不上`);
    if (fMin < 0 || fMax >= 3 || gMin <= 0 || gMax > 1) throw new Error('p4：f、g 的像集超出预期的界');
    if (Math.abs(h4(0)) !== 1) throw new Error('p4：|h(0)| 不是 1');
    const p4 = Math.round(supAbs); // 上确界是极限 3，取样只从下面逼近，取整得 3

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
