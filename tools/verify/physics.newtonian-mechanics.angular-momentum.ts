// 独立验算 physics.newtonian-mechanics.angular-momentum 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（τ = rF sinφ、角动量守恒 r₁²ω₁ = r₂²ω₂）；
// 二是不用这些式子：按分量算叉积；p3 在平方反比的引力下积分轨道，二分近日点的速率，使两头的角速度之比正好是题里的数，
// 量两头的距离之比；p4 把绳子换成很硬的弹簧，按牛顿第二定律积分缠绕的过程。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.angular-momentum.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, bisectN, cross, deg, keplerHalf, norm, rk4Step, sub, type V3 } from './physics.newtonian-mechanics._nm.ts';

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.angular-momentum',
  notes: {
    p1: 'τ = rF sin30°；和叉积核对：r = (0.30, 0, 0)，F = 60(cos30°, sin30°, 0)。',
    p2: '逐条用例子：A 沿过 O 的直线运动的质点 L = 0 却在动（错）；B 过 O 的 5 N 力，力矩为零（错）；C ω = 2 的匀速圆周运动，三个时刻的 L 都是 (0, 0, 2m)（对）；D 同一个力对两个点的力矩 (0, 0, 2)、(0, 0, −4)（错）；E 合力为零的三个力 (1, 2, 0)、(−3, 1, 2)、(2, −3, −2)（不是力偶），对 5 个点的力矩之和都是 (−3, 0, −6)（对）。',
    p3: '√(2281/1574)（r²ω 不变）；和轨道积分核对：取 GM = 1、近日点距离 1，二分近日点的速率，使积到远日点时角速度之比是 2281/1574，读出远日点的距离。',
    p4: '几何推导：钥匙的位置是切点加一段切线，长 l，求导得速度垂直于绳子，速率不变，转动的快慢是 v/l，角动量是 mvl；和积分核对：手指半径 5 mm，绳长 0.50 m，速率 2.0 m/s，绳子当作很硬的弹簧，力沿切线，直角坐标里积分到没缠上的部分剩 0.25 m，读出速率、角动量、转一圈的时间、拉力的力矩。',
  },
  compute() {
    // p1
    const formula1 = 0.3 * 60 * Math.sin(30 * deg);
    const p1 = agree(norm(cross([0.3, 0, 0], [60 * Math.cos(30 * deg), 60 * Math.sin(30 * deg), 0])), formula1, 'p1 力矩', 1e-12);

    // p2
    const L = (r: V3, v: V3) => cross(r, v);
    const optA = norm(L([2, 0, 0], [3, 0, 0])) < 1e-12 && norm([3, 0, 0]) === 0;
    const FB: V3 = [5 / Math.SQRT2, 5 / Math.SQRT2, 0]; // 作用在 (1, 1, 0)、沿 OP 方向的 5 N 力
    const optB = norm(cross([1, 1, 0], FB)) < 1e-12 && norm(FB) === 0;
    const Lc = [0, 0.7, 1.9].map((t) => L([Math.cos(2 * t), Math.sin(2 * t), 0], [-2 * Math.sin(2 * t), 2 * Math.cos(2 * t), 0]));
    const optC = Lc.every((l) => Math.abs(l[2] - 2) < 1e-12 && Math.abs(l[0]) < 1e-12);
    const F: V3 = [0, 2, 0];
    const tau1 = cross(sub([1, 0, 0], [0, 0, 0]), F);
    const tau2 = cross(sub([1, 0, 0], [3, 0, 0]), F);
    check(Math.abs(tau1[2] - 2) < 1e-12 && Math.abs(tau2[2] + 4) < 1e-12, 'D：(0, 0, 2) 和 (0, 0, −4)');
    const optD = norm(sub(tau1, tau2)) < 1e-12;
    // E：合力为零的三个力（不是力偶，也不共面），对 5 个参考点算力矩之和
    const forces: [V3, V3][] = [[[0, 0, 0], [1, 2, 0]], [[1, -1, 0], [-3, 1, 2]], [[0, 2, 1], [2, -3, -2]]];
    check(norm(forces.reduce<V3>((s, [, f]) => [s[0] + f[0], s[1] + f[1], s[2] + f[2]], [0, 0, 0])) < 1e-12, 'E 的三个力合力为零');
    const pts: V3[] = [[0, 0, 0], [1, 2, 0], [-3, 5, 1], [7, -2, 4], [0.5, 0.5, -2]];
    const torqueSum = (O: V3): V3 => forces.reduce<V3>((s, [p, f]) => { const t = cross(sub(p, O), f); return [s[0] + t[0], s[1] + t[1], s[2] + t[2]]; }, [0, 0, 0]);
    check(norm(sub(torqueSum([0, 0, 0]), [-3, 0, -6])) < 1e-12, 'E：对原点的力矩之和 (−3, 0, −6)');
    const optE = pts.every((O) => norm(sub(torqueSum(O), torqueSum(pts[0]))) < 1e-12);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：两头的角速度之比（角秒）
    const ratio = (38 * 60 + 1) / (26 * 60 + 14);
    const omegaRatio = (v0: number) => {
      const e = keplerHalf(1, 1, v0);
      check(Math.abs(e.vr) < 1e-6, 'p3 转过半圈处是远日点');
      return v0 / (e.v / e.r);
    };
    const v0 = bisectN((v) => omegaRatio(v) - ratio, 1.001, 1.2);
    const p3 = agree(keplerHalf(1, 1, v0).r, Math.sqrt(ratio), 'p3 距离之比', 1e-7);

    // p4：绳子缠在半径 a 的手指上。绳子当作很硬的弹簧，只拉不推，力沿没缠上的那一段（切线）
    const a = 0.005;
    const l0 = 0.5;
    const speed0 = 2;
    const mKey = 0.05;
    const stiff = 2e5;
    let phi = 0; // 切点的方位角，缠上时增大
    const rope = (x: number, y: number) => {
      const free = Math.sqrt(x * x + y * y - a * a);
      let dir = Math.atan2(y, x) - Math.atan2(free, a); // 钥匙 = a(cosφ, sinφ) + free(−sinφ, cosφ)
      dir += 2 * Math.PI * Math.round((phi - dir) / (2 * Math.PI));
      const T = stiff * Math.max(0, free + a * dir - l0);
      return { free, dir, Fx: T * Math.sin(dir), Fy: -T * Math.cos(dir) };
    };
    const rhsKey = (_t: number, s: number[]): number[] => {
      const { Fx, Fy } = rope(s[0], s[1]);
      return [s[2], s[3], Fx / mKey, Fy / mKey];
    };
    const T0 = (mKey * speed0 ** 2) / l0;
    let key = [a, l0 + T0 / stiff, -speed0, 0];
    const read = () => ({
      speed: Math.hypot(key[2], key[3]),
      L: mKey * (key[0] * key[3] - key[1] * key[2]),
      torque: key[0] * rope(key[0], key[1]).Fy - key[1] * rope(key[0], key[1]).Fx,
    });
    const h = 5e-5;
    let t = 0;
    /** 积到条件成立，返回那一刻的时间。 */
    const until = (done: () => boolean): number => {
      while (!done()) {
        key = rk4Step(rhsKey, t, key, h);
        phi = rope(key[0], key[1]).dir;
        t += h;
      }
      return t;
    };
    const before = read();
    const lap1 = until(() => phi >= 2 * Math.PI);
    const tHalf = until(() => rope(key[0], key[1]).free <= l0 / 2);
    const after = read();
    const phiHalf = phi;
    const lap2 = until(() => phi >= phiHalf + 2 * Math.PI) - tHalf;
    // 几何推导的值：速率不变，角动量 m v l，力矩 −T a = −m v² a / l，转一圈的时间是 φ′ = v/(l − aφ) 的积分
    agree(after.speed, speed0, 'p4 速率不变', 1e-4);
    agree(before.L, mKey * speed0 * l0, 'p4 起初的角动量', 1e-4);
    agree(after.L, (mKey * speed0 * l0) / 2, 'p4 缠掉一半后的角动量', 1e-3);
    agree(after.torque, (-mKey * speed0 ** 2 * a) / (l0 / 2), 'p4 拉力的力矩', 1e-2);
    const lap = (l: number) => (2 * Math.PI * (l - Math.PI * a)) / speed0;
    agree(lap1, lap(l0), 'p4 起初转一圈的时间', 1e-3);
    agree(lap2, lap(l0 / 2), 'p4 缠掉一半后转一圈的时间', 1e-3);
    const near = (x: number, y: number, tol: number) => Math.abs(x - y) < tol * y;
    const p4 = chosen([
      near(after.speed / before.speed, 2, 0.05),
      near(after.speed / before.speed, 1, 1e-4),
      near(lap2 / lap1, 0.25, 0.1),
      near(after.L / before.L, 1, 0.05),
      Math.abs(after.torque) > 1e-6 && after.L < 0.99 * before.L,
    ]);
    check(near(lap2 / lap1, 0.5, 0.05), 'p4 转一圈的时间约是原来的一半');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
