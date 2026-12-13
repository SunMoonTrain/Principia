// 独立验算 math.differential-geometry.principal-curvatures 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：node --import tsx tools/verify/math.differential-geometry.principal-curvatures.ts
//
// 不套讲解的 det(II − κI) = 0：每道题都给出一张具体的参数曲面，
//   法向量由 r_u × r_v 归一化后数值求出（四阶中心差分），
//   形状算子按定义 W(r_u) = −n_u、W(r_v) = −n_v 在基 (r_u, r_v) 下数值求出，主曲率是它的特征值；
//   另用「沿各切方向取参数直线、法曲率 = c''·n / |c'|²」在切平面的单位圆上扫一遍，取最大、最小值交叉核对
//   （这一路只用 second-fundamental-form 的法曲率定义，不用特征值）。
// p1 只给了一点处的 I、II：造一张在原点正好有这两个系数的曲面 r(u, v) = (u, 2v, u² + 2uv + v²)
//    （r_u = (1,0,0)、r_v = (0,2,0)、n = (0,0,1)，r_uu·n = r_uv·n = r_vv·n = 2），再照上面算。
// p2 五张曲面逐个求 K = κ1κ2（A–C、E 是函数图像，D 用椭球面的经纬参数化）；E 取朝下的法向量。
// p3 z = x² + y² 在 (1, 2) 处，n 朝上。另用旋转面的子午线曲率、纬线的法曲率（默尼耶）核一遍。
// p4 角膜面 z = 0.065x² + 0.001xy + 0.064y²（mm），n 的 z 分量为正；
//    光焦度差 = (1.376 − 1) · (κ2 − κ1)，κ 由 mm⁻¹ 换成 m⁻¹；较大主曲率的特征向量和 x 轴的夹角，取 [0°, 180°)。
// 另外核了讲解、例题和难题用到的数（不参与比对，只在不对时报错）：
//    例 1 z = xy 在 (1, 0)：E、F、G、L、M、N，主曲率 ±1/2，K、H，主方向 (√2, ±1) 按 I 垂直、直接点乘不为零；
//    例 2 环面（R = 2、a = 0.7，几个 θ）：自带的 n 朝管子中心，主曲率 {1/a, cosθ/ρ}，K 的式子，外圈、内圈、顶圈的正负；
//    p6 悬链面：H = 0、K = −1/(c² cosh⁴(v/c))，∬|K| dA = 4π（数值积分），高斯映射的像避开两极、经线方向单射；
//    p7 互相垂直的两方向法曲率之和 = 2H，各方向法曲率的平均 = H（在几张曲面的随机点上）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, rng, solve, type Vec } from './math.vector-calculus._vc.ts';

type Surf = (u: number, v: number) => Vec;

const deg = Math.PI / 180;
const add = (a: Vec, b: Vec): Vec => a.map((x, i) => x + b[i]);
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

/** 四阶中心差分：g 在 t 处的导数（g 取值是向量）。 */
function d1(g: (t: number) => Vec, t: number, h = 1e-3): Vec {
  return scale(add(sub(scale(g(t + h), 8), scale(g(t - h), 8)), sub(g(t - 2 * h), g(t + 2 * h))), 1 / (12 * h));
}
/** 四阶中心差分：二阶导数。 */
function d2(g: (t: number) => Vec, t: number, h = 1e-3): Vec {
  const s = add(scale(add(g(t + h), g(t - h)), 16), scale(add(g(t + 2 * h), g(t - 2 * h)), -1));
  return scale(add(s, scale(g(t), -30)), 1 / (12 * h * h));
}

const ru = (r: Surf, u: number, v: number): Vec => d1((t) => r(t, v), u);
const rv = (r: Surf, u: number, v: number): Vec => d1((t) => r(u, t), v);

/** 自带的单位法向量 r_u × r_v / |…|，flip 为真时取反方向。 */
const normalOf = (r: Surf, flip = false) => (u: number, v: number): Vec => {
  const n = unit(cross(ru(r, u, v), rv(r, u, v)));
  return flip ? scale(n, -1) : n;
};

/** 按定义 W(r_u) = −n_u、W(r_v) = −n_v 求矩阵（列是像在基 (r_u, r_v) 下的坐标）。 */
function shape(r: Surf, nFn: (u: number, v: number) => Vec, u: number, v: number) {
  const a = ru(r, u, v);
  const b = rv(r, u, v);
  const nu = d1((t) => nFn(t, v), u);
  const nv = d1((t) => nFn(u, t), v);
  const G = [
    [dot(a, a), dot(a, b)],
    [dot(b, a), dot(b, b)],
  ];
  const c1 = solve(G, [-dot(nu, a), -dot(nu, b)]);
  const c2 = solve(G, [-dot(nv, a), -dot(nv, b)]);
  // 核对 −n_u 确实落在切平面里（W 是切平面到自己的映射）
  const resid = norm(sub(scale(nu, -1), add(scale(a, c1[0]), scale(b, c1[1]))));
  if (resid > 1e-6) throw new Error(`n_u 不在切平面里：${resid}`);
  const W = [
    [c1[0], c2[0]],
    [c1[1], c2[1]],
  ];
  return { W, a, b, n: nFn(u, v) };
}

/** 2×2 矩阵的两个实特征值（从小到大）和对应的特征向量。 */
function eig2(W: Vec[]): { k: [number, number]; vec: [Vec, Vec] } {
  const tr = W[0][0] + W[1][1];
  const det = W[0][0] * W[1][1] - W[0][1] * W[1][0];
  const disc = tr * tr - 4 * det;
  if (disc < -1e-9) throw new Error(`特征值不是实数：${disc}`);
  const s = Math.sqrt(Math.max(0, disc));
  const k: [number, number] = [(tr - s) / 2, (tr + s) / 2];
  const vecOf = (lam: number): Vec => {
    // (W − λ)x = 0：取较大的那一行
    const r0 = [W[0][0] - lam, W[0][1]];
    const r1 = [W[1][0], W[1][1] - lam];
    const row = Math.hypot(r0[0], r0[1]) > Math.hypot(r1[0], r1[1]) ? r0 : r1;
    if (Math.hypot(row[0], row[1]) < 1e-12) return [1, 0];
    return [-row[1], row[0]];
  };
  return { k, vec: [vecOf(k[0]), vecOf(k[1])] };
}

/** 主曲率：W 的特征值。 */
function principal(r: Surf, nFn: (u: number, v: number) => Vec, u: number, v: number) {
  const s = shape(r, nFn, u, v);
  return { ...s, ...eig2(s.W) };
}

/** 交叉核对：沿切平面单位圆上 m 个方向取参数直线，法曲率 c''·n/|c'|²，返回最小、最大值。 */
function sweep(r: Surf, n: Vec, u: number, v: number, m = 720): [number, number] {
  const a = ru(r, u, v);
  const b = rv(r, u, v);
  const e1 = unit(a);
  const e2 = cross(n, e1);
  const G = [
    [dot(a, a), dot(a, b)],
    [dot(b, a), dot(b, b)],
  ];
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < m; i++) {
    const phi = (Math.PI * i) / m;
    const w = add(scale(e1, Math.cos(phi)), scale(e2, Math.sin(phi)));
    const [xi, eta] = solve(G, [dot(w, a), dot(w, b)]);
    const c = (t: number): Vec => r(u + t * xi, v + t * eta);
    const kn = dot(d2(c, 0, 1e-3), n) / dot(d1(c, 0), d1(c, 0));
    lo = Math.min(lo, kn);
    hi = Math.max(hi, kn);
  }
  return [lo, hi];
}

const graph = (h: (x: number, y: number) => number): Surf => (x, y) => [x, y, h(x, y)];
const near = (x: number, y: number, tol = 1e-6): boolean => Math.abs(x - y) <= tol * Math.max(1, Math.abs(y));

export const verification: Verification = {
  lesson: 'math.differential-geometry.principal-curvatures',
  notes: {
    p1:
      '造曲面 r = (u, 2v, u²+2uv+v²) 使原点处 I = du²+4dv²、II = 2du²+4dudv+2dv²；W = −dn 的特征值 0、2.5，'
      + '扫切方向的法曲率最小 0、最大 2.5，一致。',
    p2:
      'K：A 12，B 0，C −12，D（椭球面在 (2,0,0)，两个主曲率都是 2）4，E（朝下的 n）4。选 A、D、E；E 说明 K 不随法向变。',
    p3:
      'z=x²+y² 在 (1,2)，n 朝上：主曲率 2/21^{3/2} ≈ 0.020783、2/√21 ≈ 0.436436（子午线曲率、纬线法曲率另核一致）。'
      + '照四位小数填 0.0208、0.4364，和答案比，见下面「判题试填」。',
    p4:
      '原点处 W 的特征值 0.127586、0.130414 mm⁻¹，差 2.8284 m⁻¹，乘 0.376 得 1.0635 D；'
      + '较大主曲率的方向和 x 轴成 22.5°。照三位有效数字填 1.06，和答案比见下面「判题试填」。',
  },
  compute() {
    const rand = rng(28_0820);

    // ---- p1 ----
    const s1: Surf = (u, v) => [u, 2 * v, u * u + 2 * u * v + v * v];
    {
      const a = ru(s1, 0, 0);
      const b = rv(s1, 0, 0);
      const n = normalOf(s1)(0, 0);
      const I = [dot(a, a), dot(a, b), dot(b, b)];
      const II = [
        dot(d2((t) => s1(t, 0), 0), n),
        dot(d1((t) => rv(s1, t, 0), 0), n),
        dot(d2((t) => s1(0, t), 0), n),
      ];
      const want = [1, 0, 4, 2, 2, 2];
      [...I, ...II].forEach((x, i) => {
        if (!near(x, want[i])) throw new Error(`p1 造的曲面系数不对：${I} ${II}`);
      });
    }
    const pr1 = principal(s1, normalOf(s1), 0, 0);
    const sw1 = sweep(s1, pr1.n, 0, 0);
    if (!near(sw1[0], pr1.k[0], 1e-5) || !near(sw1[1], pr1.k[1], 1e-5)) throw new Error(`p1 两种算法不一致 ${sw1} ${pr1.k}`);
    const p1 = pr1.k;

    // ---- p2 ----
    const Kof = (r: Surf, u: number, v: number, flip = false): number => {
      const { k } = principal(r, normalOf(r, flip), u, v);
      return k[0] * k[1];
    };
    const ellipsoid: Surf = (th, ph) => [2 * Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
    // E：z = −x²−y²，图像参数自带的 n 朝上，取反得朝下
    const Ks = [
      Kof(graph((x, y) => x * x + 3 * y * y), 0, 0),
      Kof(graph((x, y) => (x + y) ** 2), 0, 0),
      Kof(graph((x, y) => x * x + 4 * x * y + y * y), 0, 0),
      Kof(ellipsoid, Math.PI / 2, 0),
      Kof(graph((x, y) => -x * x - y * y), 0, 0, true),
    ];
    if (!(normalOf(graph((x, y) => -x * x - y * y), true)(0, 0)[2] < 0)) throw new Error('p2 E 的法向量没朝下');
    if (!near(ellipsoid(Math.PI / 2, 0)[0], 2)) throw new Error('p2 D 的点不对');
    const p2 = Ks.map((K, i) => (K > 1e-6 ? i + 1 : 0)).filter((i) => i > 0);
    // B 的 K 应为 0（不是因数值噪声判错）
    if (Math.abs(Ks[1]) > 1e-6) throw new Error(`p2 B 的 K 不为 0：${Ks[1]}`);

    // ---- p3 ----
    const s3 = graph((x, y) => x * x + y * y);
    const pr3 = principal(s3, normalOf(s3), 1, 2);
    if (!(pr3.n[2] > 0)) throw new Error('p3 n 没朝上');
    const sw3 = sweep(s3, pr3.n, 1, 2);
    if (!near(sw3[0], pr3.k[0], 1e-5) || !near(sw3[1], pr3.k[1], 1e-5)) throw new Error(`p3 两种算法不一致 ${sw3} ${pr3.k}`);
    {
      // 旋转面：子午线 z = ρ²（平面曲线曲率），纬线（半径 ρ 的圆，曲率 1/ρ）的法曲率 = (1/ρ)·cos(主法向量与 n 的夹角)
      const rho = Math.sqrt(5);
      const kMer = 2 / Math.pow(1 + 4 * rho * rho, 1.5);
      const nz = 1 / Math.sqrt(1 + 4 * rho * rho); // n 朝上：(−2ρ e_ρ + e_z)/√(1+4ρ²)，主法向量 −e_ρ
      const kPar = (1 / rho) * (2 * rho * nz);
      if (!near(kMer, pr3.k[0], 1e-6) || !near(kPar, pr3.k[1], 1e-6)) throw new Error(`p3 旋转面核对不一致 ${kMer} ${kPar} ${pr3.k}`);
    }
    const p3 = pr3.k;

    // ---- p4 ----
    const s4 = graph((x, y) => 0.065 * x * x + 0.001 * x * y + 0.064 * y * y);
    const pr4 = principal(s4, normalOf(s4), 0, 0);
    if (!(pr4.n[2] > 0)) throw new Error('p4 n 的 z 分量不为正');
    const dPower = (1.376 - 1) * (pr4.k[1] - pr4.k[0]) * 1000; // mm⁻¹ → m⁻¹
    const vBig = pr4.vec[1];
    // 基 (r_x, r_y) 在原点就是 x、y 轴方向
    let ang = Math.atan2(vBig[1], vBig[0]) / deg;
    ang = ((ang % 180) + 180) % 180;
    {
      // 扫方向核对角度：较大法曲率的方向
      let best = -Infinity;
      let bestPhi = 0;
      for (let i = 0; i < 3600; i++) {
        const phi = (Math.PI * i) / 3600;
        const c = (t: number): Vec => s4(t * Math.cos(phi), t * Math.sin(phi));
        const kn = dot(d2(c, 0, 1e-2), pr4.n) / dot(d1(c, 0), d1(c, 0));
        if (kn > best) {
          best = kn;
          bestPhi = phi / deg;
        }
      }
      if (Math.abs(bestPhi - ang) > 0.1) throw new Error(`p4 角度两种算法不一致 ${bestPhi} ${ang}`);
      // 角膜半径是否像真实的（7–8.5 mm）
      const radii = pr4.k.map((k) => 1 / k);
      if (!radii.every((R) => R > 7 && R < 8.5)) throw new Error(`p4 曲率半径不像角膜 ${radii}`);
    }
    const p4 = [dPower, ang];

    // ---- 讲解、例题、难题里的数（不比对，只核） ----
    // 例 1：z = xy 在 (1, 0)，n 朝上
    {
      const s = graph((x, y) => x * y);
      const n = normalOf(s)(1, 0);
      if (!(n[2] > 0) || norm(sub(n, scale([0, -1, 1], Math.SQRT1_2))) > 1e-9) throw new Error(`例 1 n ${n}`);
      const a = ru(s, 1, 0);
      const b = rv(s, 1, 0);
      const E = dot(a, a);
      const F = dot(a, b);
      const G = dot(b, b);
      const L = dot(d2((t) => s(t, 0), 1), n);
      const M = dot(d1((t) => rv(s, t, 0), 1), n);
      const N = dot(d2((t) => s(1, t), 0), n);
      const want = [1, 0, 2, 0, Math.SQRT1_2, 0];
      [E, F, G, L, M, N].forEach((x, i) => {
        if (Math.abs(x - want[i]) > 1e-8) throw new Error(`例 1 系数 ${[E, F, G, L, M, N]}`);
      });
      const pr = principal(s, normalOf(s), 1, 0);
      if (!near(pr.k[0], -0.5) || !near(pr.k[1], 0.5)) throw new Error(`例 1 主曲率 ${pr.k}`);
      const sw = sweep(s, n, 1, 0);
      if (!near(sw[0], -0.5, 1e-5) || !near(sw[1], 0.5, 1e-5)) throw new Error(`例 1 扫方向 ${sw}`);
      // 主方向：κ = 1/2 对 (√2, 1)，κ = −1/2 对 (√2, −1)
      const [vm, vp] = pr.vec;
      if (Math.abs(vp[1] / vp[0] - Math.SQRT1_2) > 1e-6 || Math.abs(vm[1] / vm[0] + Math.SQRT1_2) > 1e-6) throw new Error(`例 1 主方向 ${pr.vec}`);
      // 矩阵 I⁻¹II = [[0, 1/√2], [1/(2√2), 0]]
      const W = pr.W;
      const wantW = [
        [0, Math.SQRT1_2],
        [Math.SQRT1_2 / 2, 0],
      ];
      if (!W.every((row, i) => row.every((x, j) => Math.abs(x - wantW[i][j]) < 1e-8))) throw new Error(`例 1 矩阵 ${JSON.stringify(W)}`);
      // 直接点乘 (√2,1)·(√2,−1) = 1；按 I：E·2 + G·(−1) = 0
      const s2 = Math.SQRT2;
      if (Math.abs(s2 * s2 - 1 - 1) > 1e-12 || Math.abs(E * s2 * s2 + G * 1 * -1) > 1e-8) throw new Error('例 1 垂直');
      // 「离中心一个单位，弯得只有中心处的一半」：中心（原点）处主曲率 ±1
      const pr0 = principal(s, normalOf(s), 0, 0);
      if (!near(pr0.k[0], -1) || !near(pr0.k[1], 1)) throw new Error(`例 1 中心主曲率 ${pr0.k}`);
    }
    // 例 2：环面
    {
      const R = 2;
      const a = 0.7;
      const torus: Surf = (th, ph) => [(R + a * Math.cos(th)) * Math.cos(ph), (R + a * Math.cos(th)) * Math.sin(ph), a * Math.sin(th)];
      for (const th of [0, 0.4, Math.PI / 2, 2, Math.PI, -Math.PI / 2, 4]) {
        const ph = 0.3;
        const rho = R + a * Math.cos(th);
        const pr = principal(torus, normalOf(torus), th, ph);
        const p = torus(th, ph);
        const center = [R * Math.cos(ph), R * Math.sin(ph), 0];
        const toCenter = unit(sub(center, p));
        if (norm(sub(pr.n, toCenter)) > 1e-8) throw new Error(`例 2 自带的 n 不朝管子中心 θ=${th}`);
        const want = [1 / a, Math.cos(th) / rho].sort((x, y) => x - y);
        if (!near(pr.k[0], want[0], 1e-6) || !near(pr.k[1], want[1], 1e-6)) throw new Error(`例 2 主曲率 θ=${th}: ${pr.k} vs ${want}`);
        const K = pr.k[0] * pr.k[1];
        const Kf = Math.cos(th) / (a * rho);
        if (Math.abs(K - Kf) > 1e-6) throw new Error(`例 2 K θ=${th}`);
        // 主方向沿 r_θ、r_φ：W 对角
        if (Math.abs(pr.W[0][1]) > 1e-7 || Math.abs(pr.W[1][0]) > 1e-7) throw new Error(`例 2 W 不对角 θ=${th}`);
      }
      // 外圈 θ=0 K>0，内圈 θ=π K<0，顶圈 θ=±π/2 K=0
      const Kat = (th: number) => Math.cos(th) / (a * (R + a * Math.cos(th)));
      if (!(Kat(0) > 0 && Kat(Math.PI) < 0 && Math.abs(Kat(Math.PI / 2)) < 1e-12)) throw new Error('例 2 正负');
      // 内圈沿纬线的法曲率 cosθ/ρ < 0：按朝管子中心的 n 是负的，即背着管子中心弯
      if (!(Math.cos(Math.PI) / (R - a) < 0)) throw new Error('例 2 内圈');
    }
    // p6 悬链面 (c cosh(v/c) cos u, c cosh(v/c) sin u, v)
    {
      const c = 1.3;
      const cat: Surf = (u, v) => [c * Math.cosh(v / c) * Math.cos(u), c * Math.cosh(v / c) * Math.sin(u), v];
      for (let k = 0; k < 10; k++) {
        const u = 6 * rand();
        const v = 4 * (rand() - 0.5);
        const pr = principal(cat, normalOf(cat), u, v);
        const H = (pr.k[0] + pr.k[1]) / 2;
        const K = pr.k[0] * pr.k[1];
        if (Math.abs(H) > 1e-7) throw new Error(`p6 H 不为零 ${H}`);
        const Kf = -1 / (c * c * Math.cosh(v / c) ** 4);
        if (Math.abs(K - Kf) > 1e-7) throw new Error(`p6 K ${K} vs ${Kf}`);
      }
      // 腰圈 v = 0 处 |K| 最大（主曲率 ±1/c）
      const pr0 = principal(cat, normalOf(cat), 0.2, 0);
      if (!near(pr0.k[1], 1 / c, 1e-6)) throw new Error(`p6 腰圈 ${pr0.k}`);
      // ∬|K| dA：dA = c cosh²(v/c) du dv，|K| dA = du dv /(c cosh²(v/c))，对 v 积分 2，对 u 积分 2π → 4π
      let s = 0;
      const n = 200000;
      const V = 40 * c;
      const hstep = (2 * V) / n;
      for (let i = 0; i <= n; i++) {
        const v = -V + i * hstep;
        const ru0 = ru(cat, 0, v);
        const rv0 = rv(cat, 0, v);
        if (i % 20000 === 0) {
          // 抽查面积元
          const dA = norm(cross(ru0, rv0));
          if (Math.abs(dA - c * Math.cosh(v / c) ** 2) > 1e-6 * dA) throw new Error('p6 面积元');
        }
        const g = (1 / (c * c * Math.cosh(v / c) ** 4)) * c * Math.cosh(v / c) ** 2;
        s += (i === 0 || i === n ? 0.5 : 1) * g;
      }
      const total = 2 * Math.PI * s * hstep;
      if (Math.abs(total - 4 * Math.PI) > 1e-6) throw new Error(`p6 ∬|K| = ${total}`);
      // 高斯映射：n 的 z 分量 = −tanh(v/c)·(±1)，v 从 −∞ 到 +∞ 单调地取遍 (−1, 1)，两极取不到
      const nz = (v: number) => normalOf(cat)(0.3, v)[2];
      let mono = true;
      let prev = nz(-8);
      for (let v = -8; v <= 8; v += 0.05) {
        const z = nz(v);
        if (Math.abs(Math.abs(z) - Math.abs(Math.tanh(v / c))) > 1e-8) throw new Error(`p6 n_z ${z}`);
        if (z * Math.sign(nz(8) - nz(-8)) < prev * Math.sign(nz(8) - nz(-8)) - 1e-12) mono = false;
        prev = z;
      }
      if (!mono) throw new Error('p6 高斯映射的 z 分量不单调');
    }
    // p7：互相垂直的两方向法曲率之和 = 2H；各方向平均 = H
    {
      const surfs: Surf[] = [
        graph((x, y) => 0.3 * x ** 3 - x * y + 2 * y * y),
        (u, v) => [(2 + Math.cos(u)) * Math.cos(v), (2 + Math.cos(u)) * Math.sin(v), Math.sin(u)],
        (u, v) => [u * Math.cos(v), u * Math.sin(v), 0.7 * v + u * u],
      ];
      for (const r of surfs) {
        for (let k = 0; k < 5; k++) {
          const u = 0.3 + 1.2 * rand();
          const v = 0.3 + 1.2 * rand();
          const pr = principal(r, normalOf(r), u, v);
          const H = (pr.k[0] + pr.k[1]) / 2;
          const a = ru(r, u, v);
          const b = rv(r, u, v);
          const e1 = unit(a);
          const e2 = cross(pr.n, e1);
          const G = [
            [dot(a, a), dot(a, b)],
            [dot(b, a), dot(b, b)],
          ];
          const kn = (phi: number): number => {
            const w = add(scale(e1, Math.cos(phi)), scale(e2, Math.sin(phi)));
            const [xi, eta] = solve(G, [dot(w, a), dot(w, b)]);
            const cc = (t: number): Vec => r(u + t * xi, v + t * eta);
            return dot(d2(cc, 0), pr.n) / dot(d1(cc, 0), d1(cc, 0));
          };
          const phi = 3 * rand();
          if (Math.abs(kn(phi) + kn(phi + Math.PI / 2) - 2 * H) > 1e-5) throw new Error('p7 和不是 2H');
          let mean = 0;
          const m = 360;
          for (let i = 0; i < m; i++) mean += kn((2 * Math.PI * i) / m) / m;
          if (Math.abs(mean - H) > 1e-5) throw new Error('p7 平均不是 H');
        }
      }
    }

    // 判题试填（只报告，不比对）：照题面位数四舍五入后的相对误差
    const tries = {
      p3: [Number(p3[0].toFixed(4)), Number(p3[1].toFixed(4))].map((x, i) => Math.abs(x - p3[i])),
      p4: [Number(dPower.toPrecision(3)), Number(ang.toPrecision(3))].map((x, i) => Math.abs(x - p4[i])),
    };
    console.log('判题试填（照题面位数四舍五入后与精确值之差）：', JSON.stringify(tries));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
