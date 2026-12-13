// 独立验算 math.probability.markov-chains 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.markov-chains.ts（另外打印模拟的结果、讲解里例 1、例 2 的数）

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数（BigInt 分子分母） ----

class Frac {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error('分母为 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n < 0n ? -n : n, d);
    this.n = g === 0n ? 0n : n / g;
    this.d = g === 0n ? 1n : d / g;
  }
  add(o: Frac): Frac {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  neg(): Frac {
    return new Frac(-this.n, this.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  isNeg(): boolean {
    return this.n < 0n;
  }
  toNumber(): number {
    return Number(this.n) / Number(this.d);
  }
  toString(): string {
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }
}
function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
/** 十进制小数的字符串转成精确的有理数，如 '0.25' → 1/4。 */
function D(s: string): Frac {
  const [ip, fp = ''] = s.split('.');
  return new Frac(BigInt(ip + fp), 10n ** BigInt(fp.length));
}
const ZERO = new Frac(0n);
const ONE = new Frac(1n);

type Mat = Frac[][]; // m[i][j]：第 i 行第 j 列，本节按列写：第 j 列是从状态 j 出发的去向
type Vec = Frac[];

const mat = (rows: string[][]): Mat => rows.map((r) => r.map(D));
function mulMV(m: Mat, v: Vec): Vec {
  return m.map((row) => row.reduce((s, x, j) => s.add(x.mul(v[j])), ZERO));
}
function mulMM(a: Mat, b: Mat): Mat {
  return a.map((_row, i) => b[0].map((_c, j) => a[i].reduce((s, x, k) => s.add(x.mul(b[k][j])), ZERO)));
}
/** 按本节的定义（按列）：方阵、元素不小于 0、每列之和是 1。 */
function isTransition(m: Mat): boolean {
  const n = m.length;
  if (!m.every((r) => r.length === n)) return false;
  if (m.some((r) => r.some((x) => x.isNeg()))) return false;
  for (let j = 0; j < n; j++) {
    if (!m.reduce((s, r) => s.add(r[j]), ZERO).eq(ONE)) return false;
  }
  return true;
}
/** 从分布 p0 走 n 步：p_{k+1} = M p_k，一步一步乘（不先算 M^n）。 */
function evolve(m: Mat, p0: Vec, n: number): Vec {
  let p = p0;
  for (let k = 0; k < n; k++) p = mulMV(m, p);
  return p;
}

// ---- 模拟：按转移概率一步步抽样，数频率 ----
// 线性同余发生器，种子固定，结果可复现。

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function sampleFrom(dist: number[], u: number): number {
  let acc = 0;
  for (let i = 0; i < dist.length; i++) {
    acc += dist[i];
    if (u < acc) return i;
  }
  return dist.length - 1;
}
/** 起点按 p0 抽，再走 n 步，返回落在 target 的频率。 */
function simulate(m: Mat, p0: Vec, n: number, target: number, trials: number, seed: number): number {
  const rng = makeRng(seed);
  const cols = m[0].map((_c, j) => m.map((r) => r[j].toNumber()));
  const start = p0.map((x) => x.toNumber());
  let hit = 0;
  for (let t = 0; t < trials; t++) {
    let s = sampleFrom(start, rng());
    for (let k = 0; k < n; k++) s = sampleFrom(cols[s], rng());
    if (s === target) hit++;
  }
  return hit / trials;
}

// ---- 各题的矩阵（都按题意自己排，第 j 列是从 j 出发） ----

// p1：状态 1 = 用 A 牌，2 = 用 B 牌。A → A 0.8，B → A 0.25。
const M1 = mat([
  ['0.8', '0.25'],
  ['0.2', '0.75'],
]);
const P1_0 = [D('0.4'), D('0.6')];

// p2：五个选项。C、E 是「对任何转移矩阵 M 都成立吗」，在一组检验矩阵上找反例。
const P2_A = mat([
  ['0.5', '0.5'],
  ['0.3', '0.7'],
]);
const P2_B = mat([
  ['0.5', '0.2', '1'],
  ['0.5', '0.8', '0'],
]);
/** 高斯-约当消元求逆（有理数精确）；不可逆返回 null。 */
function inverse(m: Mat): Mat | null {
  const n = m.length;
  const a = m.map((r, i) => [...r, ...r.map((_x, j) => (i === j ? ONE : ZERO))]);
  for (let c = 0; c < n; c++) {
    const p = a.findIndex((r, i) => i >= c && !r[c].eq(ZERO));
    if (p < 0) return null;
    [a[c], a[p]] = [a[p], a[c]];
    const inv = ONE.div(a[c][c]);
    a[c] = a[c].map((x) => x.mul(inv));
    for (let i = 0; i < n; i++) {
      if (i === c || a[i][c].eq(ZERO)) continue;
      const f = a[i][c];
      a[i] = a[i].map((x, j) => x.add(f.mul(a[c][j]).neg()));
    }
  }
  return a.map((r) => r.slice(n));
}
const P2_D = mat([
  ['1', '0.5'],
  ['0', '0.5'],
]);
/** 检验用的转移矩阵：2 阶、3 阶各若干个，元素取 0.1 的倍数，含单位矩阵、双随机矩阵和一般的。 */
function testMatrices(): Mat[] {
  const out: Mat[] = [];
  const tenths = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  for (const a of tenths) for (const b of tenths) out.push([[new Frac(BigInt(a), 10n), new Frac(BigInt(b), 10n)], [new Frac(BigInt(10 - a), 10n), new Frac(BigInt(10 - b), 10n)]]);
  out.push(
    mat([
      ['0.6', '0.2', '0.3'],
      ['0.3', '0.7', '0.2'],
      ['0.1', '0.1', '0.5'],
    ]),
    mat([
      ['0', '0.5', '1'],
      ['0.5', '0', '0'],
      ['0.5', '0.5', '0'],
    ]),
    mat([
      ['1', '0', '0'],
      ['0', '1', '0'],
      ['0', '0', '1'],
    ]),
  );
  return out;
}
function p2Judge(): { holds: boolean[]; counter: (string | undefined)[]; checked: number } {
  const tests = testMatrices();
  if (!tests.every(isTransition)) throw new Error('p2 检验矩阵本身不是转移矩阵');
  let cCounter: string | undefined;
  let eCounter: string | undefined;
  let invertible = 0;
  for (const m of tests) {
    const inv = inverse(m);
    if (inv) {
      invertible++;
      // 核对确实是逆
      const prod = mulMM(m, inv);
      if (!prod.every((r, i) => r.every((x, j) => x.eq(i === j ? ONE : ZERO)))) throw new Error('求逆出错');
      if (!cCounter && !isTransition(inv)) cCounter = `${JSON.stringify(m.map((r) => r.map(String)))} 的逆 ${JSON.stringify(inv.map((r) => r.map(String)))}`;
    }
    if (!eCounter && !isTransition(mulMM(m, m))) eCounter = JSON.stringify(m.map((r) => r.map(String)));
  }
  if (invertible === 0) throw new Error('没有可逆的检验矩阵');
  const holds = [isTransition(P2_A), isTransition(P2_B), !cCounter, isTransition(P2_D), !eCounter];
  return { holds, counter: [undefined, undefined, cCounter, undefined, eCounter], checked: tests.length };
}

// p3：状态 1 = 正常，2 = 故障。正常 → 故障 0.1，故障 → 正常（修好）0.6。今天正常，走 3 步。
const M3 = mat([
  ['0.9', '0.6'],
  ['0.1', '0.4'],
]);
const P3_0 = [ONE, ZERO];

// p4：状态 1 = 普通，2 = 银卡，3 = 金卡，矩阵照题面（第 j 列是从 j 出发）。今年 (0.7, 0.2, 0.1)，走 2 步。
const M4 = mat([
  ['0.8', '0.25', '0.1'],
  ['0.15', '0.65', '0.2'],
  ['0.05', '0.1', '0.7'],
]);
const P4_0 = [D('0.7'), D('0.2'), D('0.1')];
/** 枚举全部 27 条路径 (x0, x1, x2)，路径概率 = p0[x0]·M[x1][x0]·M[x2][x1]；返回 P(X0 = 普通 | X2 = 金卡)，按条件概率的定义直接相除。 */
function p4Posterior(): Frac {
  let both = ZERO;
  let gold2 = ZERO;
  for (let x0 = 0; x0 < 3; x0++)
    for (let x1 = 0; x1 < 3; x1++)
      for (let x2 = 0; x2 < 3; x2++) {
        const pr = P4_0[x0].mul(M4[x1][x0]).mul(M4[x2][x1]);
        if (x2 !== 2) continue;
        gold2 = gold2.add(pr);
        if (x0 === 0) both = both.add(pr);
      }
  return both.div(gold2);
}
/** 模拟：按 p0 抽今年的等级，走两步；在两年后是金卡的人里数今年是普通的比例。 */
function p4Simulate(trials: number, seed: number): number {
  const rng = makeRng(seed);
  const cols = M4[0].map((_c, j) => M4.map((r) => r[j].toNumber()));
  const start = P4_0.map((x) => x.toNumber());
  let gold = 0;
  let fromOrdinary = 0;
  for (let t = 0; t < trials; t++) {
    const s0 = sampleFrom(start, rng());
    const s2 = sampleFrom(cols[sampleFrom(cols[s0], rng())], rng());
    if (s2 === 2) {
      gold++;
      if (s0 === 0) fromOrdinary++;
    }
  }
  return fromOrdinary / gold;
}

// ---- 讲解里的例题（不进比对，单独运行时打印） ----
const M_VOWEL_ROUNDED = mat([
  ['0.13', '0.66'],
  ['0.87', '0.34'],
]);
const M_VOWEL_RAW = mat([
  ['0.128', '0.663'],
  ['0.872', '0.337'],
]);
const M_BIKE = mat([
  ['0.6', '0.2', '0.3'],
  ['0.3', '0.7', '0.2'],
  ['0.1', '0.1', '0.5'],
]);

export const verification: Verification = {
  lesson: 'math.probability.markov-chains',
  notes: {
    p1: '状态 A、B，自己按题意排出按列的转移矩阵 ((0.8, 0.25), (0.2, 0.75))，p0 = (0.4, 0.6)，乘一次，有理数精确；另按转移概率逐人抽样 20 万次核对。',
    p2:
      'A、B、D 直接按定义（方阵、元素不小于 0、每列之和是 1）判：A 列和 0.8、1.2，B 是 2×3 不是方阵；C、E 在 124 个检验用的转移矩阵上找反例（2 阶的 ((a, b), (1−a, 1−b))，a、b 取 0, 0.1, …, 1，' +
      '加例 2 的矩阵、一个 3 阶的一般矩阵和 3 阶单位矩阵）：可逆的逐个用高斯-约当消元精确求逆（乘回去核对是单位矩阵），逆矩阵列和仍是 1，可多数有负元素（如 ((0.8, 0.4), (0.2, 0.6)) 的逆是 ((1.5, −1), (−0.5, 2))），单位矩阵、置换矩阵的逆仍是转移矩阵，所以「不一定」；平方都是（列和：1ᵀM² = 1ᵀM = 1ᵀ）。',
    p3: '状态正常、故障，按列的矩阵 ((0.9, 0.6), (0.1, 0.4))，从 (1, 0) 一步一步乘三次，有理数精确；另抽样 20 万条路径核对。',
    p4:
      '矩阵照题面，p0 = (0.7, 0.2, 0.1)，不用 M² 和贝叶斯公式：枚举全部 27 条两步的路径，路径概率 = 起点概率 × 两步转移概率，' +
      '按条件概率的定义算 P(今年普通且两年后金卡) / P(两年后金卡)，有理数精确；另抽样 20 万人，在两年后是金卡的人里数今年是普通的比例核对。',
  },
  compute() {
    if (![M1, M3, M4].every(isTransition)) throw new Error('题面的矩阵不是转移矩阵');
    const p1 = evolve(M1, P1_0, 1)[0];
    const j2 = p2Judge();
    const p2 = j2.holds.flatMap((h, i) => (h ? [i + 1] : []));
    const p3 = evolve(M3, P3_0, 3)[0];
    const p4 = p4Posterior();
    return {
      p1: { type: 'number', value: p1.toNumber() },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3.toNumber() },
      p4: { type: 'number', value: p4.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const N = 200000;
  console.log(`p1 精确 ${evolve(M1, P1_0, 1)[0]}，模拟 ${simulate(M1, P1_0, 1, 0, N, 11).toFixed(4)}`);
  const j2 = p2Judge();
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => console.log(`p2 ${l}：${j2.holds[i] ? '是' : '不是'}${j2.counter[i] ? `，反例 ${j2.counter[i]}` : ''}`));
  console.log(`p3 精确 ${evolve(M3, P3_0, 3)[0]}（第 1、2 天 ${evolve(M3, P3_0, 1)[0]}、${evolve(M3, P3_0, 2)[0]}），模拟 ${simulate(M3, P3_0, 3, 0, N, 12).toFixed(4)}`);
  const p4all = [1, 2].map((n) => evolve(M4, P4_0, n).map(String).join(', '));
  console.log(`p4 一年后 (${p4all[0]})，两年后 (${p4all[1]})；P(今年普通 | 两年后金卡) = ${p4Posterior()}，模拟 ${p4Simulate(N, 13).toFixed(4)}`);
  // 例 1
  for (const [name, m] of [['取两位的 M', M_VOWEL_ROUNDED], ['0.128、0.663 的 M', M_VOWEL_RAW]] as const) {
    const m2 = mulMM(m, m);
    console.log(`例 1（${name}）：M² = ${m2.map((r) => r.map((x) => x.toNumber().toFixed(5)).join(' ')).join(' / ')}`);
  }
  console.log(`例 1 模拟（取两位）：元音起 ${simulate(M_VOWEL_ROUNDED, [ONE, ZERO], 2, 0, N, 14).toFixed(4)}，辅音起 ${simulate(M_VOWEL_ROUNDED, [ZERO, ONE], 2, 0, N, 15).toFixed(4)}`);
  // 例 2
  const b1 = evolve(M_BIKE, [ONE, ZERO, ZERO], 1);
  const b2 = evolve(M_BIKE, [ONE, ZERO, ZERO], 2);
  console.log(`例 2：明天 (${b1.map(String).join(', ')})，后天 (${b2.map((x) => x.toNumber()).join(', ')})，后天在站 1 模拟 ${simulate(M_BIKE, [ONE, ZERO, ZERO], 2, 0, N, 16).toFixed(4)}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
