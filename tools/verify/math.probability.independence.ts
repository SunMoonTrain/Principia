// 独立验算 math.probability.independence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.independence.ts
// 四道题都用精确的有理数（BigInt 分子分母）算；独立按定义 P(A∩B) = P(A)P(B) 判，
// 「相互独立的几次试验（几个元件）」按定义造乘积样本空间：每个结果序列的概率是各次概率之积，逐个枚举结果序列求和。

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
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  ge(o: Frac): boolean {
    return this.n * o.d >= o.n * this.d;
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

// ---- p1：解出 P(B)，再造一个具体的等可能样本空间核对 ----

function p1Solve(): { pB: Frac; check: string } {
  const pA = F(3, 10);
  const pU = F(72, 100);
  // P(A∪B) = P(A) + P(B) − P(A∩B)，独立时 P(A∩B) = P(A)P(B)：P(A∪B) = P(A) + (1 − P(A))·P(B)，对 P(B) 是一次式，系数 1 − P(A) ≠ 0，解唯一
  const pB = pU.sub(pA).div(ONE.sub(pA));
  if (!(pB.ge(ZERO) && ONE.ge(pB))) throw new Error('p1 解出的 P(B) 不在 [0, 1] 里');
  // 具体样本空间：100 个等可能的点，按 A∩B、只 A、只 B、都不 四块分
  const pAB = pA.mul(pB);
  const blocks = [pAB, pA.sub(pAB), pB.sub(pAB), ONE.sub(pA).sub(pB).add(pAB)].map((v) => v.mul(F(100)));
  if (blocks.some((v) => v.d !== 1n || v.n < 0n)) throw new Error('p1 的四块不是 0.01 的非负整数倍');
  const pts: { a: boolean; b: boolean }[] = [];
  const kinds = [
    { a: true, b: true },
    { a: true, b: false },
    { a: false, b: true },
    { a: false, b: false },
  ];
  blocks.forEach((c, i) => {
    for (let t = 0; t < Number(c.n); t++) pts.push(kinds[i]);
  });
  const N = pts.length;
  const nA = pts.filter((w) => w.a).length;
  const nB = pts.filter((w) => w.b).length;
  const nAB = pts.filter((w) => w.a && w.b).length;
  const nU = pts.filter((w) => w.a || w.b).length;
  if (N !== 100) throw new Error('p1 样本点不是 100 个');
  if (!F(nAB, N).eq(F(nA, N).mul(F(nB, N)))) throw new Error('p1 具体样本空间里 A、B 不独立');
  if (!F(nA, N).eq(pA) || !F(nU, N).eq(pU)) throw new Error('p1 具体样本空间和题给数据对不上');
  if (!F(nB, N).eq(pB)) throw new Error('p1 数点与解出的 P(B) 不一致');
  // 再在 P(B) = k/1000 的网格上扫，看只有一个格点同时满足「独立」时的并的概率 = 0.72
  const hits: number[] = [];
  for (let k = 0; k <= 1000; k++) {
    const b = F(k, 1000);
    if (pA.add(b).sub(pA.mul(b)).eq(pU)) hits.push(k);
  }
  if (hits.length !== 1 || !F(hits[0], 1000).eq(pB)) throw new Error('p1 网格扫描结果不唯一或与解不一致');
  return { pB, check: `四块 ${blocks.map(String).join('、')} 个点；网格上只有 k=${hits[0]}` };
}

// ---- p2：一颗均匀骰子，六个点数等可能，逐个选项按定义查 P(E∩A) = P(E)P(A) ----

function p2Check(): { chosen: number[]; table: string[] } {
  const omega = [1, 2, 3, 4, 5, 6];
  const P = (pred: (k: number) => boolean): Frac => F(omega.filter(pred).length, omega.length);
  const even = (k: number): boolean => k % 2 === 0;
  const isPrime = (k: number): boolean => k === 2 || k === 3 || k === 5;
  const options: { label: string; pred: (k: number) => boolean }[] = [
    { label: 'A 点数不超过 4', pred: (k) => k <= 4 },
    { label: 'B 点数不超过 3', pred: (k) => k <= 3 },
    { label: 'C 点数不超过 2', pred: (k) => k <= 2 },
    { label: 'D 点数是质数', pred: isPrime },
    { label: 'E 点数是 3 的倍数', pred: (k) => k % 3 === 0 },
  ];
  const chosen: number[] = [];
  const table: string[] = [];
  options.forEach((o, i) => {
    const pE = P(o.pred);
    const pBoth = P((k) => o.pred(k) && even(k));
    const prod = pE.mul(P(even));
    const ind = pBoth.eq(prod);
    if (ind) chosen.push(i + 1);
    table.push(`${o.label}：P=${pE}，P(交)=${pBoth}，积=${prod}，${ind ? '独立' : '不独立'}`);
  });
  return { chosen, table };
}

// ---- p3：n 次独立射击的乘积样本空间，逐个结果序列求「至少命中一次」的概率 ----

function atLeastOneHit(n: number, p: Frac): Frac {
  // 枚举 2^n 个命中/未命中序列，序列的概率是各次概率之积（相互独立的定义）
  let s = ZERO;
  const q = ONE.sub(p);
  for (let mask = 0; mask < 1 << n; mask++) {
    let pr = ONE;
    for (let k = 0; k < n; k++) pr = pr.mul(mask & (1 << k) ? p : q);
    if (mask !== 0) s = s.add(pr);
  }
  return s;
}

function p3Min(): { n: number; detail: string } {
  const p = F(2, 10);
  const target = F(95, 100);
  let found = -1;
  const rows: string[] = [];
  for (let n = 1; n <= 16; n++) {
    const pr = atLeastOneHit(n, p);
    // 和 1 − 0.8^n 对照
    let q = ONE;
    for (let k = 0; k < n; k++) q = q.mul(F(8, 10));
    if (!pr.eq(ONE.sub(q))) throw new Error(`p3 n=${n} 时枚举和 1 − 0.8^n 不一致`);
    if (n >= 12) rows.push(`n=${n}：${pr.toNumber().toFixed(6)}`);
    if (found < 0 && pr.ge(target)) found = n;
  }
  // 界：0.8^n ≤ 0.05 ⇔ n ≥ ln 0.05 / ln 0.8
  const bound = Math.log(0.05) / Math.log(0.8);
  if (found !== Math.ceil(bound)) throw new Error('p3 枚举的最小次数和对数的界不一致');
  // 取得到：n = found 时满足，n = found − 1 时不满足（概率随 n 单调增，前面的也都不满足）
  if (atLeastOneHit(found - 1, p).ge(target)) throw new Error('p3 少一次也满足，不是最小');
  return { n: found, detail: `界 ln0.05/ln0.8 ≈ ${bound.toFixed(4)}；${rows.join('，')}` };
}

// ---- p4：甲、乙、丙三个元件的 8 种状态，按乘积给概率，数系统正常的 ----

function p4Sum(): { value: Frac; formula: Frac } {
  const pr = [F(8, 10), F(6, 10), F(9, 10)]; // 甲、乙、丙
  let s = ZERO;
  for (let mask = 0; mask < 8; mask++) {
    const up = [0, 1, 2].map((k) => (mask & (1 << k)) !== 0);
    let w = ONE;
    for (let k = 0; k < 3; k++) w = w.mul(up[k] ? pr[k] : ONE.sub(pr[k]));
    // 系统正常：丙正常，并且甲、乙至少一个正常
    if (up[2] && (up[0] || up[1])) s = s.add(w);
  }
  const formula = pr[2].mul(ONE.sub(ONE.sub(pr[0]).mul(ONE.sub(pr[1]))));
  if (!s.eq(formula)) throw new Error('p4 枚举与公式不一致');
  return { value: s, formula };
}

export const verification: Verification = {
  lesson: 'math.probability.independence',
  notes: {
    p1:
      '独立时 P(A∪B) = P(A) + P(B) − P(A)P(B) = 0.3 + 0.7·P(B)，对 P(B) 是一次式、系数 0.7 ≠ 0，有理数精确地解出唯一的 P(B)；' +
      '再造 100 个等可能样本点的具体样本空间（A∩B、只 A、只 B、都不四块，查非负），数点核对 P(A)、P(A∪B) 和 P(A∩B) = P(A)P(B)；另在 P(B) = k/1000 的网格上扫，只有一个格点满足。',
    p2:
      '样本空间 {1,…,6}，每点概率 1/6；对五个选项逐个数点，按定义比 P(选项∩偶数) 和 P(选项)·1/2（有理数精确）：' +
      '不超过 4 是 1/3 = 2/3·1/2，不超过 2 是 1/6 = 1/3·1/2，3 的倍数是 1/6 = 1/3·1/2；不超过 3 与质数都是 1/6 ≠ 1/4。',
    p3:
      '对 n = 1..16 枚举 n 次射击的 2^n 个命中序列，每个序列的概率是各次概率之积（相互独立的定义），加起「至少命中一次」的，和 1 − 0.8^n 对照；' +
      '先算界 n ≥ ln0.05/ln0.8 ≈ 13.43，再核对 n = 14 时概率 ≈ 0.956 ≥ 0.95（取得到）、n = 13 时 ≈ 0.945 不够。',
    p4:
      '枚举甲、乙、丙正常与否的 8 种状态，每种状态的概率是三个因子之积（相互独立），加起「丙正常且甲、乙至少一个正常」的 3 种；' +
      '和 0.9 × (1 − 0.2 × 0.4) 对照。',
  },
  compute() {
    const r1 = p1Solve();
    const r2 = p2Check();
    const r3 = p3Min();
    const r4 = p4Sum();
    return {
      p1: { type: 'number', value: r1.pB.toNumber() },
      p2: { type: 'choice', value: r2.chosen },
      p3: { type: 'number', value: r3.n },
      p4: { type: 'number', value: r4.value.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Solve();
  console.log(`p1 P(B) = ${r1.pB}（${r1.check}）`);
  for (const line of p2Check().table) console.log(`p2 ${line}`);
  console.log(`p3 ${p3Min().detail}`);
  const r4 = p4Sum();
  console.log(`p4 枚举 ${r4.value}，公式 ${r4.formula}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
