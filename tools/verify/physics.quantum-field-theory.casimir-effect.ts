// 独立验算 physics.quantum-field-theory.casimir-effect 的 p1–p4（简单题、中等题）。
// 吸力一律不引讲解的 π²/240：给每个模式乘上 e^{−εu}，逐个模式加起来，减去连成一片的积分，再把 ε 往 0 外推，力由能量对板距做差分得到。
// 第 1 题拿这个力和静电力直接相比，再二分求要剩多少电压；第 2 题照各句话算能量账；第 3 题由零点能对波矢逐层积分得密度，再二分求波长；第 4 题先逐个 n 数边界条件留下几个独立的振幅，再求和。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.casimir-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 垂直方向的一档：k_z = u·π/d，有 count 种偏振。 */
interface Level {
  u: number;
  count: number;
}

/** ∫_x^∞ u² e^{−εu} du：k_z 取定、沿板面两个方向加完以后剩下的。 */
function tail(x: number, eps: number): number {
  return Math.exp(-eps * x) * ((x * x) / eps + (2 * x) / eps ** 2 + 2 / eps ** 3);
}

/** 截断取 eps 时，「逐档相加」减去「没有板的同一片空间」，以 ħcπ²/(4d³) 为单位的每单位面积能量。 */
function gap(level: (n: number) => Level, eps: number): number {
  let sum = 0;
  for (let n = 0; n * eps < 60; n++) {
    const { u, count } = level(n);
    sum += count * tail(u, eps);
  }
  // 没有板时每档之间连成一片，两种偏振：两重积分换次序，∫₀^∞dx∫_x^∞u²e^{−εu}du = ∫₀^∞u³e^{−εu}du = 6/ε⁴
  const free = (2 * 6) / eps ** 4;
  return sum - free;
}

/** 把 eps 往 0 外推两次（误差是 eps²、eps⁴、……）。 */
function energyFactor(level: (n: number) => Level): number {
  const [a, b, c] = [gap(level, 0.1), gap(level, 0.2), gap(level, 0.4)];
  const fine = (4 * a - b) / 3;
  const coarse = (4 * b - c) / 3;
  return (16 * fine - coarse) / 15;
}

/**
 * 板之间顺着板的分量是 0 的那个场（理想导体是电场，磁性的板是磁场），三个分量依次是 sin、sin、cos，受散度为 0 一个条件管。
 * 返回第 n 档还剩几个独立的振幅。
 */
function survivors(n: number): number {
  const alive = [n > 0, n > 0, true].filter(Boolean).length;
  const divergence = n > 0 ? 1 : 0; // n = 0 时条件是 i(k_x·0 + k_y·0) − 0 = 0，自动满足
  return alive - divergence;
}

const HBARC = 3.1615e-26;
const EPS0 = 8.854e-12;

const same = energyFactor((n) => ({ u: n, count: survivors(n) }));
const mixed = energyFactor((n) => ({ u: n + 0.5, count: 2 }));

/** 每单位面积的能量，焦每平方米。 */
function energy(d: number, factor = same): number {
  return ((HBARC * Math.PI ** 2) / (4 * d ** 3)) * factor;
}

/** 每单位面积的吸力（相吸为正）：能量对板距做差分。 */
function pull(d: number, factor = same): number {
  const h = d * 1e-4;
  return (energy(d + h, factor) - energy(d - h, factor)) / (2 * h);
}

function electric(volt: number, d: number): number {
  return 0.5 * EPS0 * (volt / d) ** 2;
}

/** 泡利的世界：最短波长 lambda，返回半径（米）。能量密度由两种偏振、每个模式半份 ħck 对球壳积分。 */
function pauliRadius(lambda: number): number {
  const hbar = 1.0546e-34;
  const G = 6.674e-11;
  const c = 2.998e8;
  const kMax = (2 * Math.PI) / lambda;
  const shell = integrate((s) => 4 * Math.PI * s ** 3, 0, 1) * kMax ** 4;
  const rho = (2 * 0.5 * hbar * c * shell) / (2 * Math.PI) ** 3 / c ** 2;
  return c / Math.sqrt(4 * Math.PI * G * rho);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.casimir-effect',
  notes: {
    p1: '逐个模式相加再外推，得 629.6 倍、1.7137 毫伏。照题面填 630、1.7 判对。错法：漏掉静电里的 ½ 得 1259 倍、1.2 毫伏；电压也缩到百分之一（没有先算倍数）得 4.3 毫伏；都判错。',
    p2: '能量账：A 正对面积变大能量降低，对；B 滑开要的功和合拢时得到的一样多；C 材料变透明时要补上同一笔能量；D 从 10 到 5 纳米是 7.000 倍，对；E 两块 1 m² 的板合到 10 纳米只做 4.3×10⁻⁴ J，苹果要 0.98 J。检验的例子：板距 5、10、20 纳米，正对面积从 0 到 1。',
    p3: '零点能对球壳积分，得 31.2 千米、0.31 皮米、181.9 微米。照题面填判对。错法：把 1/λ 当成角波数得 1.2×10³ 千米；只算一种偏振得 44 千米；都判错。',
    p4: '磁性板和导体板在每个 n 上留下的个数一样（1、2、2……），所以是 1 倍；半格错开时能量因子是 +7/1440 对 −1/180，得 −7/8。截断 e^{−εu} 的 ε 取 0.1、0.2、0.4 往 0 外推两次，差不到 10⁻⁷。',
  },
  compute() {
    agree(same, -1 / 180, '两块一样的板的能量因子', 1e-4);

    // p1
    const times = electric(0.43, 1e-6) / pull(1e-6);
    const volt = bisectN((v) => electric(v, 1e-6) - pull(1e-6) / 100, 1e-6, 1);

    // p2：逐句算能量账，面积取 1 m²
    const slide = (overlap: number, d: number): number => overlap * energy(d);
    const claims: boolean[] = [];
    let sideways = true;
    for (const d of [5e-9, 1e-8, 2e-8]) {
      for (let s = 0.5; s < 1; s += 0.1) if (!(slide(s + 0.1, d) < slide(s, d))) sideways = false;
    }
    claims.push(sideways);
    // B：滑开到不重叠要的功，减去合拢时得到的
    const gained = -energy(1e-8);
    const slideCost = slide(0, 1e-8) - slide(1, 1e-8);
    claims.push(slideCost < gained * (1 - 1e-6));
    // C：转一圈回到原样，能量是状态的函数，变透明那一步至少要补 −U；净赚为正才算对
    const transparentCost = 0 - energy(1e-8);
    claims.push(gained - transparentCost > gained * 1e-6);
    // D
    const ratio = (energy(1e-8) - energy(5e-9)) / gained;
    agree(ratio, 7, 'p2：D 的倍数', 1e-6);
    claims.push(Math.abs(ratio - 7) < 1e-6);
    // E：前半句真，后半句假
    check(pull(1e-8) > 1.013e5, 'p2：10 纳米处超过一个大气压');
    claims.push(gained > 0.1 * 9.8 * 1);

    // p3
    const radius = pauliRadius(2.818e-15) / 1e3;
    const moon = bisectN((pm) => pauliRadius(pm * 1e-12) - 3.84e8, 1e-3, 10);
    const cosmos = bisectN((um) => pauliRadius(um * 1e-6) - 1.3e26, 1, 1e4);

    // p4
    const d = 1e-6;
    const magnetic = energyFactor((n) => ({ u: n, count: survivors(n) }));
    const p4 = [pull(d, magnetic) / pull(d), pull(d, mixed) / pull(d)];

    return {
      p1: { type: 'tuple', value: [times, volt * 1e3] },
      p2: { type: 'choice', value: claims.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [radius, moon, cosmos] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
