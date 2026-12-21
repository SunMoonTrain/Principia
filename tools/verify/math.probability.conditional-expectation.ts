// 独立验算 math.probability.conditional-expectation 的 p1–p4（简单题、中等题），另核讲解、例题、误区和难题、思考题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.conditional-expectation.ts
//
// 不套讲解的公式：
//   p1 由表逐格精确算（有理数）；
//   p2 在固定种子的 20000 个随机有限联合分布（另加独立的、X = g(Y) 的两批）上逐条找反例，另写出构造的反例；
//   p3 不用「较长一段服从 (1/2, 1) 上的均匀分布」：直接对两刀的位置 (u, v) ∈ (0,1)² 做中点法二重求和，
//      再模拟一百万根木棍；最后才和 2 ln 2 − 1 对；
//   p4 在 x = 0.4 那条竖线上对 y 中点法积分求条件平均，E(Y) 在三角形上中点法二重求和，另模拟（拒绝抽样）。
// 例 1 的两个平均数：解方程组（高斯消元），另用「不超过 n 下还没打出」的概率逐步递推求和，单独运行时再各模拟一百万次。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数 ----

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
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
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
const Q = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const D = (s: string): Frac => {
  const [i, f = ''] = s.split('.');
  return new Frac(BigInt(i + f), 10n ** BigInt(f.length));
};

/** 固定种子的伪随机数（mulberry32）。 */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- p1 ----

function p1Value(): Frac {
  const row: [number, string][] = [
    [0, '0.15'],
    [1, '0.15'],
    [2, '0.30'],
  ];
  const py = row.reduce((s, [, p]) => s.add(D(p)), Q(0));
  return row.reduce((s, [x, p]) => s.add(Q(x).mul(D(p).div(py))), Q(0));
}

// ---- p2 ----

type Cell = { x: number; y: number; p: number };

function condMean(cells: Cell[], g: (c: Cell) => number, y: number): number {
  const sub = cells.filter((c) => c.y === y);
  const py = sub.reduce((s, c) => s + c.p, 0);
  return sub.reduce((s, c) => s + g(c) * c.p, 0) / py;
}
function mean(cells: Cell[], g: (c: Cell) => number): number {
  return cells.reduce((s, c) => s + g(c) * c.p, 0);
}
function ys(cells: Cell[]): number[] {
  return [...new Set(cells.filter((c) => c.p > 0).map((c) => c.y))];
}
function independent(cells: Cell[]): boolean {
  const xs = [...new Set(cells.map((c) => c.x))];
  for (const x of xs)
    for (const y of ys(cells)) {
      const pxy = cells.filter((c) => c.x === x && c.y === y).reduce((s, c) => s + c.p, 0);
      const px = cells.filter((c) => c.x === x).reduce((s, c) => s + c.p, 0);
      const pyy = cells.filter((c) => c.y === y).reduce((s, c) => s + c.p, 0);
      if (Math.abs(pxy - px * pyy) > 1e-12) return false;
    }
  return true;
}
/** X 在概率为正的格上是不是 Y 的函数；是就返回 y ↦ g(y)，不是返回 null。 */
function funcOfY(cells: Cell[]): Map<number, number> | null {
  const g = new Map<number, number>();
  for (const c of cells) {
    if (c.p <= 0) continue;
    const v = g.get(c.y);
    if (v === undefined) g.set(c.y, c.x);
    else if (v !== c.x) return null;
  }
  return g;
}

const p2Options: { label: string; holds: (c: Cell[]) => boolean }[] = [
  {
    label: 'A 各个条件期望都等于 E(X) ⇒ 独立',
    holds: (c) => !ys(c).every((y) => Math.abs(condMean(c, (k) => k.x, y) - mean(c, (k) => k.x)) < 1e-12) || independent(c),
  },
  {
    label: 'B X = g(Y) ⇒ 各个 E(X | Y=y) 都等于 g(y)',
    // 前提：在概率为正的格上，同一个 y 只配一个 x，这个 x 就是 g(y)；结论按条件分布列逐格加权求平均再比
    holds: (c) => {
      const g = funcOfY(c);
      return g === null || ys(c).every((y) => Math.abs(condMean(c, (k) => k.x, y) - (g.get(y) as number)) < 1e-9);
    },
  },
  {
    label: 'C E(XY | Y=y) = y E(X)',
    holds: (c) => ys(c).every((y) => Math.abs(condMean(c, (k) => k.x * k.y, y) - y * mean(c, (k) => k.x)) < 1e-9),
  },
  {
    label: 'D E(X+Y | Y=y) = E(X | Y=y) + y',
    holds: (c) => ys(c).every((y) => Math.abs(condMean(c, (k) => k.x + k.y, y) - condMean(c, (k) => k.x, y) - y) < 1e-9),
  },
  {
    label: 'E 各个条件期望 ≥ 0 ⇒ E(X) ≥ 0',
    holds: (c) => !ys(c).every((y) => condMean(c, (k) => k.x, y) >= 0) || mean(c, (k) => k.x) >= -1e-12,
  },
];

/** 随机有限联合分布：2–6 格，取值 −3..3；另加一批「各行条件平均相等」和「独立」的，免得 A、B 的前提很少碰上。 */
function p2Samples(): Cell[][] {
  const r = rng(29013);
  const out: Cell[][] = [];
  for (let k = 0; k < 20000; k++) {
    const n = 2 + Math.floor(r() * 5);
    const raw = Array.from({ length: n }, () => ({ x: Math.floor(r() * 7) - 3, y: Math.floor(r() * 7) - 3, w: r() }));
    const tot = raw.reduce((s, c) => s + c.w, 0);
    out.push(raw.map((c) => ({ x: c.x, y: c.y, p: c.w / tot })));
    // 独立的：乘出来
    const xs = [-3 + Math.floor(r() * 7), -3 + Math.floor(r() * 7)];
    const yv = [-3 + Math.floor(r() * 7), -3 + Math.floor(r() * 7)];
    if (xs[0] !== xs[1] && yv[0] !== yv[1]) {
      const a = r();
      const b = r();
      out.push([
        { x: xs[0], y: yv[0], p: a * b },
        { x: xs[1], y: yv[0], p: (1 - a) * b },
        { x: xs[0], y: yv[1], p: a * (1 - b) },
        { x: xs[1], y: yv[1], p: (1 - a) * (1 - b) },
      ]);
    }
  }
  // X = g(Y) 的：另用一个种子，不改上面的样本。2–5 个 y 值，每个 y 随机配一个 g(y)，同一个 (g(y), y) 拆成 1–3 格
  const r2 = rng(29014);
  for (let k = 0; k < 5000; k++) {
    const m = 2 + Math.floor(r2() * 4);
    const raw: { x: number; y: number; w: number }[] = [];
    for (let j = 0; j < m; j++) {
      const y = Math.floor(r2() * 7) - 3;
      const x = Math.floor(r2() * 7) - 3;
      if (raw.some((c) => c.y === y)) continue;
      const parts = 1 + Math.floor(r2() * 3);
      for (let q = 0; q < parts; q++) raw.push({ x, y, w: r2() });
    }
    const tot = raw.reduce((s, c) => s + c.w, 0);
    out.push(raw.map((c) => ({ x: c.x, y: c.y, p: c.w / tot })));
  }
  // 构造的反例
  // A：X 取 −1、0、1 各 1/3，Y = X²：两个条件平均都是 0 = E(X)，却不独立。
  out.push([
    { x: -1, y: 1, p: 1 / 3 },
    { x: 0, y: 0, p: 1 / 3 },
    { x: 1, y: 1, p: 1 / 3 },
  ]);
  // C：X = Y 取 1、2 各一半：E(XY | Y=1) = 1，y E(X) = 1.5。
  out.push([
    { x: 1, y: 1, p: 0.5 },
    { x: 2, y: 2, p: 0.5 },
  ]);
  return out;
}

function p2Check(): { label: string; holds: boolean; firstCounter: string }[] {
  const samples = p2Samples();
  return p2Options.map((o) => {
    const bad = samples.find((c) => !o.holds(c));
    return {
      label: o.label,
      holds: bad === undefined,
      firstCounter: bad ? bad.map((c) => `(${c.x},${c.y}):${c.p.toFixed(3)}`).join(' ') : '',
    };
  });
}

// ---- p3：先切一刀，再在较长的一段上切 ----

function triangleOK(a: number, b: number, c: number): boolean {
  return a < b + c && b < a + c && c < a + b;
}
function p3Pieces(u: number, v: number): [number, number, number] {
  // u：第一刀的位置；较长的一段长 L，第二刀在这段上的比例位置 v
  const L = Math.max(u, 1 - u);
  return [1 - L, L * v, L * (1 - v)];
}
function p3Grid(n = 4000): number {
  // 对第一刀的位置 u 中点法积分；每个 u 下，能围成三角形的 v 是一个区间（关于 1/2 对称），端点用 triangleOK 二分求出
  let tot = 0;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    if (!triangleOK(...p3Pieces(u, 0.5))) continue;
    let a = 0;
    let b = 0.5; // a 处不行、b 处行
    for (let k = 0; k < 60; k++) {
      const m = (a + b) / 2;
      if (triangleOK(...p3Pieces(u, m))) b = m;
      else a = m;
    }
    tot += 1 - 2 * b;
  }
  return tot / n;
}
function p3Sim(m = 1_000_000): { cond: number; indep: number } {
  const r = rng(3131);
  let hit = 0;
  let hit2 = 0;
  for (let k = 0; k < m; k++) {
    const [a, b, c] = p3Pieces(r(), r());
    if (triangleOK(a, b, c)) hit++;
    // 对照：两刀独立、均匀地切在原棍上（题面说是 1/4）
    const x = r();
    const y = r();
    const lo = Math.min(x, y);
    const hi = Math.max(x, y);
    if (triangleOK(lo, hi - lo, 1 - hi)) hit2++;
  }
  return { cond: hit / m, indep: hit2 / m };
}

// ---- p4：三角形 0 < x < y < 1 上的联合密度 6(1 − y) ----

const f4 = (x: number, y: number): number => (0 < x && x < y && y < 1 ? 6 * (1 - y) : 0);
function p4Values(n = 200000): { condMean: number; ey: number; total: number } {
  const x0 = 0.4;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    const y = (i + 0.5) / n;
    num += y * f4(x0, y);
    den += f4(x0, y);
  }
  // E(Y)：外层对 y 中点法，里层在 (0, y) 上对 x 中点法（三角形的斜边和网格对齐，不再有锯齿误差）
  const m = 4000;
  let ey = 0;
  let tot = 0;
  for (let j = 0; j < m; j++)
    for (let i = 0; i < m; i++) {
      const y = (j + 0.5) / m;
      const x = ((i + 0.5) / m) * y;
      const w = (f4(x, y) * y) / (m * m);
      ey += y * w;
      tot += w;
    }
  return { condMean: num / den, ey: ey / tot, total: tot };
}
function p4Sim(m = 400000): { condMean: number; ey: number } {
  // 拒绝抽样：在单位正方形上取点，以 f/6 的概率接受；条件平均取 |x − 0.4| < 0.002 的点
  const r = rng(4444);
  let sy = 0;
  let cnt = 0;
  let sc = 0;
  let cc = 0;
  for (let k = 0; k < m * 20; k++) {
    const x = r();
    const y = r();
    if (r() * 6 >= f4(x, y)) continue;
    sy += y;
    cnt++;
    if (Math.abs(x - 0.4) < 0.002) {
      sc += y;
      cc++;
    }
  }
  return { condMean: sc / cc, ey: sy / cnt };
}

// ---- 讲解、例题、误区里的数 ----

function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = M[r][c] / M[c][c];
      for (let j = c; j <= n; j++) M[r][j] -= k * M[c][j];
    }
  }
  return M.map((row, i) => row[n] / row[i]);
}

/** 26 个字母，等「目标」两个字母。状态 0：没有进展；1：最后一下是目标的第一个字母。 */
function monkeySystem(target: 'AB' | 'AA'): number[] {
  // m = 1 + Σ P(到 j) m_j，打出了的那一项为 0
  const pA = 1 / 26;
  if (target === 'AB') {
    // 从 0：A → 1，其余 25 个 → 0
    // 从 1：B → 打出，A → 1，其余 24 个 → 0
    return solve(
      [
        [1 - 25 / 26, -pA],
        [-24 / 26, 1 - pA],
      ],
      [1, 1],
    );
  }
  return solve(
    [
      [1 - 25 / 26, -pA],
      [-25 / 26, 1],
    ],
    [1, 1],
  );
}
/** 另一条路：逐下递推「到第 n 下还没打出」的概率分布，E(T) = Σ_{n≥0} P(T > n)。 */
function monkeyTail(target: 'AB' | 'AA', steps = 40000): number {
  let s0 = 1;
  let s1 = 0;
  let sum = 0;
  for (let n = 0; n < steps; n++) {
    sum += s0 + s1;
    const n0 = target === 'AB' ? s0 * (25 / 26) + s1 * (24 / 26) : s0 * (25 / 26) + s1 * (25 / 26);
    const n1 = target === 'AB' ? s0 / 26 + s1 / 26 : s0 / 26;
    s0 = n0;
    s1 = n1;
  }
  return sum;
}
function monkeySim(target: string, runs: number, seed: number): number {
  const r = rng(seed);
  let tot = 0;
  for (let k = 0; k < runs; k++) {
    let prev = -1;
    let t = 0;
    for (;;) {
      const c = Math.floor(r() * 26);
      t++;
      if (prev === 0 && c === (target === 'AB' ? 1 : 0)) break;
      prev = c;
    }
    tot += t;
  }
  return tot / runs;
}

function lessonNumbers(): string[] {
  const out: string[] = [];
  // 超市的表
  const row0 = ['0.40', '0.15', '0.05'].map(D);
  const row1 = ['0.10', '0.15', '0.15'].map(D);
  const xs = [20, 50, 100].map((x) => Q(x));
  const s0 = row0.reduce((s, p) => s.add(p), Q(0));
  const s1 = row1.reduce((s, p) => s.add(p), Q(0));
  const cond1 = row1.map((p) => p.div(s1));
  const e1 = xs.reduce((s, x, i) => s.add(x.mul(cond1[i])), Q(0));
  const e0 = xs.reduce((s, x, i) => s.add(x.mul(row0[i].div(s0))), Q(0));
  const ex = xs.reduce((s, x, i) => s.add(x.mul(row0[i].add(row1[i]))), Q(0));
  out.push(
    `超市：行和 ${s0}、${s1}；推车的条件分布列 ${cond1.join('、')}；E(X|Y=1) = ${e1}；E(X|Y=0) = ${e0} ≈ ${e0.toNumber().toFixed(4)}；` +
      `加权 ${s0.mul(e0).add(s1.mul(e1))}（两项 ${s0.mul(e0)}、${s1.mul(e1)}）；由列和 E(X) = ${ex}；列和 ${row0.map((p, i) => p.add(row1[i])).join('、')}`,
  );
  // 两位顾客：直接对 (U, V) 在正方形上数，求 P(S ≤ s | t < T ≤ t + h)，和 2s/(2t+h) 比
  {
    const n = 3000;
    const [s, t, h] = [12, 30, 3];
    let num = 0;
    let den = 0;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const u = ((i + 0.5) / n) * 60;
        const v = ((j + 0.5) / n) * 60;
        const S = Math.min(u, v);
        const T = Math.max(u, v);
        if (t < T && T <= t + h) {
          den++;
          if (S <= s) num++;
        }
      }
    out.push(`两位顾客 s=${s}、t=${t}、h=${h}：网格数得 ${(num / den).toFixed(5)}，2s/(2t+h) = ${((2 * s) / (2 * t + h)).toFixed(5)}；h→0 趋于 s/t = ${(s / t).toFixed(5)}`);
  }
  // 例 1
  const ab = monkeySystem('AB');
  const aa = monkeySystem('AA');
  out.push(
    `例 1 方程组：AB m0 = ${ab[0].toFixed(6)}、m1 = ${ab[1].toFixed(6)}；AA m0 = ${aa[0].toFixed(6)}、m1 = ${aa[1].toFixed(6)}；` +
      `尾概率求和：AB ${monkeyTail('AB').toFixed(4)}，AA ${monkeyTail('AA').toFixed(4)}；上界 2×676 = 1352`,
  );
  // 例 2：N ~ B(1000, 0.3)，逐项求和
  {
    let p = Math.pow(0.7, 1000);
    let en = 0;
    for (let k = 0; k <= 1000; k++) {
      en += k * p;
      p = (p * (1000 - k) * 0.3) / ((k + 1) * 0.7);
    }
    out.push(`例 2：E(N) = ${en.toFixed(6)}（逐项求和），μ = ${20 * 0.5 + 50 * 0.3 + 100 * 0.2}，营业额期望 ${(en * 45).toFixed(3)}`);
  }
  // 误区 2：N = 1 或 2 各一半；X_i = 100（N=1 那天）、20（N=2 那天），第 2 位没来的那天 X_2 也记作 100
  {
    const es = 0.5 * 100 + 0.5 * (20 + 20);
    const mu = 0.5 * 100 + 0.5 * 20;
    const perCustomer = es / 1.5;
    out.push(`误区：E(S) = ${es}，E(N) = 1.5，μ = ${mu}，E(N)μ = ${1.5 * mu}；若按「来了的顾客」平均（总消费 ÷ 人数的期望）则是 ${perCustomer.toFixed(3)}，1.5 倍正好 ${(1.5 * perCustomer).toFixed(1)}；第 2 位只在 N=2 时来，来了就花 20`);
  }
  // 全期望公式的边界例子：x_k = (−1)^{k+1} 2^k / k，概率 2^{−k}
  {
    let sAbs = 0;
    let sSigned = 0;
    for (let k = 1; k <= 1_000_000; k++) {
      sAbs += 1 / k;
      sSigned += (k % 2 === 1 ? 1 : -1) / k;
    }
    out.push(`边界例子：前一百万项 Σ|x_k|p_k = ${sAbs.toFixed(3)}（发散，约 ln n），Σ x_k p_k = ${sSigned.toFixed(6)}，ln 2 = ${Math.LN2.toFixed(6)}`);
  }
  return out;
}

/** 难题、思考题里的数（不进比对，只在单独运行时打印）。 */
function hardNumbers(): string[] {
  const out: string[] = [];
  // 第 5 题（彭尼游戏，相连三次，H 正 T 反）：各模拟二十万局，看乙赢的频率
  {
    const sim = (a: string, b: string, seed: number, M = 200_000): number => {
      const r = rng(seed);
      let bWin = 0;
      for (let k = 0; k < M; k++) {
        let s = '';
        for (;;) {
          s = (s + (r() < 0.5 ? 'H' : 'T')).slice(-3);
          if (s === b) {
            bWin++;
            break;
          }
          if (s === a) break;
        }
      }
      return bWin / M;
    };
    const pairs: [string, string, string][] = [
      ['HHT', 'THH', '3/4'],
      ['THH', 'TTH', '2/3'],
      ['TTH', 'HTT', '3/4'],
      ['HTT', 'HHT', '2/3'],
    ];
    out.push(
      '第 5 题（甲、乙、乙赢的频率）：' + pairs.map(([a, b, w], i) => `${a} 对 ${b} ${sim(a, b, 50 + i).toFixed(4)}（应为 ${w}）`).join('；'),
    );
  }
  // 第 6 题（3）：儿子数取 0、2 各一半，逐格算 Z_2 的分布
  {
    const off: [number, Frac][] = [
      [0, Q(1, 2)],
      [2, Q(1, 2)],
    ];
    const dist = new Map<number, Frac>();
    for (const [z1, p1] of off) {
      if (z1 === 0) dist.set(0, (dist.get(0) ?? Q(0)).add(p1));
      else
        for (const [a, pa] of off)
          for (const [b, pb] of off) dist.set(a + b, (dist.get(a + b) ?? Q(0)).add(p1.mul(pa).mul(pb)));
    }
    const p0 = dist.get(0) as Frac;
    const ez = [...dist].reduce((s, [k, p]) => s.add(Q(k).mul(p)), Q(0));
    out.push(`第 6 题：Z_2 的分布 ${[...dist].map(([k, p]) => `${k}:${p}`).join('、')}；E(Z_2) = ${ez}；E(Z_2 | Z_2 ≥ 1) = ${ez.div(Q(1).sub(p0))}`);
  }
  // 第 7 题：n = 5 时中点法积分核 (n+1)/(n+2)；n = 1826213
  {
    const n = 5;
    const m = 200000;
    let a = 0;
    let b = 0;
    for (let i = 0; i < m; i++) {
      const t = (i + 0.5) / m;
      a += t ** n / m;
      b += t ** (n + 1) / m;
    }
    const N = 1826213;
    out.push(`第 7 题：n = 5 时 P(A_5) ≈ ${a.toFixed(6)}，P(A_6)/P(A_5) ≈ ${(b / a).toFixed(6)}（6/7 = ${(6 / 7).toFixed(6)}）；n = ${N} 时 ${((N + 1) / (N + 2)).toFixed(9)}；5000 × 365.2426 = ${(5000 * 365.2426).toFixed(1)}`);
  }
  // 第 8 题（3）
  {
    const w = 'HAMLET';
    const ov: number[] = [];
    for (let k = 1; k < w.length; k++) if (w.slice(0, k) === w.slice(-k)) ov.push(k);
    out.push(
      `第 8 题：HAMLET 前后缀相同的长度 [${ov.join(', ')}]；26^6 = ${26 ** 6} 秒 ≈ ${(26 ** 6 / 3.15576e7).toFixed(2)} 年；` +
        `1e5 × lg 26 = ${(1e5 * Math.log10(26)).toFixed(2)}（用 1.415 得 ${(1e5 * 1.415).toFixed(0)}）`,
    );
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.conditional-expectation',
  notes: {
    p1: '由表的 Y=1 一行逐格除以行和 0.6，再按 x 加权，精确为 5/4。',
    p2:
      '在固定种子的 20000 个随机有限联合分布（2–6 格，取值 −3..3）、约 17000 个乘出来的独立 2×2 分布和 5000 个 X = g(Y) 的分布' +
      '（2–5 个 y 值，各配一个随机的 g(y)，一个值拆成 1–3 格）上逐条算：B（X = g(Y) 时各个 E(X | Y=y) 都等于 g(y)）、D、E 没有反例；' +
      'A 反例 X 取 −1,0,1 各 1/3、Y = X²；C 反例 X = Y 取 1、2 各一半。选 B、D、E。',
    p3:
      '对第一刀的位置 u 中点法积分（10 万格），每个 u 下用二分求出能围成三角形的 v 的区间（较长一段 L = max(u, 1−u)，第二刀在 L·v 处），' +
      '再模拟一百万根；两者都约 0.3863，最后才和 2 ln 2 − 1 = 0.386294 对。对照题面的 1/4 模拟也核了。',
    p4:
      '在 x = 0.4 的竖线上对 y 中点法积分（20 万格）求条件平均 0.6；E(Y) 在三角形上 4000×4000 中点法二重求和（里层在 (0, y) 上取格）得 0.5（总质量核为 1）；拒绝抽样模拟也核了。',
  },
  compute() {
    const g = p3Grid(100000);
    const r4 = p4Values(200000);
    return {
      p1: { type: 'number', value: p1Value().toNumber() },
      p2: { type: 'choice', value: p2Check().flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'number', value: g },
      p4: { type: 'tuple', value: [r4.condMean, r4.ey] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 E(X|Y=1) = ${p1Value()}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '没有反例' : '有反例 ' + o.firstCounter}`);
  const g = p3Grid(100000);
  const s = p3Sim();
  console.log(`p3 网格 ${g.toFixed(6)}，模拟 ${s.cond.toFixed(5)}（两刀都在原棍上 ${s.indep.toFixed(5)}），2 ln 2 − 1 = ${(2 * Math.LN2 - 1).toFixed(6)}`);
  const r4 = p4Values();
  const s4 = p4Sim();
  console.log(`p4 E(Y|X=0.4) = ${r4.condMean.toFixed(6)}，E(Y) = ${r4.ey.toFixed(6)}，总质量 ${r4.total.toFixed(6)}；模拟 ${s4.condMean.toFixed(4)}、${s4.ey.toFixed(4)}`);
  for (const l of lessonNumbers()) console.log(l);
  for (const l of hardNumbers()) console.log(l);
  console.log(`例 1 模拟一百万次：AB ${monkeySim('AB', 1_000_000, 11).toFixed(2)}，AA ${monkeySim('AA', 1_000_000, 12).toFixed(2)}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
