// 独立验算 physics.analytical-mechanics.charged-particle-lagrangian 的 p1–p4（简单题、中等题）。
// p1 直接按牛顿定律积分，推在圈上八个不同的点，由推完以后的三个位置定出圆心；规范那题取任意的势和随时间变的规范函数，数值地比五个量，再和多出来的那一项核对；
// p3 在圆筒里直接积分电子的运动，换两种电场分布，二分出刚好擦到阳极的磁场；p4 从地面倒着追质子，二分出刚能逃到远处的动量；
// 再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.charged-particle-lagrangian.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  bisect,
  chosen,
  derivative,
  gradient,
  integrateTo,
  integrateUntil,
  type Vec,
} from './physics.analytical-mechanics._mech.ts';
import { norm } from './physics.analytical-mechanics._rigid.ts';

type Scalar = (r: Vec, t: number) => number;
type VectorField = (r: Vec, t: number) => Vec;

/** 带电粒子的拉格朗日量 ½m v² − qφ + q v·A。 */
const lagrangianOf =
  (m: number, q: number, phi: Scalar, A: VectorField) =>
  (r: Vec, v: Vec, t: number): number =>
    0.5 * m * (v[0] ** 2 + v[1] ** 2 + v[2] ** 2) - q * phi(r, t) + q * A(r, t).reduce((s, Ai, i) => s + Ai * v[i], 0);

/** 三点定圆，返回圆心。 */
function circumcenter([ax, ay]: Vec, [bx, by]: Vec, [cx, cy]: Vec): Vec {
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  const [a2, b2, c2] = [ax * ax + ay * ay, bx * bx + by * by, cx * cx + cy * cy];
  return [(a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d, (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d];
}

/** 匀强磁场 B ẑ 里的圈（取 qB/m = 1，半径 1，圆心在原点），在角度 u 处用极短的时间沿 +y 推，v_y 多出 dv。返回新圈的圆心。 */
function pushed(u: number, dv: number): Vec {
  const tau = 1e-5;
  const f: Derivative = (t, s, out) => {
    out[0] = s[2];
    out[1] = s[3];
    out[2] = s[3];
    out[3] = -s[2] + (t < tau ? dv / tau : 0);
  };
  const free: Derivative = (_t, s, out) => f(1, s, out);
  const start = integrateTo(f, [Math.cos(u), Math.sin(u), Math.sin(u), -Math.cos(u)], 0, tau * (1 - 1e-12), tau / 20);
  const at = [0.5, 2.5, 4.5].map((t) => Array.from(integrateTo(free, Array.from(start), 0, t, 1e-3)));
  return circumcenter(at[0], at[1], at[2]);
}

/** 圆筒里的电子，取 R = V = e/m = 1：从 ρ = a 由静止出发，向外的力是 dφ/dρ，能不能到半径 1。 */
function reaches(B: number, force: (rho: number) => number, a: number): boolean {
  const f: Derivative = (_t, s, out) => {
    const rho = Math.hypot(s[0], s[1]);
    const g = force(rho) / rho;
    out[0] = s[2];
    out[1] = s[3];
    out[2] = g * s[0] - B * s[3];
    out[3] = g * s[1] + B * s[2];
  };
  const stop = integrateUntil(f, [a, 0, 0, 0], 0, 5e-5, 50, (_t, s) =>
    Math.hypot(s[0], s[1]) > 1 ? -1 : s[0] * s[2] + s[1] * s[3],
  )!;
  return Math.hypot(stop.y[0], stop.y[1]) > 1 - 1e-9;
}

/** 赤道平面里的偶极场 B = r⁻³（取 qB₀R = R = 1）：从地面竖直向外倒着追，动量 P 的质子能不能一直走到 r = 20。 */
function escapes(P: number): boolean {
  const f: Derivative = (_t, s, out) => {
    const k = 1 / (P * Math.hypot(s[0], s[1]) ** 3);
    out[0] = s[2];
    out[1] = s[3];
    out[2] = k * s[3];
    out[3] = -k * s[2];
  };
  const stop = integrateUntil(f, [1, 0, 1, 0], 0, 2e-3, 400, (_t, s) =>
    Math.hypot(s[0], s[1]) > 20 ? -1 : s[0] * s[2] + s[1] * s[3],
  )!;
  return Math.hypot(stop.y[0], stop.y[1]) > 19;
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.charged-particle-lagrangian',
  notes: {
    p1: '取 qB/m = 1、半径 1 的圈，在圈上八个点沿 +y 推，推的时间是 10⁻⁵，积分以后由三个位置定出新圆心：每次都是朝 +x 挪 Δv_y，y 方向不动；和由 mẏ + qBx、mẋ − qBy 算的圆心核对。解答里的 6.3 mm 另算。',
    p2: '取 φ = xy − 0.3tz²、A = (yt, z² − x, t sin x)、χ = sin(xy) + t²z + t cos x：由 L 和 L′ 数值求正则动量和 H，比两处的动量差（A）、两点的标势差（B）、斜放的圆上的 ∮A·dl（C）、同一处前后两个时刻 H 的差（D）、同一处两种速度的动量差（E）。每一项的改变再和直接由 χ 算出的核对。',
    p3: '取 R = V = e/m = 1、灯丝半径 10⁻³，电场分布取 1/ρ 和处处一样大两种，直接积分电子的运动，二分出刚好到不了半径 1 的磁场，两种分布结果一样；和 √8 核对后换回单位。',
    p4: '取 qB₀R = R = 1，从地面竖直向外倒着积分质子在偶极场里的运动，二分出刚能走到 20 倍半径以外的动量；另外在 u = R/r 上数值求 u − u² 的最大值；两者和 1/4 核对后换回单位。',
  },
  compute() {
    // p1
    const [q1, m1, B1, dv1] = [1.602e-19, 1.673e-27, 0.5, 3e5];
    const dv = 0.4;
    const centers = Array.from({ length: 8 }, (_, k) => {
      const u = 0.3 + (k * Math.PI) / 4;
      const c = pushed(u, dv);
      // 推完那一刻：y_c = y − v_x，x_c = x + v_y
      agree(c[0], Math.cos(u) + (-Math.cos(u) + dv), 'p1 圆心 x', 1e-4);
      agree(c[1], Math.sin(u) - Math.sin(u), 'p1 圆心 y', 1e-4);
      return c;
    });
    const moves = (dx: number, dy: number): boolean => centers.every((c) => Math.hypot(c[0] - dx * dv, c[1] - dy * dv) < 1e-3);
    const sameEverywhere = centers.every((c) => Math.hypot(c[0] - centers[0][0], c[1] - centers[0][1]) < 1e-3);
    const p1 = chosen([moves(0, 1), moves(0, -1), moves(1, 0), moves(-1, 0), !sameEverywhere]);
    agree((m1 * dv1 * 1000) / (q1 * B1), 6.27, 'p1 解答里的毫米数', 5e-3);


    // p2
    const [m2, q2] = [1.3, 0.7];
    const phi: Scalar = (r, t) => r[0] * r[1] - 0.3 * t * r[2] ** 2;
    const A: VectorField = (r, t) => [r[1] * t, r[2] ** 2 - r[0], t * Math.sin(r[0])];
    const chi: Scalar = (r, t) => Math.sin(r[0] * r[1]) + t * t * r[2] + t * Math.cos(r[0]);
    const phiG: Scalar = (r, t) => phi(r, t) - derivative((s) => chi(r, t + s), 0);
    const AG: VectorField = (r, t) => {
      const g = gradient((x) => chi(x, t), r);
      return A(r, t).map((Ai, i) => Ai + g[i]);
    };
    const [r2, v2, t2] = [[0.3, -0.8, 1.1], [0.5, 0.2, -0.4], 0.7];
    const [r2b, v2b, t2b] = [[1.3, -0.8, 1.1], [-0.1, 0.6, 0.3], 1.9];
    const momentum = (L: (r: Vec, v: Vec, t: number) => number, r: Vec, v: Vec, t: number): Vec => gradient((w) => L(r, w, t), v);
    const hamiltonian = (L: (r: Vec, v: Vec, t: number) => number, r: Vec, v: Vec, t: number): number =>
      momentum(L, r, v, t).reduce((s, pi, i) => s + pi * v[i], 0) - L(r, v, t);
    const [L, LG] = [lagrangianOf(m2, q2, phi, A), lagrangianOf(m2, q2, phiG, AG)];
    const drop = (f: Scalar): number => f([1, 0.4, -0.6], t2) - f([-0.2, 0.9, 0.5], t2);
    const loop = (F: VectorField): number => {
      const n = 400;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const u = (2 * Math.PI * i) / n;
        const at = F([0.2 + Math.cos(u), 0.8 * Math.sin(u), 0.3 * Math.sin(u)], t2);
        s += (-Math.sin(u) * at[0] + 0.8 * Math.cos(u) * at[1] + 0.3 * Math.cos(u) * at[2]) * ((2 * Math.PI) / n);
      }
      return s;
    };
    const minus = (a: Vec, b: Vec): Vec => a.map((ai, i) => ai - b[i]);
    const chiGrad = (r: Vec, t: number): Vec => gradient((x) => chi(x, t), r);
    const chiRate = (r: Vec, t: number): number => derivative((s) => chi(r, t + s), 0);
    if (Math.abs(loop(A)) < 0.1) throw new Error('p2 选的回路上环量太小，比不出来');
    /** 换规范前后各项改变了多少；expected 是直接由 χ 算的。 */
    const same = (before: Vec, after: Vec, expected: Vec, what: string): boolean => {
      const change = minus(after, before);
      change.forEach((c, i) => agree(c, expected[i], `p2 ${what}`, 1e-5));
      return norm(change) < 1e-5;
    };
    const apart = (F: typeof L): Vec => minus(momentum(F, r2, v2, t2), momentum(F, r2b, v2b, t2));
    const passing = (F: typeof L): Vec => minus(momentum(F, r2, v2, t2), momentum(F, r2, v2b, t2));
    const later = (F: typeof L): Vec => [hamiltonian(F, r2, v2b, t2b) - hamiltonian(F, r2, v2, t2)];
    const [endA, endB] = [[1, 0.4, -0.6], [-0.2, 0.9, 0.5]];
    const p2 = chosen([
      same(apart(L), apart(LG), minus(chiGrad(r2, t2), chiGrad(r2b, t2)).map((g) => q2 * g), 'A'),
      same([drop(phi)], [drop(phiG)], [chiRate(endB, t2) - chiRate(endA, t2)], 'B'),
      same([loop(A)], [loop(AG)], [0], 'C'),
      same(later(L), later(LG), [q2 * (chiRate(r2, t2) - chiRate(r2, t2b))], 'D'),
      same(passing(L), passing(LG), [0, 0, 0], 'E'),
    ]);

    // p3
    const a3 = 1e-3;
    const critical = (f: (rho: number) => number): number => bisect((B) => (reaches(B, f, a3) ? 1 : -1), 2.5, 3.2);
    const Blog = critical((rho) => 1 / (rho * Math.log(1 / a3)));
    const Blin = critical(() => 1 / (1 - a3));
    const unit3 = agree(agree(Blog, Blin, 'p3 两种电场分布', 1e-5), Math.sqrt(8), 'p3 临界磁场', 1e-5);
    const p3 = (unit3 * Math.sqrt(1000 / 1.759e11) * 1000) / 0.0066;

    // p4
    let [lo, hi] = [0.2, 0.3];
    if (escapes(lo) || !escapes(hi)) throw new Error('p4 两端不对');
    while (hi - lo > 1e-7) {
      const mid = (lo + hi) / 2;
      if (escapes(mid)) hi = mid;
      else lo = mid;
    }
    const barrier = Math.max(...Array.from({ length: 100001 }, (_, i) => i / 1e5 - (i / 1e5) ** 2));
    const unit4 = agree(agree(hi, barrier, 'p4 两种算法', 1e-5), 1 / 4, 'p4 门槛');
    const p4 = (unit4 * 3.1e-5 * 6.371e6 * 2.998e8) / 1e9;

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
