// 独立验算 physics.special-relativity.spacetime-diagrams 的 p1–p4（简单题、中等题）。
// p2、p3 里带撇的坐标用 _relativity.ts 的雷达法（只用光信号）求，再和洛伦兹变换核对；
// p1 数世界线的交点，p4 用光钟的读数比和双曲线两种办法定刻度。
// 单独运行：npx tsx tools/verify/physics.special-relativity.spacetime-diagrams.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, clockRate, gamma, radar } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.spacetime-diagrams',
  notes: {
    p1: '一是逐条求交点：对面第 k 天出发的世界线和自己的世界线相交在 t = (7 + k)/2，要落在两条线都在航行的那几天里；二是按半天一格用整数模拟各船的位置，数撞到同一处的船。都是 15。',
    p2: '能否有因果联系：一是看 c²Δt² − Δx² ≥ 0（且不是同一个事件）；二是看有没有不超过光速的信号连得上（|Δx| ≤ c|Δt|，Δt ≠ 0），对类空的两项另用雷达法确认先后会随惯性系颠倒。两种判法一致：A、C、D。',
    p3: '对飞船速度二分，用雷达法求「地球收到消息」和「着地」在飞船系里的时间差，使它等于 −7；和 5β² − 4β = 0 的非零根核对。',
    p4: '由到两条光线的距离还原 (ct, x)，再用光钟的读数比算出两只钟从 O 走到 A、B 的读数，求比；和 √(9·16/(2·8)) 核对。',
  },
  compute() {
    // p1：位置用「离勒阿弗尔几天的路程」，自己在 t 时位于 t，对面第 k 天出发的位于 7 − (t − k)
    let byLines = 0;
    for (let k = -40; k <= 40; k++) {
      const t = (7 + k) / 2;
      if (t >= 0 && t <= 7 && t >= k && t <= k + 7) byLines++;
    }
    const met = new Set<number>();
    for (let h = 0; h <= 14; h++) {
      for (let k = -40; k <= 40; k++) {
        const sailed = h - 2 * k;
        if (sailed >= 0 && sailed <= 14 && 14 - sailed === h) met.add(k);
      }
    }
    const p1 = agree(met.size, byLines, 'p1');

    // p2：(ct, x)
    const evs: [number, number][] = [
      [3, 2],
      [1, -2],
      [-2, 1],
      [2, 2],
      [0, 0.5],
    ];
    const byInterval = evs.map(([ct, x]) => ct * ct - x * x >= 0 && (ct !== 0 || x !== 0));
    const bySignal = evs.map(([ct, x]) => ct !== 0 && Math.abs(x) <= Math.abs(ct));
    byInterval.forEach((s, i) => {
      if (s !== bySignal[i]) throw new Error(`p2 第 ${i + 1} 项两种判法不一致`);
    });
    evs.forEach(([ct, x], i) => {
      if (byInterval[i]) return;
      const early = radar(0.9, 1, { t: ct, x }).t;
      const late = radar(-0.9, 1, { t: ct, x }).t;
      if (early * late >= 0) throw new Error(`p2 第 ${i + 1} 项：类空却没有颠倒先后`);
    });
    const p2 = chosen(byInterval);

    // p3（c = 1，分钟、光分；「碰到大气层」在原点）
    const gap = (v: number): number => radar(v, 1, { t: 14, x: 14 }).t - radar(v, 1, { t: 7, x: 0 }).t;
    agree(gap(0), 7, 'p3 地球的说法');
    const p3 = agree(bisect((v) => gap(v) + 7, 0.01, 0.99), 4 / 5, 'p3');
    agree(gamma(p3) * (7 - 14 * p3), -7, 'p3 验算');

    // p4：到两条光线的距离 (p, q)（厘米）→ 图上的 (ct, x)
    const reading = (p: number, q: number): number => {
      const ct = (p + q) / Math.SQRT2;
      const x = (q - p) / Math.SQRT2;
      return ct * clockRate(x / ct, 1);
    };
    const p4 = agree(reading(9, 16) / reading(2, 8), Math.sqrt((9 * 16) / (2 * 8)), 'p4');
    agree(reading(16, 9) / reading(2, 8), p4, 'p4 换一边');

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
