// 独立验算 physics.newtonian-mechanics.accelerating-frames 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的做法：在加速的参考系里加上惯性力 −ma₀，列平衡方程；二是不用惯性力：
// 换到地面这个惯性系里，用牛顿第二定律列方程组直接解各个力（线性方程组），p4 在地面上把小球和车厢的运动
// 分别积分到小球落地。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.accelerating-frames.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, deg, rk4Until, solveLinear } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

/** 地面上看：物体以水平加速度 a（向前为正）运动，除重力以外还受多大的力；返回向前、向上的分量。 */
const realForce = (m: number, a: number) => solveLinear([[1, 0], [0, 1]], [m * a, m * g]);

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.accelerating-frames',
  notes: {
    p1: '飞机里看：tanθ = a₀/g，a₀ = (90 − 50)/16，合力偏向机尾，觉得抬头，取正；和地面上核对：座椅对人的力满足 F = m(a − g)，解出它的两个分量；另一架以仰角 θ 匀速爬升的飞机，座椅的力在机身坐标里的两个分量之比和它相同，在 θ 上二分。',
    p2: '取船头方向为正，水面的斜率由地面上的牛顿第二定律求：水面上一小块水只受重力和垂直于水面的力 N，N·n = m(a − g)，力向前倾，水面就前低后高。A 前进减速 a < 0，船头高（对）；B 质量取 1、1000 kg，斜率相同，且由斜角反推得出 a（对）；C 照伽利略的说法，海边的速率取 |公转 + 自转|（30、0.46 km/s），对时间求差商当作船的加速度，数一天里同一头的水面有几次最高，只有 1 次（错）；D 灯绳的方向在船里用重力加惯性力算，水面的方向在地面上由真实的力算，两者的点乘是 0（错）；E 后退、越退越快，v < 0、a < 0，也是船头高（错）。',
    p3: '车厢里看：沿斜面 ma₀cos30° = mg sin30°，a₀ = g tan30°；和地面上的方程组核对：N sin30° = ma₀、N cos30° = mg，解 N、a₀。',
    p4: '车厢里看：小球的加速度是 g 和 −a₀ 的合成，落到后面 a₀h/g；和地面上的积分核对：小球以车厢松开时的速度（取 5 m/s）平抛，车厢以 a₀ 加速，积到小球落地，量两者的水平距离。',
  },
  compute() {
    // p1（度，抬头为正）
    const aPlane = (90 - 50) / 16;
    const seat = realForce(1, aPlane); // 机身水平：向前、向上的分量
    // 以仰角 th 匀速爬升：座椅的力竖直向上，在机身坐标里向前的分量是 g sin th、垂直机身的是 g cos th
    const climb = bisect((th) => g * Math.sin(th) * seat[1] - g * Math.cos(th) * seat[0], -1, 1);
    const p1 = agree(climb / deg, Math.atan(aPlane / g) / deg, 'p1 觉得抬头的角度', 1e-9);

    // p2：船头方向为正；水面垂直于水受的真实的力，船头比船尾高多少（每米）= −F前/F上
    const bowHigh = (m: number, a: number) => {
      const [fx, fy] = realForce(m, a);
      return -fx / fy;
    };
    const optA = bowHigh(1, -0.5) > 0;
    const optB = Math.abs(bowHigh(1, -0.5) - bowHigh(1000, -0.5)) < 1e-12 && Math.abs(-g * bowHigh(1000, -0.5) - -0.5) < 1e-12;
    // C：海边一点的速率，t 以小时计，单位 m/s
    const shoreSpeed = (t: number) => Math.hypot(30000 + 460 * Math.cos((2 * Math.PI * t) / 24), 460 * Math.sin((2 * Math.PI * t) / 24));
    const level = Array.from({ length: 240 }, (_, i) => bowHigh(1, (shoreSpeed(i / 10 + 0.01) - shoreSpeed(i / 10 - 0.01)) / 72));
    const highTides = level.filter((h, i) => h > level[(i + 239) % 240] && h >= level[(i + 1) % 240]).length;
    const optC = highTides === 2;
    // D：a = −0.5；灯绳沿重力加惯性力（船里看），水面沿 (1, bowHigh)（地面上看）
    const optD = Math.abs(0.5 * 1 + -g * bowHigh(1, -0.5)) > 1e-12;
    const optE = [[2, -0.5], [-2, -0.5]].filter(([, a]) => bowHigh(1, a) > 0).every(([v]) => v > 0);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m/s²）
    const th = 30 * deg;
    const [, a0] = solveLinear(
      [
        [Math.sin(th), -1],
        [Math.cos(th), 0],
      ],
      [0, g],
    );
    const p3 = agree(a0, g * Math.tan(th), 'p3 车厢的加速度', 1e-12);

    // p4（m）
    const A = 3.0;
    const H = 2.0;
    const v0 = 5;
    // 状态 [小球 x, 小球 y, 小球 vx, 小球 vy, 车厢 x, 车厢 vx]
    const land = rk4Until((_t, s) => [s[2], s[3], 0, -g, s[5], A], [0, H, v0, 0, 0, v0], 0, 1e-4, 1e7, (_t, s) => -s[1]);
    const behind = land.y[4] - land.y[0];
    const p4 = agree(behind, (A * H) / g, 'p4 落在后面多远', 1e-9);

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
