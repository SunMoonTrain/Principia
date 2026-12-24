// 独立验算 physics.oscillations-waves.pendulums 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 T0 = 2π√(l/g)、复摆的等效摆长 I/(md)、T ≈ T0(1 + θ0²/16)；二是直接积分 θ″ = −(g/l) sin θ
// 量周期（pendulumPeriodODE），放便士的摆由能量守恒对四分之一周期积分，半球水的重心和转动惯量用数值积分求，大振幅的精确周期用算术-几何平均。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.pendulums.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate, pendulumPeriod, pendulumPeriodODE } from './physics.oscillations-waves._ow.ts';

const deg = Math.PI / 180;

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.pendulums',
  notes: {
    p1: '钟每天少走 148 秒，摆长不变时周期变为 86400/86252 倍，要改回来摆长乘 (86252/86400)²；和先由积分的周期求出卡宴的 g、再二分卡宴秒摆的摆长核对。另核对短 1.25 线时每天慢约 123 秒。',
    p2: '用积分量周期：A 摆长变短，周期变短（错）；B 左半边摆长减半，来回一次是两种半周期之和，变短（错）；C g 变小，变长（对）；D 减速下降，等效的 g 是 g + a，变短（错）；E 数值积分求半球水的重心在球心下 3R/8，按复摆算周期变长（对；同时核对漏光后回到接近原来的值）。',
    p3: '便士在正中间：等效摆长之比 (1 + m/4M)/(1 + m/2M)，一天快 86400(√(1/比) − 1) = 0.3275 秒；和不用等效摆长的算法核对：两个质点的动能、重力势能之和守恒，由它对四分之一周期积分求周期；并和估计 86400m/(8M) 比；换两种摆长，结果不变。',
    p4: '题目指定按 1 + θ0²/16 估计：n(1 − T1/T2) = 1/2，n = 11.1；和用精确周期（算术-几何平均、直接积分两种）算出的 10.6 比，四舍五入都是 11。',
  },
  compute() {
    const g = 9.8;

    // p1（线）
    const L0 = 440.6;
    const TParis = pendulumPeriodODE(1e-6, L0, g); // g 的单位取什么都行，只看比例
    const slowBy = 2 * 60 + 28;
    const gCay = bisect((x) => 86400 * (TParis / pendulumPeriodODE(1e-6, L0, x)) - (86400 - slowBy), 0.98 * g, g);
    const LCay = bisect((l) => pendulumPeriodODE(1e-6, l, gCay) - TParis, 0.98 * L0, L0);
    const p1 = agree(L0 - LCay, L0 * (1 - ((86400 - slowBy) / 86400) ** 2), 'p1 短多少线', 1e-7);
    check(Math.abs(86400 * (1 - Math.sqrt(1 - 1.25 / L0)) - 123) < 0.5, 'p1 短 1.25 线合每天约 123 秒');

    // p2
    const small = 1e-3;
    const T = (l: number, gg: number) => pendulumPeriodODE(small, l, gg);
    const base = T(1, g);
    const optA = T(0.9, g) > base;
    const optB = (T(1, g) + T(0.5, g)) / 2 > base;
    const optC = T(1, g * 0.999) > base;
    const optD = T(1, g + 1) > base;
    // 半径 R 的薄壳（质量 ms）装水（满时质量 mw），水面在球心下 (R − h) 处；对悬点的 I/(md)
    const eqLen = (frac: number) => {
      const R = 0.05;
      const ms = 0.1;
      const rho = 1000;
      const top = bisect((z) => integrate((u) => Math.PI * (R * R - u * u), -R, z) - (frac * 4 * Math.PI * R ** 3) / 3, -R, R);
      const mz = rho * integrate((u) => Math.PI * (R * R - u * u) * (1 - u), -R, top); // 深度 1 − u
      const Iw = rho * integrate((u) => Math.PI * (R * R - u * u) * (1 - u) ** 2 + (Math.PI * (R * R - u * u) ** 2) / 4, -R, top);
      return (ms * (1 + (2 / 3) * R * R) + Iw) / (ms + mz);
    };
    const optE = T(eqLen(0.5), g) > T(eqLen(1), g);
    check(Math.abs(T(eqLen(1e-6), g) / T(eqLen(1), g) - 1) < 1e-3, 'p2 E 漏光以后差不多回到原样');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（秒）
    const M = 310;
    const mp = 0.0094;
    // 能量守恒：Σ½m(rω)² = Σmgr(cosθ − cosθ0)。取 θ = θ0 sin u，四分之一周期 = ∫ θ0 cos u du/ω，u 由 0 到 π/2。
    // 被积函数延成周期函数是光滑的，中点法收敛极快，也取不到 u = π/2 的 0/0。
    const periodOfMasses = (parts: { m: number; r: number }[]) => {
      const th0 = 1e-3;
      const n = 400;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) * Math.PI) / 2 / n;
        const th = th0 * Math.sin(u);
        const drop = 2 * Math.sin((th0 + th) / 2) * Math.sin((th0 * Math.cos(u) ** 2) / (1 + Math.sin(u)) / 2); // cosθ − cosθ0
        let pe = 0;
        let ke = 0;
        for (const { m, r } of parts) {
          pe += m * g * r * drop;
          ke += 0.5 * m * r * r;
        }
        s += (th0 * Math.cos(u)) / Math.sqrt(pe / ke);
      }
      return (4 * s * Math.PI) / 2 / n;
    };
    const gain = (l: number) => 86400 * (periodOfMasses([{ m: M, r: l }]) / periodOfMasses([{ m: M, r: l }, { m: mp, r: l / 2 }]) - 1);
    check(Math.abs(gain(4) - gain(1.3)) < 1e-6, 'p3 和摆长无关');
    check(Math.abs(gain(4) - (86400 * mp) / (8 * M)) < 1e-4, 'p3 和估计 m/(8M) 一致');
    const p3 = agree(gain(4), 86400 * (Math.sqrt((1 + mp / (2 * M)) / (1 + mp / (4 * M))) - 1), 'p3 一天快多少', 1e-6);

    // p4（次）
    const est = (d: number) => 1 + (d * deg) ** 2 / 16;
    const p4 = 0.5 / (1 - est(5) / est(50));
    const ex = agree(
      0.5 / (1 - pendulumPeriodODE(5 * deg, 1, g) / pendulumPeriodODE(50 * deg, 1, g)),
      0.5 / (1 - pendulumPeriod(5 * deg, 1, g) / pendulumPeriod(50 * deg, 1, g)),
      'p4 精确周期',
      1e-8,
    );
    // 逐次数：软木球第 n 次回到出发点时，铅球落后的来回数第一次超过半个
    let n = 0;
    while (n * (1 - est(5) / est(50)) < 0.5) n += 1e-4;
    agree(n, p4, 'p4 逐步数', 1e-4);
    check(Math.round(p4) === 11 && Math.round(ex) === 11, 'p4 估计和精确周期四舍五入都是 11');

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
