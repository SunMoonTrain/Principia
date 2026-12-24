// 独立验算 physics.analytical-mechanics.constraints 的 p1–p4（简单题、中等题）。
// 自由度用约束的雅可比矩阵在一个一般位置上的秩来数（n = 坐标个数 − 秩），和「3N − 独立约束数」核对；
// 完整与否：设 p2 的车按差动轮走，看每个读数是不是只由两轮的总转角决定（打乱同一组动作的次序；走一个转角闭合的小圈）。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.constraints.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, jacobian, random, rank, type Vec } from './physics.analytical-mechanics._mech.ts';

const rnd = random(20261109);
const point = (dim: number): Vec => Array.from({ length: dim }, () => 2 * rnd() - 1);
const dist2 = (a: Vec, b: Vec): number => a.reduce((s, ai, i) => s + (ai - b[i]) ** 2, 0);

/** 质点坐标排成长向量 x，约束是若干个「两点距离不变」：在 x 处数自由度。 */
function dofOfRods(x: Vec, dim: number, rods: [number, number][], fixed: Vec[] = []): number {
  const pt = (y: Vec, i: number): Vec => (i < 0 ? fixed[-i - 1] : y.slice(i * dim, (i + 1) * dim));
  const lengths = rods.map(([i, j]) => dist2(pt(x, i), pt(x, j)));
  const g = (y: Vec): Vec => rods.map(([i, j], k) => dist2(pt(y, i), pt(y, j)) - lengths[k]);
  return x.length - rank(jacobian(g, x));
}

// ---------- p2：两轮车 ----------

/** 车的状态：两轮中点的位置、车头朝向（弧度，向左转为正）、往前走的路程。 */
interface Cart {
  x: number;
  y: number;
  theta: number;
  path: number;
}
const WHEEL = 0.5; // 轮子半径
const TRACK = 1.3; // 两轮的距离

/** 左右两轮各匀速转过 d1、d2：中点走一段圆弧（或直线），用精确的弦长公式。 */
function roll(c: Cart, d1: number, d2: number): Cart {
  const ds = (WHEEL * (d1 + d2)) / 2;
  const dth = (WHEEL * (d2 - d1)) / TRACK;
  const chord = Math.abs(dth) < 1e-12 ? ds : (ds * Math.sin(dth / 2)) / (dth / 2);
  const dir = c.theta + dth / 2;
  return { x: c.x + chord * Math.cos(dir), y: c.y + chord * Math.sin(dir), theta: c.theta + dth, path: c.path + ds };
}

/** 五个选项的读数（指向用相对车身的方向的余弦、正弦表示，x 轴朝东，y 轴朝北）。 */
const readings: ((c: Cart) => Vec)[] = [
  (c) => {
    const a = Math.atan2(-c.y, -c.x) - c.theta; // 出发点相对车身的方向
    return [Math.cos(a), Math.sin(a)];
  },
  (c) => [Math.hypot(c.x, c.y)],
  (c) => {
    const a = -Math.PI / 2 - c.theta; // 南方相对车身的方向
    return [Math.cos(a), Math.sin(a)];
  },
  (c) => [c.x],
  (c) => [c.path],
];

const spread = (a: Vec, b: Vec): number => Math.max(...a.map((ai, i) => Math.abs(ai - b[i])));

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.constraints',
  notes: {
    p1: '肘 3 个坐标，到固定的肩、腕两点的距离不变，在随机位置上求约束雅可比矩阵的秩：3 − 2 = 1。',
    p2: '办法一：随机取 6 段轮子动作，打乱次序再走一遍，两轮总转角不变，看五个读数变不变。办法二：从随机的状态出发，两轮的转角走一个闭合的小方圈（左轮进、右轮进、左轮退、右轮退），看读数回不回到原值。两种办法都只有「指南」和「走过的路」不变。解答里两趟路的数也核过。',
    p3: '三个质点 9 个坐标，悬点—球 1、球 1—球 2、球 2—球 3 三个距离约束，雅可比矩阵的秩是 3：9 − 3 = 6。',
    p4: '平面上 5 个质点 10 个坐标、6 根杆，在随机的五边形上雅可比矩阵的秩是 6（6 个约束相互独立）：10 − 6 = 4。',
  },
  compute() {
    // p1：肩、腕是固定点（编号 −1、−2），肘是一个动点
    const p1 = agree(dofOfRods(point(3), 3, [[-1, 0], [-2, 0]], [[0, 0, 0], [0.5, 0.1, -0.2]]), 3 - 2, 'p1 自由度');

    // p2：哪些读数只由两轮的总转角决定
    const start: Cart = { x: 0, y: 0, theta: 0, path: 0 };
    const walk = (c: Cart, moves: [number, number][]): Cart => moves.reduce((s, [d1, d2]) => roll(s, d1, d2), c);
    const worstShuffle = readings.map(() => 0);
    const worstLoop = readings.map(() => 0);
    for (let k = 0; k < 20; k++) {
      const moves = Array.from({ length: 6 }, (): [number, number] => [4 * rnd() - 1, 4 * rnd() - 1]);
      const a = walk(start, moves);
      const b = walk(start, [...moves].reverse());
      const c = walk(start, [moves[2], moves[0], moves[5], moves[1], moves[4], moves[3]]);
      const e = 0.3;
      const loop = walk(a, [[e, 0], [0, e], [-e, 0], [0, -e]]);
      readings.forEach((read, i) => {
        worstShuffle[i] = Math.max(worstShuffle[i], spread(read(a), read(b)), spread(read(a), read(c)));
        worstLoop[i] = Math.max(worstLoop[i], spread(read(a), read(loop)));
      });
    }
    const byShuffle = chosen(worstShuffle.map((d) => d < 1e-9));
    const byLoop = chosen(worstLoop.map((d) => d < 1e-9));
    if (byShuffle.join() !== byLoop.join()) throw new Error(`p2 两种办法不一致：${byShuffle} / ${byLoop}`);
    const p2 = byShuffle;
    // 解答里的两趟：10 步、掉头、5 步；3 步、掉头、12 步（一步取 1）
    const step = 1 / WHEEL;
    const about = (Math.PI * TRACK) / (2 * WHEEL); // 原地掉头时每个轮子转过的角
    const trip = (first: number, second: number): Cart =>
      walk(start, [[first * step, first * step], [-about, about], [second * step, second * step]]);
    agree(trip(10, 5).x, 5, 'p2 第一趟停在东边 5 步');
    agree(trip(3, 12).x, -9, 'p2 第二趟停在西边 9 步');

    // p3：三节链，上端固定在原点（编号 −1 表示固定点）
    const p3 = agree(dofOfRods(point(9), 3, [[-1, 0], [0, 1], [1, 2]], [[0, 0, 0]]), 3 * 3 - 3, 'p3 自由度');

    // p4：平面五边形加一根对角线 1—3
    const p4 = agree(
      dofOfRods(point(10), 2, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2]]),
      2 * 5 - 6,
      'p4 自由度',
    );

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
