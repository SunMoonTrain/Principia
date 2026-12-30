// 独立验算 math.statistics.multiple-comparisons 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// p1 逐只加；p2 五个主意各写出准确的概率，再按题面模拟一遍，另查各处彼此牵扯时；p3 自己积正态分布，另用两个泊松分布逐项加核对；p4 二项分布逐项加，另用递推核对。
// 单独运行：npx tsx tools/verify/math.statistics.multiple-comparisons.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const density = (z: number): number => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** 标准正态分布的分布函数：从 0 积到 |x|，辛普森公式。 */
function Phi(x: number): number {
  const a = Math.abs(x);
  const m = 2000;
  const h = a / m;
  let s = density(0) + density(a);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * density(i * h);
  const half = (s * h) / 3;
  return x >= 0 ? 0.5 + half : 0.5 - half;
}

const LF: number[] = [0];
for (let i = 1; i <= 2000; i++) LF.push(LF[i - 1] + Math.log(i));
const binom = (n: number, p: number, k: number): number =>
  Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));
const poisson = (mean: number, k: number): number => Math.exp(k * Math.log(mean) - mean - LF[k]);

/** 固定种子的随机数（mulberry32），每次跑结果一样。 */
function makeRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** p2：照每个主意的字面做一次，返回这一次报了几处（100 处其实都没有事）。 */
const ideas: ((now: number[], last: number[]) => number)[] = [
  (now) => [...now].sort((x, y) => x - y).slice(0, 50).filter((p) => p <= 0.001).length,
  (now, last) =>
    last
      .map((p, i) => ({ p, i }))
      .sort((x, y) => x.p - y.p)
      .slice(0, 50)
      .filter(({ i }) => now[i] <= 0.001).length,
  (now) => Math.min(1, now.filter((p) => p <= 0.001).length),
  (now) => {
    let reported = 0;
    while (reported < 100 && now[reported] <= 0.05) reported++;
    return reported;
  },
  (now) => now.filter((p, i) => p <= (i === 0 ? 0.04 : 0.01 / 99)).length,
];

export const verification: Verification = {
  lesson: 'math.statistics.multiple-comparisons',
  notes: {
    p1: '一只场场猜中的机会 1/256；一只一只加，「一只也没有」的机会第一次降到一半以下是 178 只（177 只时还有 50.02%）',
    p2: '不管怎样牵扯都要压得住，所以有一种牵扯超过 5% 就算不行。各处独立时，五个主意的准确概率：A、C 都是 1−0.999^100=9.5%，B 是 1−0.999^50=4.9%，D 正好 5%（至少冤枉一处，等于第 1 处过线），E 是 1−0.96×(1−0.01/99)^99=4.96%；再照每个主意的字面模拟 20 万次，逐个对得上。B、E 另算各处机会之和（不靠独立的上界），D 的机会只和第 1 处有关；又让每十处共用一个 p 值再模拟一遍，三个都没有超过 5%',
    p3: '两组期望 804/6、1016/6，方差取期望之和，界线 −2.5；标准化后舍到两位正好是题面给的 2.17，照题面的 Φ 得 1.5%、0.99 种；用自己积的 Φ 是 1.49%、0.98 种，两个泊松分布逐项加（不用正态近似）照一位小数写也一样',
    p4: '期望 26×0.2；至少 4 处用二项分布从 4 加到 26，另用逐处递推的分布核对，0.793；「恰好 4 处」0.21、「多于 4 处」0.58、报告里的 0.7 都会判错；第三个数是 0.2 连乘五次，以万分之一为单位，填 0.00032 或 32 会判错',
  },
  compute() {
    // ---- p1 ----
    let none = 1;
    let animals = 0;
    while (1 - none <= 0.5) {
      none *= 1 - 1 / 2 ** 8;
      animals++;
    }

    // ---- p2 ----
    const exact = [
      1 - 0.999 ** 100,
      1 - 0.999 ** 50,
      1 - 0.999 ** 100,
      0.05,
      1 - 0.96 * (1 - 0.01 / 99) ** 99,
    ];
    const random = makeRandom(20261230);
    const trials = 200_000;
    const hit = ideas.map(() => 0);
    const now = new Array<number>(100).fill(0);
    const last = new Array<number>(100).fill(0);
    for (let t = 0; t < trials; t++) {
      for (let i = 0; i < 100; i++) {
        now[i] = random();
        last[i] = random();
      }
      // 排序最慢：只有今年真有一处过了 0.001，A、B 才可能报
      const any = now.some((p) => p <= 0.001);
      ideas.forEach((idea, k) => {
        if ((k <= 1 && !any) || idea(now, last) === 0) return;
        hit[k]++;
      });
    }
    exact.forEach((p, k) => {
      const seen = hit[k] / trials;
      if (Math.abs(seen - p) > 4 * Math.sqrt((p * (1 - p)) / trials)) throw new Error(`p2：第 ${k + 1} 个主意模拟得 ${seen}，算式得 ${p}`);
    });
    // 不靠独立的上界：直接查的几处，机会相加；D 要冤枉人，第 1 处非过线不可。A、C 直接相加是 10%，独立时真的超过 5%，已经够否掉
    const anyDependence = [100 * 0.001, 50 * 0.001, 100 * 0.001, 0.05, 0.04 + 0.01];
    const good = exact.flatMap((p, k) => (p <= 0.05 && anyDependence[k] <= 0.05 + 1e-12 ? [k + 1] : []));
    // 每十处共用一个 p 值（量在同一批人身上，彼此牵扯），选中的几个仍要压得住
    const tied = good.map(() => 0);
    for (let t = 0; t < trials; t++) {
      for (let i = 0; i < 100; i++) {
        now[i] = i % 10 ? now[i - 1] : random();
        last[i] = i % 10 ? last[i - 1] : random();
      }
      const any = now.some((p) => p <= 0.001);
      good.forEach((k, j) => {
        if ((k > 2 || any) && ideas[k - 1](now, last) > 0) tied[j]++;
      });
    }
    good.forEach((k, j) => {
      if (tied[j] / trials > 0.05 + 4 * Math.sqrt(0.0475 / trials)) throw new Error(`p2：各处牵扯时第 ${k} 个主意得 ${tied[j] / trials}`);
    });

    // ---- p3 ----
    if (Math.abs(Phi(2.17) - 0.985) > 5e-4) throw new Error('题面的 Φ(2.17) 不对');
    const [treated, control] = [804 / 6, 1016 / 6];
    const z = (2.5 + control - treated) / Math.sqrt(control + treated);
    if (z.toFixed(2) !== '2.17') throw new Error(`p3：离期望 ${z} 个标准差，和题面给的 Φ 对不上`);
    const chance = 1 - 0.985;
    const byPhi = 1 - Phi(z);
    let pairs = 0;
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) pairs++;
    let byPoisson = 0;
    for (let c = 0; c <= 500; c++) for (let t = c + 3; t <= 500; t++) byPoisson += poisson(control, c) * poisson(treated, t);
    for (const p of [chance, byPhi, byPoisson]) {
      if ((100 * p).toFixed(1) !== '1.5' || (pairs * p).toFixed(1) !== '1.0') throw new Error(`p3：换一种算法得 ${p}`);
    }

    // ---- p4 ----
    let atLeast4 = 0;
    for (let k = 4; k <= 26; k++) atLeast4 += binom(26, 0.2, k);
    let dist = [1];
    for (let i = 0; i < 26; i++) {
      const next = new Array<number>(dist.length + 1).fill(0);
      dist.forEach((q, k) => {
        next[k] += 0.8 * q;
        next[k + 1] += 0.2 * q;
      });
      dist = next;
    }
    const again = 1 - dist[0] - dist[1] - dist[2] - dist[3];
    if (Math.abs(again - atLeast4) > 1e-10) throw new Error('p4：两种算法对不上');
    // 第（3）问：照他的办法连乘五个 0.2；另用整数算：一万除以 5 的 5 次方
    let product = 1;
    for (let i = 0; i < 5; i++) product *= 0.2;
    const perTenThousand = 10_000 * product;
    if (Math.abs(perTenThousand - 10_000 / 3125) > 1e-9) throw new Error('p4：第三个数两种算法对不上');
    if (!(product < 0.0016) || dist.some((q, k) => k !== 5 && q >= dist[5])) throw new Error('p4：5 处不是更可疑，或者不是最常见的处数');

    // ---- 照题面位数填要判对，常见的错答案要判错 ----
    const right = (x: number, a: number, abs: number): boolean => Math.abs(x - a) <= Math.max(abs, 1e-3 * Math.abs(a));
    if (!right(1.5, 100 * chance, 0.051) || !right(1, pairs * chance, 0.051)) throw new Error('p3：照题面位数填会判错');
    // 有次序地取两个（132 种）、一个星座一个星座地看（12 种）、界线错取成 3
    if (right(2, pairs * chance, 0.051) || right(0.2, pairs * chance, 0.051) || right(1.4, 100 * chance, 0.051)) throw new Error('p3：错答案会判对');
    if (!right(5.2, 5.2, 0.01) || !right(0.79, atLeast4, 0.01)) throw new Error('p4：照题面位数填会判错');
    const [five, wrongUnits] = [3.2, [0.00032, 0.032, 32]];
    if (!right(five, perTenThousand, 0.01) || wrongUnits.some((x) => right(x, perTenThousand, 0.01))) throw new Error('p4：第三个数的单位分不开');
    const exactly4 = binom(26, 0.2, 4);
    for (const wrong of [exactly4, atLeast4 - exactly4, 0.7, 0.21, 0.58]) if (right(wrong, atLeast4, 0.01)) throw new Error(`p4：错答案 ${wrong} 会判对`);

    return {
      p1: { type: 'number', value: animals },
      p2: { type: 'choice', value: good },
      p3: { type: 'tuple', value: [100 * chance, pairs * chance] },
      p4: { type: 'tuple', value: [26 * 0.2, atLeast4, perTenThousand] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
