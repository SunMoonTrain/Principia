// 独立验算 physics.newtonian-mechanics.rotating-frames 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的做法：在转动参考系里加上离心力 −mω×(ω×r′) 和科里奥利力 −2mω×v′；
// 二是不用惯性力：在地面这个惯性系里，由质点的轨迹数值求两次导数得到加速度，再用牛顿第二定律。
// 选择题按分量算叉积，用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.rotating-frames.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, cross, norm, rk4Until, scale, type V3 } from './physics.newtonian-mechanics._nm.ts';

/** 平面轨迹 p(t) 在 t 处的加速度（中心差分求两次导数）。 */
const accel = (p: (t: number) => [number, number], t: number, h = 1e-4): [number, number] => {
  const a = p(t - h);
  const b = p(t);
  const c = p(t + h);
  return [(a[0] - 2 * b[0] + c[0]) / (h * h), (a[1] - 2 * b[1] + c[1]) / (h * h)];
};
const coriolis = (m: number, w: V3, v: V3) => scale(-2 * m, cross(w, v));
/**
 * 惯性系里的另一种算法（m = 1）：物体在转动参考系里从 (x0, y0) 以不变的 v′ 做匀速直线运动，惯性系里的轨迹是
 * 把 (x0 + v′ₓt, y0 + v′ᵧt) 转过 ωt；数值求出它在 t = 0 的加速度 a。转动参考系里 a′ = 0，真实的力 a 和两个惯性力平衡，
 * 所以离心力加科里奥利力 = −a。v′ = 0 时只剩离心力；再减去离心力就是科里奥利力。
 */
const inertialForces = (w: number, x0: number, y0: number, vx: number, vy: number): [number, number] => {
  const a = accel((t) => {
    const x = x0 + vx * t;
    const y = y0 + vy * t;
    return [x * Math.cos(w * t) - y * Math.sin(w * t), x * Math.sin(w * t) + y * Math.cos(w * t)];
  }, 0);
  return [-a[0], -a[1]];
};
const centrifugalNum = (w: number, x0: number, y0: number) => inertialForces(w, x0, y0, 0, 0);
const coriolisNum = (w: number, x0: number, y0: number, vx: number, vy: number): [number, number] => {
  const all = inertialForces(w, x0, y0, vx, vy);
  const cf = centrifugalNum(w, x0, y0);
  return [all[0] - cf[0], all[1] - cf[1]];
};

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.rotating-frames',
  notes: {
    p1: 'v′ = ωR；和惯性系核对：人相对地板以 v′ 逆着跑，数值求他在惯性系里轨迹的加速度，找加速度最小（为零）的 v′。',
    p2: '「只加离心力」和「两个力都加」各算一遍，再和惯性系里的直线运动核对（ω = 1、盘的半径 3、出发点离轴 1）：A 相对静止时的拉力一样（不错）；B 从同一点以相对速率 0.7 朝外、顺着转动方向推出的两只球，两种算法里到盘边都一样快，和惯性系里的直线运动也对得上（不错）；C 小珠沿弯槽 φ = 0.8 sin 3(r − 1) 滑到盘边，加不加科里奥利力速率一样，都是 ω√(R² − r₀²)（不错）；D 滑出盘边时的方位角不同（错）；E 地面上不动的球，只加离心力时合力背离转轴，真的要指向转轴（错）。',
    p3: '槽壁的力和科里奥利力平衡，2mωv′；和惯性系核对：小珠沿槽的距离 s(t) = s₀cosh ωt + (v′/ω)sinh ωt，数值求 p(t) = s(t)(cos ωt, sin ωt) 的加速度：沿槽的分量为零（槽光滑），垂直于槽的分量乘 m 就是槽壁的力。',
    p4: '转动参考系里 k(L − L₀) = mω²L；和惯性系核对：小球沿半径 L 的圆转，数值求加速度，二分出弹簧力等于 m|a| 的 L。',
  },
  compute() {
    // p1（m/s）
    const w1 = (2 * Math.PI) / 8;
    const push = (v: number) => {
      const net = w1 - v / 15; // 相对地板逆着跑，在惯性系里绕轴的角速度
      return Math.hypot(...accel((t) => [15 * Math.cos(net * t), 15 * Math.sin(net * t)], 0.3, 1e-3));
    };
    let lo = 5;
    let hi = 20;
    for (let i = 0; i < 200; i++) {
      const [a, b] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
      if (push(a) < push(b)) hi = b;
      else lo = a;
    }
    const p1 = agree((lo + hi) / 2, w1 * 15, 'p1 支持力为零时的跑速', 1e-3);

    // p2（ω = 1 逆时针，m = 1）
    const w: V3 = [0, 0, 1];
    const len = (v: [number, number]) => Math.hypot(v[0], v[1]);
    /** 从 (1, 0) 以相对转盘的速度 (u, v) 出发，积到离轴 3；cor = 0 时漏掉科里奥利力。返回相对转盘的速率和滑出处的方位角。 */
    const slide = (cor: number, u = 0, v = 0) => {
      const res = rk4Until((_t, s) => [s[2], s[3], s[0] + cor * 2 * s[3], s[1] - cor * 2 * s[2]], [1, 0, u, v], 0, 1e-3, 1e5, (_t, s) => Math.hypot(s[0], s[1]) - 3);
      return { v: Math.hypot(res.y[2], res.y[3]), phi: Math.atan2(res.y[1], res.y[0]) };
    };
    const full = slide(1);
    const cfOnly = slide(0);
    // 惯性系：从 (1, 0) 以 (0, 1) 直线飞出，t = √8 时离轴 3
    const tE = Math.sqrt(8);
    agree(full.phi, Math.atan2(tE, 1) - tE, 'p2 两个力都加时滑出的方位角', 1e-6);
    agree(full.v, Math.sqrt(9 - 1), 'p2 滑到盘边的相对速率', 1e-6);
    // A：相对静止时科里奥利力是零
    const wrongA = len(coriolisNum(1, 2, 0, 0, 0)) > 1e-5 || norm(coriolis(1, w, [0, 0, 0])) > 0;
    // B：两只球，一只朝外，一只顺着转动方向；惯性系里以 v′ + ω×r′ 沿直线飞到离轴 3，再减去 ω×r′ 得相对速率
    const straight = (u: number, v: number) => {
      const V: [number, number] = [u, v + 1];
      const vv = V[0] ** 2 + V[1] ** 2;
      const t = (-V[0] + Math.sqrt(V[0] ** 2 + 8 * vv)) / vv; // |(1, 0) + Vt| = 3
      const [x, y] = [1 + V[0] * t, V[1] * t];
      return Math.hypot(V[0] + y, V[1] - x);
    };
    const [outFull, sideFull] = [slide(1, 0.7, 0).v, slide(1, 0, 0.7).v];
    agree(outFull, straight(0.7, 0), 'p2 B 朝外推的球到盘边的相对速率', 1e-6);
    agree(sideFull, straight(0, 0.7), 'p2 B 顺着转动方向推的球到盘边的相对速率', 1e-6);
    const faster = (a: number, b: number) => (Math.abs(a - b) < 1e-6 ? 0 : Math.sign(a - b));
    const wrongB = faster(slide(0, 0.7, 0).v, slide(0, 0, 0.7).v) !== faster(outFull, sideFull);
    // C：小珠在弯槽里，槽的形状 φ = 0.8 sin 3(r − 1)，r 从 1 到 3；把惯性力投影到槽的切线上，积分 r(t)
    const groove = (r: number): [number, number] => [r * Math.cos(0.8 * Math.sin(3 * (r - 1))), r * Math.sin(0.8 * Math.sin(3 * (r - 1)))];
    const bead = (cor: number) => {
      const d = 1e-4;
      const shape = (r: number) => {
        const [a, b, c] = [groove(r - d), groove(r), groove(r + d)];
        return { p: b, p1: [(c[0] - a[0]) / (2 * d), (c[1] - a[1]) / (2 * d)], p2: [(a[0] - 2 * b[0] + c[0]) / (d * d), (a[1] - 2 * b[1] + c[1]) / (d * d)] };
      };
      const res = rk4Until(
        (_t, s) => {
          const { p, p1, p2 } = shape(s[0]);
          const [vx, vy] = [p1[0] * s[1], p1[1] * s[1]];
          const [fx, fy] = [p[0] + cor * 2 * vy, p[1] - cor * 2 * vx];
          return [s[1], (fx * p1[0] + fy * p1[1] - (p1[0] * p2[0] + p1[1] * p2[1]) * s[1] ** 2) / (p1[0] ** 2 + p1[1] ** 2)];
        },
        [1, 0],
        0,
        1e-3,
        1e5,
        (_t, s) => s[0] - 3,
      );
      const { p1 } = shape(res.y[0]);
      return Math.hypot(p1[0], p1[1]) * res.y[1];
    };
    agree(bead(1), Math.sqrt(9 - 1), 'p2 C 小珠沿弯槽到盘边的速率', 1e-5);
    const wrongC = Math.abs(bead(0) - bead(1)) > 1e-6;
    const wrongD = Math.abs(cfOnly.phi - full.phi) > 1e-3;
    // E：在 (2, 0) 处相对转盘以 (0, −2) 运动（地面上不动）；需要的力是 −x 方向、大小 2
    const cfE = centrifugalNum(1, 2, 0)[0];
    const allE = cfE + coriolisNum(1, 2, 0, 0, -2)[0];
    agree(-allE, 2, 'p2 E 两个力合起来正好是倒着转圈要的向心力', 1e-4);
    const wrongE = Math.abs(cfE - -2) > 1e-3;
    const p2 = chosen([wrongA, wrongB, wrongC, wrongD, wrongE]);

    // p3（N）
    const m3 = 0.2;
    const w3 = 3.0;
    const vrel = 0.4;
    const s0 = 0.1;
    const s = (t: number) => s0 * Math.cosh(w3 * t) + (vrel / w3) * Math.sinh(w3 * t);
    const pos = (t: number): [number, number] => [s(t) * Math.cos(w3 * t), s(t) * Math.sin(w3 * t)];
    const a3 = accel(pos, 0, 1e-4);
    const along = a3[0]; // t = 0 时槽沿 x 轴
    const across = a3[1];
    if (Math.abs(along) > 1e-5) throw new Error('p3 沿槽的加速度应为零');
    const p3 = agree(m3 * Math.abs(across), 2 * m3 * w3 * vrel, 'p3 槽壁的水平作用力', 1e-6);

    // p4（m）
    const k = 50;
    const L0 = 0.2;
    const m4 = 0.5;
    const w4 = 4.0;
    const L = bisect((x) => k * (x - L0) - m4 * Math.hypot(...accel((t) => [x * Math.cos(w4 * t), x * Math.sin(w4 * t)], 0.1)), L0, 1);
    const p4 = agree(L, (k * L0) / (k - m4 * w4 * w4), 'p4 弹簧的长度', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
