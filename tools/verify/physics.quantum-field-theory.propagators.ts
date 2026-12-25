// 独立验算 physics.quantum-field-theory.propagators 的 p1–p4（简单题、中等题）。
// 第 1 题照洛伦兹变换排两件事的先后，逐件记账数质子，飞船的速率用二分；第 2 题把两处的关联、对易子直接按动量积分（加高斯截断往 0 外推），不用贝塞尔函数的现成式子；
// 第 3 题对汤川势做数值求导，系数从小 r/λ 往 0 外推，不用讲解的展开；第 4 题把飞着的小团在同一时刻切成薄片数源，不套 √(1−v²)。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.propagators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/** 以速率 v 沿 +x 飞的人给事件 (t, x) 记的时刻。 */
function clock(v: number, t: number, x: number): number {
  return (t - v * x) / Math.sqrt(1 - v * v);
}

/** 两件事之间有几个质子：甲在 (0,0) 由质子变中子，乙在 (1,2) 由中子变质子。 */
function protonsBetween(v: number): number {
  const events = [
    { time: clock(v, 0, 0), change: -1 },
    { time: clock(v, 1, 2), change: +1 },
  ].sort((a, b) => a.time - b.time);
  return 1 + events[0]!.change;
}

/** 等间隔的辛普森求积。 */
function simpsonSum(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/**
 * D(t, r)，单位取 m = 1。对角度积完是 (1/4π²r)∫ p sin(pr)/E · e^{−iEt} dp，
 * 乘 e^{−εp²} 压住大动量（等于把仪器抹开一点点），再由两个 ε 往 0 外推。
 */
function correlation(t: number, r: number): { re: number; im: number } {
  const at = (eps: number, part: (x: number) => number): number => {
    const top = Math.sqrt(40 / eps);
    const g = (p: number): number => {
      const E = Math.sqrt(p * p + 1);
      return ((p * Math.sin(p * r)) / E) * part(E * t) * Math.exp(-eps * p * p);
    };
    return simpsonSum(g, 0, top, 40000) / (4 * Math.PI ** 2 * r);
  };
  const limit = (part: (x: number) => number): number => 2 * at(0.0005, part) - at(0.001, part);
  return { re: limit(Math.cos), im: -limit(Math.sin) };
}

/** 汤川势的力和平方反比的力之间的相对差别，x = r/λ。力用中心差分求。 */
function deviation(x: number): number {
  const U = (r: number): number => Math.exp(-r * x) / r; // r 以两者的距离为单位
  const h = 1e-3;
  const slope = (step: number): number => (U(1 + step) - U(1 - step)) / (2 * step);
  const bare = (step: number): number => (1 / (1 + step) - 1 / (1 - step)) / (2 * step);
  const d = (step: number): number => 1 - slope(step) / bare(step);
  return (4 * d(h / 2) - d(h)) / 3;
}

/** 静止时源密度均匀、半径 1 的小球，以速率 v 飞。同一时刻 t = 0 切成薄片，把密度（不变）加起来，和静止时比。 */
function movingSource(v: number): number {
  const total = (speed: number): number =>
    simpsonSum(
      (z) => {
        // t = 0 时，随球走的坐标是 γz，这一片的半径平方是 1 − (γz)²
        const own = z / Math.sqrt(1 - speed * speed);
        return own * own < 1 ? Math.PI * (1 - own * own) : 0;
      },
      -1,
      1,
      20000,
    );
  return total(v) / total(0);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.propagators',
  notes: {
    p1: '地面：甲先变，途中两个都是中子，0 个；飞船：乙先变，途中两个都是质子，2 个；二分得 0.5。填 1、1 或把速率填成 2 都判错。',
    p2: '相距 3/m 同时：关联按动量积分得正数（约 3.4×10⁻⁴ m²），对易子为 0；换到速率 0.9 的惯性系，两处的 (t, r) 变了，关联仍是同一个数，对易子仍为 0。去掉反粒子那一份，剩下的对易子就是关联本身，不为 0。对的是 A、D。',
    p3: '系数由数值求导外推得 1/2。实验室 2.236，木星 50.0。用准确的式子解木星那一处得 42.9，超出容差，所以题面「只留最低的次方」这句不能少。常见的错：漏掉系数里的 2，得 3.2、71；只看势、用一次方，得 10⁸、2.5×10²，都判错。',
    p4: '切片数源得 0.81462；净的源 0.37077；907.8 C，两位是 910。照题面填 0.81、0.37、910 判对。把倍数当成 γ（1.23）或当成不变（0）都判错。',
  },
  compute() {
    // p1
    const turn = bisectN((v) => clock(v, 1, 2), 0.01, 0.99);
    const p1 = [protonsBetween(0), protonsBetween(turn + 0.01), turn];
    check(protonsBetween(turn - 0.01) === 0, 'p1：速率不够时次序不变');

    // p2
    const still = correlation(0, 3);
    const gamma = 1 / Math.sqrt(1 - 0.81);
    const boosted = correlation(gamma * 0.9 * 3, gamma * 3);
    const claims = [
      still.re > 1e-5,
      false, // 单看乙的分布由乙处的算符定，和甲处的算符对易，甲读不读都一样
      Math.abs(2 * still.im) > 1e-7, // 当时的反应正比于对易子 2i Im D
      Math.abs(boosted.re / still.re - 1) < 1e-3 && Math.abs(boosted.im / still.re) < 1e-3,
      Math.abs(still.re) < 1e-7, // 没有反粒子：对易子只剩一份 D，要它为 0 才对
    ];
    const p2 = claims.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const c = 2 * (deviation(0.01) / 1e-4) - deviation(0.02) / 4e-4; // 下一项是三次方，误差按 x 的一次方消掉
    agree(c, 0.5, 'p3：最低次的系数', 1e-3);
    const p3 = [
      [1, 1e-15],
      [2e8, 0.08],
    ].map(([r, limit]) => (r! * Math.sqrt(0.5 / limit!)) / 1e7);
    const exact = 2e8 / bisectN((x) => deviation(x) - 0.08, 0.01, 2) / 1e7;
    agree(exact, 42.94, 'p3：木星用准确的式子', 0.01);

    // p4
    const factor = movingSource(0.58);
    const net = 79 - 77 - 2 * factor;
    const coulomb = ((net * 5.0) / 197) * 6.022e23 * 1.602e-19;

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [factor, net, coulomb] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
