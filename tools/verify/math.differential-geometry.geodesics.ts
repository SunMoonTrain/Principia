// 独立验算 math.differential-geometry.geodesics 的 p1–p4（简单题、中等题），顺带核开头、例 1、例 2、第 6 题的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.geodesics.ts
//
// 不套讲解的测地线方程、Γ 和克莱罗关系：
//   - 协变导数、测地曲率都在环境空间里按定义算：T = r′/|r′|，dT/ds = (dT/dt)/|r′|（中心差分），
//     去掉法向部分得 DT/ds，再和 n × T 点乘得 κ_g；n 取参数化的 r_u × r_v 归一化（「自带的」那一个）。
//   - 测地线在环境空间里积分：曲面是 F = 0 时，加速度只沿法向，r″ = −(vᵀ H v / |∇F|²) ∇F（H 是 F 的海森矩阵），
//     四阶龙格-库塔法，固定步长。
//   - 球面上两点之间的大圆用单位向量的点积（球面三角的余弦公式只作旁证），航向用射击法（对起飞航向二分，
//     数值积分大圆直到经度到达巴黎，看纬度差）求，最北点在数值解上取最大值。
// p1 逐项：A 马鞍面 z = xy 上的直线 (t, 1, t)；B 单位球赤道 (cos t, sin t, 0) 换成参数 −2t；
//    C 在环面、球面上随取的 6 条曲线上逐点比 |κ_g| 和 κ；D 椭圆 (cos t, sin t, sin t) 上逐点算 κ_g；
//    E 赤道换成参数 t²，在 t = 1 处求 Dr′/dt。
// p2（复核时题面换了）倾角 42° 的锥形路面（旋转面 z = (ρ − 25) tan 42°），ρ = 25 的水平圆，逆时针走，
//    n 取朝上的一侧，按定义算带符号的 κ_g。
// p3 旋转面 ρ = 2 + sin z 上，对 z ∈ (0, 2π) 扫纬线圆的 κ_g，找零点、求周长之和。
// p4 圆锥 x² + y² = z² tan²α（sin α = 1/7）上，从离尖 4000 处朝里射一条不过尖的测地线，积到又离尖 4000，
//    比较同一离尖距离处进、出两支的经度差 Δφ，数它越过几个 2π 的整数倍（= 自交次数）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const add = (...vs: Vec[]): Vec => vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0));
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

type Curve = (t: number) => Vec;
type Param = (u: number, v: number) => Vec;

const d1 = (c: Curve, t: number, h = 1e-5): Vec => scale(sub(c(t + h), c(t - h)), 1 / (2 * h));
const d2 = (c: Curve, t: number, h = 1e-4): Vec => scale(add(c(t + h), c(t - h), scale(c(t), -2)), 1 / (h * h));

/** 参数曲面 r(u, v) 自带的单位法向量 r_u × r_v / |…|。 */
const normalOf = (r: Param, u: number, v: number, h = 1e-6): Vec => {
  const ru = scale(sub(r(u + h, v), r(u - h, v)), 1 / (2 * h));
  const rv = scale(sub(r(u, v + h), r(u, v - h)), 1 / (2 * h));
  return unit(cross(ru, rv));
};

/** 按定义的测地曲率：DT/ds 和 n × T 的点积。c 是任意正则参数的曲线，n(t) 是那一点的单位法向量。 */
function geodesicCurvature(c: Curve, n: (t: number) => Vec, t: number, h = 1e-4): number {
  const T = (x: number): Vec => unit(d1(c, x));
  const dTdt = scale(sub(T(t + h), T(t - h)), 1 / (2 * h));
  const dTds = scale(dTdt, 1 / norm(d1(c, t)));
  const nn = n(t);
  const DT = sub(dTds, scale(nn, dot(dTds, nn)));
  return dot(DT, cross(nn, T(t)));
}

/** 曲率 |dT/ds|。 */
function curvature(c: Curve, t: number, h = 1e-4): number {
  const T = (x: number): Vec => unit(d1(c, x));
  return norm(scale(sub(T(t + h), T(t - h)), 1 / (2 * h * norm(d1(c, t)))));
}

/** 协变导数 Dr′/dt：r″ 去掉法向部分。 */
function covAccel(c: Curve, n: Vec, t: number): Vec {
  const a = d2(c, t);
  return sub(a, scale(n, dot(a, n)));
}

/** F = 0 上的测地线：状态 [x, y, z, vx, vy, vz]，r″ = −(vᵀHv/|∇F|²)∇F。 */
function geodesicFlow(grad: (p: Vec) => Vec, quad: (p: Vec, v: Vec) => number) {
  return (s: Vec): Vec => {
    const p = s.slice(0, 3);
    const v = s.slice(3);
    const g = grad(p);
    const lam = -quad(p, v) / dot(g, g);
    return [...v, ...scale(g, lam)];
  };
}
function rk4Step(F: (s: Vec) => Vec, s: Vec, h: number): Vec {
  const k1 = F(s);
  const k2 = F(add(s, scale(k1, h / 2)));
  const k3 = F(add(s, scale(k2, h / 2)));
  const k4 = F(add(s, scale(k3, h)));
  return add(s, scale(add(k1, scale(k2, 2), scale(k3, 2), k4), h / 6));
}

// ---- 球面（单位球）上的工具 ----
const sphere: Param = (th, ph) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
const fromLatLon = (lat: number, lon: number): Vec => sphere(Math.PI / 2 - lat * deg, lon * deg);
const latOf = (p: Vec): number => Math.asin(p[2] / norm(p)) / deg;
const lonOf = (p: Vec): number => Math.atan2(p[1], p[0]) / deg;
const sphereFlow = geodesicFlow(
  (p) => scale(p, 2),
  (_p, v) => 2 * dot(v, v),
);
/** 从 (lat, lon) 以航向 psi（从正北往东量，度）出发，沿测地线积分，直到经度增加 dLon；返回终点、弧长、途中最大纬度。 */
function shoot(lat: number, lon: number, psi: number, dLon: number, h = 2e-5) {
  const p = fromLatLon(lat, lon);
  const north: Vec = unit(sub([0, 0, 1], scale(p, p[2])));
  const east = cross(north, p); // 球外看：north × p 指向东？核一下
  const eastDir = dot(east, [-Math.sin(lon * deg), Math.cos(lon * deg), 0]) > 0 ? east : scale(east, -1);
  const v = add(scale(north, Math.cos(psi * deg)), scale(eastDir, Math.sin(psi * deg)));
  let s: Vec = [...p, ...v];
  let len = 0;
  let maxLat = lat;
  let travelled = 0;
  let prevLon = lon;
  while (travelled < dLon) {
    const next = rk4Step(sphereFlow, s, h);
    let dl = lonOf(next.slice(0, 3)) - prevLon;
    if (dl < -180) dl += 360;
    if (dl > 180) dl -= 360;
    if (travelled + dl >= dLon) {
      // 线性插值到恰好的经度
      const f = (dLon - travelled) / dl;
      s = add(scale(s, 1 - f), scale(next, f));
      len += f * h;
      travelled = dLon;
      break;
    }
    travelled += dl;
    prevLon = lonOf(next.slice(0, 3));
    s = next;
    len += h;
    maxLat = Math.max(maxLat, latOf(s.slice(0, 3)));
  }
  return { end: s.slice(0, 3), len, maxLat, endVel: s.slice(3) };
}

const extras: string[] = [];
const A_KM = 6371;
{
  // 开头和例 2：两城都取北纬 49°，经度差 125°
  const lat = 49;
  const dLon = 125;
  const P = fromLatLon(lat, 0);
  const Q = fromLatLon(lat, dLon);
  const c = Math.acos(dot(P, Q));
  const cTrig = Math.acos(Math.sin(lat * deg) ** 2 + Math.cos(lat * deg) ** 2 * Math.cos(dLon * deg));
  if (Math.abs(c - cTrig) > 1e-12) throw new Error('大圆的角距离两种算法不一致');
  const gc = c * A_KM;
  const par = Math.cos(lat * deg) * dLon * deg * A_KM;
  // 射击法：对起飞航向二分，使数值积分的大圆在经度差 125° 处回到北纬 49°
  let lo = 1;
  let hi = 89;
  for (let k = 0; k < 40; k++) {
    const m = (lo + hi) / 2;
    const r = shoot(lat, 0, m, dLon, 2e-4);
    if (latOf(r.end) > lat) lo = m; // 航向太偏北 → 终点纬度偏高
    else hi = m;
  }
  const psi0 = (lo + hi) / 2;
  const sol = shoot(lat, 0, psi0, dLon, 2e-5);
  // 到达时的航向：速度在正北、正东上的分量
  const pe = sol.end;
  const nEnd = unit(sub([0, 0, 1], scale(pe, pe[2])));
  const eEnd: Vec = [-Math.sin(dLon * deg), Math.cos(dLon * deg), 0];
  const psiEnd = Math.atan2(dot(sol.endVel, eEnd), dot(sol.endVel, nEnd)) / deg;
  if (Math.abs(sol.len - c) > 1e-6) throw new Error(`数值积分的大圆弧长 ${sol.len} 和角距离 ${c} 不一致`);
  extras.push(
    `开头：大圆 ${gc.toFixed(1)} km，沿纬线 ${par.toFixed(1)} km，差 ${(par - gc).toFixed(1)} km（a = ${A_KM} km）；`
      + `射击法起飞航向 北偏东 ${psi0.toFixed(3)}°，到巴黎时航向 ${psiEnd.toFixed(3)}°（= 南偏东 ${(180 - psiEnd).toFixed(3)}°），`
      + `数值解上的最北纬度 ${sol.maxLat.toFixed(3)}°`,
  );
  // 真实坐标：温哥华 49.28°N 123.12°W，巴黎 48.86°N 2.35°E
  const V = fromLatLon(49.28, -123.12);
  const Pa = fromLatLon(48.86, 2.35);
  const cReal = Math.acos(dot(V, Pa));
  extras.push(`真实坐标（49.28°N 123.12°W、48.86°N 2.35°E）：经度差 ${(123.12 + 2.35).toFixed(2)}°，大圆 ${(cReal * A_KM).toFixed(1)} km`);
  // 其他半径
  for (const a of [6371, 6378, 6400]) {
    extras.push(`a = ${a} km：大圆 ${(c * a).toFixed(0)} km，纬线 ${(Math.cos(lat * deg) * dLon * deg * a).toFixed(0)} km，差 ${((Math.cos(lat * deg) * dLon * deg - c) * a).toFixed(0)} km`);
  }

  // 例 1：北纬 49° 的纬线，按定义算 κ_g（自带的 n = r_θ × r_φ 朝外），沿纬线积 κ_g ds
  const th0 = 41 * deg;
  const lat49: Curve = (t) => scale(sphere(th0, t), A_KM);
  const nOut = (t: number): Vec => normalOf((u, v) => sphere(u, v), th0, t);
  if (dot(nOut(0.3), sphere(th0, 0.3)) < 0.99) throw new Error('r_θ × r_φ 不是朝外的');
  const kg = geodesicCurvature(lat49, nOut, 0.3);
  const kappa = curvature(lat49, 0.3);
  const kn = dot(d2((s) => lat49(s / (A_KM * Math.sin(th0))), 0.3 * A_KM * Math.sin(th0), 1), nOut(0.3));
  // ∫ κ_g ds，梯形法
  const N = 2000;
  let total = 0;
  for (let i = 0; i < N; i++) {
    const t = ((i + 0.5) / N) * dLon * deg;
    total += geodesicCurvature(lat49, nOut, t) * norm(d1(lat49, t)) * ((dLon * deg) / N);
  }
  extras.push(
    `例 1：κ_g = ${kg.toExponential(5)} /km = ${(kg * A_KM).toFixed(4)}/a（往左为正），每 100 km 转 ${((kg * 100) / deg).toFixed(4)}°，`
      + `全程 ∫κ_g ds = ${(total / deg).toFixed(3)}°；κ = ${(kappa * A_KM).toFixed(4)}/a，κ_n = ${(kn * A_KM).toFixed(4)}/a，`
      + `κ² − κ_n² − κ_g² = ${(kappa ** 2 - kn ** 2 - kg ** 2).toExponential(2)}`,
  );

  // 第 6 题：恒向线（航向从正北往东量 α），θ′ = −cos α / a、φ′ = sin α /(a sin θ)（弧长为参数），按定义算 κ_g
  for (const alpha of [30, 60]) {
    const al = alpha * deg;
    // 恒向线：从赤道出发，θ(s) = π/2 − s cos α，φ(s) = sin α ∫ ds / sin θ = tan α · ln tan(…)，数值积分
    const phiOf = (s: number): number => {
      const n = 400;
      let acc = 0;
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n) * s;
        acc += (Math.sin(al) / Math.sin(Math.PI / 2 - x * Math.cos(al))) * (s / n);
      }
      return acc;
    };
    const rh: Curve = (s) => sphere(Math.PI / 2 - s * Math.cos(al), phiOf(s));
    const s1 = 0.6;
    const thAt = Math.PI / 2 - s1 * Math.cos(al);
    const n6 = (s: number): Vec => normalOf((u, v) => sphere(u, v), Math.PI / 2 - s * Math.cos(al), phiOf(s));
    const kg6 = geodesicCurvature(rh, n6, s1, 1e-3);
    const want = Math.sin(al) / Math.tan(thAt);
    if (Math.abs(kg6 - want) > 1e-4) throw new Error(`第 6 题 α = ${alpha}°：κ_g = ${kg6}，sin α cot θ = ${want}`);
    extras.push(`第 6 题 α = ${alpha}°（从经线往东量）：θ = ${(thAt / deg).toFixed(2)}° 处 κ_g·a = ${kg6.toFixed(6)}，sin α cot θ = ${want.toFixed(6)}；赤道到北极航程 = (π/2)a/cos α = ${((Math.PI / 2 / Math.cos(al)) * A_KM).toFixed(0)} km`);
  }
}

// ---- p4 的圆锥测地线 ----
function coneCrossings(sinAlpha: number): { dphi: number; crossings: number } {
  const k = Math.tan(Math.asin(sinAlpha));
  const flow = geodesicFlow(
    (p) => [2 * p[0], 2 * p[1], -2 * k * k * p[2]],
    (_p, v) => 2 * (v[0] * v[0] + v[1] * v[1]) - 2 * k * k * v[2] * v[2],
  );
  const slant = (p: Vec): number => norm(p);
  const S0 = 4000;
  const d = 1; // 展开后直线离尖的距离
  // 起点：φ = 0，离尖 S0 的母线上；速度 = −cos β·母线方向 + sin β·纬线方向，sin β = d/S0
  const gen: Vec = [Math.sin(Math.asin(sinAlpha)), 0, Math.cos(Math.asin(sinAlpha))];
  const p0 = scale(gen, S0);
  const beta = Math.asin(d / S0);
  const v0 = add(scale(gen, -Math.cos(beta)), scale([0, 1, 0], Math.sin(beta)));
  let s: Vec = [...p0, ...v0];
  let phi = 0;
  let prev = 0;
  const inS: number[] = [];
  const inPhi: number[] = [];
  const outS: number[] = [];
  const outPhi: number[] = [];
  let goingIn = true;
  let lastS = S0;
  let guard = 0;
  while (guard++ < 5e6) {
    const r = slant(s.slice(0, 3));
    const h = Math.min(0.02 * Math.max(r, 0.05), 5);
    s = rk4Step(flow, s, h);
    // 投影回曲面：保持 x² + y² = k² z²，并去掉速度的法向分量（防漂移）
    {
      const p = s.slice(0, 3);
      const rr = Math.hypot(p[0], p[1]);
      const sl = Math.hypot(rr, p[2]);
      const pp = scale(gen, sl);
      const ang = Math.atan2(p[1], p[0]);
      const proj: Vec = [pp[0] * Math.cos(ang), pp[0] * Math.sin(ang), pp[2]];
      const g = unit([2 * proj[0], 2 * proj[1], -2 * k * k * proj[2]]);
      const v = s.slice(3);
      s = [...proj, ...sub(v, scale(g, dot(v, g)))];
    }
    const cur = Math.atan2(s[1], s[0]);
    let dl = cur - prev;
    if (dl < -Math.PI) dl += 2 * Math.PI;
    if (dl > Math.PI) dl -= 2 * Math.PI;
    phi += dl;
    prev = cur;
    const r2 = slant(s.slice(0, 3));
    if (goingIn && r2 > lastS) goingIn = false;
    lastS = r2;
    if (goingIn) {
      inS.push(r2);
      inPhi.push(phi);
    } else {
      outS.push(r2);
      outPhi.push(phi);
      if (r2 >= S0) break;
    }
  }
  // 在同一离尖距离处比较进、出两支的 φ：Δφ(r) 从 0 单调增到 Δφ_total
  const interp = (xs: number[], ys: number[], x: number): number => {
    // xs 单调（进支递减、出支递增）
    let i = 0;
    const inc = xs[xs.length - 1] > xs[0];
    while (i < xs.length - 2 && (inc ? xs[i + 1] < x : xs[i + 1] > x)) i++;
    const f = (x - xs[i]) / (xs[i + 1] - xs[i]);
    return ys[i] + f * (ys[i + 1] - ys[i]);
  };
  const rMax = Math.min(inS[0], outS[outS.length - 1]) - 1;
  const dphi = interp(outS, outPhi, rMax) - interp(inS, inPhi, rMax);
  // 自交：Δφ(r) 取到 2π 的正整数倍的 r 的个数
  const crossings = Math.floor(dphi / (2 * Math.PI) - 1e-9);
  return { dphi, crossings };
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.geodesics',
  notes: {
    p1:
      '逐项按定义：A 马鞍面 z = xy 上的直线 (t,1,t)，Dr′/dt = 0；B 赤道 (cos t, sin t, 0) 换参数 −2t，Dr′/dt = 0；'
      + 'C 环面、球面上 6 条曲线逐点 |κ_g| ≤ κ；D 椭圆 (cos t, sin t, sin t) 的 κ_g 在 t = 0.5 处不为 0；E 赤道换参数 t²，t = 1 处 |Dr′/dt| = 2。选 A、B、C。',
    p2:
      '（复核时换了题）锥形路面 z = (ρ − 25) tan 42°（内低外高），水平圆 ρ = 25，φ 增大即从上往下看逆时针，n 取朝上的那一侧；'
      + '按定义 κ_g = DT/ds·(n × T) ≈ +0.029726 m⁻¹（顺时针骑时反号，已核）；照题面三位填 0.0297。',
    p3: '扫纬线圆的 κ_g：只在 z = π/2（ρ = 3）、3π/2（ρ = 1）为 0；周长之和 8π ≈ 25.133 dm。',
    p4: '圆锥上数值积分测地线（离尖 4000 进出，展开后离尖 1）：同一离尖距离处进、出两支经度差的总量 ≈ 7π，越过 2π、4π、6π，自交 3 次。',
  },
  compute() {
    // ---- p1 ----
    // A：马鞍面 z = xy，直线 (t, 1, t)
    const saddleN = (p: Vec): Vec => unit([-p[1], -p[0], 1]);
    const lineA: Curve = (t) => [t, 1, t];
    if (Math.abs(lineA(0.7)[2] - lineA(0.7)[0] * lineA(0.7)[1]) > 1e-12) throw new Error('A 的直线不在马鞍面上');
    const A = norm(covAccel(lineA, saddleN(lineA(0.7)), 0.7));
    // B：赤道换参数 −2t
    const eqB: Curve = (t) => [Math.cos(-2 * t), Math.sin(-2 * t), 0];
    const B = norm(covAccel(eqB, eqB(0.4), 0.4));
    // C：环面 (R + r cos v) 和球面上的几条曲线，逐点比
    const torus: Param = (u, v) => [(3 + Math.cos(v)) * Math.cos(u), (3 + Math.cos(v)) * Math.sin(u), Math.sin(v)];
    const curvesC: [Curve, (t: number) => Vec][] = [
      [(t) => torus(t, 0.5 * t), (t) => normalOf(torus, t, 0.5 * t)],
      [(t) => torus(Math.sin(t), t * t), (t) => normalOf(torus, Math.sin(t), t * t)],
      [(t) => torus(t, 2), (t) => normalOf(torus, t, 2)],
      [(t) => sphere(1 + 0.3 * Math.sin(3 * t), t), (t) => sphere(1 + 0.3 * Math.sin(3 * t), t)],
      [(t) => sphere(0.5, t), (t) => sphere(0.5, t)],
      [(t) => sphere(t, t * t), (t) => sphere(t, t * t)],
    ];
    let worstC = -Infinity;
    for (const [c, n] of curvesC) {
      for (let t = 0.3; t < 2.5; t += 0.17) worstC = Math.max(worstC, Math.abs(geodesicCurvature(c, n, t)) - curvature(c, t));
    }
    // D：椭圆 (cos t, sin t, sin t) 在圆柱面上，n = (cos t, sin t, 0)
    const ell: Curve = (t) => [Math.cos(t), Math.sin(t), Math.sin(t)];
    const D = Math.abs(geodesicCurvature(ell, (t) => [Math.cos(t), Math.sin(t), 0], 0.5));
    // E：赤道换参数 t²
    const eqE: Curve = (t) => [Math.cos(t * t), Math.sin(t * t), 0];
    const E = norm(covAccel(eqE, eqE(1), 1));
    if (D < 0.05 || E < 1) throw new Error(`p1 D、E 应明显不是测地线：${D}，${E}`);
    const p1 = [A < 1e-5, B < 1e-5, worstC < 1e-5, D < 1e-5, E < 1e-5].flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---- p2（复核时题面换了：42°、25 m、逆时针、取朝上的 n，求带符号的 κ_g）----
    const tilt = 42 * deg;
    const R2 = 25;
    const bank: Param = (rho, ph) => [rho * Math.cos(ph), rho * Math.sin(ph), (rho - R2) * Math.tan(tilt)];
    const circ: Curve = (t) => bank(R2, t); // φ = t 增大：从上往下看逆时针
    const nUp = (t: number): Vec => {
      const nn = normalOf(bank, R2, t);
      return nn[2] > 0 ? nn : scale(nn, -1);
    };
    // 核一下：路面内低外高（往外 z 增大），朝上的 n 偏向场内
    if (bank(R2 + 1, 0)[2] <= bank(R2, 0)[2] || nUp(0)[0] >= 0) throw new Error('p2 路面或法向的朝向不对');
    const p2 = geodesicCurvature(circ, nUp, 0.9);
    if (Math.abs(geodesicCurvature((t) => bank(R2, -t), (t) => nUp(-t), 0.9) + p2) > 1e-8) {
      throw new Error('p2 顺时针骑时 κ_g 应反号');
    }

    // ---- p3 ----
    const vase: Param = (z, ph) => [(2 + Math.sin(z)) * Math.cos(ph), (2 + Math.sin(z)) * Math.sin(ph), z];
    const kgAt = (z: number): number => geodesicCurvature((t) => vase(z, t), (t) => normalOf(vase, z, t), 0.4);
    const zeros: number[] = [];
    const M = 2000;
    let prevZ = 1e-3;
    let prevK = kgAt(prevZ);
    for (let i = 1; i <= M; i++) {
      const z = 1e-3 + (i / M) * (2 * Math.PI - 2e-3);
      const kz = kgAt(z);
      if (prevK === 0 || prevK * kz < 0) {
        let a = prevZ;
        let b = z;
        for (let it = 0; it < 60; it++) {
          const m = (a + b) / 2;
          if (kgAt(a) * kgAt(m) <= 0) b = m;
          else a = m;
        }
        zeros.push((a + b) / 2);
      }
      prevZ = z;
      prevK = kz;
    }
    if (zeros.length !== 2) throw new Error(`p3 找到 ${zeros.length} 个零点`);
    const p3 = zeros.reduce((acc, z) => acc + 2 * Math.PI * (2 + Math.sin(z)), 0);

    // ---- p4 ----
    const cc = coneCrossings(1 / 7);
    if (Math.abs(cc.dphi - 7 * Math.PI) > 0.05) throw new Error(`p4 经度差总量 ${cc.dphi} 不接近 7π`);
    // 旁核：别的 sin α 的规律（自交次数 = 满足 k < 1/(2 sin α) 的正整数 k 的个数）
    for (const sa of [1 / 2, 1 / 3, 1 / 5, 0.3]) {
      const r = coneCrossings(sa);
      extras.push(`p4 旁核 sin α = ${sa.toFixed(4)}：Δφ 总量 ${(r.dphi / Math.PI).toFixed(4)}π，自交 ${r.crossings} 次`);
    }
    extras.push(`p4：Δφ 总量 ${(cc.dphi / Math.PI).toFixed(5)}π，自交 ${cc.crossings} 次`);
    extras.push(`p1：A ${A.toExponential(1)}，B ${B.toExponential(1)}，C 最大 |κ_g| − κ = ${worstC.toExponential(2)}，D |κ_g| = ${D.toFixed(4)}，E ${E.toFixed(4)}`);
    extras.push(`p2：κ_g = ${p2.toFixed(7)}（朝上的 n、逆时针，正 = 往场内），cos42°/25 = ${(Math.cos(tilt) / R2).toFixed(7)}；三位有效数字 0.0297 相对偏 ${(Math.abs(0.0297 - p2) / p2).toExponential(2)}`);
    extras.push(`p3：零点 z = ${zeros.map((z) => (z / Math.PI).toFixed(6) + 'π').join('、')}，周长和 ${p3.toFixed(5)}；三位有效数字 25.1 相对偏 ${(Math.abs(25.1 - p3) / p3).toExponential(2)}`);

    for (const line of extras) console.log(`    旁核：${line}`);
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: cc.crossings },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
