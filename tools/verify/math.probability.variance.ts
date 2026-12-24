// 独立验算 math.probability.variance 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.variance.ts
// 概率、期望、方差都用精确的有理数（BigInt 分子分母）算，最后才换成小数。
// 方差一律照定义 Var(X) = E((X − E(X))^2) 由分布列逐项求和；计算公式 E(X^2) − [E(X)]^2 只当核对。
// g(X) 的分布照「把 g 取同一个值的取值合在一起」造出来，再照定义求期望、方差，不用 Var(aX+b) 的公式。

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
  neg(): Frac {
    return new Frac(-this.n, this.d);
  }
  abs(): Frac {
    return this.n < 0n ? this.neg() : this;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  le(o: Frac): boolean {
    return this.n * o.d <= o.n * this.d;
  }
  isZero(): boolean {
    return this.n === 0n;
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

// ---- 分布列：一列 (取值, 概率)；取值互不相同，概率都不为 0、和为 1 ----

type Dist = [Frac, Frac][];

/** 把同一个取值的概率合起来、去掉概率为 0 的取值，并检查概率非负、和为 1。 */
function makeDist(pairs: [Frac, Frac][]): Dist {
  const out: Dist = [];
  for (const [v, p] of pairs) {
    if (p.n < 0n) throw new Error('概率为负');
    if (p.isZero()) continue;
    const hit = out.find(([w]) => w.eq(v));
    if (hit) hit[1] = hit[1].add(p);
    else out.push([v, p]);
  }
  const total = out.reduce((s, [, p]) => s.add(p), ZERO);
  if (!total.eq(ONE)) throw new Error(`概率之和是 ${total}，不是 1`);
  return out.sort((a, b) => (a[0].le(b[0]) ? (a[0].eq(b[0]) ? 0 : -1) : 1));
}

/** g(X) 的分布列：g 取同一个值的那些取值，概率合在一起。 */
function mapDist(d: Dist, g: (x: Frac) => Frac): Dist {
  return makeDist(d.map(([v, p]) => [g(v), p]));
}

function mean(d: Dist): Frac {
  return d.reduce((s, [v, p]) => s.add(v.mul(p)), ZERO);
}

/** 照定义：Var(X) = Σ (x_k − μ)^2 p_k。 */
function variance(d: Dist): Frac {
  const mu = mean(d);
  return d.reduce((s, [v, p]) => s.add(v.sub(mu).mul(v.sub(mu)).mul(p)), ZERO);
}

/** 核对用的计算公式：E(X^2) − [E(X)]^2，E(X^2) 照 X^2 的分布列求。 */
function varianceByShortcut(d: Dist): Frac {
  const mu = mean(d);
  return mean(mapDist(d, (x) => x.mul(x))).sub(mu.mul(mu));
}

/** 以概率 1 取常数：分布列里只剩一个取值。 */
function isConstant(d: Dist): boolean {
  return d.length === 1;
}

function show(d: Dist): string {
  return d.map(([v, p]) => `${v}:${p}`).join(' ');
}

function checkedVariance(d: Dist): Frac {
  const v = variance(d);
  if (!v.eq(varianceByShortcut(d))) throw new Error(`定义和计算公式对不上：${show(d)}`);
  return v;
}

// ---- p1：8000 达克特的货，平分到 n 条船，每条船沉的概率 0.1；一条、两条船时货值的标准差，几条船时标准差减半 ----

function p1Value(): { one: number; two: number; half: number; detail: string } {
  // 甲：n 条船平分 8000 达克特，逐个枚举 2^n 种沉与不沉的结果，合成货值的分布列，照定义求方差
  const byShips = (n: number): Dist => {
    const pairs: [Frac, Frac][] = [];
    for (let mask = 0; mask < 1 << n; mask++) {
      let arrived = 0;
      let p = ONE;
      for (let i = 0; i < n; i++) {
        const ok = ((mask >> i) & 1) === 1;
        if (ok) arrived++;
        p = p.mul(ok ? F(9, 10) : F(1, 10));
      }
      pairs.push([F(8000 * arrived, n), p]);
    }
    return makeDist(pairs);
  };
  const vars = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const d = byShips(n);
    if (!mean(d).eq(F(7200))) throw new Error(`p1 ${n} 条船的期望不是 7200`);
    // 乙：到岸船数服从 B(n, 0.9)，方差 n·0.9·0.1，乘上每船货值的平方
    const v = checkedVariance(d);
    if (!v.eq(F(8000, n).mul(F(8000, n)).mul(F(9 * n, 100)))) throw new Error(`p1 ${n} 条船两种算法不一致`);
    return v;
  });
  // 标准差减半就是方差变成四分之一：在枚举出来的方差里找
  const halves = vars.flatMap((v, i) => (v.mul(F(4)).eq(vars[0]) ? [i + 1] : []));
  if (halves.length !== 1) throw new Error(`p1 标准差减半的船数不唯一：${halves}`);
  // 题面写的「至少沉一条」：两条船 19%，一条船 10%
  const full = (d: Dist): Frac => d.filter(([v]) => v.eq(F(8000))).reduce((s, [, p]) => s.add(p), ZERO);
  if (!ONE.sub(full(byShips(2))).eq(F(19, 100)) || !ONE.sub(full(byShips(1))).eq(F(1, 10))) throw new Error('p1 题面的 19%、10% 不对');
  return {
    one: Math.sqrt(vars[0].toNumber()),
    two: Math.sqrt(vars[1].toNumber()),
    half: halves[0],
    detail: `一条船 Var = ${vars[0]}，两条船 Var = ${vars[1]}（枚举和二项分布一致），标准差 ${Math.sqrt(vars[0].toNumber())}、${Math.sqrt(vars[1].toNumber())}；${halves[0]} 条船时减半`,
  };
}

// ---- p2：只知道 E(X) = 3、Var(X) = 2；拿三个不同的分布列各算一遍，看答案是否只由这两个数定 ----

const p2Samples: { label: string; dist: Dist }[] = [
  {
    label: '1、3、5 的概率 1/4、1/2、1/4',
    dist: makeDist([
      [F(1), F(1, 4)],
      [F(3), F(1, 2)],
      [F(5), F(1, 4)],
    ]),
  },
  {
    label: '2、5 的概率 2/3、1/3',
    dist: makeDist([
      [F(2), F(2, 3)],
      [F(5), F(1, 3)],
    ]),
  },
  {
    label: '0、3、6 的概率 1/9、7/9、1/9',
    dist: makeDist([
      [F(0), F(1, 9)],
      [F(3), F(7, 9)],
      [F(6), F(1, 9)],
    ]),
  },
  {
    label: '1、4 的概率 1/3、2/3',
    dist: makeDist([
      [F(1), F(1, 3)],
      [F(4), F(2, 3)],
    ]),
  },
];

function p2Value(): { a: Frac; b: Frac; table: string[] } {
  const table: string[] = [];
  let a: Frac | null = null;
  let b: Frac | null = null;
  for (const s of p2Samples) {
    if (!mean(s.dist).eq(F(3)) || !checkedVariance(s.dist).eq(F(2))) throw new Error(`p2 样本分布 ${s.label} 的期望、方差不是 3、2`);
    const y = mapDist(s.dist, (x) => F(5).sub(F(3).mul(x))); // 5 − 3X 的分布列
    const z = mapDist(s.dist, (x) => F(2).mul(x).sub(ONE).mul(F(2).mul(x).sub(ONE))); // (2X − 1)^2 的分布列
    const va = checkedVariance(y);
    const eb = mean(z);
    table.push(`${s.label}：Var(5−3X) = ${va}，E((2X−1)^2) = ${eb}`);
    if (a === null || b === null) {
      a = va;
      b = eb;
    } else if (!a.eq(va) || !b.eq(eb)) throw new Error('p2 不同的分布列算出的值不同，题目的答案不由期望、方差定');
  }
  if (a === null || b === null) throw new Error('p2 没有样本');
  return { a, b, table };
}

// ---- p3：五个说法，在一大批分布列上逐条找反例 ----

/** n 个格子里放 total 个单位的全部方法（每格非负整数，和为 total）。 */
function compositions(total: number, parts: number): number[][] {
  if (parts === 1) return [[total]];
  const out: number[][] = [];
  for (let first = 0; first <= total; first++) for (const rest of compositions(total - first, parts - 1)) out.push([first, ...rest]);
  return out;
}

/** 取值集合 values 上、概率都是 1/total 的整数倍的全部分布列。 */
function gridDists(values: Frac[], total: number): Dist[] {
  return compositions(total, values.length).map((c) => makeDist(values.map((v, i) => [v, F(c[i], total)])));
}

/** 检验用的分布列：一般的取值（有正有负有 0，含 ±1、±2 这种绝对值相同的），取值都在 [0,1] 里的，再加几个手挑的。 */
function p3Family(): Dist[] {
  const general = gridDists([F(-2), F(-1), F(-1, 2), F(0), F(1, 2), F(1), F(2), F(3)], 6);
  const unit = gridDists([F(0), F(1, 5), F(1, 3), F(1, 2), F(2, 3), F(1)], 6);
  const picked: Dist[] = [
    makeDist([
      [F(-1), F(1, 2)],
      [F(1), F(1, 2)],
    ]), // ±1 各一半：E(X) = 0、E(X^2) = Var(X) = 1；|X| 恒为 1
    makeDist([[F(5), ONE]]), // 恒取 5：方差 0、期望 5
    makeDist([
      [F(-3), F(1, 4)],
      [F(3), F(3, 4)],
    ]), // X^2 恒为 9，|X| 恒为 3
    makeDist([
      [F(0), F(1, 2)],
      [F(1), F(1, 2)],
    ]), // 两点分布 p = 1/2：Var = 1/4 ≤ E = 1/2
    makeDist([
      [F(1, 1000), F(999, 1000)],
      [F(1), F(1, 1000)],
    ]),
  ];
  return [...general, ...unit, ...picked];
}

interface Claim {
  label: string;
  /** 前提（没有前提的写恒真）。 */
  premise: (d: Dist) => boolean;
  /** 结论。 */
  conclusion: (d: Dist) => boolean;
}

const p3Claims: Claim[] = [
  {
    label: 'A E(X^2) = Var(X) ⇒ P(X=0) = 1',
    premise: (d) => mean(mapDist(d, (x) => x.mul(x))).eq(checkedVariance(d)),
    conclusion: (d) => isConstant(d) && d[0][0].isZero(),
  },
  {
    label: 'B 取值都在 [0,1] ⇒ Var(X) ≤ E(X)',
    premise: (d) => d.every(([v]) => ZERO.le(v) && v.le(ONE)),
    conclusion: (d) => checkedVariance(d).le(mean(d)),
  },
  {
    label: 'C Var(X^2) = 0 ⇒ |X| 以概率 1 取常数',
    premise: (d) => checkedVariance(mapDist(d, (x) => x.mul(x))).isZero(),
    conclusion: (d) => isConstant(mapDist(d, (x) => x.abs())),
  },
  {
    label: 'D Var(X) = 0 ⇒ E(X) = 0',
    premise: (d) => checkedVariance(d).isZero(),
    conclusion: (d) => mean(d).isZero(),
  },
  {
    label: 'E Var(|X|) = Var(X)',
    premise: () => true,
    conclusion: (d) => checkedVariance(mapDist(d, (x) => x.abs())).eq(checkedVariance(d)),
  },
];

function p3Check(): { chosen: number[]; table: string[] } {
  const family = p3Family();
  const chosen: number[] = [];
  const table: string[] = [`检验分布列 ${family.length} 个`];
  p3Claims.forEach((c, i) => {
    let premiseCount = 0;
    let counter: Dist | null = null;
    for (const d of family) {
      if (!c.premise(d)) continue;
      premiseCount++;
      if (!c.conclusion(d) && counter === null) counter = d;
    }
    if (premiseCount === 0) throw new Error(`p3 ${c.label}：没有满足前提的检验分布，检验是空的`);
    if (counter === null) chosen.push(i + 1);
    table.push(`${c.label}：满足前提 ${premiseCount} 个，${counter === null ? '没有反例' : `反例 ${show(counter)}`}`);
  });
  return { chosen, table };
}

// ---- p4：X ~ B(n, p)，E(X) = 6、Var(X) = 4.2 ----

/** n 次独立试验、每次成功的概率 p，逐次卷积得成功次数的分布列（相当于乘积样本空间，不用二项分布的公式）。 */
function successCount(n: number, p: Frac): Dist {
  let probs: Frac[] = [ONE];
  for (let i = 0; i < n; i++) {
    const next: Frac[] = new Array<Frac>(probs.length + 1).fill(ZERO);
    probs.forEach((pr, k) => {
      next[k] = next[k].add(pr.mul(ONE.sub(p)));
      next[k + 1] = next[k + 1].add(pr.mul(p));
    });
    probs = next;
  }
  return makeDist(probs.map((pr, k) => [F(k), pr]));
}

function p4Value(): { n: number; p: Frac; detail: string } {
  // 期望 6 要求 np = 6（期望照分布列逐项求和核过）；p ≤ 1 推出 n ≥ 6。
  // 对 n = 6..60 逐个取 p = 6/n，照定义求方差；方差 = 6(1 − 6/n) 随 n 增大，n > 60 时已超过 5.4 > 4.2。
  const hits: { n: number; p: Frac }[] = [];
  for (let n = 6; n <= 60; n++) {
    const p = F(6, n);
    const d = successCount(n, p);
    if (!mean(d).eq(F(6))) throw new Error(`p4 n=${n} 的期望不是 6`);
    const v = checkedVariance(d);
    if (!v.eq(F(6).mul(ONE.sub(p)))) throw new Error(`p4 n=${n} 的方差不是 np(1−p)`);
    if (v.eq(F(21, 5))) hits.push({ n, p });
  }
  if (hits.length !== 1) throw new Error(`p4 解的个数是 ${hits.length}`);
  const { n, p } = hits[0];
  return { n, p, detail: `n = 6..60 里只有 n = ${n}、p = ${p} 时方差恰为 21/5；n > 60 时 6(1 − 6/n) > 5.4` };
}

export const verification: Verification = {
  lesson: 'math.probability.variance',
  notes: {
    p1:
      '甲：枚举各条船沉与不沉，合成货值的分布列，核出期望都是 7200，照定义求方差，一条、两条船时是 5760000、2880000（有理数精确），1 到 8 条船里只有 4 条时方差是一条船的四分之一；' +
      '乙：到岸船数服从 B(n, 0.9)，方差 0.09n 乘每船货值的平方，两种一致。题面的 19%、10% 也核过。',
    p2:
      '拿四个期望 3、方差 2 的分布列（1、3、5 配 1/4、1/2、1/4；2、5 配 2/3、1/3；0、3、6 配 1/9、7/9、1/9；1、4 配 1/3、2/3），' +
      '各自造出 5 − 3X 和 (2X − 1)^2 的分布列，照定义求前者的方差、后者的期望；四个分布列算出的一样，' +
      '和「Var(5−3X) = 9Var(X)、E((2X−1)^2) = 4E(X^2) − 4E(X) + 1，E(X^2) = Var(X) + [E(X)]^2」只由期望、方差定的道理一致。',
    p3:
      '检验分布列：取值 −2、−1、−1/2、0、1/2、1、2、3 上概率都是 1/6 的整数倍的全部 1716 个，取值 0、1/5、1/3、1/2、2/3、1 上同样的 462 个，' +
      '再加 ±1 各一半、恒取 5、−3 和 3 配 1/4 和 3/4、两点分布、0.001 和 1 配 0.999 和 0.001。' +
      '逐条只看满足前提的分布列找反例：A 的反例如 ±1 各一半（前提只推出 E(X) = 0，不必恒为 0）；D 的反例如恒取 3；E 的反例如 ±1 各一半（|X| 恒为 1，方差 0 ≠ 1）。' +
      'B、C 没有反例，另有证明：B 取值在 [0,1] 时 X^2 ≤ X，Var(X) = E(X^2) − [E(X)]^2 ≤ E(X^2) ≤ E(X)；' +
      'C 方差为 0 当且仅当以概率 1 取常数，用在 X^2 上，X^2 以概率 1 等于某个 c ≥ 0，|X| 就以概率 1 等于 √c。',
    p4:
      'n 次独立试验的成功次数逐次卷积得分布列（不用二项分布的公式），期望 6 定出 p = 6/n；对 n = 6..60 照定义求方差，' +
      '只有 n = 20、p = 3/10 时恰为 21/5；方差又核成 6(1 − 6/n)，随 n 增大，n > 60 时超过 5.4，没有别的解。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Value();
    const r3 = p3Check();
    const r4 = p4Value();
    return {
      p1: { type: 'tuple', value: [r1.one, r1.two, r1.half] },
      p2: { type: 'tuple', value: [r2.a.toNumber(), r2.b.toNumber()] },
      p3: { type: 'choice', value: r3.chosen },
      p4: { type: 'tuple', value: [r4.n, r4.p.toNumber()] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 ${p1Value().detail}`);
  for (const line of p2Value().table) console.log(`p2 ${line}`);
  for (const line of p3Check().table) console.log(`p3 ${line}`);
  console.log(`p4 ${p4Value().detail}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
