// 独立验算 physics.special-relativity.twin-paradox 的 p1–p4（简单题、中等题）。
// 钟走多少不用 √(1 − β²) 的式子：沿世界线逐段乘光钟的读数比（clockRate、slowClockLag，在 S 里追光），或在别的惯性系里
// 用雷达法换坐标后再算；两船谁先出发用雷达法求，另模拟互发无线电报年龄；梯子长度用
// restPoint（S′ 里静止的点在 S 的同一时刻在哪里）。最后都和讲解里的公式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.twin-paradox.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate, gamma, radar, radarVelocity, restPoint, slowClockLag } from './physics.special-relativity._relativity.ts';

/** 一段匀速：[这一段的时间, 速度]，时间和速度都按地球系，c = 1。 */
type Leg = [number, number];

/** 地球系里沿世界线逐段乘光钟的读数比。 */
const readingS = (legs: Leg[]): number => legs.reduce((s, [dt, u]) => s + dt * clockRate(u, 1), 0);

/** 同一条世界线放到以 w 运动的惯性系里算：每段的两端用雷达法换坐标，速度也换过去，再乘那个速度的读数比。 */
function readingIn(w: number, legs: Leg[]): number {
  let t = 0;
  let x = 0;
  let sum = 0;
  for (const [dt, u] of legs) {
    const a = radar(w, 1, { t, x });
    t += dt;
    x += u * dt;
    const b = radar(w, 1, { t, x });
    const [up] = radarVelocity(w, 1, u);
    sum += (b.t - a.t) * clockRate(up, 1);
  }
  return sum;
}

/**
 * 两船在 S 里同一刻（t = 0）从 x = 0、x = d 出发，速度都是 β。后船在自己的钟读 sent 时发问，前船收到立刻报自己的钟，
 * 后船收到时的读数是 back；扣掉路上的时间，对方报的数对应后船的 (sent + back)/2。返回「前船的钟 − 后船的钟」。
 */
function ageGapByRadio(beta: number, d: number, sent: number): number {
  const rate = clockRate(beta, 1);
  const t0 = sent / rate;
  const x0 = beta * t0;
  const t1 = bisect((t) => t - t0 - (d + beta * t - x0), t0, t0 + 1000);
  const x1 = d + beta * t1;
  const t2 = bisect((t) => t - t1 - (x1 - beta * t), t1, t1 + 1000);
  return t1 * rate - (sent + t2 * rate) / 2;
}

export const verification: Verification = {
  lesson: 'physics.special-relativity.twin-paradox',
  notes: {
    p1: '1 − 读数比用追光信号的 slowClockLag 算（不写 √(1 − β²)），360 s 除以它；和 360/(1 − √(1 − u²/c²)) 核对，换成万年。',
    p2: '每个选项把两人的行程列成分段的 [时间, 速度]，在地球系里逐段乘光钟的读数比，再在以 0.5c 运动的惯性系里用雷达法换坐标重算，两次一致；看两人读数差是不是零。A 的掉头时刻由自己的钟走满 3 年反推，先到家的补一段静止；C 的圈换成 0.6c 来回跑 20 趟，另把圆周分成小段弦、在换过的惯性系里按二维的雷达坐标算间隔核对；D 除了解答里的一组数，另随机取 200 组先慢后快的走法，读数都比匀速的小；E 里去程、回程两人互相量到的速率用雷达法核对相等。',
    p3: '用雷达法求前船出发在飞船系里的时刻，和后船出发相减；另模拟两船用无线电互报年龄、扣掉信号在路上的时间，在几个不同时刻发问，差都相同；和 γβd 核对；再让后面的人在飞船系里慢慢走到前面，见面时的差趋于同一个数。',
    p4: '对 v 二分：梯子（S′ 里静止、长 6）在车库系同一时刻两端的距离（restPoint）正好是 5；和 √(1 − (5/6)²) 核对。',
  },
  compute() {
    // p1
    const u1 = 7.66;
    const c1 = 3.0e5;
    const lag = agree(slowClockLag(u1, c1), 1 - Math.sqrt(1 - (u1 / c1) ** 2), 'p1 每秒少走', 1e-5);
    const p1 = 360 / lag / 3.16e7 / 1e4;
    check(Math.abs(p1 - 3.5) < 0.05, 'p1 取两位有效数字是 3.5 万年');
    check(Math.abs(lag * 520 * 86400 * 1e3 - 14.6) < 0.1, 'p1：520 天少走约 14.6 毫秒');

    // p2
    const same = (a: Leg[], b: Leg[]): boolean => {
      const A = agree(readingIn(0.5, a), readingS(a), 'p2 甲换惯性系');
      const B = agree(readingIn(0.5, b), readingS(b), 'p2 乙换惯性系');
      check(Math.abs(a.reduce((s, [dt]) => s + dt, 0) - b.reduce((s, [dt]) => s + dt, 0)) < 1e-9, 'p2 两人同时重逢');
      return Math.abs(A - B) < 1e-9;
    };
    // A：自己的钟走满 3 年时地球上过了 3/读数比 年，先到家的甲静止着等
    const oneWayA = 3 / clockRate(0.6, 1);
    const oneWayB = 3 / clockRate(0.8, 1);
    const jiaA: Leg[] = [[oneWayA, 0.6], [oneWayA, -0.6], [2 * (oneWayB - oneWayA), 0]];
    const yiA: Leg[] = [[oneWayB, -0.8], [oneWayB, 0.8]];
    const A2 = same(jiaA, yiA);
    check(Math.abs(readingS(jiaA) - 8.5) < 1e-9 && Math.abs(readingS(yiA) - 6) < 1e-9, 'p2 A：读数是 8.5 年和 6 年');
    check(Math.abs(2 * oneWayA - 7.5) < 1e-9 && Math.abs(2 * oneWayB - 10) < 1e-9, 'p2 A：地球上过了 7.5 年和 10 年');
    const L2 = 4;
    const B2 = same([[L2 / 0.8, 0.8], [L2 / 0.4, -0.4]], [[L2 / 0.4, -0.4], [L2 / 0.8, 0.8]]);
    const trip: Leg[] = [[5, 0.8], [5, -0.8]];
    // C：乙不走远。先用 20 趟短来回代替兜圈，再用真的圆周核对：10 年兜 10 圈，每圈 400 段弦，在以 0.5c 运动的惯性系里按间隔累加
    const near = Array.from({ length: 20 }, (): Leg[] => [[0.25, 0.6], [0.25, -0.6]]).flat();
    const farC: Leg[] = [[5, 0.6], [5, -0.6]];
    const C2 = same(farC, near);
    const rad = 0.6 / (2 * Math.PI);
    let circle = 0;
    let prev = radar(0.5, 1, { t: 0, x: 0, y: 0 });
    for (let i = 1; i <= 4000; i++) {
      const a = (i / 400) * 2 * Math.PI;
      const next = radar(0.5, 1, { t: i / 400, x: rad * Math.sin(a), y: rad * (1 - Math.cos(a)) });
      circle += Math.sqrt((next.t - prev.t) ** 2 - (next.x - prev.x) ** 2 - (next.y - prev.y) ** 2);
      prev = next;
    }
    check(Math.abs(circle - readingS(farC)) < 1e-3 && Math.abs(circle - 8) < 1e-3, 'p2 C：兜圈的钟也走 8 年');
    const D2 = same([[5, 0.6], [5, -0.6]], [[5, 0.4], [1.25, 0.8], [3.75, -0.8]]);
    // D：先慢后快、总路程和总时间都相同的随机走法，读数总比匀速的小
    for (let i = 0; i < 200; i++) {
      const slow = 0.05 + 0.5 * ((i * 0.618) % 1);
      const fast = slow + 0.01 + (0.99 - slow - 0.02) * ((i * 0.414) % 1);
      const T1 = 1 + 8 * ((i * 0.732) % 1);
      const mean = (slow * T1 + fast * (10 - T1)) / 10;
      check(T1 * clockRate(slow, 1) + (10 - T1) * clockRate(fast, 1) < 10 * clockRate(mean, 1), 'p2 D：先慢后快的读数小');
    }
    check(Math.abs(5 * clockRate(0.4, 1) + 5 * clockRate(0.8, 1) - 7.6) < 0.05, 'p2 D：约 7.6 年');
    for (const w of [0.8, -0.8]) check(Math.abs(Math.abs(radarVelocity(w, 1, 0)[0]) - Math.abs(w)) < 1e-9, 'p2 E：互相量到的速率相等');
    const E2 = same([[10, 0]], trip);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const rear = radar(0.6, 1, { t: 0, x: 0 });
    const front = radar(0.6, 1, { t: 0, x: 4 });
    const p3 = agree(rear.t - front.t, gamma(0.6) * 0.6 * 4, 'p3');
    for (const sent of [0.5, 2, 10]) agree(ageGapByRadio(0.6, 4, sent), p3, 'p3 无线电互报年龄');
    const gap = Math.abs(front.x - rear.x);
    const meet = (w: number): number => p3 + (gap / w) * slowClockLag(w, 1);
    check(meet(1e-3) - p3 < 0.003 && meet(1e-4) - p3 < 0.0003, 'p3 慢慢走过去见面，差趋于 3 岁');

    // p4
    const v4 = bisect((v) => restPoint(v, 1, 6).x - 5, 0.01, 0.99);
    const p4 = agree(v4, Math.sqrt(1 - (5 / 6) ** 2), 'p4');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
