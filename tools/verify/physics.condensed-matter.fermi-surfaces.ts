// 独立验算 physics.condensed-matter.fermi-surfaces 的 p1–p4（简单题、中等题）。
// 不套讲解的昂萨格条件：平面里的电子在磁场里就是一串等间隔的谐振子能级，每一级每平方米装 eB/h 个（一种自旋）。
// 间隔由热力学势随 1/B 的摆动逐点量出来，面积占几成由「填满几个」数出来。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.fermi-surfaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const H = 6.62607015e-34;
const HBAR = H / (2 * Math.PI);
const E = 1.602176634e-19;
const ME = 9.1093837e-31;
const KB = 1.380649e-23;

/** 一片薄金属：每平方米 n 个电子，平分在 pockets 个一样的圈里，两个方向的质量是 mx、my（以电子质量为单位）。 */
interface Film {
  n: number;
  pockets: number;
  mx: number;
  my: number;
  temperature: number;
}

/** 磁场是 b 时的热力学势里随 b 摆动的一份（每平方米）。能级是 ħω(j + 1/2)，ω = eB/√(mx my)。 */
function swing(film: Film, b: number): number {
  const mass = Math.sqrt(film.mx * film.my) * ME;
  // 没有磁场时由个数定费米能：每个圈、每种自旋每单位能量 mass/(2πħ²) 个
  const mu = (film.n / (2 * film.pockets)) * ((2 * Math.PI * HBAR * HBAR) / mass);
  const step = (HBAR * E * b) / mass;
  const t = KB * film.temperature;
  let sum = 0;
  for (let j = 0; (j + 0.5) * step < mu + 60 * t; j++) {
    const x = (mu - (j + 0.5) * step) / t;
    sum -= t * (x > 40 ? x : Math.log1p(Math.exp(x)));
  }
  const smooth = -(mu * mu) / (2 * step) - ((Math.PI * t) ** 2 / 6) / step;
  return ((2 * film.pockets * E * b) / H) * (sum - smooth);
}

/** 相邻两次摆动在 1/B 上隔多远（1/T）：找出一段 1/B 里的极大，取平均间隔。磁场照表上的读数，表显示真实磁场的 gauge 倍。 */
function interval(film: Film, gauge = 1): number {
  const [from, to, steps] = [1 / 12, 1 / 5, 6000];
  const y: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const inv = from + ((to - from) * i) / steps;
    y.push(swing(film, 1 / inv / gauge) * inv * inv);
  }
  const tops: number[] = [];
  for (let i = 1; i < steps; i++) if (y[i] > y[i - 1] && y[i] >= y[i + 1]) tops.push(from + ((to - from) * i) / steps);
  check(tops.length >= 3, '看得见至少三次摆动');
  return (tops[tops.length - 1] - tops[0]) / (tops.length - 1);
}

/** 峰的位置 1/B 排成一条直线 1/B = c·(j + δ)，返回 δ 的小数部分（0 到 1）。 */
function offset(fields: number[]): number {
  const y = fields.map((b) => 1 / b);
  const mean = y.reduce((s, v) => s + v, 0) / y.length;
  const mid = (y.length - 1) / 2;
  let [num, den] = [0, 0];
  y.forEach((v, i) => {
    num += (i - mid) * (v - mean);
    den += (i - mid) ** 2;
  });
  const start = mean / (num / den) - mid;
  return start - Math.floor(start + 0.25);
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.fermi-surfaces',
  notes: {
    p1: '两种办法。一是六个频率各倒推半径之比，看谁最接近五分之一：2.1 给 0.189，下一个 3.15 给 0.232。二是拿两片薄片，费米圆的半径差 5 倍，能级逐级加出热力学势，量两次极大的间隔，差 25 倍，所以脖子约 2.34×10³ T，最近的也是 2.1。忘了平方得 11.7，谱上没有。',
    p2: '五件事各取一片薄片（每平方米 1.2×10^17 个，质量 0.06 或 0.24 倍），能级逐级加起来得热力学势，从 1/12 到 1/5 扫 1/B，量两次极大的间隔。压扁到四分之一（质量 4 倍）、改成四比一的椭圆、升温到 4 倍，间隔一点没动；分成四个圆变成 4 倍。表坏了的一项：样品不变，表上的磁场从 5 到 12 特斯拉，真实的磁场是它的 4 倍，照表上的读数量间隔，也是 4 倍。同事说的电子剩四分之一也核了，是 4 倍。所以 B、D。',
    p3: '一级每平方米装 B/(h/e) 个（一种自旋），磁场等于频率时一级正好装满这一圈，乘一格的面积就是占几成：1.904%。0.10 除以 2 倍的它得 2.626；用取整后的 1.9% 得 2.63，填 2.6、2.63 都判对。常见的错：不除 2 得 110、5.3，都判错。',
    p4: '两张各拟合直线，读出零头：0.53、0.01，照题面保留一位小数是 0.5、0。另一种办法：从能级 (j + 1/2)B 和 √(jB) 各造出四个峰，找和表上最合的，得到的零头也是 0.5 和 0。固定磁场，石墨烯能级之比是 3，n 是 9。1 号填 0.53 也判对。',
  },
  compute() {
    // ---------- p1 ----------
    const spectrum = [2.1, 3.15, 3.38, 3.94, 4.09, 5.05];
    const nearest = (target: number, of: (f: number) => number) =>
      spectrum.reduce((best, f) => (Math.abs(of(f) - target) < Math.abs(of(best) - target) ? f : best));
    // 一：由每个频率倒推半径之比
    const byRadius = nearest(1 / 5, (f) => Math.sqrt(f / 58.5));
    // 二：两片薄片，费米圆的半径差 5 倍，电子的个数就差 25 倍，直接量间隔
    const circle: Film = { n: 5e17, pockets: 1, mx: 0.06, my: 0.06, temperature: 1 };
    const shrink = interval({ ...circle, n: circle.n / 25 }) / interval(circle);
    agree(shrink, 25, 'p1：半径五分之一的圆，间隔', 0.5);
    const byLevels = nearest(58.5 / shrink, (f) => f);
    check(byRadius === byLevels, 'p1：两种办法挑出同一个');

    // ---------- p2 ----------
    const before: Film = { n: 1.2e17, pockets: 1, mx: 0.06, my: 0.06, temperature: 1 };
    const base = interval(before);
    const moved = (change: Partial<Film>) => interval({ ...before, ...change }) / base;
    const [flat, split, oval, gauge, warm] = [
      moved({ mx: 0.24, my: 0.24 }),
      moved({ pockets: 4 }),
      // 半轴正比于 √质量：长是宽的四倍，质量之比是 16
      moved({ mx: 0.24, my: 0.015 }),
      interval(before, 1 / 4) / base,
      moved({ temperature: 4 }),
    ];
    agree(moved({ n: 3e16 }), 4, 'p2：同事说的，电子剩四分之一', 0.05);
    const fourfold = (r: number) => Math.abs(r - 4) < 0.05;
    for (const r of [flat, oval, warm]) agree(r, 1, 'p2：间隔不变的三项', 0.002);
    const p2 = chosen([flat, split, oval, gauge, warm].map(fourfold));

    // ---------- p3 ----------
    const cell = 0.3823e-9 * 0.3887e-9;
    const share = (530 / 4.136e-15) * cell;

    // ---------- p4 ----------
    const sheets = [
      [4.44, 3.64, 3.08, 2.67],
      [5.0, 4.0, 3.33, 2.86],
    ].map(offset);
    check(Math.abs(sheets[0] - 0.5) < 0.05 && Math.abs(sheets[1]) < 0.05, 'p4：一张在半整数，一张在整数');
    const gammas = sheets.map((d) => Math.round(d * 10) / 10 + 0);
    // 另一种办法：平常的能级 (j + 1/2)B、石墨烯的 √(jB) 碰上固定的费米能，造出四个峰，和表上的比
    const misfit = (fields: number[], shift: number) => {
      let best = Infinity;
      for (let j = 1; j < 20; j++) {
        const top = fields[0] * (j + shift);
        best = Math.min(best, Math.max(...fields.map((b, i) => Math.abs(top / (j + i + shift) - b))));
      }
      return best;
    };
    check(misfit([4.44, 3.64, 3.08, 2.67], 0.5) < 0.01 && misfit([4.44, 3.64, 3.08, 2.67], 0) > 0.02, 'p4：1 号是平常的电子');
    check(misfit([5.0, 4.0, 3.33, 2.86], 0) < 0.01 && misfit([5.0, 4.0, 3.33, 2.86], 0.5) > 0.02, 'p4：2 号是石墨烯');
    // 能级正比于 √n：找出是第 1 级三倍的那一级
    let level = 1;
    while (Math.sqrt(level) < 3 - 1e-9) level++;

    return {
      p1: { type: 'number', value: byRadius },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [(100 * 1.1) / 2, 100 * share, 0.1 / (2 * share)] },
      p4: { type: 'tuple', value: [...gammas, level] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
