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

/** 相邻两次摆动在 1/B 上隔多远（1/T）：找出一段 1/B 里的极大，取平均间隔。 */
function interval(film: Film): number {
  const [from, to, steps] = [1 / 12, 1 / 5, 6000];
  const y: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const inv = from + ((to - from) * i) / steps;
    y.push(swing(film, 1 / inv) * inv * inv);
  }
  const tops: number[] = [];
  for (let i = 1; i < steps; i++) if (y[i] > y[i - 1] && y[i] >= y[i + 1]) tops.push(from + ((to - from) * i) / steps);
  check(tops.length >= 3, 'p2：看得见至少三次摆动');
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
    p1: '频率正比于面积、面积正比于半径平方，0.1895，填 0.19。忘了开方得 0.036，判错。',
    p2: '五种手脚各取一片真的薄片（每平方米 1.2×10^17 个，质量 0.3 或 0.06 倍），能级逐级加起来得热力学势，从 1/12 到 1/5 扫 1/B，量两次极大的间隔。压扁、升温、改成三比一的椭圆，间隔一点没动；分成四个圆变成 4 倍，少一半变成 2 倍。所以 B、D。',
    p3: '一级每平方米装 B/(h/e) 个（一种自旋），磁场等于频率时一级正好装满这一圈，乘一格的面积就是占几成：1.904%。0.10 除以 2 倍的它得 2.626；用取整后的 1.9% 得 2.63，填 2.6、2.63 都判对。常见的错：不除 2 得 110、5.3，都判错。',
    p4: '两张各拟合直线，把 1/B 除以间隔：1 号落在半整数，2 号落在整数。平常的电子能级是 (j + 1/2)，峰在半整数；石墨烯能级正比于 √(nB)，峰在整数，所以是 2 号。固定磁场，能级之比是 3，n 是 9。',
  },
  compute() {
    // ---------- p1 ----------
    const ratio = Math.sqrt(2.1e3 / 5.85e4);

    // ---------- p2 ----------
    const before: Film = { n: 1.2e17, pockets: 1, mx: 0.06, my: 0.06, temperature: 1 };
    const base = interval(before);
    const moved = (change: Partial<Film>) => interval({ ...before, ...change }) / base;
    const same = (r: number) => Math.abs(r - 1) < 0.002;
    const [flat, split, warm, half, oval] = [
      moved({ mx: 0.3, my: 0.3 }),
      moved({ pockets: 4 }),
      moved({ temperature: 2 }),
      moved({ n: 6e16 }),
      // 半轴正比于 √质量：长是宽的三倍，质量之比是 9
      moved({ mx: 0.18, my: 0.02 }),
    ];
    agree(split, 4, 'p2：四个圆的间隔', 0.02);
    agree(half, 2, 'p2：少一半的间隔', 0.02);
    const p2 = chosen([!same(flat), !same(split), !same(warm), !same(half), !same(oval)]);

    // ---------- p3 ----------
    const cell = 0.3823e-9 * 0.3887e-9;
    const share = (530 / 4.136e-15) * cell;

    // ---------- p4 ----------
    const sheets = [
      [4.44, 3.64, 3.08, 2.67],
      [5.0, 4.0, 3.33, 2.86],
    ].map(offset);
    check(Math.abs(sheets[0] - 0.5) < 0.05 && Math.abs(sheets[1]) < 0.05, 'p4：一张在半整数，一张在整数');
    const graphene = sheets.findIndex((d) => Math.abs(d) < 0.05) + 1;
    // 能级正比于 √n：找出是第 1 级三倍的那一级
    let level = 1;
    while (Math.sqrt(level) < 3 - 1e-9) level++;

    return {
      p1: { type: 'number', value: ratio },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [(100 * 1.1) / 2, 100 * share, 0.1 / (2 * share)] },
      p4: { type: 'tuple', value: [graphene, level] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
