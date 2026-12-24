// 独立验算 math.ode.bifurcations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.bifurcations.ts
// 分岔值不用 f = 0、f_y = 0 联立求，而是直接数平衡点：右边对 y 的最大（或最小）值穿过 0 时，零点成对出现或消失。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { bisect, maxOnGrid, rk4 } from './math.ode._numeric.ts';

/** 参数取 mu 时，f(·, mu) 在 [−30, 30] 上有几个变号的零点。 */
const count = (f: (y: number, mu: number) => number, mu: number): number => rootsOf((y) => f(y, mu), -30, 30, 60_000).length;

export const verification: Verification = {
  lesson: 'math.ode.bifurcations',
  notes: {
    p1:
      '取 r = 1，对 am 二分，使 y′ = amy(1 − y) − ry 从 0.5 出发积到很久以后停在 0.8，得到现在的蚊子数；' +
      '再连着三次把 am 减半，每次从上一次停下的比例接着积到很久以后。另对每个 am 数 (0, 1] 里由正变负的零点，没有就是 0，两者比较，并换一个 r 重算。',
    p2: 'f = y(1 − y) − h 对 y 的最大值数值求，二分找它等于 0 的 h；再数 h_c ∓ 0.01 处的零点，核对是 2 个和 0 个。',
    p3: 'f = μ − y − e^{−y} 对 y 的最大值数值求，二分找它等于 0 的 μ；再数 μ₀ ± 0.01 处的零点（一边 2 个、一边 0 个），确认那里平衡点的个数确实变了。',
    p4:
      '对 U 二分，找 (U − 10)/8 + y² − y⁴ 在 y > 0 上的最大值等于 0 的地方，即飘着的平衡点刚好还在的风速。' +
      '再用积分走一遍核对：U 略小于 10 时小扰动会消掉，略大于 10 时升到 1 附近；从那里起让 U 每次减小 0.01，用上一次的终点作起点，看解跌到 0 时的 U。',
  },
  compute() {
    // p1
    const halvings = (r: number): number[] => {
      const f1 = (y: number, am: number): number => am * y * (1 - y) - r * y;
      const now = bisect((am) => rk4((_, y) => f1(y, am), 0, 0.5, 200, 20_000) - 0.8, 1.5 * r, 50 * r, 60);
      let y = 0.8;
      return [1, 2, 3].map((k) => {
        const am = now / 2 ** k;
        y = rk4((_, s) => f1(s, am), 0, y, 400, 40_000);
        const stable = rootsOf((s) => f1(s, am), 1e-4, 1, 5000).filter((s) => f1(s - 1e-5, am) > 0 && f1(s + 1e-5, am) < 0);
        if (Math.abs(y - (stable[0] ?? 0)) > 1e-7) throw new Error(`p1：第 ${k} 次积分停在 ${y}，和平衡点对不上`);
        return 100 * y;
      });
    };
    // 最后一次趋于 0，积分的终点是极小的正数，舍到 10⁻⁹
    const p1 = halvings(1).map((v) => Math.round(v * 1e9) / 1e9);
    if (halvings(0.7).some((v, i) => Math.abs(v - p1[i]) > 1e-6)) throw new Error('p1：换一个 r，比例变了');

    // p2
    const f2 = (y: number, h: number): number => y * (1 - y) - h;
    const max2 = (h: number): number => maxOnGrid((y) => f2(y, h), -30, 30);
    const p2 = bisect(max2, 0, 10);
    if (count(f2, p2 - 0.01) !== 2 || count(f2, p2 + 0.01) !== 0) throw new Error('p2：平衡点个数没有从 2 变成 0');

    // p3
    const f3 = (y: number, mu: number): number => mu - y - Math.exp(-y);
    const max3 = (mu: number): number => maxOnGrid((y) => f3(y, mu), -30, 30);
    const p3 = bisect(max3, -10, 10);
    if (count(f3, p3 + 0.01) !== 2 || count(f3, p3 - 0.01) !== 0) throw new Error('p3：平衡点个数在这里没有变');

    // p4
    const f4 = (y: number, U: number): number => ((U - 10) / 8) * y + y ** 3 - y ** 5;
    const p4 = bisect((U) => maxOnGrid((y) => (U - 10) / 8 + y ** 2 - y ** 4, 0, 3), 0, 9.9);
    if (rk4((_, y) => f4(y, 9.99), 0, 1e-3, 5e3, 100_000) > 1e-3) throw new Error('p4：风速不到 10 就飘起来了');
    // 刚过 10 飘起来，再慢慢减小风速，跟着上面一支走
    let U4 = 10.01;
    let y4 = rk4((_, y) => f4(y, U4), 0, 1e-3, 2e4, 200_000);
    if (Math.abs(y4 - 1) > 0.01) throw new Error('p4：刚过 10 时没有升到 1 附近');
    while (y4 > 0.1 && U4 > 1) {
      U4 -= 0.01;
      y4 = rk4((_, y) => f4(y, U4), 0, y4, 500, 5000);
    }
    if (Math.abs(U4 - p4) > 0.015) throw new Error(`p4：停下时的风速是 ${U4}，和 ${p4} 对不上`);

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
