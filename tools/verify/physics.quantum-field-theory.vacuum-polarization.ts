// 独立验算 physics.quantum-field-theory.vacuum-polarization 的 p1–p4（简单题、中等题）。
// 不引讲解的高能近似和「压成一点」的式子：只从虚部（各种质量的一对各占多少）出发，
// 对 s = M² 逐段积分得到电荷的跑动和尤林势，再把势和氢的波函数逐点相乘积分。
// 自然单位：ħ = c = 1，长度、能量都以那种粒子的质量为单位，除非另写。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.vacuum-polarization.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, integrate } from './physics.newtonian-mechanics._nm.ts';

const INV = 137.036;
const ALPHA = 1 / INV;

/** 静质量平方是 s（以 m² 为单位）的一对占的份，去掉前面的 α/3π。y = √(1−4/s)。 */
const share = (s: number): number => (s <= 4 ? 0 : Math.sqrt(1 - 4 / s) * (1 + 2 / s));

/** 一种粒子的圈使 1/α 减少多少：(1/3π)∫ds R(s)Q²/(s(s+Q²))。对 x = ln s 积分，q = ln(Q²/m²)。 */
function drop(q: number): number {
  const f = (x: number): number => share(Math.exp(x)) / (1 + Math.exp(x - q));
  // 阈值附近是根号，换元 s = 4 + 4t²；远处平的一段单独积
  const near = integrate(
    (t) => {
      const s = 4 + 4 * t * t;
      return ((share(s) * 8 * t) / s) * (1 / (1 + Math.exp(Math.log(s) - q)));
    },
    0,
    50,
    200,
  );
  const from = Math.log(4 + 4 * 2500);
  const to = Math.max(from, q) + 45;
  return (near + integrate(f, from, to, Math.ceil((to - from) * 2))) / (3 * Math.PI);
}

/** 类时的一边，0 < s < 4m²：1/α 反而变大多少。 */
function rise(s0: number): number {
  return (
    integrate(
      (t) => {
        const s = 4 + 4 * t * t;
        return (share(s) * 8 * t * s0) / (s * (s - s0));
      },
      0,
      3000,
      6000,
    ) /
    (3 * Math.PI)
  );
}

/** 点电荷外的电荷多出的一份：(α/3π)∫ds R(s)/s·e^{−√s r}，r 以那种粒子的康普顿波长为单位（势的写法）。 */
function uehling(r: number): number {
  return (
    (ALPHA / (3 * Math.PI)) *
    integrate(
      (u) => {
        // √s = 2cosh u
        const s = 4 * Math.cosh(u) ** 2;
        return share(s) * 2 * Math.tanh(u) * Math.exp(-Math.sqrt(s) * r);
      },
      0,
      Math.max(3, Math.log(80 / r)),
      40,
    )
  );
}

/** 力的写法：−r² d/dr[(1+δ)/r] = 1 + δ − r δ'。 */
const force = (r: number): number => 1 + uehling(r) - (r * (uehling(r * 1.0005) - uehling(r * 0.9995))) / (0.001 * r);

/** 氢 1s、2s 的一阶移动，单位是电子静能；圈里的粒子重 M 个电子。 */
function level(n: 1 | 2, M = 1): number {
  const density = (r: number): number => {
    const x = ALPHA * r;
    return n === 1 ? 4 * ALPHA ** 3 * Math.exp(-2 * x) : (ALPHA ** 3 / 8) * (2 - x) ** 2 * Math.exp(-x);
  };
  // ∫ r² dr |R|²·(−α/r)·δ(Mr)
  return integrate((y) => -ALPHA * (y / M ** 2) * density(y / M) * uehling(y), 1e-7, 25, 60);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.vacuum-polarization',
  notes: {
    p1: '由虚部积分得到的 1/α 在类空的一边从 137.036 一直往下走，136、137 各过一次，138 到不了；类时、不到 4m² 的一段反而升高，最高也只到 137.32，138 照样到不了。完整的积分二分得 155 兆电子伏。漏掉 5/3 得 67.4，把 ln(Q²/m²) 写成 ln(Q/m) 得 47100，都判错。',
    p2: 'A 圈里的粒子重 1000 倍，尤林势和 2s 的波函数逐点积分，移动是电子那一份的百万分之一（电子自己那一份因波函数不平，差不到 1%）；B 1 厘米和 1 千米处多出的一份都小于 1e-300；C 从尤林势求导，力大于平方反比；D 实的光子 q² = 0，那里减到 0；E 势正比于核电荷，多出的比例和 Z 无关。',
    p3: '尤林势和波函数逐点积分得 2s 降 26.9 兆赫、1s 降 215 兆赫，压成一点的式子是 27.13 和 217.0，差 0.9%。百分比两种算法都是 −3.0；兆赫数压成一点得 190，逐点积分得 188，答案取前一个（讲解里尤林的式子就是压成一点的）。照题面填 −3.0、190 判对。',
    p4: '高能时斜率 1/3π 和截距 5/9π 由完整积分在两个很高的能量处拟合出来，再往下推到 0：10^277.5 吉电子伏；每种粒子到普朗克能量减 10.76，要 13 种（12 种差一点）。照题面填 277.5、13 判对。漏掉 5/3 得 277.2，判错；个数还是 13。',
  },
  compute() {
    const MEV = 0.511;

    // p1
    const inverse = (Q: number): number => INV - drop(2 * Math.log(Q / MEV));
    const grid = Array.from({ length: 60 }, (_, i) => inverse(MEV * 10 ** (-3 + i / 4)));
    check(grid.every((x, i) => i === 0 || x < grid[i - 1] + 1e-9), '1/α 随 Q 只降不升');
    check(grid[0] < 137.0361 && grid[0] > 137, '低能处不超过 137.036');
    const top = INV + rise(4 - 1e-9);
    check(top > 137.3 && top < 137.35, `类时、阈值处最高 ${top}`);
    const reached = [136, 137, 138].filter((v) => v < Math.max(INV, top) && v > inverse(1e12)).length;
    // 题面叫人用高能时的式子：在 ln(Q²/m²) = 40、60 处用完整积分定出那条直线
    const [a, b] = [drop(40), drop(60)];
    const k = (b - a) / 20;
    const intercept = a - 40 * k;
    agree(k, 1 / (3 * Math.PI), '高能时的斜率', 1e-7);
    const p1Q = MEV * Math.exp((INV - 136 - intercept) / k / 2);
    agree(bisectN((Q) => inverse(Q) - 136, 1, 1e4), p1Q, 'p1：完整积分和高能时的式子', 1e-3);

    // p2
    const one = level(2);
    const hidden = level(2, 1000) / one;
    const claims: boolean[] = [];
    claims.push(Math.abs(hidden / 1e-6 - 1) < 0.02 && one < 0);
    // B：386 飞米是一个单位；1 厘米是 2.6e10 个单位
    const far = -2 * (1e-2 / 3.8616e-13) * Math.LOG10E;
    claims.push(!(far < -300)); // 剩下的比例小于 1e-300，两处的电荷分不出来
    claims.push([0.01, 0.03, 0.1].every((r) => force(r) > 1.001));
    // D：多出的比例正比于 q²，实的光子 q² = 0，移动是 0
    claims.push(drop(Math.log(1e-12)) > 1e-9);
    // E：势的多出部分 / 原来的势，Z = 1 和 79
    const ratio = (Z: number, r: number): number => (Z * ALPHA * uehling(r)) / (Z * ALPHA);
    claims.push(Math.abs(ratio(79, 0.1) / ratio(1, 0.1) - 1) < 1e-9);

    // p3：压成一点的系数由低能处的斜率定，不引 1/15
    // d(1/α 的减少)/dQ² 在 Q² = 0 处，单位 1/m²：(1/3π)∫ds R(s)/s²
    const slope =
      integrate((u) => (share(4 * Math.cosh(u) ** 2) * 2 * Math.tanh(u)) / (4 * Math.cosh(u) ** 2), 0, 30, 100) / (3 * Math.PI);
    agree(drop(Math.log(1e-4)) / 1e-4, slope, '斜率：直接差分', 1e-4);
    agree(slope, 1 / (15 * Math.PI), '低能处的斜率', 1e-4);
    // V 的动量表示多出 −4πα²·slope（一个常数），就是 −4πα²·slope·δ³(r)
    const point = (n: number): number => (-4 * Math.PI * ALPHA ** 2 * slope * ALPHA ** 3) / (Math.PI * n ** 3);
    const eV = 5.11e5;
    const MHZ = eV / 4.136e-15 / 1e6;
    agree(one * MHZ, point(2) * MHZ, '2s：逐点积分和压成一点', 1.2e-2);
    agree(level(1) * MHZ, point(1) * MHZ, '1s：逐点积分和压成一点', 1.2e-2);
    const percent = ((point(2) * eV) / (0.03 * 1.24e-4)) * 100;
    agree(((one * eV) / (0.03 * 1.24e-4)) * 100, percent, 'p3（1）两种算法', 1.2e-2);
    const gap = (point(2) - point(1)) * MHZ;

    // p4：沿 p1 里定出的直线推
    const log10m = Math.log10(5.11e-4);
    const x = ((INV - intercept) / k / 2) * Math.LOG10E + log10m;
    const planck = k * 2 * Math.log(1.22e19 / 5.11e-4) + intercept;
    let kinds = 1;
    while (kinds * planck < INV) kinds++;
    check(kinds === 13 && 12 * planck < INV, `每种 ${planck}`);

    return {
      p1: { type: 'tuple', value: [reached, p1Q] },
      p2: { type: 'choice', value: claims.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [percent, gap] },
      p4: { type: 'tuple', value: [x, kinds] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
