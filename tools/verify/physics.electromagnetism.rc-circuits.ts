// 独立验算 physics.electromagnetism.rc-circuits 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的指数解 q = q₀e^{−t/RC}、充电 Δφ = ℰ(1 − e^{−t/RC})、戴维南等效；
// 二是不用指数解：按基尔霍夫定律写出电容器电荷（或电势差）的微分方程，用四阶龙格-库塔法积分，二分出到达某个值的时刻。
// 时间常数按定义取：放电到初值的 1/e、充电到终值的 1 − 1/e 所用的时间。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.rc-circuits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, rk4, rk4Until } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.rc-circuits',
  notes: {
    p1: 'R、C 都和长度成正比，6·6 = 36；铜的用量 36·6 = 216。和按几何尺寸算核对：R = ρL/(πa²)，C = 2πεL/ln(b/a)，短缆取 a = 1 mm、b = 4 mm，龙格-库塔法积分放电得两根缆的时间常数之比；再二分出使两者一样快的放大倍数，算铜的体积之比。',
    p2: '能量和 q² 成正比，e^{−4}；和龙格-库塔法积分放电 2RC 的时间、算 (q/q₀)² 核对。',
    p3: 'ℰ = (4r − 2)/(r − 1)，r = 2^{10/9}；和龙格-库塔法核对：由 ℰ = 6 时从 2 V 充到 4 V 用 1 s 定出 RC，再二分出使间隔为 60/54 s 的 ℰ。',
    p4: '戴维南等效：τ = (R₁R₂/(R₁ + R₂))C，终值 ℰR₂/(R₁ + R₂)；和龙格-库塔法积分 C dφ/dt = (ℰ − φ)/R₁ − φ/R₂ 核对：积 40 倍预估时间读终值，再二分出到终值 1 − 1/e 的时刻。',
  },
  compute() {
    // p1
    // 铜的电阻率、古塔胶的相对介电常量取寻常的值，只看比值
    const cable = (L: number, scale: number) => {
      const a = 1e-3 * scale;
      const b = 4e-3 * scale;
      const R = (1.7e-8 * L) / (Math.PI * a * a);
      const C = (2 * Math.PI * 3 * 8.854e-12 * L) / Math.log(b / a);
      const guess = R * C;
      const hit = rk4Until((_t, y) => [-y[0] / (R * C)], [1], 0, guess / 5000, 1e6, (_t, y) => Math.exp(-1) - y[0]);
      return { tau: hit.t, copper: Math.PI * a * a * L };
    };
    const short = cable(5e5, 1);
    const slow = agree(cable(3e6, 1).tau / short.tau, 36, 'p1 时间常数之比', 1e-8);
    const thick = bisect((s) => cable(3e6, s).tau / short.tau - 1, 1, 20);
    const copper = agree(cable(3e6, thick).copper / short.copper, 216, 'p1 铜的用量之比', 1e-7);
    const p1 = [Math.round(slow), Math.round(copper)];

    // p2（取 RC = 1）
    const q2 = rk4((_t, y) => [-y[0]], [1], 0, 2, 20000)[0];
    const p2 = agree(q2 * q2, Math.exp(-4), 'p2', 1e-9);

    // p3
    // 取 RC = 1，间隔都以新电池时的间隔为单位
    const gap = (E: number) => rk4Until((_t, y) => [E - y[0]], [2], 0, 1e-3, 1e6, (_t, y) => y[0] - 4).t;
    const fresh = gap(6);
    const numeric3 = bisect((E) => gap(E) / fresh - 60 / 54, 4.5, 6);
    const r3 = 2 ** (10 / 9);
    const p3 = agree(numeric3, (4 * r3 - 2) / (r3 - 1), 'p3', 1e-9);

    // p4
    const emf = 12;
    const Ra = 10e3;
    const Rb = 10e3;
    const C4 = 10e-6;
    const rhs4 = (_t: number, y: number[]) => [((emf - y[0]) / Ra - y[0] / Rb) / C4];
    const guess = Ra * C4;
    const vEnd = rk4(rhs4, [0], 0, 40 * guess, 400000)[0];
    const hit4 = rk4Until(rhs4, [0], 0, guess / 20000, 1e7, (_t, y) => y[0] - (1 - Math.exp(-1)) * vEnd);
    const tau4 = agree(hit4.t, ((Ra * Rb) / (Ra + Rb)) * C4, 'p4 时间常数', 1e-9);
    const v4 = agree(vEnd, (emf * Rb) / (Ra + Rb), 'p4 终值', 1e-9);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [tau4, v4] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
