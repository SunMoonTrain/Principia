// 独立验算 physics.quantum-field-theory.anomalous-moment 的 p1–p4（简单题、中等题）。
// p1 照讲解的系数逐项截断级数，和误差比；p2 不用「差频除以转圈的频率等于 a」，直接逐步积分
// 速度和自旋在磁场里的转动，数圈；p3 照历史上的步骤走一遍「量」的过程，再解出 a；
// p4 由五项级数的差得到两家的预言之差，不用「只看第一项」。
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
    p1: '级数逐项截断：去掉第 5 项，预言挪 4.0×10⁻¹³，是误差的 3.07 倍，所以五项都漏不得（第 5 项的系数取 5.6 到 6.2 都不改变个数）。第六项设系数 10，是 1.57×10⁻¹⁵，误差要缩小到 1/83。照题面填 17、5、83 判对。填 4、把第六项的幂算成五次（填 0.19）都判错。',
    p2: '速度和自旋逐步积分 200 圈、按每圈领先的角外推到一整圈，得 862；理论漏掉第二项，每圈多偏 2π×1.772×10⁻⁶，得 1567，照三位有效数字填 1570 判对。把零头当成 2a（填 431）判错。',
    p3: '走一遍历史上的步骤：先用真的 g 造出电子和核的进动频率，再照 g=2 读磁场、读核磁矩、算分裂，和真的分裂比，二分出 a。核磁矩也短了同样一份，所以多出的是 (1+a)²。0.248、0.262、1.24、1.31 判对；忘了核磁矩那一份（2.48、2.62）判错。',
    p4: '五项级数代两个 α 相减得 1.352×10⁻¹²，题面的近似法得 1.354；用 α/2π 代替 0.0011597 得 1.356，舍入成 1.36，也在容差里。铯的 1/α 小，预言大。照题面填 1.35、10、1.5 判对。',
  },
  compute() {
    const x = 2.3228e-3;

    // p1
    const second = Math.abs(series(x, 2) - series(x, 1));
    const needed = [1, 2, 3, 4, 5].filter((n) => Math.abs(series(x, n) - series(x, n - 1)) > 1.3e-13).length;
    for (const c5 of [5.6, 6.2]) check(c5 * x ** 5 > 1.3e-13, `第 5 项的系数取 ${c5} 也漏不得`);
    const sixth = 10 * x ** 6;
    check(Math.abs(series(x) - 0.00115965) < 1e-8, `五项之和 ${series(x)}`);

    // p2
    const a = 0.0011597;
    const perLap = lead(2 * (1 + a), 200) / 200;
    const lapsForTurn = (2 * Math.PI) / perLap;
    agree(perLap, 2 * Math.PI * a, 'p2：每圈领先的角', 1e-5);
    check(Math.abs(lead(2 * (1 + a), 862) - 2 * Math.PI) < perLap, '862 圈时差不到一圈的份');
    const error = -0.3285 * x ** 2;
    const perLapWrong = (lead(2 * (1 + a - error), 400) - lead(2 * (1 + a), 400)) / 400;
    const lapsForDegree = Math.PI / 180 / perLapWrong;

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
    const ratios = [1420.41 / 1416.9, 327.384 / 326.53];
    const found = ratios.map((r) => bisectN((t) => measured(t) - r, 0, 0.01) * 1e3);

    // p4
    const cs = 137.035999046;
    const rb = 137.035999206;
    // 两数到第十位才分手，直接相减会丢位数：用差商
    const slope = (series(1 / (Math.PI * (cs - 1e-3))) - series(1 / (Math.PI * (cs + 1e-3)))) / 2e-3;
    const full = slope * (rb - cs) * 1e12;
    const gap = (0.0011597 * (rb - cs) * 1e12) / cs;
    agree(full, gap, 'p4：五项和只看第一项', 3e-3);
    check(full > 0, '铯的预言大');
    const allowed = ((1.3e-13 * cs) / 0.0011597) * 1e8;

    return {
      p1: { type: 'tuple', value: [3e-5 / second, needed, 1.3e-13 / sixth] },
      p2: { type: 'tuple', value: [lapsForTurn, lapsForDegree] },
      p3: { type: 'tuple', value: [(ratios[0] - 1) * 100, (ratios[1] - 1) * 100, found[0], found[1]] },
      p4: { type: 'tuple', value: [gap, Math.round(gap / 0.13), allowed] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
