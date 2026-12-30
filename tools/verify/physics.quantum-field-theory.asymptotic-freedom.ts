// 独立验算 physics.quantum-field-theory.asymptotic-freedom 的 p1–p4（简单题、中等题）。
// 不引讲解的欧拉-麦克劳林公式和「自旋定跑动」的系数：把磁场里一级一级的零点能直接加起来，
// 由数值读出每种自旋的系数，再用它凑出三种颜色的 b₀，跑动逐步积分。
// 自然单位：ħ = c = 1。能量在注明的地方以吉电子伏为单位。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.asymptotic-freedom.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 一种光滑开关：0.5 以下是 1，1 以上是 0，中间光滑地降下来。 */
function w(x: number): number {
  if (x <= 0.5) return 1;
  if (x >= 1) return 0;
  const t = (x - 0.5) / 0.5;
  const a = Math.exp(-1 / t);
  const b = Math.exp(-1 / (1 - t));
  return b / (a + b);
}

/** 只留能量在 1 到 top 之间的模式。横的一份（能量平方）取定为 x，沿 z 加起来的零点能，除以 2π 以前。 */
function column(x: number, top: number): number {
  const part = (p: number): number => {
    const e2 = p * p + x;
    if (e2 <= 0) return 0;
    const e = Math.sqrt(e2);
    return e * (w(e / top) - w(e));
  };
  const far = Math.sqrt(Math.max(0, top * top - x));
  // 开关打开的一段在 e = 0.5 到 1，关上的一段在 top/2 到 top，分段积
  const cuts = [0, 0.25, 1, 4]
    .map((e2) => Math.sqrt(Math.max(0, e2 - x)))
    .concat(Math.sqrt(Math.max(0, (top * top) / 4 - x)), far)
    .sort((a, b) => a - b);
  let sum = 0;
  for (let i = 1; i < cuts.length; i++) if (cuts[i] > cuts[i - 1]) sum += integrate(part, cuts[i - 1], cuts[i], 12);
  return (2 * sum) / (2 * Math.PI);
}

/**
 * 零点能多出的一份，写成 κ·(qB)²/(16π²)·ln(top)。gs(s) 是能级里磁针的一份：E² = p² + (2n+1)b − moment·s·b。
 * 用两个不同的 top 相减，只读对数前面的系数。
 */
function kappa(spins: number[], fermion: boolean, moment: number): number {
  const b = 0.05;
  const cost = (top: number): number => {
    let total = 0;
    for (const s of spins) {
      // 有磁场
      let sum = 0;
      for (let n = 0; ; n++) {
        const x = (2 * n + 1) * b - moment * s * b;
        if (x > top * top) break;
        sum += column(x, top);
      }
      // 没有磁场：同样多的状态连成一片。从 0 积到开关全关
      const flat = integrate((x) => column(x, top), 0, 1.2, 60) + integrate((x) => column(x, top), 1.2, top * top, 200);
      total += (b / (2 * Math.PI)) * sum - flat / (4 * Math.PI);
    }
    return total;
  };
  const value = cost(6) - cost(3);
  return ((fermion ? -1 : 1) * value) / ((b * b) / (16 * Math.PI ** 2) * Math.log(2));
}

/** 三种颜色的份数由矩阵的对角线读：夸克是 diag 的数，胶子是两种颜色之差（反粒子不另数）。 */
function shares(diag: number[]): { quark: number; gluon: number } {
  let quark = 0;
  let gluon = 0;
  diag.forEach((x, i) => {
    quark += x * x;
    for (let j = i + 1; j < diag.length; j++) gluon += (x - diag[j]) ** 2;
  });
  return { quark, gluon };
}

/** 从能量 from 逐步走到 to（对 ln 能量积分 dα/dln = −b₀α²/2π），返回 α。 */
function run(alpha: number, from: number, to: number, b0: number): number {
  const steps = 20000;
  const h = Math.log(to / from) / steps;
  const f = (a: number): number => (-b0 * a * a) / (2 * Math.PI);
  let a = alpha;
  for (let i = 0; i < steps; i++) {
    const k1 = f(a);
    const k2 = f(a + (h / 2) * k1);
    const k3 = f(a + (h / 2) * k2);
    const k4 = f(a + h * k3);
    a += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
  }
  return a;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.asymptotic-freedom',
  notes: {
    p1: '由零点能直接求和读出每种自旋的系数，凑成 b₀，第一个使 b₀ ≤ 0 的味数是 17，所以最多 16 味。16 味时 b₀ = 1/3，距离是 10^51.71 米，填 52。题面写明 x 是指数四舍五入（5×10³ 算 4），填 51 是读错了题。把 ln 当 lg、忘了 2π 都离得很远。',
    p2: 'A 把夸克换成没有自旋的粒子，直接求和的系数之比是 1/4，份数的平方和不变；B 磁针一份减半以后直接求和，系数是 −4/3，仍是负的；C 自旋 3/2、投影 ±3/2、g 因子 2，直接求和得 +52/3，是遮挡，不带费米子的负号才是 −52/3；D 味数 0 时 b₀ = 11，比 23/3、7 都大，逐步积分到 1000、10000 吉电子伏都更小；E 力 α_s/r²，近 10 倍时 α_s 减不到四分之一，力大几十倍。',
    p3: 'F² 直接代。N 用二分求 F²(1/N²)/F²(4/N²) = 0.073/0.050，得 6.417；另把 4·[ln(1+4u) − ln(1+u)] = ln 1.46（u 是 1/(0.71N²)）逐次代入，得同一个数。照题面填 6.4 判对。直接拿「三成」（比值取 0.7）去算得 6.63，填 6.6 也判对。两个读数各差半成时 N 在 6.0 到 6.9 之间。漏掉「平方」（只用 F）得 7.6、44，判错；把 0.050/0.073 当作 4 处的 F²（不和 1 处比）得 7.5，判错。',
    p4: '三味的强弱由五味经 b、c 两个质量逐步走下来，再推回 Λ₃ 的相对变化。α_s 大 1% 时：取无穷小的比例是 5.92，照整整 1% 算 ln 是 5.86、质量变大 6.03%。照题面两位有效数字，5.9 和 6.0 都应当判对。第二问 1.7。用五味的 b₀ 得 6.9，判错。',
  },
  compute() {
    // 各种自旋的系数，直接求和
    const zero = kappa([0], false, 2);
    const half = kappa([0.5, -0.5], true, 2);
    const one = kappa([1, -1], false, 2);
    agree(zero, 1 / 3, '自旋 0', 2e-2);
    agree(half, 4 / 3, '自旋 ½', 2e-2);
    agree(one, -22 / 3, '没有质量的自旋 1', 2e-2);
    agree(kappa([1, 0, -1], false, 2), -7, '有质量的自旋 1', 2e-2);

    const three = shares([0.5, -0.5, 0]);
    const eight = shares([1, 1, -2].map((x) => x / Math.sqrt(12)));
    agree(eight.quark, three.quark, '换一个对角的方向：夸克', 1e-12);
    agree(eight.gluon, three.gluon, '换一个对角的方向：胶子', 1e-12);
    // 认出的分数：系数的 3 倍都是整数
    const third = (x: number): number => Math.round(3 * x) / 3;
    const b0 = (n: number): number => -(third(one) * three.gluon + third(half) * three.quark * n);
    agree(b0(6), 7, 'b₀(6)', 1e-12);

    // p1
    let flavours = 0;
    while (b0(flavours + 1) > 1e-9) flavours++;
    const lnRatio = (2 * Math.PI) / (b0(flavours) * 0.118);
    // 另一种算法：1/α 每降 e 倍能量减少多少，由逐步积分定
    const oneStep = 1 / 0.118 - 1 / run(0.118, Math.E, 1, b0(flavours));
    agree(1 / 0.118 / oneStep, lnRatio, 'p1：逐步积分', 1e-8);
    const x = Math.log10(1.973e-16 / 91.19) + lnRatio * Math.LOG10E;

    // p2
    const weak = kappa([1, -1], false, 1);
    const high = kappa([1.5, -1.5], true, 2);
    const claims = [
      // A：换成没有自旋的粒子，仍旧遮挡，剩四分之一（份数的平方和两边一样）
      zero > 0 && Math.abs(zero / half - 1 / 4) < 5e-3,
      // B：g 因子是 1，变成正的
      weak > 0,
      // C：自旋 3/2 助威，还比胶子狠
      high < one,
      // D：没有夸克，往高能走降得更快
      [1000, 10000].every((q) => run(0.118, 91.19, q, b0(0)) < run(0.118, 91.19, q, b0(6))),
      // E：近了力反而小
      [2, 10, 100].every((k) => run(0.118, 91.19, 91.19 * k, b0(6)) * k * k < 0.118),
    ];
    agree(weak, -4 / 3, 'g 因子是 1 的胶子', 3e-2);
    agree(high, 52 / 3, 'g 因子是 2、投影 ±3/2 的自旋 3/2', 3e-2);

    // p3
    const form = (q2: number): number => (1 + q2 / 0.71) ** -2;
    const fall = form(1) ** 2 / form(4) ** 2;
    const depth = 1 / form(4) ** 2;
    let low = 1;
    let wide = 1000;
    const drop = 0.073 / 0.05;
    while (wide - low > 1e-10) {
      const mid = (low + wide) / 2;
      if ((form(1 / mid ** 2) / form(4 / mid ** 2)) ** 2 > drop) low = mid;
      else wide = mid;
    }
    // 另一种算法：4[ln(1+4u) − ln(1+u)] = ln(drop)，u = 1/(0.71N²)，把高次项移到右边逐次代入
    let u = 0;
    for (let i = 0; i < 200; i++) u = (Math.log(drop) / 4 - (Math.log1p(4 * u) - Math.log1p(u) - 3 * u)) / 3;
    agree(1 / Math.sqrt(0.71 * u), wide, 'p3：逐次代入', 1e-8);
    // 直接拿「三成」去算：填 6.6 要判对
    const root = 0.7 ** -0.25;
    const rough = Math.sqrt((4 - root) / (0.71 * (root - 1)));
    check(rough.toFixed(1) === '6.6' && 6.6 / wide - 1 < 0.04, `p3：拿三成算 ${rough}`);

    // p4：由五味走到三味
    const lambda3 = (start: number): number => {
      const atB = run(start, 91.19, 4.18, b0(5));
      const atC = run(atB, 4.18, 1.27, b0(4));
      const low3 = run(atC, 1.27, 1, b0(3));
      return Math.exp((-2 * Math.PI) / (b0(3) * low3));
    };
    const tiny = 1e-4;
    const gain = Math.log(lambda3(0.118 * (1 + tiny)) / lambda3(0.118 * (1 - tiny))) / (2 * tiny);
    const whole = (lambda3(0.118 * 1.01) / lambda3(0.118) - 1) * 100;
    check(whole > 6.02 && whole < 6.04, `整整 1%：${whole}`);
    agree(gain, 5.916, 'p4 相对变化之比', 1e-3);

    return {
      p1: { type: 'tuple', value: [flavours, Math.round(x)] },
      p2: { type: 'choice', value: claims.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [fall, depth, wide] },
      p4: { type: 'tuple', value: [gain, 10 / gain] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
