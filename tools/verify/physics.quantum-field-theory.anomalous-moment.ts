// 独立验算 physics.quantum-field-theory.anomalous-moment 的 p1–p4（简单题、中等题）。
// p1 照讲解的系数截断级数，看「算到第 n 项」的预言离五项之和多远，找最小的 n；p2 不用「差频除以转圈的频率等于 a」，直接逐步积分
// 速度和自旋在磁场里的转动，数圈；p3 照历史上的步骤走一遍「量」的过程，再解出 a；
// p4 用五项级数代三个 α，直接比三个预言的 a，不用「a 正比于 α」；误差用随机抽样合起来。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.anomalous-moment.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

const COEFFICIENTS = [0.5, -0.3285, 1.1812, -1.9122, 5.9];

/** 级数的前 n 项之和，x = α/π。 */
const series = (x: number, n = COEFFICIENTS.length): number =>
  COEFFICIENTS.slice(0, n).reduce((sum, c, i) => sum + c * x ** (i + 1), 0);

/** 平面里绕 z 轴转：dv/dt = w·(−v_y, v_x)。一步四阶龙格-库塔。 */
function turn([x, y]: readonly [number, number], w: number, dt: number): [number, number] {
  const f = (p: number, q: number): [number, number] => [-w * q, w * p];
  const [a1, b1] = f(x, y);
  const [a2, b2] = f(x + (a1 * dt) / 2, y + (b1 * dt) / 2);
  const [a3, b3] = f(x + (a2 * dt) / 2, y + (b2 * dt) / 2);
  const [a4, b4] = f(x + a3 * dt, y + b3 * dt);
  return [x + (dt * (a1 + 2 * a2 + 2 * a3 + a4)) / 6, y + (dt * (b1 + 2 * b2 + 2 * b3 + b4)) / 6];
}

/**
 * 慢电子在匀强磁场里：速度照洛伦兹力以 1（单位取转圈的角频率）转，
 * 自旋照力矩 g·(q/2m)·S×B 以 g/2 转，开始时两样同向。
 * 走 laps 圈以后，自旋领先速度多少弧度。夹角逐步累加，不会漏掉整圈。
 */
function lead(g: number, laps: number, steps = 400): number {
  let v: [number, number] = [1, 0];
  let s: [number, number] = [1, 0];
  let last = 0;
  let total = 0;
  const dt = (2 * Math.PI) / steps;
  for (let i = 0; i < laps * steps; i++) {
    v = turn(v, 1, dt);
    s = turn(s, g / 2, dt);
    const angle = Math.atan2(v[0] * s[1] - v[1] * s[0], v[0] * s[0] + v[1] * s[1]);
    let d = angle - last;
    if (d < -Math.PI) d += 2 * Math.PI;
    if (d > Math.PI) d -= 2 * Math.PI;
    total += d;
    last = angle;
  }
  return total;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.anomalous-moment',
  notes: {
    p1: '截到第 n 项，和五项之和比，找离得比误差近的最小 n：1963 年 2、1987 年 4、2023 年 5。第 6 项的系数要到 828 才追得上 2023 年的误差。1947 年的误差照同样的办法得 1，和「误差是第二项的 17 倍」一致。照题面填 17、2、4、5 判对；1987 年填 3 判错。',
    p2: '速度和自旋逐步积分 200 圈、按每圈领先的角外推到一整圈，得 862；另外积分 5 圈，领先 2.087 度；理论漏掉第二项，每圈多偏 2π×1.772×10⁻⁶，攒到 5 度得 7836 圈。照题面的位数填 862、2.1、7840 判对。把零头当成 2a（填 431、4.2）判错。',
    p3: '走一遍历史上的步骤：先用真的 g 造出电子和核的进动频率，再照 g=2 读磁场、读核磁矩、算分裂，和真的分裂比，二分出 a。核磁矩也短了同样一份，所以多出的是 (1+a)²。第（2）问另走一遍「核磁矩没有错」的世界，得 2.43。0.243、0.262、2.43、1.21、1.31 判对；忘了核磁矩那一份（后两个填 2.43、2.62）判错。',
    p4: '五项级数代铯、铷、电子的三个 α：铯减铷 1.352×10⁻¹²，量到的减铯的 −1.014、减铷的 0.338，和题面的近似法（1.354、−1.016、0.339）差在容差里；误差用 40 万次抽样合起来，得 3.89、2.15。照题面填 1.35、3.89、2.15、−1.02、0.34 判对；正负号填反判错。',
  },
  compute() {
    const x = 2.3228e-3;

    // p1
    const second = Math.abs(series(x, 2) - series(x, 1));
    /** 截到第 n 项，离五项之和（第 5 项以后的当作 0）比误差近，最小的 n；第 5 项以后也核一次。 */
    const least = (err: number): number => [1, 2, 3, 4, 5].find((n) => Math.abs(series(x) - series(x, n)) < err) ?? NaN;
    check(least(3e-5) === 1, '1947 年只要第 1 项');
    for (const c5 of [5.6, 6.2]) check(c5 * x ** 5 > 1.3e-13 && c5 * x ** 5 < 4.3e-12, `第 5 项的系数取 ${c5} 不改变个数`);
    check(1.3e-13 / x ** 6 > 800, '第 6 项的系数要到八百多才追得上误差');
    check(Math.abs(series(x) - 0.00115965) < 1e-8, `五项之和 ${series(x)}`);

    // p2
    const a = 0.0011597;
    const perLap = lead(2 * (1 + a), 200) / 200;
    const lapsForTurn = (2 * Math.PI) / perLap;
    agree(perLap, 2 * Math.PI * a, 'p2：每圈领先的角', 1e-5);
    check(Math.abs(lead(2 * (1 + a), 862) - 2 * Math.PI) < perLap, '862 圈时差不到一圈的份');
    const error = -0.3285 * x ** 2;
    const perLapWrong = (lead(2 * (1 + a - error), 400) - lead(2 * (1 + a), 400)) / 400;
    const lapsForSecond = (5 * Math.PI) / 180 / perLapWrong;
    const fiveLaps = (lead(2 * (1 + a), 5) * 180) / Math.PI;

    // p3：真的世界里 B、g、核磁矩 mu 随便取；量的人只见到频率，按 g = 2 往回推
    const measured = (aTrue: number): number => {
      const [B, mu] = [0.7, 0.0015];
      const g = 2 * (1 + aTrue);
      const electron = (g / 2) * B;
      const nucleus = mu * B;
      const fieldRead = electron / 1; // 当作 g = 2 读出的磁场
      const muRead = nucleus / fieldRead;
      const trueSplit = (g / 2) * mu;
      const computedSplit = 1 * muRead;
      return trueSplit / computedSplit;
    };
    const ratios = [1420.41 / 1416.97, 327.384 / 326.53];
    // 第（2）问的世界：核磁矩另有准的来路，只有电子短报
    const naive = bisectN((t) => ((2 * (1 + t)) / 2) * 0.0015 / 0.0015 - ratios[0], 0, 0.01) * 1e3;
    const found = ratios.map((r) => bisectN((t) => measured(t) - r, 0, 0.01) * 1e3);

    // p4
    const [cs, rb, el] = [137.035999046, 137.035999206, 137.035999166];
    // 数到第十位才分手，直接相减会丢位数：用差商
    const slope = (series(1 / (Math.PI * (cs - 1e-3))) - series(1 / (Math.PI * (cs + 1e-3)))) / 2e-3;
    const predicted = (inverse: number): number => -slope * (inverse - cs) * 1e12; // 以铯的预言为零点
    const gap = predicted(cs) - predicted(rb);
    const minusCs = predicted(el) - predicted(cs);
    const minusRb = predicted(el) - predicted(rb);
    agree(gap, (0.0011597 * (rb - cs) * 1e12) / cs, 'p4：五项和只看第一项', 3e-3);
    agree(minusRb - minusCs, gap, 'p4：两段加起来是全程', 1e-9);
    // 两份误差各抽一个正态数再相减，量它们的差散得多开（固定种子）
    let seed = 20231;
    const uniform = (): number => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const normal = (): number => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
    const spread = (s1: number, s2: number): number => {
      const N = 400000;
      let sum = 0;
      for (let i = 0; i < N; i++) sum += (s1 * normal() - s2 * normal()) ** 2;
      return Math.sqrt(sum / N);
    };
    const [fromCs, fromRb] = [120 / spread(27, 15), 40 / spread(11, 15)];
    agree(fromCs, 120 / Math.hypot(27, 15), 'p4：离铯几个误差', 5e-3);
    agree(fromRb, 40 / Math.hypot(11, 15), 'p4：离铷几个误差', 5e-3);
    // 题面规定「当 a 正比于 α」，判题用这样算的数
    const linear = (d: number): number => (0.0011597 * d * 1e12) / 137.036;

    return {
      p1: { type: 'tuple', value: [3e-5 / second, least(2.7e-8), least(4.3e-12), least(1.3e-13)] },
      p2: { type: 'tuple', value: [lapsForTurn, fiveLaps, lapsForSecond] },
      p3: { type: 'tuple', value: [(ratios[0] - 1) * 100, (ratios[1] - 1) * 100, naive, found[0], found[1]] },
      p4: { type: 'tuple', value: [linear(rb - cs), 120 / Math.hypot(27, 15), 40 / Math.hypot(11, 15), linear(cs - el), linear(rb - el)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
