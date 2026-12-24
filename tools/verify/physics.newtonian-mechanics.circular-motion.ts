// 独立验算 physics.newtonian-mechanics.circular-motion 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（a = ω²r，a_t = rα，a_n = v²/r）；
// 二是不用这些式子：写出位置 r(cosθ(t), sinθ(t))，对时间数值求导两次得到速度、加速度矢量，直接量大小和夹角；
// p3 在时间上二分出加速度和速度成 45° 的时刻。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.circular-motion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, deg } from './physics.newtonian-mechanics._nm.ts';

/** 半径 R、转角 θ(t) 的圆周运动：返回 t 时刻的速度、加速度矢量（中心差分）。 */
function kin(R: number, theta: (t: number) => number, t: number, h = 1e-4) {
  const p = (s: number) => [R * Math.cos(theta(s)), R * Math.sin(theta(s))];
  const [a, b, c] = [p(t - h), p(t), p(t + h)];
  const v = [(c[0] - a[0]) / (2 * h), (c[1] - a[1]) / (2 * h)];
  const acc = [(c[0] - 2 * b[0] + a[0]) / (h * h), (c[1] - 2 * b[1] + a[1]) / (h * h)];
  return { v, a: acc, r: b };
}
const angle = (u: number[], w: number[]) => Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1]))) / deg;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.circular-motion',
  notes: {
    p1: 'r = a/ω²，ω = 2π/T；和数值核对：芯片每 2.0 s 绕一圈，对位置数值求导两次量加速度，二分出它等于 0.60 m/s² 的半径。',
    p2: '沿半径 2 的圆，火车在最低点、圆心在正上方，对几种「往左、往右」×「增速、减速」数值求导：加速度指向左上方的只有朝左增速、朝右减速两种（A、C 错，B 对）；由 a、偏角 β 算 √(ar cosβ)，和直接量出的速率一致（D 对）；切向减速从 1 到 1000 m/s² 试，指向圆心的分量都不小于零（E 错）。',
    p3: 'α²t² = α，t = 1/√α；和数值核对：θ = αt²/2，二分出加速度和速度夹角为 45° 的时刻。',
    p4: 'v = 100(3/4)^¼；和数值核对：取几组半径，上限 A 由 100 km/h 匀速时数值求导量出，再加上 −A/2 的切向加速度，二分出合加速度的大小等于 A 的速率。',
  },
  compute() {
    // p1（cm）
    const formula1 = (100 * 0.6) / ((2 * Math.PI) / 2) ** 2;
    const acc1 = (r: number) => { const k = kin(r, (t) => (2 * Math.PI * t) / 2, 0.3, 1e-3); return Math.hypot(k.a[0], k.a[1]); };
    const p1 = agree(100 * bisect((r) => acc1(r) - 0.6, 0.001, 1), formula1, 'p1 芯片离中心的距离', 1e-5);

    // p2
    // 火车在圆的最低点 (0, −2)，θ(0) = −π/2；dir = 1 朝右（逆时针）、−1 朝左；at 是速率的变化率
    const R2 = 2;
    const train = (dir: number, v: number, at: number) => kin(R2, (t) => -Math.PI / 2 + (dir * (v * t + (at * t * t) / 2)) / R2, 0, 1e-4);
    const upLeft: { dir: number; at: number }[] = [];
    for (const dir of [1, -1]) for (const at of [-2, 0, 2]) {
      const k = train(dir, 1.5, at);
      if (k.a[1] > 1e-3 && k.a[0] < -1e-3) upLeft.push({ dir, at });
    }
    check(upLeft.length === 2, '指向左上方的有两种');
    const optA = upLeft.every((u) => u.at > 0);
    const optB = upLeft.every((u) => u.at !== 0);
    const optC = upLeft.filter((u) => u.dir > 0).every((u) => u.at > 0);
    const optD = upLeft.every((u) => {
      const k = train(u.dir, 1.5, u.at);
      const beta = angle(k.a, [-k.r[0], -k.r[1]]) * deg;
      return Math.abs(Math.sqrt(Math.hypot(k.a[0], k.a[1]) * R2 * Math.cos(beta)) - Math.hypot(k.v[0], k.v[1])) < 1e-4;
    });
    const optE = [1, 10, 100, 1000].some((at) => { const k = train(1, 1.5, -at); return k.a[1] < -1e-3; });
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（s）
    const alpha = 2;
    const formula3 = 1 / Math.sqrt(alpha);
    const ang3 = (t: number) => { const k = kin(1, (s) => (alpha * s * s) / 2, t); return angle(k.a, k.v); };
    const p3 = agree(bisect((t) => ang3(t) - 45, 0.2, 2), formula3, 'p3 时间', 1e-5);

    // p4（km/h）
    const formula4 = 100 * (3 / 4) ** 0.25;
    const size = (r: number, v: number, at: number) => { const k = kin(r, (t) => (v * t + (at * t * t) / 2) / r, 0, 1e-3); return Math.hypot(k.a[0], k.a[1]); };
    const best = [40, 150, 600].map((r) => {
      const A = size(r, 100 / 3.6, 0);
      return 3.6 * bisect((v) => size(r, v, -A / 2) - A, 5, 40);
    });
    check(Math.max(...best) - Math.min(...best) < 1e-3, 'p4 和半径无关');
    const p4 = agree(best[1], formula4, 'p4 过弯的速率', 1e-5);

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
