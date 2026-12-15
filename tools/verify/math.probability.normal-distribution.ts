// 独立验算 math.probability.normal-distribution 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.normal-distribution.ts
//
// Φ 不用讲解的公式，也不用 erf：直接对 φ(t) = e^{-t²/2}/√(2π) 做复合辛普森积分，
// Φ(z) = 1/2 + ∫_0^z φ（Φ(0) = 1/2 另由 ∫_0^8 φ ≈ 1/2 核过）。反查用二分。
// 每道数值题算两遍：甲按题面给的 Φ 值算，乙按精确的 Φ 算（交出的答案）；
// 两遍都照题面的位数四舍五入，结果相同才交出。p4 的 μ、σ 由两个比例解出，甲、乙都是 170、6。
// 选择题 p2：每个选项在一组参数 (μ, σ) 上逐个用数值积分判真假，
// 参数含 σ 很小（0.1、0.3）、σ = 1/√(2π) 的边界、σ 很大，以及 μ 取负数、0、正数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (t: number): number => Math.exp(-t * t / 2) / Math.sqrt(2 * Math.PI);

/** 复合辛普森：∫_a^b f。 */
function simpson(f: (t: number) => number, a: number, b: number, n = 20_000): number {
  if (a === b) return 0;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 === 1 ? 4 : 2);
  return (s * h) / 3;
}

const Phi = (z: number): number => 0.5 + simpson(phi, 0, z);

/** Φ(z) = p 的 z，二分。 */
function PhiInv(p: number): number {
  let lo = -10;
  let hi = 10;
  for (let k = 0; k < 100; k++) {
    const m = (lo + hi) / 2;
    if (Phi(m) < p) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/** N(μ, σ²) 的密度，直接照定义写。 */
const dens = (mu: number, s: number) => (x: number): number =>
  Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (Math.sqrt(2 * Math.PI) * s);

/** N(μ, σ²) 落在 (a, b] 的概率：在原变量上对密度积分，不先标准化。 */
function probN(mu: number, s: number, a: number, b: number): number {
  const lo = Math.max(a, mu - 12 * s);
  const hi = Math.min(b, mu + 12 * s);
  if (hi <= lo) return 0;
  return simpson(dens(mu, s), lo, hi, 40_000);
}

const round = (x: number, d: number): number => Math.round(x * 10 ** d) / 10 ** d;

function same(name: string, a: number, b: number, d: number): void {
  if (round(a, d) !== round(b, d)) throw new Error(`${name}：按给定 Φ 值和按精确值四舍五入后不同，${a} 和 ${b}`);
}

export const verification: Verification = {
  lesson: 'math.probability.normal-distribution',
  notes: {
    p1: '前 2% 的界线 x 满足 P(X ≥ x) = 0.02，即 Φ((x−100)/15) = 0.98；照题面 x = 100 + 15×2.054 = 130.81，精确的 z = 2.05375 得 130.806，都保留成 130.8',
    p2: 'A：(X−1)/4 的方差是 1/4，假；B：σ = 0.1 时峰高约 3.99，假；C：对称，真；D：f(μ+σ)/f(μ) = e^{-1/2}，真；E：Φ(1) ≈ 0.8413，真。每项在 9 组 (μ, σ) 上用数值积分判过',
    p3: '（1）Φ((10−10.05)/0.04) = 1 − Φ(1.25)，照题面 0.1056，精确 0.10565，都保留成 0.106；（2）μ − 2.576×0.04 ≥ 10，照题面 10.10304，精确 z = 2.57583 得 10.10303，都保留成 10.103；另在原变量上积分核了均值取它时不足的比例是 0.5%',
    p4: '1 − Φ((176−μ)/σ) = 0.1587 ⇒ 176 = μ + σ；Φ((158−μ)/σ) = 0.0228 ⇒ 158 = μ − 2σ；解得 μ = 170、σ = 6；门框 170 + 2.326×6 = 183.956，精确 z 得 183.958，都保留成 184.0',
  },
  compute() {
    // Φ(0) 的旁证：右半边的积分是 1/2
    if (Math.abs(simpson(phi, 0, 8) - 0.5) > 1e-12) throw new Error('φ 的右半边积分不是 1/2');

    // ---- p1 ----
    const p1Given = 100 + 15 * 2.054;
    const p1Exact = 100 + 15 * PhiInv(0.98);
    same('p1', p1Given, p1Exact, 1);
    // 旁证：在原变量上积分，界线以上的比例是 2%
    const upper = probN(100, 15, p1Exact, Infinity);
    if (Math.abs(upper - 0.02) > 1e-9) throw new Error(`p1：界线以上的比例是 ${upper}`);

    // ---- p2 ----
    const params: [number, number][] = [
      [0, 1], [1, 2], [-3, 0.1], [2, 0.3], [0, 1 / Math.sqrt(2 * Math.PI)], [5, 10], [-1, 0.5], [0.7, 3], [100, 15],
    ];
    const truth = (opt: number): boolean => {
      const results = params.map(([mu, s]) => {
        const f = dens(mu, s);
        switch (opt) {
          case 1: {
            // μ = 1、σ² = 4 时 (X−1)/4 是否服从 N(0,1)：比方差与 1 的差，以及 P((X−1)/4 ≤ 1) 与 Φ(1)
            const v = simpson((x) => ((x - 1) / 4) ** 2 * dens(1, 2)(x), 1 - 30, 1 + 30, 40_000);
            const p = probN(1, 2, -Infinity, 1 + 4);
            return Math.abs(v - 1) < 1e-6 && Math.abs(p - Phi(1)) < 1e-6;
          }
          case 2: {
            // f(x) ≤ 1 对所有 x：在细网格上找最大值
            let m = 0;
            for (let i = -60_000; i <= 60_000; i++) m = Math.max(m, f(mu + (i / 10_000) * s));
            return m <= 1 + 1e-12;
          }
          case 3:
            return Math.abs(probN(mu, s, mu + 1, Infinity) - probN(mu, s, -Infinity, mu - 1)) < 1e-9;
          case 4:
            return Math.abs(f(mu + s) - Math.exp(-0.5) * f(mu)) < 1e-12 * f(mu);
          case 5:
            return probN(mu, s, -Infinity, mu + s) > 0.8;
          default:
            throw new Error('选项越界');
        }
      });
      return results.every(Boolean);
    };
    const chosen = [1, 2, 3, 4, 5].filter(truth);

    // ---- p3 ----
    const p3aGiven = 1 - 0.8944;
    const p3aExact = Phi((10 - 10.05) / 0.04);
    same('p3（1）', p3aGiven, p3aExact, 3);
    const p3bGiven = 10 + 2.576 * 0.04;
    const p3bExact = 10 + PhiInv(0.995) * 0.04;
    same('p3（2）', p3bGiven, p3bExact, 3);
    const short = probN(p3bExact, 0.04, -Infinity, 10);
    if (Math.abs(short - 0.005) > 1e-9) throw new Error(`p3（2）：不足的比例是 ${short}`);
    // 旁证：在原变量上积分核（1）
    if (Math.abs(probN(10.05, 0.04, -Infinity, 10) - p3aExact) > 1e-9) throw new Error('p3（1）：两条路对不上');

    // ---- p4 ----
    // 176 的上方 15.87% ⇒ (176−μ)/σ = z1，Φ(z1) = 0.8413；158 的下方 2.28% ⇒ (158−μ)/σ = −z2，Φ(z2) = 0.9772
    const solve = (z1: number, z2: number): [number, number] => {
      const s = (176 - 158) / (z1 + z2);
      return [176 - z1 * s, s];
    };
    const [muG, sG] = solve(1, 2); // 照题面：Φ(1) = 0.8413、Φ(2) = 0.9772
    const [muE, sE] = solve(PhiInv(1 - 0.1587), PhiInv(1 - 0.0228)); // 照题面的百分数精确反查
    same('p4 μ', muG, muE, 1);
    same('p4 σ', sG, sE, 1);
    const doorG = muG + 2.326 * sG;
    const doorE = muG + PhiInv(0.99) * sG;
    same('p4 门框', doorG, doorE, 1);
    if (Math.abs(probN(muG, sG, -Infinity, doorE) - 0.99) > 1e-9) throw new Error('p4：门框以下不是 99%');

    return {
      // 交出精确值（标准答案也按精确的分位数写）；照题面 Φ 值算的甲已由 same() 核过四舍五入后相同
      p1: { type: 'number', value: p1Exact },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3aExact, p3bExact] },
      p4: { type: 'tuple', value: [muG, sG, doorE] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
