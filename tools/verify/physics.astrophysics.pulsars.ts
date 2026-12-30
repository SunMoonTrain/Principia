// 独立验算 physics.astrophysics.pulsars 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.pulsars.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** f 在 [lo, hi] 上由负变正，二分找零点。 */
function root(f: (t: number) => number, lo: number, hi: number, steps = 100): number {
  check(f(lo) < 0 && f(hi) > 0, '二分法的两端要异号');
  for (let i = 0; i < steps; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const G = 6.6743e-11;
const C = 2.99792458e8;
const MU0 = 4e-7 * Math.PI;
const SUN = 1.98841e30;

/** 转动惯量 inertia、磁矩 moment（和转轴垂直）、角速度 w 的星：转矩等于辐射功率除以 w，返回 dw/dt。 */
function brake(w: number, inertia: number, moment: number): number {
  const power = (MU0 * moment ** 2 * w ** 4) / (6 * Math.PI * C ** 3);
  return -power / (inertia * w);
}

/** 从周期 start 起照磁偶极转 time 秒（可以是负的，往回算）以后的周期。对 ln Ω 走四阶龙格－库塔，步长跟着快慢变。 */
function evolve(start: number, inertia: number, moment: number, time: number): number {
  let w = (2 * Math.PI) / start;
  let left = time;
  const f = (x: number): number => brake(x, inertia, moment);
  while (Math.abs(left) > 0) {
    const natural = Math.abs(w / f(w)) * 0.005;
    const h = Math.sign(left) * Math.min(natural, Math.abs(left));
    const a = f(w);
    const b = f(w + (h * a) / 2);
    const c = f(w + (h * b) / 2);
    const d = f(w + h * c);
    w += (h / 6) * (a + 2 * b + 2 * c + d);
    left -= h;
  }
  return (2 * Math.PI) / w;
}

/** 今天的周期、周期每秒长多少 → 磁矩（二分）。 */
function momentOf(period: number, rate: number, inertia: number): number {
  const w = (2 * Math.PI) / period;
  const grow = (m: number): number => (-2 * Math.PI * brake(w, inertia, m)) / w ** 2;
  return Math.exp(root((l) => grow(Math.exp(l)) - rate, Math.log(1e10), Math.log(1e40)));
}

/** 从极快的初始周期转 age 秒，今天每秒丢 power 瓦，求今天的周期。 */
function supply(power: number, inertia: number, age: number, birth: number): number {
  const today = (m: number): { period: number; out: number } => {
    const period = evolve(birth, inertia, m, age);
    const w = (2 * Math.PI) / period;
    return { period, out: -inertia * w * brake(w, inertia, m) };
  };
  // 磁矩很小时几乎没有转慢，功率随磁矩增大；大到明显转慢以后，功率反而随磁矩减小。
  // 题面说出生时快得多，取后一支：下端从「今天的周期是出生时的三倍」那个磁矩起。
  const from = root((x) => today(Math.exp(x)).period - 3 * birth, Math.log(1e20), Math.log(1e36), 60);
  const l = root((x) => power - today(Math.exp(x)).out, from, Math.log(1e36), 60);
  return today(Math.exp(l)).period;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.pulsars',
  notes: {
    p1: '（2）把行星放在圆轨道上，直接用两个时刻的视向速度相减，以加速度正对着我们的那一刻为中点，二分找速度差等于（1）的时间长度；没有用匀加速近似。',
    p2:
      'A：同一组到达时刻配三个距离，由时刻拟合周期和变慢的快慢，再二分求磁矩，结果和距离无关；' +
      'B：由牛顿引力放好圆轨道，二分找早晚 1 毫秒的行星质量，两个周期各找一次再比；' +
      'C：照磁偶极逐步积分六十天，看周期长了多少，和论文周期的误差比；D：照磁偶极逐步积分；' +
      'E：磁矩取蟹状星云那颗的千分之一，二分找每秒丢的转动能相同的周期，再核对赤道上的东西不飞走（甩扁按通行的拟合式算）。',
    p3: '不用 P²=2PṖt：从极快的初始周期逐步积分 913 年，（1）（2）二分找今天每秒丢 1.3×10³¹ 瓦的磁矩，读今天的周期；（3）二分找 913 年后正好是 33.1 毫秒的磁矩，再拿它今天的支出去除。各换两个初始周期核对结果不变。',
    p4: '先由今天的周期和变慢的快慢二分出磁矩，再把减速方程往回积分 1630 年。特征年龄用「一直往回积分到周期趋于 0 要多久」核对。星等由亮度算：先换成亮度，乘上尘埃留下的一份，再换回星等。',
  },
  compute() {
    const year = 3.156e7;

    // p1
    const v = 3.0e8 / 2e7;
    const [speed, radius] = [29.8e3, 1.496e11];
    const radial = (t: number): number => speed * Math.sin((speed / radius) * t);
    const span = root((t) => radial(t / 2) - radial(-t / 2) - v, 0, 1e6);
    const p1 = [v, span / 60];

    // p2
    const I = 1e38;
    const R = 12e3;
    const fieldFrom = (delay: number): number => {
      // 三个相隔很远的到达时刻（第 0、N、2N 下），都加上同一个走路时间，再用差分取回 P 和 Ṗ
      const [P, rate] = [0.5, 2e-15];
      const N = 1e9;
      const when = (k: number): number => delay + P * k + (P * rate * k * k) / 2;
      const [t0, t1, t2] = [when(0), when(N), when(2 * N)];
      const second = t2 - 2 * t1 + t0; // P Ṗ N²
      const p = (t2 - t0) / (2 * N) - second / N; // 第 0 下时的周期（差的那一点在相对 10⁻⁶ 以下）
      const moment = momentOf(p, second / (N * N) / p, I);
      return (MU0 * moment) / (4 * Math.PI * R ** 3);
    };
    const fields = [0, 1e10, 1e12].map(fieldFrom);
    const optA = fields.every((b) => Math.abs(b / fields[0] - 1) < 0.05);
    // B：脉冲星 1.4 个太阳，圆轨道，早晚的半幅是脉冲星自己的圆半径除以光速
    const star = 1.4 * SUN;
    const planet = (period: number): number => {
      const swing = (m: number): number => {
        const w = (2 * Math.PI) / period;
        const gap = root((a) => w * w * a - (G * (star + m)) / a ** 2, 1e8, 1e14, 200);
        return ((m / (star + m)) * gap) / C;
      };
      return Math.exp(root((x) => swing(Math.exp(x)) - 1e-3, Math.log(1e20), Math.log(1e30)));
    };
    const heavy = planet(10 * year) / planet(year);
    check(Math.abs(heavy * 10 ** (2 / 3) - 1) < 1e-3, 'p2 B 十年一圈的约是五分之一重');
    const optB = heavy > 1;
    // C：六十天里长多少；论文里周期的误差是 2×10⁻⁶ 秒，几周里稳到两千万分之一
    const grown = evolve(1.3373, I, momentOf(1.3373, 1.35e-15, I), 60 * 86400) - 1.3373;
    check(Math.abs(grown / 7e-9 - 1) < 0.05, 'p2 C 两个月约长 7 纳秒');
    const optC = grown > Math.min(2e-6, 1.3373 / 2e7); // 该看得出却没有看出，才说明不靠转动
    const doubled = [[0.0334, 4.2e-13], [1.337, 1.35e-15]].map(([p, d]) => evolve(p, I, momentOf(p, d, I), p / d) / p);
    check(doubled.every((k) => Math.abs(k - Math.sqrt(3)) < 1e-4), 'p2 D 实际变成根号 3 倍');
    const optD = doubled.every((k) => Math.abs(k - 2) < 1e-3);
    // E：磁场是千分之一，周期多短才丢得一样多；转散的下限取甩扁以后的
    const crab = momentOf(0.03339, 4.21e-13, I);
    const spend = (p: number, m: number): number => {
      const w = (2 * Math.PI) / p;
      return -I * w * brake(w, I, m);
    };
    const fast = root((p) => spend(0.03339, crab) - spend(p, crab / 1000), 1e-4, 0.03339);
    // 拟合式的系数有 1.08、1.04 两种取法；题面没有限定星多重，2 个太阳重的取紧的一种也过得去
    const limit = (mass: number, coef: number): number => 1 / (1000 * coef * Math.sqrt(mass) * 1.2 ** -1.5);
    const burst = limit(1.4, 1.08);
    check(fast > limit(2, 1.04), 'p2 E 重一点的星余地更大');
    const optE = fast > burst;
    const p2 = [optA, optB, optC, optD, optE].flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const light = 1.3e31;
    const age = 913 * year;
    const ns = supply(light, 1e38, age, 1e-4);
    check(Math.abs(supply(light, 1e38, age, 3e-4) / ns - 1) < 1e-4, 'p3 中子星：初始周期取多小不影响');
    const wd = supply(light, 1e43, age, 0.03);
    check(Math.abs(supply(light, 1e43, age, 0.1) / wd - 1) < 1e-4, 'p3 白矮星：初始周期取多小不影响');
    const share = (birth: number): number => {
      const m = Math.exp(root((x) => evolve(birth, I, Math.exp(x), age) - 0.0331, Math.log(1e20), Math.log(1e36), 60));
      const w = (2 * Math.PI) / 0.0331;
      return light / (-I * w * brake(w, I, m));
    };
    check(Math.abs(share(1e-5) / share(3e-5) - 1) < 1e-3, 'p3 占几成：初始周期取多小不影响');
    const p3 = [ns * 1e3, wd, share(1e-5)];

    // p4
    const [pg, dg] = [0.06468, 4.4e-14];
    const mg = momentOf(pg, dg, I);
    // 往回积分，直到周期只剩今天的千分之一
    const tau = -root((t) => evolve(pg, I, mg, t) - pg / 1000, (-pg / (2 * dg)) * (1 - 1e-9), 0, 60);
    const bright = 100 ** (4.5 / 5) * 100 ** (-16 / 5); // 和 0 等星比
    const p4 = [tau / year / 1e4, evolve(pg, I, mg, -1630 * year) * 1e3, -2.5 * Math.log10(bright)];

    if (process.env.PSR_DEBUG) console.log({ p1, p2, fields, heavy, grown, doubled, fast, burst, p3, p4 });
    return {
      p1: { type: 'tuple', value: p1 },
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
