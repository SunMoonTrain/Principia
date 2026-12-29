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

/** 1s、2s 的一阶移动，单位是电子静能；圈里的粒子重 M 个电子，互相绕的两个折合质量是 mu 个电子。 */
function level(n: 1 | 2, M = 1, mu = 1): number {
  const a = ALPHA * mu;
  const density = (r: number): number => {
    const x = a * r;
    return n === 1 ? 4 * a ** 3 * Math.exp(-2 * x) : (a ** 3 / 8) * (2 - x) ** 2 * Math.exp(-x);
  };
  // ∫ r² dr |R|²·(−α/r)·δ(Mr)
  return integrate((y) => -ALPHA * (y / M ** 2) * density(y / M) * uehling(y), 1e-7, 25, 60);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.vacuum-polarization',
  notes: {
    p1: '由虚部积分得到的 1/α 在类空的一边从 137.036 一直往下走，136、137 各过一次，138 到不了。136 处：完整的积分二分得 155 兆电子伏，合 1.27 飞米。经过几个整数：电子、μ 子、τ 子用完整的积分，强子取量到的 0.0276，在 91.19 吉电子伏得 128.9，从 137 到 129 是 9 个；强子取 0.0275 到 0.0277 都不改变个数。漏掉 5/3 得 67.4，把 ln(Q²/m²) 写成 ln(Q/m) 得 47100，都判错。照题面填 2、155、1.3、9 判对。',
    p2: 'A 尤林势和折合质量减半的 2s 波函数逐点积分，移动是氢的八分之一（云有厚薄，差不到 2%）；B 截在 1000 吉电子伏，不减的话远处的作用和用量到的电荷写的差 2%，所以仍要减；C 质量越小，1/α 开始停住的 Q 越小，质量是 0 时每远 10 倍总多出同样的一份；D 实的光子 q² = 0，那里减到 0；E 势正比于核电荷，多出的比例和 Z 无关。',
    p3: '尤林势和波函数逐点积分得 2s 降 26.9 兆赫、1s 降 215 兆赫，压成一点的式子是 27.13 和 217.0，差 0.9%。题面写明照尤林的式子，答案取压成一点的：−27.1、3.0、5.4、190、1.9，照题面填判对。方向填正、忘了 1s 那一级（217）、1s 和 2s 相加（244）都判错。',
    p4: '高能时斜率 1/3π 和截距 5/9π 由完整积分在两个很高的能量处拟合出来，再往下推到 0：10^277.5 吉电子伏；每种粒子到普朗克能量减 10.76，要 13 种（12 种差一点）。真的世界另用 dα/dlnμ 逐步积分到 α 发散，10^34.9，比普朗克能量高 15.8 个数量级。照题面填 277.5、13、35、16 判对。漏掉 5/3 得 277.16，判错。',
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
    const full = bisectN((Q) => inverse(Q) - 136, 1, 1e4);
    agree(full, p1Q, 'p1：完整积分和高能时的式子', 1e-3);
    // 经过几个整数：轻子逐段积分，强子取量到的那一份（占 α 的百分数），上下各挪 0.0001
    const at91 = (hadron: number): number =>
      INV - [0.511, 105.7, 1777].reduce((sum, m) => sum + drop(2 * Math.log(91190 / m)), 0) - INV * hadron;
    const passed = (end: number): number => Array.from({ length: 200 }, (_, i) => i).filter((v) => v < INV && v > end).length;
    check(Math.abs(at91(0.0276) - 128.9) < 0.06, `91.19 吉电子伏处 ${at91(0.0276)}`);
    check(passed(at91(0.0275)) === 9 && passed(at91(0.0277)) === 9, '整数的个数不靠强子那一份的末位');

    // p2
    const one = level(2);
    const claims: boolean[] = [];
    // A：互相绕的一对折合质量是 1/2，圈上还是电子
    claims.push(Math.abs((level(2, 1, 0.5) / one) * 8 - 1) < 0.03 && one < 0);
    // B：截在 1000 吉电子伏，χ(0) = (α/3π)∫ds R/s；不减，远处的作用就差 1/(1+χ(0)) 倍
    const chi0 =
      (ALPHA / (3 * Math.PI)) *
      integrate((x) => (x <= 0 ? 0 : share(4 * Math.exp(x))), 0, 2 * Math.log(1e6 / MEV / 2), 400);
    check(chi0 > 0.018 && chi0 < 0.023, `截断以后 ${chi0}`);
    claims.push(Math.abs(1 / (1 + chi0) - 1) < 1e-3);
    // C：Q 每降到 1/10，1/α 还多出多少。有质量的最后不再多；质量是 0 时总是同样的一份
    const step = (Q: number, m: number): number => drop(2 * Math.log(Q / m)) - drop(2 * Math.log(Q / 10 / m));
    check(step(1e-6, 1) < 1e-10, '有质量的停得住');
    const massless = [1, 1e-3, 1e-6].map((Q) => step(Q, 1e-15));
    claims.push(massless.every((x) => x > 0.48 && Math.abs(x / massless[0] - 1) < 1e-6));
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
    const shift = point(2) * MHZ;
    check(Math.abs(0.03 * 29979.2458 - 900) < 1, '0.03 每厘米合 900 兆赫');
    const gap = (point(2) - point(1)) * MHZ;
    agree((one - level(1)) * MHZ, gap, 'p3（3）两种算法', 1.2e-2);

    // p4：沿 p1 里定出的直线推
    const log10m = Math.log10(5.11e-4);
    const x = ((INV - intercept) / k / 2) * Math.LOG10E + log10m;
    const planck = k * 2 * Math.log(1.22e19 / 5.11e-4) + intercept;
    let kinds = 1;
    while (kinds * planck < INV) kinds++;
    check(kinds === 13 && 12 * planck < INV, `每种 ${planck}`);
    // 真的世界：从 91.19 吉电子伏起，1/α 每格减 8 份，推到 0
    const y = (128.9 / (8 * k) / 2) * Math.LOG10E + Math.log10(91.19);
    // 另一种算法：dα/dlnμ = 2·8·α²/3π 逐步积分，直到 α 大得没有意义
    let coupling = 1 / 128.9;
    let t = 0;
    while (coupling < 1e4) {
      const h = 1e-4 / (coupling * 1.7);
      const f = (g: number): number => (16 * g * g) / (3 * Math.PI);
      const mid = coupling + (h / 2) * f(coupling);
      coupling += h * f(mid);
      t += h;
    }
    agree(t * Math.LOG10E + Math.log10(91.19), y, 'p4（3）逐步积分', 1e-4);
    const orders = y - Math.log10(1.22e19);

    return {
      p1: { type: 'tuple', value: [reached, p1Q, 197.3 / p1Q, passed(at91(0.0276))] },
      p2: { type: 'choice', value: claims.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [shift, (-shift / 900) * 100, -shift / 5, gap, gap / 100] },
      p4: { type: 'tuple', value: [x, kinds, y, orders] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
