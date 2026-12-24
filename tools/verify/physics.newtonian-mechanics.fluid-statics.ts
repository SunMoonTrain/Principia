// 独立验算 physics.newtonian-mechanics.fluid-statics 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 p = p0 + ρgh；二是从 dp/dz = −ρg 出发数值积分（p1、p4），
// 或者在同一水平面上两边的压强相等、用数值积分出的液柱压强（p3）。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.fluid-statics.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
/** 从液面往下积 dp/dz = −ρ(z)g，得到深 h 处的压强。 */
const pressureAt = (p0: number, rho: (depth: number) => number, h: number) => p0 + integrate((d) => rho(d) * g, 0, h);

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.fluid-statics',
  notes: {
    p1: '1.30 + 0.120×13.6/1.05 m；和数值核对：由 120 mm 水银柱得心脏处的压强，沿血管往下积 dp/dz = −ρg 到脚背（约 213 mm 水银柱），再二分出管里的血面高度，使从血面往下积到脚背的压强和它相等。常见错法（从脚背往上数 1.55 m）是 1.65 m，容差分得开。',
    p2: '要用的力 = 从海面往下积 dp/dz = −ρg 得到的洞口压强减去大气压，乘截面积：A 1.96 N，和 200 g 的重力一样（对）；B 大气压两边都有，抵消，不用多出 10 N（错）；C 洞是 100 cm² 时要 196 N，不是原来那么大（错）；D 把手掌分成小格，只有洞口里的格子受水压，合起来还是 1.96 N，不是 100 倍（错）；E 涨潮后原来的洞在 4 m 深处，力变为 2 倍（对）。',
    p3: '分界面所在的水平面上两边压强相等：ρ水·g·h水 = ρ油·g·0.12，h水 = 9.6 cm，高度差 12 − 9.6；和用 bisect 解「左管水柱在分界面上产生的压强等于油柱的」核对。',
    p4: '桶盖处的压强增加 ρg·10 m，乘桶盖面积 0.20 m²；和数值积分管里 10 m 水柱产生的压强核对。按桶盖面积 0.20 m² 算，没有扣去细管开口的 1.0 cm²（扣了是 19590 N，差 0.05%，在三位有效数字以内）。',
  },
  compute() {
    // p1（m）：心脏 → 脚背 → 管里的血面
    const p0 = 1.0e5;
    const rhoW = 1.0e3;
    const blood = () => 1.05e3;
    const zFoot = 0.1;
    const zHeart = 1.3;
    const pHeart = pressureAt(p0, () => 13.6e3, 0.12);
    const pFoot = pressureAt(pHeart, blood, zHeart - zFoot);
    check(Math.abs((pFoot - p0) / (13.6e3 * g) - 0.2126) < 1e-4, 'p1 脚背处约 213 mm 水银柱');
    const zTop = bisect((z) => pressureAt(p0, blood, z - zFoot) - pFoot, zFoot, 10);
    const p1 = agree(zTop, zHeart + (0.12 * 13.6) / 1.05, 'p1 血面离地的高度', 1e-9);

    // p2：手指堵洞。洞口的压强由数值积分得到，身体别处受大气压
    const push = (h: number, S: number) => (pressureAt(p0, () => rhoW, h) - p0) * S;
    const S0 = 1.0e-4;
    const F0 = push(2.0, S0);
    check(Math.abs(F0 - 1.96) < 1e-9, 'p2 A 约 2 N');
    check(Math.abs(push(2.0, 100e-4) - 196) < 1e-6, 'p2 C 面积 100 倍时 196 N');
    const optA = Math.abs(F0 - 0.2 * g) < 1e-9;
    const optB = Math.abs(F0 - (rhoW * g * 2.0 * S0 + p0 * S0)) < 1e-9;
    const optC = Math.abs(push(2.0, 100e-4) - F0) < 1e-9;
    // D：10 cm 见方的手掌盖住 1 cm 见方的洞，1 mm 一格，只有落在洞口里的格子受水压
    let palm = 0;
    for (let i = 0; i < 100; i++) {
      for (let j = 0; j < 100; j++) {
        if (i >= 45 && i < 55 && j >= 45 && j < 55) palm += push(2.0, 1e-6);
      }
    }
    const optD = Math.abs(palm - 100 * F0) < 1e-6;
    const optE = Math.abs(push(4.0, S0) - 2 * F0) < 1e-9;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（cm）：U 形管
    const rhoOil = 0.8e3;
    const hOil = 0.12;
    const pOil = integrate(() => rhoOil * g, 0, hOil);
    const hWaterNum = bisect((hw) => integrate(() => rhoW * g, 0, hw) - pOil, 0, 1);
    const p3 = agree((hOil - hWaterNum) * 100, (hOil - (rhoOil / rhoW) * hOil) * 100, 'p3 液面高度差', 1e-9);

    // p4（N）：帕斯卡裂桶
    const lid = 0.2;
    const dpNum = integrate(() => rhoW * g, 0, 10);
    const p4 = agree(dpNum * lid, rhoW * g * 10 * lid, 'p4 桶盖受的压力增加', 1e-12);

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
