// 独立验算 math.probability.covariance 的 p1–p4（简单题、中等题），另核讲解、例题、图、误区里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.covariance.ts
//
// 不套讲解的 Var(X+Y) = Var X + Var Y + 2Cov 和 Cov = E(XY) − EX·EY：
//   能造出具体分布的，先造一个满足题设的联合分布列（或联合密度），再逐格（逐点）照定义
//   Cov = E((X−μX)(Y−μY))、Var = E((·−μ)^2) 求；精确的用有理数（BigInt），连续的用中点法二重求和。
// 选择题 p2：在固定种子的 20000 个随机有限联合分布上逐条找反例，另写出构造的反例。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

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
const F = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const ZERO = F(0);

/** 有限联合分布列：一串 (x, y, 概率)。 */
type Cell = { x: Frac; y: Frac; p: Frac };

function expect(cells: Cell[], g: (c: Cell) => Frac): Frac {
  return cells.reduce((s, c) => s.add(g(c).mul(c.p)), ZERO);
}
/** 照定义：偏差之积的期望。 */
function covDef(cells: Cell[], gx: (c: Cell) => Frac, gy: (c: Cell) => Frac): Frac {
  const mx = expect(cells, gx);
  const my = expect(cells, gy);
  return expect(cells, (c) => gx(c).sub(mx).mul(gy(c).sub(my)));
}
const varDef = (cells: Cell[], g: (c: Cell) => Frac): Frac => covDef(cells, g, g);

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

// ---- p1：E X = 2，E Y = 3，E(XY) = 7.5，Var X = 1，Var Y = 4 ----
// 造一个满足全部题设、只取有理数值的具体分布，再照定义逐格算（不用 Cov = E(XY) − EX·EY）。
// X 取 3、1 各 1/2（E X = 2，Var X = 1）；每个 X 值下 Y 取三个等可能的值（每格 1/6），
// 在 1/2 的网格上枚举，取第一组使 E Y = 3、E(XY) = 7.5、Var Y = 4 都精确成立的。
function p1Cells(): Cell[] {
  const half = (k: number): Frac => F(k, 2);
  const range: number[] = [];
  for (let k = -6; k <= 16; k++) range.push(k);
  // X = 3 下三个值 a ≤ b ≤ c，X = 1 下三个值 d ≤ e ≤ g，各 1/6。
  for (const a of range)
    for (const b of range) {
      if (b < a) continue;
      const c = 27 - a - b; // a + b + c = 27（半整数单位下 y1+y2+y3 = 13.5 → 2·13.5 = 27）
      if (c < b) continue;
      for (const d of range)
        for (const e of range) {
          if (e < d) continue;
          const g = 9 - d - e; // d + e + g = 9（4.5 → 9）
          if (g < e) continue;
          const cells: Cell[] = [
            ...[a, b, c].map((v) => ({ x: F(3), y: half(v), p: F(1, 6) })),
            ...[d, e, g].map((v) => ({ x: F(1), y: half(v), p: F(1, 6) })),
          ];
          const ok =
            expect(cells, (c0) => c0.x).eq(F(2)) &&
            expect(cells, (c0) => c0.y).eq(F(3)) &&
            expect(cells, (c0) => c0.x.mul(c0.y)).eq(F(15, 2)) &&
            varDef(cells, (c0) => c0.x).eq(F(1)) &&
            varDef(cells, (c0) => c0.y).eq(F(4));
          if (ok) return cells;
        }
    }
  throw new Error('p1：没搜到满足条件的分布');
}
function p1Value(): { cov: Frac; varSum: Frac; cells: Cell[] } {
  const cells = p1Cells();
  const cov = covDef(cells, (c) => c.x, (c) => c.y);
  const varSum = varDef(cells, (c) => c.x.add(c.y));
  return { cov, varSum, cells };
}

// ---- p2：五个选项，在随机有限联合分布上逐条找反例 ----
type Opt = { label: string; holds: boolean; why: string };
function p2Check(): Opt[] {
  const r = rng(20261215);
  const randCells = (): Cell[] => {
    const n = 2 + Math.floor(r() * 5);
    const w = Array.from({ length: n }, () => 1 + Math.floor(r() * 9));
    const tot = w.reduce((s, v) => s + v, 0);
    return w.map((wi) => ({
      x: F(Math.floor(r() * 9) - 4),
      y: F(Math.floor(r() * 9) - 4),
      p: F(wi, tot),
    }));
  };
  const tests: { label: string; f: (cells: Cell[]) => boolean; why: string }[] = [
    {
      label: 'A Cov(X, 2X−Y) = 2Var X − Cov(X,Y)',
      f: (cs) =>
        covDef(cs, (c) => c.x, (c) => F(2).mul(c.x).sub(c.y)).eq(
          F(2).mul(varDef(cs, (c) => c.x)).sub(covDef(cs, (c) => c.x, (c) => c.y)),
        ),
      why: '',
    },
    {
      label: 'B Cov(X+Y, X−Y) = Var X − Var Y',
      f: (cs) =>
        covDef(cs, (c) => c.x.add(c.y), (c) => c.x.sub(c.y)).eq(varDef(cs, (c) => c.x).sub(varDef(cs, (c) => c.y))),
      why: '',
    },
    {
      label: 'C Var(X+Y) ≥ Var X',
      f: (cs) => {
        const d = varDef(cs, (c) => c.x.add(c.y)).sub(varDef(cs, (c) => c.x));
        return d.n >= 0n;
      },
      why: '',
    },
    {
      label: 'D Var(X+Y) ≤ (σX + σY)²',
      f: (cs) => {
        // 照定义算 X+Y 的方差和两个标准差（浮点，留 1e-9 的余量）
        const vs = varDef(cs, (c) => c.x.add(c.y)).toNumber();
        const sx = Math.sqrt(varDef(cs, (c) => c.x).toNumber());
        const sy = Math.sqrt(varDef(cs, (c) => c.y).toNumber());
        return vs <= (sx + sy) ** 2 + 1e-9;
      },
      why: '',
    },
    {
      label: 'E Cov(X,Y) = 0 时 Cov(X², Y²) = 0',
      f: (cs) =>
        !covDef(cs, (c) => c.x, (c) => c.y).eq(ZERO) ||
        covDef(cs, (c) => c.x.mul(c.x), (c) => c.y.mul(c.y)).eq(ZERO),
      why: '',
    },
  ];
  const counter: (Cell[] | null)[] = tests.map(() => null);
  for (let it = 0; it < 20000; it++) {
    const cs = randCells();
    tests.forEach((t, i) => {
      if (counter[i] === null && !t.f(cs)) counter[i] = cs;
    });
  }
  // 构造的反例
  const negX: Cell[] = [
    { x: F(1), y: F(-1), p: F(1, 2) },
    { x: F(-1), y: F(1), p: F(1, 2) },
  ]; // Y = −X：Var(X+Y) = 0 < 1
  // E 的两个反例：(X, Y) 等可能取 (1,0)、(−1,0)、(0,1)、(0,−1)（Cov = 0），X²、Y² 的协方差 = −1/4；
  // 另取 X 等可能取 −1, 0, 1、Y = X²（Cov = 0），Cov(X², Y²) = 2/9。
  const cross: Cell[] = [
    { x: F(1), y: F(0), p: F(1, 4) },
    { x: F(-1), y: F(0), p: F(1, 4) },
    { x: F(0), y: F(1), p: F(1, 4) },
    { x: F(0), y: F(-1), p: F(1, 4) },
  ];
  const cTest = tests[2].f(negX);
  const eCov = covDef(cross, (c) => c.x, (c) => c.y);
  const eCov2 = covDef(cross, (c) => c.x.mul(c.x), (c) => c.y.mul(c.y));
  const sq: Cell[] = [-1, 0, 1].map((v) => ({ x: F(v), y: F(v * v), p: F(1, 3) }));
  const sqCov = covDef(sq, (c) => c.x, (c) => c.y);
  const sqCov2 = covDef(sq, (c) => c.x.mul(c.x), (c) => c.y.mul(c.y));
  return tests.map((t, i) => {
    let holds = counter[i] === null;
    let why = holds ? '20000 个随机分布上没有反例' : `随机分布里找到反例（${counter[i]!.length} 个格）`;
    if (i === 2) {
      holds = holds && cTest;
      why += `；构造的反例 Y = −X：${cTest ? '没推翻' : 'Var(X+Y) = 0 < Var X = 1'}`;
    }
    if (i === 4) {
      const ok = !(eCov.eq(ZERO) && !eCov2.eq(ZERO)) && !(sqCov.eq(ZERO) && !sqCov2.eq(ZERO));
      holds = holds && ok;
      why += `；构造的反例：(±1,0)、(0,±1) 各 1/4，Cov(X,Y) = ${eCov}，Cov(X²,Y²) = ${eCov2}；X 取 −1,0,1、Y = X²：Cov = ${sqCov}，Cov(X²,Y²) = ${sqCov2}`;
    }
    return { label: t.label, holds, why };
  });
}

// ---- p3：电视台数 X ∈ {1,2}，电脑台数 Y ∈ {0,1,2} ----
function p3Value(): { rho: number; cov: Frac; diff: Frac; m1: Frac; m2: Frac } {
  const tab: [number, number, Frac][] = [
    [1, 0, F(15, 100)],
    [1, 1, F(25, 100)],
    [1, 2, F(10, 100)],
    [2, 0, F(5, 100)],
    [2, 1, F(20, 100)],
    [2, 2, F(25, 100)],
  ];
  const cells: Cell[] = tab.map(([x, y, p]) => ({ x: F(x), y: F(y), p }));
  const sum = cells.reduce((s, c) => s.add(c.p), ZERO);
  if (!sum.eq(F(1))) throw new Error('p3 的表加起来不是 1');
  const cov = covDef(cells, (c) => c.x, (c) => c.y);
  const vx = varDef(cells, (c) => c.x).toNumber();
  const vy = varDef(cells, (c) => c.y).toNumber();
  // 第二个数：按行的条件平均（每一行的概率除以行和，再按 y 加权），两台减一台
  const rowMean = (x: number): Frac => {
    const row = cells.filter((c) => c.x.eq(F(x)));
    const tot = row.reduce((s0, c) => s0.add(c.p), ZERO);
    const num = row.reduce((s0, c) => s0.add(c.y.mul(c.p)), ZERO);
    return num.mul(new Frac(tot.d, tot.n));
  };
  const m1 = rowMean(1);
  const m2 = rowMean(2);
  return { rho: cov.toNumber() / Math.sqrt(vx * vy), cov, diff: m2.sub(m1), m1, m2 };
}

// ---- p4：两个传感器，误差标准差都是 0.5；工程师按不相关算读数之差的标准差，门槛取它的 2 倍；
// 实际相关系数 0.4。求门槛是实际标准差的几倍。下面的模型分别取 ρ = 0、ρ = 0.4 照定义算差的标准差。 ----
// 造一个有联合密度的具体模型（不用正态）：Z0、Z1、Z2 独立，都服从 [−√3, √3] 上的均匀分布（方差 1），
// e1 = σ(√ρ Z0 + √(1−ρ) Z1)，e2 = σ(√ρ Z0 + √(1−ρ) Z2)。差 e1 − e2 = σ√(1−ρ)(Z1 − Z2)，
// 只依赖 Z1、Z2：在 [−√3, √3]² 上用中点法二重求和照定义算 E((Z1 − Z2)²)，另核 Var e1、Cov(e1, e2)。
function p4Sd(rho: number): { sd: number; checkVar: number; checkCov: number } {
  const sigma = 0.5;
  const a = Math.sqrt(3);
  const N = 1200;
  const h = (2 * a) / N;
  const dens = 1 / (2 * a);
  let m2 = 0;
  for (let i = 0; i < N; i++) {
    const z1 = -a + (i + 0.5) * h;
    for (let j = 0; j < N; j++) {
      const z2 = -a + (j + 0.5) * h;
      m2 += (z1 - z2) ** 2 * dens * dens * h * h;
    }
  }
  const varDiff = sigma * sigma * (1 - rho) * m2;
  // 另用模拟核 Var e1 和 Cov(e1, e2)
  const r = rng(77);
  const u = (): number => (2 * r() - 1) * a;
  let s1 = 0;
  let s11 = 0;
  let s12 = 0;
  let s2 = 0;
  const M = 400000;
  for (let k = 0; k < M; k++) {
    const z0 = u();
    const e1 = sigma * (Math.sqrt(rho) * z0 + Math.sqrt(1 - rho) * u());
    const e2 = sigma * (Math.sqrt(rho) * z0 + Math.sqrt(1 - rho) * u());
    s1 += e1;
    s2 += e2;
    s11 += e1 * e1;
    s12 += e1 * e2;
  }
  const checkVar = s11 / M - (s1 / M) ** 2;
  const checkCov = s12 / M - (s1 / M) * (s2 / M);
  return { sd: Math.sqrt(varDiff), checkVar, checkCov };
}
function p4Value(): { ratio: number; sd0: number; sd: number; checkVar: number; checkCov: number } {
  const r0 = p4Sd(0);
  const r = p4Sd(0.4);
  return { ratio: (2 * r0.sd) / r.sd, sd0: r0.sd, sd: r.sd, checkVar: r.checkVar, checkCov: r.checkCov };
}

// ---- 讲解、例题、图里的数 ----
function lessonNumbers(): string[] {
  const out: string[] = [];
  // 例 1：σ = 20%，各买一半，ρ = 0.5、0、−0.5、1。不套和的方差公式，在具体模型上照定义算：
  // U、V 独立等可能 ±1，X = 8 + 20U，Y = 8 + 20(ρU + √(1−ρ²)V)，枚举 4 格求组合的方差。
  for (const rho of [0.5, 0, -0.5, 1]) {
    const s = Math.sqrt(1 - rho * rho);
    let m = 0;
    let m2 = 0;
    for (const uu of [1, -1])
      for (const vv of [1, -1]) {
        const x = 8 + 20 * uu;
        const y = 8 + 20 * (rho * uu + s * vv);
        const z = (x + y) / 2;
        m += z / 4;
        m2 += (z * z) / 4;
      }
    out.push(`例 1 ρ = ${rho}：组合期望 ${m.toFixed(4)}%，标准差 ${Math.sqrt(m2 - m * m).toFixed(4)}%`);
  }
  // 例 2：单次误差标准差 0.15，分开 9 次取平均；连着 9 个来回除以 9。模拟 + 精确。
  {
    // 误差取 0.01 的整数倍（秒表），造一个离散的、期望 0、标准差恰 0.15 的分布：±0.15 各 1/2。
    // 9 次独立的平均：枚举 2^9 种。
    let m2 = 0;
    for (let mask = 0; mask < 512; mask++) {
      let s = 0;
      for (let k = 0; k < 9; k++) s += mask & (1 << k) ? 0.15 : -0.15;
      m2 += (s / 9) ** 2 / 512;
    }
    out.push(`例 2（1）9 次平均的误差标准差 ${Math.sqrt(m2).toFixed(6)} s；0.15/√36 = ${(0.15 / 6).toFixed(4)}；（2）0.15/9 = ${(0.15 / 9).toFixed(5)} s`);
  }
  // 讲解：X 等可能取 −1, 0, 1，Y = X²
  {
    const cs: Cell[] = [-1, 0, 1].map((v) => ({ x: F(v), y: F(v * v), p: F(1, 3) }));
    out.push(`讲解 Y = X²：Cov = ${covDef(cs, (c) => c.x, (c) => c.y)}，E Y = ${expect(cs, (c) => c.y)}，P(X=0,Y=0) = 1/3，P(X=0)P(Y=0) = ${F(1, 3).mul(F(1, 3))}`);
  }
  // 误区 3：两颗骰子的方差
  {
    const cs: Cell[] = [];
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) cs.push({ x: F(a), y: F(b), p: F(1, 36) });
    out.push(`误区 3：单颗骰子方差 ${varDef(cs, (c) => c.x)}，点数之差的方差 ${varDef(cs, (c) => c.x.sub(c.y))}`);
  }
  // 换单位：收益率用百分数，X、Y 都乘 100，协方差乘 10000
  out.push('相关系数一节：两个都乘 100，协方差乘 100×100 = 10000');
  return out;
}

// ---- 图：从 scatter.svg 读出四幅各 60 个点，重算 ρ、均值，核虚线位置和第四幅的对称 ----
function figureCheck(): string[] {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/probability/covariance/scatter.svg'), 'utf8');
  const parts = svg.split(/<!-- 第 \d 幅 -->/).slice(1);
  const out: string[] = [];
  parts.forEach((part, idx) => {
    const pts = [...part.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [Number(m[1]), -Number(m[2])]);
    const n = pts.length;
    const mx = pts.reduce((s, p) => s + p[0], 0) / n;
    const my = pts.reduce((s, p) => s + p[1], 0) / n;
    let sxx = 0;
    let syy = 0;
    let sxy = 0;
    for (const [x, y] of pts) {
      sxx += (x - mx) ** 2;
      syy += (y - my) ** 2;
      sxy += (x - mx) * (y - my);
    }
    const rho = sxy / Math.sqrt(sxx * syy);
    const lines = [...part.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
    const vline = lines.find((l) => l[0] === l[2]);
    const hline = lines.find((l) => l[1] === l[3]);
    const rect = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(part)!.slice(1).map(Number);
    const inside = pts.every(([x, y]) => x - 2.6 >= rect[0] && x + 2.6 <= rect[0] + rect[2] && -y - 2.6 >= rect[1] && -y + 2.6 <= rect[1] + rect[3]);
    // 正负偏差之积的点数、有没有一对「横大纵小」
    let pos = 0;
    let neg = 0;
    for (const [x, y] of pts) {
      const pr = (x - mx) * (y - my);
      if (pr > 0) pos++;
      else if (pr < 0) neg++;
    }
    let discord = 0;
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) if ((pts[i][0] - pts[j][0]) * (pts[i][1] - pts[j][1]) < 0) discord++;
    let line = `第 ${idx + 1} 幅：${n} 个点，ρ = ${rho.toFixed(4)}，均值 (${mx.toFixed(2)}, ${(-my).toFixed(2)})，虚线 x = ${vline?.[0]}、y = ${hline?.[1]}，点都在框内 ${inside}，偏差之积正 ${pos}、负 ${neg}，反向的点对 ${discord}/${(n * (n - 1)) / 2}`;
    if (idx === 3) {
      // 左右对称：以 mx 为轴，每个点有镜像
      const key = (x: number, y: number): string => `${x.toFixed(1)},${y.toFixed(1)}`;
      const set = new Set(pts.map(([x, y]) => key(x, y)));
      const sym = pts.every(([x, y]) => set.has(key(2 * mx - x, y)));
      // 中间一段（|x − mx| < 15）的点的纵坐标
      const mid = pts.filter(([x]) => Math.abs(x - mx) < 15).map(([, y]) => (-y).toFixed(1));
      const ys = pts.map(([, y]) => -y);
      line += `；左右对称 ${sym}；|x − 均值| < 15 的点的纵坐标 ${mid.join(' ')}；全体纵坐标范围 ${Math.min(...ys).toFixed(1)}–${Math.max(...ys).toFixed(1)}`;
    }
    out.push(line);
  });
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.covariance',
  notes: {
    p1:
      '不套公式：在 1/2 的网格上搜出一个满足全部题设的六格分布列（X 取 3、1 各 1/2，每个 X 值下 Y 取三个等可能的值），' +
      '照定义逐格求偏差之积的期望和 X+Y 的方差，精确为 3/2 和 8。',
    p2:
      '在固定种子的 20000 个随机有限联合分布（2–6 个格、取值 −4..4）上照定义逐条算：A、B、D（复核后 D 是 Var(X+Y) ≤ (σX+σY)²，浮点留 1e-9）没有反例；' +
      'C 反例 Y = −X；E 反例两个：(±1,0)、(0,±1) 各 1/4，Cov(X²,Y²) = −1/4；X 取 −1,0,1、Y = X²，Cov(X²,Y²) = 2/9。选 A、B、D。',
    p3:
      '照定义由表逐格算：Cov = 1/8，Var X = 1/4，Var Y = 211/400，ρ = 0.125/(0.5·√0.5275) ≈ 0.34421；' +
      '第二个数逐行求条件平均（行内概率除以行和、按 y 加权）：一台 9/10、两台 7/5，两台减一台 = 1/2（另核 Cov/Var X 也是 1/2）。',
    p4:
      '造一个有联合密度、不是正态的模型：Z0、Z1、Z2 独立同服从 [−√3, √3] 上的均匀分布，e_i = σ(√ρ Z0 + √(1−ρ) Z_i)；' +
      '差只依赖 Z1、Z2，中点法 1200×1200 照定义求 E((Z1 − Z2)²)，再乘 σ²(1−ρ)；模拟核 Var e1 = 0.25、Cov = 0.1。' +
      'ρ = 0 时差的标准差 √0.5，门槛 2√0.5；ρ = 0.4 时 √0.3；门槛是实际的 2√0.5/√0.3 = 2√(5/3) ≈ 2.58199 倍。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'tuple', value: [r1.cov.toNumber(), r1.varSum.toNumber()] },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [r3.rho, r3.diff.toNumber()] },
      p4: { type: 'number', value: r4.ratio },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 分布 ${r1.cells.map((c) => `(${c.x},${c.y})`).join(' ')}；Cov = ${r1.cov}，Var(X+Y) = ${r1.varSum}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不一定成立'}；${o.why}`);
  const r3 = p3Value();
  console.log(`p3 Cov = ${r3.cov}，ρ = ${r3.rho.toFixed(6)}；一台电视的人家平均 ${r3.m1} 台电脑，两台的 ${r3.m2}，差 ${r3.diff}；另核 Cov/Var X = ${r3.cov.toNumber() / 0.25}`);
  const r4 = p4Value();
  console.log(`p4 按不相关算差的标准差 ${r4.sd0.toFixed(6)}、门槛 ${(2 * r4.sd0).toFixed(6)}；实际 ${r4.sd.toFixed(6)}；倍数 ${r4.ratio.toFixed(6)}；模拟 Var e1 ${r4.checkVar.toFixed(4)}、Cov ${r4.checkCov.toFixed(4)}`);
  for (const l of lessonNumbers()) console.log(l);
  for (const l of figureCheck()) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
