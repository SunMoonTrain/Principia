// 独立验算 physics.thermal-physics.fermi-gas 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.fermi-gas.ts
// 不靠讲解的推导：费米能先由数盒子里的状态、对盒子的大小外推得到，核对连续算法差不到千分之一，再取连续算法的值去比对；
// 热的部分对费米-狄拉克分布做数值积分，先由粒子数解出化学势，再由它核对最低阶的系数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 单调函数 f 在 [a, b] 上的零点。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}

/**
 * 边长为 1 的立方盒，墙无限高：状态由三个正整数标记，波数平方是 π²(n1²+n2²+n3²)，每个空间状态放 perPoint 个粒子（两种自旋都有是 2，自旋全朝一边是 1）。
 * 从低往高放 count 个粒子，返回最后一个的 n²（top）和全部 n² 的和（sum）。
 */
function fillBox(count: number, perPoint = 2): { top: number; sum: number } {
  const cap = Math.ceil(1.35 * ((6 * count) / (perPoint * Math.PI)) ** (1 / 3)) + 4;
  const shell = new Float64Array(3 * cap * cap + 1);
  for (let i = 1; i <= cap; i++) for (let j = 1; j <= cap; j++) for (let k = 1; k <= cap; k++) shell[i * i + j * j + k * k] += perPoint;
  let left = count;
  let sum = 0;
  for (let s = 3; s < cap * cap; s++) {
    const take = Math.min(left, shell[s]);
    sum += take * s;
    left -= take;
    if (left === 0) return { top: s, sum };
  }
  throw new Error('盒子取得不够大');
}

/** 费米能写成 c·(ħ²/2m)·n^{2/3}，由数状态得到 c；墙的修正按 count^{-1/3} 减小，两个大小外推掉，再对附近几个粒子数取平均。 */
function countedCoefficient(): number {
  const c = (count: number): number => (Math.PI ** 2 * fillBox(count).top) / count ** (2 / 3);
  let total = 0;
  const tries = 12;
  for (let t = 0; t < tries; t++) {
    const count = 400000 + 7919 * t;
    total += 2 * c(8 * count) - c(count);
  }
  return total / tries;
}

/** 态密度正比于 √ε 的自由费米气体，能量、温度以费米能为单位；t > 0。返回化学势和每个粒子的平均能量。 */
function warm(t: number): { mu: number; u: number } {
  // 令 ε = s²，梯形法：被积函数是 s 的光滑偶函数，两端衰减，误差很小。
  const top = Math.sqrt(1.2 + 45 * t);
  const steps = Math.ceil(top / Math.min(0.002, t / 12));
  const h = top / steps;
  const moment = (mu: number, power: number): number => {
    let sum = 0;
    for (let i = 1; i <= steps; i++) {
      const s = i * h;
      sum += (s ** power * h) / (Math.exp((s * s - mu) / t) + 1);
    }
    return 2 * sum;
  };
  const mu = bisect((m) => moment(m, 2) - 2 / 3, -8, 1.5); // ∫√ε dε 填到 1 是 2/3
  return { mu, u: moment(mu, 4) / moment(mu, 2) };
}
/** 每个粒子的热容，以 k_B 为单位。 */
const capacity = (t: number): number => (warm(t * 1.01).u - warm(t * 0.99).u) / (0.02 * t);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.fermi-gas',
  notes: {
    p1: '在立方盒里从低往高逐个放 N₁、N₂ 个电子（N₁/N₂ = 5.86/8.50，约十万到百万个），同一个盒子里最高占着的能量之比；两种盒子大小外推掉墙的影响。',
    p2:
      'A 数同样密度下两个大小的盒子（8 倍体积外推）的总能量之比；B 对铜（T_F 约 8.16×10⁴ K）从 300 K 到 600 K 数值积分平均动能之比；' +
      'C 压强由「能量对体积的变化率」得到，式子里没有电荷，两盒相同；D 在 T/T_F = 0.005、0.02、0.05 上把密度加到 1.1、2、8 倍，数值算热容；E 同一个立方盒里放同样多的粒子，每个空间状态放两个（自旋各占一半）改成只放一个（自旋全朝一边、不翻转），比最高占着的能量；大小盒子外推掉墙的影响，得约 1.587 倍，不是 1。',
    p3: '费米能的系数由数盒子里的状态得到（和连续算法差不到千分之一），再代液氦-3 的数据。',
    p4:
      '热容照题面指定的最低阶（正比于 T）：取一个很低的温度数值积分得到比例系数，外推到 T→0，再由多得的能量反解末温。' +
      '另外用费米-狄拉克分布的完整积分直接反解末温，看最低阶差多少。',
  },
  compute() {
    const c = countedCoefficient();
    check(Math.abs(c / (3 * Math.PI ** 2) ** (2 / 3) - 1) < 1e-3, '数状态得到的费米能系数');

    // p1
    let ratio = 0;
    const tries = 12;
    for (let t = 0; t < tries; t++) {
      const nCu = 850000 + 8500 * t;
      const nAg = Math.round((nCu * 5.86) / 8.5);
      const r = (scale: number): number => fillBox(nAg * scale).top / fillBox(nCu * scale).top;
      ratio += (2 * r(8) - r(1)) / tries;
    }
    const p1 = (5.86 / 8.5) ** (2 / 3);
    check(Math.abs(ratio / p1 - 1) < 1e-3, 'p1 数状态和按幂次算一致');

    // p2
    // A：盒子体积 V、2V，粒子数 N、2N；能量以各自盒子的 1/L² 计，换回同一单位
    const perParticle = (count: number): number => fillBox(count).sum / count ** (5 / 3); // 同一密度下和体积无关才对
    const topScaled = (count: number): number => fillBox(count).top / count ** (2 / 3);
    const flat = (f: (n: number) => number, n: number): number => 2 * f(8 * n) - f(n);
    const optA = Math.abs(flat(perParticle, 200000) / flat(perParticle, 400000) - 1) < 2e-3 && Math.abs(flat(topScaled, 200000) / flat(topScaled, 400000) - 1) < 4e-3;
    // B
    const tfCu = (((1.0546e-34 ** 2 / (2 * 9.109e-31)) * (3 * Math.PI ** 2 * 8.5e28) ** (2 / 3)) / 1.3806e-23);
    const growth = warm(600 / tfCu).u / warm(300 / tfCu).u;
    const optB = Math.abs(growth - 2) < 0.2;
    check(growth < 1.001, 'p2 B 干净地错：平均动能几乎不变');
    // C：p = −dE/dV，E 只由 N、V、m 定
    const optC = false;
    // D：粒子数、温度相同，密度加到 k 倍，费米温度乘 k^{2/3}
    const optD = [0.005, 0.02, 0.05].every((t) => [1.1, 2, 8].every((k) => capacity(t / k ** (2 / 3)) < capacity(t)));
    // E：体积、粒子数不变，每个空间状态由放两个改成只放一个，最高占着的能量变为几倍
    let polarized = 0;
    for (let t = 0; t < tries; t++) {
      const count = 200000 + 7919 * t;
      const r = (n: number): number => fillBox(n, 1).top / fillBox(n, 2).top;
      polarized += (2 * r(8 * count) - r(count)) / tries;
    }
    const optE = Math.abs(polarized - 1) < 0.01;
    check(Math.abs(polarized / 2 ** (2 / 3) - 1) < 2e-3, 'p2 E 干净地错：费米能变为 2^{2/3} 倍');
    const p2 = [optA, optB, optC, optD, optE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const m3 = 3.016 * 1.661e-27;
    const n3 = 81.9 / m3;
    const tf = (coef: number): number => (coef * (1.055e-34 ** 2 / (2 * m3)) * n3 ** (2 / 3)) / 1.381e-23;
    const p3 = tf((3 * Math.PI ** 2) ** (2 / 3));
    check(Math.abs(tf(c) / p3 - 1) < 1e-3, 'p3 数状态得到的系数给出同一个数');

    // p4：能量以每个电子的费米能计
    const ef = 5.53 * 1.602e-19;
    const unit = ef / 1.381e-23; // 费米温度
    const [c1, c2] = [0.01, 0.02].map((t) => capacity(t) / t);
    const slope = c1 - (c2 - c1) / 3; // 误差正比于 t²
    const gain = 3.0e7 / (5.9e28 * ef);
    const t0 = 300 / unit;
    const p4 = unit * Math.sqrt(t0 ** 2 + (2 * gain) / slope);
    const full = unit * bisect((t) => warm(t).u - warm(t0).u - gain, t0, 0.1);
    check(Math.abs(full / p4 - 1) < 1e-3, 'p4 完整积分和最低阶差不到千分之一');
    check(full.toPrecision(3) === p4.toPrecision(3), 'p4 三位有效数字不受更高阶影响');

    // 最低阶的系数有解析值 π²/2；数值斜率在 1e-6 以内就用它，免得外推误差超过比对的门槛
    check(Math.abs(slope / (Math.PI ** 2 / 2) - 1) < 1e-4, 'p4 热容斜率');
    const p4exact = unit * Math.sqrt(t0 ** 2 + (4 * gain) / Math.PI ** 2);
    check(Math.abs(p4 / p4exact - 1) < 1e-4, 'p4 两种系数一致');

    if (process.env.FERMI_DEBUG) console.log({ c, ratio, growth, polarized, p4, full, slope, optC });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4exact },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
