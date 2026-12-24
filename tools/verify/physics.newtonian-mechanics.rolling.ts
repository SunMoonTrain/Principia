// 独立验算 physics.newtonian-mechanics.rolling 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（加速度公式、最高点是质心速度的 2 倍、机械能守恒）；
// 二是用质心运动定理加绕质心的转动定律，或者直接用不打滑的条件，拿 RK4 一步步积分，在事件处二分。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.rolling.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate, rk4, rk4Until, solveLinear } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
/** 均匀实心球对过球心的轴的转动惯量，按体积分（球坐标）。 */
const solidSphereI = (M: number, R: number) => {
  const rho = M / ((4 / 3) * Math.PI * R ** 3);
  return integrate((r) => integrate((th) => (r * Math.sin(th)) ** 2 * rho * 2 * Math.PI * r * r * Math.sin(th), 0, Math.PI, 16, 16), 0, R, 16, 16);
};
/** 均匀薄球壳对过球心的轴的转动惯量，按面积分。 */
const shellI = (M: number, R: number) => integrate((th) => (R * Math.sin(th)) ** 2 * (M / (4 * Math.PI * R * R)) * 2 * Math.PI * R * R * Math.sin(th), 0, Math.PI, 16, 16);
/** 沿倾角 θ 的斜面纯滚动：Mg sinθ − f = Ma，fR = I·a/R ⇒ a。k = I_C/(MR²)。 */
const accel = (k: number, theta: number) => (g * Math.sin(theta)) / (1 + k);
/** 同一个加速度，不用解出来的式子：取 M = 1、R = 0.05，直接解 Ma + f = Mg sinθ、fR − I·a/R = 0 两个方程。 */
const accelByForces = (k: number, theta: number) => {
  const R = 0.05;
  const I = k * R * R;
  return solveLinear([[1, 1], [-I / R, R]], [g * Math.sin(theta), 0])[0];
};

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.rolling',
  notes: {
    p1: '1.4 × (1.84/2.03)² − 1；和积分核对：每个 k 的加速度由力和力矩两个方程解出（钢球的 k 按体积分算），先积分出钢球 2.03 s 走多远，再对 k 二分到滚这么远正好用 1.84 s；倾角取两种，结果相同。k = 0.5 时用时约 2.10 s。',
    p2: '逐条用例子（R = 0.3 m、v_C = 2 m/s）：A 和轮心一样高的点速度是 (v_C, ±Rω)，大小 √2·v_C（对）；B 高 1 m 的斜面上纯滚动的圆盘到底端 √(4g/3) ≈ 3.61 m/s，光滑斜面上滑下 √(2g) ≈ 4.43 m/s（错）；C 圆盘 ½Iω² 占 ¼Mv²÷¾Mv² = 1/3（对）；D 半径 0.46 m 的轮子，凸缘再伸出 0.028 m，由位置对时间数值求导，转一圈的任何时刻凸缘上都有水平速度为负的点，最低点约 −18 km/h（对）；E 数值积分得薄球壳 I = 2/3、实心球 I = 2/5（M = R = 1），球壳的加速度小、后到（错）。',
    p3: '2 × 3.0；和积分核对：石板的速度随便取两种变化，滚木半径取两种，每一刻由接触点不动、最高点和石板同速解出滚木的角速度，积到石板比滚木多走 3.0 m。',
    p4: '14.0/(1 + 2/5)；和积分核对：先从 14.0 cm 高处由静止纯滚动滚下，得坡脚的速率；再用同样的速率在光滑坡上只受 g sinθ 减速到零（倾角取 15°、40°，球的转动惯量按体积分算）。',
  },
  compute() {
    // p1
    let p1 = NaN;
    const kSteel = solidSphereI(1, 1);
    for (const th of [Math.asin(0.1 / 1.2), 0.3]) {
      // 板长由钢球滚 2.03 s 走过的路程定，再找哪个 k 滚这么远正好用 1.84 s
      const L1 = rk4((_t, y) => [y[1], accelByForces(kSteel, th)], [0, 0], 0, 2.03, 500)[0];
      const time = (k: number) => {
        const a = accelByForces(k, th);
        return rk4Until((_t, y) => [y[1], a], [0, 0], 0, 5e-3, 1e6, (_t, y) => y[0] - L1).t;
      };
      p1 = agree(bisect((k) => time(k) - 1.84, 0, 1), 1.4 * (1.84 / 2.03) ** 2 - 1, 'p1 I_C/(MR²)', 1e-8);
      check(Math.abs(time(0.5) - 2.1) < 5e-3, 'p1 实心圆柱约 2.10 s，输给钢球');
    }
    check(p1.toFixed(2) === '0.15', 'p1 保留两位小数');

    // p2
    const R = 0.3;
    const vc = 2;
    const w = vc / R;
    const optA = Math.abs(Math.hypot(vc, R * w) - Math.SQRT2 * vc) < 1e-12;
    const vRoll = Math.sqrt((2 * g * 1) / 1.5);
    const vSlide = Math.sqrt(2 * g * 1);
    const optB = Math.abs(vRoll - vSlide) < 1e-9;
    const Kt = 0.5 * vc * vc; // M = 1
    const Kr = 0.5 * 0.5 * R * R * w * w;
    const optC = Math.abs(Kr / (Kt + Kr) - 1 / 3) < 1e-12;
    // D：凸缘上的点 x = v t − r sin(ωt + φ)，对时间数值求导；每一刻看一圈点里最小的水平速度
    const Rw = 0.46;
    const rf = 0.46 + 0.028;
    const vt = 300 / 3.6;
    const xf = (t: number, phi: number) => vt * t - rf * Math.sin((vt / Rw) * t + phi);
    let worst = -Infinity;
    const period = (2 * Math.PI * Rw) / vt;
    for (let i = 0; i < 50; i++) {
      const t = (i / 50) * period;
      let min = Infinity;
      for (let j = 0; j < 720; j++) min = Math.min(min, (xf(t + 1e-7, (j * Math.PI) / 360) - xf(t - 1e-7, (j * Math.PI) / 360)) / 2e-7);
      worst = Math.max(worst, min);
    }
    check(Math.abs(worst * 3.6 + 300 * (0.028 / 0.46)) < 0.1 && Math.abs(worst * 3.6 + 18) < 0.5, 'p2 D 凸缘最低点约 −18 km/h');
    const optD = worst < 0;
    const kShell = shellI(1, 1);
    const kSolid = solidSphereI(1, 1);
    check(Math.abs(kShell - 2 / 3) < 1e-12 && Math.abs(kSolid - 2 / 5) < 1e-12, 'p2 E 球壳 2/3、实心球 2/5');
    const optE = accel(kShell, 0.5) > accel(kSolid, 0.5);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m）
    const L = 3.0;
    let p3 = NaN;
    for (const r of [0.05, 0.12]) for (const u of [(_t: number) => 0.4, (t: number) => 0.3 + 0.2 * Math.sin(t)]) {
      // 状态：石板的位移、滚木中心的位移。滚木中心 v = rω（接触点不动），最高点 v + rω = u（和石板同速）
      const end = rk4Until((t) => {
        const omega = u(t) / (2 * r);
        return [u(t), u(t) - r * omega];
      }, [0, 0], 0, 1e-3, 1e6, (_t, y) => y[0] - y[1] - L);
      p3 = agree(end.y[0], 2 * L, 'p3 石板走的距离', 1e-9);
    }

    // p4（cm）
    let p4 = NaN;
    const kBall = solidSphereI(1, 1);
    for (const deg of [15, 40]) {
      const th = (deg * Math.PI) / 180;
      const aDown = accelByForces(kBall, th);
      const down = rk4Until((_t, y) => [y[1], aDown], [0, 0], 0, 1e-4, 1e7, (_t, y) => y[0] - 0.14 / Math.sin(th));
      const up = rk4Until((_t, y) => [y[1], -g * Math.sin(th)], [0, down.y[1]], 0, 1e-4, 1e7, (_t, y) => -y[1]);
      p4 = agree(up.y[0] * Math.sin(th) * 100, 14.0 / 1.4, 'p4 光滑坡上升高', 1e-8);
    }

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
