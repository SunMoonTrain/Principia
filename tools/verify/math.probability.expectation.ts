// 独立验算 math.probability.expectation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.expectation.ts
// 概率和期望都用精确的有理数（BigInt 分子分母）算，最后才换成小数；
// 无穷多个取值的，加到第 K 项并核对余项界；p3 另用固定种子的伪随机数照「独立重复到第一次成功」模拟一遍。
// 几何分布照 discrete-distributions#def-geometric-distribution：X 取 1, 2, 3, …，P(X = k) = (1 − p)^(k−1) p。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数 ----

class Frac {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error('分母为 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n < 0n ? -n : n, d);
    this.n = g === 0n ? 0n : n / g;
    this.d = g === 0n ? 1n : d / g;
  }
  add(o: Frac): Frac {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  sub(o: Frac): Frac {
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  pow(k: number): Frac {
    let r = ONE;
    for (let i = 0; i < k; i++) r = r.mul(this);
    return r;
  }
  cmp(o: Frac): number {
    const l = this.n * o.d;
    const r = o.n * this.d;
    return l < r ? -1 : l > r ? 1 : 0;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  toNumber(): number {
    return Number(this.n) / Number(this.d);
  }
  toString(): string {
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }
}
function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
const F = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const ZERO = F(0);
const ONE = F(1);

/** 有限个取值的分布：[取值, 概率] 的列表（取值可以重复出现，期望照定义逐项加）。 */
type Dist = [Frac, Frac][];

function total(d: Dist): Frac {
  return d.reduce((s, [, p]) => s.add(p), ZERO);
}
/** 照定义 Σ g(x_k) p_k；有限个取值，不用管收敛。 */
function expect(d: Dist, g: (x: Frac) => Frac = (x) => x): Frac {
  return d.reduce((s, [x, p]) => s.add(g(x).mul(p)), ZERO);
}
const prob = (d: Dist, pred: (x: Frac) => boolean): Frac => d.reduce((s, [x, p]) => (pred(x) ? s.add(p) : s), ZERO);

/** 固定种子的伪随机数（mulberry32），结果可以重跑。 */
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

/** 随机造一个有限分布：m 个整数取值（−9 到 9，可以重复），概率是随机正整数权重归一化。 */
function randomDist(r: () => number, nonneg = false): Dist {
  const m = 1 + Math.floor(r() * 5);
  const ws = Array.from({ length: m }, () => 1 + Math.floor(r() * 20));
  const W = ws.reduce((a, b) => a + b, 0);
  return ws.map((w) => [F(nonneg ? Math.floor(r() * 10) : Math.floor(r() * 19) - 9), F(w, W)] as [Frac, Frac]);
}

// ---- p1：格朗特的表，各段死去的人算在段的正中间；新生儿平均活几岁、16 岁的人平均还能活几年 ----

function p1Value(): { newborn: Frac; at16: Frac } {
  const ages = [0, 6, 16, 26, 36, 46, 56, 66, 76, 86];
  const deaths = [36, 24, 15, 9, 6, 4, 3, 2, 1];
  // 甲：从某个岁数起，写出「还能活的年数」的分布列（段的正中间减去起点），照定义求期望
  const byDist = (from: number): Frac => {
    const i0 = ages.indexOf(from);
    const alive = deaths.slice(i0).reduce((a, b) => a + b, 0);
    const d: Dist = deaths.slice(i0).map((n, j) => [F(ages[i0 + j] + ages[i0 + j + 1], 2).sub(F(from)), F(n, alive)]);
    if (!total(d).eq(ONE)) throw new Error('p1 概率和不是 1');
    return expect(d);
  };
  // 乙：不用各段的正中间，数活着的人。段内死亡算在正中间，总的人年等于各段两端活着的人数的平均乘段长，再除以起点处活着的人数
  const bySurvivors = (from: number): Frac => {
    const alive = [100];
    for (const n of deaths) alive.push(alive[alive.length - 1] - n);
    if (alive[alive.length - 1] !== 0) throw new Error('p1 最后还有人活着');
    const i0 = ages.indexOf(from);
    let years = ZERO;
    for (let i = i0; i < deaths.length; i++) years = years.add(F((alive[i] + alive[i + 1]) * (ages[i + 1] - ages[i]), 2));
    return years.div(F(alive[i0]));
  };
  for (const from of [0, 16]) if (!byDist(from).eq(bySurvivors(from))) throw new Error(`p1 从 ${from} 岁起，两种算法不一致`);
  return { newborn: byDist(0), at16: byDist(16) };
}

// ---- p2：设 X 有期望，五句话哪些一定成立 ----

interface OptionResult {
  label: string;
  holds: boolean;
  why: string;
}

function p2Check(): OptionResult[] {
  const r = rng(20261208);
  const N = 20000;

  // A：取值都在 [a, b] 里 ⇒ a ≤ E(X) ≤ b。证明：a ≤ x_k ≤ b 乘 p_k ≥ 0 再加，Σp_k = 1。
  // 随机检验：取 a、b 为最小、最大取值，再各往外放 0–3（[a, b] 只要盖住取值即可）。
  let aBad = 0;
  for (let i = 0; i < N; i++) {
    const d = randomDist(r);
    const xs = d.map(([x]) => x.toNumber());
    const a = F(Math.min(...xs) - Math.floor(r() * 4));
    const b = F(Math.max(...xs) + Math.floor(r() * 4));
    const e = expect(d);
    if (e.cmp(a) < 0 || e.cmp(b) > 0) aBad++;
  }
  // 取值无穷多个的一例：x_k = 1 − 1/k ∈ [0, 1]，p_k = 2^(−k)；部分和单调增、有上界 1
  let sInf = ZERO;
  for (let k = 1; k <= 200; k++) sInf = sInf.add(ONE.sub(F(1, k)).mul(F(1, 2).pow(k)));
  if (sInf.cmp(ZERO) < 0 || sInf.cmp(ONE) > 0) aBad++;

  // B：取值都 ≥ 0、E(X) = 0 ⇒ P(X = 0) = 1。证明：各项 x_k p_k ≥ 0、和为 0，所以每项为 0，正的取值概率都是 0。
  // 随机检验它的逆否：取值非负、P(X = 0) < 1 的分布，E(X) 都 > 0。
  let bBad = 0;
  let bTested = 0;
  for (let i = 0; i < N; i++) {
    const d = randomDist(r, true);
    const p0 = prob(d, (x) => x.n === 0n);
    if (p0.eq(ONE)) continue;
    bTested++;
    if (expect(d).cmp(ZERO) <= 0) bBad++;
  }

  // C：反例 P(X = 2^k) = 3·4^(−k)，k = 1, 2, …：概率和 1，E(X) = Σ3·2^(−k) = 3 收敛（取值非负，绝对收敛），
  // 而 X^2 的每一项 (2^k)^2·3·4^(−k) = 3，前 K 项和 3K → ∞，X^2 没有期望。
  const K = 60;
  let cP = ZERO;
  let cE = ZERO;
  let cE2 = ZERO;
  for (let k = 1; k <= K; k++) {
    const x = F(2).pow(k);
    const p = F(3).mul(F(1, 4).pow(k));
    cP = cP.add(p);
    cE = cE.add(x.mul(p));
    cE2 = cE2.add(x.mul(x).mul(p));
  }
  if (!cP.eq(ONE.sub(F(1, 4).pow(K)))) throw new Error('p2 C 概率部分和不对');
  if (!cE.eq(F(3).mul(ONE.sub(F(1, 2).pow(K))))) throw new Error('p2 C 期望部分和不对');
  if (!cE2.eq(F(3 * K))) throw new Error('p2 C 平方的部分和不是 3K');

  // D：反例 X 取 0、1，概率 0.1、0.9：E(X) = 0.9，P(X > 0.9) = 0.9 > 1/2。另数随机分布里的反例个数。
  const dEx: Dist = [
    [F(0), F(1, 10)],
    [F(1), F(9, 10)],
  ];
  const dMean = expect(dEx);
  const dP = prob(dEx, (x) => x.cmp(dMean) > 0);
  let dCounter = 0;
  for (let i = 0; i < N; i++) {
    const d = randomDist(r);
    const e = expect(d);
    if (prob(d, (x) => x.cmp(e) > 0).cmp(F(1, 2)) > 0) dCounter++;
  }

  // E：反例 X 取 −1、2，概率 2/3、1/3：E(X) = 0，E(X^3) = −2/3 + 8/3 = 2 ≠ 0。
  const eEx: Dist = [
    [F(-1), F(2, 3)],
    [F(2), F(1, 3)],
  ];
  const eMean = expect(eEx);
  const eCube = expect(eEx, (x) => x.pow(3));
  if (!eMean.eq(ZERO)) throw new Error('p2 E 反例的期望不是 0');

  return [
    { label: 'A 取值在 [a,b] 里 ⇒ a ≤ E(X) ≤ b', holds: aBad === 0, why: `随机 ${N} 个分布加一例无穷取值，反例 ${aBad} 个` },
    { label: 'B 非负且 E(X)=0 ⇒ P(X=0)=1', holds: bBad === 0, why: `逆否在随机 ${bTested} 个非负分布上检验，反例 ${bBad} 个` },
    { label: 'C X^2 也有期望', holds: false, why: `P(X=2^k)=3·4^(−k)：概率部分和 ${cP.toNumber().toFixed(12)}，E(X) 部分和 ${cE.toNumber()}，E(X^2) 前 ${K} 项和 ${cE2}` },
    { label: 'D P(X>E(X)) ≤ 1/2', holds: false, why: `X 取 0、1（0.1、0.9）：E = ${dMean}，P(X>E) = ${dP}；随机分布里反例 ${dCounter} 个` },
    { label: 'E 有限个取值、E(X)=0 ⇒ E(X^3)=0', holds: false, why: `X 取 −1、2（2/3、1/3）：E = ${eMean}，E(X^3) = ${eCube}` },
  ];
}

// ---- p3：X 服从参数 1/3 的几何分布，E(2^(−X)) ----

function p3Value(): { value: Frac; partial: Frac; tail: number; mc: number; mcSe: number } {
  const p = F(1, 3);
  const q = ONE.sub(p);
  // 照 E(g(X)) = Σ g(k) P(X = k)（2^(−k) 互不相同，也就是 Y = 2^(−X) 的分布列直接求期望）
  const K = 150;
  let partial = ZERO;
  let probSum = ZERO;
  for (let k = 1; k <= K; k++) {
    const pk = q.pow(k - 1).mul(p);
    probSum = probSum.add(pk);
    partial = partial.add(F(1, 2).pow(k).mul(pk));
  }
  if (!probSum.eq(ONE.sub(q.pow(K)))) throw new Error('p3 几何分布的概率部分和不对');
  // 每项 = (1/2)(1/3)·(1/3)^(k−1)，首项 1/6、公比 1/3 的几何级数，和 (1/6)/(1 − 1/3)
  const value = F(1, 6).div(ONE.sub(F(1, 3)));
  const gap = value.sub(partial);
  const tailBound = F(1, 6).mul(F(1, 3).pow(K)).div(F(2, 3)); // 余项恰好是这个数
  if (!gap.eq(tailBound)) throw new Error('p3 部分和和闭式之差不等于余项');
  // 模拟：每次做成功概率 1/3 的试验直到第一次成功，记次数 X，平均 2^(−X)
  const r = rng(7);
  const M = 400000;
  let s = 0;
  let s2 = 0;
  for (let i = 0; i < M; i++) {
    let x = 1;
    while (r() >= 1 / 3) x++;
    const y = 2 ** -x;
    s += y;
    s2 += y * y;
  }
  const mc = s / M;
  const mcSe = Math.sqrt((s2 / M - mc * mc) / M);
  if (Math.abs(mc - value.toNumber()) > 5 * mcSe) throw new Error(`p3 模拟 ${mc} 和 ${value} 差得太远`);
  return { value, partial, tail: tailBound.toNumber(), mc, mcSe };
}

// ---- p4：两颗均匀骰子，X 是较大的点数 ----

function p4Value(): { value: Frac; byDist: Frac; byCdf: Frac } {
  // 36 个有序点数对等可能，逐个取较大的点数
  let s = ZERO;
  const counts = new Array<number>(7).fill(0);
  for (let i = 1; i <= 6; i++)
    for (let j = 1; j <= 6; j++) {
      const m = Math.max(i, j);
      s = s.add(F(m, 36));
      counts[m]++;
    }
  // 分布列 P(X = k) = (2k − 1)/36 核对，再照 P(X ≤ k) = (k/6)^2 相减核对
  let byDist = ZERO;
  let byCdf = ZERO;
  for (let k = 1; k <= 6; k++) {
    if (counts[k] !== 2 * k - 1) throw new Error('p4 分布列不是 (2k−1)/36');
    byDist = byDist.add(F(k * counts[k], 36));
    byCdf = byCdf.add(F(k).mul(F(k * k, 36).sub(F((k - 1) * (k - 1), 36))));
  }
  if (!s.eq(byDist) || !s.eq(byCdf)) throw new Error('p4 三种算法不一致');
  return { value: s, byDist, byCdf };
}

export const verification: Verification = {
  lesson: 'math.probability.expectation',
  notes: {
    p1:
      '甲：各段死去的人算在段的正中间，写出还能活的年数的分布列，照定义求期望（有理数精确），得 1822/100、810/40；' +
      '乙：不用正中间，由各岁数还活着的人数 100、64、40、25、16、10、6、3、1、0，按两端人数的平均乘段长累加人年，再除以起点的人数，两种一致。',
    p2:
      'A、B 证明（A：a ≤ x_k ≤ b 乘 p_k 再加；B：非负项之和为 0 则每项为 0）后，在固定种子的 20000 个随机有限分布上检验，A 另加一例无穷取值 x_k = 1 − 1/k、p_k = 2^(−k)，' +
      'B 检验逆否（非负、P(X=0) < 1 ⇒ E(X) > 0），都没有反例。C 反例 P(X = 2^k) = 3·4^(−k)：E(X) = 3，X^2 每项都是 3、部分和 3K 发散。' +
      'D 反例 X 取 0、1（概率 0.1、0.9），E = 0.9、P(X > 0.9) = 0.9。E 反例 X 取 −1、2（概率 2/3、1/3），E(X) = 0、E(X^3) = 2。所以选 A、B。',
    p3:
      '几何分布 P(X = k) = (2/3)^(k−1)/3（k ≥ 1）：Σ2^(−k)P(X = k) 每项是 (1/6)(1/3)^(k−1)，和 (1/6)/(2/3) = 1/4；' +
      '有理数部分和加到 150 项，和 1/4 之差恰是余项 (1/6)(1/3)^150/(2/3)；另用固定种子模拟 40 万次「做到第一次成功」，平均 2^(−X) 在 5 个标准误以内。',
    p4: '枚举 36 个等可能的有序点数对取较大者求平均：161/36；再用分布列 (2k − 1)/36、由 P(X ≤ k) = k^2/36 相减两种方法核对。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'tuple', value: [r1.newborn.toNumber(), r1.at16.toNumber()] },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'number', value: r3.value.toNumber() },
      p4: { type: 'number', value: r4.value.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 新生儿平均活 ${r1.newborn.toNumber()} 岁，16 岁的人平均还能活 ${r1.at16.toNumber()} 年（两种算法一致）`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不一定成立'}；${o.why}`);
  const r3 = p3Value();
  console.log(`p3 闭式 ${r3.value}，150 项部分和 ${r3.partial.toNumber()}，余项 ${r3.tail.toExponential(2)}；模拟 ${r3.mc.toFixed(5)} ± ${r3.mcSe.toFixed(5)}`);
  const r4 = p4Value();
  console.log(`p4 枚举 ${r4.value}，分布列 ${r4.byDist}，分布函数相减 ${r4.byCdf}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
