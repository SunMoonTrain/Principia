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
    p1: '不用 E = qBRc：给定总能量，照洛伦兹力逐步走半圈量出半径，再对能量二分（1），直接量（2）；质子静能照实算进去。',
    p2:
      '用「地里来的一份随高度指数衰减，上面来的一份随高度指数增长」去套五行读数。A：不要地里那一份，200 米以下就不会比地面低；' +
      'B：只留地里那一份，不论穿透多深都只降不升；C：太阳笔直射来的占上面那一份的大半时，2 千米处挡住半个太阳要降多少，和量到的升 0.7 比；' +
      'D：举一个和读数不矛盾、却和太阳有关的来源（先被磁场打散再到地球）；E：最后两行还在猛涨，外推到大气外面。',
    p3: '不写平均密度的式子：逐年把扫过的克数加起来，二分找凑满 5 克的密度；（2）一趟一趟加，数加到 5 克的趟数。',
    p4: '（1）除了比值，另抽四千万个缪子数穿过 100 米、95 米的个数；（2）从小往大逐个试 N。',
  },
  compute() {
    // p1
    const top = Math.exp(root((l) => circle(Math.exp(l), 2) - 8.0e6, Math.log(1e13), Math.log(1e18), 50));
    const p1 = [top / 1e15, circle(3.2e20, 2) / 1.496e11];

    // p2
    const rows: [number, number][] = [
      [0, 16.3],
      [0.1, 15.4],
      [1.5, 15.9],
      [3.5, 19.8],
      [4.6, 34.4],
    ];
    const optA = rows[1][1] < rows[0][1]; // 从上面来的越高越强，离地就降只能是下面那份在减
    const optB = rows.every(([, r], i) => i === 0 || r <= rows[i - 1][1]);
    // 上面来的那一份：仪器自己的底子 base 加 a·exp(h/s)，由最后三行定出，再看 2 千米处有多少
    const above = (base: number): number => {
      const s = (4.6 - 1.5) / Math.log((34.4 - base) / (15.9 - base));
      return (15.9 - base) * Math.exp(0.5 / s);
    };
    const drops = [8, 10, 12, 14, 15].map((b) => above(b) / 2); // 全从太阳来时该降的
    const optC = drops.every((d) => d > 0.5) && 15.1 > 14.4;
    const scattered = 0; // 太阳出来、又被磁场打散的射线，遮住半个太阳当场不降：和表不矛盾
    const optD = !(scattered === 0);
    const grow = (34.4 - 19.8) / (4.6 - 3.5);
    const optE = grow <= 1; // 每千米还要涨十几，顶上还压着半个大气
    const p2 = [optA, optB, optC, optD, optE].flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const H = 1.67e-24;
    const grams = (n: number): number => {
      let sum = 0;
      for (let y = 0; y < 17000; y++) sum += n * H * 3.0e10 * 3.16e7 * 1000;
      return sum;
    };
    const density = root((n) => grams(n) - 5, 1e-6, 1e3, 60);
    const once = 300 * 3.09e18 * H;
    let trips = 0;
    for (let sum = 0; sum + once <= 5; sum += once) trips++;
    trips += (5 - trips * once) / once;
    const p3 = [density, trips];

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
