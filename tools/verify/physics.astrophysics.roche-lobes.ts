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
function worstPull(density: number, s: number, d = 1.33): number {
  const planet = 1.33;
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

/** p1：离木星中心 d 处，密度给定时的净拉力；越近越大。木星当作质点，界线落在木星里面时只用来判断在里面。 */
const worstPullAt = (density: number, d: number): number => worstPull(density, 1e-7, d);

/** p2：太阳质量取 1，日地距离取 1，公转角速度由两个质量定。返回外侧平衡点离地球多远。 */
function outerPoint(earth: number): number {
  const omega2 = 1 + earth;
  const sunX = -earth / (1 + earth);
  const f = (d: number): number => omega2 * (sunX + 1 + d) - 1 / (1 + d) ** 2 - earth / d ** 2;
  return bisect(f, 1e-5, 0.5);
}

/**
 * p2 C：轻的一颗占总质量的 share，正好胀满洛希瓣，周期 hours 小时。
 * 洛希瓣逐个方向二分量体积（不用 0.46 的式子），返回平均密度，单位 kg/m³。相距和总质量取 1，角速度就是 1。
 */
function lobeDensity(share: number, hours: number): number {
  const big = 1 - share;
  const phi = (x: number, y: number, z: number): number =>
    -big / Math.hypot(x, y, z) - share / Math.hypot(x - 1, y, z) - ((x - share) ** 2 + y ** 2) / 2;
  const inner = bisect((x) => -big / x ** 2 + share / (1 - x) ** 2 + x - share, 1e-3, 1 - 1e-4);
  const level = phi(inner, 0, 0);
  const tip = 1 - inner;
  const [nc, np] = [120, 120];
  let volume = 0;
  for (let i = 0; i < nc; i++) {
    const c = -1 + (2 * (i + 0.5)) / nc;
    const s = Math.sqrt(1 - c * c);
    for (let j = 0; j < np; j++) {
      const angle = (2 * Math.PI * (j + 0.5)) / np;
      const [y, z] = [s * Math.cos(angle), s * Math.sin(angle)];
      const outside = (r: number): boolean => phi(1 + c * r, y * r, z * r) >= level;
      let hi = tip / 200;
      while (hi < tip && !outside(hi)) hi += tip / 200;
      let lo = hi - tip / 200;
      for (let k = 0; k < 30; k++) {
        const m = (lo + hi) / 2;
        if (outside(m)) hi = m;
        else lo = m;
      }
      volume += (((4 * Math.PI) / (nc * np)) * lo ** 3) / 3;
    }
  }
  const omega = (2 * Math.PI) / (hours * 3600);
  return ((share / volume) * omega ** 2) / 6.674e-11;
}

/** p2 D：望远镜自己重 own（太阳为 1）时，三体一条线地转，外侧点离地球多远。太阳、地球也被它拉。 */
function heavyOuterPoint(earth: number, own: number): number {
  const f = (d: number): number => {
    // 太阳在 0，地球在 1，望远镜在 1 + d；转轴过三者的质心
    const center = (earth + own * (1 + d)) / (1 + earth + own);
    const omega2 = (earth + own / (1 + d) ** 2) / center; // 太阳绕质心转所需
    return omega2 * (1 + d - center) - 1 / (1 + d) ** 2 - earth / d ** 2;
  };
  return bisect(f, 1e-3, 0.5);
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
      'A 逐步积分绕太阳的轨道，量绕满一圈的时间；B 两个质量各自二分求平衡点；C 逐个方向量出洛希瓣的体积，换五种质量比算 20 分钟周期时的平均密度，和太阳比；' +
      'D 让望远镜自己也拉太阳和地球，三体一条线地转，由放大的质量看平衡点挪多少；E 比两个视半径。',
    p3: '配出一个月亮的角速度，使它和太阳的方向每 30.5 个当年的日子重合一次；远近由「角速度平方乘距离立方不变」二分求出。',
    p4: '角动量正比于距离的平方根，力矩反比于距离的六次方，常数由今天的 3.8 厘米每年定；对角动量逐步积分走到火星表面。第二个数把今天的角加速度乘 1.5，由开普勒第三定律换成新的落速再积分。',
  },
  compute() {
    // p1
    const p1 = bisect((rho) => worstPull(rho, 1e-7), 0.01, 50);
    check(Math.abs(p1 / bisect((rho) => worstPull(rho, 1e-5), 0.01, 50) - 1) < 1e-4, 'p1 和球的大小无关');

    const stone = bisect((x) => worstPullAt(3, x), 0.5, 2); // 石堆的界线，以木星半径计
    check(stone < 1 && Math.abs(stone - 0.96) < 0.005, 'p1 石堆的界线在木星里面');

    // p2
    const earth = 3.003e-6;
    const d = outerPoint(earth);
    check(Math.abs(d * 1.5e8 - 1.5e6) < 2e4, 'p2 平衡点约在 150 万千米外');
    const year = sunYear(1 + d, 1 + d); // 和地球同一个角速度
    const optA = year > 1.01;
    const shrink = outerPoint(earth / 8) / d;
    const optB = Math.abs(shrink - 1 / 8) < 0.02;
    check(Math.abs(shrink - 0.5) < 0.01, 'p2 B 干净地错：剩一半');
    const density = [0.01, 0.1, 0.2, 0.33, 0.44].map((share) => lobeDensity(share, 1 / 3) / 1.41e3);
    const optC = density.some((r) => r > 0.5 && r < 2);
    check(density.every((r) => r > 500), 'p2 C 干净地错：怎样配都是太阳的五百倍以上');
    const base = heavyOuterPoint(earth, 0);
    check(Math.abs(base / d - 1) < 1e-6, 'p2 两种求法的平衡点一致');
    const perMass = (heavyOuterPoint(earth, 1e-9) - base) / 1e-9; // 每单位质量（太阳为 1）挪多少
    const shift = perMass * ((100 * 6.2e3) / 1.99e30) * 1.5e11; // 一百架韦布重，以米计
    const optD = Math.abs(shift) > 1;
    check(Math.abs(shift) < 1e-6, 'p2 D 干净地错：挪动不到百万分之一米');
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
    const n = 20000;
    const [from, to] = [Math.sqrt(3390), Math.sqrt(9376)];
    const h = (to - from) / n;
    const fall = (u: number): number => {
      const torque = u * (0.5 / Math.sqrt(9376)) * 9376 ** 6;
      const slow = (L: number): number => L ** 12 / torque; // dt/dL
      let years = 0;
      for (let i = 0; i < n; i++) {
        const L = from + i * h;
        years += (h / 6) * (slow(L) + 4 * slow(L + h / 2) + slow(L + h));
      }
      return years / 1e8;
    };
    // 角速度正比于 a^{-3/2}：用差分把「加速是 1.5 倍」换成每年落低多少
    const speedUp = (u: number): number => (9376 - u) ** -1.5 - 9376 ** -1.5;
    const rateThen = bisect((u) => speedUp(u) - 1.5 * speedUp(rate), 1e-6, 1e-3);
    check(Math.abs(rateThen * 1e5 - 5.7) < 0.01, 'p4 照夏普利斯的数每年落低 5.7 厘米');
    const p4 = [fall(rate), fall(rateThen)];
    const steady = (9376 - 3390) / rate / 1e8;
    check(steady > 1.5 && steady < 1.6, 'p4 题面的「一亿五千多万年」');

    if (process.env.ROCHE_DEBUG) console.log({ p1, d: d * 1.5e8, year, shrink, density, shift, rateThen, then, p3, p4, steady });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
