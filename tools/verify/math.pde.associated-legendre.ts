// 独立验算 math.pde.associated-legendre 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// P_l^m 按讲解的定义取 (1−x²)^{m/2} d^mP_l/dx^m（不带 (−1)^m），P_l 由勒让德方程的幂级数递推得到、除以 x = 1 处的值；
// 另外每题都换一条不靠「由 P_l 求导，再配 r^l」的路核一遍：
//   一、拉普拉斯积分 (l+m)!/(π·l!)·|∫₀^π (x + i√(1−x²)cos t)^l cos mt dt| 给出 |P_l^m(x)|；
//   二、连带勒让德方程令 x = tanh τ 后是 y″ = (m² − λ sech²τ)y，没有奇点，直接积分看两端有没有有界解；
//   三、三维差分的拉普拉斯算子查 Δu = 0；把只依赖方向的函数延成零次齐次函数，Δ 在单位球面上就给出角向的特征值；
//   四、同心球面之间的问题另用 (r, θ) 上的差分直接解（只把 sinφ 分出来，不用任何勒让德函数）；
//   五、球内的狄利克雷问题用三维泊松积分，不分离变量；另用三次调和多项式拟合。
// 单独运行：npx tsx tools/verify/math.pde.associated-legendre.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, gaussLegendreRule } from './math.analysis._numeric.ts';
import { rk4Vec, solveLinear } from './math.ode._numeric.ts';

type F3 = (x: number, y: number, z: number) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

/** 多项式，c[j] 是 x^j 的系数。 */
type Poly = number[];
const polyAt = (c: Poly, x: number): number => c.reduceRight((s, v) => s * x + v, 0);
const polyD = (c: Poly): Poly => c.slice(1).map((v, j) => v * (j + 1));

/** 次数 l 的勒让德多项式：(j+2)(j+1) a_{j+2} = [j(j+1) − l(l+1)] a_j，再除以 x = 1 处的值。 */
function legendreFromEquation(l: number): Poly {
  const c: Poly = new Array(l + 1).fill(0);
  c[l % 2] = 1;
  for (let j = l % 2; j + 2 <= l; j += 2) c[j + 2] = ((j * (j + 1) - l * (l + 1)) / ((j + 2) * (j + 1))) * c[j];
  const at1 = polyAt(c, 1);
  return c.map((v) => v / at1);
}

/** 按定义：P_l^m(x) = (1−x²)^{m/2} d^mP_l/dx^m，0 ≤ m ≤ l。 */
function assoc(l: number, m: number): (x: number) => number {
  let c = legendreFromEquation(l);
  for (let k = 0; k < m; k++) c = polyD(c);
  return (x) => (1 - x * x) ** (m / 2) * polyAt(c, x);
}

const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
const RULE = gaussLegendreRule(24);

/** 拉普拉斯积分给出的 |P_l^m(x)|。 */
function laplaceIntegral(l: number, m: number, x: number): number {
  const s = Math.sqrt(1 - x * x);
  const part = (im: boolean): number =>
    gaussLegendre(
      (t) => {
        const rho = Math.hypot(x, s * Math.cos(t)) ** l;
        const arg = l * Math.atan2(s * Math.cos(t), x);
        return rho * (im ? Math.sin(arg) : Math.cos(arg)) * Math.cos(m * t);
      },
      [0, 1, 2, Math.PI],
      RULE,
    );
  return ((factorial(l + m) / factorial(l)) * Math.hypot(part(false), part(true))) / Math.PI;
}

/** 三维中心差分的拉普拉斯算子（四阶），步长 h。 */
function laplacian(u: F3, x: number, y: number, z: number, h = 1e-2): number {
  const dir = (dx: number, dy: number, dz: number): number =>
    (-u(x + 2 * dx, y + 2 * dy, z + 2 * dz) + 16 * u(x + dx, y + dy, z + dz) - 30 * u(x, y, z) + 16 * u(x - dx, y - dy, z - dz) - u(x - 2 * dx, y - 2 * dy, z - 2 * dz)) / (12 * h * h);
  return dir(h, 0, 0) + dir(0, h, 0) + dir(0, 0, h);
}

/** 把球坐标的函数 f(r, θ, φ) 写成直角坐标的函数。 */
const sph =
  (f: (r: number, th: number, ph: number) => number): F3 =>
  (x, y, z) => {
    const r = Math.hypot(x, y, z);
    return f(r, Math.acos(z / r), Math.atan2(y, x));
  };

/** z 轴以外的一组点。 */
const PTS: [number, number, number][] = [
  [1.2, 0.3, 0.9],
  [0.7, -0.6, 0.4],
  [2, 0.1, 0.1],
  [-0.8, 1.1, -0.7],
  [0.4, 0.4, 1.4],
  [-0.5, -0.9, 0.2],
];

/**
 * 连带勒让德方程令 x = tanh τ：y″ = (m² − λ sech²τ) y。偶解（1, 0）、奇解（0, 1）从 0 积到 τ，
 * 返回各自的 (y′ + m y)/(2m) · e^{−mτ}（m ≥ 1）：τ → ∞ 时它趋于 e^{mτ} 一项的系数，不为零就无界。
 * 势是偶的，所以一个解在两端都有界，当且仅当它的偶部、奇部各自在 τ → +∞ 有界；
 * 因此存在非零的两端有界解，当且仅当偶解的系数或奇解的系数是零。
 */
function growth(lambda: number, m: number, tau: number): { even: number; odd: number } {
  const F = (t: number, Y: number[]): number[] => [Y[1], (m * m - lambda / Math.cosh(t) ** 2) * Y[0]];
  const run = (y0: number[]): number => {
    const Y = rk4Vec(F, 0, y0, tau, 40_000);
    return ((Y[1] + m * Y[0]) / (2 * m)) * Math.exp(-m * tau);
  };
  return { even: run([1, 0]), odd: run([0, 1]) };
}
function hasBounded(lambda: number, m: number): boolean {
  const g = growth(lambda, m, 7);
  return Math.abs(g.even) < 1e-4 || Math.abs(g.odd) < 1e-4;
}

// 球面求积：cosθ 分 40 段、每段 24 点高斯-勒让德，方位角等距 64 点。
const BREAKS = Array.from({ length: 41 }, (_, k) => -1 + k / 20);
function sphereIntegral(f: F3, nphi = 64): number {
  return gaussLegendre(
    (mu) => {
      const st = Math.sqrt(Math.max(0, 1 - mu * mu));
      let ring = 0;
      for (let k = 0; k < nphi; k++) {
        const a = (2 * Math.PI * (k + 0.5)) / nphi;
        ring += f(st * Math.cos(a), st * Math.sin(a), mu);
      }
      return (ring * 2 * Math.PI) / nphi;
    },
    BREAKS,
    RULE,
  );
}
/** 单位球里狄利克雷问题的解：泊松积分 (1 − ρ²)/(4π) ∮ g/|p − q|³ da。 */
function poissonBall(g: F3, p: [number, number, number]): number {
  const rho2 = p[0] ** 2 + p[1] ** 2 + p[2] ** 2;
  const I = sphereIntegral((x, y, z) => g(x, y, z) / ((p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2) ** 1.5);
  return ((1 - rho2) / (4 * Math.PI)) * I;
}

/**
 * 同心球面 1 < r < 2 之间，u = U(r, θ) sinφ：(r²U_r)_r + (sinθ U_θ)_θ/sinθ − U/sin²θ = 0，U(1, ·) = 0，U(2, θ) = g(θ)，
 * θ = 0、π 处 U = 0（u 连续，方位角的因子是 sinφ）。r 分 N 格、θ 分 M 格，超松弛迭代到底，返回 (∂U/∂r)(1, π/4)（M 是 4 的倍数）。
 */
function shellFD(g: (th: number) => number, N: number, M: number): number {
  const dr = 1 / N;
  const dt = Math.PI / M;
  const U: Float64Array[] = Array.from({ length: N + 1 }, () => new Float64Array(M + 1));
  for (let j = 0; j <= M; j++) U[N][j] = g(j * dt);
  const om = 2 / (1 + Math.sin(Math.PI / Math.max(N, M)));
  for (let it = 0; it < 60_000; it++) {
    let worst = 0;
    for (let i = 1; i < N; i++) {
      const r = 1 + i * dr;
      const rp = (r + dr / 2) ** 2 / (dr * dr);
      const rm = (r - dr / 2) ** 2 / (dr * dr);
      for (let j = 1; j < M; j++) {
        const s = Math.sin(j * dt);
        const tp = Math.sin((j + 0.5) * dt) / (s * dt * dt);
        const tm = Math.sin((j - 0.5) * dt) / (s * dt * dt);
        const diag = rp + rm + tp + tm + 1 / (s * s);
        const v = (rp * U[i + 1][j] + rm * U[i - 1][j] + tp * U[i][j + 1] + tm * U[i][j - 1]) / diag;
        const d = om * (v - U[i][j]);
        U[i][j] += d;
        if (Math.abs(d) > worst) worst = Math.abs(d);
      }
    }
    if (worst < 1e-12) break;
  }
  const j = M / 4;
  // 四阶单侧差分
  return (-25 * U[0][j] + 48 * U[1][j] - 36 * U[2][j] + 16 * U[3][j] - 3 * U[4][j]) / (12 * dr);
}

export const verification: Verification = {
  lesson: 'math.pde.associated-legendre',
  notes: {
    p1:
      'P_l^m 的零点就是 P_l^{(m)} 的零点，P_l^{(m)} 是盖根鲍尔多项式 C_{l−m}^{(m+1/2)} 的倍数（l ≤ 7 时和按定义算的 P_l^m 核对过比值是常数）。' +
      '取 m = 150，用三项递推在 cosθ 的 20 万个格点上数变号次数，从 l = 150 起找变号 50 次的 l，得 200。' +
      '径向不用公式：令 s = ln r，R″ + R′ = l(l+1)R，从 r = 2600 往里积（往里增长的正是远处趋于零的那个解，别的成分被压到 10⁻²⁰ 以下），取 R(1748)/R(1792)，再和 (1792/1748)^{201} 核对。',
    p2:
      'A：P₄³(cosθ)/(sin³θ cosθ) 在 60 个 θ 上是同一个非零常数，另用拉普拉斯积分核 3 个点。' +
      'B：高斯-勒让德求积，另查 l ≤ 7、固定 m 的所有 l ≠ l′ 都是零（对照）。' +
      'C：l ≤ 6、0 ≤ m < k ≤ l 逐对求积，找到非零的就判假（反例 l = 2、m = 0、k = 2 给 −4/5）。' +
      'D：令 x = tanh τ，方程变成 y″ = (9 − 6 sech²τ)y，偶解、奇解从 0 积到 τ = 7，e^{3τ} 一项的系数都不为零；' +
      '对照 (m, λ) = (1, 2)、(1, 6)、(2, 6)、(3, 12)、(2, 12)、(1, 12) 有有界解，(3, 2)、(3, 11)、(2, 2)、(1, 4) 没有；' +
      '另查 9 − 6 sech²τ ≥ 3 > 0（有界解的 y² 是凸的，只能是零）。E：三维差分算 r²P₂¹(cosθ)cos2φ 在 z 轴外 6 个点的 Δ，不为零；' +
      '对照 r²P₂¹cosφ、r²P₂²cos2φ 都是零。',
    p3:
      'sin2θ sinφ 延成零次齐次函数，三维差分的 Δ 在单位球面上 6 个点都是 −6 倍；(r²R′)′ = 6R、R(1) = 0、R′(1) = 1 用 RK4 积到 r = 2，' +
      '按 R(2) = 31 定倍数得 R′(1)，再乘 sin(π/2)·sin(π/6)。另在 (r, θ) 上差分解 (r²U_r)_r + (sinθ U_θ)_θ/sinθ − U/sin²θ = 0' +
      '（只分出 sinφ，48×48、96×96 两套网格外推），两者核对；闭式 8(r² − r⁻³)sin2θ sinφ 查 Δu = 0 和两个球面上的值。',
    p4:
      '单位球的泊松积分 (1 − ρ²)/(4π)∮g/|p − q|³ da，g = xz²（球面上 sinθcos²θcosφ = xz²），p = (½, 0, 0)；' +
      '另用调和多项式 αx + β(5xz² − x r²) 在球面上拟合 xz²（两个点定 α、β，再查 400 个点），三维差分查 Δ = 0，取 p 处的值。',
  },
  compute() {
    // ---- P_l^m 的自查 ----
    for (let l = 0; l <= 7; l++)
      for (let m = 0; m <= l; m++)
        for (const x of [-0.83, -0.3, 0.12, 0.5, 0.91]) {
          const direct = Math.abs(assoc(l, m)(x));
          check(Math.abs(direct - laplaceIntegral(l, m, x)) < 1e-9 * Math.max(1, direct), `|P_${l}^${m}(${x})| 和拉普拉斯积分对不上`);
        }

    // ---- p1 ----
    /** 盖根鲍尔多项式 C_k^{(a)}(x)，三项递推；P_l^{(m)} 是 C_{l−m}^{(m+1/2)} 的倍数。 */
    const gegenbauer = (k: number, a: number, x: number): number => {
      let prev = 1;
      if (k === 0) return prev;
      let cur = 2 * a * x;
      for (let j = 2; j <= k; j++) {
        const next = (2 * x * (j + a - 1) * cur - (j + 2 * a - 2) * prev) / j;
        prev = cur;
        cur = next;
      }
      return cur;
    };
    for (let l = 1; l <= 7; l++)
      for (let m = 0; m <= l; m++) {
        const q = [-0.71, 0.13, 0.62].map((x) => assoc(l, m)(x) / ((1 - x * x) ** (m / 2) * gegenbauer(l - m, m + 0.5, x)));
        check(q.every((v) => Math.abs(v - q[0]) < 1e-8 * Math.abs(q[0])), `p1：l = ${l}、m = ${m} 时盖根鲍尔多项式和定义对不上`);
      }
    const signChanges = (l: number, m: number): number => {
      let count = 0;
      let last = 0;
      for (let i = 0; i < 200_000; i++) {
        const s = Math.sign(gegenbauer(l - m, m + 0.5, -1 + (2 * i + 1) / 200_000));
        if (last !== 0 && s !== 0 && s !== last) count++;
        if (s !== 0) last = s;
      }
      return count;
    };
    let l1 = 150;
    while (l1 < 400 && signChanges(l1, 150) < 50) l1 += 1;
    check(l1 === 200 && signChanges(l1, 150) === 50, `p1：m = 150、变号 50 次的 l 是 ${l1}`);
    const radial = (_s: number, Y: number[]): number[] => [Y[1], l1 * (l1 + 1) * Y[0] - Y[1]];
    const at1792 = rk4Vec(radial, Math.log(2600), [1, 0], Math.log(1737 + 55), 20_000);
    const at1748 = rk4Vec(radial, Math.log(1737 + 55), at1792, Math.log(1737 + 11), 20_000);
    const p1 = at1748[0] / at1792[0];
    check(Math.abs(p1 / (1792 / 1748) ** (l1 + 1) - 1) < 1e-8, `p1：径向方程给出 ${p1}`);

    // ---- p2 ----
    const p2: number[] = [];
    const P43 = assoc(4, 3);
    const ratios = Array.from({ length: 60 }, (_, k) => 0.05 + (k * (Math.PI - 0.1)) / 59)
      .filter((t) => Math.abs(Math.cos(t)) > 1e-3)
      .map((t) => P43(Math.cos(t)) / (Math.sin(t) ** 3 * Math.cos(t)));
    for (const t of [0.4, 1.1, 2.2])
      check(Math.abs(Math.abs(ratios[0] * Math.sin(t) ** 3 * Math.cos(t)) - laplaceIntegral(4, 3, Math.cos(t))) < 1e-8, 'p2 A：和拉普拉斯积分对不上');
    if (ratios[0] !== 0 && ratios.every((q) => Math.abs(q - ratios[0]) < 1e-7 * Math.abs(ratios[0]))) p2.push(1);

    const inner = (f: (x: number) => number, g: (x: number) => number): number => gaussLegendre((x) => f(x) * g(x), [-1, -0.5, 0, 0.5, 1], RULE);
    for (let m = 0; m <= 3; m++)
      for (let l = m; l <= 7; l++)
        for (let n = m; n < l; n++) check(Math.abs(inner(assoc(l, m), assoc(n, m))) < 1e-8, `p2 对照：m = ${m}、l = ${l}、${n} 的正交性`);
    if (Math.abs(inner(assoc(2, 1), assoc(4, 1))) < 1e-10) p2.push(2);

    let okC = true;
    for (let l = 1; l <= 6; l++)
      for (let m = 0; m <= l; m++)
        for (let k = m + 1; k <= l; k++) if ((m + k) % 2 === 0 && Math.abs(inner(assoc(l, m), assoc(l, k))) > 1e-6) okC = false;
    check(Math.abs(inner(assoc(2, 0), assoc(2, 2)) + 4 / 5) < 1e-12, 'p2 C：反例 ∫P₂⁰P₂² 应为 −4/5');
    if (okC) p2.push(3);

    for (const [m, lam] of [
      [1, 2],
      [1, 6],
      [2, 6],
      [3, 12],
      [2, 12],
      [1, 12],
    ])
      check(hasBounded(lam, m), `p2 对照：m = ${m}、λ = ${lam} 应有有界解`);
    for (const [m, lam] of [
      [3, 2],
      [3, 11],
      [2, 2],
      [1, 4],
    ])
      check(!hasBounded(lam, m), `p2 对照：m = ${m}、λ = ${lam} 不应有有界解`);
    // m = 3、λ = 6 时 y″ = q y、q = 9 − 6 sech²τ ≥ 3：(y²)″ = 2y′² + 2q y² ≥ 6y²，y² 凸且增长，两端有界只能 y ≡ 0
    for (let k = 0; k <= 400; k++) check(9 - 6 / Math.cosh(-10 + k / 20) ** 2 >= 3 - 1e-12, 'p2 D：9 − 6 sech²τ ≥ 3 不成立');
    if (hasBounded(6, 3)) p2.push(4);

    const harmonicOff = (l: number, m: number, k: number): number => {
      const P = assoc(l, m);
      const u = sph((r, th, ph) => r ** l * P(Math.cos(th)) * Math.cos(k * ph));
      return Math.max(...PTS.map((p) => Math.abs(laplacian(u, ...p))));
    };
    check(harmonicOff(2, 1, 1) < 1e-4 && harmonicOff(2, 2, 2) < 1e-4, 'p2 对照：r²P₂¹cosφ、r²P₂²cos2φ 应满足 Δu = 0');
    if (harmonicOff(2, 1, 2) < 1e-4) p2.push(5);

    // ---- p3 ----
    const f3 = sph((_r, th, ph) => Math.sin(2 * th) * Math.sin(ph));
    for (const [x, y, z] of PTS) {
      const r = Math.hypot(x, y, z);
      const q: [number, number, number] = [x / r, y / r, z / r];
      check(Math.abs(laplacian(f3, ...q, 5e-3) + 6 * f3(...q)) < 1e-4, 'p3：sin2θ sinφ 不是角向算子的特征值 −6 的特征函数');
    }
    const R = rk4Vec((r, Y) => [Y[1], (6 * Y[0] - 2 * r * Y[1]) / (r * r)], 1, [0, 1], 2, 20_000);
    const slope = 31 / R[0];
    const p3 = slope * Math.sin(Math.PI / 2) * Math.sin(Math.PI / 6);
    const g3 = (th: number): number => 31 * Math.sin(2 * th);
    const coarse = shellFD(g3, 48, 48);
    const fine = shellFD(g3, 96, 96);
    const fd = fine + (fine - coarse) / 3;
    check(Math.abs(fd - slope) < 5e-3 * Math.abs(slope), `p3：差分得到的 U_r(1, π/4) ${fd} 和 ${slope} 对不上`);
    const u3 = sph((r, th, ph) => 8 * (r ** 2 - r ** -3) * Math.sin(2 * th) * Math.sin(ph));
    for (const [x, y, z] of PTS) {
      const r = Math.hypot(x, y, z);
      const at = (rho: number): [number, number, number] => [(x * rho) / r, (y * rho) / r, (z * rho) / r];
      check(Math.abs(laplacian(u3, ...at(1.5))) < 1e-4, 'p3：8(r² − r⁻³)sin2θ sinφ 不满足 Δu = 0');
      check(Math.abs(u3(...at(1))) < 1e-12 && Math.abs(u3(...at(2)) - 31 * f3(x, y, z)) < 1e-10, 'p3：边界值不对');
    }
    const dr = 1e-4;
    const dir: [number, number, number] = [Math.sin(Math.PI / 4) * Math.cos(Math.PI / 6), Math.sin(Math.PI / 4) * Math.sin(Math.PI / 6), Math.cos(Math.PI / 4)];
    const along = (rho: number): number => u3(dir[0] * rho, dir[1] * rho, dir[2] * rho);
    check(Math.abs((along(1 + dr) - along(1 - dr)) / (2 * dr) - p3) < 1e-5, 'p3：闭式的 u_r 和 RK4 对不上');

    // ---- p4 ----
    const g4: F3 = (x, _y, z) => x * z * z;
    const p4 = poissonBall(g4, [0.5, 0, 0]);
    const h1: F3 = (x) => x;
    const h3: F3 = (x, y, z) => 5 * x * z * z - x * (x * x + y * y + z * z);
    for (const p of PTS) check(Math.abs(laplacian(h3, ...p)) < 1e-6, 'p4：5xz² − xr² 不是调和多项式');
    const at = (th: number, ph: number): [number, number, number] => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
    const a1 = at(0.7, 0.2);
    const a2 = at(1.3, 0.9);
    const [al, be] = solveLinear(
      [
        [h1(...a1), h3(...a1)],
        [h1(...a2), h3(...a2)],
      ],
      [g4(...a1), g4(...a2)],
    );
    const w: F3 = (x, y, z) => al * h1(x, y, z) + be * h3(x, y, z);
    for (let k = 0; k < 400; k++) {
      const q = at(Math.acos(-1 + (2 * (k + 0.5)) / 400), 2.399963 * k);
      check(Math.abs(w(...q) - g4(...q)) < 1e-12, 'p4：调和多项式在球面上不等于 xz²');
      const t = Math.acos(q[2]);
      const f = Math.atan2(q[1], q[0]);
      check(Math.abs(g4(...q) - Math.sin(t) * Math.cos(t) ** 2 * Math.cos(f)) < 1e-12, 'p4：球面上 sinθcos²θcosφ ≠ xz²');
    }
    check(Math.abs(w(0.5, 0, 0) - p4) < 1e-9, `p4：泊松积分 ${p4} 和调和多项式 ${w(0.5, 0, 0)} 对不上`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
