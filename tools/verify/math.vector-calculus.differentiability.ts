// 独立验算 math.vector-calculus.differentiability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.differentiability.ts
// 偏导数用中心差分数值求；再核对线性近似的误差确实比位移小得多（误差和位移平方同阶）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { partial, rng, solve, type Fn } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.differentiability',
  notes: {
    p1: '把两次试探写成 z_x、z_y 的方程组，用高斯消元解出，再算朝正北 10 厘米的全微分；另一种：把正北的位移分解成两次试探位移的线性组合，用同样的系数组合两个 3。',
    p2: '中心差分求 (2,3) 处的切平面。以切点为圆心画 0.01 到 100 的各种圆，数圆上高度差变号的次数（每圈都是 4）；再逐个方向查过切点的直线，数整条都在曲面上的有几条，并核对不在这些直线上的随机点高度差都不为零。',
    p3: '把 √(x² + y²) 在 (3,4) 处线性近似：中心差分求偏导数，代入 dx = 0.02、dy = −0.03。',
    p4: '中心差分求 (2,3) 处的偏导数，误差上界 = |z_x|·0.01 + |z_y|·0.02；再在误差框的四个角上算真实改变量，核对最大的那个和它只差二阶小量。',
  },
  compute() {
    // p1
    const move = (deg: number): number[] => [10 * Math.cos((deg * Math.PI) / 180), 10 * Math.sin((deg * Math.PI) / 180)];
    const [ne, nw, n] = [move(45), move(135), move(90)];
    const slope = solve([ne, nw], [3, 3]);
    const p1 = slope[0] * n[0] + slope[1] * n[1];
    const w = solve(
      [
        [ne[0], nw[0]],
        [ne[1], nw[1]],
      ],
      n,
    );
    if (Math.abs(3 * w[0] + 3 * w[1] - p1) > 1e-9) throw new Error('p1：两种算法不一致');

    // p2
    const f2: Fn = ([x, y]) => x * y;
    const A = partial(f2, [2, 3], 0);
    const B = partial(f2, [2, 3], 1);
    const gap = (x: number, y: number): number => f2([x, y]) - (6 + A * (x - 2) + B * (y - 3));
    const crossings = [0.01, 0.1, 1, 10, 100].map((rho) => {
      // 起点错开半格，不落在零点上
      const v = Array.from({ length: 3600 }, (_, k) => gap(2 + rho * Math.cos((2 * Math.PI * (k + 0.5)) / 3600), 3 + rho * Math.sin((2 * Math.PI * (k + 0.5)) / 3600)));
      return v.filter((x, k) => x * v[(k + 1) % 3600] < 0).length;
    });
    const inSurface = Array.from({ length: 360 }, (_, k) => (Math.PI * k) / 360).filter((a) =>
      [-50, -3, -0.2, 0.4, 7, 80].every((t) => Math.abs(gap(2 + t * Math.cos(a), 3 + t * Math.sin(a))) < 1e-6),
    );
    const rand = rng(41);
    for (let k = 0; k < 2000; k++) {
      const x = -20 + 40 * rand();
      const y = -20 + 40 * rand();
      const nearLine = inSurface.some((a) => Math.abs((x - 2) * Math.sin(a) - (y - 3) * Math.cos(a)) < 1e-3);
      if (!nearLine && Math.abs(gap(x, y)) < 1e-7) throw new Error('p2：直线以外还有公共点');
    }
    // 选项 D：每个圆上都变号 4 次，并且整条在曲面上的直线正好 2 条
    if (!crossings.every((c) => c === 4) || inSurface.length !== 2) throw new Error('p2：公共点不是两条直线');
    const p2 = [4];

    // p3
    const f3: Fn = ([x, y]) => Math.hypot(x, y);
    const p3 = f3([3, 4]) + partial(f3, [3, 4], 0) * 0.02 + partial(f3, [3, 4], 1) * -0.03;

    // p4
    const f4: Fn = ([x, y]) => x * y * y;
    const p4 = Math.abs(partial(f4, [2, 3], 0)) * 0.01 + Math.abs(partial(f4, [2, 3], 1)) * 0.02;
    const corners = [
      [0.01, 0.02],
      [0.01, -0.02],
      [-0.01, 0.02],
      [-0.01, -0.02],
    ].map(([dx, dy]) => Math.abs(f4([2 + dx, 3 + dy]) - f4([2, 3])));
    if (Math.abs(Math.max(...corners) - p4) > 0.01) throw new Error('p4：和真实的最大改变量差得太多');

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
