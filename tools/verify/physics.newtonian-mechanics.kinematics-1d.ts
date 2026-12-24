// 独立验算 physics.newtonian-mechanics.kinematics-1d 的 p1–p4（简单题、中等题），附带核对 p8（3）（4）的数。
// 两套算法：一是讲解里的式子（匀变速公式，原函数加初始条件）；
// 二是不用这些式子：把加速度交给四阶龙格-库塔法积分，在「落过半张」「停下」等事件处二分。
// 选择题用两种办法核对：由平均速度推（中值定理、介值定理），再造许多条符合分段用时的运动逐条看。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.kinematics-1d.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, linear, rk4, rk4Until } from './physics.newtonian-mechanics._nm.ts';

/** p2：各段的端点（米）和到达的时刻（秒）。 */
const X2 = [0, 20, 40, 60, 80, 100];
const SPLIT = [2.89, 1.75, 1.67, 1.61, 1.66];
const T2 = SPLIT.reduce<number[]>((acc, d) => [...acc, acc[acc.length - 1] + d], [0]);

/** 每段用三次多项式，端点速度取 u：位置、速度都接得上，正好符合分段用时。返回第 k 段里 s（0 到 1）处的速度。 */
const hermiteV = (u: number[], k: number, s: number): number => {
  const h = SPLIT[k];
  const d = (X2[k + 1] - X2[k]) / h;
  return u[k] * (1 - 4 * s + 3 * s * s) + u[k + 1] * (3 * s * s - 2 * s) + 6 * d * (s - s * s);
};

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.kinematics-1d',
  notes: {
    p1: '√(2 × 0.0775/9.8)；和积分核对：a = g 从静止积分到落下半张纸币（0.0775 m）为止。整张 0.155 m 要 0.178 s。',
    p2: '分段用时加起来是 9.58 s。由平均速度推：60–80 米平均 12.42、80–100 米平均 12.05，所以 B 对；12.42 > 44/3.6 = 12.22 而起跑时为零，所以 D 对。再造许多条符合表的运动（分段三次、速度连续、从静止起跑，端点速度各取几个值）：每一条都有加速度为负的时刻，都经过 44 km/h；冲线的速度、60 米处的速度各条不同（A、C 断定不了）；造的这些在前 20 米里都超过 7 m/s，所以 E 不是必然成立的。反过来「必定超过 7」也推不出来：v = 6.998(1 − e^(−t/0.032)) 正好 2.89 s 走 20 m，一直低于 7。',
    p3: '20 × 0.6 + 20²/(2 × 5)；和积分核对：前 0.6 s 匀速，之后 a = −5 积分到 v = 0。',
    p4: 'v = (2.5/π)(1 − cos(πt/5)) ≥ 0，x = (2.5/π)(t − (5/π)sin(πt/5))，x(60) = 150/π；和从静止积分 60 s 核对，全程速度不为负。换成余弦时最远 25/π² ≈ 2.53 m。另核对 p8：梯形的加速度积分 21.5 s 到 20.5 m/s，走 220.4 m。',
  },
  compute() {
    // p1（s）
    const half = rk4Until(linear(() => 9.8), [0, 0], 0, 1e-4, 1e6, (_t, s) => s[0] - 0.0775);
    const p1 = agree(half.t, Math.sqrt((2 * 0.0775) / 9.8), 'p1 落过半张的时间', 1e-9);
    check(Math.abs(Math.sqrt((2 * 0.155) / 9.8) - 0.178) < 5e-4, 'p1 整张约 0.178 s');

    // p2
    check(Math.abs(T2[5] - 9.58) < 1e-9, 'p2 分段用时之和');
    const avg = SPLIT.map((d) => 20 / d);
    const target = 44 / 3.6;
    // 第一种：只用平均速度
    const byMeanB = avg.some((v, i) => avg.some((w, j) => j > i && w < v));
    const byMeanD = Math.max(...avg) > target;
    // 第二种：造符合表的运动
    let allB = true;
    let allD = true;
    let allA = true;
    let allC = true;
    let allE = true;
    let count = 0;
    for (const u1 of [9.5, 10.5]) for (const u2 of [11.5, 11.9]) for (const u3 of [11.9, 12.2, 12.6]) for (const u4 of [12.0, 12.3, 12.6]) for (const u5 of [11.5, 12.05, 12.4]) {
      const u = [0, u1, u2, u3, u4, u5];
      const vs: { k: number; v: number }[] = [];
      for (let k = 0; k < 5; k++) for (let i = 0; i <= 400; i++) vs.push({ k, v: hermiteV(u, k, i / 400) });
      // 自检：速度积分得回每段 20 米（辛普森）
      for (let k = 0; k < 5; k++) {
        const dist = (SPLIT[k] / 6) * (hermiteV(u, k, 0) + 4 * hermiteV(u, k, 0.5) + hermiteV(u, k, 1));
        check(Math.abs(dist - 20) < 1e-9, 'p2 造的运动每段 20 米');
      }
      count++;
      if (Math.abs(u5 - 12.05) > 0.05) allA = false;
      if (!vs.some((p, i) => i > 0 && p.v < vs[i - 1].v - 1e-12)) allB = false;
      if (u3 < 11.98 || u3 > 12.42) allC = false;
      if (!vs.some((p, i) => i > 0 && (p.v - target) * (vs[i - 1].v - target) <= 0)) allD = false;
      if (vs.some((p) => p.k === 0 && p.v >= 7)) allE = false;
    }
    check(count === 108, 'p2 造了 108 条');
    // 一直低于 7 m/s 也能符合表：极限速度取 6.998，二分出时间常数，速度始终小于 6.998
    const tau = bisect((c) => rk4(linear((t) => (6.998 / c) * Math.exp(-t / c)), [0, 0], 0, 2.89, 20000)[0] - 20, 0.01, 0.1);
    check(Math.abs(tau - 0.032) < 5e-4, 'p2 一直低于 7 m/s 的例子');
    check(byMeanB === allB && byMeanD === allD, 'p2 两种办法对得上');
    const p2 = chosen([allA, allB, allC, allD, allE]);

    // p3（m）
    const v0 = 72 / 3.6;
    const formula3 = v0 * 0.6 + (v0 * v0) / (2 * 5);
    const afterReact = rk4(linear(() => 0), [0, v0], 0, 0.6, 600);
    const stop = rk4Until(linear(() => -5), afterReact, 0.6, 1e-3, 100000, (_t, s) => -s[1]);
    const p3 = agree(stop.y[0], formula3, 'p3 一共走的距离', 1e-9);

    // p4（m）
    const w = Math.PI / 5;
    let y = [0, 0];
    let vMin = 0;
    for (let i = 0; i < 600; i++) {
      y = rk4(linear((t) => 0.5 * Math.sin(w * t)), y, i * 0.1, (i + 1) * 0.1, 10);
      vMin = Math.min(vMin, y[1]);
    }
    check(vMin > -1e-9 && Math.abs(y[1]) < 1e-9, 'p4 速度不为负，结束时为零');
    const p4 = agree(y[0], 150 / Math.PI, 'p4 离出发点的距离', 1e-8);
    let far = 0;
    let z = [0, 0];
    for (let i = 0; i < 600; i++) {
      z = rk4(linear((t) => 0.5 * Math.cos(w * t)), z, i * 0.1, (i + 1) * 0.1, 10);
      far = Math.max(far, Math.abs(z[0]));
    }
    check(Math.abs(far - 25 / Math.PI ** 2) < 1e-6 && Math.abs(z[0]) < 1e-8, 'p4 换成余弦：最远约 2.53 m，最后回到原处');

    // p8（3）（4）
    let e = [0, 0];
    e = rk4(linear((t) => t), e, 0, 1, 100);
    e = rk4(linear(() => 1), e, 1, 20.5, 1000);
    e = rk4(linear((t) => 21.5 - t), e, 20.5, 21.5, 100);
    check(Math.abs(e[1] - 20.5) < 1e-9 && Math.abs(e[0] - (20.5 * 21.5) / 2) < 1e-8, 'p8 起动 21.5 s、220.4 m');
    check(Math.abs(546 - 2 * e[0] - 105.25) < 1e-6, 'p8 最大速度跑约 105 m');
    check(Math.abs(2 * 21.5 + (546 - 2 * e[0]) / 20.5 - 48) < 0.5, 'p8 全程约 48 s');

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
