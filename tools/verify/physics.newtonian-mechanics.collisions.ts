// 独立验算 physics.newtonian-mechanics.collisions 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的末速度公式和动能损失公式；二是不用这些式子：两个物体之间夹一根很硬的弹簧，
// 把碰撞过程交给四阶龙格-库塔法积分（_nm.ts 的 collide1D）：弹性碰撞积到分开，完全非弹性碰撞在相对速度为零时锁住。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.collisions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, collide1D } from './physics.newtonian-mechanics._nm.ts';

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.collisions',
  notes: {
    p1: '合成一体：579 × 6140/(4.3×10⁹ + 579) = 0.827 mm/s，弹性碰撞是它的 2 倍，1.654 mm/s，都小于量到的 2.70；和模拟核对：弹簧碰撞在压缩最多时锁住、积到完全分开，各读一次小行星的速度。',
    p2: '逐条用例子：A 2 kg 以 3 m/s 撞静止的 1 kg 并锁住，模拟前后总动量都是 6（错）；B 同一例子锁住时的速度 2 m/s 等于质心速度 6/3（对）；C m₁ = 1 撞静止的 m₂ = 1.5、5，模拟里碰后 v₁′ 都为负（对）；D 1000 kg × 10 m/s 和 2000 kg × 5 m/s 迎面锁住，模拟的共同速度为 0（对）；E 同 A 的例子，锁住后两车都向前（错）。',
    p3: 'v₂′ = [(m₂ − m₁)v₂ + 2m₁v₁]/(m₁ + m₂)，v₁ = 4、v₂ = −1；和弹簧碰撞的模拟核对。',
    p4: '(M + 14)/(M + 1) = 33/4.7，M = 1.159；和模拟核对：不用末速度公式，让质量为 M 的粒子分别撞质量 1、14 的静止物体（弹簧碰撞），二分出两个末速度之比是 33/4.7 的 M，换粒子的速度结果不变。',
  },
  compute() {
    // p1（mm/s）
    const [ship, rock] = collide1D(579, 4.3e9, 6140, 0, true);
    check(Math.abs(ship - rock) < 1e-6, 'p1 锁住时速度相同');
    const [, rockElastic] = collide1D(579, 4.3e9, 6140, 0);
    const merged = (579 * 6140) / (4.3e9 + 579);
    const p1 = [
      1e3 * agree(rock, merged, 'p1 合成一体', 1e-4),
      1e3 * agree(rockElastic, 2 * merged, 'p1 弹性碰撞', 1e-4),
    ];
    check(p1.every((v) => v < 2.7), 'p1 量到的比两种情形都大');

    // p2
    const [a1, b1] = collide1D(2, 1, 3, 0, true);
    const optA = Math.abs(2 * a1 + 1 * b1 - 6) > 1e-6;
    const optB = Math.abs(a1 - 6 / 3) < 1e-6;
    const optC = collide1D(1, 1.5, 2, 0)[0] < 0 && collide1D(1, 5, 2, 0)[0] < 0;
    const [d1, d2] = collide1D(1000, 2000, 10, -5, true);
    const optD = Math.abs(d1) < 1e-6 && Math.abs(d2) < 1e-6;
    const optE = !(a1 > 0 && b1 > 0);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m/s）
    const [, v2] = collide1D(2, 3, 4, -1);
    const formula3 = ((3 - 2) * -1 + 2 * 2 * 4) / (2 + 3);
    const p3 = agree(v2, formula3, 'p3 3 kg 小球的末速度', 1e-6);

    // p4（质子质量的倍数）
    const formula4 = (14 - 33 / 4.7) / (33 / 4.7 - 1);
    const massBy = (V: number) => bisectN((M) => collide1D(M, 1, V, 0)[1] / collide1D(M, 14, V, 0)[1] - 33 / 4.7, 0.5, 3, 30);
    const p4 = agree(massBy(1), formula4, 'p4 粒子的质量', 1e-6);
    agree(massBy(3), formula4, 'p4 换一个速度', 1e-6);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
