// 独立验算 physics.quantum-field-theory.quark-confinement 的 p1–p4（简单题、中等题）。
// 不引讲解的面积律和转着的弦的公式：小格子把 24 条边的全部放法枚举一遍，大格子由每条边的奇偶数出方格，
// 弦按一小截一小截的能量、角动量数值积分，倒推张力和长度。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.quark-confinement.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, integrate } from './physics.newtonian-mechanics._nm.ts';

type Square = { x: number; y: number; side: number };

/** n×n 格子的边：横边 (x, y) 从 (x, y) 到 (x+1, y)，竖边 (x, y) 从 (x, y) 到 (x, y+1)。 */
const across = (n: number, x: number, y: number): number => y * n + x;
const upright = (n: number, x: number, y: number): number => n * (n + 1) + y * (n + 1) + x;

/** 一个方圈上的边，每条出现一次。 */
function rim(n: number, q: Square): number[] {
  const edges: number[] = [];
  for (let i = 0; i < q.side; i++) {
    edges.push(across(n, q.x + i, q.y), across(n, q.x + i, q.y + q.side));
    edges.push(upright(n, q.x, q.y + i), upright(n, q.x + q.side, q.y + i));
  }
  return edges;
}

/** 几个圈的边全部乘起来，出现奇数次的边留下。 */
function oddEdges(n: number, loops: Square[]): Set<number> {
  const odd = new Set<number>();
  for (const q of loops) for (const e of rim(n, q)) if (!odd.delete(e)) odd.add(e);
  return odd;
}

/** 边框不相接的 3×3 格子，24 条边的 2²⁴ 种放法一种一种走（每次只翻一条边），求几个乘积的平均。 */
function enumerate(beta: number, products: Square[][]): number[] {
  const n = 3;
  const total = 2 * n * (n + 1);
  const cellsOf: number[][] = Array.from({ length: total }, () => []);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) for (const e of rim(n, { x, y, side: 1 })) cellsOf[e].push(y * n + x);
  const member = products.map((p) => {
    const odd = oddEdges(n, p);
    return Array.from({ length: total }, (_, e) => odd.has(e));
  });
  const cell = new Array<number>(n * n).fill(1);
  const sign = products.map(() => 1);
  // 按方格之和 s 归堆，最后再乘权重
  const count = new Array<number>(2 * n * n + 1).fill(0);
  const signed = products.map(() => new Array<number>(2 * n * n + 1).fill(0));
  let s = n * n;
  for (let k = 0; k < 2 ** total; k++) {
    if (k > 0) {
      const e = 31 - Math.clz32(k & -k);
      for (const c of cellsOf[e]) {
        cell[c] = -cell[c];
        s += 2 * cell[c];
      }
      for (let i = 0; i < sign.length; i++) if (member[i][e]) sign[i] = -sign[i];
    }
    count[s + n * n]++;
    for (let i = 0; i < sign.length; i++) signed[i][s + n * n] += sign[i];
  }
  const weigh = (h: number[]): number => h.reduce((sum, c, j) => sum + c * Math.exp(beta * (j - n * n)), 0);
  return signed.map((h) => weigh(h) / weigh(count));
}

/** 哪些方格合起来，使每条边都出现偶数次：从左边框往右一格一格推，数一共几格。 */
function cellsNeeded(n: number, loops: Square[]): number {
  const odd = oddEdges(n, loops);
  let cells = 0;
  for (let y = 0; y < n; y++) {
    let chosen = false;
    for (let x = 0; x < n; x++) {
      if (odd.has(upright(n, x, y))) chosen = !chosen;
      if (chosen) cells++;
    }
    check(chosen === odd.has(upright(n, n, y)), `第 ${y} 行推到右边框对得上`);
  }
  return cells;
}

const G = 9.8;
const GEV = 1.602e-10;
const HBARC = 0.1973;

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.quark-confinement',
  notes: {
    p1: '10¹² 吉电子伏是 160.2 焦，除以 0.98 牛得 163.5 米；除以 0.14 得 7.14 万亿个。题面说保留三位，填 163、164（差一位）、7.14 都应当判对。',
    p2: '取圈宽 r，令 t 很大，看每多一步 t 多出多少，再让 r 到一百万。A、D 每步多出 0，C 停在 100，B、E 一直涨。D 在 r = t 时像周长，r 取定时 t 再长也不多出来，V = 0。',
    p3: '弦切成小截数值积分，角动量对质量平方的斜率由两端点定，倒推张力 0.879 吉电子伏每飞米，14.4 吨；由质量量出长度 1.42 飞米。要是把自旋 4 直接当弦的角动量，长度是 1.51，四舍五入是 1.5，和 1.4 分在两边。',
    p4: '3×3 格子的 2²⁴ 种放法全枚举，嵌套的圈平均正好是夹在中间的方格数次方；30×30 的格子上数方格：36 格对 100 格，比值 0.9^−64 = 848；挪 5 格时又是 100 格。',
  },
  compute() {
    // p1
    const joule = 1e12 * GEV;
    const height = joule / (0.1 * G);
    const pions = 1e12 / 0.14 / 1e12;

    // p2：r 取定，t 很大时每多一步多出多少
    const worlds: ((r: number, t: number) => number)[] = [
      (r, t) => 0.3 * (r + t),
      (r, t) => 5 * (r + t) + 0.001 * r * t,
      (r, t) => (100 * r * t) / (r + 1),
      (r, t) => (5 * r * t) / (r + t),
      (r, t) => 0.2 * t * Math.log(1 + r),
    ];
    const pull = (f: (r: number, t: number) => number, r: number): number => f(r, 1e13) / 1e13;
    // 有上限的，r 从 10⁶ 到 10¹² 几乎不变；没有上限的还在涨（对数只涨一倍）
    const grows = worlds.map((f) => pull(f, 1e9) - pull(f, 1e5) > 0.5);

    // p3：弦长 1、张力 1 时的质量和角动量；换元 v = sin θ 去掉端点的奇异
    const half = Math.PI / 2;
    const m1 = integrate(() => 1, 0, half, 8); // ∫dv/√(1−v²)，两半合起来乘 2R = 1
    const j1 = 2 * 0.25 * integrate((th) => Math.sin(th) ** 2, 0, half, 40);
    // M = σL·m1，J = σL²·j1/ħc，斜率 J/M² = j1/(m1²σ ħc)
    const slope = (4 - 1) / (1.967 ** 2 - 0.775 ** 2);
    const sigma = j1 / (m1 * m1 * slope * HBARC);
    agree(sigma, 0.879, '张力（吉电子伏每飞米）', 1e-3);
    const tonnes = (sigma * GEV) / 1e-15 / G / 1000;
    const length = 1.967 / (sigma * m1);
    const byspin = Math.sqrt((4 * HBARC) / (sigma * j1));
    agree(byspin, 1.512, '拿自旋 4 直接当弦的角动量', 2e-3);

    // p4
    const beta = 0.7;
    const th = Math.tanh(beta);
    const cases: { loops: Square[]; cells: number }[] = [
      { loops: [{ x: 0, y: 0, side: 1 }], cells: 1 },
      { loops: [{ x: 0, y: 0, side: 3 }], cells: 9 },
      { loops: [{ x: 0, y: 0, side: 3 }, { x: 1, y: 1, side: 1 }], cells: 8 },
      { loops: [{ x: 0, y: 0, side: 3 }, { x: 0, y: 0, side: 2 }], cells: 5 },
      { loops: [{ x: 0, y: 0, side: 2 }, { x: 1, y: 1, side: 2 }], cells: 6 },
    ];
    enumerate(beta, cases.map((c) => c.loops)).forEach((mean, i) => {
      agree(mean, th ** cases[i].cells, `枚举第 ${i + 1} 种`, 1e-10);
      check(cellsNeeded(3, cases[i].loops) === cases[i].cells, `数格第 ${i + 1} 种`);
    });
    const big: Square = { x: 5, y: 5, side: 10 };
    const nested = (shift: number): number => cellsNeeded(30, [big, { x: 6 + shift, y: 6, side: 8 }]);
    const alone = cellsNeeded(30, [big]);
    const ratio = 0.9 ** (nested(0) - alone);
    const same = Array.from({ length: 16 }, (_, k) => k).filter((k) => nested(k) === alone);
    check(same.length === 1, `只有一个挪法：${same.join('、')}`);

    return {
      p1: { type: 'tuple', value: [height, pions] },
      p2: { type: 'choice', value: grows.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [tonnes, length] },
      p4: { type: 'tuple', value: [ratio, same[0]] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
