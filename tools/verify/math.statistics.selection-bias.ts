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

// ---- p2：每一万人写错几个，才让名单里八成是假的 ----
// 一个一个试：每一万人写错 k 个时，逐批（一万人一批，共一百批）数出名单上的真、假，找出假的正好占八成的 k。

function p2Scan(): number {
  const found: number[] = [];
  for (let k = 0; k <= 200; k++) {
    const real = 100;
    let listed = real;
    for (let batch = 0; batch < 100; batch++) listed += k;
    // 去掉写错的，记录少掉 (listed − real)/listed；用整数比较，不用浮点
    if (10 * (listed - real) === 8 * listed) found.push(k);
  }
  if (found.length !== 1) throw new Error(`p2 有 ${found.length} 个解`);
  return found[0]!;
}

/** 另一种算法：看见的分布 = 真的分布 × 被看见的机会，由贝叶斯公式解出写错的机会。 */
function p2Bayes(): number {
  const share110 = 100 / 1_000_000; // 每年新满 110 的和新满 90 的人数之比
  // share110·1 / (share110·1 + 1·w) = 0.2
  const w = (share110 * (1 - 0.2)) / 0.2;
  return w * 10_000;
}

// ---- p3：旱前旱后的地雀 ----
// 旱前 N(9.4, 1.08)，活下来的机会正比于 e^{cx}。在格点上把密度乘 e^{cx}，二分找出使平均厚 0.58 的 c，再求相差 3 毫米的机会之比。

function p3Shift(c: number): number {
  const mean = 9.4;
  const variance = 1.08;
  let num = 0;
  let den = 0;
  for (let i = -8000; i <= 8000; i++) {
    const x = mean + i / 1000;
    const d = Math.exp(-((x - mean) ** 2) / (2 * variance) + c * (x - mean));
    num += (x - mean) * d;
    den += d;
  }
  return num / den;
}

function p3Bisect(): number {
  let lo = 0;
  let hi = 2;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (p3Shift(mid) < 0.58) lo = mid;
    else hi = mid;
  }
  return Math.exp(((lo + hi) / 2) * (11.5 - 8.5));
}

/** 另一种算法：逐只撒鸟，照 e^{cx} 决定死活，看活下来的平均厚了多少；c 取二分的结果时应当是 0.58。 */
function p3Simulate(ratio: number, birds: number): number {
  const c = Math.log(ratio) / 3;
  const u = rng(1977);
  const top = 9.4 + 7 * Math.sqrt(1.08); // 几乎不会超过，机会在这里取 1
  let sum = 0;
  let count = 0;
  for (let i = 0; i < birds; i++) {
    const x = 9.4 + Math.sqrt(1.08) * Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
    if (u() < Math.exp(c * (x - top))) {
      sum += x;
      count++;
    }
  }
  return sum / count - 9.4;
}

/** 题面的 0.58、1.08 由每毫米一档的记录算出：旱前 751 只，活下来 90 只。 */
function p3Table(): void {
  const before = [21, 34, 186, 294, 186, 30];
  const after = [1, 2, 10, 25, 43, 9];
  const mid = [6.5, 7.5, 8.5, 9.5, 10.5, 11.5];
  const stat = (n: number[]): { total: number; mean: number; variance: number } => {
    const total = n.reduce((s, v) => s + v, 0);
    const mean = n.reduce((s, v, i) => s + v * mid[i]!, 0) / total;
    return { total, mean, variance: n.reduce((s, v, i) => s + v * (mid[i]! - mean) ** 2, 0) / total };
  };
  const b = stat(before);
  const a = stat(after);
  if (b.total !== 751 || a.total !== 90) throw new Error('p3 只数对不上');
  near(a.mean - b.mean, 0.58, 0.01, 'p3 平均差');
  near(b.variance, 1.08, 0.01, 'p3 方差');
  const actual = after[5]! / before[5]! / (after[2]! / before[2]!);
  log.push(
    `p3 记录：旱前平均 ${b.mean.toFixed(3)}、方差 ${b.variance.toFixed(3)}，活下来平均 ${a.mean.toFixed(3)}、方差 ${a.variance.toFixed(3)}；最厚一档和 8 毫米一档的存活率之比 ${actual.toFixed(2)}`,
  );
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
    p2:
      '每一万人写错的个数从 0 试到 200，整数比较，只有 4 使假的正好占八成；再由「真的分布乘被看见的机会」解出写错的机会，乘一万。',
    p3:
      '格点上把 N(9.4, 1.08) 的密度乘 e^{cx}，二分找出平均厚 0.58 的 c，求相差 3 毫米的机会之比；再撒 3000 万只鸟照这个 c 定死活，活下来的平均厚约 0.58。题面的 0.58、1.08 另由旱前 751 只、旱后 90 只的分档记录核对。',
    p4:
      '死亡年龄的密度正比于 e^{−0.03a}·e^{−a/38}/38，辛普森法积分求平均；再随机造 400 万人（出生时刻按 e^{0.03t}，寿命指数），挑死在同一个十年里的算平均年龄。增长率取接近 0 时回到 38。',
  },
  compute() {
    const e = p1Enumerate();
    if (e.all !== 245157 || e.all % e.fav !== 0) throw new Error(`p1 枚举 ${e.fav}/${e.all}`);
    near(p1Sequential(), e.all / e.fav, 1e-12, 'p1 两种算法');
    log.push(`p1 = ${e.fav}/${e.all} = 1/${e.all / e.fav}`);

    const p2v = p2Scan();
    near(p2Bayes(), p2v, 1e-9, 'p2 两种算法');
    log.push(`p2 每一万人写错 ${p2v} 个`);

    p3Table();
    const p3v = p3Bisect();
    const moved = p3Simulate(p3v, 30_000_000);
    near(moved, 0.58, 0.02, 'p3 模拟');
    log.push(`p3 之比 ${p3v.toFixed(5)}，模拟里平均厚了 ${moved.toFixed(3)}`);

    const p4v = p4Integral(0.03);
    near(p4Integral(1e-9), 38, 1e-6, 'p4 不增长时');
    const sim = p4Simulate(0.03, 4_000_000);
    near(sim, p4v, 0.01, 'p4 模拟');
    log.push(`p4 积分 ${p4v.toFixed(5)}，模拟 ${sim.toFixed(3)}`);

    for (const line of log) console.log(`    ${line}`);
    return {
      p1: { type: 'number', value: Math.round(e.all / e.fav) },
      p2: { type: 'number', value: p2v },
      p3: { type: 'number', value: p3v },
      p4: { type: 'number', value: p4v },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
