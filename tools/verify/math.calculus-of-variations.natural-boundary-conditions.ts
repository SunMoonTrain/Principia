// 独立验算 math.calculus-of-variations.natural-boundary-conditions 的 p1–p4（简单题、中等题）。
// 端点自由的问题，离散以后把那一端的值也当作未知数，直接求驻点：自然边界条件、横截条件都不事先写进去，
// 由「取极值」自己产生。另一种算法把弹簧逐段累加，或在端点所在的曲线上做一元极小。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.natural-boundary-conditions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  bisect,
  discreteExtremal,
  discretize,
  goldenMin,
  quadraticStationary,
  type Integrand,
} from './math.calculus-of-variations._variational.ts';

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.natural-boundary-conditions',
  notes: {
    p1: '两种算法都二分 γ 使全长是 100。一是离散时把 y(1) 也当作未知数，直接求驻点（40 段、80 段外推），自然边界条件不事先写进去；二是把弹簧看成一串 2000 个小段，从最下面一段往上逐段加它下面的重量，累加伸长。读出正中一圈的位置，两者核对；和 70 核对。',
    p2: '一是对直线路，用时和 F(p)/p 成正比，黄金分割求最小；二是不预设一路坡度不变：终点高度固定，把路分成高度相同的 8 段，各段坡度自由，坐标轮换求总用时的极小，8 段的坡度都一样。两者核对；和 2/7 核对。解答里每小时升高的数也核过。',
    p3: '一是对终点在抛物线上的位置 t 做一元极小（距离的平方，黄金分割）；二是二分解「连线和抛物线的切线垂直」。两者核对；和 t = √(3/2) 核对。',
    p4: '两层极小：对给定的终点横坐标 x_b，离散求两端固定的极小（20 段；F 只含 y′，离散的极小正好是直线，段数不影响结果）；再对 x_b 做黄金分割。和斜率 √2 − 1 的直线、J = 2√2 − 2 核对。',
  },
  compute() {
    // p1：F = (y′ − 20)² − 2γy，y(0) = 0，y(1) 自由，γ 由全长 100 定
    const spring = (gam: number): Integrand => (_x, y, p) => (p - 20) ** 2 - 2 * gam * y;
    const gam1 = bisect((gam) => discreteExtremal(spring(gam), 0, 1, 40, 0, null)(1) - 100, 1, 1000);
    const discrete1 = discreteExtremal(spring(gam1), 0, 1, 40, 0, null)(0.5);
    // 第 i 小段（从上数起）吊着它下面的 n − i − ½ 段，每小段原长 20/n，伸长和吊着的重量成正比
    const n1 = 2000;
    const coil = (pull: number, upto: number): number => {
      let len = 0;
      for (let i = 0; i < upto; i++) len += 20 / n1 + (pull * (n1 - i - 0.5)) / (n1 * n1);
      return len;
    };
    const pull1 = bisect((c) => coil(c, n1) - 100, 1, 1000);
    const p1 = agree(agree(discrete1, coil(pull1, n1 / 2), 'p1 两种算法'), 70, 'p1 红线');

    // p2：托布勒的规律，升到给定的高度，走多陡最快
    const pace = (p: number): number => Math.exp(3.5 * (p + 0.05)) / 6;
    const straight = goldenMin((p) => pace(p) / p, 0.01, 2);
    let steps = Array.from({ length: 8 }, (_, i) => 0.1 + 0.08 * i);
    const total = (v: number[]): number => v.reduce((s, p) => s + pace(p) / p / 8, 0);
    for (let round = 0; round < 3; round++) steps = steps.map((_, i) => goldenMin((p) => total(steps.map((v, k) => (k === i ? p : v))), 0.01, 2));
    const p2 = agree(steps.reduce((u, v) => agree(u, v, 'p2 各段坡度', 1e-6)), 2 / 7, 'p2 坡度', 1e-6);
    agree(straight, p2, 'p2 两种算法', 1e-6);
    const climb = (p: number): number => (1000 * p) / pace(p);
    if (Math.abs(climb(2 / 7) - 530) > 5 || Math.abs(climb(Math.tan((31 * Math.PI) / 180)) - 370) > 5) throw new Error('p2 每小时升高的数不对');

    // p3：从 (0, 2) 到抛物线 y = x²
    const dist2 = (t: number): number => t * t + (t * t - 2) ** 2;
    const tMin = goldenMin(dist2, 0.1, 3);
    const tPerp = bisect((t) => (t - 0) * 1 + (t * t - 2) * (2 * t), 0.5, 3);
    const p3 = agree(agree(tMin, tPerp, 'p3 两种算法', 1e-7), Math.sqrt(1.5), 'p3 x_b');

    // p4：从 (0, 0) 到直线 y = 1 − x，F = 1 + y′²
    const F4: Integrand = (_x, _y, p) => 1 + p * p;
    const inner = (xb: number): number => {
      const d = discretize(F4, 0, xb, 20, 0, 1 - xb);
      return d.J(quadraticStationary(d.J, d.count));
    };
    const xb = goldenMin(inner, 0.05, 1.5);
    const p4 = agree(inner(xb), 2 * Math.SQRT2 - 2, 'p4 最小值', 1e-7);
    if (Math.abs((1 - xb) / xb - (Math.SQRT2 - 1)) > 1e-5) throw new Error('p4 最优直线的斜率不是 √2 − 1');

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
