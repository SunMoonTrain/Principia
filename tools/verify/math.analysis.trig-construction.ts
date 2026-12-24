// 独立验算 math.analysis.trig-construction 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.trig-construction.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { goldenMax, grid } from './math.analysis._numeric.ts';

/** 正弦、余弦的幂级数系数（前 count 项，下标是 x 的次数）。 */
function sinCoefficients(count: number): number[] {
  const c = new Array<number>(count).fill(0);
  let t = 1;
  for (let n = 1; n < count; n++) {
    t /= n;
    if (n % 2 === 1) c[n] = ((n - 1) / 2) % 2 === 0 ? t : -t;
  }
  return c;
}
function cosCoefficients(count: number): number[] {
  const c = new Array<number>(count).fill(0);
  let t = 1;
  c[0] = 1;
  for (let n = 1; n < count; n++) {
    t /= n;
    if (n % 2 === 0) c[n] = (n / 2) % 2 === 0 ? t : -t;
  }
  return c;
}
const evaluate = (c: number[], x: number): number => c.reduceRight((acc, a) => acc * x + a, 0);
const S = (x: number): number => evaluate(sinCoefficients(60), x);
const C = (x: number): number => evaluate(cosCoefficients(60), x);

export const verification: Verification = {
  lesson: 'math.analysis.trig-construction',
  notes: {
    p1: '取正弦、余弦幂级数的前 20 个系数，按柯西乘积相乘，读出 x³ 的系数。',
    p2: '用龙格-库塔法从 0 积分到 π，再用方程给出的泰勒系数递推求和。初速度取六个不同的值，结果都要一样。',
    p3: '在 [0, 2π]（周期取 2π 是题外常识，这里只用来定取样范围）上取 2×10⁴ 个点，再在最大的点附近用黄金分割细找。',
    p4: '直接对 x 的级数在 [0, 50] 上核对没有根，再从 0 往左走，找第一次变号并二分；另由余弦级数的第一个正零点平方、取负。',
  },
  compute() {
    // p1：sin x cos x 的 x³ 系数
    const s = sinCoefficients(20);
    const c = cosCoefficients(20);
    let p1 = 0;
    for (let k = 0; k <= 3; k++) p1 += s[k] * c[3 - k];

    // p2：f″ = −f，f(0) = 3，f′(0) 任意，求 f(π)
    // 办法一：四阶龙格-库塔法从 0 走到 π，初速度取好几个，结果都要一样
    const integrate = (v0: number): number => {
      const N = 4000;
      const h = Math.PI / N;
      let [y, v] = [3, v0];
      for (let i = 0; i < N; i++) {
        const [a1, b1] = [v, -y];
        const [a2, b2] = [v + (h / 2) * b1, -(y + (h / 2) * a1)];
        const [a3, b3] = [v + (h / 2) * b2, -(y + (h / 2) * a2)];
        const [a4, b4] = [v + h * b3, -(y + h * a3)];
        y += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
        v += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4);
      }
      return y;
    };
    // 办法二：由方程得泰勒系数的递推 (n + 2)(n + 1)c₍ₙ₊₂₎ = −cₙ，直接求和
    const seriesAt = (v0: number, x: number): number => {
      const k = [3, v0];
      for (let n = 0; n < 58; n++) k.push(-k[n] / ((n + 2) * (n + 1)));
      return evaluate(k, x);
    };
    const speeds = [-20, -3, 0, 1, 7.5, 100];
    const p2 = integrate(0);
    if (!speeds.every((v) => Math.abs(integrate(v) - p2) < 1e-8 && Math.abs(seriesAt(v, Math.PI) - p2) < 1e-8)) {
      throw new Error('p2：结果随初速度变，或者两种算法对不上');
    }

    // p3：2 sin x − 3 cos x 的最大值
    const f = (x: number): number => 2 * S(x) - 3 * C(x);
    const xs = grid(0, 2 * Math.PI, 20_000);
    let best = 0;
    for (let i = 1; i < xs.length; i++) if (f(xs[i]) > f(xs[best])) best = i;
    const p3 = f(goldenMax(f, xs[Math.max(0, best - 1)], xs[Math.min(xs.length - 1, best + 1)]));

    // p4：Σ xⁿ / (2n)! = 0 的最大实根，没有就填 0
    // 办法一：直接对 x 的级数求和。右边 [0, 50] 上核对没有根（那里每一项都不是负数，和不小于 1），再在 [−50, 0] 上取最靠右的根
    const g = (x: number): number => {
      let sum = 1;
      let t = 1;
      for (let n = 1; n <= 40; n++) {
        t *= x / ((2 * n - 1) * (2 * n));
        sum += t;
      }
      return sum;
    };
    if (!grid(0, 50, 5000).every((x) => g(x) >= 1)) throw new Error('p4：右边也有根');
    const roots = rootsOf(g, -50, 0, 4999);
    const p4 = roots.length === 0 ? 0 : Math.max(...roots);
    // 办法二：余弦级数的第一个正零点，平方以后取负
    const quarter = rootsOf(C, 0, 2, 1999)[0];
    if (Math.abs(-(quarter ** 2) - p4) > 1e-9) throw new Error('p4：两种算法对不上');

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
