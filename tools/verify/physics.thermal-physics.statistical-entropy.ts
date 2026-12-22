// 独立验算 physics.thermal-physics.statistical-entropy 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.statistical-entropy.ts
// 第 1 题按一池热容有限的水从头加热来算，第 3 题逐项累加排法数的对数，第 4 题对熵作数值求导，都不套讲解的公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const kB = 1.380649e-23;

/** N 个振子共 q 份能量的微观态数的对数，逐项累加：C(q+N-1, q)。 */
function lnEinstein(N: number, q: number): number {
  let s = 0;
  for (let j = 1; j <= q; j++) s += Math.log((N - 1 + j) / j);
  return s;
}

/** N 个格点里挑 k 个的排法数的对数，逐项累加。 */
function lnChoose(N: number, k: number): number {
  let s = 0;
  for (let j = 1; j <= k; j++) s += Math.log((N - k + j) / j);
  return s;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.statistical-entropy',
  notes: {
    p1: '一池水的热容取 4.18×10⁶、10⁹、10¹² J/K，从 300 K 起吸 1 J，热力学熵变 C·ln(1+Q/(CT)) 除以 k_B；热容越大越接近极限值，三位有效数字已经不变。',
    p2:
      'A、E：乙的多重性取 1、2、3、10、10⁶ 逐个代；B：两块爱因斯坦固体各 200、600 个振子，每份能量相同，平均份数相同（温度相同），比熵；' +
      'C：同样两块各 50 个振子共 100 份，从最可能的分法出发，算下一刻换成别的分法时两块熵之和的变化，并算出不在最高处的概率；' +
      'D：宽容度远小于一个分子的能量时多重性和它成正比，另用 3N/2 次幂的球壳（N = 10⁴，δU 是一个分子能量的 10⁻⁶、10⁻⁴）直接核对。',
    p3: 'N = 10⁸、10¹⁰、10¹² 个格点里挑百万分之一，排法数的对数逐项累加，除以 N 再乘 R；取最大的 N。',
    p4: '由 S(M) 和 U = Mc² 对 M 作中心差分，得 dU/dS，不先化简。',
  },
  compute() {
    // p1
    const k1 = 1.381e-23;
    const rises = [4.18e6, 4.18e9, 4.18e12].map((C) => (C * Math.log1p(1 / (C * 300))) / k1 / 1e20);
    check(rises.every((r) => r.toPrecision(3) === rises[2].toPrecision(3)), 'p1 和池子多大无关');
    const p1 = rises[2];

    // p2
    const omegas = [1, 2, 3, 10, 1e6];
    const optA = omegas.every((w) => Math.abs(Math.log(w * w) - 2 * Math.log(w)) < 1e-12);
    const optE = omegas.every((w) => Math.abs(Math.log(2 * w) - 2 * Math.log(w)) < 1e-12);
    const optB = Math.abs(lnEinstein(200, 400) - lnEinstein(600, 1200)) < 1;
    const total = (qA: number): number => lnEinstein(50, qA) + lnEinstein(50, 100 - qA);
    const all = Array.from({ length: 101 }, (_, q) => total(q));
    const top = Math.max(...all);
    const z = all.reduce((s, v) => s + Math.exp(v - top), 0);
    const offPeak = 1 - all.filter((v) => v > top - 1e-9).length / z;
    check(offPeak > 0.5, 'p2 C 多数时候不正好停在最高处');
    const optC = offPeak === 0;
    // 球壳：ln[(U+δ)^(3N/2) − U^(3N/2)]，U = N（一个分子的能量取 1）
    const lnShell = (N: number, d: number): number => {
      const a = 1.5 * N * Math.log1p(d / N);
      return 1.5 * N * Math.log(N) + Math.log(Math.expm1(a));
    };
    const rise = lnShell(1e4, 1e-4) - lnShell(1e4, 1e-6);
    check(Math.abs(rise - Math.log(100)) < 1e-3, 'p2 D 球壳的个数和宽容度成正比');
    const optD = rise * kB < 1e-22;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const perSite = [1e8, 1e10, 1e12].map((N) => (lnChoose(N, N / 1e6) / N) * 8.314 * 1e4);
    check(Math.abs(perSite[2] / perSite[1] - 1) < 1e-3, 'p3 已经收敛');
    const p3 = perSite[2];

    // p4
    const [M, G, c, hbar, k4] = [1.99e30, 6.67e-11, 3e8, 1.055e-34, 1.38e-23];
    const S = (m: number): number => (4 * Math.PI * k4 * G * m * m) / (hbar * c);
    const h = M * 1e-4;
    const p4 = ((2 * h * c * c) / (S(M + h) - S(M - h))) * 1e8;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
