// 独立验算 physics.quantum-field-theory.chiral-anomaly 的 p1–p4（简单题、中等题）。
// 第 1 题不用「宽度正比于 S²」：由拉格朗日量里的 c·π·E·B 逐个偏振求两光子的振幅，相加得宽度；质子中子、没有颜色的夸克都和它比；u 的电荷用扫描加对分找，不解方程，两个根从大到小。
// 第 2 题真的排座位：每种粒子占满一段整数，电场推一段时间，逐个数水面以上多了几个、水面以下空了几个。第四种粒子的电荷在 0 到 30 里逐个试。电场换成朝左再数一遍，净数要变号。
// 第 3 题（1）对分出「斥力正好等于引力」的净电荷，2e-18 和它之比的平方就是倍数，另把两个力各自算出来再除一遍；（3）把 δ 当成具体的小数，从三笔账反解每种粒子的荷，再把质子、中子、电子一个个加起来。
// 第 4 题每个外尔分量单列一行，把 Y、T₃、两个对易的颜色荷任取三个相乘、逐行相加（左手加、右手减）；b 那一对的 Y 用对分找，再由 20 种组合全是 0 来验。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.chiral-anomaly.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  const sign = Math.sign(f(a));
  for (let i = 0; i < 200; i++) {
    const mid = (a + b) / 2;
    if (Math.sign(f(mid)) === sign) a = mid;
    else b = mid;
  }
  return (a + b) / 2;
}

type Vec = [number, number, number];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const times = (k: number, a: Vec): Vec => [k * a[0], k * a[1], k * a[2]];

/** π⁰ 变成两个光子的宽度，单位 eV。每种颜色的 u、d 各自贡献一份。 */
function pionWidth(colours: number, up: number, down: number): number {
  const alpha = 1 / 137.036;
  const m = 134.98;
  const f = 92.28;
  let strength = 0;
  for (let c = 0; c < colours; c++) strength += up * up - down * down;
  const coupling = (alpha * strength) / (Math.PI * f);
  const w = m / 2;
  const z: Vec = [0, 0, 1];
  const back: Vec = [0, 0, -1];
  const axes: Vec[] = [[1, 0, 0], [0, 1, 0]];
  let sum = 0;
  for (const e1 of axes)
    for (const e2 of axes) {
      const amp = dot(times(w, e1), times(w, cross(back, e2))) + dot(times(w, e2), times(w, cross(z, e1)));
      sum += (coupling * amp) ** 2;
    }
  return (((1 / 2) * w) / (8 * Math.PI * m * m)) * sum * 1e6;
}

/** 圈上的一种粒子：dir = 1 往右、−1 往左。电荷 1 的挪一格，这一种就挪 charge 格。返回水面以上的净个数。 */
function above(dir: 1 | -1, charge: number): number {
  const deep = 60;
  let extra = 0;
  // 座位的动量是 k + ½（以一格为单位），海里取最靠近水面的 deep 个；海很深，所以底下按没有动过算
  for (let k = -deep; k < deep; k++) {
    const energy = dir * (k + 0.5);
    if (energy > 0) continue;
    if (energy + dir * charge > 0) extra++;
  }
  if (dir * charge > 0) return extra;
  // 往下沉的：水面下空出来的座位
  let holes = 0;
  for (let k = -deep; k < deep; k++) {
    const energy = dir * (k + 0.5);
    if (energy < 0 && energy - dir * charge > 0) holes++; // 本该坐在这里的人来自水面以上，那里没有人
  }
  return -holes;
}

interface Weyl {
  hand: 1 | -1; // 左手 1，右手 −1
  y: number;
  t3: number;
  c3: number;
  c8: number;
}
const red = [[0.5, 1], [-0.5, 1], [0, -2]] as const;
function field(hand: 1 | -1, y: number, paired: boolean, coloured: boolean): Weyl[] {
  const out: Weyl[] = [];
  for (const t3 of paired ? [0.5, -0.5] : [0])
    for (const [c3, c8] of coloured ? red : ([[0, 0]] as const)) out.push({ hand, y, t3, c3, c8 });
  return out;
}
/** 左手减右手，四种荷任取三个（可重复）相乘再加总；返回不是 0 的那些。 */
function leaks(list: Weyl[]): string[] {
  const keys = ['y', 't3', 'c3', 'c8'] as const;
  const bad: string[] = [];
  keys.forEach((a, i) =>
    keys.forEach((b, j) =>
      keys.forEach((c, k) => {
        if (i > j || j > k) return;
        const total = list.reduce((s, f) => s + f.hand * f[a] * f[b] * f[c], 0);
        if (Math.abs(total) > 1e-9) bad.push(a + b + c);
      }),
    ),
  );
  return bad;
}
const leptons = (s = 1): Weyl[] => [...field(1, -0.5 * s, true, false), ...field(-1, -1 * s, false, false)];
const quarks = (s = 1): Weyl[] => [
  ...field(1, s / 6, true, true),
  ...field(-1, (2 * s) / 3, false, true),
  ...field(-1, -s / 3, false, true),
];
const one = (): Weyl[] => [...leptons(), ...quarks()];

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.chiral-anomaly',
  notes: {
    p1: '1、1/9、1、0。（1）第二个数填 1/3（忘了平方）判错；（2）两个数颠倒、填 0 和 −1（d 的电荷）都判错。',
    p2: '5、2、0。先猜 7（3+4）时总电荷漏 9+16−49 = −24，判错；个数填 0、填 −2（电场朝左才是）都判错；第四种的电荷只有 0 合得上。',
    p3: '4.93、2、0、−22。拿取整的 0.900 去除得 4.94，也判对；忘了平方得 2.22 判错。第（2）问只除以 18 得 4.4，除以 22 得 3.6，都判错；第四个数填 22、−40、0 都判错。',
    p4: '0、1/6、2/3、−3。单身的 b 对 20 种组合一份也不添；配成对以后 20 种组合全平。（3）那时 YT₃²、Y³ 都不平。',
  },
  compute() {
    // p1
    const real = pionWidth(3, 2 / 3, -1 / 3);
    agree(real, 7.75, 'p1：三种颜色时的宽度', 1e-3);
    const bare = pionWidth(1, 2 / 3, -1 / 3);
    check(Math.abs(bare - 0.861) < 1e-3, 'p1：一种颜色时 0.86 eV');
    const off = (up: number): number => pionWidth(1, up, up - 1) - real;
    const roots: number[] = [];
    for (let i = -300; i < 300; i++) {
      const lo = i / 100 + 0.0037;
      if (off(lo) * off(lo + 0.01) < 0) roots.push(bisect(off, lo, lo + 0.01));
    }
    check(roots.length === 2, 'p1：恰好两种取法');
    roots.sort((a, b) => b - a);
    const [high, low] = roots.map((r) => (Math.abs(r) < 1e-9 ? 0 : r)) as [number, number];
    const nucleon = pionWidth(1, 1, 0);

    // p2
    const balance = (x: number): number => 3 * above(1, 3) + 4 * above(1, 4) + x * above(-1, x);
    const fits = Array.from({ length: 30 }, (_, i) => i + 1).filter((x) => balance(x) === 0);
    check(fits.length === 1, 'p2：只有一个正整数合得上');
    const x = fits[0]!;
    const more = above(1, 3) + above(1, 4) + above(-1, x);
    check(above(1, -3) + above(1, -4) + above(-1, -x) === -more, 'p2：电场朝左，净数变号');
    const fourth = Array.from({ length: 31 }, (_, i) => i).filter((y) => balance(x) + y * above(-1, y) === 0);
    check(fourth.length === 1, 'p2：第四种只有一种电荷合得上');

    // p3
    const e = 1.602e-19;
    const m = 1.674e-27;
    const push = bisect((d) => 8.988e9 * (d * 1e-18 * e) ** 2 - 6.674e-11 * m * m, 0, 100);
    const q = 2e-18 * e;
    const ratio = (8.988e9 * q * q) / (6.674e-11 * m * m);
    agree((2 / push) ** 2, ratio, 'p3：两种算法的倍数', 1e-9);
    const each = bisect((d) => 18 * d + 22 * d - 80, 0, 100); // 以 10⁻²¹e 为单位
    // （3）中微子带 δ：Y_l = −½ + δ，Y_q 由第一笔账对分，右手的由质量条件跟着走
    const atoms = (delta: number): [number, number] => {
      const yl = -0.5 + delta;
      const yq = bisect((v) => yl + 3 * v, -1, 1);
      const all = [
        ...field(1, yl, true, false),
        ...field(-1, yl - 0.5, false, false),
        ...field(-1, yl + 0.5, false, false),
        ...field(1, yq, true, true),
        ...field(-1, yq + 0.5, false, true),
        ...field(-1, yq - 0.5, false, true),
      ];
      check(leaks(all).length === 0, 'p3：有右手中微子时，δ 不是 0 三笔账也平');
      check(leaks(all.filter((f) => f.y !== yl + 0.5 || f.hand === 1)).length > 0, 'p3：拿掉右手中微子就不平');
      const [up, down, electron] = [yq + 0.5, yq - 0.5, yl - 0.5];
      const proton = 2 * up + down;
      const neutron = up + 2 * down;
      return [proton + electron, 18 * (proton + electron) + 22 * neutron];
    };
    const delta = 1e-3;
    const [hydrogen, argon] = atoms(delta).map((q) => Math.round((q / delta) * 1e6) / 1e6 + 0) as [number, number];

    // p4
    check(leaks(one()).length === 0, 'p4：一代粒子自己平');
    const tau = leptons();
    const loneB = [...field(1, -1 / 3, false, true), ...field(-1, -1 / 3, false, true)];
    const cube = (l: Weyl[]): number => l.reduce((t, f) => t + f.hand * f.y ** 3, 0);
    const pairSum = (l: Weyl[]): number => l.reduce((t, f) => t + f.hand * f.y * f.t3 * f.t3, 0) * 2;
    check(leaks(loneB).length === 0, 'p4：单身的 b 什么也不添');
    check(leaks([...tau, ...loneB]).length > 0, 'p4：τ 那一家的账没有还');
    agree(pairSum([...tau, ...loneB]), -0.5, 'p4：第（1）笔差 −1/2');
    agree(cube([...tau, ...loneB]), 0.75, 'p4：第（3）笔差 3/4');
    // （2）b 的左手进了一对，Y 由第（1）笔对分；b 的 T₃ = −1/3 − Y 必须是 ±1/2，伙伴的电荷是 Y − T₃
    const yb = bisect((y) => pairSum([...tau, ...field(1, y, true, true)]), -2, 2);
    const t3b = -1 / 3 - yb;
    agree(Math.abs(t3b), 0.5, 'p4：b 的弱同位旋是 ±1/2');
    const partner = yb - t3b;
    const whole = [...tau, ...field(1, yb, true, true), ...field(-1, -1 / 3, false, true), ...field(-1, partner, false, true)];
    check(whole.length === 15 && leaks(whole).length === 0, 'p4：补齐以后全都平');
    // （3）b 排在上面
    const upside = [...tau, ...field(1, -1 / 3 - 0.5, true, true)];
    const worse = pairSum(upside);

    return {
      p1: { type: 'tuple', value: [nucleon / real, bare / real, high, low] },
      p2: { type: 'tuple', value: [x, more, fourth[0]!] },
      p3: { type: 'tuple', value: [ratio, each, hydrogen, argon] },
      p4: { type: 'tuple', value: [cube(loneB), yb, partner, worse] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
