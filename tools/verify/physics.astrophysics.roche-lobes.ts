// 独立验算 physics.astrophysics.roche-lobes 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.roche-lobes.ts
// 不套讲解的式子：潮汐力用两处引力直接相减；L2 用力的平衡二分求出；轨道用逐步积分；
// 月亮的远近用角速度相减配出来；火卫一按「力矩等于角动量的变化率」逐步往下落。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** f(lo)、f(hi) 异号时二分求零点。 */
function bisect(f: (x: number) => number, lo: number, hi: number): number {
  let [a, b] = [lo, hi];
  const sign = Math.sign(f(a));
  check(sign !== 0 && Math.sign(f(b)) === -sign, '二分的两端异号');
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (Math.sign(f(m)) === sign) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 四阶龙格–库塔走一步。 */
function step(f: (y: number[]) => number[], y: number[], h: number): number[] {
  const shift = (k: number[], c: number): number[] => y.map((v, i) => v + c * k[i]);
  const k1 = f(y);
  const k2 = f(shift(k1, h / 2));
  const k3 = f(shift(k2, h / 2));
  const k4 = f(shift(k3, h));
  return y.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/**
 * p1：木星半径取 1，密度以 g/cm³ 计，G 乘 4π/3 取 1，所以木星质量是 1.33。
 * 半径 s 的小球在 1.33 处自由下落、不自转；返回球面上各点「被拉离球心」的净加速度里最大的一个，除以 s。
 */
function worstPull(density: number, s: number): number {
  const [d, planet] = [1.33, 1.33];
  let worst = -Infinity;
  for (let i = 0; i <= 720; i++) {
    const angle = (Math.PI * i) / 720;
    const [x, y] = [s * Math.cos(angle), s * Math.sin(angle)];
    const r3 = Math.hypot(d - x, y) ** 3;
    const ax = (planet * (d - x)) / r3 - planet / d ** 2;
    const ay = (-planet * y) / r3;
    worst = Math.max(worst, (ax * Math.cos(angle) + ay * Math.sin(angle)) / s - density);
  }
  return worst;
}

/** p2：太阳质量取 1，日地距离取 1，公转角速度由两个质量定。返回外侧平衡点离地球多远。 */
function outerPoint(earth: number): number {
  const omega2 = 1 + earth;
  const sunX = -earth / (1 + earth);
  const f = (d: number): number => omega2 * (sunX + 1 + d) - 1 / (1 + d) ** 2 - earth / d ** 2;
  return bisect(f, 1e-5, 0.5);
}

/** p2：转动参考系里从 L2 旁边轻轻放手，t 个「年 ÷ 2π」以后离开了多远。 */
function drift(earth: number, d: number, offset: [number, number], t: number): number {
  const omega = Math.sqrt(1 + earth);
  const sunX = -earth / (1 + earth);
  const motion = ([x, y, vx, vy]: number[]): number[] => {
    const a = Math.hypot(x - sunX, y) ** 3;
    const b = Math.hypot(x - sunX - 1, y) ** 3;
    return [
      vx,
      vy,
      omega ** 2 * x + 2 * omega * vy - (x - sunX) / a - (earth * (x - sunX - 1)) / b,
      omega ** 2 * y - 2 * omega * vx - y / a - (earth * y) / b,
    ];
  };
  const home = sunX + 1 + d;
  let y = [home + offset[0], offset[1], 0, 0];
  for (let i = 0; i < 4000; i++) y = step(motion, y, t / 4000);
  return Math.hypot(y[0] - home, y[1]);
}

/** p2：只有太阳，从 r 处以横着的速度 v 出发，绕满一圈用多少年。 */
function sunYear(r: number, v: number): number {
  const motion = ([x, y, vx, vy]: number[]): number[] => {
    const c = Math.hypot(x, y) ** 3;
    return [vx, vy, -x / c, -y / c];
  };
  const h = 1e-3;
  let y = [r, 0, 0, v];
  for (let i = 1; i < 100000; i++) {
    const next = step(motion, y, h);
    if (y[1] < 0 && next[1] >= 0) return ((i - 1 + -y[1] / (next[1] - y[1])) * h) / (2 * Math.PI);
    y = next;
  }
  throw new Error('没有绕满一圈');
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.roche-lobes',
  notes: {
    p1: '小球球面上 721 个方向，逐点算木星的引力减去球心处的引力，再减自引力；净力刚好为 0 的密度就是上限。球半径取木星半径的千万分之一。',
    p2:
      'A 逐步积分绕太阳的轨道，量绕满一圈的时间；B 两个质量各自二分求平衡点；C 在转动参考系里（含科里奥利力）从偏开处放手，看离开多远；' +
      'D 比两个引力的方向和大小；E 比两个视半径。',
    p3: '配出一个月亮的角速度，使它和太阳的方向每 30.5 个当年的日子重合一次；远近由「角速度平方乘距离立方不变」二分求出。',
    p4: '角动量正比于距离的平方根，力矩反比于距离的六次方，常数由今天的 3.8 厘米每年定；对距离逐步积分走到火星表面。',
  },
  compute() {
    // p1
    const p1 = bisect((rho) => worstPull(rho, 1e-7), 0.01, 50);
    check(Math.abs(p1 / bisect((rho) => worstPull(rho, 1e-5), 0.01, 50) - 1) < 1e-4, 'p1 和球的大小无关');

    // p2
    const earth = 3.003e-6;
    const d = outerPoint(earth);
    check(Math.abs(d * 1.5e8 - 1.5e6) < 2e4, 'p2 平衡点约在 150 万千米外');
    const year = sunYear(1 + d, 1 + d); // 和地球同一个角速度
    const optA = year > 1.01;
    const shrink = outerPoint(earth / 8) / d;
    const optB = Math.abs(shrink - 1 / 8) < 0.02;
    check(Math.abs(shrink - 0.5) < 0.01, 'p2 B 干净地错：剩一半');
    const away = drift(earth, d, [1e-6, 0], Math.PI); // 半年
    const optC = away < 5e-6;
    check(away > 1e-4, 'p2 C 干净地错：半年里偏离涨到一百倍以上');
    const [bySun, byEarth] = [-1 / (1 + d) ** 2, -earth / d ** 2]; // 朝太阳为负
    const optD = Math.abs(bySun + byEarth) < 0.1 * Math.abs(bySun);
    check(bySun * byEarth > 0, 'p2 D 干净地错：两个力同向');
    const optE = Math.asin(6370 / 1.5e6) < 0.95 * Math.asin(69.6e4 / (1.5e8 + 1.5e6));
    const p2 = [optA, optB, optC, optD, optE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const hours = 8766 / 400;
    const month = 30.5 * hours; // 小时
    const spin = (days: number): number => (2 * Math.PI) / (days * 24);
    const sun = (2 * Math.PI) / 8766;
    const omegaAt = (a: number): number => spin(27.32) * (3.844e5 / a) ** 1.5;
    const then = bisect((a) => (omegaAt(a) - sun) * month - 2 * Math.PI, 2e5, 4e5);
    const p3 = [hours, ((3.844e5 - then) * 1e5) / 3.9e8];
    check(Math.abs((2 * Math.PI) / (omegaAt(3.844e5) - sun) / 24 - 29.53) < 0.01, 'p3 今天的两种月对得上');

    // p4：a 以千米计，时间以年计。L = √a，dL/dt = −K a^{-6}
    const rate = 3.8e-5;
    const torque = rate * (0.5 / Math.sqrt(9376)) * 9376 ** 6;
    const n = 20000;
    let years = 0;
    const [from, to] = [Math.sqrt(3390), Math.sqrt(9376)];
    const h = (to - from) / n;
    const slow = (L: number): number => L ** 12 / torque; // dt/dL
    for (let i = 0; i < n; i++) {
      const L = from + i * h;
      years += (h / 6) * (slow(L) + 4 * slow(L + h / 2) + slow(L + h));
    }
    const p4 = years / 1e8;
    const steady = (9376 - 3390) / rate / 1e8;
    check(steady > 1.5 && steady < 1.6, 'p4 题面的「一亿五千多万年」');

    if (process.env.ROCHE_DEBUG) console.log({ p1, d: d * 1.5e8, year, shrink, away, then, p3, p4, steady });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
