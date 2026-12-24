// 独立验算 physics.electromagnetism.poynting-theorem 的 p1–p4（简单题、中等题）。
// 两套算法：p1 一是只用水平分量 EB/μ₀，二是把竖直分量也放进磁场、对立方体六个面数值积分坡印亭矢量；
// p2 用几个具体的箱子逐条核对；p3 一是两个电场分量之比，二是由导线表面附近的 E、B 叉乘出 S，再沿 S 走一小步量偏了多少；
// p4 一是能量之比开平方，二是数值追踪以速度 S/u 流动的一点。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.poynting-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, agree, check, chosen, cross, dot, integrate2, rk4 } from './physics.electromagnetism._es.ts';

const EPS0 = 8.854e-12;
const MU0_GIVEN = 4 * Math.PI * 1e-7;

export const verification: Verification = {
  lesson: 'physics.electromagnetism.poynting-theorem',
  notes: {
    p1: 'EB/μ₀，向下叉乘向北指向东；和叉乘核对：x 向东、y 向北、z 向上，磁场另加任意的竖直分量，S 仍只有正的 x 分量。净流进：立方体六个面上 S 的通量数值积分，和为零。',
    p2: '每只箱子写成表面各块流出的功率和里面各元件的 ∫J·E dV（负的是供能），先核对两者之和是零（场不变），再挑出净流出 6 W 的。A 挑出来的，−∫J·E 都是 6 W（对）；B 反例：表面分块 [9, −3]（错）；C 只是流进又流出的箱子，净流出总是零，挑不出来（错）；D 场的能量不变（错）；E 里面是手摇圆盘发电机（电流恒定）的箱子也挑得出来（对）。',
    p3: 'E∥/E⊥ × 1 km；和叉乘核对：表面上取一点，E = E⊥ŝ + E∥ẑ，B 绕轴，S = E × B/μ₀，沿 S 走到 z 方向前进 1 m，量径向的位移，再乘 1000。',
    p4: 'R·√(1/64)；和追踪核对：dr/dt = −S/u，S = (r/2)ε₀E dE/dt，u = ε₀E²/2，E ∝ t，从 t = 1 s、r = R 积分到 8 s。',
  },
  compute() {
    // p1
    const S1 = (100 * 3.0e-5) / MU0_GIVEN;
    const E1: V3 = [0, 0, -100];
    const B1: V3 = [0, 3.0e-5, -3.7e-5];
    const Sv = cross(E1, B1).map((x) => x / MU0_GIVEN) as V3;
    check(Math.abs(Sv[1]) < 1e-9 && Math.abs(Sv[2]) < 1e-9 && Sv[0] > 0, 'p1 方向');
    const s1 = agree(Sv[0], S1, 'p1 大小', 1e-12);
    const normals: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    const out = normals.reduce((sum, n) => sum + integrate2(() => dot(Sv, n), 0, 1, 0, 1, 2, 4), 0);
    check(Math.abs(out) < 1e-8, 'p1 净通量');

    // p2：每只箱子记下表面各块流出的功率、里面各元件的 ∫J·E dV
    const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
    const OUT = 6;
    const dU = 0; // 场不随时间变
    const balanced = (b: { wall: number[]; parts: number[] }) => Math.abs(sum(b.wall) + sum(b.parts) + dU) < 1e-12;
    const battery = { source: 'battery', wall: [6], parts: [-6] };
    const crank = { source: 'crank', wall: [9, -3], parts: [-8, 2] };
    // 照选项 C：从箱外的场流进 x，又从导线送出 x，里面的电荷不供能
    const passing = [1, 6, 100].map((x) => ({ source: 'outside', wall: [-x, x], parts: [0] }));
    const boxes = [battery, crank, ...passing];
    check(boxes.every(balanced), 'p2 各例满足坡印亭定理');
    const fits = boxes.filter((b) => Math.abs(sum(b.wall) - OUT) < 1e-12);
    const A = fits.every((b) => Math.abs(-sum(b.parts) - OUT) < 1e-12);
    const B = fits.every((b) => b.wall.every((p) => p > 0));
    const C = fits.some((b) => b.source === 'outside');
    const D = Math.abs(-dU - OUT) < 1e-9;
    const E = fits.some((b) => b.source !== 'battery');
    const p2 = chosen([A, B, C, D, E]);
    check(Math.abs(6 * 26 * 3600 - 5.6e5) < 5e3, 'p2 解答里 26 小时的能量');

    // p3
    const I = 0.5;
    const Epar = (I * 7.5) / 1000;
    const Eperp = 5.0e4;
    const a = 2.25e-3; // 导线半径，比值和它无关
    const Bs = (MU0_GIVEN * I) / (2 * Math.PI * a);
    // 在 (a, 0, 0) 处：ŝ = x̂，绕轴的方向是 ŷ，电流沿 ẑ；接正极的导线，E⊥ 向外
    const S3 = cross([Eperp, 0, Epar], [0, Bs, 0]).map((x) => x / MU0_GIVEN) as V3;
    check(S3[0] < 0 && S3[2] > 0, 'p3 往里、顺着电流');
    const stepT = 1 / S3[2];
    const inward = -S3[0] * stepT; // 前进 1 m 时往里的位移，米
    const p3 = agree(inward * 1000 * 1e6, (Epar / Eperp) * 1e9, 'p3', 1e-12);

    // p4
    const R = 0.1;
    const track = rk4(
      (t, [r]) => {
        const Et = t;
        const S = (EPS0 / 2) * r * Et * 1;
        const u = (EPS0 / 2) * Et * Et;
        return [-S / u];
      },
      [R],
      1,
      8,
      4000,
    );
    const p4 = agree(track[0] * 100, R * Math.sqrt(1 / 64) * 100, 'p4', 1e-8);

    return {
      p1: { type: 'tuple', value: [s1 / 1e3, 0] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
