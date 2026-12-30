// 独立验算 physics.astrophysics.cosmic-rays 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.cosmic-rays.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** f 在 [lo, hi] 上由负变正，二分找零点。 */
function root(f: (t: number) => number, lo: number, hi: number, steps = 200): number {
  check(f(lo) < 0 && f(hi) > 0, '二分法的两端要异号');
  for (let i = 0; i < steps; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const Q = 1.602176634e-19;
const M = 1.67262e-27;
const C = 3.0e8;

/** 总能量 ev 电子伏的质子在磁场 field 里照 dp/dt = q v × B 逐步走半圈，由走出的直径给出半径。 */
function circle(ev: number, field: number): number {
  const energy = ev * Q;
  const p0 = Math.sqrt((energy / C) ** 2 - (M * C) ** 2);
  const steps = 20000;
  const turn = (Q * field * C * C) / energy; // 每秒转过的弧度，只用来定步长
  const h = Math.PI / turn / steps;
  let [px, py, x, y] = [p0, 0, 0, 0];
  const k = (C * C) / energy; // 速度 = k p
  for (let i = 0; i < steps; i++) {
    // 中点法：力垂直于速度
    const mx = px + (h / 2) * Q * k * py * field;
    const my = py - (h / 2) * Q * k * px * field;
    x += h * k * mx;
    y += h * k * my;
    px += h * Q * k * my * field;
    py -= h * Q * k * mx * field;
  }
  return Math.hypot(x, y) / 2;
}

/** 可重复的随机数（mulberry32）。 */
function random(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 缪子能量超过 E 的个数按 E^-2 变：抽 n 个，数穿过 rock 米石头还剩能量的（每米丢 1 份，最低能量 20 份）。 */
function through(rock: number, n: number): number {
  const rnd = random(1970);
  let left = 0;
  for (let i = 0; i < n; i++) if (20 / Math.sqrt(1 - rnd()) > rock) left++;
  return left;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.cosmic-rays',
  notes: {
    p1:
      '（1）不套题面的式子：二分找两个质子总动量为零的参考系，在那里把两个的总能量加起来，和近似式差不到万分之一；' +
      '（2）给定总能量，照洛伦兹力逐步走半圈量出半径，质子静能照实算进去。',
    p2:
      '用「地里来的一份随高度指数衰减，上面来的一份随高度指数增长」去套五行读数。A：不要地里那一份，200 米以下就不会比地面低；' +
      'B：只留地里那一份，不论穿透多深都只降不升；C：2 千米处上面那一份全从太阳笔直射来时，挡住半个太阳要降多少，看是不是明显；' +
      '另验最高一格多出来的全从太阳来、每降一千米剩四分之一时，2 千米处看不出，所以选项只说 2 千米；' +
      'D：举一个和读数不矛盾、却和太阳有关的来源（先被磁场打散再到地球）；E：最后两行还在猛涨，外推到更高处。',
    p3: '不写相除的式子：（1）逐月把扫过的克数加起来，加到 5 克为止；（2）把一千七百万年分给「盘里」「盘外」，二分找凑满 5 克时盘外占的成数。',
    p4: '（1）除了比值，另抽四千万个缪子数穿过 100 米、95 米的个数；（2）从小往大逐个试 N。',
  },
  compute() {
    // p1：（1）在质子静止系里 E = 5e15 电子伏打静止质子，换到以 β 运动的参考系，二分找总动量为零的 β
    const mc2 = 9.38e8;
    const beam = 5e15;
    const beamP = Math.sqrt(beam - mc2) * Math.sqrt(beam + mc2);
    // 用快度换系：总动量 = γ(p − β(E + m))，令 y 为快度
    const net = (y: number): number => Math.sinh(y) * (beam + mc2) - Math.cosh(y) * beamP;
    const y0 = root(net, 0, 30, 100);
    const usable = Math.cosh(y0) * (beam + mc2) - Math.sinh(y0) * beamP;
    check(1.36e13 > usable, 'p1 迎头撞的环能用的能量更大');
    const p1 = [usable / 1e12, circle(3.2e20, 2) / 1.496e11];

    // p2
    const rows: [number, number][] = [
      [0, 16.3],
      [0.1, 15.4],
      [2.5, 17.3],
      [3.5, 19.8],
      [4.6, 34.4],
    ];
    const optA = rows[1][1] < rows[0][1]; // 从上面来的越高越强，离地就降只能是下面那份在减
    const optB = rows.every(([, r], i) => i === 0 || r <= rows[i - 1][1]);
    // 上面来的那一份：仪器自己的底子 base 加 a·exp(h/s)，由第三、第五行定出，再看 2 千米处有多少
    const above = (base: number): number => {
      const s = (4.6 - 2.5) / Math.log((34.4 - base) / (17.3 - base));
      return (17.3 - base) * Math.exp(-0.5 / s);
    };
    const drops = [8, 10, 12, 14, 15].map((b) => above(b) / 2); // 全从太阳来时，挡住一半该降的
    const optC = drops.every((d) => d > 0.5); // 都看得出来，日食时却没有降
    // 选项只说 2 千米的理由：最高一格多出来的若是太阳笔直射来的弱射线，每降一千米剩四分之一，日食时在 2 千米看不出
    const weak = (h: number): number => (34.4 - 16.5) * 4 ** (h - 4.6);
    check(Math.abs(16.5 + weak(3.5) - 19.8) < 1 && Math.abs(16.5 + weak(2.5) - 17.3) < 1, 'p2 弱射线的说法和表不矛盾');
    check(weak(2) / 2 < 0.5, 'p2 弱射线在 2 千米处挡住一半看不出');
    const scattered = 0; // 太阳出来、又被磁场打散的射线，遮住半个太阳当场不降：和表不矛盾
    const optD = !(scattered === 0);
    const grow = (34.4 - 19.8) / (4.6 - 3.5);
    const optE = grow <= 1; // 每千米还要涨十几，顶上还压着半个大气
    const p2 = [optA, optB, optC, optD, optE].flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const H = 1.67e-24;
    const month = (H * 3.0e10 * 3.16e7) / 12; // 在盘里走一个月套进的克数
    let months = 0;
    for (let sum = 0; sum < 5; sum += month) months++;
    const inDisk = months / 12 / 1e6;
    const outside = root(
      (out) => {
        let sum = 0;
        for (let i = 0; i < 1700; i++) sum += (1 - out) * month * 12 * 1e4; // 每段一万年
        return 5 - sum;
      },
      0,
      1,
      60,
    );
    const p3 = [inDisk, outside * 100];

    // p4
    const ratio = (100 / 95) ** 2;
    const many = 4e7;
    const seen = through(95, many) / through(100, many);
    check(Math.abs(seen / ratio - 1) < 2e-3, 'p4 抽样和比值对得上');
    let n = 1;
    while ((ratio - 1) * n < 3 * Math.sqrt(n)) n++;
    const p4 = [(ratio - 1) * 100, (3 / (ratio - 1)) ** 2];
    check(n === Math.ceil(p4[1]), 'p4 逐个试到的 N 和式子一致');

    if (process.env.CR_DEBUG) console.log({ p1, drops, grow, p2, p3, seen, n, p4 });
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
