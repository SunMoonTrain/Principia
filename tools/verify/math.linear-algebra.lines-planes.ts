// 独立验算 math.linear-algebra.lines-planes 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.lines-planes.ts
// 不用正文的点法式方程和点到直线的距离公式；被换过的 p2、p3、p4 各用两种办法算。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { add, argMin, cross, dot, norm, scale, solve, sub, triple } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.lines-planes',
  notes: {
    p1: '对 t 找第三个坐标 3 + t 的零点，代回直线方程。',
    p2: '设煤的高度是 αx + βy + γ，由三口井解 3×3 方程组，代村口；另一种办法把村口写成三口井的组合（系数之和是 1），深度照同样的系数组合。',
    p3: '墙角和木板围成四面体，四面都挨着的球半径 = 3 × 体积 ÷ 表面积（体积用混合积、四个面的面积用叉积）；另一种办法不假定球挨着哪几面，对球心三层嵌套用黄金分割法，求「到四个面的距离里最小的一个」的最大值。',
    p4: '用二分法找中轴线到地心的距离等于 1 的两个时刻，相减；另一种办法按 0.0001 小时一步，数距离不超过 1 的时间，两种相差不到两步。',
  },
  compute() {
    // p1
    const ts = rootsOf((t) => 3 + t, -10.0123, 9.9871, 4000);
    const p1 = add([1, 2, 3], scale(ts[0], [2, -1, 1]));

    // p2
    const wells = [
      [0, 0],
      [200, 0],
      [0, 100],
    ];
    const depth = [50, 90, 80];
    const gate = [-100, -100];
    const [alpha, beta, gamma] = solve(
      wells.map(([x, y]) => [x, y, 1]),
      depth.map((h) => -h),
    );
    const p2 = -(alpha * gate[0] + beta * gate[1] + gamma);
    const share = solve([wells.map((w) => w[0]), wells.map((w) => w[1]), [1, 1, 1]], [...gate, 1]);
    if (Math.abs(dot(share, depth) - p2) > 1e-9) throw new Error('p2：两种算法不一致');

    // p3
    const corners = [
      [1, 0, 0],
      [0, 2, 0],
      [0, 0, 3],
    ];
    if (corners.some((c) => dot([6, 3, 2], c) !== 6)) throw new Error('p3：三个角不在木板上');
    const [A, B, C] = corners;
    const volume = Math.abs(triple(A, B, C)) / 6;
    const surface = (norm(cross(A, B)) + norm(cross(B, C)) + norm(cross(C, A)) + norm(cross(sub(B, A), sub(C, A)))) / 2;
    const p3 = (3 * volume) / surface;
    const room = (x: number, y: number, z: number): number => Math.min(x, y, z, (6 - 6 * x - 3 * y - 2 * z) / 7);
    const bestZ = (x: number, y: number): number => room(x, y, argMin((z) => -room(x, y, z), 0, 3, 45));
    const bestY = (x: number): number => bestZ(x, argMin((y) => -bestZ(x, y), 0, 2, 45));
    const biggest = bestY(argMin((x) => -bestY(x), 0, 1, 45));
    if (Math.abs(biggest - p3) > 1e-6) throw new Error(`p3：两种算法不一致（${biggest}）`);

    // p4
    const off = (t: number): number => Math.hypot(-0.066 + 0.58 * t, -0.301 + 0.04 * t);
    const touch = rootsOf((t) => off(t) - 1, -10.0123, 9.9871, 4000);
    if (touch.length !== 2) throw new Error('p4：碰到、离开的时刻不是各一个');
    const p4 = touch[1] - touch[0];
    let steps = 0;
    for (let k = -50000; k <= 50000; k++) if (off(k * 1e-4) <= 1) steps++;
    if (Math.abs(steps * 1e-4 - p4) > 2e-4) throw new Error('p4：两种算法不一致');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
