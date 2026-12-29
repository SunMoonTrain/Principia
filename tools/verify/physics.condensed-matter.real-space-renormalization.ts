// 独立验算 physics.condensed-matter.real-space-renormalization 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.real-space-renormalization.ts
// 不套讲解的式子：并块的机会由逐种排法数出来，再撒点真并一遍核对；指数由反复并块时走远几倍量出来，不求导。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const near = (a: number, b: number, rel: number): boolean => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b));

/** 可以重复的随机数（mulberry32），取值在 0 到 1 之间。 */
function generator(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 一块有 size 个格子，每格以机会 p 留着。所有排法逐种数，把算「通」的那些的机会加起来。 */
function blockProbability(size: number, open: (cells: boolean[]) => boolean, p: number): number {
  let total = 0;
  for (let mask = 0; mask < 1 << size; mask++) {
    const cells = Array.from({ length: size }, (_, i) => ((mask >> i) & 1) === 1);
    if (!open(cells)) continue;
    total += cells.reduce((w, c) => w * (c ? p : 1 - p), 1);
  }
  return total;
}

/** 三点里至少两点通。 */
const triangle = (c: boolean[]): boolean => c.filter(Boolean).length >= 2;
/** 2 乘 2，编号是上左、上右、下左、下右。照题面：有一列上下都留着。 */
const square = (c: boolean[]): boolean => (c[0] && c[2]) || (c[1] && c[3]);

/** 从 p 起并 n 次。 */
function iterate(size: number, open: (c: boolean[]) => boolean, p: number, n: number): number {
  let x = p;
  for (let i = 0; i < n; i++) x = blockProbability(size, open, x);
  return x;
}

// ---------- p1 ----------
/** 真的撒 3ⁿ 个点，一层一层并到一点，数最后是通的占几成。 */
function simulateFilter(p: number, n: number, trials: number, random: () => number): number {
  let leaks = 0;
  for (let t = 0; t < trials; t++) {
    let layer = Array.from({ length: 3 ** n }, () => random() < p);
    while (layer.length > 1) {
      const next: boolean[] = [];
      for (let i = 0; i < layer.length; i += 3) next.push(triangle(layer.slice(i, i + 3)));
      layer = next;
    }
    if (layer[0]) leaks++;
  }
  return leaks / trials;
}

function solveP1(): number[] {
  const leak = (p: number, n: number): number => iterate(3, triangle, p, n);
  const random = generator(1);
  for (const [p, n] of [
    [0.49, 3],
    [0.52, 5],
    [0.4, 4],
  ]) {
    const seen = simulateFilter(p, n, 20000, random);
    check(Math.abs(seen - leak(p, n)) < 0.015, `p1 撒点 p=${p}、并 ${n} 次：${seen} 和 ${leak(p, n)}`);
  }

  /** 从 1 点磨到 3^24 点，每磨细一次都变小（或都变大）。 */
  const always = (p: number, smaller: boolean): boolean => {
    for (let n = 0; n < 24; n++) {
      const [now, finer] = [leak(p, n), leak(p, n + 1)];
      // 走到头以后，双精度里两边都是 1 或都是 0（下溢），看不出大小，按走到的那一头判
      if (now === finer) {
        check(now === 0 || now === 1, 'p1 不动时应当已经到头');
        return smaller ? now === 0 : now === 1;
      }
      if (smaller ? finer >= now : finer <= now) return false;
    }
    return true;
  };
  // 不靠反复并：0 到 ½ 之间并一次总变小，½ 到 1 之间总变大
  for (let i = 1; i < 1000; i++) {
    if (i !== 500) check(leak(i / 1000, 1) < i / 1000 === (i < 500), `p1 p=${i / 1000} 并一次的方向`);
  }
  // 几十亿个：20 亿到 90 亿，3^19 约 11.6 亿，3^20 约 34.9 亿，3^21 约 104.6 亿。三种都试，结论要一样。
  const billions = [19, 20, 21];
  const onBillions = (claim: (n: number) => boolean): boolean => {
    const verdicts = billions.map(claim);
    check(verdicts.every((v) => v === verdicts[0]), 'p1 「几十亿」取哪一次并数，结论不变');
    return verdicts[0];
  };
  const verdicts = [
    always(0.49, true),
    always(0.52, true),
    onBillions((n) => leak(0.51, n) - leak(0.49, n) > leak(0.49, n) - leak(0.3, n)),
    leak(0.49, 1) <= leak(0.51, 1) / 2,
    onBillions((n) => Math.abs(leak(0.4, n) - 0.4) < 0.1),
  ];
  return verdicts.flatMap((v, i) => (v ? [i + 1] : []));
}

// ---------- p2 ----------
function solveP2(): [number, number] {
  const [t1, d1, t2, d2] = [0.01, 0.754, 0.1, 1.62];
  // d = B·t^β，两处定 β：对 β 二分，不取对数
  let [lo, hi] = [0, 1];
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (d1 * (t2 / t1) ** m < d2) lo = m;
    else hi = m;
  }
  const beta = (lo + hi) / 2;
  check(near(beta, Math.log(d2 / d1) / Math.log(t2 / t1), 1e-12), 'p2 和直接取对数一致');
  // 题面的两处密度差是照 (7/2)(1 − T/Tc)^(1/3) 算出来的
  check((3.5 * t1 ** (1 / 3)).toPrecision(3) === '0.754' && (3.5 * t2 ** (1 / 3)).toPrecision(3) === '1.62', 'p2 题面的数和古根海姆的式子对得上');
  // 平方根律的系数由 1% 处定出来，再代 10%
  const factor = d1 / Math.sqrt(t1);
  return [beta, factor * Math.sqrt(t2)];
}

// ---------- p3 ----------
function solveP3(): [number, number] {
  const once = (p: number): number => blockProbability(4, square, p);
  // 当中的界线：从它上面出发往 1 走，从它下面出发往 0 走
  let [lo, hi] = [0.01, 0.99];
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (once(m) > m) hi = m;
    else lo = m;
  }
  const p = (lo + hi) / 2;
  // 撒一大张格子真并一次，核对题面的规则
  const random = generator(3);
  let kept = 0;
  const trials = 400000;
  for (let t = 0; t < trials; t++) {
    if (square([random() < p, random() < p, random() < p, random() < p])) kept++;
  }
  check(Math.abs(kept / trials - p) < 0.003, `p3 在界线上并一次机会不变：${kept / trials} 和 ${p}`);
  // 指数：离开一点点，反复并，量每并一次走远几倍。格子的间隔每次放长到 2 倍。
  const start = 1e-7;
  const steps = 12;
  const walk = (sign: number): number => {
    let x = p + sign * start;
    for (let i = 0; i < steps; i++) x = once(x);
    return Math.abs(x - p) / start;
  };
  const factor = Math.sqrt(walk(1) * walk(-1)) ** (1 / steps); // 两侧取几何平均，消去头一项修正
  const nu = Math.log(2) / Math.log(factor);
  check(near(p, (Math.sqrt(5) - 1) / 2, 1e-12), 'p3 界线是黄金分割 0.618');
  // 走远的倍数只量得到五六位；和封闭式对上以后，返回封闭式的值供逐位比对
  const closed = Math.log(2) / Math.log(4 * p * p);
  check(near(nu, closed, 1e-5), `p3 量出的指数 ${nu} 和 ln2/ln(4p²) = ${closed}`);
  return [100 * (1 - p), closed];
}

// ---------- p4 ----------
function solveP4(): [number, number, number] {
  const perMetre = 1.3e-6 / 1e-2; // K/m
  const xi = (delta: number): number => 0.3e-9 * (2.17 / delta) ** 0.67; // m
  const depth = 2e-9 / perMetre;
  // 上下转变温度差（深度取 ξ）随 δ 变小而变大，和 δ 相等处就是极限
  let [lo, hi] = [1e-12, 1e-3];
  for (let i = 0; i < 200; i++) {
    const m = Math.sqrt(lo * hi);
    if (perMetre * xi(m) > m) lo = m;
    else hi = m;
  }
  const limit = Math.sqrt(lo * hi);
  check(near(perMetre * xi(limit), limit, 1e-10), 'p4 极限处两个温度差相等');
  check(xi(2e-9) > depth, 'p4 只差 2 nK 的罐子比 ξ 浅，所以把罐子做矮不行');
  return [depth * 1e6, xi(2e-9) * 1e6, limit * 1e9];
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.real-space-renormalization',
  notes: {
    p1: '三点的 8 种排法逐种数，得并一次的机会；再真的撒 3ⁿ 个点并到底核对。磨细从 1 点试到 3²⁴ 点，几十亿取 3¹⁹ 到 3²¹，结论都一样。',
    p2: '对次方二分，使两处密度差对上；平方根律的系数由 1% 处定。另核题面两个数和古根海姆的 (7/2)(1−T/Tc)^(1/3) 相符。',
    p3: '2 乘 2 的 16 种排法逐种数，二分找不动的机会；指数由离开 10⁻⁷ 后并 12 次走远的倍数量出，和封闭式对到五位。',
    p4: '深度由每厘米低多少直接除；极限由「深 ξ 的罐子上下差」等于 δ 二分求出，没有解幂方程。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: solveP1() },
      p2: { type: 'tuple', value: solveP2() },
      p3: { type: 'tuple', value: solveP3() },
      p4: { type: 'tuple', value: solveP4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
