// 独立验算 math.calculus.chain-rule 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.chain-rule.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivativeAt } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.chain-rule',
  notes: {
    p1: '两种办法。一、按定义外推曲线的斜率，减去照他的式子算出的数，在 [−50, 50] 上找这个差变号的地方，确认只有一处，再二分解出 z。二、把 y 看成横轴上的点 (z, 0) 到 (3, 4) 的距离（25 − 6z + z² = (z − 3)² + 4²，先在格点上核对），最近的点是垂足，斜率在那里为零，距离是 4。顺便核对解答里的例子：√(9 + 12z + 4z²) 在 0 处斜率是 2，他的式子给出 −2。',
    p2: '两种办法。一、按定义外推距离 √(h² + (8t)²) 在 t = 50 处的导数，对 h 二分解它等于 6.4。二、用速度的分解：距离的变化率是 8cosφ，φ 是飞行方向和视线的夹角，cosφ = 0.8，h = 400·tanφ。',
    p3: '按定义外推 1/(x² + 1)² 在 x = 1 处的导数得斜率 k，截距 b = y(1) − k。',
    p4: '取两组满足题设的具体函数：f = 2 + 4(x − 1) + (x − 1)²、g = 2 + 3(x − 1) − 2(x − 1)²；再各加上 (x − 1)²(x − 2)² 的倍数（不改 x = 1 处的值、导数和 x = 2 处的导数）。按定义数值求 f(g(x))、g(f(x)) 在 1 处的导数，两组一致。',
  },
  compute() {
    const root = (a: number, b: number, c: number) => (z: number): number => Math.sqrt(a + b * z + c * z * z);
    const leibniz = (a: number, b: number, c: number) => (z: number): number => -(b + 2 * c * z) / (2 * root(a, b, c)(z));
    const y1 = root(25, -6, 1);
    const gap1 = (z: number): number => derivativeAt(y1, z) - leibniz(25, -6, 1)(z);
    const grid = Array.from({ length: 1001 }, (_, i) => -50.03 + 0.1 * i);
    const flips = grid.slice(1).flatMap((z, i) => (gap1(grid[i]) < 0 !== gap1(z) < 0 ? [[grid[i], z]] : []));
    if (flips.length !== 1) throw new Error(`p1：斜率算对的点不是一个，而是 ${flips.length} 个`);
    const z1 = bisect(gap1, flips[0][0], flips[0][1]);
    const p1 = [z1, y1(z1)];
    if (grid.some((z) => Math.abs(y1(z) - Math.hypot(z - 3, 4)) > 1e-9)) throw new Error('p1：不是到 (3, 4) 的距离');
    if (Math.abs(p1[0] - 3) > 1e-6 || Math.abs(p1[1] - 4) > 1e-6) throw new Error(`p1：两种办法不一致 ${p1}`);
    if (Math.abs(derivativeAt(root(9, 12, 4), 0) - 2) > 1e-6 || leibniz(9, 12, 4)(0) !== -2) throw new Error('p1：解答里的例子不对');

    const p2 = bisect((h) => derivativeAt((t) => Math.sqrt(h * h + (8 * t) ** 2), 50) - 6.4, 1, 5000);
    const p2b = 400 * Math.tan(Math.acos(6.4 / 8));
    if (Math.abs(p2 - p2b) > 1e-4) throw new Error(`p2：两种办法不一致 ${p2}、${p2b}`);

    const y3 = (x: number): number => 1 / (x * x + 1) ** 2;
    const k3 = derivativeAt(y3, 1);
    const p3 = [k3, y3(1) - k3];

    const bump = (x: number): number => (x - 1) ** 2 * (x - 2) ** 2;
    const pairs = [0, 1].map((s) => ({
      f: (x: number) => 2 + 4 * (x - 1) + (x - 1) ** 2 + s * bump(x),
      g: (x: number) => 2 + 3 * (x - 1) - 2 * (x - 1) ** 2 + 0.5 * s * bump(x),
    }));
    for (const { f, g } of pairs) {
      const ok =
        Math.abs(f(1) - 2) < 1e-12 &&
        Math.abs(derivativeAt(f, 1) - 4) < 1e-6 &&
        Math.abs(derivativeAt(f, 2) - 6) < 1e-6 &&
        Math.abs(g(1) - 2) < 1e-12 &&
        Math.abs(derivativeAt(g, 1) - 3) < 1e-6 &&
        Math.abs(derivativeAt(g, 2) + 1) < 1e-6;
      if (!ok) throw new Error('p4：检验函数不满足题设');
    }
    const results = pairs.map(({ f, g }) => [derivativeAt((x) => f(g(x)), 1), derivativeAt((x) => g(f(x)), 1)]);
    if (results[0].some((v, i) => Math.abs(v - results[1][i]) > 1e-6)) throw new Error('p4：两组结果不一致');
    const p4 = results[0];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
