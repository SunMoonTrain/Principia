// 独立验算 math.statistics.estimators 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：在一个只数定总数的小世界里照题意走一遍，反推总数；第二年的平均另由二项分布求和核对。第 2 题：五种改法各取几个 N，把全部取法数一遍，用整数算平均，再按最大号分类加权算一遍。
// 第 3 题：不用线性近似，直接对二项分布求和，得 B·n/X 的方差，核对线性近似；正态尾巴自己积分。第 4 题：由二项分布的概率直接求和。
// 单独运行：npx tsx tools/verify/math.statistics.estimators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 二项分布 B(n, p) 在 [np − w·sd, np + w·sd] 里的取值和概率：从众数往两边递推，再归一。 */
function binomialWindow(n: number, p: number, w = 12): { k: number; q: number }[] {
  const mode = Math.floor((n + 1) * p);
  const sd = Math.sqrt(n * p * (1 - p));
  const lo = Math.max(0, Math.floor(n * p - w * sd));
  const hi = Math.min(n, Math.ceil(n * p + w * sd));
  const out: { k: number; q: number }[] = [{ k: mode, q: 1 }];
  let q = 1;
  for (let k = mode; k < hi; k++) {
    q *= ((n - k) / (k + 1)) * (p / (1 - p));
    out.push({ k: k + 1, q });
  }
  q = 1;
  for (let k = mode; k > lo; k--) {
    q *= (k / (n - k + 1)) * ((1 - p) / p);
    out.push({ k: k - 1, q });
  }
  const total = out.reduce((s, a) => s + a.q, 0);
  return out.map((a) => ({ k: a.k, q: a.q / total }));
}

/** 1 − Φ(z)：辛普森法积分到 z + 12。 */
function upperTail(z: number): number {
  const m = 20000;
  const h = 12 / m;
  const f = (x: number): number => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
  let s = f(z) + f(z + 12);
  for (let i = 1; i < m; i++) s += (i % 2 === 1 ? 4 : 2) * f(z + i * h);
  return (s * h) / 3;
}

/** 从 labels 里取 4 个，全部取法等可能；返回最大号的总和与取法数（整数）。 */
function sumOfMax(labels: number[]): { sum: number; count: number } {
  let sum = 0;
  let count = 0;
  const L = labels.length;
  for (let a = 0; a < L; a++)
    for (let b = a + 1; b < L; b++)
      for (let c = b + 1; c < L; c++)
        for (let d = c + 1; d < L; d++) {
          sum += Math.max(labels[a], labels[b], labels[c], labels[d]);
          count++;
        }
  return { sum, count };
}

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1);
const judgedRight = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.statistics.estimators',
  notes: {
    p1: '寄回 600 个环：估计值 = 5000÷(600/500 万)；一半没寄，打下的带环鸭子是 1200 只，真正的只数 = 5000÷(1200/500 万)。估多了。第二年 5 万只、寄回仍是一半：比例还是 12%，再对二项(50000, 0.12) 求 5 万×500 万÷X 的期望，得 4167.28，取整一样。以为套得多就准、第三空填 2083 的判错',
    p2: '五种改法各取 N=8、12、16、20，数全部取法，用整数比较 5·(最大号之和) 和 4·(N+1)·(取法数)；四个 N 都是 B、C 报得比 N 少，D 正好相等，A、E 多。N=100 时五个平均是 1350、75、49.806、100、199.75，两种算法一致',
    p3: 'B~二项(N,p)、X~二项(n,p) 独立，B·n/X 的方差由 X 的分布直接求和，得 10.7553 万，和线性近似的 10.7549 万只差十万分之四；尾巴自己积分，再和题面给的三个值核对；漏掉全国那一项得 4.81、66 万倍，漏掉 1−p 得 4.57、20 万倍，都判错',
    p4: 'P(是)=1/2+p/2；估计值的方差由二项(1000, 0.62) 直接求和；直接问的人数 = p(1−p)/标准误差²。忘了乘 2 的 1.53、把 620 当成作弊的 62% 都判错',
  },
  compute() {
    // ---- p1 ----
    const ringed = 5000;
    const shot = 5_000_000;
    const returned = 600;
    const lincoln = ringed / (returned / shot) / 1e4;
    const truth = ringed / ((returned * 2) / shot) / 1e4;
    // 倒过来核：真有这么多鸭子时，打下 500 万只里带环的正好 1200 只，寄回一半
    if (Math.abs((ringed / (truth * 1e4)) * shot * 0.5 - returned) > 1e-6) throw new Error('p1：倒推对不上');
    if (!(lincoln > truth)) throw new Error('p1：方向不对');
    if (!judgedRight(4167, lincoln, 1) || !judgedRight(2083, truth, 1)) throw new Error('p1：照题面取整会判错');
    if (judgedRight(Math.round(truth), lincoln, 0.5) || judgedRight(lincoln * 2, truth, 0.5)) throw new Error('p1：错答案会判对');

    const ringed2 = 50_000;
    const back2 = (ringed2 * ((returned * 2) / ringed)) / 2;
    const second = ringed2 / (back2 / shot) / 1e4;
    let mean2 = 0;
    for (const { k, q } of binomialWindow(ringed2, back2 / ringed2)) mean2 += (q * ringed2 * shot) / k / 1e4;
    if (Math.round(mean2) !== 4167 || Math.round(second) !== 4167) throw new Error(`p1：第二年的平均 ${mean2}`);
    if (judgedRight(2083, second, 1)) throw new Error('p1：以为套得多就准会判对');

    // ---- p2 ----
    const schemes: ((N: number) => number[])[] = [
      (N) => range(N).map((x) => 1000 + x),
      (N) => range((3 * N) / 4),
      (N) => [...range(N / 2), ...range(N / 2)],
      (N) => {
        // 打乱：第 i 辆出厂的发到 perm[i]。缴获的是「车」，看见的是号码
        const g = range(N);
        for (let i = N - 1, s = 7; i > 0; i--) {
          s = (s * 48271) % 2147483647;
          const j = s % (i + 1);
          [g[i], g[j]] = [g[j], g[i]];
        }
        return g;
      },
      (N) => range(N).map((x) => 2 * x - 1),
    ];
    const chosen: number[] = [];
    schemes.forEach((make, i) => {
      const sign = [8, 12, 16, 20].map((N) => {
        const { sum, count } = sumOfMax(make(N));
        return Math.sign(5 * sum - 4 * (N + 1) * count); // 平均报的数和 N 比
      });
      if (sign.some((x) => x !== sign[0])) throw new Error(`p2：第 ${i + 1} 项随 N 变`);
      if (sign[0] < 0) chosen.push(i + 1);
    });
    // 解答里 N=100 的表：全部取法数一遍，再把号码排好、按最大的一个分类加权算一遍
    const table = [1350, 75, 49.8061543, 100, 199.75];
    schemes.forEach((make, i) => {
      const labels = make(100);
      const { sum, count } = sumOfMax(labels);
      const brute = (1.25 * sum) / count - 1;
      const sorted = [...labels].sort((x, y) => x - y);
      let s = 0;
      let c = 0;
      for (let j = 3; j < sorted.length; j++) {
        const w = (j * (j - 1) * (j - 2)) / 6;
        s += w * sorted[j];
        c += w;
      }
      if (c !== count || Math.abs((1.25 * s) / c - 1 - brute) > 1e-9 || Math.abs(brute - table[i]) > 1e-6) throw new Error(`p2：N=100 第 ${i + 1} 项 ${brute}`);
    });

    // ---- p3 ----
    const n = 2037615;
    const birthsPerYear = 215599 / 3;
    const nation = 1e6;
    const p = birthsPerYear / n;
    const Nhat = nation / p;
    if (Math.round(Nhat) !== 28352845) throw new Error(`p3：拉普拉斯的总数对不上 ${Nhat}`);
    let inv1 = 0;
    let inv2 = 0;
    for (const { k, q } of binomialWindow(n, p)) {
      inv1 += q / k;
      inv2 += q / (k * k);
    }
    const EB = nation;
    const EB2 = nation * nation + nation * (1 - p); // N·p=10^6，方差 N·p·(1−p)
    const seExact = n * Math.sqrt(EB2 * inv2 - (EB * inv1) ** 2);
    // 题目的标准答案按线性近似：log B − log X 的方差是两边各自的「方差除以期望的平方」相加
    const relVar = (count: number): number => (count * (1 - p)) / count ** 2;
    const se = Nhat * Math.sqrt(relVar(nation) + relVar(birthsPerYear));
    if (Math.abs(se / seExact - 1) > 1e-4) throw new Error(`p3：线性近似 ${se} 和精确的 ${seExact} 差得多`);
    const z = 5e5 / se;
    const odds = (t: number): number => (1 - 2 * t) / (2 * t) / 1e4;
    const given: [number, number][] = [[4.57, 2.44e-6], [4.65, 1.66e-6], [4.81, 7.55e-7]];
    for (const [zz, t] of given) if (Math.abs(upperTail(zz) / t - 1) > 0.005) throw new Error(`p3：题面的尾巴 ${zz} 不对：${upperTail(zz)}`);
    if (z.toFixed(2) !== '4.65') throw new Error(`p3：z=${z}`);
    const oddsTable = odds(1.66e-6);
    const oddsDirect = odds(upperTail(z));
    if (Math.round(oddsTable) !== Math.round(oddsDirect)) throw new Error(`p3：查表 ${oddsTable}、直接积分 ${oddsDirect} 取整后不同`);
    // 照题面的位数、照查表填的数，都要在容差（rel 0.01）以内；漏算一项的要在容差以外
    if (!judgedRight(10.75, se / 1e4, 1e-9, 0.01) || !judgedRight(30, oddsDirect, 1e-9, 0.01) || !judgedRight(oddsTable, oddsDirect, 1e-9, 0.01)) throw new Error('p3：照题面填会判错');
    for (const wrong of [Nhat * Math.sqrt(relVar(birthsPerYear)), Nhat * Math.sqrt(1 / nation + 1 / birthsPerYear)]) if (judgedRight(wrong / 1e4, se / 1e4, 1e-9, 0.01)) throw new Error('p3：漏算一项会判对');
    for (const t of [2.44e-6, 7.55e-7]) if (judgedRight(odds(t), oddsTable, 0.5)) throw new Error('p3：错的尾巴会判对');

    // ---- p4 ----
    const yes = 0.62;
    const guilty = 2 * yes - 1;
    let m1 = 0;
    let m2 = 0;
    for (const { k, q } of binomialWindow(1000, yes, 30)) {
      const est = (2 * k) / 1000 - 1;
      m1 += q * est;
      m2 += q * est * est;
    }
    if (Math.abs(m1 - guilty) > 1e-9) throw new Error('p4：不是不偏的');
    const se4 = Math.sqrt(m2 - m1 * m1);
    const direct = (guilty * (1 - guilty)) / (se4 * se4);
    if (judgedRight((100 * se4) / 2, 100 * se4, 0.005)) throw new Error('p4：忘了乘 2 会判对');

    if (!judgedRight(3.07, 100 * se4, 1e-9, 0.005) || !judgedRight(194, direct, 1e-9, 0.005)) throw new Error('p4：照题面填会判错');
    if (judgedRight(500, direct, 1e-9, 0.005)) throw new Error('p4：猜 500 会判对');
    // 解答末尾的反转：反面一律答「不是」，答「是」的机会是 0.12，估计值是比例的两倍
    let v = 0;
    for (const { k, q } of binomialWindow(1000, guilty / 2, 30)) v += q * ((2 * k) / 1000 - guilty) ** 2;
    if ((100 * Math.sqrt(v)).toFixed(2) !== '2.06' || Math.round((guilty * (1 - guilty)) / v) !== 432) throw new Error('p4：反转的两个数不对');
    return {
      p1: { type: 'tuple', value: [lincoln, truth, second] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [se / 1e4, oddsDirect] },
      p4: { type: 'tuple', value: [100 * guilty, 100 * se4, direct] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
