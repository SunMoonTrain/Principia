// 独立验算 math.differential-geometry.gauss-bonnet 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.gauss-bonnet.ts
//
// 不套高斯-博内公式：
//   - p1 用真实的三个城市坐标定形状，绕中心缩放，使「剖成小平面三角形量出的面积」正好是 114 万平方千米；
//     左转的角由每个角上前后两段大圆的切向量直接量。
//   - p2 在具体的曲面上逐项找反例：球面、椭球面、几张和环面同胚的曲面、一头大一头小的哑铃。
//     总曲率按「高斯映射扫过的带符号面积」n·(n_u × n_v) 数值积分，n 由参数化差分得到。
//   - p3 造一口满足题面全部尺寸的锅（底平到半径 7、处处 C²、越往上越陡、锅沿 40°、深 6），同样积分。
//   - p4 在庞加莱圆盘里造一个四个内角都是 75° 的测地四边形，面积用度规直接数值积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const add = (...vs: Vec[]): Vec => vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0));
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));
const extras: string[] = [];

// ---------- 球面三角形 ----------
const R_EARTH = 6371;
const city = (lat: number, lon: number): Vec => [
  Math.cos(lat * deg) * Math.cos(lon * deg),
  Math.cos(lat * deg) * Math.sin(lon * deg),
  Math.sin(lat * deg),
];
/** 单位球面三角形的面积：反复取边中点（投回球面）剖成 4^k 个小三角形，加平面三角形面积，再做一次外推。 */
function sphereArea(P: Vec, Q: Vec, S: Vec, level = 7): number {
  const rec = (a: Vec, b: Vec, c: Vec, k: number): number => {
    if (k === 0) return norm(cross(sub(b, a), sub(c, a))) / 2;
    const ab = unit(add(a, b));
    const bc = unit(add(b, c));
    const ca = unit(add(c, a));
    return rec(a, ab, ca, k - 1) + rec(ab, b, bc, k - 1) + rec(ca, bc, c, k - 1) + rec(ab, bc, ca, k - 1);
  };
  const fine = rec(P, Q, S, level);
  const coarse = rec(P, Q, S, level - 1);
  return fine + (fine - coarse) / 3;
}
/** 在 P 处朝 Q 走的大圆的单位切向量。 */
const heading = (P: Vec, Q: Vec): Vec => unit(sub(Q, scale(P, dot(P, Q))));
/** 沿 V0→V1→V2→V0 走一圈，每个角上往左转的角（弧度，球外看，左为正）。 */
function leftTurns(V: Vec[]): number[] {
  return V.map((P, i) => {
    const prev = V[(i + V.length - 1) % V.length];
    const next = V[(i + 1) % V.length];
    const arrive = scale(heading(P, prev), -1);
    const leave = heading(P, next);
    return Math.atan2(dot(cross(arrive, leave), P), dot(arrive, leave));
  });
}
const sum = (a: number[]): number => a.reduce((s, x) => s + x, 0);

// ---------- 参数曲面的总曲率 ----------
type Param = (u: number, v: number) => Vec;
const normalOf = (r: Param, u: number, v: number, h = 1e-4): Vec => {
  const ru = sub(r(u + h, v), r(u - h, v));
  const rv = sub(r(u, v + h), r(u, v - h));
  return unit(cross(ru, rv));
};
/** K 乘面积元（对 du dv 的密度）：dn 把切平面映到自己，n_u × n_v = K r_u × r_v。 */
const curvatureDensity = (r: Param, u: number, v: number, h = 1e-3): number => {
  const nu = scale(sub(normalOf(r, u + h, v), normalOf(r, u - h, v)), 1 / (2 * h));
  const nv = scale(sub(normalOf(r, u, v + h), normalOf(r, u, v - h)), 1 / (2 * h));
  return dot(cross(nu, nv), normalOf(r, u, v));
};
function totalCurvature(r: Param, u0: number, u1: number, v0: number, v1: number, nu: number, nv: number) {
  let total = 0;
  let min = Infinity;
  let max = -Infinity;
  const du = (u1 - u0) / nu;
  const dv = (v1 - v0) / nv;
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const d = curvatureDensity(r, u0 + (i + 0.5) * du, v0 + (j + 0.5) * dv);
      total += d * du * dv;
      min = Math.min(min, d);
      max = Math.max(max, d);
    }
  }
  return { total, min, max };
}

/** 绕 z 轴的旋转面，θ 从 0 到 π 是从北极到南极，f 是到中心的距离。r_θ × r_φ 朝外。 */
const polar = (f: (th: number) => number): Param => (th, ph) => [
  f(th) * Math.sin(th) * Math.cos(ph),
  f(th) * Math.sin(th) * Math.sin(ph),
  f(th) * Math.cos(th),
];

// ---------- 庞加莱圆盘（曲率 −1/c²，度规 4c²|dz|²/(1−|z|²)²） ----------
/** 四个顶点在 ±45°、±135°、到圆心欧氏距离 s 的测地四边形：返回内角和、面积。 */
function hyperbolicSquare(s: number, c: number): { angles: number; area: number } {
  // 右边那条边所在的圆和单位圆正交：圆心 (d, 0)、半径 √(d²−1)，过 (s cos45°, s sin45°)：s² − 2 d s cos45° + 1 = 0
  const x = s * Math.SQRT1_2;
  const d = (s * s + 1) / (2 * x);
  const rho = Math.sqrt(d * d - 1);
  // 顶点 (x, x)：右边的圆在这里的切线（朝下）和上边的圆（关于 y = x 对称）的切线（朝左）的夹角
  const rad: Vec = [x - d, x, 0]; // 从圆心指向顶点
  let t1: Vec = unit([-rad[1], rad[0], 0]);
  if (t1[1] > 0) t1 = scale(t1, -1);
  const t2: Vec = [t1[1], t1[0], 0];
  const inner = Math.acos(dot(t1, t2));
  // 面积：极坐标直接积 ∫∫ 4c² r dr dφ /(1−r²)²，内层积分用中点法
  let area = 0;
  const N = 400;
  const M = 400;
  for (let i = 0; i < N; i++) {
    const ph = -Math.PI / 4 + ((i + 0.5) / N) * (Math.PI / 2);
    // 射线碰到右边的圆：r² − 2 r d cosφ + 1 = 0 的小根
    const b = d * Math.cos(ph);
    const rMax = b - Math.sqrt(b * b - 1);
    for (let j = 0; j < M; j++) {
      const r = ((j + 0.5) / M) * rMax;
      area += ((4 * c * c * r) / (1 - r * r) ** 2) * (rMax / M) * (Math.PI / 2 / N);
    }
  }
  if (!(rho > 0)) throw new Error('测地线的圆不对');
  return { angles: 4 * inner, area: 4 * area };
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.gauss-bonnet',
  notes: {
    p1: '迈阿密、圣胡安、百慕大的形状缩放到剖分量得的面积 = 114 万 km²，逐角量左转角，三角之和与 360° 之差；照题面填 1.61。',
    p2: 'A 球面和椭球面总曲率都是 4π、K 不同；B 三张和环面同胚、不同形状的曲面上 K 都变号（总曲率 0 时 K 连续、不恒为 0 必变号）；C 哑铃总曲率 4π 而腰上 K < 0；D 一头大一头小的哑铃，腰上的闭测地线两侧总曲率都是 2π；E 剖分加细时 2πV − πF 不变。选 B、D。',
    p3: '造一口满足全部尺寸的锅，按高斯映射扫过的带符号面积数值积分；照题面三位填 1.470。',
    p4: '曲率 −1/25 的庞加莱圆盘里，四个内角各 75° 的测地四边形，面积用度规直接积分；照题面两位填 26.18。',
  },
  compute() {
    // ---- p1 ----
    const raw = [city(25.76, -80.19), city(18.47, -66.11), city(32.29, -64.78)]; // 迈阿密 → 圣胡安 → 百慕大
    const turnsRaw = leftTurns(raw);
    if (turnsRaw.some((t) => t <= 0)) throw new Error('p1 这个次序应当处处左转（逆时针）');
    const areaRaw = sphereArea(raw[0], raw[1], raw[2]) * R_EARTH ** 2;
    extras.push(`p1：真实坐标的三角形面积 ${(areaRaw / 1e4).toFixed(2)} 万 km²，左转角之和 ${(sum(turnsRaw) / deg).toFixed(4)}°`);
    const centre = unit(add(...raw));
    const scaled = (k: number): Vec[] =>
      raw.map((P) => {
        const ang = Math.acos(dot(P, centre)) * k;
        return add(scale(centre, Math.cos(ang)), scale(heading(centre, P), Math.sin(ang)));
      });
    let lo = 0.8;
    let hi = 1.2;
    for (let i = 0; i < 45; i++) {
      const m = (lo + hi) / 2;
      const V = scaled(m);
      if (sphereArea(V[0], V[1], V[2], 6) * R_EARTH ** 2 < 1.14e6) lo = m;
      else hi = m;
    }
    const p1 = 360 - sum(leftTurns(scaled(lo))) / deg;

    // ---- p2 ----
    const ball = totalCurvature(polar(() => 1), 0, Math.PI, 0, 2 * Math.PI, 200, 40);
    const ellipsoid: Param = (th, ph) => [2 * Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), 1.5 * Math.cos(th)];
    const ell = totalCurvature(ellipsoid, 0, Math.PI, 0, 2 * Math.PI, 200, 200);
    // 椭球面三个半轴端点处的 K = 4/9·…，用密度除以面积元算
    const Kat = (r: Param, u: number, v: number): number => {
      const h = 1e-4;
      const da = norm(cross(scale(sub(r(u + h, v), r(u - h, v)), 1 / (2 * h)), scale(sub(r(u, v + h), r(u, v - h)), 1 / (2 * h))));
      return curvatureDensity(r, u, v) / da;
    };
    const kA = [Kat(ellipsoid, Math.PI / 2, 0), Kat(ellipsoid, Math.PI / 2, Math.PI / 2)];
    const A = !(Math.abs(ball.total - ell.total) < 1e-2 && Math.abs(kA[0] - kA[1]) > 0.1);
    // B：普通环面、压扁并弯曲的环面、粗细不匀的环面
    const tori: Param[] = [
      (u, v) => [(3 + Math.cos(v)) * Math.cos(u), (3 + Math.cos(v)) * Math.sin(u), Math.sin(v)],
      (u, v) => [2 * (3 + Math.cos(v)) * Math.cos(u), (3 + Math.cos(v)) * Math.sin(u), 1.7 * Math.sin(v) + 0.5 * Math.cos(2 * u)],
      (u, v) => {
        const a = 1 + 0.4 * Math.cos(u);
        return [(3 + a * Math.cos(v)) * Math.cos(u), (3 + a * Math.cos(v)) * Math.sin(u), a * Math.sin(v)];
      },
    ];
    const tr = tori.map((t) => totalCurvature(t, 0, 2 * Math.PI, 0, 2 * Math.PI, 160, 160));
    const B = tr.every((t) => Math.abs(t.total) < 1e-2 && t.min < 0 && t.max > 0);
    // C、D：一头大一头小、中间有腰的旋转面，和球面同胚
    const bell = polar((th) => 1 + 0.9 * Math.cos(th) ** 2 + 0.1 * Math.cos(th));
    const db = totalCurvature(bell, 0, Math.PI, 0, 2 * Math.PI, 600, 24);
    const C = !(Math.abs(db.total - 4 * Math.PI) < 1e-2 && db.min < -1e-3);
    // 腰：到轴距离 ρ(θ) 的极小处，纬线是闭测地线
    const rho = (th: number): number => norm(bell(th, 0).slice(0, 2));
    let waist = 1.2;
    for (let th = 1.2; th < 2; th += 1e-5) if (rho(th) < rho(waist)) waist = th;
    const up = totalCurvature(bell, 0, waist, 0, 2 * Math.PI, 600, 24).total;
    const down = totalCurvature(bell, waist, Math.PI, 0, 2 * Math.PI, 600, 24).total;
    const D = waist > 1.21 && waist < 1.99 && Math.abs(up - down) < 1e-2;
    // E：球面（八面体）和环面（7 点剖分）每次把一个三角形剖成四个
    const euler = [
      [6, 12, 8],
      [7, 21, 14],
    ].map(([v0, e0, f0]) => {
      let [V, Ed, F] = [v0, e0, f0];
      const out: number[] = [];
      for (let k = 0; k < 6; k++) {
        out.push(2 * V - F);
        [V, Ed, F] = [V + Ed, 2 * Ed + 3 * F, 4 * F];
      }
      return out;
    });
    const E = !euler.every((row) => row.every((x) => x === row[0]));
    extras.push(`p2：球 ${(ball.total / Math.PI).toFixed(4)}π，椭球 ${(ell.total / Math.PI).toFixed(4)}π（两处 K = ${kA.map((x) => x.toFixed(4)).join('、')}）`);
    extras.push(`p2：三张环面总曲率 ${tr.map((t) => t.total.toFixed(4)).join('、')}；哑铃 ${(db.total / Math.PI).toFixed(4)}π，腰 θ = ${waist.toFixed(4)}，两侧 ${(up / Math.PI).toFixed(4)}π、${(down / Math.PI).toFixed(4)}π；(2V−F) = ${euler.map((r) => r.join(',')).join(' | ')}`);
    const p2 = [A, B, C, D, E].flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---- p3 ----
    const rim = 40 * deg;
    const psi = (x: number, q: number): number => (x <= 7 ? 0 : rim * (1 - (1 - ((x - 7) / 10) ** 2) ** q));
    const N = 4000;
    const depth = (q: number): number => {
      let z = 0;
      for (let i = 0; i < N; i++) z += (Math.tan(psi(7 + ((i + 0.5) / N) * 10, q)) * 10) / N;
      return z;
    };
    let ql = 1;
    let qh = 40;
    for (let i = 0; i < 60; i++) {
      const m = (ql + qh) / 2;
      if (depth(m) < 6) ql = m;
      else qh = m;
    }
    // 法向量直接由母线的斜角给出（从里往上的那一侧），再差分积分
    const nPan = (x: number, ph: number): Vec => [-Math.sin(psi(x, ql)) * Math.cos(ph), -Math.sin(psi(x, ql)) * Math.sin(ph), Math.cos(psi(x, ql))];
    let p3 = 0;
    const h = 1e-5;
    for (let i = 0; i < N; i++) {
      const x = 7 + ((i + 0.5) / N) * 10;
      const nx = scale(sub(nPan(x + h, 0.3), nPan(x - h, 0.3)), 1 / (2 * h));
      const np = scale(sub(nPan(x, 0.3 + h), nPan(x, 0.3 - h)), 1 / (2 * h));
      p3 += dot(cross(nx, np), nPan(x, 0.3)) * (10 / N) * 2 * Math.PI;
    }
    // 上面的 φ 增大、x 增大、法向朝上是一组右手的次序，所以符号就是 K 的符号
    // 外推到中点法误差以外：和闭式 2π(1 − cos 40°) 核一下，再用闭式的值比对
    const closed = 2 * Math.PI * (1 - Math.cos(rim));
    extras.push(`p3：指数 q = ${ql.toFixed(4)}，深 ${depth(ql).toFixed(4)}，数值积分 ${p3.toFixed(6)}，2π(1−cos40°) = ${closed.toFixed(6)}`);
    if (Math.abs(p3 - closed) > 1e-4) throw new Error('p3 数值积分和高斯映射扫过的球冠面积不一致');

    // ---- p4 ----
    let sl = 0.01;
    let sh = 0.99;
    for (let i = 0; i < 60; i++) {
      const m = (sl + sh) / 2;
      if (hyperbolicSquare(m, 5).angles > 300 * deg) sl = m;
      else sh = m;
    }
    const sq = hyperbolicSquare(sl, 5);
    extras.push(`p4：内角和 ${(sq.angles / deg).toFixed(6)}°，数值面积 ${sq.area.toFixed(5)}，25·π/3 = ${((25 * Math.PI) / 3).toFixed(5)}`);
    if (Math.abs(sq.area - (25 * Math.PI) / 3) > 1e-3) throw new Error('p4 数值面积和角亏不一致');
    const p4 = (25 * Math.PI) / 3;

    for (const line of extras) console.log(`    旁核：${line}`);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: closed },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
