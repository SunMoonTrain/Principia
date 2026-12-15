// 独立验算 math.probability.poisson-distribution 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.poisson-distribution.ts
// （另外打印：模拟核对、讲解里误差定理的数值核对、例 1、例 2、边界情况、图的几处说法、难题和思考题里用到的数）

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';

// ---- 分布列：都在对数里算，n 到几千也不溢出 ----

const LOGFACT: number[] = [0];
function logFact(k: number): number {
  for (let i = LOGFACT.length; i <= k; i++) LOGFACT.push(LOGFACT[i - 1] + Math.log(i));
  return LOGFACT[k];
}
/** 参数为 lam 的泊松分布取 k 的概率，直接照定义 e^{-λ}λ^k/k!。 */
function poi(lam: number, k: number): number {
  return Math.exp(-lam + k * Math.log(lam) - logFact(k));
}
/** B(n, p) 取 k 的概率，照二项分布的定义 C(n,k) p^k (1-p)^{n-k}。 */
function bin(n: number, p: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log1p(-p));
}
/** 两个分布列逐点之差的最大值（k 取 0 到 kmax）。 */
function maxPointDiff(f: (k: number) => number, g: (k: number) => number, kmax: number): { d: number; at: number } {
  let d = 0;
  let at = 0;
  for (let k = 0; k <= kmax; k++) {
    const x = Math.abs(f(k) - g(k));
    if (x > d) {
      d = x;
      at = k;
    }
  }
  return { d, at };
}
/**
 * 取值落在集合 S 里的概率之差，对所有 S 取最大：取 S = {k : f(k) > g(k)} 时最大，等于正的差之和
 * （也等于 ½Σ|f−g|，两个都是分布列时）。kmax 要取到两边的尾巴都可以不计。
 */
function maxSetDiff(f: (k: number) => number, g: (k: number) => number, kmax: number): number {
  let pos = 0;
  let neg = 0;
  for (let k = 0; k <= kmax; k++) {
    const x = f(k) - g(k);
    if (x > 0) pos += x;
    else neg -= x;
  }
  return Math.max(pos, neg);
}

// ---- 可复现的伪随机数（mulberry32） ----

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** 抽一个参数为 lam 的泊松随机数：数单位速率的指数间隔在 [0, lam] 里落了几个（不用本节的分布列）。 */
function samplePoisson(lam: number, u: () => number): number {
  let t = 0;
  let k = 0;
  for (;;) {
    t += -Math.log(1 - u());
    if (t > lam) return k;
    k++;
  }
}

// ---- p1：400 页，每页错字数服从同一个泊松分布，平均 0.5 个 ----

function p1(): number {
  // 平均 0.5 个 → λ = 0.5（泊松分布的期望是 λ，下面 p2 B 项用级数核过）；一页没有错字的概率 P(X=0)。
  // 每页没有错字是一次成功概率为 P(X=0) 的伯努利试验，各页独立，没有错字的页数 ~ B(400, P(X=0))，期望 400·P(X=0)。
  const lam = 0.5;
  return 400 * poi(lam, 0);
}
function p1Simulate(trials: number, seed: number): number {
  const u = rng(seed);
  let total = 0;
  for (let t = 0; t < trials; t++) {
    let zero = 0;
    for (let i = 0; i < 400; i++) if (samplePoisson(0.5, u) === 0) zero++;
    total += zero;
  }
  return total / trials;
}

// ---- p2：五个说法 ----

function seriesMoments(lam: number): { mean: number; variance: number; total: number } {
  let total = 0;
  let m1 = 0;
  let m2 = 0;
  for (let k = 0; k <= 400; k++) {
    const q = poi(lam, k);
    total += q;
    m1 += k * q;
    m2 += k * k * q;
  }
  return { mean: m1, variance: m2 - m1 * m1, total };
}
const NONINTEGER_LAMBDAS = [0.05, 0.3, 0.61, 0.999, 1.001, 1.5, 1.69, 2.7, 3.2, 4.99, 7.25, 10.5, 25.4];
function p2Judge(): { holds: boolean[]; why: string[] } {
  // A：B(10, 0.5) 和参数 5 的泊松分布逐点之差的最大值，是否 < 0.01
  const a = maxPointDiff((k) => bin(10, 0.5, k), (k) => poi(5, k), 60);
  // B：期望和方差相等：在一组 λ 上直接按级数算 E(X)、E(X²) − E(X)²
  const bLams = [0.2, 0.61, 1, 2.5, 7, 20];
  const bOk = bLams.every((l) => {
    const m = seriesMoments(l);
    return Math.abs(m.mean - m.variance) < 1e-9 && Math.abs(m.mean - l) < 1e-9;
  });
  // C：2X 取 1 的概率是 0，参数 2λ 的泊松分布取 1 的概率 2λe^{−2λ} > 0；在一组 λ 上都对不上就是错
  const cCounter = [0.3, 1, 2.5].map((l) => ({ l, p2x1: 0, poi1: poi(2 * l, 1) }));
  const cHolds = cCounter.every((c) => Math.abs(c.p2x1 - c.poi1) < 1e-12);
  // D：B(1000, 0.002) 和参数 2 的泊松分布逐点之差的最大值，是否 < 0.01（逐点算到 k = 1000，二项分布取不到更大的值）
  const d = maxPointDiff((k) => bin(1000, 0.002, k), (k) => poi(2, k), 1000);
  // E：一组不是整数的 λ，逐个找分布列的最大值所在、看是不是唯一的、是不是 ⌊λ⌋
  const eFails: string[] = [];
  for (const l of NONINTEGER_LAMBDAS) {
    const K = Math.ceil(l * 4 + 40);
    let best = 0;
    for (let k = 1; k <= K; k++) if (poi(l, k) > poi(l, best)) best = k;
    const unique = Array.from({ length: K + 1 }, (_v, k) => k).every((k) => k === best || poi(l, k) < poi(l, best));
    if (best !== Math.floor(l) || !unique) eFails.push(`λ=${l}`);
  }
  return {
    holds: [a.d < 0.01, bOk, cHolds, d.d < 0.01, eFails.length === 0],
    why: [
      `逐点之差最大 ${a.d.toFixed(4)}（在 k=${a.at}：${bin(10, 0.5, a.at).toFixed(4)} 对 ${poi(5, a.at).toFixed(4)}）`,
      `λ 取 ${bLams.join('、')}，级数算的期望、方差都等于 λ`,
      `反例：λ=1 时 P(2X=1)=0，参数 2 的泊松分布取 1 的概率 ${poi(2, 1).toFixed(4)}`,
      `逐点之差最大 ${d.d.toExponential(3)}（在 k=${d.at}）`,
      eFails.length ? `不成立：${eFails.join('、')}` : `λ 取 ${NONINTEGER_LAMBDAS.join('、')}，最大值都只在 ⌊λ⌋ 一处`,
    ],
  };
}

// ---- p3：平均每月 1.2 起，一个月不少于 3 起就被列入；12 个月独立，至少列入一次 ----

function p3Month(): number {
  const lam = 1.2;
  return 1 - (poi(lam, 0) + poi(lam, 1) + poi(lam, 2));
}
function p3(): number {
  return 1 - (1 - p3Month()) ** 12;
}
function p3Simulate(trials: number, seed: number): number {
  const u = rng(seed);
  let hit = 0;
  for (let t = 0; t < trials; t++) {
    let listed = false;
    for (let m = 0; m < 12; m++) if (samplePoisson(1.2, u) >= 3) listed = true;
    if (listed) hit++;
  }
  return hit / trials;
}

// ---- p4：E(X²) = 12，求 P(X = 3) ----

function p4Lambda(): number[] {
  // 不套 E(X²)=λ²+λ：直接按级数算 E(X²)，对 λ 求 E(X²) − 12 的零点
  return rootsOf((l) => (l <= 0 ? null : seriesMoments(l).variance + seriesMoments(l).mean ** 2 - 12), 0.01, 20, 2000);
}
function p4(): number {
  const ls = p4Lambda();
  if (ls.length !== 1) throw new Error(`p4 的 λ 不唯一：${ls}`);
  return poi(ls[0], 3);
}

export const verification: Verification = {
  lesson: 'math.probability.poisson-distribution',
  notes: {
    p1:
      '泊松分布的期望是 λ（p2 B 项用级数在几组 λ 上核过），所以 λ = 0.5；一页没有错字的概率 e^{-0.5}；各页独立，没有错字的页数 ~ B(400, e^{-0.5})，期望 400e^{-0.5}；' +
      '另用指数间隔抽泊松随机数（不用分布列）模拟 2 万部书稿核对。',
    p2:
      'A、D 逐点算两个分布列之差的最大值（D 算到 k = 1000）；B 在 λ = 0.2、0.61、1、2.5、7、20 上按级数算期望、方差；' +
      'C 用「2X 取不到 1、参数 2λ 的泊松分布取 1 的概率大于 0」在 λ = 0.3、1、2.5 上找反例；' +
      'E 在 13 个不是整数的 λ（0.05 到 25.4，含 0.999、1.001 这类贴近整数的）上逐个找分布列的最大值，看是否唯一、是否在 ⌊λ⌋。',
    p3: 'λ = 1.2，一个月被列入的概率 1 − P(X≤2)；12 个月独立，至少一次 = 1 − (1 − q)^{12}；另模拟 20 万个路口年核对。',
    p4: '不套 E(X²) = λ² + λ：按级数算 E(X²)，在 (0, 20) 上找 E(X²) = 12 的零点（只有 λ = 3 一个），再算 e^{-λ}λ³/3!。',
  },
  compute() {
    const j = p2Judge();
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'choice', value: j.holds.flatMap((h, i) => (h ? [i + 1] : [])) },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

// ---- 讲解、例题、图、难题和思考题里的数 ----

function extraChecks(): void {
  // 误差定理：任一集合 S 上 |P_B(S) − P_泊松(S)| ≤ p。在一组 (n, p) 上算对所有 S 取的最大值（总变差距离）。
  console.log('\n[thm-poisson-error] 对所有集合 S 取最大的差 d，和 p、Barbour–Hall 的界 (1−e^{−λ})p、Le Cam 的界 np² 比：');
  let worst = 0;
  let worstAt = '';
  const ns = [1, 2, 3, 5, 10, 20, 50, 100, 500, 1000];
  const ps = [0.001, 0.01, 0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 0.9, 0.99];
  for (const n of ns) {
    for (const p of ps) {
      const lam = n * p;
      const K = Math.max(n, Math.ceil(lam + 20 * Math.sqrt(lam) + 40));
      const d = maxSetDiff((k) => bin(n, p, k), (k) => poi(lam, k), K);
      const ratio = d / p;
      if (ratio > worst) {
        worst = ratio;
        worstAt = `n=${n}, p=${p}`;
      }
      const bh = (1 - Math.exp(-lam)) * p;
      if (d > bh + 1e-12) console.log(`  !! 超过 Barbour–Hall 的界：n=${n} p=${p} d=${d} 界=${bh}`);
    }
  }
  console.log(`  d/p 最大是 ${worst.toFixed(4)}（${worstAt}），都 ≤ 1；也都不超过 (1−e^{−λ})p`);
  for (const [n, p] of [
    [1, 0.9],
    [10, 0.5],
    [20, 0.24],
    [1000, 0.002],
    [3e7, 1 / 17721088],
  ] as const) {
    const lam = n * p;
    const K = Math.ceil(Math.min(n, lam + 20 * Math.sqrt(lam) + 40));
    const d = maxSetDiff((k) => bin(n, p, k), (k) => poi(lam, k), Math.max(K, 40));
    const pt = maxPointDiff((k) => bin(n, p, k), (k) => poi(lam, k), Math.max(K, 40));
    console.log(`  n=${n} p=${p.toPrecision(4)}：集合上最大差 ${d.toExponential(3)}，逐点最大差 ${pt.d.toExponential(3)}（k=${pt.at}），p=${p.toExponential(3)}，np²=${(n * p * p).toExponential(3)}`);
  }

  // 边界情况：λ = 0.61 时取 10 以上的概率
  let tail = 0;
  for (let k = 10; k <= 200; k++) tail += poi(0.61, k);
  console.log(`\n[边界情况] λ=0.61，P(X≥10) = ${tail.toExponential(3)}`);
  // 读法：λ = 100、1 时标准差和平均数之比
  console.log(`[读法] 1/√100 = ${1 / Math.sqrt(100)}，1/√1 = 1`);

  // 例 1：马踢
  const rec = [109, 65, 22, 3, 1];
  const deaths = rec.reduce((s, c, k) => s + c * k, 0);
  const years = rec.reduce((s, c) => s + c, 0);
  const lam1 = deaths / years;
  const exp1 = [0, 1, 2, 3, 4].map((k) => 200 * poi(lam1, k));
  const rest = 200 - exp1.reduce((s, x) => s + x, 0);
  console.log(`\n[例 1] 共 ${years} 个军团年、${deaths} 人，λ=${lam1}；P(X=0)=${poi(lam1, 0).toFixed(5)}`);
  console.log(`  预期个数：${exp1.map((x) => x.toFixed(2)).join('、')}，5 以上 ${rest.toFixed(3)}；和记录之差 ${exp1.map((x, k) => (rec[k] - x).toFixed(2)).join('、')}`);
  // 样本均值、方差（p7 要用）
  const m = lam1;
  const ss = rec.reduce((s, c, k) => s + c * (k - m) ** 2, 0);
  console.log(`  样本方差：除以 200 得 ${(ss / 200).toFixed(5)}，除以 199 得 ${(ss / 199).toFixed(5)}；均值 ${m}`);
  // 卡方统计量（只是参考）
  const obsMerged = [109, 65, 22, 4];
  const expMerged = [exp1[0], exp1[1], exp1[2], 200 - exp1[0] - exp1[1] - exp1[2]];
  const chi = obsMerged.reduce((s, o, i) => s + (o - expMerged[i]) ** 2 / expMerged[i], 0);
  console.log(`  参考：3 以上并成一档的卡方 ${chi.toFixed(3)}`);

  // 例 2：双色球
  const comb = (n: number, k: number) => Math.round(Math.exp(logFact(n) - logFact(k) - logFact(n - k)));
  const N = comb(33, 6) * 16;
  const lam2 = 3e7 / N;
  const p0 = Math.exp(-lam2);
  const p2plus = 1 - p0 * (1 + lam2);
  const b0 = bin(3e7, 1 / N, 0);
  const b2plus = 1 - b0 - bin(3e7, 1 / N, 1);
  console.log(`\n[例 2] C(33,6)×16 = ${N}，p=${(1 / N).toExponential(3)}，λ=${lam2.toFixed(5)}；没人中 ${p0.toFixed(5)}（二项 ${b0.toFixed(5)}），两注以上 ${p2plus.toFixed(5)}（二项 ${b2plus.toFixed(5)}）；1/P(0)=${(1 / p0).toFixed(2)}`);
  // 有人偏爱某些号时，没人中的概率（混合泊松，Jensen）：一半的注数集中在 1% 的号上做个例子
  {
    const frac = 0.01;
    const share = 0.5;
    const lamHot = (3e7 * share) / (N * frac);
    const lamCold = (3e7 * (1 - share)) / (N * (1 - frac));
    const pz = frac * Math.exp(-lamHot) + (1 - frac) * Math.exp(-lamCold);
    console.log(`  参考：一半的注集中在 1% 的号上时，没人中的概率 ${pz.toFixed(4)}（大于 ${p0.toFixed(4)}）`);
  }
  // 误区 1
  console.log(`\n[误区 1] 0.61e^{-0.61} = ${poi(0.61, 1).toFixed(5)}`);

  // 图：滑块的各档，以及「n=20、λ 最大时差得最明显」「橙点的峰比蓝点高」
  const lams: number[] = [];
  for (let l = 0.8; l <= 4.8 + 1e-9; l += 0.5) lams.push(Math.round(l * 10) / 10);
  const Ns: number[] = [];
  for (let n = 20; n <= 500; n += 20) Ns.push(n);
  let maxD = 0;
  let maxAt = '';
  let maxY = 0;
  for (const l of lams) {
    for (const n of Ns) {
      const d = maxPointDiff((k) => bin(n, l / n, k), (k) => poi(l, k), 12).d;
      if (d > maxD) {
        maxD = d;
        maxAt = `λ=${l}, n=${n}`;
      }
      for (let k = 0; k <= 12; k++) maxY = Math.max(maxY, bin(n, l / n, k), poi(l, k));
    }
  }
  console.log(`\n[图] λ 的各档 ${lams.join('、')}；n 从 20 到 500 每 20 一档`);
  console.log(`  逐点之差最大 ${maxD.toFixed(4)}，在 ${maxAt}；画面里所有点的最大纵坐标 ${maxY.toFixed(4)}（范围到 0.52）`);
  const peakB = Math.max(...Array.from({ length: 13 }, (_v, k) => bin(20, 4.8 / 20, k)));
  const peakP = Math.max(...Array.from({ length: 13 }, (_v, k) => poi(4.8, k)));
  console.log(`  n=20、λ=4.8：二项分布的峰 ${peakB.toFixed(4)}，泊松分布的峰 ${peakP.toFixed(4)}；两端：k=0 ${bin(20, 0.24, 0).toFixed(4)} 对 ${poi(4.8, 0).toFixed(4)}，k=10 ${bin(20, 0.24, 10).toFixed(5)} 对 ${poi(4.8, 10).toFixed(5)}，k=12 ${bin(20, 0.24, 12).toFixed(6)} 对 ${poi(4.8, 12).toFixed(6)}`);
  // 每一档 n=20 时最大差是否随 λ 单调
  console.log(`  n=20 各档 λ 的逐点最大差：${lams.map((l) => maxPointDiff((k) => bin(20, l / 20, k), (k) => poi(l, k), 12).d.toFixed(4)).join('、')}`);

  // 第 7 题第 3 级提示（1）（复核时加）：各人独立、概率 p_i 不同，死亡人数的分布列由逐人卷积精确算出；
  // 对所有集合取的最大差 d，和 Σp_i²、mλ 比（勒卡姆不等式说 d ≤ Σp_i² ≤ mλ）
  {
    const u = rng(29);
    let worst = 0;
    let worstAt = '';
    let mlamOk = true;
    for (let trial = 0; trial < 3000; trial++) {
      const n = 1 + Math.floor(u() * 60);
      const scale = [0.01, 0.05, 0.2, 0.5, 0.99][trial % 5];
      const ps = Array.from({ length: n }, () => Math.max(1e-6, u() * scale));
      let dist = [1];
      for (const p of ps) {
        const next = new Array(dist.length + 1).fill(0);
        dist.forEach((q, k) => {
          next[k] += q * (1 - p);
          next[k + 1] += q * p;
        });
        dist = next;
      }
      const lam = ps.reduce((s, p) => s + p, 0);
      const m = Math.max(...ps);
      const s2 = ps.reduce((s, p) => s + p * p, 0);
      const K = Math.ceil(n + lam + 40);
      const d = maxSetDiff((k) => dist[k] ?? 0, (k) => poi(lam, k), K);
      if (d / s2 > worst) {
        worst = d / s2;
        worstAt = `n=${n}, λ=${lam.toFixed(3)}, Σp²=${s2.toExponential(2)}`;
      }
      if (s2 > m * lam + 1e-15) mlamOk = false;
    }
    console.log(`\n[第 7 题提示（1）] 3000 组随机的 p_i：d/Σp_i² 最大 ${worst.toFixed(4)}（${worstAt}），都 ≤ 1；Σp_i² ≤ mλ ${mlamOk ? '都成立' : '有不成立的'}`);
  }

  // 思考题第 8 题：λ = 1.5 时至少 5 例；一千个小城
  const ge5 = 1 - [0, 1, 2, 3, 4].reduce((s, k) => s + poi(1.5, k), 0);
  console.log(`\n[第 8 题草案] λ=1.5，P(X≥5) = ${ge5.toFixed(5)}；一千个小城平均 ${(1000 * ge5).toFixed(2)} 个；至少一个的概率 ${(1 - (1 - ge5) ** 1000).toFixed(6)}`);
  for (const l of [1, 1.2, 2, 2.5, 3]) {
    const g = 1 - [0, 1, 2, 3, 4].reduce((s, k) => s + poi(l, k), 0);
    console.log(`  λ=${l}：P(X≥5)=${g.toFixed(5)}`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 = ${p1()}，模拟 ${p1Simulate(20000, 7).toFixed(3)}`);
  const j = p2Judge();
  ['A', 'B', 'C', 'D', 'E'].forEach((l, i) => console.log(`p2 ${l}：${j.holds[i] ? '对' : '错'}；${j.why[i]}`));
  console.log(`p3：一个月被列入 ${p3Month()}，一年至少一次 ${p3()}，模拟 ${p3Simulate(200000, 8).toFixed(4)}`);
  console.log(`p4：λ = ${p4Lambda().join(', ')}，P(X=3) = ${p4()}`);
  extraChecks();
  process.exitCode = runVerification(verification) ? 0 : 1;
}
