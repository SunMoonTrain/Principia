// 独立验算 math.statistics.selection-bias 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.statistics.selection-bias.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const log: string[] = [];

function near(a: number, b: number, rel: number, what: string): void {
  if (Math.abs(a - b) > rel * Math.abs(b)) throw new Error(`${what}：${a} 和 ${b} 对不上`);
}

/** 可重复的均匀随机数（mulberry32）。 */
function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- p1：23 次飞行里抽 7 次，最冷的四次全在里面 ----
// 没出事的 16 次都不低于 66 度，所以最冷的四次就是 53、57、58、63，都不重。
// 把 23 次按冷热编号 0–22，枚举全部 7 元子集（位掩码），数含有 0–3 的。

function p1Enumerate(): { fav: number; all: number } {
  let fav = 0;
  let all = 0;
  for (let mask = 0; mask < 1 << 23; mask++) {
    let bits = 0;
    for (let m = mask; m; m &= m - 1) bits++;
    if (bits !== 7) continue;
    all++;
    if ((mask & 15) === 15) fav++;
  }
  return { fav, all };
}

/** 另一种算法：一次一次地抽，最冷的四次依次各自落进 7 个「出事」的位置。 */
function p1Sequential(): number {
  let inverse = 1;
  for (let i = 0; i < 4; i++) inverse *= (23 - i) / (7 - i);
  return inverse;
}

// ---- p2：登记处的名单 ----

interface Roll {
  real: number;
  fake: number;
}

/** 一年满某岁的 people 人，其中 real 人将来真活到高龄；每 oneIn 人平均写错一个。 */
function roll(people: number, real: number, oneIn: number): Roll {
  return { real, fake: people / oneIn };
}

const fakeShare = (r: Roll): number => r.fake / (r.real + r.fake);

function p2(): number[] {
  const base = roll(1_000_000, 100, 1000);
  const tenCountries: Roll = { real: 0, fake: 0 };
  for (let i = 0; i < 10; i++) {
    tenCountries.real += base.real;
    tenCountries.fake += base.fake;
  }
  const careful = roll(1_000_000, 100, 10_000);
  const centenarians = roll(1_000_000, 100_000, 1000);
  log.push(
    `p2 假的占：原题 ${fakeShare(base).toFixed(4)}，十国合并 ${fakeShare(tenCountries).toFixed(4)}，` +
      `仔细十倍 ${fakeShare(careful).toFixed(4)}，百岁 ${fakeShare(centenarians).toFixed(4)}`,
  );
  // 写错的人里也有将来真满 110 岁的，平均一年 0.1 人，不影响下面任何一条。
  const truth = [
    fakeShare(base) < 0.5, // A：绝大多数是真的
    Math.abs(fakeShare(base) - 10 / 11) < 0.005, // B：十一个里十个假
    fakeShare(tenCountries) < fakeShare(base) - 1e-12, // C：合并以后假的占比变小
    Math.abs(fakeShare(careful) - 0.5) < 0.05, // D：约一半
    fakeShare(centenarians) > 0.5, // E：假的仍占大半
  ];
  return truth.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p3：1990 年普查，黑人占比的有效样本量 ----
// 普查的比例和真的比例差 d；简单随机抽 n 个，比例的均方误差是 P(1−P)/n·(N−n)/(N−1)。令它等于 d²，解 n。

function p3(): number {
  const counted = 248_709_873;
  const countedBlack = 29_986_060;
  const total = counted + 4_000_000;
  const P = (countedBlack + 1_400_000) / total;
  const p = countedBlack / counted;
  const withReplacement = (P * (1 - P)) / (p - P) ** 2;
  // 不放回：P(1−P)(N−n) = d²·n·(N−1)
  const v = P * (1 - P);
  const without = (v * total) / ((p - P) ** 2 * (total - 1) + v);
  near(without, withReplacement, 1e-3, 'p3 放回和不放回');
  // 题面要中间留六位小数
  const p6 = Math.round(p * 1e6) / 1e6;
  const P6 = Math.round(P * 1e6) / 1e6;
  const rounded = (P6 * (1 - P6)) / (p6 - P6) ** 2;
  near(rounded, withReplacement, 1e-3, 'p3 六位小数');
  log.push(`p3 普查 ${p6}，重查 ${P6}，n = ${withReplacement.toFixed(1)}；六位小数算 ${rounded.toFixed(1)}`);
  // 对两位有效数字的输入有多敏感：400 万、140 万各改半个末位
  const sens: number[] = [];
  for (const a of [3.95e6, 4.05e6])
    for (const b of [1.35e6, 1.45e6]) {
      const Q = (countedBlack + b) / (counted + a);
      sens.push((Q * (1 - Q)) / (p - Q) ** 2);
    }
  log.push(`p3 输入各差半个末位时 n 在 ${Math.min(...sens).toFixed(0)} 到 ${Math.max(...sens).toFixed(0)} 之间`);
  return withReplacement / 1000;
}

// ---- p4：出生人数按 e^{0.03t} 涨，寿命是期望 38 的指数分布，今年死者的平均年龄 ----
// 今年死时 a 岁的人生在 a 年前，人数正比于 e^{−0.03a}·(1/38)e^{−a/38}。
// 先数值积分；再逐个造人：随机的出生时刻（密度 ∝ e^{0.03t}）加随机的寿命，挑死在同一个窗口里的，平均他们的年龄。

function p4Integral(growth: number): number {
  const f = (a: number): number => Math.exp(-growth * a) * Math.exp(-a / 38) / 38;
  let num = 0;
  let den = 0;
  const top = 2000;
  const n = 400_000;
  const h = top / n;
  for (let i = 0; i <= n; i++) {
    const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
    num += w * i * h * f(i * h);
    den += w * f(i * h);
  }
  return num / den;
}

function p4Simulate(growth: number, people: number): number {
  const u = rng(20261230);
  let sum = 0;
  let count = 0;
  for (let i = 0; i < people; i++) {
    const birth = Math.log(1 - u()) / growth; // 0 时以前出生，密度 ∝ e^{growth·t}
    const life = -38 * Math.log(1 - u());
    const death = birth + life;
    if (death > -10 && death <= 0) {
      sum += life;
      count++;
    }
  }
  return sum / count;
}

export const verification: Verification = {
  lesson: 'math.statistics.selection-bias',
  notes: {
    p1:
      '23 次飞行按冷热编号，枚举全部 C(23,7) = 245157 个 7 元子集，数含有最冷四次的 969 个，245157/969 = 253；' +
      '再用「四次依次落进 7 个位置」(23·22·21·20)/(7·6·5·4) 核对。没出事的都不低于 66 度，所以最冷的四次就是 53、57、58、63。',
    p2: '逐条照平均数算名单：真的每年 100 人；假的是人数除以「多少人里错一个」。五个选项各用算出的占比判。',
    p3:
      '有放回的均方误差 P(1−P)/n 等于普查比例的误差平方，解出 n；不放回的式子、中间留六位小数的算法各算一遍，三个数都舍入成 8.2 千。',
    p4:
      '死亡年龄的密度正比于 e^{−0.03a}·e^{−a/38}/38，辛普森法积分求平均；再随机造 400 万人（出生时刻按 e^{0.03t}，寿命指数），挑死在同一个十年里的算平均年龄。增长率取接近 0 时回到 38。',
  },
  compute() {
    const e = p1Enumerate();
    if (e.all !== 245157 || e.all % e.fav !== 0) throw new Error(`p1 枚举 ${e.fav}/${e.all}`);
    near(p1Sequential(), e.all / e.fav, 1e-12, 'p1 两种算法');
    log.push(`p1 = ${e.fav}/${e.all} = 1/${e.all / e.fav}`);

    const p2v = p2();
    const p3v = p3();

    const p4v = p4Integral(0.03);
    near(p4Integral(1e-9), 38, 1e-6, 'p4 不增长时');
    const sim = p4Simulate(0.03, 4_000_000);
    near(sim, p4v, 0.01, 'p4 模拟');
    log.push(`p4 积分 ${p4v.toFixed(5)}，模拟 ${sim.toFixed(3)}`);

    for (const line of log) console.log(`    ${line}`);
    return {
      p1: { type: 'number', value: Math.round(e.all / e.fav) },
      p2: { type: 'choice', value: p2v },
      p3: { type: 'number', value: p3v },
      p4: { type: 'number', value: p4v },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
