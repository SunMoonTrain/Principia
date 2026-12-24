// 独立验算 math.ode.limit-cycles 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.limit-cycles.ts
// 极限环的半径不由 r′ = 0 读出，而是从许多初值积分，看轨线最后落到哪里。

import { fileURLToPath } from 'node:url';
import { infOfPredicate, runVerification, type Verification } from './lib.ts';
import { eig2, rk4, rk4Vec, solveLinear } from './math.ode._numeric.ts';

/** 整系数多项式 −y + x·g(x² + y²) 展开后各项 x^i y^j 的系数，g 的系数从常数项写起。 */
const expandXdot = (g: number[]): Map<string, number> => {
  const add = (m: Map<string, number>, i: number, j: number, c: number): void => {
    m.set(`${i},${j}`, (m.get(`${i},${j}`) ?? 0) + c);
  };
  const out = new Map<string, number>([['0,1', -1]]);
  let power = new Map<string, number>([['0,0', 1]]); // (x² + y²)^k
  g.forEach((c) => {
    for (const [key, v] of power) {
      const [i, j] = key.split(',').map(Number);
      add(out, i + 1, j, c * v);
    }
    const next = new Map<string, number>();
    for (const [key, v] of power) {
      const [i, j] = key.split(',').map(Number);
      add(next, i + 2, j, v);
      add(next, i, j + 2, v);
    }
    power = next;
  });
  return out;
};

/** 从一串初值积分 r′ = g(r) 到 T，收集落到的正的极限（去掉趋于 0 的），四舍五入后去重。 */
const limits = (g: (r: number) => number, starts: number[], T = 60): number[] => {
  const out: number[] = [];
  for (const r0 of starts) {
    const r = rk4((_, r) => g(r), 0, r0, T, 60_000);
    const r2 = rk4((_, r) => g(r), 0, r0, T + 10, 70_000);
    if (!Number.isFinite(r) || r < 1e-3 || Math.abs(r - r2) > 1e-9) continue;
    if (!out.some((v) => Math.abs(v - r) < 1e-6)) out.push(r);
  }
  return out.sort((a, b) => a - b);
};

export const verification: Verification = {
  lesson: 'math.ode.limit-cycles',
  notes: {
    p1:
      'g 的次数从 1 往上试：m 次的 g 在 m + 1 个不同的点上都为零时，解线性方程组只得零多项式，所以 3 次以下凑不出 4 个正根；4 次取 g(s) = (s − 1)(s − 2)(s − 3)(s − 4)，正反两个时间方向积分，数到 4 个极限环。' +
      '右边的次数用两种办法求：逐项展开取最高的 i + j；沿射线 (λ, 2λ) 取整数点做高阶差分，看几阶以后恒为零。',
    p2: '对五个 s，从 (3 − s, 0) 出发积直角坐标的方程组到 t = 60，看离原点的距离是不是趋于零；再从 r = |3 − s| 积 r′ = r(r − 1)(3 − r)，两种办法要一致。',
    p3: '从 r = 0.05 到 5 每隔 0.1（错开 0.013）取初值积 r′ = r(r − 1)(r − 2)(3 − r) 到 t = 60，收集轨线落到的不同半径：只有被两侧吸过来的圆才会被落到。',
    p4: '对 μ 求「[[0, 1], [−1, μ]] 的两个特征值都是实数」的下确界（[0, 10] 上细扫再二分）。',
  },
  compute() {
    // p1
    // 次数不到 4 的 g 不会有 4 个正根：在 m + 1 个点上为零就恒为零
    for (let m = 1; m <= 3; m++) {
      const pts = Array.from({ length: m + 1 }, (_, i) => i + 1);
      const sol = solveLinear(
        pts.map((s) => pts.map((_, k) => s ** k)),
        pts.map(() => 0),
      );
      if (sol.some((c) => !(Math.abs(c) < 1e-12))) throw new Error('p1：不该有非零解');
    }
    const g4 = [24, -50, 35, -10, 1]; // (s − 1)(s − 2)(s − 3)(s − 4)
    const g = (s: number): number => g4.reduce((acc, c, k) => acc + c * s ** k, 0);
    const from = Array.from({ length: 22 }, (_, i) => 0.1 + 0.1 * i + 0.013);
    const cycles = [...limits((r) => -r * g(r * r), from.filter((r) => r < 2)), ...limits((r) => r * g(r * r), from.filter((r) => r < 1.9))];
    if (cycles.length !== 4) throw new Error('p1：极限环不是 4 个，是 ' + cycles.length);
    const byExpand = Math.max(
      ...[...expandXdot(g4)].filter(([, c]) => c !== 0).map(([key]) => key.split(',').reduce((s, v) => s + Number(v), 0)),
    );
    const byDifference = ((): number => {
      const val = (l: bigint): bigint => {
        const s = 5n * l * l;
        return -2n * l + l * g4.reduce((acc, c, k) => acc + BigInt(c) * s ** BigInt(k), 0n);
      };
      let row = Array.from({ length: 24 }, (_, i) => val(BigInt(i)));
      let deg = -1;
      while (row.some((v) => v !== 0n)) {
        row = row.slice(1).map((v, i) => v - row[i]);
        deg++;
      }
      return deg;
    })();
    if (byExpand !== byDifference) throw new Error('p1：两种办法求的次数不一样');

    // p2
    const p2: number[] = [];
    [2.5, 4.5, 3.5, 6, 1.5].forEach((s, k) => {
      const F = (_: number, [x, y]: number[]): number[] => {
        const q = Math.hypot(x, y);
        const rate = (q - 1) * (3 - q);
        return [-y + x * rate, x + y * rate];
      };
      const byPlane = Math.hypot(...rk4Vec(F, 0, [3 - s, 0], 60, 60_000)) < 1e-6;
      const byRadius = rk4((_, r) => r * (r - 1) * (3 - r), 0, Math.abs(3 - s), 60, 60_000) < 1e-6;
      if (byPlane !== byRadius) throw new Error('p2：两种办法对不上');
      if (byPlane) p2.push(k + 1);
    });

    // p3
    const starts = Array.from({ length: 50 }, (_, i) => 0.05 + 0.1 * i + 0.013);
    const p3 = limits((r) => r * (r - 1) * (r - 2) * (3 - r), starts);

    // p4
    const p4 = infOfPredicate(
      (mu) =>
        eig2([
          [0, 1],
          [-1, mu],
        ]).every((e) => e.im === 0),
      0,
      10,
      200_000,
    );

    return {
      p1: { type: 'number', value: byExpand },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'set', value: p3 },
      p4: { type: 'number', value: p4 ?? NaN },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
