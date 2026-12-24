// 独立验算 physics.newtonian-mechanics.conservative-forces 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（F = −∇U、旋度判别、W = U(A) − U(B)）；二是不用这些式子：
// p1 由双锥和轨道的几何直接算中心高度再数值求导，p4 对势能做数值求导；p2 沿几个小正方形、圆数值算环流，不为零就不保守；p3 编一组满足题设的弹簧，沿弯的路径数值算曲线积分。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.conservative-forces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, deriv, integrate } from './physics.newtonian-mechanics._nm.ts';

type F2 = (x: number, y: number) => [number, number];

/** 沿参数曲线 r(s)（s 从 0 到 1）的曲线积分 ∫F·dr，dr 用数值求导。 */
function lineIntegral(F: F2, r: (s: number) => [number, number]): number {
  return integrate((s) => {
    const [x, y] = r(s);
    const dx = deriv((q) => r(q)[0], s, 1e-6);
    const dy = deriv((q) => r(q)[1], s, 1e-6);
    const [fx, fy] = F(x, y);
    return fx * dx + fy * dy;
  }, 0, 1);
}

/** 以 (cx, cy) 为圆心、半径 a 的圆，逆时针一圈的环流。 */
const circulation = (F: F2, cx: number, cy: number, a: number) =>
  lineIntegral(F, (s) => [cx + a * Math.cos(2 * Math.PI * s), cy + a * Math.sin(2 * Math.PI * s)]);

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.conservative-forces',
  notes: {
    p1: 'F = −mg Δh/Δx = 2.0 × 9.8 × 0.010/0.90；和几何核对：轨道高 0.065x/0.90，半张开随 x 均匀增大，托住处的半径由 0.075 m 均匀减到 0，中心高度是两者之和，在三处数值求导。',
    p2: '旋度判别 ∂F_y/∂x = ∂F_x/∂y：在 (0.3, −1.2)、(2, 0.5)、(−1.5, 2.5) 三点数值求偏导，A、C、E 处处相等；和环流核对：以 (0, 0)、(1, −2)、(3, 1) 为圆心、半径 0.5、2 的圆各走一圈，A、C、E 的环流都是 0，B 是 −2πa²，D 在 (1, −2) 处半径 0.5 的圆上是 −2.36（不保守）。',
    p3: '合力 −K(r − c)，c = (3, 0)，K = 5 N/m，W = ½K(25 − 5) = 50 J；和曲线积分核对：编两组钉子和劲度系数都不同的弹簧（3 根、5 根），都满足静止在 (3, 0)、推到 (3, 1) 要 5 N，把每根弹簧的力逐个相加，沿直线和一条弯路径数值积分。',
    p4: '|F| = |∇U| = |(6x + 2y, 2x + 2y)| = |(8, 4)|；和数值求偏导核对。',
  },
  compute() {
    // p1（N）
    const len = 0.9;
    const half = 0.225; // 高的一头半张开的宽度（一个圆锥的长），答案和它无关
    const centre = (x: number) => {
      const s = (half * x) / len; // 托住处到双锥中央的距离
      return (0.065 * x) / len + 0.075 * (1 - s / half);
    };
    const formula1 = (2.0 * 9.8 * (0.075 - 0.065)) / len;
    const p1 = formula1;
    for (const x of [0.1, 0.45, 0.8]) agree(-deriv((q) => 2.0 * 9.8 * centre(q), x), formula1, 'p1 力', 1e-8);

    // p2
    const fields: F2[] = [
      (x, y) => [y, x],
      (x, y) => [y, -x],
      (x, y) => [x * x, y * y],
      (x, y) => [x * y, x * y],
      (x, y) => [2 * x + y, x + 2 * y],
    ];
    // 旋度判别：在几个点上数值算 ∂F_y/∂x − ∂F_x/∂y，处处为零才算
    const pts = [[0.3, -1.2], [2, 0.5], [-1.5, 2.5]];
    const curlZero = fields.map((F) => pts.every(([x, y]) => Math.abs(deriv((q) => F(q, y)[1], x) - deriv((q) => F(x, q)[0], y)) < 1e-7));
    const byLoops = fields.map((F) => {
      const loops = [[0, 0, 0.5], [0, 0, 2], [1, -2, 0.5], [3, 1, 2]].map(([cx, cy, a]) => circulation(F, cx, cy, a));
      return loops.every((c) => Math.abs(c) < 1e-8);
    });
    for (let i = 0; i < 5; i++) check(byLoops[i] === curlZero[i], `p2 选项 ${'ABCDE'[i]} 两种判断一致`);
    const p2 = chosen(byLoops);

    // p3（J）
    // 前面几根随便定，最后一根由「合力在 (3, 0) 为零、总劲度系数是 5」定下
    const springs = (free: [number, number, number][]): [number, number, number][] => {
      const kLast = 5 - free.reduce((s, q) => s + q[0], 0);
      const sx = free.reduce((s, q) => s + q[0] * q[1], 0);
      const sy = free.reduce((s, q) => s + q[0] * q[2], 0);
      return [...free, [kLast, (5 * 3 - sx) / kLast, (0 - sy) / kLast]];
    };
    const sets = [springs([[1, 0, 0], [2.5, 6, 2]]), springs([[0.4, -1, 5], [1.1, 2, -3], [0.7, 8, 1], [1.3, 3, 4]])];
    const works = sets.flatMap((set) => {
      const F3: F2 = (x, y) => {
        let fx = 0;
        let fy = 0;
        for (const [k, ax, ay] of set) {
          const d = Math.hypot(x - ax, y - ay);
          if (d === 0) continue;
          fx += (k * d * (ax - x)) / d;
          fy += (k * d * (ay - y)) / d;
        }
        return [fx, fy];
      };
      check(set.every((q) => q[0] > 0), 'p3 劲度系数都是正的');
      check(Math.hypot(...F3(3, 0)) < 1e-12 && Math.abs(Math.hypot(...F3(3, 1)) - 5) < 1e-12, 'p3 满足题设');
      return [lineIntegral(F3, (s) => [s, 4 - 3 * s]), lineIntegral(F3, (s) => [s + 2 * Math.sin(Math.PI * s), 4 - 3 * s * s])];
    });
    const formula3 = 0.5 * 5 * (3 ** 2 + 4 ** 2 - (2 ** 2 + 1 ** 2));
    for (const w of works) agree(w, formula3, 'p3 功', 1e-8);
    const p3 = formula3;

    // p4（N）
    const U4 = (x: number, y: number) => 3 * x * x + 2 * x * y + y * y;
    const gx = deriv((x) => U4(x, 1), 1);
    const gy = deriv((y) => U4(1, y), 1);
    const p4 = agree(Math.hypot(gx, gy), Math.hypot(6 + 2, 2 + 2), 'p4 力的大小', 1e-8);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
