// 独立验算 physics.newtonian-mechanics.statics 的 p1–p4（简单题、中等题）。
// p1、p3 两套算法：一是对一点取力矩、一个方程解出来；二是把所有未知力（包括支点、支架的力）列成力和力矩的方程组，用 solveLinear 一起解。
// p2 用分段的人体模型在所有姿势里搜索重心能到的范围；p4 把石柱切成很多小段，一段一段加力矩，再和手算的式子核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.statics.ts

import { fileURLToPath } from 'node:url';
import { agree, check, chosen, solveLinear } from './physics.newtonian-mechanics._nm.ts';
import { runVerification, type Verification } from './lib.ts';

const g = 9.8;
export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.statics',
  notes: {
    p1: '加挂以后对提绳：2.5×10 = 1.0×l；和把提绳的力也当未知数、solveLinear 联立竖直方向的力和对货那一头的力矩核对。顺便核对原来是平的、只加挂不挪时长的那边下沉。',
    p2: '身体用几段质量（躯干连头和手臂 0.68、大腿 0.20、小腿连脚 0.12，身高 1.7 m 左右）的模型，搜索允许的姿势，看重心能不能落到踩着地的脚的范围里：A 弯腰时臀部后退（能）；B 右脚贴墙、身体各段都不能越过墙，重心离墙至少约半个身宽，右脚只有约 0.10 m 宽（不能）；C 换左脚（能）；D 小腿竖直、上身竖直，重心比脚跟还靠后（不能）；E 脚在臀部正下方（能）。',
    p3: '对右端：N左×4.0 = 20g×2.0 + 50g×2.8；和 solveLinear 联立两个支架的力核对。',
    p4: '石柱切成 100000 段，对中间那根梁的力矩解出右端的力；C 把柱子斜 1°、两端支着，解左端的力；D 逐段加出左半根对中间截面的力矩，两种支法比较，再和 GL/8 核对；E 左端加一个小重量，看右端要不要往下的力。',
  },
  compute() {
    // p1（cm）：提绳在 x = 0，货在 x = −10，砣那边在 x = l。未知数 [T, l·1.0]：T = 2.5 + 1.0（约掉 g），对货那一头的力矩：10T = 1.0·(10 + l)
    check(2.0 * 10 === 0.5 * 40, 'p1 原来秤是平的');
    check((0.5 + 0.5) * 40 > (2.0 + 0.5) * 10, 'p1 各加挂 0.50 kg 后长的那边下沉');
    const [, l1] = solveLinear(
      [
        [1, 0],
        [10, -1],
      ],
      [3.5, 10],
    );
    const p1 = agree(l1, (2.5 * 10) / 1.0, 'p1 砣那边离提绳多远', 1e-12);

    // p2：分段的人体模型，长度单位 m，质量按总质量的比例
    const [mT, mTh, mSh] = [0.68, 0.2, 0.12]; // 躯干连头臂、大腿、小腿连脚
    // A：侧面看，脚跟在 0、脚尖在 0.25，脚踝在 0.05；躯干水平向前，腿可以往后倾，臀部后退
    const reachA: number[] = [];
    for (let lean = 0; lean <= 30; lean++) {
      const a = (lean * Math.PI) / 180;
      const hip = 0.05 - 0.85 * Math.sin(a);
      reachA.push(mSh * (0.05 - 0.2 * Math.sin(a)) + mTh * (0.05 - 0.65 * Math.sin(a)) + mT * (hip + 0.3));
    }
    const doA = reachA.some((x) => x > 0.02 && x < 0.23);
    // B、C：正面看，墙在 y = 0，身体在 y > 0。右脚占 0 到 0.10，左脚占 0.30 到 0.40。
    // 躯干半宽 0.17、每条腿半宽 0.06，每一段的中心离墙不小于自己的半宽；右腿、左腿各占下肢的一半
    let minB = Infinity;
    let doC = false;
    for (let t = 0.17; t <= 0.6; t += 0.005)
      for (let r = 0.06; r <= 0.5; r += 0.01)
        for (let q = r + 0.12; q <= 0.8; q += 0.01) {
          const y = mT * t + ((mTh + mSh) / 2) * (r + q);
          minB = Math.min(minB, y);
          if (y > 0.31 && y < 0.39) doC = true;
        }
    const doB = minB < 0.1;
    // D、E：侧面看，臀部（髋关节）在 0，大腿水平向前 0.42，躯干竖直在髋关节上方
    const seat = (shinX: number, footBack: number, footFront: number) => {
      const x = mT * 0 + mTh * 0.42 * 0.45 + mSh * shinX;
      return x > footBack && x < footFront;
    };
    const doD = seat(0.42, 0.37, 0.62);
    const doE = seat(0.2, -0.05, 0.2);
    const p2 = chosen([!doA, !doB, !doC, !doD, !doE]);

    // p3（N）：木板 [0, 4]，人在 1.2 处；未知数 [N左, N右]
    const [NL] = solveLinear(
      [
        [1, 1],
        [0, 4],
      ],
      [70 * g, 20 * g * 2 + 50 * g * 1.2],
    );
    const p3 = agree(NL, (20 * g * 2.0 + 50 * g * 2.8) / 4.0, 'p3 左边支架的力', 1e-12);

    // p4：石柱 [0, 1]，总重 1，切成 n 段；梁在 0、0.5、1
    const n = 100000;
    const seg = Array.from({ length: n }, (_, i) => (i + 0.5) / n);
    const torque = (x0: number, a = 0, b = 1) => seg.reduce((s, x) => (x > a && x < b ? s + (x - x0) / n : s), 0); // 重力让右边往下的力矩为正
    const rightEnd = torque(0.5) / 0.5; // 左端悬空：右端往上的力
    const middle = 1 - rightEnd;
    const optA4 = Math.abs(rightEnd - 0.5) < 1e-6 && Math.abs(middle - 0.5) < 1e-6;
    const optB4 = Math.abs(rightEnd) < 1e-9;
    // C：两端支着，斜 1°，柱子厚 0.1（重心比支点连线高 0.05），力竖直
    const tilt = Math.PI / 180;
    const left = (0.5 * Math.cos(tilt) + 0.05 * Math.sin(tilt)) / Math.cos(tilt); // 左端低，重心略向左移
    const optC4 = left < 0.49;
    // D：左半根对中间截面的力矩（把左半根往上掀为正）
    const weightLeft = -torque(0.5, 0, 0.5); // 左半根重力往下扳的力矩大小
    const before = 0.5 * 0.5 - weightLeft;
    const after = 0 - weightLeft;
    agree(before, 1 / 8, 'p4 只垫两端时中间截面的力矩', 1e-6);
    const optD4 = Math.abs(before + after) < 1e-6 && before > 0;
    // E：左端加 1% 的重量，右端要的力往上才行
    const optE4 = (torque(0.5) - 0.01 * 0.5) / 0.5 >= 0;
    const p4 = chosen([optA4, optB4, optC4, optD4, optE4]);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
