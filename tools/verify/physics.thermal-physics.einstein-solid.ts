// 独立验算 physics.thermal-physics.einstein-solid 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.einstein-solid.ts
// 平均份数一律把一级一级的玻尔兹曼因子加起来算，热容用平均能量的中心差分，不套 1/(e^x−1) 和讲解的热容公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const R = 8.314;

/** 各级的概率，theta 是一份能量（开），加到因子小于 1e-18 为止。 */
function levels(theta: number, T: number): number[] {
  const w: number[] = [];
  for (let n = 0; ; n++) {
    const f = Math.exp((-n * theta) / T);
    if (f < 1e-18) break;
    w.push(f);
  }
  const z = w.reduce((s, x) => s + x, 0);
  return w.map((x) => x / z);
}

/** 平均几份能量，从最低一级算起。 */
const quanta = (theta: number, T: number): number => levels(theta, T).reduce((s, p, n) => s + n * p, 0);

/** 一个振子的热容，以 k_B 为单位；shift 是最低一级的能量（开）。 */
function heat(theta: number, T: number, shift = 0): number {
  const u = (t: number): number => levels(theta, t).reduce((s, p, n) => s + p * (shift + n * theta), 0);
  const d = T * 1e-4;
  return (u(T + d) - u(T - d)) / (2 * d);
}

/** 吉布斯熵，以 k_B 为单位。 */
const entropy = (theta: number, T: number): number =>
  -levels(theta, T).reduce((s, p) => s + p * Math.log(p), 0);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.einstein-solid',
  notes: {
    p1: '逐级求和得平均份数；从最低一级算起，不含零点能的半份。',
    p2:
      '检验的 θ：100、240、748、1310 K。A：每个 θ 取两倍再比 400 K 与 200 K；B：T = θ 时逐级求平均份数；' +
      'C：0.1θ 和 0.2θ 的平均份数之比；D：θ 按 √(12/13) 变小，比 250 到 320 K 的热容；' +
      'E：各级加 θ/2，比平均能量、吉布斯熵和差分得的热容。',
    p3: '每摩尔 3 倍阿伏伽德罗常量个振子，放热是两个温度的平均能量之差；煮掉的液氮由总热量除以汽化热。',
    p4: '对温度二分，使取走与交出的次数之比 n/(n+1) 等于 0.120，n 逐级求和得到。',
  },
  compute() {
    // p1
    const p1 = quanta(309, 300);

    // p2
    const thetas = [100, 240, 748, 1310];
    const close = (a: number, b: number): boolean => Math.abs(a - b) < 1e-6 * (Math.abs(a) + Math.abs(b));
    const optA = thetas.every((th) => close(heat(2 * th, 400), heat(th, 200)));
    const optB = thetas.every((th) => close(quanta(th, th), 1));
    const optC = thetas.every((th) => Math.abs(quanta(th, 0.2 * th) / quanta(th, 0.1 * th) - 2) < 0.5);
    const optD = [250, 298.15, 320].every((T) => heat(1310 * Math.sqrt(12 / 13), T) > heat(1310, T));
    const optE = thetas.every((th) =>
      [50, 300, 1000].every((T) => {
        // 抬高以后概率不变，只有平均能量多出 θ/2
        const p = levels(th, T);
        const up = p.reduce((s, q, n) => s + q * (n + 0.5) * th, 0);
        return (
          close(up - quanta(th, T) * th, th / 2) &&
          entropy(th, T) >= 0 &&
          Math.abs(heat(th, T, th / 2) - heat(th, T)) < 1e-6
        );
      }),
    );
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const perMole = (3 * R * 240 * (quanta(240, 300) - quanta(240, 77.4))) / 1000;
    const boiled = ((1 / 0.06355) * perMole * 1000) / 1.99e5;

    // p4
    const ratio = (T: number): number => quanta(748, T) / (quanta(748, T) + 1);
    let [lo, hi] = [100, 2000];
    check(ratio(lo) < 0.12 && ratio(hi) > 0.12, 'p4 二分法两端异号');
    for (let i = 0; i < 100; i++) {
      const m = (lo + hi) / 2;
      if (ratio(m) < 0.12) lo = m;
      else hi = m;
    }
    const T4 = (lo + hi) / 2;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [perMole, boiled] },
      p4: { type: 'tuple', value: [T4, quanta(748, T4)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
