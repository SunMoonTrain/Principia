// 独立验算 math.analysis.ftc-proof 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.ftc-proof.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, logGrid, richardson } from './math.analysis._numeric.ts';

/** 复合辛普森公式，n 段（n 为偶数）。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 200): number {
  if (b === a) return 0;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/**
 * ∫ₐˣ f：在 breaks（f 的跳跃点、尖点）处切开，每一段内部用辛普森公式（只取段内的点，所以端点上的取值不影响）。
 * 被积函数在每一段里是不超过三次的多项式，辛普森公式是精确的。
 */
function integral(f: (t: number) => number, a: number, x: number, breaks: number[]): number {
  const cuts = [a, ...breaks.filter((c) => c > a && c < x), x];
  let s = 0;
  for (let i = 1; i < cuts.length; i++) {
    const lo = cuts[i - 1];
    const hi = cuts[i];
    const eps = (hi - lo) * 1e-12;
    s += simpson(f, lo + eps, hi - eps) + 0; // 段的两端各让开一点点，不取到跳跃点上的值
  }
  return s;
}

export const verification: Verification = {
  lesson: 'math.analysis.ftc-proof',
  notes: {
    p1: 'F 在整数处切开逐段积分（阶梯函数每段是常数）；F\'(1.5) 用对称差商加 Richardson 外推。',
    p2:
      '两种办法。一：变上限积分满足 |F(y) − F(x)| ≤ K|y − x|（定理 1），所以在相距 10⁻²…10⁻⁸ 的点对上找最大的倍数，倍数随距离缩小不断变大的是冒牌的；点对取在格点、对数格点和 1/2 两侧。' +
      '二：正着做，给每个函数写出它的导数 f，看 f 在 (0, 1) 里有没有界，再把 f 从 0 积回来（在 1/2 处切开），积得回 F 的才是真的。两种办法选出的选项要一样。',
    p3:
      '两种办法。一：今天 12 点到 20 点按每分钟试一遍，每场雨和 24 小时窗口的重叠长度乘雨强，加起来取最小的。' +
      '二：把两天的雨按分钟记成整数，窗口每走一分钟加进一格、退出一格，看读数哪一分钟最小，并且只有这一分钟。',
    p4: '辛普森公式，在 0 处切开分两段积分（被积函数在 0 处有尖点）。',
  },
  compute() {
    // p1：F(x) = ∫₀ˣ ⌊t⌋ dt
    const F1 = (x: number): number => integral((t) => Math.floor(t), 0, x, [1, 2]);
    const p1a = F1(2.5);
    const p1b = richardson((n) => (F1(1.5 + 1 / n) - F1(1.5 - 1 / n)) * (n / 2), 100, 3);

    // p2：哪些函数不是变上限积分
    const Fs: { F: (x: number) => number; dF: (x: number) => number }[] = [
      { F: (x) => Math.abs(2 * x - 1) - 1, dF: (x) => (x < 0.5 ? -2 : 2) },
      { F: (x) => x * Math.sqrt(x), dF: (x) => 1.5 * Math.sqrt(x) },
      { F: (x) => Math.sqrt(x), dF: (x) => 0.5 / Math.sqrt(x) },
      { F: (x) => Math.sin(100 * x), dF: (x) => 100 * Math.cos(100 * x) },
      { F: (x) => (x <= 0.5 ? 0 : 0.001), dF: () => 0 },
    ];
    // 办法一：相距 h 的点对上最大的 |F(x + h) − F(x)| / h，看它随 h 缩小有没有上限
    const starts = [0, ...grid(0, 0.99, 990), ...logGrid(1e-9, 0.9, 400), 0.5];
    const fakeBySlope = Fs.map(({ F }) => {
      const K = [1e-2, 1e-4, 1e-6, 1e-8].map((h) => Math.max(...starts.map((x) => Math.abs(F(x + h) - F(x)) / h)));
      return K[3] > 5 * K[2] && K[2] > 5 * K[1];
    });
    // 办法二：f = F' 有界，并且从 0 积回来等于 F
    const fakeByIntegral = Fs.map(({ F, dF }) => {
      const nearZero = [1e-4, 1e-8, 1e-12].map((x) => Math.abs(dF(x)));
      if (nearZero[2] > 50 * nearZero[1] && nearZero[1] > 50 * nearZero[0]) return true; // 无界，不可积
      const back = (x: number): number => {
        const cuts = x > 0.5 ? [0, 0.5, x] : [0, x];
        let total = 0;
        for (let i = 1; i < cuts.length; i++) {
          const w = cuts[i] - cuts[i - 1];
          total += simpson((t) => dF(Math.min(Math.max(t, cuts[i - 1] + w * 1e-12), cuts[i] - w * 1e-12)), cuts[i - 1], cuts[i], 20_000);
        }
        return total;
      };
      return ![0.2, 0.5, 0.7, 1].every((x) => Math.abs(back(x) - F(x)) < 1e-5);
    });
    if (fakeBySlope.join() !== fakeByIntegral.join()) throw new Error(`p2：两种办法不一致：${fakeBySlope} / ${fakeByIntegral}`);
    const p2 = fakeBySlope.flatMap((v, i) => (v ? [i + 1] : []));

    // p3：时间从昨天 0 点起算，[开始, 停, 毫米/小时]；读数是 [T − 24, T] 里下的雨，T = 24 + 今天的时刻
    const showers = [
      [13, 16, 8],
      [24 + 14, 24 + 18, 6],
    ];
    const reading = (T: number): number =>
      showers.reduce((sum, [from, to, rate]) => sum + rate * Math.max(0, Math.min(T, to) - Math.max(T - 24, from)), 0);
    let p3hour = Number.NaN;
    let p3mm = Infinity;
    for (let minute = 12 * 60; minute <= 20 * 60; minute++) {
      const mm = reading(24 + minute / 60);
      if (mm < p3mm - 1e-9) {
        p3mm = mm;
        p3hour = minute / 60;
      }
    }
    // 办法二：不用重叠长度的式子，按分钟记雨量筒（单位是 1/60 毫米，全是整数），窗口每走一分钟加一格、减一格
    const gauge = Array.from({ length: 48 * 60 }, (_, m) => showers.reduce((sum, [from, to, rate]) => sum + (m >= from * 60 && m < to * 60 ? rate : 0), 0));
    let running = gauge.slice(12 * 60, 36 * 60).reduce((a, b) => a + b, 0);
    const history = [running];
    for (let m = 36 * 60; m < 44 * 60; m++) {
      running += gauge[m] - gauge[m - 24 * 60];
      history.push(running);
    }
    const least = Math.min(...history);
    const leastAt = history.flatMap((v, i) => (v === least ? [i] : []));
    if (leastAt.length !== 1 || Math.abs(12 + leastAt[0] / 60 - p3hour) > 1e-9 || Math.abs(least / 60 - p3mm) > 1e-9) throw new Error('p3：两种办法不一致');

    // p4：∫_{−1}^{2} 2|x| dx
    const p4 = integral((x) => 2 * Math.abs(x), -1, 2, [0]);

    return {
      p1: { type: 'tuple', value: [p1a, p1b] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3hour, p3mm] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
