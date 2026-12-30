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
      '两对双星各取 90 个倾角、伴星从极轻到三十个太阳重，由「引力等于向心力」二分求出看不见的那颗，取最小，就是下限。' +
      '再用天鹅座 X-1 的 0.245 定一次单位，差不到千分之二。1986 年的 457 千米每秒给出 3.2；V404 的下限越过转动的中子星上限 3.84，A0620−00 越不过 3.2。',
    p3: '同样的力的平衡，倾角逐度扫过，伴星固定为 20 和 0.5。引力常数由天鹅座 X-1 的周期、速率配 0.245 定。',
    p4:
      '盘切成薄圈，角动量账定两边的力矩，能量账相减得放热，两面当黑体。内边取得很小，对应题面「括号当作 1」。' +
      '第二个数对距离二分：喂气率随距离的平方变，外沿正好 6400 开。另核了解答里的 114 秒差距约 5.5 千开、喂气率取最高的一头约 82 秒差距，内边取 7000 千米时至多约 162 秒差距；' +
      '喂气率改照距离的四次方变时，114 秒差距处两头都落到分界以下。',
  },
  compute() {
    // p1
    const work = fallWork(1.4 * SUN, 1e4, 1e6);
    check(Math.abs(fallWork(1.4 * SUN, 1e4, 1e5) / work - 1) < 1e-4, 'p1 起点够远');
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
    ];
    const companions = [1e-8, 1e-3, 0.01, 0.1, 0.5, 1, 3, 10, 30];
    const p2 = pairs.map((p) => lowest(p, companions, direct));
    const again = pairs.map((p) => lowest(p, companions, scaled));
    check(p2.every((v, i) => Math.abs(again[i] / v - 1) < 2e-3), 'p2 两种定单位的办法一样');
    check(p2[0] < 3.2 && p2[1] > 3.2 * 1.2, 'p2 只有 V404 赖不掉');
    const old = lowest({ days: 0.323, speed: 457 }, companions, direct);
    check(Math.abs(old - 3.2) < 0.02, 'p2 1986 年的数给出 3.2');

    // p3
    const p3 = [20, 0.5].map((m) => lowest(cygnus, [m], scaled));
    // 冒充的伴星：倾角 44 度还不到 1.4，42 度就过了；29 度不到 3.2，27 度过了
    const tilted = (deg: number): number => hidden(cygnus, Math.sin((deg * Math.PI) / 180), 0.5, scaled);
    check(tilted(44) < 1.4 && tilted(42) > 1.4, 'p3 约 43 度');
    check(tilted(29) < 3.2 && tilted(27) > 3.2, 'p3 约 28 度');

    // p4
    /** 看到的亮度不变，离我们 far 秒差距时外沿多少千开；feed 是照 166 秒差距推出的喂气率。 */
    const rim = (far: number, feed: number): number =>
      ringTemperature(1.075e20, 5.67e-8, feed * (far / 166) ** 2, 5e8, 1e-6) / 1e3;
    const farthest = (feed: number): number => bisect((far) => rim(far, feed) - 6.4, 1, 1000);
    const p4 = [rim(166, 1.1e15), farthest(1.1e15)];
    check(Math.abs(rim(114, 1.1e15) - 5.5) < 0.05, 'p4 114 秒差距约 5.5 千开');
    check(Math.abs(farthest(3.8e15) - 82) < 0.5, 'p4 喂气率取最高的一头约 82 秒差距');
    // 替哈勃说的一条：内边取 7000 千米、带上括号，外沿约 6.5 千开，至多约 162 秒差距
    const inner = (far: number): number => ringTemperature(1.075e20, 5.67e-8, 1.1e15 * (far / 166) ** 2, 5e8, 7e6) / 1e3;
    check(Math.abs(inner(166) - 6.47) < 0.02, 'p4 带上括号约 6.5 千开');
    check(Math.abs(bisect((far) => inner(far) - 6.4, 1, 1000) - 162) < 0.5, 'p4 带上括号至多约 162 秒差距');
    // 解答的后半：照平方搬到 114 秒差距，最高的一头仍不该爆；喂气率照四次方变，两头才都落到分界以下
    check(Math.abs(rim(114, 3.8e15) - 7.5) < 0.06, 'p4 照平方，最高的一头约 7.5 千开');
    const steep = [1.1e15, 3.8e15].map((feed) => feed * (114 / 166) ** 4);
    const edge = bisect((feed) => ringTemperature(1.075e20, 5.67e-8, feed, 5e8, 1e-6) - 6400, 1e13, 1e17);
    check(Math.abs(edge / 9.27e14 - 1) < 2e-3, 'p4 分界约合每秒 9.3×10^14 千克');
    check(steep[0] < edge / 3 && steep[1] < edge && steep[1] > 0.85 * edge, 'p4 照四次方两头都过线，最高的一头贴得很近');

    if (process.env.DISK_DEBUG) console.log({ p1, scaled: scaled / direct, p2, old, p3, p4 });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
