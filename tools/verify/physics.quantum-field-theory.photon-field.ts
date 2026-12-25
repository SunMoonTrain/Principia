// 独立验算 physics.quantum-field-theory.photon-field 的 p1–p4（简单题、中等题）。
// 第 1 题不套「n+1」，也不用「份数正比于温度」：把一个模式的份数从 0 数起，照玻尔兹曼因子加权，向下的矩阵元 √(N+1) 直接平方相加，第一空再往低频外推；第 2 题逐个情形数光子往哪边走，用贝叶斯公式算右边的平均；
// 第 3 题在两个偏振模式的福克空间里作用 a_H† b_H + a_V† b_V，再从末态随手拿一个光子；第 4 题逐个数门里有几个光子、几个往左几个往右，不用平方的捷径。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.photon-field.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/** 四壁温度 T 时，往这个模式里放一份的速率是空模式的几倍：份数 N 的概率正比于 e^{−N hν/kT}，每种份数的速率正比于 (√(N+1))²。 */
function emissionFactor(x: number): number {
  let weight = 0;
  let rate = 0;
  for (let N = 0; N * x < 60; N++) {
    const w = Math.exp(-N * x);
    weight += w;
    rate += w * Math.sqrt(N + 1) ** 2;
  }
  return rate / weight;
}

/**
 * 寿命在 300 K 时是算出来的三分之一，换到 77 K 时是几倍。多出来的速率全由频率换成温度是 theta 的光子给（逐份求和，不取近似）。
 * theta 远小于 77 K 才是题面的情形，所以取两个 theta 往 0 外推。
 */
function lifetimeInShield(theta: number): number {
  const extraHot = 3 - 1;
  const ratio = (emissionFactor(theta / 77) - 1) / (emissionFactor(theta / 300) - 1);
  return 1 / (1 + extraHot * ratio);
}

/** 二项概率：n 个里正好 k 个往左，每个往左的机会是 p。 */
function binomial(n: number, k: number, p: number): number {
  let c = 1;
  for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1);
  return c * p ** k * (1 - p) ** (n - k);
}

/** 泊松概率表，平均 mean 个。 */
function poisson(mean: number, top: number): number[] {
  const out = [Math.exp(-mean)];
  for (let n = 1; n <= top; n++) out.push((out[n - 1]! * mean) / n);
  return out;
}

/** 脉冲里光子数的分布给定，左边读到 left 个时，右边平均几个。 */
function rightMean(distribution: number[], left: number): number {
  let seen = 0;
  let sum = 0;
  distribution.forEach((pn, n) => {
    if (n < left) return;
    const w = pn * binomial(n, left, 0.5);
    seen += w;
    sum += w * (n - left);
  });
  return sum / seen;
}

/** 照来 n 个水平光子，原子对两种偏振一样爱放：返回多出来的是水平的概率、从 n+1 个里随手拿一个是水平的概率。 */
function amplify(n: number): { extra: number; picked: number } {
  // 末态 |n+1,0⟩ 的振幅 √(n+1)，末态 |n,1⟩ 的振幅 √1；两个末态正交，概率分别平方
  const h = Math.sqrt(n + 1) ** 2;
  const v = Math.sqrt(1) ** 2;
  return { extra: h / (h + v), picked: (h * 1 + v * (n / (n + 1))) / (h + v) };
}

/** 每扇门里的光子是 1 + 泊松（平均 x），各自一半往左一半往右，每个被记到的机会是 eta：左边响、两边都响的概率。 */
function gate(x: number, eta: number): { single: number; both: number } {
  let single = 0;
  let both = 0;
  poisson(x, 40).forEach((pn, extra) => {
    const n = 1 + extra;
    for (let left = 0; left <= n; left++) {
      const w = pn * binomial(n, left, 0.5);
      const l = 1 - (1 - eta) ** left;
      const r = 1 - (1 - eta) ** (n - left);
      single += w * l;
      both += w * l * r;
    }
  });
  return { single, both };
}

/** 给定混进来的平均个数 x，先把记到的机会调到每扇门左边响 5/8800 次，再算 5 小时里两边都响几次。 */
function coincidences(x: number): number {
  const eta = bisectN((e) => gate(x, e).single - 5 / 8800, 1e-9, 0.5);
  return gate(x, eta).both * 8800 * 5 * 3600;
}

/** 探测效率很低的极限：逐个数往左、往右几个，返回 ⟨左×右⟩ / (⟨左⟩⟨右⟩)。 */
function weakRatio(x: number): number {
  let left = 0;
  let right = 0;
  let pairs = 0;
  poisson(x, 40).forEach((pn, extra) => {
    const n = 1 + extra;
    for (let l = 0; l <= n; l++) {
      const w = pn * binomial(n, l, 0.5);
      left += w * l;
      right += w * (n - l);
      pairs += w * l * (n - l);
    }
  });
  return pairs / (left * right);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.photon-field',
  notes: {
    p1: '第一空：对份数求和，频率往 0 外推，得 0.66079。第二空 77 K 时 2.92235；第三空对温度二分，得 6.98804 K。照题面填 0.66、2.92、6.99 判对。常见的错：把多出来的当成 3 倍而不是 2 倍，得 0.565；第二空漏掉自发得 1.92；第三空用高温近似 kT/hν 得 0.32 K 上下，都判错。解答里说的「约七成」也核过：每条路都像 18p 到 18s 那样时是 0.696。',
    p2: '枚举总数、再枚举往左几个：泊松的 4 个，右边平均仍是 2，左边读几都一样；正好 4 个的，右边是 1。',
    p3: '矩阵元平方 2 比 1：2/3；再从两个里随手拿一个，5/6；从 1 起逐个加 n，第一次到 0.99 的是 98。',
    p4: '（1）每扇门两边响的概率相乘的积（经典下限取光强不涨落）乘 1.584×10⁸ 扇门，51.136，取整 51。（2）逐个数门里的光子，各往左往右几个，效率取很低的极限，解出 x = 0.10163，照实际的效率（约 10⁻³）再算只差十万分之三，保留两位是 0.10；忽略平方项的粗算得 0.088，判错。照题面填 51、0.10 判对，（1）填 50 也在容差以外。',
  },
  compute() {
    // p1
    const theta = 4.7992e-11 * 6.72e11; // hν/k，单位开
    const cold = bisectN((T) => emissionFactor(theta / T) - 1.01, 2, 40);
    const shield = 2 * lifetimeInShield(0.05) - lifetimeInShield(0.1); // 误差按 theta 的一次方消掉
    agree(lifetimeInShield(theta), 0.696, 'p1：每条路都像 18p 到 18s 时，约七成', 2e-3);
    const p1 = [shield, emissionFactor(theta / 77), cold];

    // p2
    const p2 = [rightMean(poisson(4, 80), 3), rightMean([0, 0, 0, 0, 1], 3)].map((x) => {
      check(Math.abs(x - Math.round(x)) < 1e-9, 'p2：答案是整数');
      return Math.round(x);
    });
    for (let left = 0; left <= 8; left++) agree(rightMean(poisson(4, 80), left), 2, 'p2：相干态左右互不相干', 1e-9);

    // p3
    let least = 1;
    while (amplify(least).extra < 0.99 - 1e-12) least++;
    const p3 = [amplify(1).extra, amplify(1).picked, least];

    // p4
    const gates = 8800 * 5 * 3600;
    const classical = (5 / 8800) * (5 / 8800) * gates;
    // 光强有涨落时只会更多：两档光强 1±s 各一半
    for (const s of [0.1, 0.5, 1]) check(((1 + s) ** 2 + (1 - s) ** 2) / 2 >= 1, 'p4：有涨落不会更少');
    const x = bisectN((m) => weakRatio(m) * classical - 9, 1e-6, 2);
    // 不取极限，用真的效率（每扇门 5/8800）再解一次，差在 10⁻⁴ 以内
    agree(bisectN((m) => coincidences(m) - 9, 1e-6, 2), x, 'p4：混进来的个数，有限的效率', 1e-4);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [classical, x] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
