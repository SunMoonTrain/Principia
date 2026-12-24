// 独立验算 physics.oscillations-waves.wave-equation 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 v = √(T/μ)、f(x ∓ vt) 是行波；二是不用波速公式，把弦细分成一串小球、对每个小球列牛顿
// 第二定律，用斯图姆序列求最低简正频率再外推到连续极限，直接比频率；转动的链子用差分直接核对牛顿第二定律；函数是否满足波动方程用中心差分
// 直接算 y_tt − 4y_xx；波形移动的速度由两个时刻同一个零点的位置差量出。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.wave-equation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, stringLowestOmega, waveResidual } from './physics.oscillations-waves._ow.ts';

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.wave-equation',
  notes: {
    p1: '频率之比是 √(12/6)，差八度要挂 6 × 4 = 24 份；和细分的链比：同一根弦挂 6 份、12 份，各外推出最低频率相除；再二分所挂的重量，使最低频率正好是挂 6 份的 2 倍。',
    p2: '在 5 个点上用中心差分算 y_tt − 4y_xx，和 y_tt 的大小比：A sin(x − 2t) 为零（对）；B e^{−(x−t)²} 是波速 1 的行波，不为零（错）；C x² − 4t² 处处是 −8 − 8 = −16（错）；D cos(3x + 6t) = cos 3(x + 2t) 为零（对）；E (x + 2t)³ 为零（对）。',
    p3: 'T = μu²，波速等于链子的速率，两个小包相对地面是 2u、0，每秒 12、0 圈；和下面两样核对：一、链子沿一条任意弯的闭曲线以速率 u 流动、曲线不动时，数值算每一点的加速度，正好等于 u² d(切向)/ds，张力取 μu² 时处处满足牛顿第二定律，所以任何弯都可以停住；二、以速率 u 流动的链子的横向方程 (∂t + u∂x)²y = u²y_xx，用差分检验只有以 2u 和 0 平移的形状满足。',
    p4: '最大横向速率 Aω = 2 m/s，波速 ω/k = 20 m/s，比值 Ak = 0.1；和数值求 |y_t| 的最大值（黄金分割）、由 t = 0 和 t = 0.001 s 时同一个零点的位置差量波速核对。',
  },
  compute() {
    // p1：频率之比、差八度要挂的份数
    const w0 = 6;
    const om = (w: number) => stringLowestOmega(w * 10, 0.002, 0.7);
    const ratio = agree(om(12) / om(w0), Math.sqrt(12 / w0), 'p1 频率之比', 1e-9);
    const octave = agree(bisect((w) => om(w) / om(w0) - 2, 10, 60), w0 * 4, 'p1 高八度要挂的份数', 1e-8);

    // p2
    const fs = [(x: number, t: number) => Math.sin(x - 2 * t), (x: number, t: number) => Math.exp(-((x - t) ** 2)), (x: number, t: number) => x * x - 4 * t * t, (x: number, t: number) => Math.cos(3 * x + 6 * t), (x: number, t: number) => (x + 2 * t) ** 3];
    const pts = [[0.3, 0.1], [-0.7, 0.4], [1.2, -0.3], [0.05, 0.9], [-1.5, -0.6]];
    const rel = fs.map((u) => Math.max(...pts.map(([x, t]) => Math.abs(waveResidual(u, 2, x, t)) / (Math.abs((u(x, t + 1e-3) - 2 * u(x, t) + u(x, t - 1e-3)) / 1e-6) + 1))));
    check(rel.every((r) => r < 1e-5 || r > 0.1), 'p2 每个函数都判得清楚');
    check(Math.abs(waveResidual(fs[2], 2, 0.3, 0.1) + 16) < 1e-6, 'p2 C 的 y_tt − 4y_xx 是 −16');
    const p2 = chosen(rel.map((r) => r < 1e-5));

    // p3：每秒圈数（快、慢）
    const turns = 6;
    const R = 0.5;
    const u = 2 * Math.PI * R * turns;
    // 一、任意弯的闭曲线 r(q)，链子以速率 u 沿它流动，曲线本身不动。加速度用位置对时间的差分算，合力用切向量的差分算。
    const curve = (q: number) => {
      const rho = R * (1 + 0.1 * Math.cos(3 * q) + 0.05 * Math.sin(7 * q));
      return [rho * Math.cos(q), rho * Math.sin(q)];
    };
    const speedQ = (q: number) => Math.hypot(...curve(q + 1e-6).map((c, i) => (c - curve(q - 1e-6)[i]) / 2e-6));
    const flow = (q: number, t: number) => {
      let x = q;
      const n = 20;
      for (let i = 0; i < n; i++) {
        const h = t / n;
        const k1 = u / speedQ(x);
        x += h * (u / speedQ(x + (h * k1) / 2));
      }
      return x;
    };
    const tangent = (q: number) => {
      const s = speedQ(q);
      return curve(q + 1e-6).map((c, i) => (c - curve(q - 1e-6)[i]) / 2e-6 / s);
    };
    for (const q of [0.3, 1.1, 2.9, 4.4, 5.8]) {
      const dt = 1e-5;
      const [a, b, c] = [flow(q, -dt), q, flow(q, dt)].map(curve);
      const acc = a.map((ai, i) => (ai - 2 * b[i] + c[i]) / dt ** 2);
      const dq = 1e-3;
      const force = tangent(q + dq).map((ti, i) => (u * u * (ti - tangent(q - dq)[i])) / (2 * dq * speedQ(q)));
      check(Math.hypot(acc[0] - force[0], acc[1] - force[1]) < 1e-3 * Math.hypot(...acc), 'p3 张力取 μu² 时，停住不动的弯满足牛顿第二定律');
    }
    // 二、流动的链子：(∂t + u∂x)²y − u²y_xx，形状 f(x − ct)
    const residual = (c: number) => {
      const y = (x: number, t: number) => Math.exp(-((x - c * t) ** 2));
      const h = 1e-3;
      const x = 0.4;
      const along = (y(x + u * h, h) - 2 * y(x, 0) + y(x - u * h, -h)) / h ** 2;
      const yxx = (y(x + h, 0) - 2 * y(x, 0) + y(x - h, 0)) / h ** 2;
      return (along - u * u * yxx) / (u * u);
    };
    check(Math.abs(residual(2 * u)) < 1e-2 && Math.abs(residual(0)) < 1e-2, 'p3 以 2u 和 0 平移的形状满足');
    check([0.5, 1, 1.5, -1].every((c) => Math.abs(residual(c * u)) > 0.1), 'p3 别的速度不满足');
    const p3 = [2 * u, 0].map((c) => c / (2 * Math.PI * R)).map((n) => Math.round(n * 1e9) / 1e9);

    // p4
    const y = (x: number, t: number) => 0.02 * Math.sin(5 * x - 100 * t);
    const yt = (t: number) => Math.abs((y(0.4, t + 1e-6) - y(0.4, t - 1e-6)) / 2e-6);
    const vmaxNum = yt(argmax(yt, 0.01, 0.03)); // x = 0.4 处 |y_t| 在 t = 0.02 s 附近的峰
    check(Array.from({ length: 2000 }, (_, i) => yt((i * 2 * Math.PI) / 100 / 2000)).every((s) => s <= vmaxNum * (1 + 1e-9)), 'p4 那个峰是一个周期里的最大值');
    const z0 = bisect((x) => y(x, 0), -0.1, 0.1);
    const z1 = bisect((x) => y(x, 0.001), -0.1, 0.12);
    const vNum = (z1 - z0) / 0.001;
    check(Math.abs(vNum - 20) < 1e-9, 'p4 零点移动的速度是 20 m/s');
    const p4 = agree(vmaxNum / vNum, 0.02 * 5, 'p4 最大横向速率与波速之比', 1e-6);

    return {
      p1: { type: 'tuple', value: [ratio, octave] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
