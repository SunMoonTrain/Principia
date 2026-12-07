// 独立验算 math.pde.legendre-polynomials 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用讲解里的「系数公式 + r^l P_l」那条路，换别的办法算：
//   一、球内、球外的狄利克雷问题用泊松积分（三维球面求积，不假定和方位角无关），不分离变量；
//   二、轴对称调和函数由轴上的值定：u(s, z) = Σ (−1)^k s^{2k} f^{(2k)}(z)/(4^k (k!)²)，也不用勒让德多项式；
//   三、勒让德多项式只由定义来：从勒让德方程的幂级数递推得到多项式，再除以 x = 1 处的值，不用罗德里格斯公式、不用系数公式；
//   四、p4 用差分解外区域的诺伊曼问题（令 s = a/r 把 r → ∞ 搬到 s = 0），再用点源叠加（基本解法）核一遍。
// 单独运行：npx tsx tools/verify/math.pde.legendre-polynomials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, gaussLegendreRule } from './math.analysis._numeric.ts';
import { rk4Vec, solveLinear } from './math.ode._numeric.ts';

type F1 = (s: number) => number;
type F3 = (x: number, y: number, z: number) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

/** 多项式，c[j] 是 x^j 的系数。 */
type Poly = number[];
const polyAt = (c: Poly, x: number): number => c.reduceRight((s, v) => s * x + v, 0);

/**
 * 次数 l 的勒让德多项式：代 y = Σ a_j x^j 进 (1 − x²)y″ − 2xy′ + l(l+1)y = 0，
 * x^j 的系数给出 (j+2)(j+1) a_{j+2} = [j(j+1) − l(l+1)] a_j；和 l 同奇偶的一支到 j = l 断掉，再除以 x = 1 处的值。
 */
function legendreFromEquation(l: number): Poly {
  const c: Poly = new Array(l + 1).fill(0);
  c[l % 2] = 1;
  for (let j = l % 2; j + 2 <= l; j += 2) c[j + 2] = ((j * (j + 1) - l * (l + 1)) / ((j + 2) * (j + 1))) * c[j];
  const at1 = polyAt(c, 1);
  return c.map((v) => v / at1);
}

// 球面求积：cosθ 方向 m 段、每段 24 点高斯-勒让德（靠近求值点的一段要密），方位角等距。
const RULE = gaussLegendreRule(24);

/** 单位球面上 f 对面积元 da 的积分（cosθ 的分点由 breaks 给出）。 */
function sphereIntegral(f: F3, breaks: number[], nphi = 64): number {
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
    breaks,
    RULE,
  );
}
const BREAKS = Array.from({ length: 41 }, (_, k) => -1 + k / 20);

/** 单位球面上给定 g，球内（ρ < 1）或球外（ρ > 1、无穷远处为零）狄利克雷问题的解：泊松积分 |1 − ρ²|/(4π) ∮ g/|p − q|³ da。 */
function poissonSphere(g: F3, p: [number, number, number]): number {
  const rho2 = p[0] ** 2 + p[1] ** 2 + p[2] ** 2;
  const I = sphereIntegral((x, y, z) => {
    const d2 = (p[0] - x) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2;
    return g(x, y, z) / d2 ** 1.5;
  }, BREAKS);
  return (Math.abs(1 - rho2) / (4 * Math.PI)) * I;
}

/** 三维中心差分的拉普拉斯算子（四阶），步长 h。 */
function laplacian(u: F3, x: number, y: number, z: number, h = 1e-2): number {
  const dir = (dx: number, dy: number, dz: number): number =>
    (-u(x + 2 * dx, y + 2 * dy, z + 2 * dz) + 16 * u(x + dx, y + dy, z + dz) - 30 * u(x, y, z) + 16 * u(x - dx, y - dy, z - dz) - u(x - 2 * dx, y - 2 * dy, z - 2 * dz)) / (12 * h * h);
  return dir(h, 0, 0) + dir(0, h, 0) + dir(0, 0, h);
}

/**
 * 勒让德方程 ((1−x²)y′)′ + λy = 0 的偶解（y(0)=1、y′(0)=0）和奇解（y(0)=0、y′(0)=1）从 0 积到 x，返回 y 和 p = (1−x²)y′。
 * 令 x = tanh τ，方程变成 dy/dτ = p、dp/dτ = −λ(1−x²)y，τ → +∞ 对应 x → 1，没有奇点。
 */
function legendreSolutions(lambda: number, tau: number): { even: [number, number]; odd: [number, number] } {
  const F = (t: number, Y: number[]): number[] => {
    const w = 1 / Math.cosh(t) ** 2;
    return [Y[1], -lambda * w * Y[0]];
  };
  const e = rk4Vec(F, 0, [1, 0], tau, 40_000);
  const o = rk4Vec(F, 0, [0, 1], tau, 40_000);
  return { even: [e[0], e[1]], odd: [o[0], o[1]] };
}

/**
 * λ 时有没有在 x = ±1 附近都有界、不恒为零的解。偶解、奇解在 x → 1 时 p = (1−x²)y′ 的极限记作 e、o：
 * 极限不为零时 y ~ p·τ 无界（τ = artanh x → ∞）。y = αy偶 + βy奇 在 +1 处的极限是 αe + βo，在 −1 处是 −αe + βo（偶函数的 p 是奇的），
 * 两处都为零当且仅当 αe = 0 且 βo = 0；所以有非零有界解当且仅当 e = 0 或 o = 0。
 */
function hasBoundedSolution(lambda: number): boolean {
  const { even, odd } = legendreSolutions(lambda, 16);
  return Math.abs(even[1]) < 1e-6 || Math.abs(odd[1]) < 1e-6;
}

/** 轴对称调和函数由轴上的值 f(z)（多项式）定：u(s, z) = Σ (−1)^k s^{2k} f^{(2k)}(z)/(4^k (k!)²)。 */
function fromAxis(f: Poly, s: number, z: number): number {
  let d: Poly = f;
  let total = 0;
  let coef = 1;
  for (let k = 0; d.length > 0; k++) {
    total += coef * s ** (2 * k) * polyAt(d, z);
    // 求两次导
    for (let t = 0; t < 2; t++) d = d.slice(1).map((v, j) => v * (j + 1));
    coef *= -1 / (4 * (k + 1) ** 2);
  }
  return total;
}

/**
 * 外区域的诺伊曼问题（和方位角无关）：r > 1 里 Δv = 0，r = 1 处 ∂v/∂r = h(θ)，r → ∞ 时 v → 0。
 * 令 s = 1/r，方程变成 s² v_ss + (1/sinθ)(sinθ v_θ)_θ = 0（0 < s < 1），s = 0 处 v = 0，s = 1 处 v_s = −h。
 * s 分 N 格（含端点），θ 取半格点 (j+½)π/M；s = 1 用虚格点。θ 方向的差分算子是三对角的，先数值对角化（雅可比法），
 * 每个特征向量上再对 s 用追赶法（不用勒让德多项式）。返回 s = 1、θ = 0 处的 v（v 是 θ 的偶函数，按 A + Bθ² 外推）。
 */
function exteriorNeumannFD(h: F1, N: number, M: number): number {
  const ds = 1 / N;
  const dth = Math.PI / M;
  const th = Array.from({ length: M }, (_, j) => (j + 0.5) * dth);
  // 对称化：T = D^{-1/2} A D^{-1/2}，D = diag(sinθ_j)，A 是守恒型差分
  const sin = th.map(Math.sin);
  const T: number[][] = Array.from({ length: M }, () => new Array(M).fill(0));
  for (let j = 0; j < M; j++) {
    const sp = j + 1 < M ? Math.sin((j + 1) * dth) : 0;
    const sm = j > 0 ? Math.sin(j * dth) : 0;
    T[j][j] = -(sp + sm) / (sin[j] * dth * dth);
    if (j + 1 < M) {
      T[j][j + 1] = sp / (Math.sqrt(sin[j] * sin[j + 1]) * dth * dth);
      T[j + 1][j] = T[j][j + 1];
    }
  }
  const { values, vectors } = jacobiEigen(T);
  // 右端：v_s(1, θ) = −h(θ)，投影到各特征向量
  const rhs = th.map((t, j) => -h(t) * Math.sqrt(sin[j]));
  const vTop = new Array(M).fill(0);
  for (let m = 0; m < M; m++) {
    const proj = rhs.reduce((sum, v, j) => sum + v * vectors[j][m], 0);
    const mu = values[m]; // s² w″ + μ w = 0，w(0) = 0，w′(1) = proj
    // 未知 w_1 … w_N（s_i = i ds）；i = N 用虚格点 w_{N+1} = w_{N−1} + 2 ds·proj
    const a: number[] = [];
    const b: number[] = [];
    const c: number[] = [];
    const d: number[] = [];
    for (let i = 1; i <= N; i++) {
      const k = (i * ds) ** 2 / (ds * ds);
      if (i < N) {
        a.push(k);
        b.push(-2 * k + mu);
        c.push(k);
        d.push(0);
      } else {
        a.push(2 * k);
        b.push(-2 * k + mu);
        c.push(0);
        d.push(-k * 2 * ds * proj);
      }
    }
    for (let i = 1; i < N; i++) {
      const q = a[i] / b[i - 1];
      b[i] -= q * c[i - 1];
      d[i] -= q * d[i - 1];
    }
    const wN = d[N - 1] / b[N - 1];
    for (let j = 0; j < M; j++) vTop[j] += wN * vectors[j][m];
  }
  const v = vTop.map((x, j) => x / Math.sqrt(sin[j]));
  // θ = 0 处：v 是 θ 的偶函数，用 θ_0、θ_1 的 v = A + Bθ² 外推
  const t0 = th[0] ** 2;
  const t1 = th[1] ** 2;
  return (v[0] * t1 - v[1] * t0) / (t1 - t0);
}

/** 实对称矩阵的雅可比旋转法：返回特征值和（按列的）特征向量。 */
function jacobiEigen(A0: number[][]): { values: number[]; vectors: number[][] } {
  const n = A0.length;
  const A = A0.map((r) => [...r]);
  const V: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2;
    if (off < 1e-18) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue;
        const t = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const tan = Math.sign(t || 1) / (Math.abs(t) + Math.sqrt(t * t + 1));
        const c = 1 / Math.sqrt(tan * tan + 1);
        const s = tan * c;
        for (let k = 0; k < n; k++) {
          const x = A[k][p];
          const y = A[k][q];
          A[k][p] = c * x - s * y;
          A[k][q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const x = A[p][k];
          const y = A[q][k];
          A[p][k] = c * x - s * y;
          A[q][k] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const x = V[k][p];
          const y = V[k][q];
          V[k][p] = c * x - s * y;
          V[k][q] = s * x + c * y;
        }
      }
  }
  return { values: A.map((r, i) => r[i]), vectors: V };
}

/**
 * 基本解法：外区域的诺伊曼问题，v = Σ q_k/|p − (0,0,z_k)|，源都放在球里的轴上 |z_k| ≤ 0.3，
 * 用最小二乘（正规方程）让球面上 ∂v/∂r = h(θ)，返回北极处的 v 和球面上残差的最大值。
 */
function pointSources(h: F1, K: number): { pole: number; residual: number } {
  const zs = Array.from({ length: K }, (_, k) => -0.3 + (0.6 * k) / (K - 1));
  const pts = Array.from({ length: 400 }, (_, j) => ((j + 0.5) * Math.PI) / 400);
  const dn = (th: number, zk: number): number => {
    // p = (sinθ, cosθ)；1/|p − q| 的径向导数 = −(p − q)·p/|p − q|³
    const dx = Math.sin(th);
    const dz = Math.cos(th) - zk;
    const d = Math.hypot(dx, dz);
    return -(dx * Math.sin(th) + dz * Math.cos(th)) / d ** 3;
  };
  const ATA: number[][] = Array.from({ length: K }, () => new Array(K).fill(0));
  const ATb: number[] = new Array(K).fill(0);
  for (const t of pts) {
    const row = zs.map((z) => dn(t, z));
    for (let i = 0; i < K; i++) {
      ATb[i] += row[i] * h(t);
      for (let j = 0; j < K; j++) ATA[i][j] += row[i] * row[j];
    }
  }
  const q = solveLinear(ATA, ATb);
  const residual = Math.max(...pts.map((t) => Math.abs(zs.reduce((s, z, k) => s + q[k] * dn(t, z), 0) - h(t))));
  return { pole: zs.reduce((s, z, k) => s + q[k] / (1 - z), 0), residual };
}

export const verification: Verification = {
  lesson: 'math.pde.legendre-polynomials',
  notes: {
    p1:
      'P₃ 由勒让德方程的幂级数递推得到、除以 x = 1 处的值；球面上 g = 10 + 16P₃(cosθ)，球外的解用泊松积分 (ρ²−1)/(4π)∮g/|p−q|³ da ' +
      '在三维球面上直接求积（cosθ 分 40 段、每段 24 点，方位角 64 点），取 p = (0, 0, −2)。另拿 10/r + 16P₃/r⁴ 在不在轴上的一点和同一个泊松积分核对，' +
      '再用三维差分查它满足 Δu = 0。',
    p2:
      'A：令 x = tanh τ，勒让德方程变成 y′ = p、p′ = −λ(1−x²)y，从 τ = 0 积到 16，看偶解、奇解的 p = (1−x²)y′ 的极限是不是零' +
      '（都不为零就没有两端都有界的非零解），λ = 15/4 判假；对照 λ = 0、2、6、12 判真，λ = 1、7.5、−0.25、5.9 判假。' +
      'B：P₅ 由递推得到，P₅(0) = 0。C：轴对称调和函数由轴上的值定，f(z) = z² 时 u = z² − s²/2，和 (2z²−x²−y²)/2 在 20 个点上比，' +
      '又用三维差分查 Δu = 0、用泊松积分查球内的值。D：∫₋₁¹P₄(3x²+x−1) dx 用高斯-勒让德求积。' +
      'E：三维差分算 Δ(r⁻²P₂) 在 5 个点上的残差，不为零；对照 r⁻³P₂ 的残差为零。',
    p3:
      '球内的泊松积分 (1−ρ²)/(4π)∮cos⁴θ/|p−q|³ da，取 p = (0, 0, ½)；另用轴向公式反过来核：求一个偶的多项式 f(z) = a+bz²+cz⁴，' +
      '使 u(s, z) = Σ(−1)^k s^{2k}f^{(2k)}(z)/(4^k k!²) 在球面上三点等于 cos⁴θ（解 3 元线性方程组），再查球面上 200 个点都对，取 f(½)。',
    p4:
      '取 a = 1、G = 1，v = u − z：球面上 ∂v/∂r = −cosθ，无穷远处为零。办法一：令 s = 1/r，差分解 s²v_ss + (sinθ v_θ)_θ/sinθ = 0' +
      '（s 分 N 格、θ 分 M 格，两套网格外推）；办法二：球里轴上放 6 个点源，最小二乘拟合球面上的 ∂v/∂r，残差 < 10⁻⁴。' +
      '两种办法的 v(北极) 都约为 ½，所以倍数是 (1 + v)/1；精确值由 v = B cosθ/r²、−2B = −1 得 3/2，三者核对。' +
      '又用 a = 2.5、G = 0.7 按尺度换算核一遍。',
  },
  compute() {
    // ---- p1 ----
    const P3 = legendreFromEquation(3);
    const g1: F3 = (_x, _y, z) => 10 + 16 * polyAt(P3, z);
    const p1 = poissonSphere(g1, [0, 0, -2]);
    const u1: F3 = (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return 10 / r + (16 * polyAt(P3, z / r)) / r ** 4;
    };
    const q1: [number, number, number] = [0.9, -1.1, 0.8];
    check(Math.abs(poissonSphere(g1, q1) - u1(...q1)) < 1e-8, 'p1：泊松积分和 10/r + 16P₃/r⁴ 对不上');
    check(Math.abs(laplacian(u1, ...q1)) < 1e-5, 'p1：10/r + 16P₃/r⁴ 不满足 Δu = 0');
    check(Math.abs(p1 - u1(0, 0, -2)) < 1e-8, 'p1：θ = π 处泊松积分和式子对不上');

    // ---- p2 ----
    const p2: number[] = [];
    for (const lam of [0, 2, 6, 12]) check(hasBoundedSolution(lam), `p2 对照：λ = ${lam} 应有有界解`);
    for (const lam of [1, 7.5, -0.25, 5.9]) check(!hasBoundedSolution(lam), `p2 对照：λ = ${lam} 不应有有界解`);
    if (hasBoundedSolution(15 / 4)) p2.push(1);

    const P5 = legendreFromEquation(5);
    if (Math.abs(polyAt(P5, 0)) < 1e-12) p2.push(2);

    const claimC: F3 = (x, y, z) => (2 * z * z - x * x - y * y) / 2;
    let okC = true;
    for (let k = 0; k < 20; k++) {
      const x = 0.6 * Math.sin(1.3 * k + 0.2);
      const y = 0.5 * Math.cos(2.1 * k);
      const z = 0.5 * Math.sin(0.7 * k + 1);
      const s = Math.hypot(x, y);
      if (Math.abs(fromAxis([0, 0, 1], s, z) - claimC(x, y, z)) > 1e-12) okC = false;
      if (Math.abs(laplacian(claimC, x, y, z)) > 1e-8) okC = false;
    }
    for (const z of [0.1, 0.4, 0.9]) if (Math.abs(claimC(0, 0, z) - z * z) > 1e-14) okC = false;
    if (Math.abs(poissonSphere(claimC, [0.3, 0.2, -0.4]) - claimC(0.3, 0.2, -0.4)) > 1e-8) okC = false;
    if (okC) p2.push(3);

    const P4 = legendreFromEquation(4);
    const intD = gaussLegendre((x) => polyAt(P4, x) * (3 * x * x + x - 1), [-1, 0, 1], RULE);
    if (Math.abs(intD) < 1e-12) p2.push(4);

    const P2 = legendreFromEquation(2);
    const ext =
      (n: number): F3 =>
      (x, y, z) => {
        const r = Math.hypot(x, y, z);
        return polyAt(P2, z / r) / r ** n;
      };
    const ptsE: [number, number, number][] = [
      [1.2, 0.3, 0.9],
      [0, 0, 1.5],
      [2, 0, 0.1],
      [-0.8, 1.1, -0.7],
      [0.4, 0.4, 1.4],
    ];
    const resE = Math.max(...ptsE.map((p) => Math.abs(laplacian(ext(2), ...p))));
    const resE3 = Math.max(...ptsE.map((p) => Math.abs(laplacian(ext(3), ...p))));
    check(resE3 < 1e-5, 'p2 对照：r⁻³P₂ 应满足 Δu = 0');
    if (resE < 1e-4) p2.push(5);

    // ---- p3 ----
    const p3 = poissonSphere((_x, _y, z) => z ** 4, [0, 0, 0.5]);
    const mus = [0, 0.5, 1];
    const basis = [[1], [0, 0, 1], [0, 0, 0, 0, 1]];
    const A = mus.map((mu) => basis.map((f) => fromAxis(f, Math.sqrt(1 - mu * mu), mu)));
    const coef = solveLinear(A, mus.map((mu) => mu ** 4));
    const onSphere = (mu: number): number => basis.reduce((s, f, k) => s + coef[k] * fromAxis(f, Math.sqrt(1 - mu * mu), mu), 0);
    for (let k = 0; k <= 200; k++) {
      const mu = -1 + k / 100;
      check(Math.abs(onSphere(mu) - mu ** 4) < 1e-10, 'p3：轴向公式拟合的调和函数在球面上不等于 cos⁴θ');
    }
    const axisHalf = basis.reduce((s, f, k) => s + coef[k] * polyAt(f, 0.5), 0);
    check(Math.abs(axisHalf - p3) < 1e-8, `p3：泊松积分 ${p3} 和轴向公式 ${axisHalf} 对不上`);

    // ---- p4 ----
    const h4: F1 = (t) => -Math.cos(t);
    const coarse = exteriorNeumannFD(h4, 60, 24);
    const fine = exteriorNeumannFD(h4, 120, 48);
    const fd = fine + (fine - coarse) / 3;
    const mfs = pointSources(h4, 6);
    check(mfs.residual < 1e-4, `p4：点源拟合的残差 ${mfs.residual} 太大`);
    check(Math.abs(mfs.pole - 0.5) < 1e-4, `p4：点源叠加得到的 v(北极) ${mfs.pole} 和 ½ 对不上`);
    check(Math.abs(fd - 0.5) < 2e-3, `p4：差分得到的 v(北极) ${fd} 和 ½ 对不上`);
    // 精确：v = B cosθ/r²，−2B = −1；带尺度的一组数再核：a = 2.5、G = 0.7
    const B = 0.5;
    const p4 = 1 + B;
    const a = 2.5;
    const G = 0.7;
    const Bd = (G * a ** 3) / 2;
    const u4: F3 = (x, y, z) => {
      const r = Math.hypot(x, y, z);
      return G * z + (Bd * z) / r ** 3;
    };
    const dr = 1e-4;
    for (const t of [0.2, 1, 2, 3]) {
      const at = (r: number): number => u4(r * Math.sin(t), 0, r * Math.cos(t));
      check(Math.abs((at(a + dr) - at(a - dr)) / (2 * dr)) < 1e-6, 'p4：洞壁上 ∂u/∂r ≠ 0');
    }
    check(Math.abs(laplacian(u4, 1.9, -1.4, 2.2)) < 1e-6, 'p4：不满足 Δu = 0');
    check(Math.abs(u4(0, 0, a) / (G * a) - p4) < 1e-12, 'p4：换一组 a、G，倍数变了');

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
