// 独立验算 math.differential-geometry.tangent-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.tangent-spaces.ts
//
// p1 不乘雅可比矩阵：由 dy/dλ = 1/cos λ 数值积分出 y(λ)，让船沿一条航线走，对海图坐标求差商。
// p2 不靠辨认：在一组检验函数上逐条试线性、乘积法则；都通过的，再试它是不是等于某条直线给出的变化率。
// p3 不写 n、c 的公式：每一刻在直线上取两点，读出 x = ny + c 的 n、c，再求差商。
// p4 让路牌真的走一小段，两头各投影一次，求差商。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Fn = (x: number, y: number) => number;

/** 在 0 处的中心差商，两个步长做一次外推。 */
function rate(g: (t: number) => number, h = 1e-3): number {
  const d = (s: number) => (g(s) - g(-s)) / (2 * s);
  return (4 * d(h / 2) - d(h)) / 3;
}

/** 辛普森积分。 */
function integrate(f: (x: number) => number, a: number, b: number, n = 200): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h);
  return (s * h) / 3;
}

const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;

export const verification: Verification = {
  lesson: 'math.differential-geometry.tangent-spaces',
  notes: {
    p1: 'λ(t) = 60° + 0.002t，φ(t) = φ₀ + 0.004t；y 由 1/cos λ 从 0 积分得到；差商换成毫弧度每小时。换成弯的航线（加 t² 项）结果不变。',
    p2:
      '检验函数：1、x、y、x²、xy、y²、e^x·cos y、sin(x+2y)、1+x−y。A 违反乘积法则（取 1·1），B 违反线性（取 x+x），'
      + 'C 违反乘积法则（取 x·x）。D、E 都通过，并且分别等于沿直线 t(1,−3)、t(1,1) 的变化率。',
    p3: 'm = 2+0.4t，b = −3+0.2t，取 x = 0、1 的两点读 n、c。',
    p4: '(2+t, 1, 4−2t) 投影后求差商。',
  },
  compute() {
    // ---- p1 ----
    const lat = Math.PI / 3;
    const chartY = (l: number) => integrate((s) => 1 / Math.cos(s), 0, l);
    const p1At = (bend: number) => [
      rate((t) => 0.3 + 0.004 * t + bend * t * t, 0.1) * 1000,
      rate((t) => chartY(lat + 0.002 * t - bend * t * t), 0.1) * 1000,
    ];
    const p1 = p1At(0);
    if (p1At(1e-3).some((v, i) => Math.abs(v - p1[i]) > 1e-4)) throw new Error('p1：结果依赖航线的弯法');

    // ---- p2 ----
    const tests: Fn[] = [
      () => 1,
      (x) => x,
      (_x, y) => y,
      (x) => x * x,
      (x, y) => x * y,
      (_x, y) => y * y,
      (x, y) => Math.exp(x) * Math.cos(y),
      (x, y) => Math.sin(x + 2 * y),
      (x, y) => 1 + x - y,
    ];
    const fx = (f: Fn) => rate((t) => f(t, 0));
    const fy = (f: Fn) => rate((t) => f(0, t));
    const rules: ((f: Fn) => number)[] = [
      (f) => f(0, 0),
      (f) => fx(f) ** 2,
      (f) => (f(1e-3, 0) - 2 * f(0, 0) + f(-1e-3, 0)) / 1e-6,
      (f) => fx(f) - 3 * fy(f),
      (f) => rate((t) => f(t, 2 * t * t + t)),
    ];
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-4;
    const p2 = rules.flatMap((D, i) => {
      for (const f of tests)
        for (const g of tests) {
          if (!near(D((x, y) => 2 * f(x, y) - 3 * g(x, y)), 2 * D(f) - 3 * D(g))) return [];
          if (!near(D((x, y) => f(x, y) * g(x, y)), D(f) * g(0, 0) + f(0, 0) * D(g))) return [];
        }
      // 真的是切向量：找得到一条曲线（直线就行）给出它
      const a = D((x) => x);
      const b = D((_x, y) => y);
      return tests.every((f) => near(D(f), rate((t) => f(a * t, b * t)))) ? [i + 1] : [];
    });

    // ---- p3 ----
    const nc = (t: number) => {
      const m = 2 + 0.4 * t;
      const b = -3 + 0.2 * t;
      const P = [0, b];
      const Q = [1, m + b];
      const n = (Q[0] - P[0]) / (Q[1] - P[1]);
      return [n, P[0] - n * P[1]];
    };
    const p3 = [0, 1].map((k) => round(rate((t) => nc(t)[k])));

    // ---- p4 ----
    const image = (t: number) => {
      const [X, Y, Z] = [2 + t, 1, 4 - 2 * t];
      return [X / Z, Y / Z];
    };
    const p4 = [0, 1].map((k) => round(rate((t) => image(t)[k])));

    return {
      p1: { type: 'tuple', value: p1.map((v) => round(v, 6)) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
