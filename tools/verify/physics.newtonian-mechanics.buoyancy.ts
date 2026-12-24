// 独立验算 physics.newtonian-mechanics.buoyancy 的 p1–p4（简单题、中等题）。
// 两套算法：一是阿基米德原理 F = ρgV排；二是把物体当成竖直放着的长方体，用上下表面的压强差算浮力（p1、p2），
// 再列受力平衡、用 bisect 解（p1、p2、p3、p4）。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.buoyancy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const rhoW = 1.0e3;
/** 竖直放着的长方体（底面积 S、高 c），上表面在液面下 h1 处：上下表面压力之差。 */
const boxBuoyancy = (rho: number, S: number, c: number, h1: number, p0 = 1.0e5) => (p0 + rho * g * (h1 + c)) * S - (p0 + rho * g * h1) * S;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.buoyancy',
  notes: {
    p1: '30×(1 − 1/7.2) t；和数值核对：把铁牛当成长方体，用上下表面压力之差求浮力，两只船当成竖直的柱体，绳索不伸长、牛没有离底时吃水不变，由船的受力平衡二分出牛对河底的压力减到零时卸掉的土。',
    p2: '薄片厚 d、坑深 h，水从下面推的压力减去空气从上面压的压力等于重力，二分出 h：d = 1 mm 时 h = 0.2 mm。A 削薄后质量和体积按同一比例变，密度仍是 1200（错）；B 水面以下没有水的地方体积是 (d + h)S，是薄片体积的 1.2 倍（错）；C ρ水(d + h)S = ρ木dS（对）；D d = 0.5 mm 时 h = 0.1 mm，更浅（错）；E 上表面沾湿、没有坑时，上下表面压力之差小于重力（对）。',
    p3: '水里浸入 3/5，木块密度 600；液体里浸入 3/4，液体密度 600/(3/4)；和对木块列「浮力 = 重力」、用 bisect 解液体密度核对。',
    p4: '空气浮力减去氦气的重力：(1.29 − 0.18)×5.0；和列「浮力 = 氦气重力 + mg」、用 bisect 解 m 核对。题目问的是临界值。',
  },
  compute() {
    // p1（t）
    const mOx = 30e3;
    const Vox = mOx / 7.2e3;
    const buoyOx = boxBuoyancy(rhoW, Vox / 1.5, 1.5, 3);
    // 两只船当成底面积 A 的柱体，装土时总质量 M0、绳索刚绷直，吃水 M0/(ρA)；绳索绷着、牛没动，吃水不变
    const M0 = 80e3;
    const A = 100;
    const draft = M0 / (rhoW * A);
    const bottomForce = (removed: number) => {
      const T = rhoW * g * A * draft - (M0 - removed) * g; // 船的平衡：浮力 = 剩下的重力 + 绳索的拉力
      return mOx * g - buoyOx - T; // 河底对牛的支持力
    };
    const p1 = agree(bisect(bottomForce, 0, M0) / 1000, 30 * (1 - 1.0 / 7.2), 'p1 卸掉的土', 1e-9);

    // p2：乌木薄片（密度 1200），底面积 1 cm²
    const rhoE = 1.2e3;
    const S = 1e-4;
    const pAir = 1.0e5;
    const net = (d: number, h: number) => (pAir + rhoW * g * (d + h)) * S - pAir * S - rhoE * g * d * S;
    const pit = (d: number) => bisect((h) => net(d, h), 0, 0.01);
    const d1 = 1e-3;
    const h1 = pit(d1);
    check(Math.abs(h1 - 0.2e-3) < 1e-9, 'p2 厚 1 mm 时坑深 0.2 mm');
    const optA = (rhoE * S * 0.5e-3) / (S * 0.5e-3) < rhoW;
    const optB = Math.abs((d1 + h1) * S - d1 * S) < 1e-12;
    const optC = Math.abs(rhoW * (d1 + h1) * S - rhoE * d1 * S) < 1e-12;
    const optD = pit(0.5e-3) > h1;
    const optE = boxBuoyancy(rhoW, S, d1, 0.05) < rhoE * g * d1 * S;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（kg/m³）
    const rhoWood = rhoW * (1 - 2 / 5);
    const rhoLiqNum = bisect((rl) => rl * g * (1 - 1 / 4) - rhoWood * g, 100, 5000); // 单位体积木块：浮力 = 重力
    const p3 = agree(rhoLiqNum, rhoWood / (3 / 4), 'p3 液体的密度', 1e-12);

    // p4（kg）
    const Vb = 5.0;
    const mNum = bisect((mm) => 1.29 * g * Vb - 0.18 * g * Vb - mm * g, 0, 100);
    const p4 = agree(mNum, (1.29 - 0.18) * Vb, 'p4 最大质量', 1e-12);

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
