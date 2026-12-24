// 独立验算 math.ode.autonomous-equations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.autonomous-equations.ts
// 稳定性不用 f′ 的符号判断，而是从平衡点两侧各偏一点出发数值积分，看解回不回来。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { argMax, attractsBothSides, bisect, rk4 } from './math.ode._numeric.ts';

export const verification: Verification = {
  lesson: 'math.ode.autonomous-equations',
  notes: {
    p1:
      '造一个例子 f = −y(y − 1)(y − 2.5)(y − 4)(y − 5)，从每个零点两侧各偏 10⁻³ 出发积分，先确认 0、2.5、5 两侧都回来，再数 (0, 5) 里回不来的零点。' +
      '另随机取 4000 个在 0、2.5、5 处为零、三处都稳定的 f，数 (0, 5) 里 f 由负变正的零点，取最少的一次，和例子比。',
    p2: '取 c = 1，由 4 厘米处不动定出 q，再从几个不同的起点用龙格-库塔法积 y′ = 2q − c√y 到很久以后；另对右边二分找零点。',
    p3:
      '龙格-库塔法从 y = 1.5 积到 t = 10⁴（解靠近 2 时像 1/t 那样慢，这时离极限约 10⁻⁴），确认 y 单调增、停在 2 附近；' +
      '极限取 y(10⁴) 附近 |f| 的最小点，即那里的平衡点（2 是二重根，f 不变号，所以不用找变号的办法）。',
    p4: '龙格-库塔法从 y = 0.5 积到 t = 200（这时离极限远小于 10⁻¹²），再核对它是 f 的零点。',
  },
  compute() {
    // p1
    const f1 = (y: number): number => -y * (y - 1) * (y - 2.5) * (y - 4) * (y - 5);
    if (![0, 2.5, 5].every((y) => attractsBothSides(f1, y))) throw new Error('p1：例子的 0、2.5、5 不都稳定');
    const p1 = rootsOf(f1, 0.0123, 4.9871, 20_000).filter((y) => !attractsBothSides(f1, y)).length;
    let seed = 7;
    const rand = (): number => (seed = (seed * 48271) % 2147483647) / 2147483647;
    let fewest = Infinity;
    let tried = 0;
    for (let k = 0; k < 4000; k++) {
      // f = y(y − 2.5)(5 − y)·g(y)，g 是随机的三角和；g(0) > 0、g(2.5) < 0、g(5) > 0 时三处都由正变负，都稳定
      const a = [0, 1, 2, 3].map(() => 2 * rand() - 1);
      const g = (y: number): number => a[0] + a[1] * Math.cos(y) + a[2] * Math.sin(2 * y) + a[3] * Math.cos(3 * y + 1);
      if (!(g(0) > 0.05 && g(2.5) < -0.05 && g(5) > 0.05)) continue;
      tried++;
      const f = (y: number): number => y * (y - 2.5) * (5 - y) * g(y);
      const rising = rootsOf(f, 1e-6, 5 - 1e-6, 3000).filter((y) => f(y - 1e-4) < 0 && f(y + 1e-4) > 0);
      fewest = Math.min(fewest, rising.length);
    }
    if (tried < 100 || fewest !== p1) throw new Error(`p1：随机取的 ${tried} 个 f 里最少有 ${fewest} 个，例子里有 ${p1} 个`);

    // p2
    const c2 = 1;
    const q2 = c2 * Math.sqrt(4);
    const f2 = (y: number): number => 2 * q2 - c2 * Math.sqrt(y);
    const ends = [4, 10, 40].map((y0) => rk4((_, y) => f2(y), 0, y0, 400, 200_000));
    const p2 = bisect(f2, 0.01, 1000);
    if (ends.some((y) => Math.abs(y - p2) > 1e-9)) throw new Error('p2：不同起点的解没有停到同一个深度');

    // p3
    const f3 = (y: number): number => (y - 1) * (y - 2) ** 2;
    const yT = rk4((_, y) => f3(y), 0, 1.5, 1e4, 2_000_000);
    const yHalf = rk4((_, y) => f3(y), 0, 1.5, 5e3, 1_000_000);
    if (!(yHalf < yT && yT < 2 && 2 - yT < 1e-3)) throw new Error('p3：解没有单调地停到一个值附近');
    const p3 = argMax((y) => -Math.abs(f3(y)), yT - 0.01, yT + 0.01);

    // p4
    const f4 = (y: number): number => y * (1 - y) - 0.21;
    const p4 = rk4((_, y) => f4(y), 0, 0.5, 200, 200_000);
    if (Math.abs(f4(p4)) > 1e-12) throw new Error('p4：积分的终点不是平衡点');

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
