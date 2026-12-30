// 独立验算 physics.astrophysics.accretion-disks 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.accretion-disks.ts
// 不套讲解的式子：质量下限由两星绕质心转的力的平衡逐个倾角、逐个伴星质量去找；
// 盘的温度由相邻两圈的角动量账、能量账相减得出，不用放热的公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const DAY = 86400;
const G = 6.674e-11;
const SUN = 1.989e30;

/** f 在 [lo, hi] 上单调、两端异号时二分求零点。 */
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

/** p1：一千克东西从 far 倍半径处落到星面，引力逐段做的功（焦）。按 1/r 等分积分。 */
function fallWork(mass: number, radius: number, far: number): number {
  const n = 20000;
  let work = 0;
  for (let i = 0; i < n; i++) {
    const edge = (k: number): number => radius / (1 / far + ((1 - 1 / far) * k) / n);
    const [outer, inner] = [edge(i), edge(i + 1)];
    const mid = Math.sqrt(outer * inner);
    work += ((G * mass) / mid ** 2) * (outer - inner);
  }
  return work;
}

interface Pair {
  days: number;
  /** 视向速率的最大值，千米每秒。 */
  speed: number;
}

/**
 * 看不见的一颗的质量（太阳为 1）：给定倾角的正弦和伴星质量，要求引力正好够伴星绕质心转。
 * 伴星的真实速率是 speed / sin，轨道半径由周期定；两星的距离按质量反比分。
 */
function hidden(pair: Pair, sin: number, companion: number, unit: number): number {
  const omega = (2 * Math.PI) / (pair.days * DAY);
  const orbit = (pair.speed * 1e3) / sin / omega;
  const lack = (m: number): number => {
    const apart = orbit * (1 + companion / m);
    return (unit * m) / apart ** 2 - omega ** 2 * orbit;
  };
  return bisect(lack, 1e-6, 1e9);
}

/** 倾角、伴星质量都不知道时，看不见的一颗至少多重：在网格上取最小。 */
function lowest(pair: Pair, companions: number[], unit: number): number {
  let least = Infinity;
  for (const m of companions) {
    for (let i = 1; i <= 90; i++) {
      least = Math.min(least, hidden(pair, Math.sin((i * Math.PI) / 180), m, unit));
    }
  }
  return least;
}

/**
 * p4：一圈两面的平均温度（开）。盘切成一圈圈，内边 inner 处没有拉扯。
 * 每一圈：外边给里面的力矩由角动量账定；放热等于带进来的能量、减带走的、再加两边力矩做功的差。
 */
function ringTemperature(gm: number, sigma: number, feed: number, radius: number, inner: number): number {
  const h = radius * 1e-3;
  const [r1, r2] = [radius - h / 2, radius + h / 2];
  const spin = (r: number): number => r * Math.sqrt(gm / r);
  const torque = (r: number): number => feed * (spin(r) - spin(inner)); // 里面加给外面的
  const omega = (r: number): number => Math.sqrt(gm / r) / r;
  const energy = (r: number): number => gm / r / 2 - gm / r; // 动能加势能，每千克
  const heat = feed * (energy(r2) - energy(r1)) + torque(r1) * omega(r1) - torque(r2) * omega(r2);
  const area = 2 * Math.PI * (r2 ** 2 - r1 ** 2); // 上下两面
  return (heat / area / sigma) ** 0.25;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.accretion-disks',
  notes: {
    p1: '引力从很远处到星面逐段做功，除以每千克烧出的能量；远处的起点换两种，差别不到万分之一。',
    p2:
      '五对双星各取 90 个倾角、伴星从十万分之一到三十个太阳重，由「引力等于向心力」二分求出看不见的那颗，取最小；大于 3.2 的才算。' +
      '单位先用题面的 G 和太阳质量，再用天鹅座 X-1 的 0.245 定一次，两次结论一样。LMC X-3 换成 241、257 千米每秒也试过。',
    p3: '同样的力的平衡，倾角逐度扫过，伴星固定为 20 和 0.5。引力常数由天鹅座 X-1 的周期、速率配 0.245 定。',
    p4: '盘切成薄圈，角动量账定两边的力矩，能量账相减得放热，两面当黑体。内边取得很小，对应题面「括号当作 1」；另算了内边在 7000 千米处的真值。',
  },
  compute() {
    // p1
    const work = fallWork(1.4 * SUN, 1.2e4, 1e6);
    check(Math.abs(fallWork(1.4 * SUN, 1.2e4, 1e5) / work - 1) < 1e-4, 'p1 起点够远');
    const p1 = work / (1 - 1e-6) / 1.6e14;

    // p2
    const cygnus: Pair = { days: 5.6, speed: 75 };
    const direct = G * SUN;
    // 伴星质量趋于 0、侧着看时，看不见的那颗就等于质量函数：由此定出 0.245 对应的单位
    const scaled = bisect((u) => hidden(cygnus, 1, 1e-9, u) - 0.245, direct / 2, direct * 2);
    check(Math.abs(scaled / direct - 1) < 2e-3, 'p2 题面的 0.245 和周期、速率对得上');
    const pairs: Pair[] = [
      { days: 0.323, speed: 433 },
      { days: 6.47, speed: 208 },
      { days: 1.7, speed: 235 },
      { days: 9.84, speed: 88 },
      { days: 0.629, speed: 146 },
    ];
    const companions = [1e-5, 1e-3, 0.01, 0.1, 0.5, 1, 3, 10, 30];
    const least = [direct, scaled].map((unit) => pairs.map((p) => lowest(p, companions, unit)));
    const picks = least.map((row) => row.flatMap((v, i) => (v > 3.2 ? [i + 1] : [])));
    check(picks[0].join() === picks[1].join(), 'p2 两种定单位的办法结论一样');
    for (const speed of [241, 257]) {
      check(lowest({ days: 1.7, speed }, companions, direct) < 3.2, 'p2 LMC X-3 换速率仍不够');
    }

    // p3
    const p3 = [20, 0.5].map((m) => lowest(cygnus, [m], scaled));

    // p4
    const at = (feed: number, inner: number): number => ringTemperature(1.075e20, 5.67e-8, feed, 5e8, inner) / 1e3;
    const p4 = [1.1e15, 2.6e14].map((feed) => at(feed, 1e-6));
    check(p4[0] > 6.4 && p4[1] < 6.4, 'p4 分界夹在两个数当中');
    const real = [1.1e15, 2.6e14].map((feed) => at(feed, 7e6));
    check(real[0] > 6.4 && real[1] < 6.4, 'p4 括号不当作 1，结论一样');

    if (process.env.DISK_DEBUG) console.log({ p1, scaled: scaled / direct, least, p3, p4, real });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: picks[0] },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
