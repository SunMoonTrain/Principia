// 独立验算 math.differential-geometry.theorema-egregium 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：node --import tsx tools/verify/math.differential-geometry.theorema-egregium.ts
//
// 不套讲解的 K = −(√G)''/√G 和高斯方程，K 用两条和讲解无关的路算：
//   (a) 造一张真的嵌在空间里、第一基本形式正好是题给的曲面，数值求 E、F、G、L、M、N（四阶中心差分），
//       K = (LN − M²)/(EG − F²)（principal-curvatures 的定义式，要用 n，不是「只用 I」的式子）；
//   (b) 只用 E、F、G 的布廖斯基公式（Brioschi formula，讲解没有用它），偏导数用差分。
// p1 I = du² + (1+u²)² dv²：造旋转面 ρ(u) = c(1+u²)、θ = v/c、z' = √(1 − ρ'²)，取 c = 0.2（u = 2 处 ρ' = 0.8 < 1），
//    这时 E = 1、F = 0、G = ρ²/c² = (1+u²)²；(a)(b) 两路都算 u = 2 处的 K。
// p2 每一对逐项判「前者的任何一块上 K 能不能和后者的一块对上」：
//    A 两个球面数值求 K（1、1/4），不同 → 能断定；
//    B 环面 R = 2、a = 1 的外半圈（|θ| < π/2）在多个小块上数值求 K，每块里 K 都不是常数，球面的 K 是常数 → 能断定；
//    C 顶圈 θ = π/2 附近每个小块里都有 K ≠ 0 的点，平面 K ≡ 0 → 能断定；
//    D 抛物柱面 z = x² 数值求 K ≡ 0，和平面相同 → 只用这一点断定不了（其实就是局部等距，卷起来的纸）；
//    E 另造一张 K ≡ 1 的旋转面 ρ = 0.6 sin u（纺锤形），数值求 K ≡ 1，和单位球面相同 → 断定不了。
// p3 不用周长公式：在单位球上取北京（北纬 39.9°、东经 116.4°），把它沿大圆转 r/R 弧度得到一圈点，
//    折线逐段求和（n = 2¹⁶ 段，再用理查森外推），乘 R；答案 = 2π·2000 − 周长。另和 2πR sin(r/R) 对一遍。
// p4 螺旋面 r = (v cos u, v sin u, u/2) 在 v = 1 处数值求 E、F、G、L、M、N 和 K；再用 (b) 核一遍。
// 另外核了讲解、例题和难题、思考题用到的数和式子（不参与比对，只在不对时报错）：
//    高斯方程（讲解 :48）在一张 F ≠ 0 的一般曲面上：Γ 由定义（把 r_ij 投到 r_1、r_2 上）求，∂Γ 用差分，
//      右边和 E·(LN − M²)/(EG − F²) 比；F = 0 时 :55 的式子和 (b) 比；特例 −(√G)''/√G 和 (b) 比；
//    例 1 球面 du² + a² sin²(u/a) dv² 的 K = 1/a²；
//    旁白的周长 2πr − (π/3)Kr³：球面（K > 0）、伪球面一类 √G = sinh(cu)/c（K = −c²）上和精确周长比，差是 r⁵ 量级；
//    第 6 题 K = −Δ ln μ/(2μ) 在墨卡托 μ = sech²(y/a) 上得 1/a²，并在 μ = (1 + x² + y²)⁻² 一类别的 μ 上和 (b) 比；
//    第 8 题 100 km 的一圈短多少米、边长 100 km 的等边三角形内角和超出多少（只看量级）；
//    复核时加的：修订后第 7 题（2）弯成拱的波纹板，波峰处 K = h/(ℓ²(R+h))、E、F、G、L、M、N、n 的方向、
//      沿波峰、波谷的线长度变成 (R±h)/R 倍（折线求和）；第 8 题（1）纺锤形旋转面 ρ = cb sin(u/b) 处处 K = 1/b²、不是脐点。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, solve, type Vec } from './math.vector-calculus._vc.ts';

type Surf = (u: number, v: number) => Vec;
type Scalar = (u: number, v: number) => number;

const add = (a: Vec, b: Vec): Vec => a.map((x, i) => x + b[i]);
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

/** 四阶中心差分：一阶导数（向量值）。 */
function d1v(g: (t: number) => Vec, t: number, h = 1e-3): Vec {
  return scale(add(sub(scale(g(t + h), 8), scale(g(t - h), 8)), sub(g(t - 2 * h), g(t + 2 * h))), 1 / (12 * h));
}
/** 四阶中心差分：二阶导数（向量值）。 */
function d2v(g: (t: number) => Vec, t: number, h = 1e-3): Vec {
  const s = add(scale(add(g(t + h), g(t - h)), 16), scale(add(g(t + 2 * h), g(t - 2 * h)), -1));
  return scale(add(s, scale(g(t), -30)), 1 / (12 * h * h));
}
const d1 = (g: (t: number) => number, t: number, h = 1e-3): number => d1v((s) => [g(s)], t, h)[0];
const d2 = (g: (t: number) => number, t: number, h = 1e-3): number => d2v((s) => [g(s)], t, h)[0];

/** 嵌入曲面：数值求 E、F、G、L、M、N（n 取 r_u × r_v 方向）和 K = (LN − M²)/(EG − F²)。 */
function forms(r: Surf, u: number, v: number) {
  const ru = d1v((t) => r(t, v), u);
  const rv = d1v((t) => r(u, t), v);
  const n = unit(cross(ru, rv));
  const ruu = d2v((t) => r(t, v), u);
  const rvv = d2v((t) => r(u, t), v);
  const ruv = d1v((t) => d1v((s) => r(s, t), u), v);
  const E = dot(ru, ru);
  const F = dot(ru, rv);
  const G = dot(rv, rv);
  const L = dot(ruu, n);
  const M = dot(ruv, n);
  const N = dot(rvv, n);
  return { E, F, G, L, M, N, K: (L * N - M * M) / (E * G - F * F), ru, rv, n, ruu, ruv, rvv };
}

/** 布廖斯基公式：只用 E、F、G 和它们的一、二阶偏导数（差分）求 K。 */
function brioschi(E: Scalar, F: Scalar, G: Scalar, u: number, v: number, h = 1e-3): number {
  const pu = (f: Scalar) => d1((t) => f(t, v), u, h);
  const pv = (f: Scalar) => d1((t) => f(u, t), v, h);
  const puu = (f: Scalar) => d2((t) => f(t, v), u, h);
  const pvv = (f: Scalar) => d2((t) => f(u, t), v, h);
  const puv = (f: Scalar) => d1((t) => d1((s) => f(s, t), u, h), v, h);
  const e = E(u, v);
  const f = F(u, v);
  const g = G(u, v);
  const det3 = (m: number[][]) =>
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const A = [
    [-pvv(E) / 2 + puv(F) - puu(G) / 2, pu(E) / 2, pu(F) - pv(E) / 2],
    [pv(F) - pu(G) / 2, e, f],
    [pv(G) / 2, f, g],
  ];
  const B = [
    [0, pv(E) / 2, pu(G) / 2],
    [pv(E) / 2, e, f],
    [pu(G) / 2, f, g],
  ];
  return (det3(A) - det3(B)) / (e * g - f * f) ** 2;
}

const near = (x: number, y: number, tol = 1e-6): boolean => Math.abs(x - y) <= tol * Math.max(1, Math.abs(y));
const must = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(msg);
};

/** 旋转面：子午线弧长 u、半径 ρ(u)、z'(u) = √(1 − ρ'²)，纬线角 θ = v/c。E = 1、G = ρ²/c²。 */
function revolution(rho: (u: number) => number, z: (u: number) => number, c: number): Surf {
  return (u, v) => [rho(u) * Math.cos(v / c), rho(u) * Math.sin(v / c), z(u)];
}

/** 单位球面上：点 p 沿大圆走 s 弧度、初始方向和某个切向基成角 phi，得到的点。 */
function sphereCircle(p: Vec, s: number, phi: number): Vec {
  const a = unit(cross(p, Math.abs(p[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]));
  const b = cross(p, a);
  const dir = add(scale(a, Math.cos(phi)), scale(b, Math.sin(phi)));
  return add(scale(p, Math.cos(s)), scale(dir, Math.sin(s)));
}

/** 单位球面上，到 p 的球面距离都是 s 的那一圈，用 n 段折线量周长。 */
function polyPerimeter(p: Vec, s: number, n: number): number {
  let sum = 0;
  let prev = sphereCircle(p, s, 0);
  for (let i = 1; i <= n; i++) {
    const q = sphereCircle(p, s, (2 * Math.PI * i) / n);
    sum += norm(sub(q, prev));
    prev = q;
  }
  return sum;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.theorema-egregium',
  notes: {
    p1:
      '造旋转面 ρ = 0.2(1+u²)、θ = v/0.2 使 I = du² + (1+u²)² dv²；u = 2 处 (LN−M²)/(EG−F²) 与布廖斯基公式都得 −0.4。',
    p2:
      'K：A 1 与 0.25（不同，能断定）；B 外半圈每个小块里 K 都不是常数，球面 K 是常数（能断定）；'
      + 'C 顶圈附近每块里都有 K ≠ 0 的点，平面 K ≡ 0（能断定）；D 抛物柱面 K ≡ 0，同平面（断定不了）；'
      + 'E 纺锤形旋转面 ρ = 0.6 sin u 的 K ≡ 1，同单位球面（断定不了）。选 A、B、C。',
    p3:
      '单位球面上北京周围球面距离 2000/6371 的一圈，折线 2¹⁶ 段 + 理查森外推，乘 R；2π·2000 − 周长 ≈ 205.38 km。'
      + '照三位有效数字填 205（差 0.38），和答案比见下面「判题试填」；用近似式 (π/3)r³/R² 得 206.4（差 1.01，判错）。',
    p4: '螺旋面 r = (v cos u, v sin u, u/2) 在 v = 1：E = 5/4、F = 0、G = 1、L = N = 0、M = −1/√5（按 r_u × r_v），K = −4/25；布廖斯基公式一致。',
  },
  compute() {
    // ---- p1 ----
    const c1 = 0.2;
    const s1 = revolution(
      (u) => c1 * (1 + u * u),
      // z = ∫√(1 − (0.4u)²) du = (u√(1 − 0.16u²) + asin(0.4u)/0.4)/2
      (u) => (u * Math.sqrt(1 - 0.16 * u * u) + Math.asin(0.4 * u) / 0.4) / 2,
      c1,
    );
    const f1 = forms(s1, 2, 0.3);
    must(near(f1.E, 1, 1e-8) && Math.abs(f1.F) < 1e-8 && near(f1.G, 25, 1e-8), `p1 造的曲面 I 不对：${f1.E} ${f1.F} ${f1.G}`);
    const p1b = brioschi(() => 1, () => 0, (u) => (1 + u * u) ** 2, 2, 0.3);
    must(near(f1.K, p1b, 1e-6), `p1 两路不一致 ${f1.K} ${p1b}`);
    const p1 = f1.K;

    // ---- p2 ----
    const sphere = (a: number): Surf => (th, ph) => [a * Math.sin(th) * Math.cos(ph), a * Math.sin(th) * Math.sin(ph), a * Math.cos(th)];
    const KA = [forms(sphere(1), 1, 0.5).K, forms(sphere(2), 1.2, 0.5).K];
    const R = 2;
    const a = 1;
    const torus: Surf = (th, ph) => [(R + a * Math.cos(th)) * Math.cos(ph), (R + a * Math.cos(th)) * Math.sin(ph), a * Math.sin(th)];
    const Ktor = (th: number) => forms(torus, th, 0.4).K;
    // B：外半圈 |θ| < π/2 里随便取小块（θ 区间宽 0.02），块里 K 的最大、最小值之差都远大于数值误差
    let bConst = false;
    let bPositive = true;
    for (let th0 = -1.55; th0 < 1.55; th0 += 0.05) {
      const ks = [th0, th0 + 0.01, th0 + 0.02].map(Ktor);
      if (Math.max(...ks) - Math.min(...ks) < 1e-6) bConst = true;
      if (!ks.every((k) => k > 0)) bPositive = false;
    }
    must(bPositive, 'p2 B 外半圈的 K 应为正');
    // C：顶圈 θ = π/2 两侧各 0.01 处 K ≠ 0（一正一负），顶圈上 K = 0
    const KC = [Ktor(Math.PI / 2 - 0.01), Ktor(Math.PI / 2), Ktor(Math.PI / 2 + 0.01)];
    must(KC[0] > 1e-4 && Math.abs(KC[1]) < 1e-7 && KC[2] < -1e-4, `p2 C ${KC}`);
    // D：抛物柱面
    const KD = [0.3, 1, 2].map((x) => forms((s, t) => [s, t, s * s], x, 0.7).K);
    // E：纺锤形旋转面 ρ = 0.6 sin u，z' = √(1 − 0.36cos²u)，θ = v/1（c = 1）
    const zE = (u: number): number => {
      // 数值积分 ∫₀ᵘ √(1 − 0.36 cos² t) dt（辛普森，足够细）
      const m = 2000;
      const hh = u / m;
      let s = 0;
      for (let i = 0; i <= m; i++) {
        const w = i === 0 || i === m ? 1 : i % 2 ? 4 : 2;
        s += w * Math.sqrt(1 - 0.36 * Math.cos(i * hh) ** 2);
      }
      return (s * hh) / 3;
    };
    const sE = revolution((u) => 0.6 * Math.sin(u), zE, 1);
    const KE = [0.5, 1.2, 2].map((u) => forms(sE, u, 0.2).K);
    const KEb = [0.5, 1.2, 2].map((u) => brioschi(() => 1, () => 0, (t) => (0.6 * Math.sin(t)) ** 2, u, 0.2));
    must(KE.every((k, i) => near(k, 1, 1e-5) && near(KEb[i], 1, 1e-5)), `p2 E ${KE} ${KEb}`);
    const canTell = [
      !near(KA[0], KA[1], 1e-3), // A：两个常数不同
      !bConst, // B：前者每块里 K 都不是常数，后者是常数
      KC[0] !== 0 && KC[2] !== 0, // C：每块里都有 K ≠ 0 的点
      !KD.every((k) => Math.abs(k) < 1e-6), // D
      !KE.every((k) => near(k, 1, 1e-5)), // E
    ];
    const p2 = canTell.map((t, i) => (t ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    const Rkm = 6371;
    const rkm = 2000;
    const lat = (39.9 * Math.PI) / 180;
    const lon = (116.4 * Math.PI) / 180;
    const bj: Vec = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
    const nSeg = 1 << 16;
    const per = ((4 * polyPerimeter(bj, rkm / Rkm, 2 * nSeg) - polyPerimeter(bj, rkm / Rkm, nSeg)) / 3) * Rkm;
    must(near(per, 2 * Math.PI * Rkm * Math.sin(rkm / Rkm), 1e-10), `p3 折线周长 ${per}`);
    // 每个点到北京的球面距离确实是 2000 km
    for (const phi of [0, 1, 2.5, 4]) {
      const q = sphereCircle(bj, rkm / Rkm, phi);
      must(near(Math.acos(dot(q, bj)) * Rkm, rkm, 1e-9), 'p3 球面距离');
    }
    const p3 = 2 * Math.PI * rkm - per;
    const p3approx = (Math.PI / 3) * rkm ** 3 / Rkm ** 2;

    // ---- p4 ----
    const heli: Surf = (u, v) => [v * Math.cos(u), v * Math.sin(u), u / 2];
    const f4 = forms(heli, 0.7, 1);
    must(near(f4.E, 1.25, 1e-8) && Math.abs(f4.F) < 1e-8 && near(f4.G, 1, 1e-8), 'p4 E、F、G');
    must(Math.abs(f4.L) < 1e-7 && Math.abs(f4.N) < 1e-7 && near(Math.abs(f4.M), 1 / Math.sqrt(5), 1e-7), 'p4 L、M、N');
    // v 是到轴的距离：点 (v cos u, v sin u) 到原点的距离
    must(near(Math.hypot(heli(0.7, 1)[0], heli(0.7, 1)[1]), 1), 'p4 v 是到轴的距离');
    const p4b = brioschi((_u, v) => v * v + 0.25, () => 0, () => 1, 0.7, 1);
    must(near(f4.K, p4b, 1e-6), `p4 两路 ${f4.K} ${p4b}`);
    const p4 = f4.K;

    // ---- 讲解、例题、难题、思考题里的数和式子（不比对，只核） ----
    // 高斯方程：一般曲面（F ≠ 0），Γ 由定义求（r_ij 投到切向基上），∂Γ 用差分
    {
      const r: Surf = (u, v) => [u + 0.3 * v * v, v + 0.2 * u * v, 0.5 * Math.sin(u) * Math.cos(v) + 0.1 * u * u * v];
      const Gam = (u: number, v: number) => {
        const f = forms(r, u, v);
        const g = [
          [f.E, f.F],
          [f.F, f.G],
        ];
        const rij = [
          [f.ruu, f.ruv],
          [f.ruv, f.rvv],
        ];
        const t = [f.ru, f.rv];
        // Γ[k][i][j]
        const out = [0, 1].map(() => [0, 1].map(() => [0, 0]));
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 2; j++) {
            const c = solve(g, [dot(rij[i][j], t[0]), dot(rij[i][j], t[1])]);
            // 核对 r_ij − Σ Γ r_k 只剩法向部分
            const tang = sub(rij[i][j], add(scale(t[0], c[0]), scale(t[1], c[1])));
            must(norm(cross(tang, f.n)) < 1e-6, '高斯方程：剩下的不在法向');
            out[0][i][j] = c[0];
            out[1][i][j] = c[1];
          }
        return out;
      };
      for (const [u, v] of [
        [0.3, -0.4],
        [1.1, 0.5],
        [-0.7, 0.9],
      ]) {
        const f = forms(r, u, v);
        must(Math.abs(f.F) > 0.05, '高斯方程的检验曲面要 F ≠ 0');
        const g = Gam(u, v);
        const hh = 1e-2;
        const d2G211 = d1((t) => Gam(u, t)[1][0][0], v, hh);
        const d1G212 = d1((t) => Gam(t, v)[1][0][1], u, hh);
        const rhs = d2G211 - d1G212 + g[0][0][0] * g[1][0][1] + g[1][0][0] * g[1][1][1] - g[0][0][1] * g[1][0][0] - g[1][0][1] ** 2;
        must(Math.abs(rhs - f.E * f.K) < 1e-5 * Math.max(1, Math.abs(f.E * f.K)), `高斯方程 (${u},${v})：${rhs} vs ${f.E * f.K}`);
        // 布廖斯基公式在这张曲面上也核一遍（证明 (b) 写对了）
        const Ef: Scalar = (s, t) => forms(r, s, t).E;
        const Ff: Scalar = (s, t) => forms(r, s, t).F;
        const Gf: Scalar = (s, t) => forms(r, s, t).G;
        const kb = brioschi(Ef, Ff, Gf, u, v, 1e-2);
        must(Math.abs(kb - f.K) < 1e-5, `布廖斯基公式 (${u},${v})：${kb} vs ${f.K}`);
      }
    }
    // F = 0 的式子（讲解 :55）和特例 −(√G)''/√G，跟布廖斯基公式比
    {
      const E: Scalar = (u, v) => 1 + 0.3 * Math.sin(u + 2 * v) ** 2;
      const G: Scalar = (u, v) => 2 + u * u * Math.cos(v) + 0.5 * v;
      for (const [u, v] of [
        [0.4, 0.2],
        [1.0, -0.3],
      ]) {
        const sq: Scalar = (s, t) => Math.sqrt(E(s, t) * G(s, t));
        const A: Scalar = (s, t) => d1((w) => E(s, w), t) / sq(s, t);
        const B: Scalar = (s, t) => d1((w) => G(w, t), s) / sq(s, t);
        const K0 = (-1 / (2 * sq(u, v))) * (d1((t) => A(u, t), v) + d1((s) => B(s, v), u));
        const Kb = brioschi(E, () => 0, G, u, v);
        must(Math.abs(K0 - Kb) < 1e-5, `F=0 式 ${K0} vs ${Kb}`);
      }
      // 特例
      const Gs = (u: number) => (1 + u + u ** 3 / 5) ** 2;
      for (const u of [0.3, 1.4]) {
        const k1 = -d2((t) => Math.sqrt(Gs(t)), u) / Math.sqrt(Gs(u));
        const kb = brioschi(() => 1, () => 0, (t) => Gs(t), u, 0);
        must(Math.abs(k1 - kb) < 1e-6, `特例 ${k1} vs ${kb}`);
      }
    }
    // 例 1：du² + a² sin²(u/a) dv²
    {
      const aa = 3;
      for (const u of [0.5, 2, 6]) {
        const kb = brioschi(() => 1, () => 0, (t) => (aa * Math.sin(t / aa)) ** 2, u, 0);
        must(near(kb, 1 / aa ** 2, 1e-6), `例 1 ${kb}`);
      }
      // 「√G 对 u 求两次导得 −(1/a) sin(u/a)」
      must(near(d2((t) => aa * Math.sin(t / aa), 1.3), -(1 / aa) * Math.sin(1.3 / aa), 1e-7), '例 1 二阶导');
    }
    // 旁白的周长：球面和 √G = sinh(cu)/c（第 5 题（3））
    {
      const aa = 1;
      for (const rr of [0.05, 0.1, 0.2]) {
        const exact = 2 * Math.PI * aa * Math.sin(rr / aa);
        const approx = 2 * Math.PI * rr - (Math.PI / 3) * (1 / aa ** 2) * rr ** 3;
        // 余项是 2π·r⁵/120 = (π/60) r⁵ 量级
        must(Math.abs(exact - approx) < 0.06 * rr ** 5, `周长 球面 r=${rr}`);
        const cc = 1.5;
        const exactH = (2 * Math.PI * Math.sinh(cc * rr)) / cc;
        const approxH = 2 * Math.PI * rr - (Math.PI / 3) * -(cc * cc) * rr ** 3;
        must(Math.abs(exactH - approxH) < 0.06 * cc ** 4 * rr ** 5 * Math.cosh(cc * rr), `周长 sinh r=${rr}`);
        must(near(brioschi(() => 1, () => 0, (t) => (Math.sinh(cc * t) / cc) ** 2, rr + 0.5, 0), -(cc * cc), 1e-6), 'sinh 的 K');
      }
    }
    // 第 6 题：K = −Δ ln μ /(2μ)
    {
      const aa = 2;
      const muM: Scalar = (_x, y) => 1 / Math.cosh(y / aa) ** 2; // 墨卡托：cos λ = sech(y/a)
      const Kc = (mu: Scalar, x: number, y: number) => {
        const lnmu: Scalar = (s, t) => Math.log(mu(s, t));
        const lap = d2((s) => lnmu(s, y), x) + d2((t) => lnmu(x, t), y);
        return -lap / (2 * mu(x, y));
      };
      for (const y of [0.3, 1.5, -2]) must(near(Kc(muM, 0.4, y), 1 / aa ** 2, 1e-6), `第 6 题墨卡托 y=${y}`);
      // 墨卡托 y 和纬度：cos λ = sech(y/a)
      const lam = 0.7;
      const yy = aa * Math.log(Math.tan(Math.PI / 4 + lam / 2));
      must(near(Math.cos(lam), 1 / Math.cosh(yy / aa), 1e-12), '墨卡托 cos λ = sech(y/a)');
      const muO: Scalar = (x, y) => 1 / (1 + x * x + 0.5 * y * y + 0.3 * x * y) ** 2;
      for (const [x, y] of [
        [0.2, 0.5],
        [-1, 0.3],
      ])
        must(Math.abs(Kc(muO, x, y) - brioschi(muO, () => 0, muO, x, y)) < 1e-5, '第 6 题一般 μ');
      // 面积放大倍数 1/μ：K > 0 时 Δ ln(1/μ) = 2μK > 0
      for (const y of [0.3, 1.5]) {
        const f: Scalar = (x, t) => -Math.log(muM(x, t));
        const lap = d2((s) => f(s, y), 0.1) + d2((t) => f(0.1, t), y);
        must(lap > 0, '第 6 题 ln(1/μ) 的拉普拉斯应为正');
      }
    }
    // 第 7 题（2）（修订后）：波纹板 z = h sin(x/ℓ) 顺着波纹弯成拱，(x, y, z) ↦ (x, (R+z) sin(y/R), (R+z) cos(y/R) − R)
    {
      const h = 0.3;
      const l = 0.5;
      const RR = 4;
      const f = (x: number) => h * Math.sin(x / l);
      const arch: Surf = (x, y) => [x, (RR + f(x)) * Math.sin(y / RR), (RR + f(x)) * Math.cos(y / RR) - RR];
      const xc = (Math.PI * l) / 2; // 波峰
      for (const y of [0, 0.7, -1.3]) {
        const fa = forms(arch, xc, y);
        must(Math.abs(fa.K - h / (l * l * (RR + h))) < 1e-6, `第 7 题 K ${fa.K}`);
        must(Math.abs(fa.F) < 1e-9 && near(fa.E, 1, 1e-8) && near(fa.G, ((RR + h) / RR) ** 2, 1e-8), '第 7 题 E、F、G');
        // 自带的 n 在波峰处是 (0, sin φ, cos φ)：背离拱的轴；L = −h/ℓ²，N = −(R+h)/R²
        must(norm(sub(fa.n, [0, Math.sin(y / RR), Math.cos(y / RR)])) < 1e-8, '第 7 题 n');
        must(near(fa.L, -h / (l * l), 1e-6) && Math.abs(fa.M) < 1e-8 && near(fa.N, -(RR + h) / (RR * RR), 1e-6), '第 7 题 L、M、N');
      }
      // 弯以前 K = 0
      must(Math.abs(forms((x, y) => [x, y, f(x)], xc, 0.3).K) < 1e-8, '第 7 题弯以前 K');
      // 沿波峰、波谷的线（y 从 0 到 Y）弯后长度：折线求和
      const Y = 2;
      const lenAt = (x: number) => {
        let s = 0;
        const n = 20000;
        for (let i = 0; i < n; i++) s += norm(sub(arch(x, ((i + 1) * Y) / n), arch(x, (i * Y) / n)));
        return s;
      };
      must(near(lenAt(xc) / Y, (RR + h) / RR, 1e-6) && near(lenAt(3 * xc) / Y, (RR - h) / RR, 1e-6), '第 7 题长度倍数');
      // 板在这样的参数下正则（R > h）：叉积不为零
      for (const x of [0, 0.4, 1.1, 2.5]) must(norm(cross(forms(arch, x, 0.5).ru, forms(arch, x, 0.5).rv)) > 0.1, '第 7 题正则');
    }
    // 第 8 题（1）（修订后）：纺锤形旋转面 ρ = c b sin(u/b) 处处 K = 1/b²，又不是球面（经线方向的法曲率不是 1/b）
    {
      const b = 2.5;
      const c = 0.7;
      const rho = (u: number) => c * b * Math.sin(u / b);
      const zz = (u: number): number => {
        const m = 2000;
        const hh = u / m;
        let s = 0;
        for (let i = 0; i <= m; i++) {
          const w = i === 0 || i === m ? 1 : i % 2 ? 4 : 2;
          s += w * Math.sqrt(1 - (c * Math.cos((i * hh) / b)) ** 2);
        }
        return (s * hh) / 3;
      };
      const sp = revolution(rho, zz, 1);
      for (const u of [0.8, 2, 3.5]) {
        const fs = forms(sp, u, 0.4);
        must(near(fs.E, 1, 1e-6) && near(fs.K, 1 / b ** 2, 1e-5), `第 8 题纺锤 K ${fs.K}`);
        // 两个主曲率不相等（不是脐点），所以不是球面的一块
        must(Math.abs(fs.L / fs.E - fs.N / fs.G) > 1e-3, '第 8 题纺锤是脐点？');
      }
      // 把 cθ 当新经度：I = du² + b² sin²(u/b) dθ'²，和半径 b 的球面（余纬 u/b）相同
      must(near((rho(1.3) / c) ** 2, (b * Math.sin(1.3 / b)) ** 2, 1e-12), '第 8 题换经度');
    }
    // 第 8 题：100 km 的一圈短多少米；边长 100 km 的等边三角形内角和超出多少（量级）
    const short100 = (2 * Math.PI * 100 - 2 * Math.PI * Rkm * Math.sin(100 / Rkm)) * 1000;
    must(Math.abs(short100 - 26) < 0.5, `第 8 题 100 km 一圈短 ${short100} m`);
    const excessArcsec = ((Math.sqrt(3) / 4) * 100 ** 2 / Rkm ** 2) * (180 / Math.PI) * 3600;

    // 判题试填（只报告，不比对）
    const rel = (x: number, y: number) => Math.abs(x - y) / Math.abs(y);
    console.log(
      '判题试填：p3 精确',
      p3.toFixed(4),
      '三位有效数字',
      Number(p3.toPrecision(3)),
      '差',
      Math.abs(Number(p3.toPrecision(3)) - p3).toFixed(4),
      `（相对 ${rel(Number(p3.toPrecision(3)), p3).toExponential(2)}）`,
      '；近似式',
      p3approx.toFixed(4),
      '差',
      Math.abs(p3approx - p3).toFixed(4),
      '，近似式照三位有效数字填',
      Number(p3approx.toPrecision(3)),
      '差',
      Math.abs(Number(p3approx.toPrecision(3)) - p3).toFixed(4),
    );
    console.log('第 8 题：100 km 一圈短', short100.toFixed(2), 'm；边长 100 km 的等边三角形内角和超出', excessArcsec.toFixed(1), '角秒');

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
