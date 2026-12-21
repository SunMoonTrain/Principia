// 独立验算 math.probability.stationary-distributions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.stationary-distributions.ts
// （另外打印模拟的结果、讲解和例题里的数、第 6 题马的邻格数、第 7 题艾伦菲斯特罐的数）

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
  sub(o: Frac): Frac {
    return this.add(o.neg());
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
  isZero(): boolean {
    return this.n === 0n;
  }
  isPos(): boolean {
    return this.n > 0n;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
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
/** 十进制小数的字符串转成精确的有理数，如 '0.25' → 1/4；也收 'a/b'。 */
function D(s: string): Frac {
  if (s.includes('/')) {
    const [a, b] = s.split('/');
    return new Frac(BigInt(a), BigInt(b));
  }
  const neg = s.startsWith('-');
  const t = neg ? s.slice(1) : s;
  const [ip, fp = ''] = t.split('.');
  const f = new Frac(BigInt(ip + fp), 10n ** BigInt(fp.length));
  return neg ? f.neg() : f;
}
const ZERO = new Frac(0n);
const ONE = new Frac(1n);

type Mat = Frac[][]; // m[i][j]：第 i 行第 j 列；第 j 列是从状态 j 出发的去向（列和为 1）
type Vec = Frac[];

const mat = (rows: string[][]): Mat => rows.map((r) => r.map(D));
function mulMV(m: Mat, v: Vec): Vec {
  return m.map((row) => row.reduce((s, x, j) => s.add(x.mul(v[j])), ZERO));
}
function mulMM(a: Mat, b: Mat): Mat {
  return a.map((_r, i) => b[0].map((_c, j) => a[i].reduce((s, x, k) => s.add(x.mul(b[k][j])), ZERO)));
}
function isTransition(m: Mat): boolean {
  const n = m.length;
  if (!m.every((r) => r.length === n)) return false;
  if (m.some((r) => r.some((x) => x.n < 0n))) return false;
  for (let j = 0; j < n; j++) if (!m.reduce((s, r) => s.add(r[j]), ZERO).eq(ONE)) return false;
  return true;
}
function allPositive(m: Mat): boolean {
  return m.every((r) => r.every((x) => x.isPos()));
}
/** 按定义判正则：某个 M^k 元素全为正。只看零与非零的样式，样式会循环，k 取到 (m−1)²+1（维兰特界）就够。 */
function isRegular(m: Mat): boolean {
  const n = m.length;
  let p = m;
  for (let k = 1; k <= (n - 1) * (n - 1) + 1; k++) {
    if (allPositive(p)) return true;
    p = mulMM(p, m);
  }
  return false;
}
/**
 * 平稳分布的全体：解 (M − I)π = 0 的零空间（有理数高斯消元），再看非负、和为 1 的解。
 * 返回零空间的一组基；用来判「唯一」「有几个」。
 */
function nullSpace(a: Mat): Vec[] {
  const rows = a.map((r) => [...r]);
  const n = rows[0].length;
  const pivots: number[] = [];
  let r = 0;
  for (let c = 0; c < n && r < rows.length; c++) {
    const p = rows.findIndex((row, i) => i >= r && !row[c].isZero());
    if (p < 0) continue;
    [rows[r], rows[p]] = [rows[p], rows[r]];
    const inv = ONE.div(rows[r][c]);
    rows[r] = rows[r].map((x) => x.mul(inv));
    for (let i = 0; i < rows.length; i++) {
      if (i === r || rows[i][c].isZero()) continue;
      const f = rows[i][c];
      rows[i] = rows[i].map((x, j) => x.sub(f.mul(rows[r][j])));
    }
    pivots.push(c);
    r++;
  }
  const free = [...Array(n).keys()].filter((c) => !pivots.includes(c));
  return free.map((fc) => {
    const v: Vec = Array.from({ length: n }, () => ZERO);
    v[fc] = ONE;
    pivots.forEach((pc, i) => (v[pc] = rows[i][fc].neg()));
    return v;
  });
}
function minusI(m: Mat): Mat {
  return m.map((r, i) => r.map((x, j) => (i === j ? x.sub(ONE) : x)));
}
/** 零空间是一维时，返回唯一的平稳分布（基向量除以分量之和，并核对非负）。 */
function uniqueStationary(m: Mat): Vec {
  const ns = nullSpace(minusI(m));
  if (ns.length !== 1) throw new Error(`平稳分布不唯一：零空间 ${ns.length} 维`);
  const s = ns[0].reduce((t, x) => t.add(x), ZERO);
  const pi = ns[0].map((x) => x.div(s));
  if (pi.some((x) => x.n < 0n)) throw new Error('解有负分量');
  const back = mulMV(m, pi);
  if (!back.every((x, i) => x.eq(pi[i]))) throw new Error('代回不成立');
  return pi;
}
function evolve(m: Mat, p0: Vec, n: number): Vec {
  let p = p0;
  for (let k = 0; k < n; k++) p = mulMV(m, p);
  return p;
}
function evolveNum(m: number[][], p0: number[], n: number): number[] {
  let p = p0;
  for (let k = 0; k < n; k++) p = m.map((row) => row.reduce((s, x, j) => s + x * p[j], 0));
  return p;
}
const num = (m: Mat) => m.map((r) => r.map((x) => x.toNumber()));

// ---- 模拟 ----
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

// ---- p1：出租车两区。状态 1 = 河东，2 = 河西；状态是「这一单在哪一区上车」。----
// 河东上车：0.4 去河西（下一单在河西接），0.6 留河东；河西上车：0.1 去河东，0.9 留河西。
const M1 = mat([
  ['0.6', '0.1'],
  ['0.4', '0.9'],
]);
const CROSS1 = [D('0.4'), D('0.1')]; // 这一单在 j 区上车时，过河的概率
/** 第 n 单过河的概率 = Σ_j P(第 n 单在 j 区上车)·过河概率；用很大的 n 直接迭代（不用平稳分布的公式）。 */
function p1ByIteration(n: number): number {
  const pn = evolveNum(num(M1), [1, 0], n);
  return pn[0] * CROSS1[0].toNumber() + pn[1] * CROSS1[1].toNumber();
}
/** 模拟一辆车跑 200 万单，数过河的单所占的比例（先跑 1000 单热身）。 */
function p1Simulate(trips: number, seed: number): number {
  const rng = makeRng(seed);
  let zone = 0;
  let cross = 0;
  for (let t = 0; t < trips + 1000; t++) {
    const crosses = rng() < (zone === 0 ? 0.4 : 0.1);
    if (t >= 1000 && crosses) cross++;
    if (crosses) zone = 1 - zone;
  }
  return cross / trips;
}

// ---- p2：五个选项，各在检验矩阵上判 ----
/** 2 阶、3 阶的检验转移矩阵：元素取 0.5 的倍数的全部 3 阶、0.1 的倍数的全部 2 阶。 */
function testMatrices(): Mat[] {
  const out: Mat[] = [];
  for (let a = 0; a <= 10; a++)
    for (let b = 0; b <= 10; b++)
      out.push([
        [new Frac(BigInt(a), 10n), new Frac(BigInt(b), 10n)],
        [new Frac(BigInt(10 - a), 10n), new Frac(BigInt(10 - b), 10n)],
      ]);
  const cols: Frac[][] = [];
  for (let x = 0; x <= 2; x++) for (let y = 0; y <= 2 - x; y++) cols.push([new Frac(BigInt(x), 2n), new Frac(BigInt(y), 2n), new Frac(BigInt(2 - x - y), 2n)]);
  for (const c0 of cols) for (const c1 of cols) for (const c2 of cols) out.push([0, 1, 2].map((i) => [c0[i], c1[i], c2[i]]));
  return out;
}
interface P2Result {
  holds: boolean[];
  notes: string[];
  checked: number;
}
function p2Judge(): P2Result {
  const tests = testMatrices();
  if (!tests.every(isTransition)) throw new Error('检验矩阵不是转移矩阵');
  const notes = ['', '', '', '', ''];
  const holds = [true, true, true, true, true];
  const fmt = (m: Mat) => JSON.stringify(m.map((r) => r.map(String)));
  for (const m of tests) {
    const m2 = mulMM(m, m);
    const m3 = mulMM(m2, m);
    // A：M² 全正 ⇒ M³ 全正
    if (allPositive(m2) && !allPositive(m3)) {
      holds[0] = false;
      notes[0] ||= `反例 ${fmt(m)}`;
    }
    const reg = isRegular(m);
    // B：正则 ⇒ 平稳分布每个分量都大于 0
    if (reg) {
      const pi = uniqueStationary(m);
      if (!pi.every((x) => x.isPos())) {
        holds[1] = false;
        notes[1] ||= `反例 ${fmt(m)}`;
      }
    }
    // C：M 有 0 元 ⇒ 不正则
    if (m.some((r) => r.some((x) => x.isZero())) && reg) {
      holds[2] = false;
      notes[2] ||= `反例 ${fmt(m)}（M² = ${fmt(m2)}）`;
    }
    // D：从任何 p0 出发 p_n 都趋于同一个分布 ⇒ 正则。
    // 「都趋于同一个」等价于 M^n 的各列趋于同一个向量；数值上取 n = 2000 看各列是否一致（再用精确的平稳分布核对）。
    const big = (() => {
      let p = num(m);
      for (let k = 0; k < 11; k++) p = p.map((_r, i) => p[0].map((_c, j) => p[i].reduce((s, x, l) => s + x * p[l][j], 0))); // 平方 11 次：M^2048
      return p;
    })();
    const colsSame = big.every((r) => r.every((x) => Math.abs(x - r[0]) < 1e-9));
    if (colsSame && !reg) {
      holds[3] = false;
      notes[3] ||= `反例 ${fmt(m)}：M^2048 各列都是 (${big.map((r) => r[0].toFixed(6)).join(', ')})，可它不是正则的`;
    }
    // E：两个不同的平稳分布的中点不是平稳分布。零空间至少二维时，取两个不同的平稳分布直接验证中点。
    const ns = nullSpace(minusI(m));
    if (ns.length >= 2) {
      // 找两个非负的基向量组合：检验矩阵里这样的情形多是有吸收态或几块，逐个试单位向量方向的非负解
      const dists = ns
        .map((v) => {
          const s = v.reduce((t, x) => t.add(x), ZERO);
          return s.isZero() ? null : v.map((x) => x.div(s));
        })
        .filter((v): v is Vec => v !== null && v.every((x) => x.n >= 0n));
      if (dists.length >= 2) {
        const mid = dists[0].map((x, i) => x.add(dists[1][i]).mul(new Frac(1n, 2n)));
        const stays = mulMV(m, mid).every((x, i) => x.eq(mid[i]));
        if (stays) {
          holds[4] = false;
          notes[4] ||= `反例 ${fmt(m)}：(${dists[0].map(String).join(', ')}) 与 (${dists[1].map(String).join(', ')}) 的中点 (${mid.map(String).join(', ')}) 仍平稳`;
        }
      }
    }
  }
  if (holds[0]) notes[0] = '检验矩阵里没有反例；证明：M³ = M²·M，(M²M)_ij = Σ_l (M²)_il m_lj，M 的第 j 列和为 1，必有 m_lj > 0';
  if (holds[1]) notes[1] = '检验矩阵里没有反例；证明：π = M^k π，π_i = Σ_j (M^k)_ij π_j ≥ δ·Σ_j π_j = δ > 0';
  return { holds, notes, checked: tests.length };
}

// ---- p3：三个单车站，矩阵照题面 ----
const M3 = mat([
  ['0.6', '0.2', '0.3'],
  ['0.3', '0.7', '0.2'],
  ['0.1', '0.1', '0.5'],
]);

// ---- p4：状态 1 会走，2、3 吸收。矩阵照题面，p0 = (0.5, 0.2, 0.3) ----
const M4 = mat([
  ['0.4', '0', '0'],
  ['0.45', '1', '0'],
  ['0.15', '0', '1'],
]);
const P4_0 = [D('0.5'), D('0.2'), D('0.3')];
/** 不用几何级数：直接枚举「在状态 1 待了 t 步后在第 t+1 步去 2」的概率并累加到很大的 t，看收敛到的值；另迭代 p_n。 */
function p4ByPaths(T: number): number {
  let s = 0.2; // 一开始就在 2
  for (let t = 0; t < T; t++) s += 0.5 * Math.pow(0.4, t) * 0.45;
  return s;
}

// ---- 讲解、例题里的数（不进比对） ----
const M_VOWEL = mat([
  ['0.13', '0.66'],
  ['0.87', '0.34'],
]);
const M_VOWEL_RAW = mat([
  ['0.128', '0.663'],
  ['0.872', '0.337'],
]);
const M_WEB = mat([
  ['0', '1', '0', '0'],
  ['1/2', '0', '0', '0'],
  ['1/2', '0', '0', '1'],
  ['0', '0', '1', '0'],
]);
function damped(m: Mat, d: Frac): Mat {
  const n = m.length;
  const t = ONE.sub(d).div(new Frac(BigInt(n)));
  return m.map((r) => r.map((x) => d.mul(x).add(t)));
}
/** 第 6 题：8×8 棋盘上马的邻格数。 */
function knightDegrees(): number[][] {
  const moves = [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ];
  return Array.from({ length: 8 }, (_r, i) => Array.from({ length: 8 }, (_c, j) => moves.filter(([a, b]) => i + a >= 0 && i + a < 8 && j + b >= 0 && j + b < 8).length));
}
/** 马的链：M^k 的零元样式。马每跳一步格子颜色必换，所以 M^k 永远有 0 元（奇偶交替）；这里直接算出来核对。 */
function knightChainRegular(): { regular: boolean; zerosAtEven: boolean } {
  const deg = knightDegrees();
  const idx = (i: number, j: number) => i * 8 + j;
  const M: number[][] = Array.from({ length: 64 }, () => Array(64).fill(0));
  const moves = [
    [1, 2],
    [2, 1],
    [-1, 2],
    [-2, 1],
    [1, -2],
    [2, -1],
    [-1, -2],
    [-2, -1],
  ];
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++)
      for (const [a, b] of moves) if (i + a >= 0 && i + a < 8 && j + b >= 0 && j + b < 8) M[idx(i + a, j + b)][idx(i, j)] = 1 / deg[i][j];
  // 看 M^k 的零样式，k 到 200
  const pattern = (A: number[][]) => A.map((r) => r.map((x) => (x > 0 ? 1 : 0)));
  let P = pattern(M);
  const B = pattern(M);
  let regular = false;
  let zerosAtEven = true;
  for (let k = 1; k <= 200; k++) {
    if (P.every((r) => r.every((x) => x === 1))) regular = true;
    if (k % 2 === 0 && P.every((r) => r.every((x) => x === 1))) zerosAtEven = false;
    const Q = P.map((_r, i) => P[0].map((_c, j) => (P[i].some((x, l) => x === 1 && B[l][j] === 1) ? 1 : 0)));
    P = Q;
  }
  return { regular, zerosAtEven };
}
/** 第 7 题：N 个球的艾伦菲斯特罐，状态 = 左罐里的球数 k = 0..N。 */
function ehrenfest(N: number, lazy = false): Mat {
  const M: Mat = Array.from({ length: N + 1 }, () => Array.from({ length: N + 1 }, () => ZERO));
  const half = new Frac(1n, 2n);
  for (let k = 0; k <= N; k++) {
    const down = new Frac(BigInt(k), BigInt(N)); // 挑中左罐的球，移到右罐
    const up = new Frac(BigInt(N - k), BigInt(N));
    const f = lazy ? half : ONE;
    if (k > 0) M[k - 1][k] = M[k - 1][k].add(down.mul(f));
    if (k < N) M[k + 1][k] = M[k + 1][k].add(up.mul(f));
    if (lazy) M[k][k] = M[k][k].add(half);
  }
  return M;
}

export const verification: Verification = {
  lesson: 'math.probability.stationary-distributions',
  notes: {
    p1:
      '状态是「这一单在哪一区上车」，自己按题意排按列的矩阵 ((0.6, 0.1), (0.4, 0.9))（河东上车 0.4 过河、下一单就在河西接）。' +
      '第 n 单过河的概率 = P(在河东上车)·0.4 + P(在河西上车)·0.1，从河东出发迭代 2000 步直接算（不套平稳分布的式子）；另模拟一辆车跑 200 万单数过河的比例。',
    p2:
      '在 121 个 2 阶（元素取 0.1 的倍数）和 216 个 3 阶（元素取 0.5 的倍数）转移矩阵上逐条找反例：正则按定义算 M^k 到 (m−1)²+1 次；平稳分布用有理数高斯消元解 (M−I)π=0；' +
      'D 用 M^2048 各列是否相同判「从任何 p0 出发都趋于同一个分布」。A、B 没有反例，另给了证明；C 的反例如 ((0, 0.5), (1, 0.5))，D 的反例如有一个吸收态的 ((1, 0.5), (0, 0.5))（脚本先碰到的是 ((0, 0), (1, 1))），E 的反例是单位矩阵。',
    p3: '矩阵照题面，有理数高斯消元解 (M−I)π=0，零空间一维，除以分量之和，代回核对；另从 (1,0,0) 迭代 200 步、模拟 50 万辆车各跑 200 天核对。',
    p4:
      '状态 2、3 一进去就不出来。按路径累加：一开始在 2 的 0.2，加上从 1 出发「在 1 待 t 步后去 2」的 0.5·0.4^t·0.45，t 累加到 200（不用几何级数的求和公式）；另用有理数从 p0 迭代 200 步核对。',
  },
  compute() {
    if (![M1, M3, M4].every(isTransition)) throw new Error('题面的矩阵不是转移矩阵');
    const p1 = p1ByIteration(2000);
    const j2 = p2Judge();
    const p2 = j2.holds.flatMap((h, i) => (h ? [i + 1] : []));
    const p3 = uniqueStationary(M3)[1].toNumber();
    const p4 = p4ByPaths(200);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 迭代 ${p1ByIteration(2000)}，模拟 ${p1Simulate(2_000_000, 21).toFixed(4)}；只看上车区的比例：河东 ${evolveNum(num(M1), [1, 0], 2000)[0].toFixed(6)}`);
  const j2 = p2Judge();
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => console.log(`p2 ${l}：${j2.holds[i] ? '成立' : '不成立'}；${j2.notes[i]}`));
  console.log(`p2 共检验 ${j2.checked} 个矩阵`);
  const pi3 = uniqueStationary(M3);
  console.log(`p3 π = (${pi3.map(String).join(', ')}) ≈ (${pi3.map((x) => x.toNumber().toFixed(6)).join(', ')})，迭代 200 步 ${evolveNum(num(M3), [1, 0, 0], 200).map((x) => x.toFixed(6)).join(', ')}`);
  {
    const rng = makeRng(31);
    const cols = M3[0].map((_c, j) => M3.map((r) => r[j].toNumber()));
    let at2 = 0;
    const cars = 500_000;
    for (let c = 0; c < cars; c++) {
      let s = 0;
      for (let t = 0; t < 200; t++) s = sampleFrom(cols[s], rng());
      if (s === 1) at2++;
    }
    console.log(`p3 模拟 ${(at2 / cars).toFixed(4)}`);
  }
  console.log(`p4 路径累加 ${p4ByPaths(200)}，有理数迭代 200 步 ${evolve(M4, P4_0, 200)[1].toNumber()}`);
  // 讲解里的表
  for (const [name, p0] of [['元音', [ONE, ZERO]], ['辅音', [ZERO, ONE]]] as const) {
    const row = Array.from({ length: 9 }, (_x, n) => evolve(M_VOWEL, [...p0], n)[0].toNumber().toFixed(4));
    console.log(`表（从${name}出发）：${row.join(', ')}`);
  }
  const piV = uniqueStationary(M_VOWEL);
  console.log(`例 1 π = (${piV.map(String).join(', ')}) ≈ ${piV.map((x) => x.toNumber().toFixed(5)).join(', ')}；M(1,−1) = (${mulMV(M_VOWEL, [ONE, ONE.neg()]).map(String).join(', ')})`);
  const piRaw = uniqueStationary(M_VOWEL_RAW);
  console.log(`例 1 用 0.128、0.663：π1 ≈ ${piRaw[0].toNumber().toFixed(5)}`);
  console.log(`误区 1：相邻两字母不同类 = ${piV[0].mul(D('0.87')).add(piV[1].mul(D('0.66'))).toNumber().toFixed(5)}`);
  // 计数恒等式：任取一串字母，数出的比例代回第一行
  {
    const rng = makeRng(41);
    const s: number[] = [];
    for (let i = 0; i < 20000; i++) s.push(rng() < 0.43 ? 0 : 1); // 独立的串，根本不是那个马尔可夫链
    let vv = 0, cv = 0, vPrev = 0, cPrev = 0, v = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === 0) v++;
      if (i === 0) continue;
      if (s[i - 1] === 0) vPrev++;
      else cPrev++;
      if (s[i] === 0 && s[i - 1] === 0) vv++;
      if (s[i] === 0 && s[i - 1] === 1) cv++;
    }
    const a = vv / vPrev, b = cv / cPrev;
    console.log(`计数恒等式（独立的串）：元音比例 ${(v / s.length).toFixed(5)}，由数出的 ${a.toFixed(4)}、${b.toFixed(4)} 解出的 π1 = ${(b / (1 - a + b)).toFixed(5)}`);
  }
  // 例 2
  const ns = nullSpace(minusI(M_WEB));
  console.log(`例 2 不加阻尼：零空间 ${ns.length} 维，基 ${ns.map((v) => '(' + v.map(String).join(', ') + ')').join(' ')}；正则？${isRegular(M_WEB)}`);
  const piW = uniqueStationary(damped(M_WEB, D('0.85')));
  console.log(`例 2 加阻尼：π = ${piW.map((x) => x.toNumber().toFixed(6)).join(', ')}；对角元 ${damped(M_WEB, D('0.85'))[0][0]}`);
  // 存在性定理的反例矩阵
  const blocks = mat([
    ['0.5', '0.5', '0', '0'],
    ['0.5', '0.5', '0', '0'],
    ['0', '0', '0.5', '0.5'],
    ['0', '0', '0.5', '0.5'],
  ]);
  console.log(`两块：零空间 ${nullSpace(minusI(blocks)).length} 维，正则？${isRegular(blocks)}；来回跳正则？${isRegular(mat([['0', '1'], ['1', '0']]))}；1 阶单位矩阵正则？${isRegular(mat([['1']]))}`);
  // 第 6 题：马
  const deg = knightDegrees();
  const total = deg.flat().reduce((a, b) => a + b, 0);
  const hist: Record<number, number> = {};
  deg.flat().forEach((x) => (hist[x] = (hist[x] ?? 0) + 1));
  console.log(`马：邻格数之和 ${total}，各邻格数的格子个数 ${JSON.stringify(hist)}；角 ${deg[0][0]}，角的长期比例 ${deg[0][0]}/${total}`);
  console.log(`马：${deg.map((r) => r.join(' ')).join(' / ')}`);
  console.log(`马的链正则？${JSON.stringify(knightChainRegular())}`);
  // 第 7 题：艾伦菲斯特
  for (const lazy of [false, true]) {
    const E = ehrenfest(4, lazy);
    if (!isTransition(E)) throw new Error('艾伦菲斯特矩阵不是转移矩阵');
    const pi = uniqueStationary(E);
    console.log(`艾伦菲斯特 N=4${lazy ? '（每次以 1/2 不动）' : ''}：π = (${pi.map(String).join(', ')})，正则？${isRegular(E)}`);
  }
  {
    const E = num(ehrenfest(4));
    const odd = evolveNum(E, [1, 0, 0, 0, 0], 101);
    const even = evolveNum(E, [1, 0, 0, 0, 0], 100);
    console.log(`艾伦菲斯特 N=4 从 k=0 出发：第 100 步 ${even.map((x) => x.toFixed(4)).join(', ')}；第 101 步 ${odd.map((x) => x.toFixed(4)).join(', ')}`);
  }
  console.log(`2^-100 = ${Math.pow(2, -100).toExponential(3)}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
