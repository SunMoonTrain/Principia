// 独立验算 physics.thermal-physics.grand-canonical 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.grand-canonical.ts
// 第 1 题不直接用吉布斯因子：把粒子库取成 N 个分子的单原子理想气体，数它少了一个分子、多了能量以后的分法；第 3、4 题列出每种占法的份量，用二分法找压强。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 单调函数 f 在 [a, b] 上的零点。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

interface State {
  E: number;
  N: number;
}

/** 有限个微观态的巨正则分布：各个微观态的概率。 */
function grand(states: State[], mu: number, kT: number): number[] {
  const x = states.map((s) => -(s.E - mu * s.N) / kT);
  const top = Math.max(...x);
  const w = x.map((v) => Math.exp(v - top));
  const xi = w.reduce((s, v) => s + v, 0);
  return w.map((v) => v / xi);
}

const meanN = (states: State[], mu: number, kT: number): number =>
  grand(states, mu, kT).reduce((s, p, i) => s + p * states[i].N, 0);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.grand-canonical',
  notes: {
    p1:
      '粒子库取 N 个分子的单原子理想气体（N = 10⁵、10⁶、10⁷），微观态数和 (cV)^N·U^(3N/2)/(N!·Γ(3N/2)) 成正比，U = 3N·k_BT/2；' +
      '格子常数 c 由「化学势 = −0.55 eV」定。占上时库少一个分子、多 0.50 eV，两种情形的分法数之比就是概率之比；N 增大时趋于吉布斯因子的结果。',
    p2:
      '检验的系统：一个位置（−0.5 eV）；一个位置（化学势 −0.1 eV、能量 −0.5 eV，占着的概率大于一半）；占着时有两个微观态、能量等于化学势的位置；两个位置互相吸引或排斥；三个能级各至多两个。温度 100 到 3000 K。' +
      'A：能量都是 0、粒子数不同的两个微观态；B：粒子数相同、能量不同的每一对微观态，比较化学势 −0.6、−0.2、0.3 eV 时的概率之比；C：平均粒子数在化学势的格点上逐点比；D、E：直接归一化。',
    p3: '占据比例由「空 1、占 p/p½」两个份量归一化，对压强二分找 10%、90%；放下的比例 =（肺里占的 − 肌肉里占的）÷ 肺里占的。',
    p4: '空、占氧、占一氧化碳三个份量归一化（p½(O₂) 任取三个值，结果和它无关），对一氧化碳的分压二分使占着的位置里它占 30%；再换氧的分压直接算。第（2）问用准确的和舍入到三位的分压各算一遍，三位有效数字相同。',
  },
  compute() {
    const kB = 8.617e-5;

    // p1
    const kT = kB * 300;
    const mu = -0.55;
    const eps = -0.5;
    // ln Ω(U, N) = N·lnc + 1.5N·lnU − lnΓ(1.5N) − lnN!；比值只用到差，避免大数相减：
    // ln[Ω(U−ε, N−1)/Ω(U, N)] = −lnc + 1.5(N−1)ln(1−ε/U) − 1.5·lnU + ln[Γ(1.5N)/Γ(1.5N−1.5)] + lnN
    const lnGammaRatio = (x: number): number =>
      // Γ(x)/Γ(x−1.5)，x 很大时的展开（到 1/x）
      1.5 * Math.log(x) + (1.5 * (-1.5 - 1)) / (2 * x);
    const finite = [1e5, 1e6, 1e7].map((N) => {
      const U = 1.5 * N * kT;
      // 库的 μ = −T·∂S/∂N（U、V 不变），S 用斯特林公式：μ/kT = lnN + 1.5·ln(1.5N) − lnc − 1.5·lnU，由此定 lnc
      const lnc = Math.log(N) + 1.5 * Math.log(1.5 * N) - 1.5 * Math.log(U) - mu / kT;
      const lnRatio =
        -lnc + 1.5 * (N - 1) * Math.log1p(-eps / U) - 1.5 * Math.log(U) + lnGammaRatio(1.5 * N) + Math.log(N);
      return 1 / (1 + Math.exp(-lnRatio));
    });
    const site: State[] = [
      { E: 0, N: 0 },
      { E: eps, N: 1 },
    ];
    const p1 = grand(site, mu, kT)[1];
    check(Math.abs(finite[2] / p1 - 1) < 1e-4, 'p1 数库的分法和吉布斯因子一致');
    check(Math.abs(finite[2] - p1) < Math.abs(finite[0] - p1), 'p1 库越大越接近');

    // p2
    const temps = [100, 300, 1000, 3000].map((T) => kB * T);
    const same: State[] = [
      { E: 0, N: 0 },
      { E: 0, N: 1 },
    ];
    const optA = temps.every((t) => {
      const p = grand(same, -0.1, t);
      return Math.abs(p[0] - p[1]) < 1e-9;
    });
    const pair = (w: number): State[] => [
      { E: 0, N: 0 },
      { E: -0.3, N: 1 },
      { E: -0.3, N: 1 },
      { E: -0.6 + w, N: 2 },
    ];
    const levels: State[] = [];
    for (let a = 0; a <= 2; a++)
      for (let b = 0; b <= 2; b++)
        for (let c = 0; c <= 2; c++) levels.push({ E: 0.05 * b + 0.1 * c, N: a + b + c });
    const systems = [site, same, pair(-0.1), pair(0.1), levels];
    // 有一对「粒子数相同、能量不同」的微观态比值不变，B 就错；一对都没有的系统不能用来判断
    const pairsChange = systems.flatMap((s) =>
      s.flatMap((a, i) =>
        s.flatMap((b, j) => {
          if (j <= i || a.N !== b.N || a.E === b.E) return [];
          return temps.map((t) => {
            const logRatio = [-0.6, -0.2, 0.3].map((m) => {
              const p = grand(s, m, t);
              return Math.log(p[i]) - Math.log(p[j]);
            });
            return logRatio.some((r) => Math.abs(r - logRatio[0]) > 1e-6);
          });
        }),
      ),
    );
    check(pairsChange.length > 0, 'p2 B 有可比的一对微观态');
    const optB = pairsChange.every((c) => c);
    const optC = systems.every((s) =>
      temps.every((t) => {
        let last = -Infinity;
        for (let m = -1; m <= 0.5; m += 0.01) {
          const n = meanN(s, m, t);
          if (n < last - 1e-12) return false;
          last = n;
        }
        return true;
      }),
    );
    const optD = temps.every((t) => [-0.6, -0.4, -0.1].every((m) => grand(site, m, t)[1] < 0.5));
    const optE = temps.every((t) =>
      [-0.4, 0, 0.3].every((m) => {
        const p = grand([{ E: 0, N: 0 }, { E: m, N: 1 }, { E: m, N: 1 }], m, t);
        return p[1] + p[2] > 0.5;
      }),
    );
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const theta = (p: number, half: number): number => p / half / (1 + p / half);
    const half = 0.37;
    const ratio = bisect((p) => theta(p, half) - 0.9, 0, 1e4) / bisect((p) => theta(p, half) - 0.1, 0, 1e4);
    const lung = theta(13.3, half);
    const muscle = theta(5.3, half);
    const released = (lung - muscle) / lung;

    // p4
    const M = 230;
    const co = (pO2: number, pCO: number, halfO2: number): number => {
      const w = [1, pO2 / halfO2, pCO / (halfO2 / M)];
      return w[2] / (w[1] + w[2]);
    };
    const pcos = [1, 3.5, 10].map((h) => bisect((p) => co(13.3, p, h) - 0.3, 0, 10));
    check(pcos.every((x) => Math.abs(x / pcos[0] - 1) < 1e-9), 'p4 和氧自己的 p½ 无关');
    const after = co(280, pcos[0], 3.5);
    const rounded = co(280, Number(pcos[0].toPrecision(3)), 3.5);
    check(after.toPrecision(3) === rounded.toPrecision(3), 'p4 第（2）问用舍入的分压也一样');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [ratio, released] },
      p4: { type: 'tuple', value: [pcos[0], after] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
