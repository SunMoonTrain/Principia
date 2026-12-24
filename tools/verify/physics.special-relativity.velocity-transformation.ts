// 独立验算 physics.special-relativity.velocity-transformation 的 p1–p4（简单题、中等题）。
// 速度在另一个惯性系里的值用两种算法：一是速度变换的公式；二是 _relativity.ts 的 radarVelocity：
// 取质点世界线上的两个事件，用雷达法（只用光信号和爱因斯坦对钟）换成另一个惯性系的坐标再相除。
// 已知的是相对运动参考系的速度时，按相对性原理把那个参考系当成「静止」、另一个以 −v 运动来算。
// 单独运行：npx tsx tools/verify/physics.special-relativity.velocity-transformation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, composeVelocity, radarVelocity, transformVelocity } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.velocity-transformation',
  notes: {
    p1: '对拦截弹相对警船的速度二分，用雷达法换到地面，使它正好等于劫匪的 0.99c；和 (u − v)/(1 − uv/c²) 核对。另核对 0.3c 的那一枚在地面上约 0.989c，追不上。',
    p2: 'A：雷达法合成两个垂直的 0.8c，速率约 0.933c；B：取一批方向各异的速度对，把一方的方向转到 x 轴上，用雷达法求另一方的速率，对调以后相等；C：月地距离 384400 km，光斑到光速要每秒转约 0.78 弧度，也就是约 45°，手能做到；D：先东后北、先北后东，雷达法得到的速率相等、方向不同；E：地面系里粒子约 0.966c，光每秒只甩开约 0.034 光秒。',
    p3: '在 S′ 里粒子以 (0, 0.5c) 运动、S 以 −0.6c 运动，雷达法换到 S，求速率；和公式 u_x = v、u_y = u′_y/γ 核对。',
    p4: '一是用大整数精确算 c(c − v)²/(c² + v²)；二是用快度：对面质子的快度是单个质子的 2 倍，1 − tanh X = 2/(e^{2X} + 1)。',
  },
  compute() {
    // p1（c = 1）
    const onGround = (w: number): number => radarVelocity(-0.98, 1, w)[0];
    const p1 = agree(bisect((w) => onGround(w) - 0.99, 0, 0.9), transformVelocity(0.99, 0, 0.98)[0], 'p1', 1e-6);
    check(onGround(0.3) < 0.99 && Math.abs(onGround(0.3) - 0.989) < 5e-4, 'p1 0.3c 的拦截弹');

    // p2
    const eastNorth = radarVelocity(-0.6, 1, 0, 0.6);
    const [fx, fy] = transformVelocity(0, 0.6, -0.6);
    agree(eastNorth[0], fx, 'p2 D');
    agree(eastNorth[1], fy, 'p2 D');
    const perp = radarVelocity(-0.8, 1, 0, 0.8);
    agree(Math.hypot(...perp), Math.hypot(0.8, 0.48), 'p2 A');
    const A2 = Math.hypot(...perp) > 1;
    /** a 量到的 b 的速率：把 a 的方向转到 x 轴上，再用雷达法。 */
    const seen = (a: [number, number], b: [number, number]): number => {
      const s = Math.hypot(...a);
      const along = (a[0] * b[0] + a[1] * b[1]) / s;
      const across = (a[0] * b[1] - a[1] * b[0]) / s;
      return Math.hypot(...radarVelocity(s, 1, along, across));
    };
    let B2 = true;
    for (const s of [0.2, 0.5, 0.9]) {
      for (const w of [0.3, 0.7, 0.95]) {
        for (let k = 0; k < 12; k++) {
          const a: [number, number] = [s * Math.cos(1), s * Math.sin(1)];
          const b: [number, number] = [w * Math.cos(1 + k / 2), w * Math.sin(1 + k / 2)];
          if (Math.abs(seen(a, b) - seen(b, a)) > 1e-7) B2 = false;
        }
      }
    }
    const C2 = 299792 / 384400 < Math.PI / 2;
    // 先北后东：把东、北两个分量对调
    const northEast: [number, number] = [eastNorth[1], eastNorth[0]];
    agree(Math.hypot(...eastNorth), Math.hypot(...northEast), 'p2 D 速率');
    const D2 = Math.abs(eastNorth[0] - northEast[0]) < 1e-9;
    const slow = 1 - agree(radarVelocity(-0.5, 1, 0.9)[0], composeVelocity(0.9, 0.5), 'p2 E');
    check(Math.abs(slow - 0.0345) < 1e-4, 'p2 E');
    const E2 = Math.abs(slow - 0.1) < 1e-9;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const [ux3, uy3] = radarVelocity(-0.6, 1, 0, 0.5);
    const [fx3, fy3] = transformVelocity(0, 0.5, -0.6);
    const p3 = agree(Math.hypot(ux3, uy3), Math.hypot(fx3, fy3), 'p3');

    // p4（m/s，结果用 nm/s）
    const cc = 300000000n;
    const vv = cc - 3n;
    const scaled = (cc * (cc - vv) ** 2n * 10n ** 21n) / (cc * cc + vv * vv);
    const exact4 = Number(scaled) / 1e12;
    const ratio = Number(cc + vv) / Number(cc - vv);
    const byRapidity = (2 / (ratio * ratio + 1)) * 3e8 * 1e9;
    const p4 = agree(exact4, byRapidity, 'p4', 1e-6);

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
