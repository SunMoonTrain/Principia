// 独立验算 physics.astrophysics.stellar-distances 的 p1–p4（简单题、中等题）。
// 不套讲解的「角秒的倒数」「差几等差几倍远」：视差用两处看同一颗星的方向相减，再二分距离；
// 星等先换回能流，由球面上的能流二分距离；圆面和晃动都由坐标算角；选择题拿莱维特的二十五颗星逐项改数据再拟合。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-distances.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, deg } from './physics.newtonian-mechanics._nm.ts';

const arcsec = deg / 3600;
/** 一秒差距合多少个日地距离：从那里看，垂直的一个日地距离张一角秒。 */
const pcInAu = 1 / Math.tan(arcsec);

/** 底边长 b、和视线垂直，星在离底边中点 d 处：从两头看，方向差多少弧度。 */
const swing = (b: number, d: number): number => {
  const left = Math.atan2(d, b / 2);
  const right = Math.atan2(d, -b / 2);
  return right - left;
};

/** 差 5 等，能流差 100 倍。零等的能流取 1。 */
const fluxOf = (m: number): number => Math.exp((-m / 5) * Math.log(100));
const magOf = (F: number): number => (-5 * Math.log(F)) / Math.log(100);

/** 光度是 L 的灯看上去是 m 等，离得多远（二分球面上的能流）。 */
const distanceOf = (L: number, m: number): number =>
  Math.exp(bisectN((x) => L / (4 * Math.PI * Math.exp(2 * x)) - fluxOf(m), -40, 80, 100));

/** 莱维特 1912 年的二十五颗：周期（天）、最亮、最暗（等）。 */
const leavitt: [number, number, number][] = [
  [1.25336, 14.8, 16.1], [1.6637, 14.8, 16.4], [1.762, 14.8, 16.4], [1.87502, 15.1, 16.3], [2.17352, 14.7, 15.6],
  [2.913, 14.4, 15.7], [3.501, 14.7, 15.9], [4.2897, 14.6, 16.1], [4.547, 14.3, 15.3], [4.9866, 14.3, 15.5],
  [5.311, 14.4, 15.4], [5.323, 14.3, 15.2], [6.2926, 13.8, 14.8], [6.65, 14.1, 14.8], [7.483, 14.0, 14.8],
  [8.397, 13.9, 15.2], [10.336, 13.6, 14.7], [11.645, 13.4, 14.6], [12.417, 13.8, 14.8], [13.08, 13.4, 14.4],
  [13.47, 13.4, 14.3], [16.75, 13.0, 14.6], [31.94, 12.2, 14.1], [65.8, 11.4, 12.8], [127.0, 11.2, 12.1],
];

/** 直线拟合，返回周期每长 10 倍亮多少等（正数）。 */
function steepness(points: { P: number; m: number }[]): number {
  const n = points.length;
  const xs = points.map((q) => Math.log10(q.P));
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = points.reduce((a, q) => a + q.m, 0) / n;
  let up = 0;
  let down = 0;
  points.forEach((q, i) => {
    up += (xs[i] - mx) * (q.m - my);
    down += (xs[i] - mx) ** 2;
  });
  return -up / down;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-distances',
  notes: {
    p1: '取横着的底边 42.1 个日地距离，两头看同一颗星的方向用 atan2 相减，二分距离使方向差 32.4 角秒，再除以一秒差距。常见错法：用 47 得 1.45，用倒数 1/32.4 得 0.0309，把 32.4 当成来回的全长得 2.60，容差都分得开',
    p2: '同一盏灯，看上去 22.4 等和 23.9 等各由球面上的能流二分出距离，相除；速率不变，年龄跟着距离放大同样倍数。常见错法：1.5 等直接当 1.5 倍、忘开方 3.98 倍、方向反了 0.50 倍，都分得开',
    p3: '（1）把星放在使来回晃动正好 1 角分的距离上，量 1 角分的圆面有多宽；星更远，晃得更小，直径还要更大，所以是下限。（2）把太阳直径的星放到圆面正好 1 角分的距离上，用坐标算地球在轨道两头看它的方向差。常见错法（底边只取一个日地距离）得 107.5 和 1.79，分得开',
    p4: '拿莱维特的二十五颗：各项照选项改最亮、最暗，重取平均、重新拟合。A、C、E 的斜率一点不变；B 只变百分之一以下（见脚本）；D 用三种「越暗亮得越多」的改法，斜率都明显变小',
  },

  compute() {
    // ---------- p1 ----------
    const inAu = bisectN((d) => swing(42.1, d) - 32.4 * arcsec, 1e3, 1e8, 100);
    const p1 = agree(inAu / pcInAu, 42.1 / 32.4, 'p1：小角近似', 1e-7);
    check(Math.abs(47 / 32.4 / p1 - 1) > 0.1, 'p1：错用斜着的 47，差得远');

    // ---------- p2 ----------
    const ratio = distanceOf(1, 23.9) / distanceOf(1, 22.4);
    const age = 20 * ratio;
    check(ratio > 1, 'p2：更暗就更远');
    // 灯的光度被当成了真的几分之一：能流不变，光度按倍数改，距离按同样的倍数改回来
    const wrongL = 1 / ratio ** 2;
    agree(distanceOf(wrongL, 23.9) * ratio, distanceOf(1, 23.9), 'p2：光度标低，距离就偏近', 1e-9);
    check(age > 35, 'p2：改过以后，宇宙比地球老');

    // ---------- p3 ----------
    const sun = 1; // 太阳的直径
    const au = 107.5 * sun;
    const minute = deg / 60;
    const nearest = bisectN((d) => swing(2 * au, d) - minute, 1e4, 1e8, 100);
    const width = (d: number) => 2 * d * Math.tan(minute / 2);
    const least = width(nearest) / sun;
    check(width(2 * nearest) / sun > least, 'p3：星更远，要的直径更大');
    const place = sun / minute;
    const degrees = (2 * au) / place / deg;
    agree(swing(2 * au, sun / (2 * Math.tan(minute / 2))) / deg, degrees, 'p3：照坐标直接算，和小角近似差万分之几', 1e-3);
    check(degrees / (1 / 60) > 200, 'p3：是仪器准头的两百多倍');

    // ---------- p4 ----------
    const fit = (change: (m: number, mean: number) => number, unit = 1): number =>
      steepness(leavitt.map(([P, hi, lo]) => {
        const mean = (hi + lo) / 2;
        return { P: P * unit, m: (change(hi, mean) + change(lo, mean)) / 2 };
      }));
    const raw = fit((m) => m);
    agree(raw, 2.03, 'p4：原来的斜率', 0.003);
    const dust = fit((m) => magOf(0.7 * fluxOf(m)));
    // 邻星和「它自己的平均」一样亮：平均取星等的平均、能流的平均，各算一次
    const twin = fit((m, mean) => magOf(fluxOf(m) + fluxOf(mean)));
    const twinFlux = steepness(leavitt.map(([P, hi, lo]) => {
      const f = (fluxOf(hi) + fluxOf(lo)) / 2;
      return { P, m: (magOf(fluxOf(hi) + f) + magOf(fluxOf(lo) + f)) / 2 };
    }));
    // 平均若照能流取，邻星正好使能流加倍，斜率一点不变
    const meanFlux = steepness(leavitt.map(([P, hi, lo]) => ({ P, m: magOf((fluxOf(hi) + fluxOf(lo)) / 2) })));
    const meanFluxTwin = steepness(leavitt.map(([P, hi, lo]) => ({ P, m: magOf(fluxOf(hi) + fluxOf(lo)) })));
    agree(meanFluxTwin, meanFlux, 'p4B：平均照能流取，斜率不变', 1e-9);
    const hours = fit((m) => m, 24);
    // 越暗的星读得越亮：从 12 等起每暗一等多亮 5%、10%，或者照平方加
    const film = [
      fit((m) => m - 0.05 * (m - 11)),
      fit((m) => m - 0.1 * (m - 11)),
      fit((m) => m - 0.02 * (m - 11) ** 2),
    ];
    const zero = fit((m) => m - 0.4);
    const moved = (s: number) => Math.abs(s - raw) > 0.03;
    if (process.argv.includes('--show')) console.log({ raw, dust, twin, twinFlux, hours, film, zero });
    check(film.every((s) => s < raw), 'p4D：都偏小，和题面说的方向一致');
    agree(dust, raw, 'p4A', 1e-9);
    agree(hours, raw, 'p4C', 1e-9);
    agree(zero, raw, 'p4E', 1e-9);
    check(!moved(twinFlux), 'p4B：两种取法都几乎不变');
    const p4 = chosen([moved(dust), moved(twin), moved(hours), film.every(moved), moved(zero)]);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: [ratio, age] },
      p3: { type: 'tuple', value: [least, degrees] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
