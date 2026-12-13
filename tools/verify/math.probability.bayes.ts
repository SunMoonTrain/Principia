// 独立验算 math.probability.bayes 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.bayes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数（BigInt 分子分母） ----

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
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  isZero(): boolean {
    return this.n === 0n;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  gt(o: Frac): boolean {
    return this.n * o.d > o.n * this.d;
  }
  lt(o: Frac): boolean {
    return this.n * o.d < o.n * this.d;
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
const sum = (xs: Frac[]): Frac => xs.reduce((s, x) => s.add(x), ZERO);

// ---- 通用：划分 A1..An 的概率 a[i]、B 在各块里的条件概率c[i] ----
// 全概率、贝叶斯都直接从条件概率的定义算：P(Ai∩B) = a[i]·c[i]（乘法公式），P(B) = Σ P(Ai∩B)（有限可加性）。

function joint(a: Frac[], c: Frac[]): Frac[] {
  return a.map((ai, i) => ai.mul(c[i]));
}

// ---- p1：再造一个等可能的具体样本空间数点核对 ----
// P(Ai) 都是 0.1 的倍数，P(B|Ai) 都是 0.01 的倍数，取 1000 个等可能的人：A1 600 人、A2 300 人、A3 100 人，各块里按条件概率定 B 的人数。

function p1Count(): { pB: Frac; pA3gB: Frac } {
  const sizes = [600, 300, 100];
  const bIn = [18, 24, 18]; // 600·0.03、300·0.08、100·0.18
  const people: { block: number; b: boolean }[] = [];
  sizes.forEach((sz, i) => {
    for (let t = 0; t < sz; t++) people.push({ block: i, b: t < bIn[i] });
  });
  // 先核对这个样本空间和题给数据一致
  sizes.forEach((sz, i) => {
    const inBlock = people.filter((w) => w.block === i);
    if (!F(inBlock.length, people.length).eq([F(6, 10), F(3, 10), F(1, 10)][i])) throw new Error('p1 块的大小不对');
    if (!F(inBlock.filter((w) => w.b).length, sz).eq([F(3, 100), F(8, 100), F(18, 100)][i])) throw new Error('p1 条件概率不对');
  });
  const nB = people.filter((w) => w.b).length;
  const nA3B = people.filter((w) => w.b && w.block === 2).length;
  return { pB: F(nB, people.length), pA3gB: F(nA3B, nB) };
}

// ---- p2：在一组小的概率模型上逐条找反例 ----
// 三块的权重各取 1..4（归一化成 P(Ai)，都大于 0），B 在各块里的条件概率各取 0, 1/4, …, 1，只留 P(B) > 0 的。
// 这样的 (P(Ai), P(B|Ai)) 都能由具体的有限样本空间实现（每块再按条件概率切两份），所以反例是真的反例。

interface P2Result {
  label: string;
  holds: boolean;
  counterexample?: string;
  checked: number;
}

function p2Search(): P2Result[] {
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const found: (string | undefined)[] = [undefined, undefined, undefined, undefined, undefined];
  let checked = 0;
  const qs = [0, 1, 2, 3, 4].map((k) => F(k, 4));
  for (let w1 = 1; w1 <= 4; w1++)
    for (let w2 = 1; w2 <= 4; w2++)
      for (let w3 = 1; w3 <= 4; w3++) {
        const tot = w1 + w2 + w3;
        const a = [F(w1, tot), F(w2, tot), F(w3, tot)];
        for (const c1 of qs)
          for (const c2 of qs)
            for (const c3 of qs) {
              const c = [c1, c2, c3];
              const j = joint(a, c);
              const pB = sum(j);
              if (pB.isZero()) continue;
              checked++;
              const post = j.map((x) => x.div(pB));
              const desc = `P(Ai) = (${a.join(', ')})，P(B|Ai) = (${c.join(', ')})`;
              // A：后验之和为 1
              if (!sum(post).eq(ONE) && !found[0]) found[0] = desc;
              // B：条件概率之和为 1
              if (!sum(c).eq(ONE) && !found[1]) found[1] = desc;
              // C：条件概率都相等 ⇒ 后验 = 先验
              if (c1.eq(c2) && c2.eq(c3) && !post.every((p, i) => p.eq(a[i])) && !found[2]) found[2] = desc;
              // D：P(A1) > P(A2) 且 P(B|A1) > P(B|A2) ⇒ P(A1|B) > P(A2|B)
              if (a[0].gt(a[1]) && c1.gt(c2) && !post[0].gt(post[1]) && !found[3]) found[3] = desc;
              // E：P(B|A1) > P(B) ⇒ P(B|A2) < P(B)
              if (c1.gt(pB) && !c2.lt(pB) && !found[4]) found[4] = desc;
            }
      }
  return labels.map((label, i) => ({ label, holds: !found[i], counterexample: found[i], checked }));
}

// ---- p3：出租车问题（卡尼曼、特沃斯基），车是蓝的还是绿的、目击者说什么 ----
// 具体的等可能样本空间：100 辆车（蓝 15、绿 85）× 每辆车 5 种等可能的「目击者的认法」（4 种认对、1 种认错），共 500 个点，数点。

function p3Count(): Frac {
  let saysBlue = 0;
  let saysBlueAndBlue = 0;
  for (let car = 0; car < 100; car++) {
    const blue = car < 15;
    for (let w = 0; w < 5; w++) {
      const correct = w < 4; // 认对 4/5 = 80%，两种颜色一样
      const says = correct ? blue : !blue;
      if (says) {
        saysBlue++;
        if (blue) saysBlueAndBlue++;
      }
    }
  }
  return F(saysBlueAndBlue, saysBlue);
}

/** 另一种核对：贝叶斯公式，原因是车的颜色，结果是「说蓝色」。 */
function p3Bayes(): Frac {
  const prior = [F(15, 100), F(85, 100)]; // 蓝、绿
  const like = [F(80, 100), F(20, 100)]; // 车蓝时说蓝（认对）、车绿时说蓝（认错）
  const j = joint(prior, like);
  return j[0].div(sum(j));
}

// ---- p4：疫苗与重症 ----
// V =「打过疫苗」，S =「重症」。P(V) = 9/10，P(V|S) = 1/2，P(S) 未给：对一组 P(S) 的值逐个算 q = P(S|V)、p = P(S|Vᶜ)，
// 看比值和 P(S) 无关；再用一个具体的人群（10000 人、重症 100 人）数人头核对。

function p4Ratios(): Frac[] {
  const pV = F(9, 10);
  const pVgS = F(1, 2);
  const out: Frac[] = [];
  for (const pS of [F(1, 1000), F(1, 100), F(1, 20), F(1, 10), F(1, 5)]) {
    const pVS = pS.mul(pVgS); // P(V∩S)
    const pVcS = pS.mul(ONE.add(F(-1).mul(pVgS))); // P(Vᶜ∩S)
    const q = pVS.div(pV);
    const p = pVcS.div(ONE.add(F(-1).mul(pV)));
    if (!q.gt(ZERO) || !p.gt(ZERO) || q.gt(ONE) || p.gt(ONE)) throw new Error('p4 的概率不在 (0, 1] 里');
    out.push(q.div(p));
  }
  return out;
}

function p4Count(): Frac {
  const N = 10000;
  const vaccinated = 9000;
  const severe = 100;
  const severeVaccinated = 50; // 重症病人里恰好一半打过
  const q = F(severeVaccinated, vaccinated);
  const p = F(severe - severeVaccinated, N - vaccinated);
  return q.div(p);
}

export const verification: Verification = {
  lesson: 'math.probability.bayes',
  notes: {
    p1:
      '按乘法公式得 P(Ai∩B) = P(Ai)P(B|Ai)，有限可加性相加得 P(B)，再除得 P(A3|B)，全程有理数精确；' +
      '另造 1000 个等可能的人（三块 600、300、100 人，各块里 B 有 18、24、18 人，先核对和题给数据一致），数人头核对。',
    p2:
      '三块的权重各取 1..4（归一化后概率都大于 0），B 在各块里的条件概率各取 0, 1/4, …, 1，只留 P(B) > 0 的，有理数精确地逐条找反例：' +
      'B 的反例如三块条件概率都是 1；E 的反例要 A2、A3 一高一低（如 P(B|A1) = P(B|A2) = 1、P(B|A3) = 0）；A、C、D 找不到反例，且各有一行的证明（后验相加是 P(B)/P(B)；条件概率都是 c 时 P(B) = c；后验与 P(Ai)P(B|Ai) 成正比）。',
    p3:
      '造 500 个等可能的点（100 辆车，蓝 15、绿 85；每辆车配 5 种等可能的认法，4 种认对、1 种认错），数「目击者说蓝」的点里车真是蓝的比例；' +
      '再用贝叶斯公式（先验蓝 0.15、绿 0.85；说蓝的条件概率 0.8、0.2）核对。',
    p4:
      'V =「打过疫苗」、S =「重症」，P(V) = 0.9、P(V|S) = 0.5；P(S) 取 0.001、0.01、0.05、0.1、0.2，由 P(V∩S) = P(S)P(V|S) 算 q = P(V∩S)/P(V)、p = P(Vᶜ∩S)/P(Vᶜ)，比值都相同；' +
      '再用 10000 人（打过 9000 人，重症 100 人，其中打过的 50 人）数人头核对。',
  },
  compute() {
    // ---- p1 ----
    const a = [F(6, 10), F(3, 10), F(1, 10)];
    const c = [F(3, 100), F(8, 100), F(18, 100)];
    const j = joint(a, c);
    const pB = sum(j);
    const pA3gB = j[2].div(pB);
    const cnt = p1Count();
    if (!cnt.pB.eq(pB) || !cnt.pA3gB.eq(pA3gB)) throw new Error('p1 数点与公式不一致');

    // ---- p2 ----
    const p2Results = p2Search();
    if (p2Results[1].holds || p2Results[4].holds) throw new Error('p2 B 或 E 的反例没找到');
    const p2 = p2Results.flatMap((r, i) => (r.holds ? [i + 1] : []));

    // ---- p3 ----
    const p3 = p3Count();
    if (!p3Bayes().eq(p3)) throw new Error('p3 两种算法不一致');

    // ---- p4 ----
    const rs = p4Ratios();
    if (!rs.every((r) => r.eq(rs[0]))) throw new Error('p4 的比值随 P(S) 变了');
    if (!p4Count().eq(rs[0])) throw new Error('p4 数人头与公式不一致');

    return {
      p1: { type: 'tuple', value: [pB.toNumber(), pA3gB.toNumber()] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3.toNumber() },
      p4: { type: 'number', value: rs[0].toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const r of p2Search()) {
    console.log(`p2 ${r.label}：${r.holds ? `在 ${r.checked} 个模型上没有反例` : `反例 ${r.counterexample}`}`);
  }
  process.exitCode = runVerification(verification) ? 0 : 1;
}
