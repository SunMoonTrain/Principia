// 独立验算 physics.newtonian-mechanics.kepler-orbits 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（T²/a³ 相同、E = −GMm/(2a)、近心点速率由机械能求）；二是不用这些式子：
// 用平方反比引力积分轨道（_nm.ts 的 keplerHalf），二分出让另一个拱点正好在指定位置的近心点速率，
// 周期是转过半圈用的时间的两倍；比较周期时 GM 取 1，比的是两条轨道积分出的周期之比，不用开普勒第三定律。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.kepler-orbits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, circularPeriod, keplerHalf, rk4Until } from './physics.newtonian-mechanics._nm.ts';

/** 二分出从 r0 垂直于半径出发、转过半圈时到力心的距离正好是 rOther（> r0）的出发速率。框住范围用圆轨道和逃逸的速率。 */
const speedForApsis = (GM: number, r0: number, rOther: number) =>
  bisectN((v) => keplerHalf(GM, r0, v, 8000).r - rOther, Math.sqrt(GM / r0), 0.999 * Math.sqrt((2 * GM) / r0), 55);

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.kepler-orbits',
  notes: {
    p1: 'M = a³/T²（年、AU、太阳质量）；和轨道积分核对：二分出中心质量，使半径 1030 的圆轨道的周期是地球的 16.05 倍；再积一条偏心率 0.884 的椭圆，周期相同。',
    p2: '逐条用例子（GM = 1，从 r = 1 的近心点出发）：A v = 1.1 和 1.3 的轨道偏心率 0.21、0.69，后者远心点和近心点之比更大，离圆更远（错）；B v = 1.2 的轨道积到远心点，速率 0.47 < 1.2（对）；C 从同一点以同样的速率 1.1 朝三个方向出发，各积一圈，都回到出发点，用的时间相同（对）；D v = 1.5（机械能为正），积分到 r = 1000 时仍在远离、速率大于那里的逃逸速率，不是椭圆（错）；E 近心点 1 和 0.5、远心点 3 和 3.5（半长轴都是 2）的两条轨道，积出的周期相同（对）。',
    p3: 'a = 5.0 AU，T = 5^{3/2} 年；和轨道积分核对：GM 取 1，二分出近日点 0.5、远日点 9.5 的轨道，积出的周期除以半径 1 的圆轨道周期。',
    p4: '1/a = 2 − (v/v₀)²，T = a^{3/2} 年，远日点 2a − 0.79；和轨道积分核对：二分出远日点，使从近日点 0.79 出发的轨道经过离太阳 1 AU 处时速率是地球的 37.5/29.8 倍，再积出周期。',
  },
  compute() {
    // p1（百万个太阳）：长度以 AU 计，GM 以太阳的为 1。中心质量取 M 时半径 1030 的圆轨道的周期，二分出 M
    const yr = circularPeriod(1, 1);
    const logM = bisectN((q) => 16.05 - circularPeriod(10 ** q, 1030) / yr, 5, 8, 40);
    agree(10 ** logM / 1e6, 1030 ** 3 / 16.05 ** 2 / 1e6, 'p1 中心天体的质量（圆轨道）', 1e-8);
    // 椭圆轨道（偏心率取 0.884）的周期和圆轨道的相同
    const q1 = 1030 * (1 - 0.884);
    const T1 = (2 * keplerHalf(10 ** logM, q1, speedForApsis(10 ** logM, q1, 1030 * (1 + 0.884)), 40000).t) / yr;
    check(Math.abs(T1 / 16.05 - 1) < 1e-6, 'p1 椭圆轨道的周期');
    const p1 = 10 ** logM / 1e6;

    // p2
    const e = (v: number) => {
      const ra = keplerHalf(1, 1, v).r;
      return (ra - 1) / (ra + 1);
    };
    const optA = e(1.3) > e(1.1) && keplerHalf(1, 1, 1.3).r < keplerHalf(1, 1, 1.1).r;
    const optB = keplerHalf(1, 1, 1.2).v < 1.2;
    const out = rk4Until(
      (_s, y) => {
        const r = Math.hypot(y[0], y[1]);
        return [r * y[2], r * y[3], (-r * y[0]) / r ** 3, (-r * y[1]) / r ** 3];
      },
      [1, 0, 0, 1.5],
      0,
      1e-3,
      1e8,
      (_s, y) => Math.hypot(y[0], y[1]) - 1000,
    ).y;
    const rOut = Math.hypot(out[0], out[1]);
    check((out[0] * out[2] + out[1] * out[3]) / rOut > 0 && Math.hypot(out[2], out[3]) > Math.sqrt(2 / rOut), 'p2 D 机械能为正的轨道一去不回');
    const optD = false; // 一去不回，不是椭圆
    const vA = speedForApsis(1, 1, 3);
    const vB = speedForApsis(1, 0.5, 3.5);
    const E1 = 0.5 * vA * vA - 1;
    const E2 = 0.5 * vB * vB - 1 / 0.5;
    check(Math.abs(E1 - E2) < 1e-9, 'p2 半长轴相同，机械能相同');
    // C：从 (1, 0) 以同样的速率 1.1 朝 90°、60°、130° 出发，各积一圈，量回到出发点的时刻
    const back = (deg: number) => {
      const c = 1.1 * Math.cos((deg * Math.PI) / 180);
      const d = 1.1 * Math.sin((deg * Math.PI) / 180);
      const rhs = (_s: number, y: number[]) => {
        const r = Math.hypot(y[0], y[1]);
        return [r * y[2], r * y[3], -y[0] / r ** 2, -y[1] / r ** 2, r];
      };
      const mid = rk4Until(rhs, [1, 0, c, d, 0], 0, 2e-4, 1e7, (_s, y) => -y[1]).y;
      const end = rk4Until(rhs, mid, 0, 2e-4, 1e7, (_s, y) => y[1]).y;
      check(Math.abs(Math.hypot(end[0], end[1]) - 1) < 1e-7, 'p2 C 回到炸开的地方');
      return end[4];
    };
    const times = [90, 60, 130].map(back);
    const optC = times.every((t) => Math.abs(t - times[0]) < 1e-6);
    const optE = Math.abs(keplerHalf(1, 1, vA).t - keplerHalf(1, 0.5, vB).t) < 1e-9;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（年）
    const vp3 = speedForApsis(1, 0.5, 9.5);
    const T3 = 2 * keplerHalf(1, 0.5, vp3, 40000).t;
    const p3 = agree(T3 / circularPeriod(1, 1), 5 ** 1.5, 'p3 彗星的周期', 1e-8);

    // p4（年，AU）：GM = 1，地球的速率是 1。二分出远日点 Q，使从近日点 0.79 出发的轨道经过 r = 1 时速率是 37.5/29.8
    const v4 = 37.5 / 29.8;
    const a4 = 1 / (2 - v4 * v4);
    const speedAt1 = (Q: number) => {
      const y = rk4Until(
        (_s, w) => {
          const r = Math.hypot(w[0], w[1]);
          return [r * w[2], r * w[3], -w[0] / r ** 2, -w[1] / r ** 2];
        },
        [0.79, 0, 0, speedForApsis(1, 0.79, Q)],
        0,
        1e-3,
        1e6,
        (_s, w) => Math.hypot(w[0], w[1]) - 1,
      ).y;
      return Math.hypot(y[2], y[3]);
    };
    const Q4 = bisectN((Q) => speedAt1(Q) - v4, 2, 8, 34);
    const T4 = (2 * keplerHalf(1, 0.79, speedForApsis(1, 0.79, Q4)).t) / yr;
    const p4 = [agree(T4, a4 ** 1.5, 'p4 周期', 1e-6), agree(Q4, 2 * a4 - 0.79, 'p4 远日点', 1e-6)];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
