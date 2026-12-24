// 独立验算 math.pde.bessel-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 题面给了零点、最大值的近似值，标准答案按题面的值算；近似值本身另外核对（四位小数以内一致），每道题再用不经过「j_mn」的办法核一遍：
//   一、有界的径向解：从 r 很小处的 r^m 起步，用四阶龙格-库塔法积 R″ + R′/r + (k² − m²/r²)R = 0，扫 k 找 R(a) = 0（打靶，不用级数、不用零点表）；
//   二、二维极坐标有限体积格式（不分离变量）：共轭梯度反迭代求最低特征值；显式中心差分直接解波动方程；
//   三、排次序的题（p1）：用打靶求每个 m 的固有频率，再固定频率积有界的径向解，数它在膜里面有几个零点，核对一个也没有漏。
// 单独运行：npx tsx tools/verify/math.pde.bessel-functions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, d1, d2, rk4Vec, simpson } from './math.ode._numeric.ts';

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

/** J_m(x)：积分表示 (1/π)∫₀^π cos(mτ − x sin τ)dτ，中点公式 400 段（周期解析函数，指数收敛）。 */
function J(m: number, x: number): number {
  const n = 400;
  let s = 0;
  for (let k = 0; k < n; k++) {
    const tau = (Math.PI * (k + 0.5)) / n;
    s += Math.cos(m * tau - x * Math.sin(tau));
  }
  return s / n;
}

/** 幂级数 Σ (−1)^k/(k!(m+k)!) (x/2)^{m+2k}，只用来核对上面的积分表示（x ≤ 12 时双精度够用）。 */
function Jseries(m: number, x: number): number {
  let term = 1;
  for (let k = 1; k <= m; k++) term *= x / 2 / k;
  let s = term;
  for (let k = 1; k < 80; k++) {
    term *= (-(x / 2) * (x / 2)) / (k * (m + k));
    s += term;
  }
  return s;
}

/**
 * 有界的径向解在 r = a 处的值和导数：R″ + R′/r + (k² − m²/r²)R = 0，从 r₀ = 10⁻³a 处 R = (r₀/a)^m(1 − k²r₀²/(4(m+1))) 起步，
 * 用四阶龙格-库塔法积到 a。返回 [R(a), R′(a)]。起步时 m ≥ 0 的无界解没有混进来（它的导数符号不同，且起步值是按有界解取的）。
 */
function boundedRadial(m: number, k: number, a: number, steps = 6000): [number, number] {
  const r0 = 1e-3 * a;
  const corr = (k * r0) ** 2 / (4 * (m + 1));
  const R0 = 1 - corr;
  const dR0 = (m * (1 - corr) - 2 * corr) / r0;
  // 用 s = ln r 作自变量，方程变成 R_ss = (m² − k²r²)R，没有奇点
  const Y = rk4Vec((s, [R, P]) => [P, (m * m - (k * Math.exp(s)) ** 2) * R], Math.log(r0), [R0, dR0 * r0], Math.log(a), steps);
  // 统一的缩放无关紧要
  return [Y[0], Y[1] / a];
}

/** 第 n 个使有界解在 r = a 处为零的 k（打靶，扫 k 再二分），k 从 0 起逐步扫。 */
function radialWaveNumber(m: number, n: number, a: number): number {
  const g = (k: number): number => boundedRadial(m, k, a, 1500)[0];
  let found = 0;
  let lo = 1e-6 / a;
  let glo = g(lo);
  const dk = 0.05 / a;
  for (let hi = lo + dk; hi < 60 / a; hi += dk) {
    const ghi = g(hi);
    if (glo * ghi < 0) {
      found += 1;
      if (found === n) return bisect((k) => boundedRadial(m, k, a, 3000)[0], lo, hi, 60);
    }
    lo = hi;
    glo = ghi;
  }
  throw new Error('没找到径向的特征值');
}

/**
 * 有限体积的 −Δ，扇形 0 < r < a、0 < θ < α，两条直边和圆弧 u = 0。
 * r 取半格点 (i+½)h（原点的通量因 r = 0 自动为零），θ 取 j·hθ（j = 1…M−1）。
 * 记 W = diag(r_i)（单位面积），K 是对称的刚度矩阵：(K u)/(W) 近似 −Δu。
 */
class SectorGrid {
  readonly N: number;
  readonly M: number;
  readonly h: number;
  readonly ht: number;
  constructor(readonly a: number, alpha: number, N: number, M: number) {
    this.N = N;
    this.M = M;
    this.h = a / N;
    this.ht = alpha / M;
  }
  idx(i: number, j: number): number {
    return i * (this.M - 1) + (j - 1);
  }
  get size(): number {
    return this.N * (this.M - 1);
  }
  r(i: number): number {
    return (i + 0.5) * this.h;
  }
  applyK(u: Float64Array, out: Float64Array): void {
    const { N, M, h, ht } = this;
    for (let i = 0; i < N; i++) {
      const ri = this.r(i);
      const rp = (i + 1) * h;
      const rm = i * h;
      const ct = 1 / (ri * ht * ht);
      for (let j = 1; j < M; j++) {
        const c = u[this.idx(i, j)];
        // 外边界 r = a 在半格处：虚格点 u_N = −u_{N−1}
        const up = i + 1 < N ? u[this.idx(i + 1, j)] : -c;
        const dn = i > 0 ? u[this.idx(i - 1, j)] : 0;
        const l = j > 1 ? u[this.idx(i, j - 1)] : 0;
        const rr = j + 1 < M ? u[this.idx(i, j + 1)] : 0;
        const radial = (rp * (up - c) - rm * (c - dn)) / (h * h);
        out[this.idx(i, j)] = -(radial + (l + rr - 2 * c) * ct);
      }
    }
  }
  weight(i: number): number {
    return this.r(i);
  }
  applyW(u: Float64Array, out: Float64Array): void {
    for (let i = 0; i < this.N; i++) for (let j = 1; j < this.M; j++) out[this.idx(i, j)] = this.r(i) * u[this.idx(i, j)];
  }
}

const dotv = (u: Float64Array, v: Float64Array): number => {
  let s = 0;
  for (let i = 0; i < u.length; i++) s += u[i] * v[i];
  return s;
};

/** 共轭梯度解 K x = b（K 对称正定）。 */
function cg(grid: SectorGrid, b: Float64Array, tol = 1e-12): Float64Array {
  const n = b.length;
  const x = new Float64Array(n);
  const r = Float64Array.from(b);
  const p = Float64Array.from(b);
  const Kp = new Float64Array(n);
  let rr = dotv(r, r);
  const stop = tol * tol * rr;
  for (let it = 0; it < 20_000 && rr > stop; it++) {
    grid.applyK(p, Kp);
    const alpha = rr / dotv(p, Kp);
    for (let i = 0; i < n; i++) {
      x[i] += alpha * p[i];
      r[i] -= alpha * Kp[i];
    }
    const next = dotv(r, r);
    const beta = next / rr;
    for (let i = 0; i < n; i++) p[i] = r[i] + beta * p[i];
    rr = next;
  }
  return x;
}

/** 最低的 λ（K u = λ W u）和振型：反迭代，初始向量是处处为正的随机向量。 */
function lowestMode(grid: SectorGrid): { lambda: number; u: Float64Array } {
  const n = grid.size;
  let u = Float64Array.from({ length: n }, (_, k) => 1 + 0.3 * Math.sin(12.9898 * (k + 1)));
  let lambda = 0;
  for (let it = 0; it < 60; it++) {
    const rhs = new Float64Array(n);
    grid.applyW(u, rhs);
    const x = cg(grid, rhs);
    const Wx = new Float64Array(n);
    grid.applyW(x, Wx);
    const Kx = new Float64Array(n);
    grid.applyK(x, Kx);
    const next = dotv(x, Kx) / dotv(x, Wx);
    const s = Math.sqrt(dotv(x, Wx));
    u = x.map((v) => v / s);
    if (Math.abs(next - lambda) < 1e-12 * next) return { lambda: next, u };
    lambda = next;
  }
  return { lambda, u };
}

/** 步长减半外推（误差是步长的平方量级）。 */
const extrapolate2 = (coarse: number, fine: number): number => fine + (fine - coarse) / 3;

/**
 * 正方形格点上数 f 的正负区域有多少块（单位圆里、4 连通）。只看 |f| > tol 的格点：节线交叉处，斜着的格子会把对角的两块
 * 连起来，把 |f| 很小的一条带子去掉就分得开；块的个数因此等于 |f| > tol 的块数（每一块的 |f| 都有大于 tol 的地方）。
 */
function countPieces(f: (x: number, y: number) => number, N: number, tol: number, minCells = 30): number {
  const sign = new Int8Array(N * N);
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const x = -1 + (2 * (i + 0.5)) / N;
      const y = -1 + (2 * (j + 0.5)) / N;
      if (x * x + y * y >= 1) continue;
      const v = f(x, y);
      sign[i * N + j] = v > tol ? 1 : v < -tol ? -1 : 0;
    }
  const seen = new Uint8Array(N * N);
  let pieces = 0;
  for (let start = 0; start < N * N; start++) {
    if (sign[start] === 0 || seen[start]) continue;
    const s = sign[start];
    const stack = [start];
    seen[start] = 1;
    let cells = 0;
    while (stack.length > 0) {
      const p = stack.pop() as number;
      cells += 1;
      const i = Math.floor(p / N);
      const j = p % N;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ii = i + di;
        const jj = j + dj;
        if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue;
        const q = ii * N + jj;
        if (sign[q] === s && !seen[q]) {
          seen[q] = 1;
          stack.push(q);
        }
      }
    }
    if (cells >= minCells) pieces += 1;
  }
  return pieces;
}

// 题面给的近似值
const j = { j11: 3.8317, j21: 5.1356, j31: 6.3802, j41: 7.5883 };

export const verification: Verification = {
  lesson: 'math.pde.bessel-functions',
  notes: {
    p1:
      '办法一：由积分表示扫 J_m（m = 0…40）的零点，从 x = max(1, m) 起（第一个正零点总大于 m），取 2j01 到 4j01 之间的从小到大排，找相差最小的相邻两个，得 (0,3)、(5,1)，高 1.361%；题面列的四个零点和讲解的表合起来正好是 10 以内的全部零点，按题面的四位小数算也是 1.361%。' +
      '办法二：不用积分表示，用龙格-库塔法打靶求 m = 0…9 的固有频率，另排一遍，挑出同样的两个，百分数相差 < 1e-4；再在 k = 2j01、4j01 处数有界的径向解在膜里面变号几次（m = 0…25），个数之差是 8，说明没有漏。直径的条数用 cos mθ 绕一圈变号的次数除以 2 核对。' +
      '另核对解答里的频率表、各行比前一行高的百分数、只差不到四分之一个半音、漏看 j51 时的 2.8%、400 到 800 赫兹之间的 34 个。',
    p2:
      'A：核对它满足 u_tt = c²Δu（数值差分），再看 r = a 处的值 J1(j01)cosθcos(…)：不为零，不满足边缘固定，判错。' +
      'B：在单位圆里对 J2(j23 r)cos2(θ − θ₀)按正负 4 连通数块（去掉 |f| 很小的一条带子，免得节线交叉处斜着连通），1001 × 1001、701 × 701、1201 × 1201 三种格子、三个 θ₀ 各数一遍，都等于 12。' +
      'C：辛普森公式积分，取 a = 1、2.3、0.2 各算一次，值大于 0.01a²，判错（对照同一 m 的两个不同零点的积分为零）。' +
      'D：打靶求 m = 0…3、n = 1…3 在 a = 1、a = 2、c = 3 时的频率，比值和 1/2 相差 < 1e-7。E：打靶求两面膜（a = 1，c = 1 与 a = 0.37，c = 25）的 (1,2) 与 (1,1) 的频率之比，相差 < 1e-7。',
    p3:
      '按题面的 j21 ≈ 5.1356 算 f = 50·5.1356/(2π·0.30)。核对：四分之一圆盘上二维极坐标有限体积格式（60 × 60、120 × 120，不分离变量），共轭梯度反迭代求最低的特征值、外推，' +
      'c√λ/(2π) 和它相差 < 2e-4（相对）；另用打靶核对 j11、j21、j31、j41 的四位小数（脚本开头）；反迭代的振型在固定 r 处沿 θ 的形状和 sin 2θ 相差 < 1e-3（不分离变量也得到它）。',
    p4:
      '按题面的数算 3·0.4865/(2·5.1356)。核对：不分离变量，把四分之一圆盘（sin2θ 在两条直边上一直是 0）的波动方程用显式中心差分从 u = 0、u_t = 3J2(j21 r)sin2θ 推进两个周期，' +
      '各点各时刻 |u| 的最大值（48 × 32、96 × 64 外推）和它相差 < 0.2%；另核对 J2 在 [0, j21] 上的最大值四位小数是 0.4865。',
  },
  compute() {
    // 积分表示和级数相符；零点的近似值和打靶相符
    for (const m of [0, 1, 2, 3, 4])
      for (const x of [0.3, 1.7, 3.1, 6.4, 9.8]) check(Math.abs(J(m, x) - Jseries(m, x)) < 1e-10, `J_${m}(${x}) 两种算法`);
    const zero = (m: number, n: number): number => radialWaveNumber(m, n, 1);
    check(Math.abs(zero(1, 1) - j.j11) < 5e-5, 'j11 四位小数');
    check(Math.abs(zero(2, 1) - j.j21) < 5e-5, 'j21 四位小数');
    check(Math.abs(zero(3, 1) - j.j31) < 5e-5, 'j31 四位小数');
    check(Math.abs(zero(4, 1) - j.j41) < 5e-5, 'j41 四位小数');
    for (const [m, n, v] of [[0, 1, 2.4048], [0, 2, 5.5201], [1, 2, 7.0156]] as [number, number, number][]) check(Math.abs(zero(m, n) - v) < 6e-5, `j${m}${n}`);

    // ---- p1 ----
    // 办法一：扫零点，不同的 m 混在一起排。J_m 的第一个正零点大于 m，所以从 max(1, m) 起扫，m > 40 的都在 40 以外。
    const zeros1: { m: number; x: number }[] = [];
    for (let m = 0; m <= 40; m++) {
      let lo = Math.max(1, m);
      for (let hi = lo + 0.02; hi < 20; hi += 0.02) {
        if (J(m, lo) * J(m, hi) < 0) zeros1.push({ m, x: bisect((x) => J(m, x), lo, hi, 60) });
        lo = hi;
      }
    }
    zeros1.sort((p, q) => p.x - q.x);
    const j01 = zeros1[0].x;
    const between = (lo: number, hi: number): number => zeros1.filter((z) => z.x > lo * j01 * (1 + 1e-9) && z.x <= hi * j01).length;
    const octave2 = zeros1.filter((z) => z.x > 2 * j01 && z.x < 4 * j01);
    /** 从小到大排好的一列里挨得最近的相邻两个：两个的 m，后一个比前一个高百分之几。 */
    const closest = (list: { m: number; x: number }[]): [number, number, number] => {
      let best = 1;
      for (let i = 2; i < list.length; i++) if (list[i].x - list[i - 1].x < list[best].x - list[best - 1].x) best = i;
      return [list[best - 1].m, list[best].m, 100 * (list[best].x / list[best - 1].x - 1)];
    };
    const p1 = closest(octave2);
    // 标准答案按题面的四位小数算：扫出的零点先取四位小数，再排、再比
    const p1Rounded = closest(octave2.map((z) => ({ m: z.m, x: Math.round(z.x * 1e4) / 1e4 })));
    check(p1Rounded[0] === p1[0] && p1Rounded[1] === p1[1] && Math.abs(p1[2] - p1Rounded[2]) < 1e-3, 'p1 按题面的零点算');
    // 直径的条数：绕一圈（避开节线起步）变号的次数的一半
    const diameters = (m: number): number => {
      let flips = 0;
      const g = (i: number): number => Math.cos(m * ((2 * Math.PI * (i + 0.3)) / 1000));
      for (let i = 0; i < 1000; i++) if (g(i) * g(i + 1) < 0) flips += 1;
      return flips / 2;
    };
    check(diameters(p1[0]) === p1[0] && diameters(p1[1]) === p1[1], 'p1 直径的条数');
    check(between(4, 8) === 34, `p1 第三个八度 ${between(4, 8)}`);
    // 题面加讲解的表 = 10 以内的全部零点
    const listed = [2.405, 3.832, 5.136, 6.38, 5.52, 7.016, 8.417, 9.761, 8.6537, 7.5883, 8.7715, 9.9361].sort((a, b) => a - b);
    const below10 = zeros1.filter((z) => z.x < 10);
    check(below10.length === listed.length && below10.every((z, i) => Math.abs(z.x - listed[i]) < 6e-4), 'p1 10 以内的零点');
    // 解答里的频率表
    for (const v of [8.6537, 7.5883, 8.7715, 9.9361]) check(below10.some((z) => Math.abs(z.x - v) < 5.1e-5), `p1 四位小数 ${v}`);
    const table1 = octave2.map((z) => Math.round((100 * z.x) / j01));
    check(table1.join() === '214,230,265,292,316,350,360,365', `p1 频率表 ${table1.join()}`);
    const steps1 = octave2.slice(1).map((z, i) => (100 * (z.x / octave2[i].x - 1)).toFixed(1));
    check(steps1.join() === '7.5,15.6,10.0,8.2,10.9,2.8,1.4', `p1 比前一个高 ${steps1.join()}`);
    check(12 * Math.log2(1 + p1[2] / 100) < 0.25 && Math.abs(100 * (2 ** (1 / 12) - 1) - 5.9) < 0.05, 'p1 半音');
    const missed = closest(octave2.filter((z) => z.m !== 5));
    check(missed[0] === 2 && missed[1] === 0 && Math.abs(missed[2] - 2.8) < 0.05, 'p1 漏看 j51');
    for (const f of [2, 4]) check(zeros1.every((z) => Math.abs(z.x - f * j01) > 0.1), `p1 离分界 ${f} 太近`);
    // 办法二：打靶求各个 m 的固有频率，另排一遍；再核对没有漏：数有界的径向解在膜里面的零点，自变量 s = ln r，方程 R_ss = (m² − k²r²)R
    const modesBelow = (k: number): number => {
      let total = 0;
      for (let m = 0; m <= 25; m++) {
        const s0 = Math.log(1e-2);
        const n = 4000;
        const h = -s0 / n;
        let y: number[] = [1, m === 0 ? -((k * 1e-2) ** 2) / 2 : m];
        for (let i = 0; i < n; i++) {
          const next = rk4Vec((s, [R, P]) => [P, (m * m - (k * Math.exp(s)) ** 2) * R], s0 + i * h, y, s0 + (i + 1) * h, 1);
          if (next[0] * y[0] < 0) total += 1;
          y = next;
        }
      }
      return total;
    };
    const low = modesBelow(j01 * (1 + 1e-6));
    const mid = modesBelow(2 * j01);
    const high = modesBelow(4 * j01);
    const shot: { m: number; x: number }[] = [];
    for (let m = 0; m <= 9; m++)
      for (let n = 1; ; n++) {
        const x = zero(m, n);
        if (x >= 4 * j01) break;
        if (x > 2 * j01) shot.push({ m, x });
      }
    shot.sort((p, q) => p.x - q.x);
    check(low === 1 && high - mid === shot.length && shot.length === octave2.length, `p1 个数 ${low}、${mid}、${high}、${shot.length}`);
    const viaShooting = closest(shot);
    check(viaShooting[0] === p1[0] && viaShooting[1] === p1[1] && Math.abs(viaShooting[2] - p1[2]) < 1e-4, `p1 办法二 ${viaShooting}`);

    // ---- p2 ----
    const truth: boolean[] = [];
    // A：c = 1.3，a = 0.8
    {
      const a = 0.8;
      const c = 1.3;
      const j01 = zero(0, 1);
      const u = (r: number, th: number, t: number): number => J(1, (j01 * r) / a) * Math.cos(th) * Math.cos((c * j01 * t) / a);
      const uxy = (x: number, y: number, t: number): number => u(Math.hypot(x, y), Math.atan2(y, x), t);
      for (const [x, y, t] of [[0.2, 0.1, 0.3], [-0.4, 0.3, 1.1], [0.1, -0.5, 0.7]]) {
        const lap = d2((s) => uxy(x + s, y, t), 0, 1e-2) + d2((s) => uxy(x, y + s, t), 0, 1e-2);
        const tt = d2((s) => uxy(x, y, t + s), 0, 1e-2);
        check(Math.abs(tt - c * c * lap) < 1e-5, 'p2 A 满足波动方程');
      }
      const edge = Math.abs(J(1, j01));
      check(edge > 0.5, `p2 A 边缘的 |J1(j01)| = ${edge}`);
      truth.push(edge < 1e-9);
    }
    // B：数块
    {
      const j23 = zero(2, 3);
      const f = (rot: number) => (x: number, y: number): number => J(2, j23 * Math.hypot(x, y)) * Math.cos(2 * (Math.atan2(y, x) - rot));
      // J2 预先打表（线性插值），避免每个格点都做 400 段积分
      const table = Array.from({ length: 4001 }, (_, k) => J(2, (j23 * k) / 4000));
      const fast = (rot: number) => (x: number, y: number): number => {
        const s = Math.hypot(x, y) * 4000;
        const k = Math.min(3999, Math.floor(s));
        return (table[k] + (table[k + 1] - table[k]) * (s - k)) * Math.cos(2 * (Math.atan2(y, x) - rot));
      };
      check(Math.abs(f(0)(0.3, 0.4) - fast(0)(0.3, 0.4)) < 1e-6, 'p2 B 打表');
      const counts = [countPieces(fast(0.11), 1001, 0.02), countPieces(fast(0.48), 701, 0.02), countPieces(fast(0.9), 1201, 0.01)];
      check(counts.every((c) => c === counts[0]), `p2 B 几种格子 ${counts}`);
      truth.push(counts[0] === 12);
    }
    // C
    {
      const j01 = zero(0, 1);
      const j11 = zero(1, 1);
      const values = [1, 2.3, 0.2].map((a) => simpson((r) => J(0, (j01 * r) / a) * J(1, (j11 * r) / a) * r, 0, a, 2000) / (a * a));
      check(values.every((v) => v > 0.01), `p2 C ${values}`);
      // 对照：同一阶 m 的不同零点带权 r 正交
      const j02 = zero(0, 2);
      const same = simpson((r) => J(0, j01 * r) * J(0, j02 * r) * r, 0, 1, 4000);
      check(Math.abs(same) < 1e-9, `同一阶不同零点的积分 ${same}`);
      truth.push(values.every((v) => Math.abs(v) < 1e-9));
    }
    // D：半径加倍
    {
      const ok = [0, 1, 2, 3].every((m) => [1, 2, 3].every((n) => Math.abs((3 * radialWaveNumber(m, n, 2)) / (3 * radialWaveNumber(m, n, 1)) - 0.5) < 1e-7));
      truth.push(ok);
    }
    // E：不同的膜
    {
      const r1 = radialWaveNumber(1, 2, 1) / radialWaveNumber(1, 1, 1);
      const r2 = (25 * radialWaveNumber(1, 2, 0.37)) / (25 * radialWaveNumber(1, 1, 0.37));
      truth.push(Math.abs(r1 - r2) < 1e-7);
    }
    const p2 = truth.map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    const a3 = 0.3;
    const c3 = 50;
    const p3 = (c3 * j.j21) / (2 * Math.PI * a3);
    const grid60 = new SectorGrid(a3, Math.PI / 2, 60, 60);
    const mode60 = lowestMode(grid60);
    const lambda3 = extrapolate2(mode60.lambda, lowestMode(new SectorGrid(a3, Math.PI / 2, 120, 120)).lambda);
    // 振型：固定 r（取第 35 格），沿 θ 的形状应是 sin 2θ
    {
      const row = Array.from({ length: 59 }, (_, q) => mode60.u[grid60.idx(35, q + 1)]);
      const mid = row[29];
      for (let q = 0; q < 59; q++) check(Math.abs(row[q] / mid - Math.sin(2 * (q + 1) * grid60.ht)) < 1e-3, 'p3 最低振型的角向形状是 sin 2θ');
    }
    const f3 = (c3 * Math.sqrt(lambda3)) / (2 * Math.PI);
    check(Math.abs(f3 - p3) < 2e-4 * p3, `p3 有限体积 ${f3}，按题面的值 ${p3}`);

    // ---- p4 ----
    const p4 = (3 * 0.4865) / (2 * j.j21);
    const peak = simulatePeak(48, 32);
    const peak2 = simulatePeak(96, 64);
    const peakX = extrapolate2(peak, peak2);
    check(Math.abs(peakX - p4) < 2e-3 * p4, `p4 差分 ${peakX}，按题面的值 ${p4}`);
    let top = 0;
    for (let k = 0; k <= 20_000; k++) top = Math.max(top, J(2, (j.j21 * k) / 20_000));
    check(Math.abs(top - 0.4865) < 5e-5, `J2 的最大值 ${top}`);
    // 导数为零处
    const peakX2 = bisect((x) => d1((y) => J(2, y), x, 1e-3), 2.5, 3.6);
    check(Math.abs(J(2, peakX2) - top) < 1e-6, 'J2 的最大值点');

    return {
      p1: { type: 'tuple', value: p1Rounded },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

/**
 * p4 的直接模拟：半径 1、c = 2，四分之一圆盘（sin 2θ 在 θ = 0、π/2 上一直为零，奇延拓回整个圆盘），
 * u = 0、u_t = 3J2(j21 r) sin 2θ，显式中心差分，推进约两个周期，返回出现过的最大 |u|（每步取格点最大值，再对时间用抛物线插值求峰值）。
 */
function simulatePeak(N: number, M: number): number {
  const c = 2;
  const grid = new SectorGrid(1, Math.PI / 2, N, M);
  const n = grid.size;
  const j21 = j.j21;
  const psi = new Float64Array(n);
  for (let i = 0; i < N; i++) for (let jj = 1; jj < M; jj++) psi[grid.idx(i, jj)] = 3 * J(2, j21 * grid.r(i)) * Math.sin(2 * jj * grid.ht);
  const rmin = grid.r(0);
  const dt = 0.5 / (c * Math.sqrt(1 / grid.h ** 2 + 1 / (rmin * grid.ht) ** 2)) * 1;
  const steps = Math.ceil((2 * 2 * Math.PI) / (c * j21) / dt);
  let prev = new Float64Array(n);
  let cur = Float64Array.from(psi, (v) => v * dt); // u(0) = 0，第一步 u¹ = Δt·ψ（加速度在 u = 0 处为零，误差三阶）
  const K = new Float64Array(n);
  let best = 0;
  // 记录幅度最大的格点随时间的值，逐步取极大
  let m2 = 0;
  let m1 = cur.reduce((s, v) => Math.max(s, Math.abs(v)), 0);
  for (let s = 1; s < steps; s++) {
    grid.applyK(cur, K);
    const next = new Float64Array(n);
    for (let i = 0; i < N; i++)
      for (let jj = 1; jj < M; jj++) {
        const p = grid.idx(i, jj);
        next[p] = 2 * cur[p] - prev[p] - (dt * dt * c * c * K[p]) / grid.weight(i);
      }
    const m0 = next.reduce((acc, v) => Math.max(acc, Math.abs(v)), 0);
    // 三个连续时刻的格点最大值出现峰：抛物线插值
    if (m1 >= m2 && m1 >= m0) {
      const denom = m2 - 2 * m1 + m0;
      const offset = denom === 0 ? 0 : (0.5 * (m2 - m0)) / denom;
      best = Math.max(best, m1 - 0.25 * (m2 - m0) * offset);
    }
    m2 = m1;
    m1 = m0;
    prev = cur;
    cur = next;
  }
  // 格点上取到的最大值比连续的最大值略小（最高点不一定落在格点上），按初速度的取样误差等比修正
  return best * spaceCorrection(psi);
}

/** 格点上 J2(j21 r)sin2θ 的最大值和连续的最大值之比的倒数（修正取样误差）。 */
function spaceCorrection(psi: Float64Array): number {
  let gridMax = 0;
  for (let i = 0; i < psi.length; i++) gridMax = Math.max(gridMax, Math.abs(psi[i]));
  let top = 0;
  for (let k = 0; k <= 4000; k++) top = Math.max(top, 3 * J(2, (j.j21 * k) / 4000));
  return top / gridMax;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
