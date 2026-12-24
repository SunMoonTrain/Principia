// 独立验算 math.ode.series-solutions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.series-solutions.ts
// 级数系数用通用的办法算：把级数代进算子，按次幂逐个令系数为零（seriesCoefficients），不先手推递推公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { rk4VecAccurate, seriesCoefficients } from './math.ode._numeric.ts';

/** 多项式（系数从常数项起）的全部复根，Durand–Kerner 迭代；返回每个根的模。 */
function rootModuli(coef: number[]): number[] {
  const n = coef.length - 1;
  const lead = coef[n];
  const c = coef.map((x) => x / lead);
  type C = [number, number];
  const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
  const div = (a: C, b: C): C => {
    const d = b[0] * b[0] + b[1] * b[1];
    return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
  };
  const evalP = (z: C): C => {
    let v: C = [1, 0];
    for (let k = n - 1; k >= 0; k--) v = [mul(v, z)[0] + c[k], mul(v, z)[1]];
    return v;
  };
  let roots: C[] = Array.from({ length: n }, (_, k) => {
    const t = (2 * Math.PI * k) / n + 0.4;
    return [0.9 * Math.cos(t), 0.9 * Math.sin(t)];
  });
  for (let it = 0; it < 500; it++)
    roots = roots.map((z, i) => {
      let den: C = [1, 0];
      roots.forEach((w, j) => {
        if (j !== i) den = mul(den, sub(z, w));
      });
      return sub(z, div(evalP(z), den));
    });
  return roots.map(([x, y]) => Math.hypot(x, y));
}

export const verification: Verification = {
  lesson: 'math.ode.series-solutions',
  notes: {
    p1: '算子 y″ − 2y，取 a₀ = 1、a₁ = 0，按次幂逐个令系数为零求到 a₄。',
    p2: '本节的定理：在 c 展开管到 Q = 1/(x(10 − x)) 离 c 最近的奇点（Durand–Kerner 求平移后的多项式的根的模）。办法一：把 (0, 10) 分成步长 0.005 的格点，从 1 起逐层找能到的展开点，第几层管到 9.99。办法二：不分格点，记第 n 个展开点的上确界，逐次取 c + R(c)，看何时存在展开点管到 9.99。',
    p3: '算子 y″ − x²y，a₀ = 1、a₁ = 0，求到 a₈。',
    p4: '算子 y″ + xy′ + y，a₀ = 1、a₁ = 0，求出 60 项，在 x = 1 处求和；再用龙格-库塔法积方程到 1 核对。',
  },
  compute() {
    const p1 = seriesCoefficients([{ c: [1], d: 2 }, { c: [-2], d: 0 }], 0, 4, 1, 0)[4];
    // 在 c 处展开：x = c + u，x(10 − x) = c(10 − c) + (10 − 2c)u − u²，R(c) 是它离 u = 0 最近的根的模
    const radius = (c: number): number => Math.min(...rootModuli([c * (10 - c), 10 - 2 * c, -1]));
    const target = 9.99;
    // 办法一：格点上逐层搜索，展开点严格落在前一段的范围里
    const grid = Array.from({ length: 1999 }, (_, i) => (i + 1) * 0.005);
    const R = grid.map(radius);
    const reached = new Set<number>([199]); // grid[199] = 1
    let frontier = [199];
    let layers = 1;
    while (!frontier.some((i) => Math.abs(target - grid[i]) < R[i] - 1e-9)) {
      const next = new Set<number>();
      for (const i of frontier) grid.forEach((x, j) => Math.abs(x - grid[i]) < R[i] - 1e-9 && !reached.has(j) && next.add(j));
      next.forEach((j) => reached.add(j));
      frontier = [...next];
      layers++;
      if (layers > 50) throw new Error('p2：走不到 9.99');
    }
    // 办法二：能管到 9.99 的展开点的下确界 need；第 n 个展开点的上确界 sup（取不到）
    let lo = 1;
    let hi = 5;
    for (let k = 0; k < 60; k++) {
      const m = (lo + hi) / 2;
      if (m + radius(m) > target) hi = m;
      else lo = m;
    }
    let sup = 1 + radius(1);
    let p2 = 2;
    while (sup <= hi) {
      sup += radius(sup);
      p2++;
    }
    if (p2 !== layers) throw new Error('p2：两种办法对不上');
    const p3 = seriesCoefficients([{ c: [1], d: 2 }, { c: [0, 0, -1], d: 0 }], 0, 8, 1, 0)[8];
    const a = seriesCoefficients([{ c: [1], d: 2 }, { c: [0, 1], d: 1 }, { c: [1], d: 0 }], 0, 60, 1, 0);
    const p4 = a.reduce((s, an) => s + an, 0);
    const check = rk4VecAccurate((x, [y, v]) => [v, -x * v - y], 0, [1, 0], 1)[0];
    if (Math.abs(check - p4) > 1e-10) throw new Error('p4：级数的和与数值解对不上');
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
