// 独立验算 physics.quantum-field-theory.propagators 的 p1–p4（简单题、中等题）。
// 第 1 题照洛伦兹变换排两件事的先后，逐件记账数质子和路上的电荷；第 2 题把两处的关联、对易子直接按动量积分（加高斯截断往 0 外推），不用贝塞尔函数的现成式子，
// 「写得一样」的机会一处用抽样数出来，一处用反正弦的式子；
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

/** 路上的介子带几份电荷：总数一直是 1，减去核子身上的。 */
function chargeOnTheWay(v: number): number {
  return 1 - protonsBetween(v);
}

/** 等间隔的辛普森求积。 */
function simpsonSum(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/**
 * D(t, r)，单位取第 2 题的 m = 1（也可以换成别的质量）。对角度积完是 (1/4π²r)∫ p sin(pr)/E · e^{−iEt} dp，
 * 乘 e^{−εp²} 压住大动量（等于把仪器抹开一点点），再由两个 ε 往 0 外推。
 */
function correlation(t: number, r: number, m = 1): { re: number; im: number } {
  const at = (eps: number, part: (x: number) => number): number => {
    const top = Math.sqrt(40 / eps);
    const g = (p: number): number => {
      const E = Math.sqrt(p * p + m * m);
      const weight = E > 0 ? p / E : 1;
      return weight * Math.sin(p * r) * part(E * t) * Math.exp(-eps * p * p);
    };
    return simpsonSum(g, 0, top, 40000) / (4 * Math.PI ** 2 * r);
  };
  const limit = (part: (x: number) => number): number => 2 * at(0.0005, part) - at(0.001, part);
  return { re: limit(Math.cos), im: -limit(Math.sin) };
}

/** 两只仪器各在尺寸 a 的高斯小块里取平均，同一时刻读数的相关系数，m = 1。 */
function readingCorrelation(r: number, a: number): number {
  const top = 12 / a;
  const weigh = (p: number): number => Math.exp(-a * a * p * p) / Math.sqrt(p * p + 1);
  const cross = simpsonSum((p) => p * Math.sin(p * r) * weigh(p), 0, top, 20000) / r;
  const own = simpsonSum((p) => p * p * weigh(p), 0, top, 20000);
  return cross / own;
}

/** 真空里的读数是联合正态的。抽样数一数两边同号的局数占多少。 */
function sameSignShare(rho: number, rounds: number): number {
  let state = 20251225;
  const random = (): number => {
    state = (state + 0x6d2b79f5) | 0;
    let z = Math.imul(state ^ (state >>> 15), 1 | state);
    z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
    return (((z ^ (z >>> 14)) >>> 0) + 0.5) / 4294967296;
  };
  let same = 0;
  for (let i = 0; i < rounds; i++) {
    const size = Math.sqrt(-2 * Math.log(random()));
    const angle = 2 * Math.PI * random();
    const first = size * Math.cos(angle);
    const second = rho * first + Math.sqrt(1 - rho * rho) * size * Math.sin(angle);
    if (first * second > 0) same++;
  }
  return same / rounds;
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
    p1: '地面：甲先变，途中两个都是中子，0 个；飞船：乙先变，途中两个都是质子，2 个，总电荷是 1，路上带 −1；二分得先后在速率 0.5 处颠倒（只写在解答里）。填 1、1、1 或 0、2、1 都判错。',
    p2: '相距 3/m 同时：关联是正数（约 3.4×10⁻⁴ m²），对易子为 0。仪器取尺寸 0.3/m 的高斯小块，读数的相关系数约 0.003，同号的局数比一半多约千分之一；同号机会的反正弦式子拿 0.3 的相关系数抽样核过。没有质量时关联更大，同时和错开 1/m 的对易子仍为 0。对的是 A、D。',
    p3: '系数由数值求导外推得 1/2。实验室 2.236，木星 50.0。用准确的式子解木星那一处得 42.9，容差放到 15%，也判对。常见的错：漏掉系数里的 2，得 3.2、71；只看势、用一次方，得 10⁸、2.5×10²，都判错。',
    p4: '切片数源得 0.800；净的源 0.400；3728 C，两位是 3700。照题面填 0.80、0.40、3700 判对。把倍数当成 γ（1.25）或当成不变（0）都判错。',
  },
  compute() {
    // p1
    const turn = bisectN((v) => clock(v, 1, 2), 0.01, 0.99);
    const p1 = [protonsBetween(0), protonsBetween(turn + 0.01), chargeOnTheWay(turn + 0.01)];
    agree(turn, 0.5, 'p1：先后颠倒的速率', 1e-9);
    check(chargeOnTheWay(0) === 1, 'p1：地面上看路上带 +1');
    check(protonsBetween(turn - 0.01) === 0, 'p1：速率不够时次序不变');

    // p2
    const still = correlation(0, 3);
    const rho = readingCorrelation(3, 0.3);
    const share = (x: number): number => 0.5 + Math.asin(x) / Math.PI;
    // rho 太小，抽样分不清，换一个大的相关系数核反正弦的式子
    check(Math.abs(sameSignShare(0.3, 1_000_000) - share(0.3)) < 2e-3, 'p2：抽样和反正弦的式子对得上');
    const massless = correlation(0, 3, 0);
    const masslessLater = correlation(1, 3, 0);
    check(massless.re > still.re, 'p2：没有质量时关联更大');
    const reacts = (d: { im: number }): boolean => Math.abs(2 * d.im) > 1e-7; // 反应和扰动都正比于对易子 2i Im D
    const claims = [
      share(rho) > 0.5 + 1e-4,
      reacts(still), // 甲读不读，乙的分布要变，对易子得不是 0
      reacts(still), // 甲推不推，乙的平均要变，也得靠对易子
      Math.abs(rho) > 1e-3, // 两列有关联；单看一列是同一个正态分布
      reacts(massless) || reacts(masslessLater),
    ];
    check(Math.abs(correlation(3, 1).im) > 1e-3, 'p2：相隔类时，对易子不是 0');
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
    const factor = movingSource(0.6);
    const net = 82 - 80 - 2 * factor;
    const coulomb = ((net * 20) / 207) * 6.022e23 * 1.602e-19;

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
