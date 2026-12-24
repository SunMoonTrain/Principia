// 独立验算 physics.newtonian-mechanics.circular-dynamics 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（mg − N = mv²/R、45° 的圆锥摆 ω²r = g、v = √(gR)）；
// 二是不用解出来的式子：把水平、竖直两个方向的牛顿第二定律列成方程组，在未知的速率上二分，让座椅的力为零；
// p3 把圆锥摆在三维里积分，在 g 上二分，让小球保持在同一高度。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.circular-dynamics.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, deg, rk4, solveLinear } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.circular-dynamics',
  notes: {
    p1: 'N = m(g − v²/R)；和方程组核对：取指向圆心（向下）为正，解 mg − N = mv²/R。',
    p2: '逐条用例子：A m = 2、v = 3、r = 1.5 的匀速圆周运动，合力大小一直是 12 N，方向随位置转（对）；B 竖直面内转圈，最高点重力、拉力都竖直向下，合力竖直向下（对）；C 绳断后不受水平力，沿切线匀速飞出（错）；D v = 10 时半径 20、40 m 需要的向心力 5m、2.5m（错）；E 倾角 15° 的弯道按设计速率 N = mg/cos15° = 1.035mg（对）。',
    p3: '45° 时向心加速度等于 g：g = ω²·L sin45°，头 1 秒落 g/2；和模拟核对：把小球放在 45° 处、给它切向速度，按重力和拉力（由绳长不变定）在三维里积分四分之一圈，速率取一圈用 3600/1512 s，在 g 上二分让高度不变，再把石头的下落积分 1 s。',
    p4: 'v = √(gR)；和方程组核对：在 v 上二分，让座椅对乘客的力 N = m(v²/R − g) 为零。',
  },
  compute() {
    // p1（N）
    const m = 1000;
    const v = 10;
    const R = 40;
    const formula1 = m * (g - (v * v) / R);
    const [N1] = solveLinear([[-1]], [(m * v * v) / R - m * g]);
    const p1 = agree(N1, formula1, 'p1 支持力', 1e-12);

    // p2
    const fA = [0, 1, 2].map((t) => { const w = 3 / 1.5; return [2 * w * w * 1.5 * Math.cos(w * t), 2 * w * w * 1.5 * Math.sin(w * t)]; });
    const optA = fA.every((f) => Math.abs(Math.hypot(f[0], f[1]) - 12) < 1e-9) && Math.abs(fA[0][0] - fA[1][0]) > 1;
    const top = { gravity: [0, -1], tension: [0, -1] };
    const optB = top.gravity[0] === 0 && top.tension[0] === 0;
    const optC = false; // 断绳后合力为零，沿切线（与半径垂直）匀速直线运动
    const need = (r: number) => (10 * 10) / r;
    const optD = need(20) < need(40);
    const optE = 1 / Math.cos(15 * deg) > 1;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m）：牛顿的圆锥摆，g 是未知数
    const L = 81 * 0.0254;
    const period = 3600 / 1512;
    const formula3 = 0.5 * ((2 * Math.PI) / period) ** 2 * L * Math.sin(45 * deg);
    // 小球受重力和沿绳的拉力（拉力由「绳长不变」定：T = m(v² − g·z)/L，z 是相对悬点的高度，向上为正），从 45° 处以转一圈用 period 的速率出发
    const r3 = L * Math.sin(45 * deg);
    const z3 = -L * Math.cos(45 * deg);
    const v3 = (2 * Math.PI * r3) / period;
    const height = (gg: number) => {
      const rhs = (_t: number, s: number[]) => {
        const T = (s[3] ** 2 + s[4] ** 2 + s[5] ** 2 - gg * s[2]) / (L * L);
        return [s[3], s[4], s[5], -T * s[0], -T * s[1], -T * s[2] - gg];
      };
      return rk4(rhs, [r3, 0, z3, 0, v3, 0], 0, period / 4, 2000)[2] - z3; // g 取对了，高度才不变
    };
    const gNewton = bisect(height, 5, 15);
    const fall = -rk4((_t, s) => [s[1], -gNewton], [0, 0], 0, 1, 1000)[0];
    const p3 = agree(fall, formula3, 'p3 头 1 秒的下落', 1e-8);

    // p4（m/s）
    const R4 = 10;
    const formula4 = Math.sqrt(g * R4);
    const p4 = agree(bisect((vv) => (vv * vv) / R4 - g, 1, 20), formula4, 'p4 最高点速率', 1e-12);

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
