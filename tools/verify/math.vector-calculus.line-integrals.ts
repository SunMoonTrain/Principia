// 独立验算 math.vector-calculus.line-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.line-integrals.ts
// 不把曲线积分化成定积分：把曲线切成内接折线，每段取中点，累加 f·(这一段的长度) 或 F·(这一段的位移)，再做理查森外推。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivative, dot, norm,polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

/** ∫_C f ds：折线上累加 f(中点)·段长。 */
const scalar = (f: (p: Vec) => number, r: (t: number) => Vec, t0: number, t1: number): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => f(p) * norm(d)), 2000);
/** ∫_C F·dr：折线上累加 F(中点)·位移。 */
const work = (F: (p: Vec) => Vec, r: (t: number) => Vec, t0: number, t1: number): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => dot(F(p), d)), 2000);

export const verification: Verification = {
  lesson: 'math.vector-calculus.line-integrals',
  notes: {
    p1: '两种办法。一是把直路（两头取到 e²⁵/2 以外）和圆弧都切成折线，累加段长 ÷ 距离²，二分法找出两边相等时绕过的角；二是照题目的数开车：最近 4 米、每小时 70 千米，按时间一步步累加，再让第二辆车沿圆一步步开，到总量一样为止，数它绕过几度。',
    p2: '曲线 (t, t²) 切成折线，累加 F(中点)·位移。',
    p3: '两种办法。三条形状不同的山坡切成折线，分别累加重力、摩擦力的功，解出 μ，三条要一样；再用这个 μ 沿一条坡一步步累加动能，核对正好停在 2017 米处。',
    p4: '曲线 (t, t³) 切成折线，累加 y·Δx + x²·Δy（即 F = (y, x²)）。',
  },
  compute() {
    const received = (p: Vec): number => 1 / dot(p, p);
    // 路两头伸到很远：x = sinh u，点在近处密、远处疏
    const road = scalar(received, (u) => [Math.sinh(u), 1], -25, 25);
    const circle = (deg: number): number => scalar(received, (t) => [Math.cos(t), Math.sin(t)], 0, (deg * Math.PI) / 180);
    const p1 = bisect((deg) => circle(deg) - road, 1, 720, 50);
    // 第二种办法：按时间一步步开车（最近 d 米，速率 v 米每秒），不用参数式
    const d = 4;
    const v = 70 / 3.6;
    const dt = 1e-3;
    let driven = 0;
    for (let x = (v * dt) / 2; x < 2e5; x += v * dt) driven += (2 * dt) / (x * x + d * d);
    let [px, py, got, turned] = [d, 0, 0, 0];
    while (got < driven) {
      const r = Math.hypot(px, py);
      const [qx, qy] = [px - (py / r) * v * dt, py + (px / r) * v * dt];
      const q = Math.hypot(qx, qy);
      got += dt / (d * d);
      turned += Math.atan2(px * qy - py * qx, px * qx + py * qy);
      [px, py] = [(qx * d) / q, (qy * d) / q];
    }
    if (Math.abs((turned * 180) / Math.PI - p1) > 0.5) throw new Error(`p1：两种办法不一致 ${p1} ${(turned * 180) / Math.PI}`);
    const p2 = work(([x, y]) => [y * y, x], (t) => [t, t * t], 0, 1);
    // 三条形状不同的山坡，都从 (0, 613) 到 (2017, 0)；μ = 重力做的功 ÷（μ = 1 时摩擦力做的功的绝对值），取 mg = 1
    const L = 2017;
    const slopes: ((x: number) => number)[] = [
      (x) => 613 * (1 - x / L),
      (x) => 613 * (1 - x / L) ** 3,
      (x) => 613 * (1 - x / L) + 60 * Math.sin((5 * Math.PI * x) / L),
    ];
    const mus = slopes.map((h) => {
      const r = (x: number): Vec => [x, h(x)];
      const gravity = work(() => [0, -1], r, 0, L);
      const friction = richardson((n) => polylineSum(r, 0, L, n, (_p, d) => Math.cos(Math.atan2(d[1], d[0])) * norm(d)), 2000);
      return gravity / friction;
    });
    if (Math.max(...mus) - Math.min(...mus) > 1e-8) throw new Error(`p3：换一条山坡，结果变了 ${mus}`);
    const p3 = mus[0];
    // 第二种办法：沿第二条山坡一步步滑，累加动能（不计弯道的附加压力），看 μ = p3 时是否正好停在 x = 2017
    let energy = 0;
    let stop = 0;
    for (let k = 0; k < 2_100_000 && energy >= 0; k++) {
      const x = k * 1e-3;
      const theta = Math.atan(derivative(slopes[1], x + 5e-4, 1e-2));
      energy += (-Math.sin(theta) - p3 * Math.cos(theta)) * (1e-3 / Math.cos(theta));
      stop = x;
    }
    if (Math.abs(stop - L) > 1) throw new Error(`p3：逐步滑下来停在 ${stop}`);
    const p4 = work(([x, y]) => [y, x * x], (t) => [t, t ** 3], 0, 1);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
