// 独立验算 physics.analytical-mechanics.phase-space-liouville 的 p1–p4（简单题、中等题）。
// 相轨道和相流都用 RK4 数值地积分：面积用鞋带公式，
// 「保持面积」看相流的雅可比行列式（对初值做中心差分），周长把边界上的点逐个积分过去再量；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.phase-space-liouville.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, integrateTo, random } from './physics.analytical-mechanics._mech.ts';
import { canonical, flowJacobianDet, polygonArea, polygonPerimeter, ramp } from './physics.analytical-mechanics._hamilton.ts';

const rnd = random(1838);

/** 方程组 q̇ = a(q, p, t)、ṗ = b(q, p, t)。 */
const field =
  (a: (q: number, p: number, t: number) => number, b: (q: number, p: number, t: number) => number): Derivative =>
  (t, y, out) => {
    out[0] = a(y[0], y[1], t);
    out[1] = b(y[0], y[1], t);
  };

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.phase-space-liouville',
  notes: {
    p1: 'H = p²/2，矩形 [0, 0.2] × [8, 16] 的四个角积分一小时，得到平行四边形；在它沿 q 的 400 个位置上竖着量厚度，取最大的；顺带核对面积还是 1.6。和 0.2/1 核对。',
    p2: '每个方程组在 4 个随机初值（D 还取不同的出发时刻）上把相流积分 1.5，对初值中心差分求雅可比行列式，等于 1 才保持面积：A、C、D 是 1，B 是 e^{−0.3}。',
    p3: '横向运动 q̇ = p/P、ṗ = −Pq（沿环的路程当时间），P 从 450 平滑地升到 7000，把一个椭圆边界上 64 个点积分过去，量束宽变成几倍；核对 (q, p) 平面上的面积不变。和 √(450/7000) 核对。',
    p4: '按 H = qp 的正则方程（偏导数数值求）把正方形边界上 400 个点各自积分到 ln 2，量折线的周长；和 [2, 4] × [1/2, 1] 的周长核对。',
  },
  compute() {
    // p1：矩形的四个角（自由运动是线性的，四条边还是直的）
    const f1 = canonical((_q, p) => p[0] ** 2 / 2);
    const corners = [
      [0, 8],
      [0.2, 8],
      [0.2, 16],
      [0, 16],
    ].map((y0) => Array.from(integrateTo(f1, y0, 0, 1, 1e-2)));
    agree(Math.abs(polygonArea(corners)), 1.6, 'p1 面积');
    const thickness = (q: number): number => {
      const cuts: number[] = [];
      corners.forEach(([q1, p1], i) => {
        const [q2, p2] = corners[(i + 1) % 4];
        if ((q1 - q) * (q2 - q) < 0) cuts.push(p1 + ((p2 - p1) * (q - q1)) / (q2 - q1));
      });
      return cuts.length < 2 ? 0 : Math.max(...cuts) - Math.min(...cuts);
    };
    const qMin = Math.min(...corners.map((c) => c[0]));
    const qMax = Math.max(...corners.map((c) => c[0]));
    const widest = Math.max(...Array.from({ length: 400 }, (_, i) => thickness(qMin + ((i + 0.5) * (qMax - qMin)) / 400)));
    const p1 = agree(widest, 0.2, 'p1 并排的人速度差');

    // p2：雅可比行列式
    const systems: Derivative[] = [
      field((_q, p) => p, (q) => -q),
      field((_q, p) => p, (q, p) => -q - 0.2 * p),
      field((q) => q, (_q, p) => -p),
      field((_q, p) => p, (q, _p, t) => -Math.sin(q) + 0.5 * Math.cos(t)),
    ];
    const preserves = (f: Derivative): boolean =>
      Array.from({ length: 4 }, () => {
        const t0 = 3 * rnd();
        const det = flowJacobianDet(f, [2 * rnd() - 1, 2 * rnd() - 1], t0, t0 + 1.5, 1e-3);
        return Math.abs(det - 1) < 1e-6;
      }).every(Boolean);
    const p2 = chosen(systems.map(preserves));

    // p3：P 平滑地从 450 升到 7000，起初是和磁铁相配的椭圆 q = cos s、p = 450 sin s
    const lnP = ramp(Math.log(450), Math.log(7000), 0.05);
    const P = (t: number): number => Math.exp(lnP.lambda(t));
    const beam = field((_q, p, t) => p / P(t), (q, _p, t) => -P(t) * q);
    const before = Array.from({ length: 64 }, (_, i) => [Math.cos((Math.PI * i) / 32), 450 * Math.sin((Math.PI * i) / 32)]);
    const after = before.map((y0) => Array.from(integrateTo(beam, y0, 0, lnP.end, 5e-3)));
    agree(polygonArea(after) / polygonArea(before), 1, 'p3 面积之比');
    // 椭圆中心在原点：半宽由两个相差 90° 的初始相位合成
    const half = Math.hypot(after[0][0], after[16][0]);
    const p3 = agree(0.967 * half, 0.967 * Math.sqrt(450 / 7000), 'p3 束宽', 1e-5);

    // p4：H = qp，正方形 [1, 2] × [1, 2] 的边界逐点积分到 ln 2
    const f4 = canonical((q, p) => q[0] * p[0]);
    const boundary: number[][] = [];
    const n = 100;
    for (let i = 0; i < n; i++) boundary.push([1 + i / n, 1]);
    for (let i = 0; i < n; i++) boundary.push([2, 1 + i / n]);
    for (let i = 0; i < n; i++) boundary.push([2 - i / n, 2]);
    for (let i = 0; i < n; i++) boundary.push([1, 2 - i / n]);
    const image = boundary.map((y0) => Array.from(integrateTo(f4, y0, 0, Math.LN2, 1e-3)));
    const p4 = agree(polygonPerimeter(image), 2 * (2 + 0.5), 'p4 周长');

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
