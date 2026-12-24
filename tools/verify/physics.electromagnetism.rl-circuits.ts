// 独立验算 physics.electromagnetism.rl-circuits 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的指数解（时间常数 L/R、I = (ℰ/R)(1 − e^{−Rt/L})、戴维南等效）；
// 二是不用指数解：按基尔霍夫定律写出线圈电流的微分方程，用四阶龙格-库塔法积分，二分出到达某个值的时刻。
// 时间常数按定义取：衰减到 1/e、增长到终值的 1 − 1/e 所用的时间。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.rl-circuits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, rk4, rk4Until } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.rl-circuits',
  notes: {
    p1: '反应时间 = (L/R) ln 10，逐条把 L、R 的倍数代进去；和龙格-库塔法积分 L dI/dt = ℰ − IR、二分出 I 到自己终值 90% 的时刻核对，看是不是原来的一半。B 的 L、R 由匝数、线长、截面积算出。',
    p2: 'τ = L/R，R = V/I₀，t = τ ln 100；和扫描核对：对一串 R 用龙格-库塔法积分 L dI/dt = −IR 到 I₀/100，只留电势差始终不超过 1800 V 的，取最短的时间。',
    p3: '戴维南等效：τ = L/(R₁R₂/(R₁ + R₂))，终值 ℰ/R₁（线圈把 R₂ 短路）；和龙格-库塔法积分核对：节点电势 φ = (ℰ/R₁ − I_L)/(1/R₁ + 1/R₂)，L dI_L/dt = φ，积到 60 倍时间读终值，再二分出到终值 1 − 1/e 的时刻。',
    p4: '能量 ∝ I²，t = (L/2R) ln 10；和龙格-库塔法积分 L dI/dt = −IR、二分出 I² 降到 I₀² 的 10% 的时刻核对。',
  },
  compute() {
    // p1：[电动势, 自感, 电阻] 各是原来的几倍；自感按匝数平方，电阻按 线长 / 截面积
    const coil = (turns: number, area: number) => ({ L: turns * turns, R: turns / area });
    const time90 = (emf: number, L: number, R: number) =>
      rk4Until((_t, y) => [(emf - y[0] * R) / L], [0], 0, 1e-5, 1e7, (_t, y) => y[0] - (0.9 * emf) / R).t;
    const thin = coil(2, 0.5); // 同一个线轴：截面积一半，匝数 2 倍
    const half = coil(0.5, 1);
    const cases: [number, number, number][] = [
      [2, 1, 1],
      [1, thin.L, thin.R],
      [1, 2, 2],
      [1, half.L, half.R],
      [1, 1, 2],
    ];
    const t0 = time90(1, 1, 1);
    const p1 = chosen(
      cases.map(([e, L, R], i) => {
        const ratio = agree(time90(e, L, R) / t0, L / R, `p1 选项 ${i + 1}`, 1e-8);
        return Math.abs(ratio - 0.5) < 1e-6;
      }),
    );

    // p2
    const Lm = 15.4;
    const Im = 11850;
    const Vmax = 1800;
    let best = Infinity;
    for (let k = 1; k <= 400; k++) {
      const R = (k / 200) * (Vmax / Im); // 到允许值的 2 倍
      if (Im * R > Vmax * (1 + 1e-12)) continue; // 电流单调下降，电势差一开始最大
      const hit = rk4Until((_t, y) => [(-y[0] * R) / Lm], [Im], 0, 0.05 * (Lm / R), 1e6, (_t, y) => Im / 100 - y[0]);
      best = Math.min(best, hit.t);
    }
    const p2 = agree(best / 60, ((Lm * Im) / Vmax) * Math.log(100) / 60, 'p2', 1e-6);

    // p7（思考题，只核对数）：r + R 的上限，十次断开后的电流，极限
    const Rmax = (20 * Math.log(5)) / 0.06 - 200;
    check(Math.abs(Rmax - 336) < 1, 'p7 R 的上限');
    let x = 1;
    let yOff = 1;
    for (let k = 0; k < 10; k++) {
      yOff = rk4((_t, y) => [-y[0] / 0.1], [x], 0, 0.06, 600)[0];
      x = rk4((_t, y) => [(1 - y[0]) / 0.1], [yOff], 0, 0.04, 400)[0];
      check(yOff > 0.2, 'p7 第 ' + (k + 1) + ' 下撑得住');
    }
    check(Math.abs(yOff - 0.286) < 5e-4, 'p7 极限');

    // p3
    const e3 = 12;
    const Ra = 4.0;
    const Rb = 12;
    const L3 = 2.0;
    const rhs3 = (_t: number, y: number[]) => [(e3 / Ra - y[0]) / (1 / Ra + 1 / Rb) / L3];
    const Rth = (Ra * Rb) / (Ra + Rb);
    const Iend = rk4(rhs3, [0], 0, 60 * (L3 / Rth), 600000)[0];
    const hit3 = rk4Until(rhs3, [0], 0, 1e-5, 1e8, (_t, y) => y[0] - (1 - Math.exp(-1)) * Iend);
    const tau3 = agree(hit3.t, L3 / Rth, 'p3 时间常数', 1e-8);
    const fin3 = agree(Iend, e3 / Ra, 'p3 终值', 1e-10);

    // p4
    const L4 = 0.8;
    const R4 = 5.0;
    const hit4 = rk4Until((_t, y) => [(-y[0] * R4) / L4], [2.0], 0, 1e-6, 1e8, (_t, y) => 0.1 * 4.0 - y[0] * y[0]);
    const p4 = agree(hit4.t, (L4 / (2 * R4)) * Math.log(10), 'p4', 1e-9);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: [tau3, fin3] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
