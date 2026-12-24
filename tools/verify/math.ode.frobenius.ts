// 独立验算 math.ode.frobenius 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.frobenius.ts
// 指标方程不套公式 r(r − 1) + p₀r + q₀：把 x^r 代进算子，取最低次幂的系数，当作 r 的函数找零点。
// 系数用 seriesCoefficients 按次幂逐个令系数为零求出，不先手推递推公式。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { rk4VecAccurate, seriesCoefficients } from './math.ode._numeric.ts';

type Term = { c: number[]; d: number };

/** 把 x^r 代进 Σ c(x)y^{(d)}，最低次幂（次数变化最小的那些项）的系数。 */
function lowest(terms: Term[], r: number): number {
  const shift = Math.min(...terms.map(({ c, d }) => c.findIndex((v) => v !== 0) - d));
  let s = 0;
  for (const { c, d } of terms)
    for (let j = 0; j < c.length; j++) {
      if (c[j] === 0 || j - d !== shift) continue;
      let fall = 1;
      for (let i = 0; i < d; i++) fall *= r - i;
      s += c[j] * fall;
    }
  return s;
}

export const verification: Verification = {
  lesson: 'math.ode.frobenius',
  notes: {
    p1: '办法一：Z 从 1 往上，逐个找最低次幂系数的零点，头一个找不到零点的就是答案，换几个 E 都一样。办法二：换 x = e^{−s}，把方程往核的方向数值积很远，数解变号的次数：前一号至多一次，这一号一直变下去。',
    p2: '办法一：算子 r²P″ + 3rP′ 的最低次幂系数找零点，取远处趋于 0 的那个幂，按 P(a) = p 定系数。办法二：换 r = ae^s，数值积方程，打靶定出内壁处的斜率，使 s = 12 处 P 为 0，再读 s = ln 3 处的 P。',
    p3: '办法一：算子 xy″ + y′ + zy，按次幂求出系数，取级数在 x = 1 的和当作 z 的函数，找最小的正零点，α = 1/z。办法二：不用级数，从下端附近积方程，打靶找 y(1) 第一次为 0 的 α。',
    p4: '算子 2xy″ + y′ + y，r = 1/2、a₀ = 1，求出 a₁。',
  },
  compute() {
    // p1：(Ex + g)² − x² = g² + 2Egx + (E² − 1)x²，g = Z/137
    const firstBad = (E: number): number => {
      for (let Z = 1; Z <= 200; Z++) {
        const g = Z / 137;
        const T1: Term[] = [
          { c: [0, 0, 1], d: 2 },
          { c: [0, 2], d: 1 },
          { c: [g * g, 2 * E * g, E * E - 1], d: 0 },
        ];
        if (rootsOf((r) => lowest(T1, r), -10.0123, 9.9871, 4000).length === 0) return Z;
      }
      throw new Error('p1：200 号以内一直有实根');
    };
    const energies = [-0.8, 0.3, 0.7, 0.95];
    const p1 = firstBad(energies[0]);
    if (energies.some((E) => firstBad(E) !== p1)) throw new Error('p1：答案和 E 有关');
    // x = e^{−s}、y = e^{s/2}w：w_ss = (1/4 − (Ex + g)² + x²)w。从 s = 5 往核的方向积到 s = 305，数变号
    const signChanges = (Z: number, E: number): number => {
      const F = (s: number, [w, v]: number[]): number[] => {
        const x = Math.exp(-s);
        return [v, (0.25 - (E * x + Z / 137) ** 2 + x * x) * w];
      };
      let [w, v, n] = [1, 0, 0];
      for (let i = 0; i < 300; i++) {
        const next = rk4VecAccurate(F, 5 + i, [w, v], 6 + i, 40);
        if (next[0] * w < 0) n++;
        [w, v] = next;
      }
      return n;
    };
    for (const E of energies)
      if (signChanges(p1 - 1, E) > 1 || signChanges(p1, E) < 4) throw new Error('p1：两种办法对不上');

    // p2
    const T2: Term[] = [
      { c: [0, 0, 1], d: 2 },
      { c: [0, 3], d: 1 },
    ];
    const decays = rootsOf((r) => lowest(T2, r), -10.0123, 9.9871, 4000).filter((r) => r < -1e-9);
    if (decays.length !== 1) throw new Error('p2：远处趋于 0 的幂不止一个');
    const p2 = 3 ** decays[0];
    // r = ae^s：P_ss + 2P_s = 0；远处趋于 0 的解从 s = 0 用斜率打靶，令 P(12) = 0
    const shoot = (m: number, s: number): number => rk4VecAccurate((_, [, v]) => [v, -2 * v], 0, [1, m], s, 4000)[0];
    let [lo, hi] = [-5, 0];
    for (let i = 0; i < 60; i++) {
      const m = (lo + hi) / 2;
      if (shoot(m, 12) > 0) hi = m;
      else lo = m;
    }
    if (Math.abs(shoot((lo + hi) / 2, Math.log(3)) - p2) > 1e-6) throw new Error('p2：两种办法对不上');

    // p3
    const chain = (z: number): number =>
      seriesCoefficients(
        [
          { c: [0, 1], d: 2 },
          { c: [1], d: 1 },
          { c: [z], d: 0 },
        ],
        0,
        30,
      ).reduce((s, a) => s + a, 0);
    const zeros = rootsOf(chain, 0.0101, 12, 600);
    const p3 = 1 / zeros[0];
    // 换 x = e^s，方程成为 y_ss = −(x/α)y。下端附近 y ≈ 1 − x/α，从 s = −18 积到 0
    const end = (alpha: number): number => {
      const x0 = Math.exp(-18);
      return rk4VecAccurate((s, [y, v]) => [v, (-Math.exp(s) / alpha) * y], -18, [1 - x0 / alpha, -x0 / alpha], 0, 4000)[0];
    };
    let [aLo, aHi] = [0.5, 1];
    for (let i = 0; i < 50; i++) {
      const m = (aLo + aHi) / 2;
      if (end(m) > 0) aHi = m;
      else aLo = m;
    }
    if (Math.abs((aLo + aHi) / 2 - p3) > 1e-7) throw new Error('p3：两种办法对不上');
    const T4: Term[] = [
      { c: [0, 2], d: 2 },
      { c: [1], d: 1 },
      { c: [1], d: 0 },
    ];
    const a4 = seriesCoefficients(T4, 0.5, 1);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: a4[1] / a4[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
