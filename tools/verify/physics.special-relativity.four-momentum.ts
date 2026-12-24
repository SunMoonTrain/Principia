// 独立验算 physics.special-relativity.four-momentum 的 p1–p4（简单题、中等题）。
// p1 用两种静质量算精确的动量，和 E/c 核对。p3、p4 的速率不用 u = pc²/E 的式子：对 u 二分，使 γ_u m u 或 γ_u m c² 对上题给的动量、能量，γ_u 取光钟读数比的倒数
// （clockRate，在 S 里追光）；再和能量-动量关系、u = pc²/E 核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.four-momentum.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, boost4ByRadar, boostAlong, check, chosen, clockRate, type Four } from './physics.special-relativity._relativity.ts';

/** γ_u 取光钟读数比的倒数（c = 1）。 */
const gammaOp = (u: number): number => 1 / clockRate(u, 1);

/** 质量 m、动量 p（c = 1 的单位）的质点：对 u 二分使 γ_u m u = p，返回速率。 */
const speedFromMomentum = (m: number, p: number): number => bisect((u) => gammaOp(u) * m * u - p, 0, 0.999999999);

export const verification: Verification = {
  lesson: 'physics.special-relativity.four-momentum',
  notes: {
    p1: '静止时的能量取质子的和铁-56 核的，用 p = √(E² − m²c⁴)/c 算精确的动量，都和 E/c 在 10⁻¹⁵ 以内一致；再除以蚊子的质量。',
    p2: '取 0.6c 的电子和沿 x 轴的光子，扫遍飞船的快度和方向，另用雷达法核对：A 电子的能量从不低于 mc²；B 有一艘船上动量为零、能量是 mc²；C 有一艘船上光子的能量是百分之一；D 光子的 E − pc 恒为零，能量不为零时动量不为零；E 两个同向光子之和的动量总等于能量除以 c。',
    p3: '两种质量各对 u 二分使 γ_u m u = 23 MeV/c，动能是 (γ_u − 1)mc²，分别和 √(p²c² + m²c⁴) − mc² 核对，再相除。另查质子的动能和安德森写的 30 万电子伏特对得上。',
    p4: '对 u 二分使 γ_u m u = 200 MeV/c，再算飞过 10 m 的时间；和 u = pc²/E 核对。',
  },
  compute() {
    // p1（SI）
    const eV = 1.602e-19;
    const cc = 3.0e8;
    const E1 = 3.2e20 * eV;
    const exact = [0.9383e9, 52.1e9].map((rest) => {
      const E0 = rest * eV;
      return (Math.sqrt(E1 - E0) * Math.sqrt(E1 + E0)) / cc;
    });
    for (const q of exact) agree(q, E1 / cc, 'p1：质子、铁核的动量都是 E/c', 1e-15);
    const p1 = agree((exact[0] / 2e-6) * 100, ((3.2e20 * eV) / cc / 2e-6) * 100, 'p1');

    // p2（c = m = 1）
    const electron: Four = [1.25, 0.75, 0, 0];
    const photon: Four = [2, 2, 0, 0];
    const both: Four = [5, 5, 0, 0];
    const mom = (q: Four): number => Math.hypot(q[1], q[2], q[3]);
    let minE = Infinity;
    let photonOk = true;
    let bothOk = true;
    for (let phi = 0; phi <= 6; phi += 0.05) {
      for (let k = 0; k < 24; k++) {
        const n: [number, number, number] = [Math.cos((k * Math.PI) / 12), Math.sin((k * Math.PI) / 12), 0.3];
        minE = Math.min(minE, boostAlong(phi, n, electron)[0]);
        const a = boostAlong(phi, n, photon);
        const b = boostAlong(phi, n, both);
        photonOk &&= a[0] > 0 && Math.abs(a[0] - mom(a)) < 1e-9 * photon[0] * Math.exp(phi);
        bothOk &&= b[0] > 0 && Math.abs(b[0] - mom(b)) < 1e-9 * both[0] * Math.exp(phi);
      }
    }
    check(minE > 1 - 1e-12, 'p2 A：电子的能量不低于 mc²');
    check(photonOk && bothOk, 'p2 D、E：能量不为零时动量不为零');
    const rest = boostAlong(Math.atanh(0.6), [1, 0, 0], electron);
    const B2 = mom(rest) < 1e-12 && Math.abs(rest[0] - 1) < 1e-12;
    const restRadar = boost4ByRadar(0.6, electron);
    check(Math.abs(restRadar[1]) < 1e-9 && Math.abs(restRadar[0] - 1) < 1e-9, 'p2 B：雷达法');
    const phi2 = bisect((phi) => boostAlong(phi, [1, 0, 0], photon)[0] - photon[0] / 100, 0, 10);
    const beta2 = Math.tanh(phi2);
    const C2 = beta2 < 1 && Math.abs(beta2 - 0.9998) < 1e-6;
    agree(boost4ByRadar(beta2, photon)[0], photon[0] / 100, 'p2 C：雷达法', 1e-6);
    const p2 = chosen([minE <= 1e-9, B2, C2, !photonOk, !bothOk]);

    // p3（单位 MeV，c = 1）
    const mp = 938.3;
    const u3 = speedFromMomentum(mp, 23);
    const heavy = agree((gammaOp(u3) - 1) * mp, Math.sqrt(23 * 23 + mp * mp) - mp, 'p3：质子的动能', 1e-7);
    check(Math.abs(heavy - 0.3) < 0.03, 'p3：和安德森写的 30 万电子伏特对得上');
    const ue = speedFromMomentum(0.511, 23);
    const light = agree((gammaOp(ue) - 1) * 0.511, Math.sqrt(23 * 23 + 0.511 * 0.511) - 0.511, 'p3：轻粒子的动能', 1e-7);
    const p3 = light / heavy;

    // p4
    const c = 2.99792458e8;
    const u4 = speedFromMomentum(139.57, 200);
    const E4 = Math.sqrt(200 ** 2 + 139.57 ** 2);
    const p4 = agree(10 / (u4 * c) * 1e9, 10 / ((200 / E4) * c) * 1e9, 'p4');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
