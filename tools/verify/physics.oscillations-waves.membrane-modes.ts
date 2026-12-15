// 独立验算 physics.oscillations-waves.membrane-modes 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 两套算法：
//   一、自己由分离变量推的乘积模 ω² = v²π²(n_x²/ℓ_x² + n_y²/ℓ_y²)；
//   二、不分离变量：矩形上的五点差分 −Δ_h（x、y 同一个步长 h），用带状 LDLᵀ 数负主元（西尔维斯特惯性定律）
//       求「小于 s 的特征值有几个」，对 s 二分得到第 k 个特征值，再把 h 和 h/2 两套网格做理查森外推（误差 O(h²)）；
//       要看形状时用移位的反幂法求特征向量，沿一条一般位置的横线、竖线数变号的次数，得到竖的、横的节线各几条。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.membrane-modes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.oscillations-waves._ow.ts';

/** 矩形 [0, Nx·h] × [0, Ny·h] 内部格点上的五点差分 −Δ_h，边缘为零。编号 idx = (i−1)(Ny−1) + (j−1)。 */
class Grid {
  readonly n: number;
  readonly b: number;
  constructor(
    readonly Nx: number,
    readonly Ny: number,
    readonly h: number,
  ) {
    this.n = (Nx - 1) * (Ny - 1);
    this.b = Ny - 1;
  }
  /** 带状 LDLᵀ 分解 −Δ_h − sI（不选主元）。返回 L 的下带（按行存）和 D。 */
  factor(s: number): { L: Float64Array; D: Float64Array } {
    const { n, b, Ny, h } = this;
    const w = b + 1;
    const L = new Float64Array(n * w); // L[i*w + (i-k)]，k ∈ [i−b, i]
    const D = new Float64Array(n);
    const inv = 1 / (h * h);
    const entry = (i: number, k: number): number => {
      // 原矩阵的 (i, k)，k ≤ i
      if (i === k) return 4 * inv - s;
      if (i - k === 1 && i % (Ny - 1) !== 0) return -inv;
      if (i - k === b) return -inv;
      return 0;
    };
    for (let i = 0; i < n; i++) {
      const k0 = Math.max(0, i - b);
      for (let k = k0; k < i; k++) {
        let v = entry(i, k);
        const m0 = Math.max(k0, k - b);
        for (let m = m0; m < k; m++) v -= L[i * w + (i - m)] * L[k * w + (k - m)] * D[m];
        L[i * w + (i - k)] = v / D[k];
      }
      let d = entry(i, i);
      for (let m = k0; m < i; m++) {
        const l = L[i * w + (i - m)];
        d -= l * l * D[m];
      }
      D[i] = d;
    }
    return { L, D };
  }
  /** 小于 s 的特征值的个数（重数计入）。 */
  countBelow(s: number): number {
    // 二分的中点常是 4/h² 这类二进制整齐的数，会碰上恰好为零的主元（后面全是 NaN）；稍微挪一点再算
    for (let t = 1; t <= 5; t++) {
      const { D } = this.factor(s * (1 + t * Math.PI * 1e-10));
      if (D.every((d) => Number.isFinite(d) && d !== 0)) {
        let c = 0;
        for (const d of D) if (d < 0) c += 1;
        return c;
      }
    }
    throw new Error('主元一直是零');
  }
  /** 第 k 个（从 1 数）特征值，二分。 */
  eig(k: number, hi: number, lo0 = 0, iters = 60): number {
    let lo = lo0;
    let up = hi;
    check(this.countBelow(up) >= k && this.countBelow(lo) < k, '二分的区间框住了第 k 个');
    for (let it = 0; it < iters; it++) {
      const mid = (lo + up) / 2;
      if (this.countBelow(mid) >= k) up = mid;
      else lo = mid;
    }
    return (lo + up) / 2;
  }
  /** 用分解解 (−Δ_h − sI)x = y。 */
  solve(F: { L: Float64Array; D: Float64Array }, y: Float64Array): Float64Array {
    const { n, b } = this;
    const w = b + 1;
    const x = Float64Array.from(y);
    for (let i = 0; i < n; i++) for (let k = Math.max(0, i - b); k < i; k++) x[i] -= F.L[i * w + (i - k)] * x[k];
    for (let i = 0; i < n; i++) x[i] /= F.D[i];
    for (let i = n - 1; i >= 0; i--) for (let k = i + 1; k <= Math.min(n - 1, i + b); k++) x[i] -= F.L[k * w + (k - i)] * x[k];
    return x;
  }
  /** −Δ_h u。 */
  apply(u: Float64Array): Float64Array {
    const { Nx, Ny, h } = this;
    const out = new Float64Array(this.n);
    const at = (i: number, j: number): number => (i < 1 || i > Nx - 1 || j < 1 || j > Ny - 1 ? 0 : u[(i - 1) * (Ny - 1) + (j - 1)]);
    for (let i = 1; i < Nx; i++)
      for (let j = 1; j < Ny; j++) out[(i - 1) * (Ny - 1) + (j - 1)] = (4 * at(i, j) - at(i - 1, j) - at(i + 1, j) - at(i, j - 1) - at(i, j + 1)) / (h * h);
    return out;
  }
  /** 特征值 λ（单重）的特征向量：移位反幂法，起点是伪随机向量；核对残差。 */
  vector(lambda: number): Float64Array {
    const F = this.factor(lambda * (1 - 1e-7));
    let x: Float64Array = new Float64Array(this.n);
    let seed = 12345;
    for (let i = 0; i < this.n; i++) {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      x[i] = seed / 2147483648 - 0.5;
    }
    for (let it = 0; it < 6; it++) {
      x = this.solve(F, x);
      let norm = 0;
      for (const v of x) norm += v * v;
      norm = Math.sqrt(norm);
      for (let i = 0; i < this.n; i++) x[i] /= norm;
    }
    const Ax = this.apply(x);
    let res = 0;
    for (let i = 0; i < this.n; i++) res += (Ax[i] - lambda * x[i]) ** 2;
    check(Math.sqrt(res) < 1e-6 * lambda, '反幂法的残差足够小');
    return x;
  }
  /** 特征向量里竖的、横的节线各几条：沿一条一般位置的横线、竖线数变号。 */
  nodalLines(u: Float64Array): { vertical: number; horizontal: number } {
    const { Nx, Ny } = this;
    const at = (i: number, j: number): number => u[(i - 1) * (Ny - 1) + (j - 1)];
    const changes = (vals: number[]): number => {
      let c = 0;
      for (let k = 1; k < vals.length; k++) if (vals[k] * vals[k - 1] < 0) c += 1;
      return c;
    };
    // 一般位置：取约 0.37 处的格线（不落在 1/2、1/3、1/4 这些节线上）
    const jRow = Math.max(1, Math.round(0.37 * Ny));
    const iCol = Math.max(1, Math.round(0.37 * Nx));
    const row: number[] = [];
    for (let i = 1; i < Nx; i++) row.push(at(i, jRow));
    const col: number[] = [];
    for (let j = 1; j < Ny; j++) col.push(at(iCol, j));
    return { vertical: changes(row), horizontal: changes(col) };
  }
}

/** 长 ℓx = px·u、宽 ℓy = py·u 的矩形，−Δ 的第 1…K 个特征值，网格 m 和 2m（每单位 u 分 m 格）外推。 */
function rectEigs(px: number, py: number, u: number, K: number, m = 10): number[] {
  const out: number[] = [];
  const g1 = new Grid(px * m, py * m, u / m);
  const g2 = new Grid(px * 2 * m, py * 2 * m, u / (2 * m));
  const hi = 7.77 / (u / m) ** 2;
  for (let k = 1; k <= K; k++) {
    const a = g1.eig(k, hi);
    const b = g2.eig(k, a * 1.15, a * 0.999, 50);
    out.push((4 * b - a) / 3);
  }
  return out;
}

/** 乘积模的 −Δ 特征值 π²(n_x²/ℓx² + n_y²/ℓy²)，从小到大，前 K 个（计重数）。 */
function productEigs(lx: number, ly: number, K: number): number[] {
  const vals: number[] = [];
  for (let a = 1; a <= 30; a++) for (let c = 1; c <= 30; c++) vals.push(Math.PI ** 2 * ((a * a) / (lx * lx) + (c * c) / (ly * ly)));
  return vals.sort((p, q) => p - q).slice(0, K);
}

function sameList(num: number[], exact: number[], what: string, tol: number): void {
  check(num.length === exact.length, `${what} 个数`);
  for (let i = 0; i < num.length; i++) agree(num[i], exact[i], `${what} 第 ${i + 1} 个`, tol);
}

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.membrane-modes',
  notes: {
    p1: '一条节线和短边平行（竖的，沿 0.60 m 的方向 2 个半波），两条和长边平行（横的，沿 0.40 m 的方向 3 个半波），是 (n_x, n_y) = (2, 3)，f = (v/2)√(4/0.36 + 9/0.16)，v = 50 m/s。另法：0.60 × 0.40 的差分网格（h = 0.01、0.005），二分出前 12 个特征值、外推，逐个用反幂法求形状、数节线，找出竖 1 横 2 的那一个，f = v√λ/(2π)；并核对它不简并（4n_x² + 9n_y² = 97 只有 (2, 3)）。读反了（竖 2 横 1）会得 176.8 Hz。',
    p2: 'A 取 3 × 2 的矩形：差分求出竖 1 横 0 的那个特征值，和 1.5 × 2 的半块的最低特征值比（相等，对）；B 频率 ∝ √(T/σ)，√(2/0.5) = 2（对）；C 1 × 1 和 2 × 1 的最低特征值外推，基频之比 √(5/8) ≈ 0.79，不是 1/2（错）；D 3 × 2、5 × 3、1.2 × 1 三个矩形：差分求出横 1 竖 0 的 (1, 2) 和竖 1 横 0 的 (2, 1) 两个模，特征值都不同，乘积式的差 3π²(1/ℓy² − 1/ℓx²) ≠ 0（对）；E 4 × 2 的矩形前 10 个特征值里有两个外推后相等（(4, 1) 和 (2, 2)，n_x²/4 + n_y² = 5），说法错。',
    p3: 'ω² ∝ 4n_x² + 25n_y²（长 5、宽 2），基频 29，2 倍对应 116：41、61、89、104 四个值，(2, 2) 的 116 恰好等于 2 倍，不算。另法：5 × 2 的差分网格前 10 个特征值外推，数严格落在 λ₁ 和 4λ₁ 之间的不同值。',
    p4: 'T = S·h、σ = ρ·h，v = √(S/ρ)；正方形基频 f = v√2/(2a)，S = 2ρa²f²。另法：单位正方形差分最低特征值外推（应为 2π²）换算，S = ρ(2πf)²a²/λ₁。',
  },
  compute() {
    // p1（Hz）：0.60 × 0.40，x 沿长边
    const v1 = Math.sqrt(250 / 0.1);
    const g = new Grid(60, 40, 0.01);
    const g2 = new Grid(120, 80, 0.005);
    let found = -1;
    let lamP1 = NaN;
    for (let k = 1; k <= 12; k++) {
      const lam = g.eig(k, 7.77 / 0.01 ** 2);
      const { vertical, horizontal } = g.nodalLines(g.vector(lam));
      if (vertical === 1 && horizontal === 2) {
        check(found === -1, 'p1 只有一个竖 1 横 2 的模');
        found = k;
        lamP1 = (4 * g2.eig(k, lam * 1.15, lam * 0.999, 50) - lam) / 3;
      }
    }
    check(found > 0, 'p1 找到竖 1 横 2 的模');
    const fP1num = (v1 * Math.sqrt(lamP1)) / (2 * Math.PI);
    const fP1 = (v1 / 2) * Math.sqrt((2 / 0.6) ** 2 + (3 / 0.4) ** 2);
    agree(fP1num, fP1, 'p1 频率', 1e-4);
    // 不简并：4n_x² + 9n_y² = 97 的正整数解只有 (2, 3)
    const sols: string[] = [];
    for (let a = 1; a < 6; a++) for (let c = 1; c < 5; c++) if (4 * a * a + 9 * c * c === 97) sols.push(`${a},${c}`);
    check(sols.length === 1 && sols[0] === '2,3', 'p1 这个频率只有一个模');
    const fSwap = (v1 / 2) * Math.sqrt((3 / 0.6) ** 2 + (2 / 0.4) ** 2);
    check(Math.abs(fSwap - fP1) / fP1 > 0.1, 'p1 读反了的答案分得开');

    // p2
    // A：3 × 2 的矩形，竖 1 横 0 的模；半块 1.5 × 2
    const gA = new Grid(30, 20, 0.1);
    const gA2 = new Grid(60, 40, 0.05);
    let lam21 = NaN;
    for (let k = 1; k <= 4; k++) {
      const lam = gA.eig(k, 7.77 / 0.1 ** 2);
      const nl = gA.nodalLines(gA.vector(lam));
      if (nl.vertical === 1 && nl.horizontal === 0) lam21 = (4 * gA2.eig(k, lam * 1.15, lam * 0.999, 50) - lam) / 3;
    }
    const half = rectEigs(3, 4, 0.5, 1)[0]; // 1.5 × 2
    const optA = Math.abs(half - lam21) / lam21 < 1e-3;
    agree(lam21, Math.PI ** 2 * (4 / 9 + 1 / 4), 'p2 A (2,1) 的特征值', 1e-3);
    // B：ω = v√λ，v = √(T/σ)
    const optB = Math.abs(Math.sqrt(2 / 0.5) - 2) < 1e-12;
    // C：1 × 1 和 2 × 1
    const e11 = rectEigs(1, 1, 1, 1, 20)[0];
    const e21 = rectEigs(2, 1, 1, 1, 20)[0];
    const optC = Math.abs(Math.sqrt(e21 / e11) - 0.5) < 1e-3;
    // D：几个长宽不等的矩形，(1,2)、(2,1) 两个形状的特征值
    let optD = true;
    for (const [px, py, u] of [
      [3, 2, 1],
      [5, 3, 1],
      [6, 5, 0.2],
    ] as const) {
      const gd = new Grid(px * 10, py * 10, u / 10);
      let l12 = NaN;
      let l21 = NaN;
      for (let k = 1; k <= 6; k++) {
        const lam = gd.eig(k, 7.77 / (u / 10) ** 2);
        const nl = gd.nodalLines(gd.vector(lam));
        if (nl.vertical === 0 && nl.horizontal === 1) l12 = lam;
        if (nl.vertical === 1 && nl.horizontal === 0) l21 = lam;
      }
      check(Number.isFinite(l12) && Number.isFinite(l21), 'p2 D 找到两个模');
      if (Math.abs(l12 - l21) / l21 < 1e-3) optD = false;
    }
    // E：4 × 2，前 10 个特征值外推后有没有相等的
    const eE = rectEigs(2, 1, 2, 10, 10);
    sameList(eE, productEigs(4, 2, 10), 'p2 E 4×2 的特征值', 1e-3);
    let degenerate = false;
    for (let i = 1; i < eE.length; i++) if (Math.abs(eE[i] - eE[i - 1]) / eE[i] < 1e-3) degenerate = true;
      else check(Math.abs(eE[i] - eE[i - 1]) / eE[i] > 1e-2, 'p2 E 不相等的两个分得开');
    const optE = !degenerate;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：5 × 2
    const e3 = rectEigs(5, 2, 1, 10, 12);
    sameList(e3, productEigs(5, 2, 10), 'p3 5×2 的特征值', 1e-3);
    const lam1 = e3[0];
    const inside: number[] = [];
    for (const lam of e3) {
      const r = lam / lam1;
      if (r > 1 + 1e-3 && r < 4 - 1e-3 && !inside.some((q) => Math.abs(q - r) < 1e-3)) inside.push(r);
    }
    check(e3.some((lam) => Math.abs(lam / lam1 - 4) < 1e-3), 'p3 有一个模恰好在 2 倍上（不算）');
    check(e3[e3.length - 1] / lam1 > 4, 'p3 前 10 个已经越过 2 倍');
    const exact3: number[] = [];
    for (let a = 1; a <= 10; a++)
      for (let c = 1; c <= 5; c++) {
        const q = 4 * a * a + 25 * c * c;
        if (q > 29 && q < 116 && !exact3.includes(q)) exact3.push(q);
      }
    const p3 = agree(inside.length, exact3.length, 'p3 个数', 0);

    // p4（MPa）
    const rho = 3100;
    const a4 = 1e-3;
    const f4 = 160e3;
    const lamSq = rectEigs(1, 1, 1, 1, 20)[0]; // 单位正方形
    agree(lamSq, 2 * Math.PI ** 2, 'p4 单位正方形的最低特征值', 1e-4);
    const Snum = (rho * (2 * Math.PI * f4) ** 2 * a4 * a4) / lamSq;
    const S = 2 * rho * a4 * a4 * f4 * f4;
    const p4 = agree(Snum, S, 'p4 拉应力', 1e-4) / 1e6;

    return {
      p1: { type: 'number', value: fP1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
