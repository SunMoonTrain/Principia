// 独立验算 math.analysis.mean-value-proofs 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.mean-value-proofs.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { grid, richardson, seededRandom } from './math.analysis._numeric.ts';

/** 数值导数：对称差商 (f(x + h) − f(x − h))/(2h) 在 h → 0 时的极限，Richardson 外推（只用在光滑处）。 */
function d(f: (x: number) => number, x: number): number {
  return richardson((n) => (f(x + 1 / n) - f(x - 1 / n)) * (n / 2), 1000, 4);
}

/** 多项式（系数从低次到高次）在 x 处的值。 */
function poly(c: number[], x: number): number {
  return c.reduceRight((acc, v) => acc * x + v, 0);
}

/** 施图姆序列：p、p′，以后每一项是前两项相除的余式变号。 */
function sturm(c: number[]): number[][] {
  const chain = [c, c.slice(1).map((v, i) => v * (i + 1))];
  for (;;) {
    let r = [...chain[chain.length - 2]];
    const q = chain[chain.length - 1];
    while (r.length >= q.length) {
      const k = r[r.length - 1] / q[q.length - 1];
      const shift = r.length - q.length;
      r = r.map((v, i) => (i >= shift ? v - k * q[i - shift] : v)).slice(0, -1);
    }
    while (r.length > 0 && Math.abs(r[r.length - 1]) < 1e-7) r = r.slice(0, -1);
    if (r.length === 0) return chain;
    chain.push(r.map((v) => -v));
  }
}

/** 一串数里变号的次数（0 跳过）。 */
function signChanges(values: number[]): number {
  const signs = values.filter((v) => v !== 0).map(Math.sign);
  return signs.filter((v, i) => i > 0 && v !== signs[i - 1]).length;
}

export const verification: Verification = {
  lesson: 'math.analysis.mean-value-proofs',
  notes: {
    p1:
      '两种办法：先核对 3、6、9 是导数的根，再看左边在很远的左边、3、6、9、很远的右边处的符号变了几次（相邻两处之间导数不变号）；' +
      '用施图姆序列数 (−1000, 1000) 里不同的实根。另外核对 1 和 11 正是根。',
    p2:
      '先找反例：A 用 |x − 1/2|，B 用 eˣ/(1 + eˣ)，D 用 −x，逐个核对条件，再查内部各处导数都不为 0（找到反例的选项不对）。' +
      '没有反例的 C、E 用两种办法核对：各取 200 个随机函数，数值导数在内部都变号；手推的论证（切掉远处或高处，在闭区间上取最值）写在提示里。',
    p3: '用数值导数解 f\'(ξ)(g(2) − g(1)) − g\'(ξ)(f(2) − f(1)) = 0，在 (1, 2) 里找变号求根；只有一个根。',
    p4:
      '把 f 离散成 [0, 4] 上 4000 段的折线，每段斜率 ≤ 3。f(1) = f(4) − Σ_{[1,4]} 斜率×段长，[1, 4] 上斜率都取 3 时最小，同时 [0, 1] 上的斜率要凑出 f(1) − f(0)。' +
      '再拿一个处处可导的例子核对这个最小值取得到：x ≤ 1 时 f = 4x² − 5x，x ≥ 1 时 f = 3x − 4（检查 f(0)、f(4)、各处导数 ≤ 3、在 1 处可导）。',
  },
  compute() {
    // p1：x⁴ − 24x³ + 198x² − 648x + 473 = 0 有几个不同的实根
    const quartic = [473, -648, 198, -24, 1];
    const cubic = quartic.slice(1).map((v, i) => v * (i + 1));
    if (![3, 6, 9].every((x) => poly(cubic, x) === 0)) throw new Error('p1：3、6、9 不是导数的根');
    const byRolle = signChanges([-1000, 3, 6, 9, 1000].map((x) => poly(quartic, x)));
    const chain = sturm(quartic);
    const bySturm = signChanges(chain.map((c) => poly(c, -1000))) - signChanges(chain.map((c) => poly(c, 1000)));
    if (byRolle !== bySturm) throw new Error(`p1：两种办法不一致：${byRolle} 和 ${bySturm}`);
    if (poly(quartic, 1) !== 0 || poly(quartic, 11) !== 0) throw new Error('p1：1 和 11 不是根');

    // p2：改过条件的罗尔定理
    const inner = (a: number, b: number): number[] => grid(a, b, 4000).slice(1, -1);
    const kink = (x: number): number => Math.abs(x - 0.5);
    const logistic = (x: number): number => 1 / (1 + Math.exp(-x));
    const counterexample: (boolean | null)[] = [
      // A：两端相等，只在 1/2 处不可导，别处导数是 ±1
      kink(0) === kink(1) &&
        inner(0, 1)
          .filter((x) => Math.abs(x - 0.5) > 2e-3)
          .every((x) => Math.abs(Math.abs(d(kink, x)) - 1) < 1e-6),
      // B：总在 0 和 1 之间，导数处处为正
      inner(-15, 15).every((x) => logistic(x) > 0 && logistic(x) < 1 && d(logistic, x) > 0),
      null,
      // D：−x 在 0 处取到最大值，导数处处是 −1
      inner(0, 100).every((x) => -x < 0 && Math.abs(d((t) => -t, x) + 1) < 1e-6),
      null,
    ];
    const rand = seededRandom(1690);
    const wave = (): ((x: number) => number) => {
      const c = Array.from({ length: 4 }, () => 4 * rand() - 2);
      return (x) => c.reduce((acc, v, j) => acc + v * Math.sin((j + 1) * x), 0);
    };
    const changesSign = (g: (x: number) => number, xs: number[]): boolean => {
      const slopes = xs.map((x) => d(g, x));
      return Math.min(...slopes) < 0 && Math.max(...slopes) > 0;
    };
    const holds = [
      // C：两端趋于正无穷
      Array.from({ length: 200 }, () => {
        const [a, b, w] = [rand() + 0.1, rand() + 0.1, wave()];
        return changesSign((x) => a / x + b / (1 - x) + w(6 * x), grid(0.01, 0.99, 1000));
      }).every(Boolean),
      // E：f(0) = 0，在无穷远处也趋于 0
      Array.from({ length: 200 }, () => {
        const w = wave();
        return changesSign((x) => w(x) * Math.exp(-x / 5), grid(0.01, 60, 3000));
      }).every(Boolean),
    ];
    if (!holds.every(Boolean)) throw new Error('p2：C 或 E 有随机函数的导数不变号');
    const p2 = counterexample.flatMap((found, i) => {
      if (found === false) throw new Error('p2：反例不成立');
      return found === null ? [i + 1] : [];
    });

    // p3：f = x³，g = x²，[1, 2]
    const f3 = (x: number): number => x ** 3;
    const g3 = (x: number): number => x * x;
    const r3 = rootsOf((x) => d(f3, x) * (g3(2) - g3(1)) - d(g3, x) * (f3(2) - f3(1)), 1 + 1e-9, 2 - 1e-9, 3000);
    if (r3.length !== 1) throw new Error(`p3：根不止一个：${r3.join(', ')}`);

    // p4：折线模型里 f(1) 的最小值
    const N = 4000;
    const h = 4 / N;
    const slopes = new Float64Array(N);
    const iOne = N / 4; // 第 iOne 个分点是 x = 1
    for (let i = iOne; i < N; i++) slopes[i] = 3; // [1, 4] 上都取最大斜率
    const fAt1 = 8 - Array.from(slopes.subarray(iOne)).reduce((s, v) => s + v * h, 0);
    for (let i = 0; i < iOne; i++) slopes[i] = (fAt1 - 0) / 1; // [0, 1] 上用常数斜率凑出 f(1) − f(0)
    if (Math.max(...slopes) > 3 + 1e-12) throw new Error('p4：折线的斜率超过 3');
    // 处处可导的例子
    const ex = (x: number): number => (x <= 1 ? 4 * x * x - 5 * x : 3 * x - 4);
    const okEx =
      Math.abs(ex(0)) < 1e-12 &&
      Math.abs(ex(4) - 8) < 1e-12 &&
      grid(0, 4, 4000).every((x) => (Math.abs(x - 1) < 1e-9 ? true : d(ex, x) <= 3 + 1e-6)) &&
      Math.abs(d((x) => ex(x), 1 - 1e-7) - 3) < 1e-3 &&
      Math.abs((ex(1 + 1e-7) - ex(1)) / 1e-7 - 3) < 1e-5 &&
      Math.abs((ex(1) - ex(1 - 1e-7)) / 1e-7 - 3) < 1e-5;
    if (!okEx || Math.abs(ex(1) - fAt1) > 1e-9) throw new Error('p4：可导的例子没有取到折线模型的最小值');

    return {
      p1: { type: 'number', value: byRolle },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: r3[0] },
      p4: { type: 'number', value: fAt1 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
