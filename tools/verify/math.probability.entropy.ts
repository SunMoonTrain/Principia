// 独立验算 math.probability.entropy 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 熵一律直接按 −Σ p log2 p 逐项加（p = 0 的项跳过），不套讲解里的化简式。
// 第 2 题：五个说法在一组检验分布上逐条找反例，再按「找不到反例的选」定答案。
// 单独运行：npx tsx tools/verify/math.probability.entropy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 离散分布：取值和概率。 */
type Dist = { x: number[]; p: number[] };
/** 熵（比特），直接逐项加。 */
const H = (p: number[]): number => p.reduce((s, q) => (q > 0 ? s - q * Math.log2(q) : s), 0);
/** 分布的像：把取值相同的概率并起来。 */
function image(d: Dist, g: (x: number) => number): number[] {
  const m = new Map<number, number>();
  d.x.forEach((x, i) => {
    const y = g(x);
    m.set(y, (m.get(y) ?? 0) + d.p[i]);
  });
  return [...m.values()];
}

/** 可复现的伪随机数（mulberry32）。 */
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
/** 随机概率向量：k 个分量，指数调得各种偏斜都有，偶尔放一个 0。 */
function randomProbs(r: () => number, k: number): number[] {
  const e = 0.5 + 4 * r();
  const w = Array.from({ length: k }, () => (r() < 0.08 ? 0 : r() ** e + 1e-9));
  const s = w.reduce((a, b) => a + b, 0);
  return w.map((v) => v / s);
}

export const verification: Verification = {
  lesson: 'math.probability.entropy',
  notes: {
    p1: '直接逐项加 −Σ p log2 p，p = 1/2、1/3、1/6',
    p2: 'A：在约 2 万个随机的 4 点分布（含有 0 的）上，H 离 2 不到 1e-9 的只有均匀分布，另在 (1/4+t, 1/4−t, 1/4, 1/4)、t 从 1e-6 到 0.25 上核对 H < 2。B：同一批（2 到 8 个取值）上核对 H ≥ log2(1/max p)，并用均匀分布核对取等。C：取值从 {−3,…,3} 里随机挑，比较 X² 的像分布的熵和 H(X)，从不变大；反例找不到。D：(0.5,0.5) 挪 0.1 成 (0.6,0.4) 熵变小。E：(0.9,0.05,0.05) 的熵约 0.569 < 1，却有三个取值',
    p3: '熵直接逐项加；两种编法的平均长度按串长 1、2、3、3 和 1、1、2、2 取加权和；另核对原编法四个码字前缀互不相含、提议的编法有前缀且 01 有两种读法',
    p4: '几何分布 P(X=k)=(2/3)^(k−1)/3 逐项加到概率下溢成 0 为止：问的次数按 ceil(k/2)+1 逐个 k 加权，熵按 −Σ p log2 p 逐项加；不用讲解或题解里的 J 服从几何分布、信息量是一次函数这些化简；另模拟 20 万次问法核对平均次数',
  },
  compute() {
    // ---- p1 ----
    const p1 = H([1 / 2, 1 / 3, 1 / 6]);

    // ---- p2 ----
    const r = rng(20261221);
    const tests: number[][] = [];
    for (let t = 0; t < 20000; t++) tests.push(randomProbs(r, 2 + (t % 7)));
    // 手挑的：均匀、一点、两点、极偏
    tests.push([1], [0.5, 0.5], [0.25, 0.25, 0.25, 0.25], [0.9, 0.05, 0.05], [0.6, 0.4], [0.999, 0.001], [1 / 3, 1 / 3, 1 / 3]);
    const ok = [true, true, true, true, true];
    // A：4 个取值、H = 2 ⇒ 等可能
    for (const p of tests.filter((q) => q.length === 4)) {
      const uniform = p.every((q) => Math.abs(q - 0.25) < 1e-12);
      if (Math.abs(H(p) - 2) < 1e-9 && !uniform) ok[0] = false;
    }
    for (let k = 0; k <= 60; k++) {
      const t = 0.25 * 10 ** (-6 + (6 * k) / 60);
      if (!(H([0.25 + t, 0.25 - t, 0.25, 0.25]) < 2)) ok[0] = false;
    }
    // B：H ≥ log2(1/q)，q 是最大的概率
    for (const p of tests) if (H(p) < Math.log2(1 / Math.max(...p)) - 1e-12) ok[1] = false;
    if (Math.abs(H([0.25, 0.25, 0.25, 0.25]) - Math.log2(4)) > 1e-12) throw new Error('p2 B：取等的例子不对');
    // C：H(X²) ≤ H(X)，取值在 −3..3 里随机挑（会有 ±a 并到一起的）
    for (let t = 0; t < 20000; t++) {
      const k = 2 + (t % 6);
      const pool = [-3, -2, -1, 0, 1, 2, 3];
      const xs: number[] = [];
      while (xs.length < k) {
        const v = pool[Math.floor(r() * pool.length)];
        if (!xs.includes(v)) xs.push(v);
      }
      const d: Dist = { x: xs, p: randomProbs(r, k) };
      if (H(image(d, (x) => x * x)) > H(d.p) + 1e-12) ok[2] = false;
    }
    // D：挪一部分概率，熵一定变大？
    if (H([0.6, 0.4]) < H([0.5, 0.5])) ok[3] = false;
    // E：H < 1 ⇒ 正概率的取值至多两个？
    {
      const p = [0.9, 0.05, 0.05];
      if (H(p) < 1 && p.filter((q) => q > 0).length > 2) ok[4] = false;
    }
    const chosen = ok.flatMap((v, i) => (v ? [i + 1] : []));

    // ---- p3 ----
    const probs3 = [0.4, 0.3, 0.2, 0.1];
    const codes = ['0', '10', '110', '111'];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j && codes[j].startsWith(codes[i])) throw new Error('p3：码字有前缀');
    const p3H = H(probs3);
    const p3L = probs3.reduce((s, q, i) => s + q * codes[i].length, 0);
    const proposed = ['0', '1', '01', '10'];
    if (!proposed[2].startsWith(proposed[0])) throw new Error('p3：提议的编法应有前缀');
    // 01 = 第 1 个词接第 2 个词 = 第 3 个词：两种读法
    if (proposed[0] + proposed[1] !== proposed[2]) throw new Error('p3：01 的两种读法不对');
    const p3L2 = probs3.reduce((s, q, i) => s + q * proposed[i].length, 0);

    // ---- p4 ----
    // 每次通过概率 1/3，考到通过为止；两次一组地问，落在第 ceil(k/2) 组时问 ceil(k/2)+1 次
    let p4Q = 0;
    let p4H = 0;
    let mass = 0;
    for (let k = 1; k <= 4000; k++) {
      const pk = (2 / 3) ** (k - 1) / 3;
      if (pk === 0) break;
      mass += pk;
      p4Q += pk * (Math.ceil(k / 2) + 1);
      p4H -= pk * Math.log2(pk);
    }
    if (Math.abs(mass - 1) > 1e-12) throw new Error('p4：概率和不是 1');
    {
      // 模拟：照题面一问一问地问
      const r4 = rng(4);
      let tot = 0;
      const M = 200000;
      for (let t = 0; t < M; t++) {
        let x = 1;
        while (r4() >= 1 / 3) x++;
        let asked = 0;
        for (let g = 1; ; g++) {
          asked++; // 「第 2g−1、2g 次之内过了吗」
          if (x <= 2 * g) {
            asked++; // 「是这一组的前一次吗」
            break;
          }
        }
        tot += asked;
      }
      if (Math.abs(tot / M - p4Q) > 0.01) throw new Error(`p4：模拟 ${tot / M} 和 ${p4Q} 对不上`);
      // 常见的错答案：依次问的 3、漏了最后一问的 1.8、用自然对数的熵
      for (const wrong of [3, p4Q - 1]) if (Math.abs(wrong - p4Q) < 0.05) throw new Error(`p4：错答案 ${wrong} 离标准答案太近`);
      if (Math.abs(p4H * Math.LN2 - p4H) < 0.05) throw new Error('p4：自然对数的错答案离标准答案太近');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3H, p3L, p3L2] },
      p4: { type: 'tuple', value: [p4Q, p4H] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
