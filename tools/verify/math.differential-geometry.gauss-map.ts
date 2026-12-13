// 独立验算 math.differential-geometry.gauss-map 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.gauss-map.ts
//
// 不套讲解的 [W_p] = I⁻¹II：法向量一律由 r_x × r_y（或梯度）归一化后数值求出，变化率用中心差分。
// p1 逐条在采样点上算单位法向量：
//    A 圆锥面 z = √(x²+y²)：在一圈半径、角度上采样，看第三分量是否恒定（恒定 ⇒ 像落在一个纬线圈上）。
//    B 马鞍面 z = xy 与抛物面 z = x²+y²：在开的上半球面上随机取方向，两张曲面上都解出原像（各自的法向量公式
//      反解，再正算回去核对），说明两个像都是整个开的上半球面、彼此相等，B「比抛物面的像小」不成立。
//    C 单叶双曲面取 (x,y,−z) 方向：沿 z 采样，第三分量的绝对值上确界 → 1/√2 < 1，像只是一条带，不是整个球面。
//    D z = e^x：法向量第二分量恒为 0，落在 y = 0 的大圆上。
//    E z = x²−y²：法向量 ∝ (−2x, 2y, 1)，随机取两点比较像，再用反解说明是单射。
// p2 曲面 z = 2x²+y² 上取曲线 (3t/5, 4t/5, z)，t = 0 处速率为 1；n 取 z 分量为正，中心差分求 dn/dt。
// p3 椭圆经线 (a cos t, b sin t)，法向量 ∝ (b cos t, a sin t)；二分找法向量和赤道面成 30° 的 t，
//    再算这一点和地心连线的角度 atan2(b sin t, a cos t)，两者相减。
// p4 球半径 R，两塔沿半径方向立着，塔底弦长 1298 m 定出夹角 θ；塔顶在半径 R + h 的圆上，弦长相减。
//    另核：弧长当塔距算，差别远小于题面位数。
// 另外核了讲解、例题和难题用到的数（不参与比对，只在不对时报错）：
//    例 2 WGS 84 赤道、北极的经线曲率半径和 1° 纬度的长（按 1° 弧长积分，不只用端点的曲率半径）；
//    p6 的 n_u × n_v = det W · r_u × r_v 在几张曲面的随机点上（W 由 −dn 在基 (r_u, r_v) 下数值求出）；
//    例 1 两组参数下的矩阵。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, cross, dot, norm, rng, solve, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

/** 参数曲面 r 在 (u, v) 处的单位法向量 r_u × r_v / |…|，再按 orient 调整朝向。 */
function normalOf(r: (u: number, v: number) => Vec, u: number, v: number, orient: (n: Vec) => Vec = (n) => n): Vec {
  const e = 1e-6;
  const ru = scale(sub(r(u + e, v), r(u - e, v)), 1 / (2 * e));
  const rv = scale(sub(r(u, v + e), r(u, v - e)), 1 / (2 * e));
  return orient(unit(cross(ru, rv)));
}

const upward = (n: Vec): Vec => (n[2] < 0 ? scale(n, -1) : n);
const graph = (z: (x: number, y: number) => number) => (x: number, y: number): Vec => [x, y, z(x, y)];

/** 曲面 r、法向量取法 nFn 下，在 (u, v) 处按定义 W(r_u) = −n_u、W(r_v) = −n_v 求矩阵（列是像在基下的坐标）。 */
function shapeMatrix(r: (u: number, v: number) => Vec, nFn: (u: number, v: number) => Vec, u: number, v: number): { W: Vec[]; ru: Vec; rv: Vec; nu: Vec; nv: Vec } {
  const e = 1e-5;
  const ru = scale(sub(r(u + e, v), r(u - e, v)), 1 / (2 * e));
  const rv = scale(sub(r(u, v + e), r(u, v - e)), 1 / (2 * e));
  const nu = scale(sub(nFn(u + e, v), nFn(u - e, v)), 1 / (2 * e));
  const nv = scale(sub(nFn(u, v + e), nFn(u, v - e)), 1 / (2 * e));
  // 解 α r_u + β r_v = −n_u（最小二乘：点乘 r_u、r_v）
  const G = [
    [dot(ru, ru), dot(ru, rv)],
    [dot(rv, ru), dot(rv, rv)],
  ];
  const c1 = solve(G, [dot(scale(nu, -1), ru), dot(scale(nu, -1), rv)]);
  const c2 = solve(G, [dot(scale(nv, -1), ru), dot(scale(nv, -1), rv)]);
  return { W: [[c1[0], c2[0]], [c1[1], c2[1]]], ru, rv, nu, nv };
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.gauss-map',
  notes: {
    p1:
      'A 圆锥面法向量第三分量恒为 1/√2（像是一个纬线圈，对）；B 马鞍面 z=xy 和抛物面 z=x²+y² 的像都是整个开的上半球面，'
      + '两者相等，「比……的像小」不对；C 单叶双曲面的像只到 |n_z| < 1/√2 的带，不对；D z=e^x 的法向量第二分量恒为 0，对；'
      + 'E z=x²−y² 的高斯映射是单射，不对。答 A、D。',
    p2: 'z = 2x²+y² 上的曲线 (3t/5, 4t/5, z)，t=0 处速率 1，n 朝上；中心差分 dn/dt = (−12/5, −8/5, 0)。',
    p3:
      '经线椭圆上二分找法线与赤道面成 30° 的点，地心连线的角 29.8336°，差 0.16636°；'
      + '保留三位有效数字 0.166，差 3.6e-4，在题目的 abs 6e-4 以内，判对。',
    p4:
      '塔底弦长 1298 m 定夹角，塔顶弦长减塔底弦长 = 2h sin(θ/2) = 42.99 mm；弧长当塔距算差别 < 1e-6 mm。'
      + '保留两位有效数字 43，差 0.012，在题目的 abs 0.6 以内，判对。',
  },
  compute() {
    const rand = rng(28_0719);

    // ---- p1 ----
    // A
    const cone = graph((x, y) => Math.sqrt(x * x + y * y));
    const coneZ: number[] = [];
    for (let k = 0; k < 50; k++) {
      const rho = 0.2 + 3 * rand();
      const th = 2 * Math.PI * rand();
      coneZ.push(normalOf(cone, rho * Math.cos(th), rho * Math.sin(th), upward)[2]);
    }
    const A = coneZ.every((z) => Math.abs(z - Math.SQRT1_2) < 1e-6);
    // B：两张曲面的像都是开的上半球面
    const saddle = graph((x, y) => x * y);
    const parab = graph((x, y) => x * x + y * y);
    let bothCover = true;
    for (let k = 0; k < 200; k++) {
      // 上半球面上随机方向（第三分量 > 0.02）
      const th = 2 * Math.PI * rand();
      const zc = 0.02 + 0.98 * rand();
      const s = Math.sqrt(1 - zc * zc);
      const target: Vec = [s * Math.cos(th), s * Math.sin(th), zc];
      // 马鞍面 n ∝ (−y, −x, 1)：y = −p/r, x = −q/r
      const nS = normalOf(saddle, -target[1] / zc, -target[0] / zc, upward);
      // 抛物面 n ∝ (−2x, −2y, 1)：x = −p/(2r), y = −q/(2r)
      const nP = normalOf(parab, -target[0] / (2 * zc), -target[1] / (2 * zc), upward);
      if (norm(sub(nS, target)) > 1e-6 || norm(sub(nP, target)) > 1e-6) bothCover = false;
    }
    // 两张曲面的法向量第三分量都 > 0，像都在开的上半球面里
    for (let k = 0; k < 200; k++) {
      const x = 40 * (rand() - 0.5);
      const y = 40 * (rand() - 0.5);
      if (normalOf(saddle, x, y, upward)[2] <= 0 || normalOf(parab, x, y, upward)[2] <= 0) bothCover = false;
    }
    const B = !bothCover; // 两个像相等，「比……的像小」不成立
    // C
    const hyper = (t: number, z: number): Vec => {
      const rr = Math.sqrt(1 + z * z);
      return [rr * Math.cos(t), rr * Math.sin(t), z];
    };
    let maxAbsZ = 0;
    for (const z of [-1e4, -100, -10, -3, -1, 0, 1, 3, 10, 100, 1e4]) {
      const p = hyper(0.7, z);
      const n = unit([p[0], p[1], -p[2]]);
      // 核对 (x, y, −z) 确是法向：和两个切向量垂直
      const nGeom = normalOf(hyper, 0.7, z);
      if (Math.abs(Math.abs(dot(n, nGeom)) - 1) > 1e-6) throw new Error('p1 C 的法向量不对');
      maxAbsZ = Math.max(maxAbsZ, Math.abs(n[2]));
    }
    const C = maxAbsZ > 0.999;
    // D
    const expS = graph((x) => Math.exp(x));
    let D = true;
    for (let k = 0; k < 50; k++) {
      if (Math.abs(normalOf(expS, 6 * (rand() - 0.5), 6 * (rand() - 0.5), upward)[1]) > 1e-8) D = false;
    }
    // E：z = x²−y²，法向量 ∝ (−2x, 2y, 1)，由像反解 x = −p/(2r)、y = q/(2r)，唯一
    const hyp = graph((x, y) => x * x - y * y);
    let E = false;
    for (let k = 0; k < 200; k++) {
      const x = 10 * (rand() - 0.5);
      const y = 10 * (rand() - 0.5);
      const n = normalOf(hyp, x, y, upward);
      const xBack = -n[0] / (2 * n[2]);
      const yBack = n[1] / (2 * n[2]);
      if (Math.abs(xBack - x) > 1e-5 || Math.abs(yBack - y) > 1e-5) E = true; // 反解不回原点 ⇒ 不是单射
    }
    const p1 = [A, B, C, D, E].map((t, i) => (t ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p2 ----
    const z2 = (x: number, y: number): number => 2 * x * x + y * y;
    const curve2 = (t: number): Vec => [(3 * t) / 5, (4 * t) / 5, z2((3 * t) / 5, (4 * t) / 5)];
    const nAlong = (t: number): Vec => normalOf(graph(z2), curve2(t)[0], curve2(t)[1], upward);
    const h2 = 1e-4;
    const speed0 = norm(scale(sub(curve2(h2), curve2(-h2)), 1 / (2 * h2)));
    if (Math.abs(speed0 - 1) > 1e-6) throw new Error('p2 起步速率不是 1');
    const p2 = scale(sub(nAlong(h2), nAlong(-h2)), 1 / (2 * h2));

    // ---- p3 ----
    const a = 6378137;
    const f = 1 / 298.257223563;
    const b = a * (1 - f);
    const normalAngle = (t: number): number => Math.atan2(a * Math.sin(t), b * Math.cos(t));
    const t30 = bisect((t) => normalAngle(t) - 30 * deg, 0, Math.PI / 2, 200);
    const geocentric = Math.atan2(b * Math.sin(t30), a * Math.cos(t30));
    const p3 = 30 - geocentric / deg;

    // ---- p4 ----
    const R = 6371e3;
    const span = 1298;
    const hTower = 211;
    const halfAngle = Math.asin(span / 2 / R);
    const top = 2 * (R + hTower) * Math.sin(halfAngle);
    const p4 = (top - span) * 1000;
    const p4Arc = hTower * (span / R) * 1000; // 把塔距当弧长
    if (Math.abs(p4Arc - p4) > 1e-3) throw new Error('p4 弦长、弧长两种算法差得太多');

    // ---- 讲解、例题、难题里的数（不比对，只核） ----
    // 例 2：经线曲率半径、1° 纬度的长（1° 弧长按积分算）
    const meridianArc = (phi0: number, phi1: number): number => {
      // 以法线纬度 φ 为参数：ds/dφ = 曲率半径 M(φ) = a(1−e²)/(1−e² sin²φ)^{3/2}
      const e2 = 1 - (b * b) / (a * a);
      const M = (phi: number): number => (a * (1 - e2)) / Math.pow(1 - e2 * Math.sin(phi) ** 2, 1.5);
      const n = 200;
      const d = (phi1 - phi0) / n;
      let s = M(phi0) + M(phi1);
      for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * M(phi0 + k * d);
      return (s * d) / 3;
    };
    const Req = (b * b) / a;
    const Rpole = (a * a) / b;
    const degEq = meridianArc(0, 1 * deg);
    const degPole = meridianArc(89 * deg, 90 * deg);
    if (Math.round(Req / 1000) !== 6335 || Math.round(Rpole / 1000) !== 6400) throw new Error(`例 2 曲率半径 ${Req} ${Rpole}`);
    if (Math.abs(degEq / 1000 - 110.6) > 0.05 || Math.abs(degPole / 1000 - 111.7) > 0.05) {
      throw new Error(`例 2 1° 的长 ${degEq} ${degPole}`);
    }
    if (!(degPole - degEq > 1000 && degPole - degEq < 2000)) throw new Error('例 2 差的不是一千多米');

    // p6：n_u × n_v = det W · r_u × r_v，几张曲面、随机点
    const surfaces: Array<(u: number, v: number) => Vec> = [
      graph((x, y) => x * y),
      graph((x, y) => 0.3 * x * x * x - x * y + 2 * y * y),
      (u, v) => [(2 + Math.cos(u)) * Math.cos(v), (2 + Math.cos(u)) * Math.sin(v), Math.sin(u)],
      (u, v) => [u * Math.cos(v), u * Math.sin(v), 0.7 * v + u * u],
    ];
    for (const r of surfaces) {
      for (let k = 0; k < 10; k++) {
        const u = 0.3 + 1.2 * rand();
        const v = 0.3 + 1.2 * rand();
        const { W, ru, rv, nu, nv } = shapeMatrix(r, (uu, vv) => normalOf(r, uu, vv), u, v);
        const lhs = cross(nu, nv);
        const det = W[0][0] * W[1][1] - W[0][1] * W[1][0];
        const rhs = scale(cross(ru, rv), det);
        if (norm(sub(lhs, rhs)) > 1e-4 * (1 + norm(rhs))) throw new Error(`p6 等式不成立：${lhs} vs ${rhs}`);
        // 定理：W(w1)·w2 = II(w1,w2) 对称；I[W] 对称
        const Wru = sub(scale(ru, W[0][0]), scale(rv, -W[1][0]));
        const Wrv = sub(scale(ru, W[0][1]), scale(rv, -W[1][1]));
        if (Math.abs(dot(Wru, rv) - dot(ru, Wrv)) > 1e-4) throw new Error('W 不自伴');
      }
    }

    // 例 1：卷芯两组参数
    const A1 = 1.3;
    const B1 = 0.8;
    const cyl = (p: number, z: number): Vec => [A1 * Math.cos(p), A1 * Math.sin(p), z];
    const tilde = (u: number, v: number): Vec => [A1 * Math.cos(u), A1 * Math.sin(u), B1 * u + v];
    const out = (r: (u: number, v: number) => Vec) => (u: number, v: number): Vec => {
      const n = normalOf(r, u, v);
      const p = r(u, v);
      return n[0] * p[0] + n[1] * p[1] < 0 ? scale(n, -1) : n;
    };
    const W1 = shapeMatrix(cyl, out(cyl), 0.4, 0.2).W;
    const W2 = shapeMatrix(tilde, out(tilde), 0.4, 0.2).W;
    const near = (M: Vec[], N: number[][]): boolean => M.every((row, i) => row.every((x, j) => Math.abs(x - N[i][j]) < 1e-5));
    if (!near(W1, [[-1 / A1, 0], [0, 0]])) throw new Error(`例 1 第一组 ${JSON.stringify(W1)}`);
    if (!near(W2, [[-1 / A1, 0], [B1 / A1, 0]])) throw new Error(`例 1 第二组 ${JSON.stringify(W2)}`);
    // 自带的 n 是否朝外（例 1 说两组都朝外）
    const pOut = (r: (u: number, v: number) => Vec): boolean => {
      const n = normalOf(r, 0.4, 0.2);
      const p = r(0.4, 0.2);
      return n[0] * p[0] + n[1] * p[1] > 0;
    };
    if (!pOut(cyl) || !pOut(tilde)) throw new Error('例 1 自带的 n 不朝外');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
