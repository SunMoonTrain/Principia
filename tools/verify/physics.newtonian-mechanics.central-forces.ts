// 独立验算 physics.newtonian-mechanics.central-forces 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（有效势的最低点 r₀ = L²/(mk)、转折点处有效势等于机械能）；二是不用这些式子：
// p1、p4 用数值求导找有效势的最低点，p1 再积分中心质量慢慢变小时的轨道，
// p4 再积分弹簧力下的轨道，二分出转过四分之一圈后到 O 的距离不变的半径；
// p3 从离火星最近处积分轨道到很远，量速度所在的直线离火星中心多远。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.central-forces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, bisectN, check, chosen, deriv, keplerHalf, planar, rk4, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const GM_MARS = 4.283e13;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.central-forces',
  notes: {
    p1: 'r₀ = L²/(GMm²)，L 不变，半径是 1/0.668 AU；和数值核对：有效势数值求导二分出最低点；再直接积分轨道，让 GM 在 60 圈里平滑地降到 0.668，最后的轨道近似是圆，半径相同。',
    p2: '逐条用例子（m = k = 1）：A 近心点处力的大小 k/r² 不为零（错）；B、C 取 L = 1、E = −0.4 和 −0.3，二分出 U_eff = E 的两个根：E 大的近心点 0.613 < 0.691、远心点 2.72 > 1.81（B 错、C 对），再用轨道积分核对远心点；D 积分一条轨道，E 和 L 在 200 个时刻都不变（对）；E L = 1、2 时有效势最低点 1、4（对）。',
    p3: 'b² = r² + 2GMr/v²，b 减去火星的半径；和轨道积分核对：从离火星最近处出发积到一亿个火星半径以外，量那里的速度所在直线到火星中心的距离。',
    p4: 'r⁴ = L²/(mk)；和数值核对：有效势 kr²/2 + L²/(2mr²) 数值求导二分出最低点；再积分弹簧力下的轨道，二分出转过 90° 后到 O 的距离仍等于出发时的半径。',
  },
  compute() {
    // p1（AU）：单位取成开始时 GM = 1、r = 1，GM 用 60 圈的时间平滑地降到 0.668，直接积分轨道
    const GM1 = 0.668;
    const Tend = 60 * 2 * Math.PI;
    const mu = (t: number) => 1 - (1 - GM1) * Math.sin((Math.PI / 2) * Math.min(1, t / Tend)) ** 2;
    const orbit = planar((t, x, y) => {
      const r3 = Math.hypot(x, y) ** 3;
      return [(-mu(t) * x) / r3, (-mu(t) * y) / r3];
    });
    let s1 = rk4(orbit, [1, 0, 0, 1], 0, Tend, 60000);
    check(Math.abs(s1[0] * s1[3] - s1[1] * s1[2] - 1) < 1e-9, 'p1 角动量不变');
    // 太阳不再变轻以后再走两圈多，取最近、最远距离的平均
    let lo = Infinity;
    let hi = 0;
    for (let i = 0; i < 3000; i++) {
      s1 = rk4(orbit, s1, Tend + 0.01 * i, Tend + 0.01 * (i + 1), 2);
      const r = Math.hypot(s1[0], s1[1]);
      lo = Math.min(lo, r);
      hi = Math.max(hi, r);
    }
    check((hi - lo) / (hi + lo) < 2e-3, 'p1 最后的轨道仍近似是圆');
    agree((lo + hi) / 2, 1 / GM1, 'p1 直接积分的轨道半径', 1e-3);
    const p1 = agree(
      bisect((r) => deriv((q) => -GM1 / q + 1 / (2 * q * q), r, r * 1e-6), 0.5, 5),
      1 / GM1,
      'p1 有效势最低点',
      1e-7,
    );

    // p2（m = k = 1）
    const Ueff = (L: number) => (r: number) => -1 / r + (L * L) / (2 * r * r);
    const roots = (L: number, E: number) => {
      const r0 = L * L;
      return [bisect((r) => Ueff(L)(r) - E, 1e-3, r0), bisect((r) => Ueff(L)(r) - E, r0, 1e4)];
    };
    const [p40, a40] = roots(1, -0.4);
    const [p30, a30] = roots(1, -0.3);
    check(Math.abs(keplerHalf(1, p30, 1 / p30).r - a30) < 1e-9, 'p2 轨道积分的远心点和 U_eff = E 的根一致');
    const optA = 1 / (p30 * p30) === 0;
    const optB = a30 < a40;
    const optC = p30 < p40;
    // D：积分一条轨道（从 (1, 0) 以 (0, 1.2) 出发），检查 E、L 不变
    let s = [1, 0, 0, 1.2];
    const rhs = planar((_t, x, y) => {
      const r3 = Math.hypot(x, y) ** 3;
      return [-x / r3, -y / r3];
    });
    const EL = (y: number[]) => [0.5 * (y[2] ** 2 + y[3] ** 2) - 1 / Math.hypot(y[0], y[1]), y[0] * y[3] - y[1] * y[2]];
    const [E0, L0] = EL(s);
    let optD = true;
    for (let i = 0; i < 200; i++) {
      s = rk4(rhs, s, 0.1 * i, 0.1 * (i + 1), 200);
      const [E, L] = EL(s);
      if (Math.abs(E - E0) > 1e-9 || Math.abs(L - L0) > 1e-9) optD = false;
    }
    const rMin = (L: number) => bisect((r) => deriv(Ueff(L), r, r * 1e-6), 0.01, 100);
    const optE = rMin(2) > rMin(1);
    check(Math.abs(rMin(1) - 1) < 1e-6 && Math.abs(rMin(2) - 4) < 1e-6, 'p2 E 的最低点');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（km）：单位取成火星半径 R = 1、R/v = 1
    const R3 = 3.39e6;
    const v3 = 3300;
    const g3 = GM_MARS / (R3 * v3 * v3);
    const bOf = (r: number) => Math.sqrt(r * r + 2 * g3 * r); // 有效势等于机械能
    // 不用守恒量的式子：从近火点以逃逸到无穷远剩 v 的速率出发，反着积分到很远，量那里速度所在直线到火星中心的距离
    const bNum = (r: number) => {
      const speed = Math.sqrt(1 + (2 * g3) / r);
      const out = rk4Until(
        (_s, y) => {
          const q = Math.hypot(y[0], y[1]);
          return [q * y[2], q * y[3], (-g3 * y[0]) / q ** 2, (-g3 * y[1]) / q ** 2];
        },
        [r, 0, 0, speed],
        0,
        1e-3,
        1e7,
        (_s, y) => Math.hypot(y[0], y[1]) - 1e8,
      ).y;
      const vOut = Math.hypot(out[2], out[3]);
      check(Math.abs(vOut - 1) < 1e-7, 'p3 很远处的速率');
      return Math.abs(out[0] * out[3] - out[1] * out[2]) / vOut;
    };
    const rPlan = (R3 + 2.26e5) / R3;
    const rReal = (R3 + 5.7e4) / R3;
    const p3 = agree(((bOf(rReal) - 1) * R3) / 1000, ((bNum(rReal) - 1) * R3) / 1000, 'p3 直线离火星表面的高度', 1e-6);
    // 解答末尾说原定的和实际的两条直线只差约 199 km
    const gap = agree(((bOf(rPlan) - bOf(rReal)) * R3) / 1000, ((bNum(rPlan) - bNum(rReal)) * R3) / 1000, 'p3 两条直线的差', 1e-4);
    check(Math.abs(gap - 199) < 0.5, 'p3 解答里的 199 km');

    // p4（m）
    const m = 0.5;
    const k = 2.0;
    const L = 0.36;
    const Ueff4 = (r: number) => 0.5 * k * r * r + (L * L) / (2 * m * r * r);
    const r4a = bisect((r) => deriv(Ueff4, r, r * 1e-6), 0.1, 2);
    const quarter = (r: number) => {
      const e = rk4Until(planar((_t, x, y) => [(-k / m) * x, (-k / m) * y]), [r, 0, 0, L / (m * r)], 0, 1e-4, 1e7, (_t, y) => -y[0]);
      return e.y[1] - r;
    };
    const r4b = bisectN(quarter, 0.3, 1.0, 50);
    agree(r4b, r4a, 'p4 两种数值做法', 1e-7);
    const p4 = agree(r4a, ((L * L) / (m * k)) ** 0.25, 'p4 圆周运动的半径', 1e-7);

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
