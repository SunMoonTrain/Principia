// 独立验算 math.analysis.uniform-limit-theorems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.uniform-limit-theorems.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, richardson, seededRandom, simpson } from './math.analysis._numeric.ts';

const BIG = 1e15;

/** p2 用的「一天」：真实气温，和记录的误差（处处不超过 1/n 度）。 */
const truths: { name: string; f: (t: number) => number }[] = [
  { name: '全天 30 度', f: () => 30 },
  { name: '只在正午碰到 0 度', f: (t) => 1 + Math.cos((Math.PI * t) / 12) },
  { name: '14 点最热', f: (t) => 25 + 8 * Math.cos((Math.PI * (t - 14)) / 12) },
];
const errors: { name: string; error: (n: number, t: number) => number }[] = [
  { name: '总偏高', error: (n) => 1 / n },
  { name: '慢慢涨', error: (n, t) => t / (24 * n) },
  { name: '又小又急', error: (n, t) => Math.sin(n * n * (t - 12)) / n },
];

/** 从曲线 g 读出五个量：最高温出现的时刻、最高温、0 度的次数、高于 30 度的小时数、平均气温。 */
function readings(g: (t: number) => number): number[] {
  const ts = grid(0, 24, 240_000);
  const vs = ts.map(g);
  let top = 0;
  vs.forEach((v, i) => {
    if (v > vs[top] + 1e-13) top = i;
  });
  let zeros = 0;
  for (let i = 0; i < vs.length; i++) {
    if (Math.abs(vs[i]) < 1e-12) zeros++;
    else if (i > 0 && Math.abs(vs[i - 1]) >= 1e-12 && vs[i] * vs[i - 1] < 0) zeros++;
  }
  const hot = (vs.filter((v) => v > 30 + 1e-12).length / vs.length) * 24;
  return [ts[top], vs[top], zeros, hot, simpson(g, 0, 24, 240_000) / 24];
}

export const verification: Verification = {
  lesson: 'math.analysis.uniform-limit-theorems',
  notes: {
    p1: '辛普森公式（每个周期至少 40 段）算 n = 10⁴、10⁵ 时的积分，两者相差不到 10⁻⁶，取 n = 10⁵ 的值。',
    p2:
      '两种办法。一：三种真实气温配三种误差（总偏高、慢慢涨、又小又急，都不超过 1/n 度），在 24 万个等分点上读出五个量，n = 10、30、100 时和真值比；有一种配法的差不缩小，这个量就靠不住。' +
      '二：不靠取样读数。没选的三个，把解答里的反例代 n = 10⁶，直接由式子判差不缩小；选出的两个，取 200 组随机误差，核对差都不超过 1/n。',
    p3: '∫₀¹fₙ 用辛普森公式（2×10⁵ 段）算 n = 1000·2ⁱ，再做 Richardson 外推；逐点极限取 N = 10¹⁵，在取样点上都是 0，再用辛普森公式积分。',
    p4: 'fₙ′(1) 用左差商 (fₙ(1) − fₙ(1 − h))/h 对 h = 1/(1000n·2ⁱ) 做 Richardson 外推，n = 10、100、1000 都一样，取极限；f 取 N = 10¹⁵ 时的 f_N，同样算左导数（h = 1/(1000·2ⁱ)）。',
  },
  compute() {
    // p1
    const I = (n: number): number => simpson((x) => x * x + Math.sin(n * x) / n, 0, 2, Math.max(200_000, Math.ceil((40 * n * 2) / (2 * Math.PI)) * 2));
    const I4 = I(10_000);
    const I5 = I(100_000);
    if (Math.abs(I4 - I5) > 1e-6) throw new Error('p1：n = 10⁴、10⁵ 时的积分相差太大');

    // p2：哪些量一定趋于真实的值
    const ns2 = [10, 30, 100];
    const reliable = [true, true, true, true, true];
    for (const truth of truths) {
      const real = readings(truth.f);
      for (const err of errors) {
        const gaps = ns2.map((n) => readings((t) => truth.f(t) + err.error(n, t)).map((v, i) => Math.abs(v - real[i])));
        for (let i = 0; i < 5; i++) {
          if (!(gaps[2][i] < 1e-9 || gaps[2][i] < gaps[0][i] / 2)) reliable[i] = false;
        }
        for (const i of [1, 4]) {
          if (gaps.some((g, j) => g[i] > 1 / ns2[j] + 1e-9)) throw new Error(`p2：${truth.name}、${err.name} 时第 ${i + 1} 个量的差超过 1/n`);
        }
      }
    }
    const p2 = reliable.flatMap((v, i) => (v ? [i + 1] : []));
    // 办法二：n 取到 10⁶，不取样读数，直接由式子判。A：30 + t/(24n) 处处上升，最高在 24 点，真值是 0 点。
    // C：1 + cos 的最小值是 0，加上 1/n 后最小值大于 0，0 度的次数由 1 变 0。D：30 不高于 30，30 + 1/n 全天高于 30，小时数由 0 变 24。
    // B、E：误差取 200 组随机的三角函数（振幅之和不超过 1/n），差都不超过 1/n。
    const big = 1e6;
    const bad = new Set<number>();
    if (24 / (24 * big) > 0) bad.add(1);
    if (1 + Math.cos(Math.PI) === 0 && 1 + Math.cos(Math.PI) + 1 / big > 0) bad.add(3);
    if (30 + 1 / big > 30) bad.add(4);
    const random = seededRandom(1204);
    const truth = truths[2].f;
    const hours = grid(0, 24, 2400);
    const meanOf = (g: (t: number) => number): number => simpson(g, 0, 24, 2400) / 24;
    for (let trial = 0; trial < 200; trial++) {
      const n = 1 + Math.floor(random() * 1000);
      const waves = Array.from({ length: 4 }, () => [random() / (4 * n), random() * 40, random() * 7]);
      const g = (t: number): number => truth(t) + waves.reduce((sum, [a, b, c]) => sum + a * Math.sin(b * t + c), 0);
      if (Math.abs(Math.max(...hours.map(g)) - Math.max(...hours.map(truth))) > 1 / n) bad.add(2);
      if (Math.abs(meanOf(g) - meanOf(truth)) > 1 / n) bad.add(5);
    }
    if ([1, 2, 3, 4, 5].some((k) => bad.has(k) === p2.includes(k))) throw new Error('p2：两种办法不一致');

    // p3：fₙ(x) = nx(1 − x²)ⁿ
    const f3 = (n: number, x: number): number => n * x * (1 - x * x) ** n;
    const lhs = richardson((n) => simpson((x) => f3(n, x), 0, 1, 200_000), 1000, 5);
    for (const x of grid(0, 1, 100_000)) {
      if (Math.abs(f3(BIG, x)) > 1e-12 || Math.abs(f3(10 * BIG, x)) > 1e-12) throw new Error(`p3：x = ${x} 处逐点极限不是 0`);
    }
    const rhs = simpson((x) => f3(BIG, x), 0, 1, 100_000);

    // p4：fₙ(x) = xⁿ/n
    // h 要比 1/n 小得多才进入 Richardson 外推管用的范围，所以 h 从 1/(1000n) 起取
    const leftDerivative = (g: (x: number) => number, k0: number): number => richardson((k) => (g(1) - g(1 - 1 / k)) * k, k0, 5);
    const derivs = [10, 100, 1000].map((n) => leftDerivative((x) => x ** n / n, 1000 * n));
    if (Math.max(...derivs) - Math.min(...derivs) > 1e-6) throw new Error('p4：fₙ′(1) 随 n 变化');
    const fPrime = leftDerivative((x) => x ** BIG / BIG, 1000);

    return {
      p1: { type: 'number', value: I5 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [lhs, rhs] },
      p4: { type: 'tuple', value: [derivs[2], fPrime] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
