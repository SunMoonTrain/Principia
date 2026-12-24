// 独立验算 math.probability.discrete-distributions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.discrete-distributions.ts
// 概率都用精确的有理数（BigInt 分子分母）算，最后才换成小数。
// 「相互独立的几次试验」按定义造乘积样本空间：每个结果序列的概率是各次概率之积，逐个枚举结果序列求和；
// 「等可能」的按数样本点算。二项分布的公式只在 p2 判「服从 B(n, p)」时当定义用。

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
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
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

function binom(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  let r = 1n;
  for (let i = 1; i <= k; i++) r = (r * BigInt(n - k + i)) / BigInt(i);
  return r;
}

/** 分布：取值 → 概率（只记概率不为 0 的取值）。 */
type Dist = Map<number, Frac>;

function addTo(d: Dist, v: number, pr: Frac): void {
  d.set(v, (d.get(v) ?? ZERO).add(pr));
}

function clean(d: Dist): Dist {
  const out: Dist = new Map();
  for (const [v, pr] of [...d].sort((a, b) => a[0] - b[0])) if (!pr.isZero()) out.set(v, pr);
  return out;
}

function show(d: Dist): string {
  return [...d].map(([v, pr]) => `${v}:${pr}`).join(' ');
}

/** 相互独立的 n 次试验，第 i 次成功的概率是 ps[i]：枚举 2^n 个成功、失败的序列，序列的概率是各次之积，数成功次数。 */
function successCountByProduct(ps: Frac[]): Dist {
  const n = ps.length;
  const d: Dist = new Map();
  for (let mask = 0; mask < 1 << n; mask++) {
    let pr = ONE;
    let k = 0;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) {
        pr = pr.mul(ps[i]);
        k++;
      } else pr = pr.mul(ONE.sub(ps[i]));
    }
    addTo(d, k, pr);
  }
  return clean(d);
}

/**
 * 判一个取非负整数值的分布是不是某个 B(n, p)。
 * 0 < p < 1 时 B(n, p) 在 0..n 上处处为正，所以 n 只能是取值的最大值 m，p 只能是均值 ÷ m；再逐个 k 比公式。
 * p = 0、p = 1 的退化情形（恒取 0 或恒取 n）也算进去。
 */
function binomialParams(d: Dist): { n: number; p: Frac } | null {
  const vals = [...d.keys()];
  if (vals.some((v) => !Number.isInteger(v) || v < 0)) return null;
  const m = Math.max(...vals);
  if (vals.length === 1) return { n: m, p: m === 0 ? ZERO : ONE };
  let mean = ZERO;
  for (const [v, pr] of d) mean = mean.add(F(v).mul(pr));
  const p = mean.div(F(m));
  for (let k = 0; k <= m; k++) {
    const want = new Frac(binom(m, k)).mul(p.pow(k)).mul(ONE.sub(p).pow(m - k));
    if (!(d.get(k) ?? ZERO).eq(want)) return null;
  }
  return { n: m, p };
}

// ---- p1：佩皮斯的赌。掷 n 颗骰子，至少 m 个 6 点 ----

/** 甲：公式，1 减去 0..m−1 个 6 点的概率。乙：一颗一颗地掷，逐颗更新 6 点个数的分布，再加起不少于 m 的。 */
function p1Win(n: number, m: number, p: Frac): Frac {
  let lose = ZERO;
  for (let k = 0; k < m; k++) lose = lose.add(new Frac(binom(n, k)).mul(p.pow(k)).mul(ONE.sub(p).pow(n - k)));
  let d: Dist = new Map([[0, ONE]]);
  for (let i = 0; i < n; i++) {
    const next: Dist = new Map();
    for (const [v, pr] of d) {
      addTo(next, v + 1, pr.mul(p));
      addTo(next, v, pr.mul(ONE.sub(p)));
    }
    d = next;
  }
  let win = ZERO;
  for (const [v, pr] of d) if (v >= m) win = win.add(pr);
  if (!win.eq(ONE.sub(lose))) throw new Error(`p1 掷 ${n} 颗：两种算法不一致`);
  return win;
}

function p1Value(): { six: Frac; twelve: Frac; eighteen: Frac } {
  const p = F(1, 6);
  const r = { six: p1Win(6, 1, p), twelve: p1Win(12, 2, p), eighteen: p1Win(18, 3, p) };
  // 12 颗以内还可以用乘积样本空间逐个枚举结果序列核对
  let byProduct = ZERO;
  for (const [v, pr] of successCountByProduct(Array.from({ length: 12 }, () => p))) if (v >= 2) byProduct = byProduct.add(pr);
  if (!byProduct.eq(r.twelve)) throw new Error('p1 掷 12 颗：枚举和公式不一致');
  // 解答里说的：6 点的概率是 1/4 时，乙反而比甲容易赢
  if (!(p1Win(12, 2, F(1, 4)).toNumber() > p1Win(6, 1, F(1, 4)).toNumber())) throw new Error('p1 灌铅骰子的比较不对');
  return r;
}

// ---- p2：五个随机变量，逐个按题意造出精确的分布，再判是不是 B(n, p) ----

/** A：均匀骰子独立掷 8 次，6^8 个点数序列等可能，数点数是 1 或 6 的次数。 */
function p2A(): Dist {
  const counts = new Array<number>(9).fill(0);
  const total = 6 ** 8;
  for (let code = 0; code < total; code++) {
    let c = code;
    let k = 0;
    for (let i = 0; i < 8; i++) {
      const face = (c % 6) + 1;
      c = Math.floor(c / 6);
      if (face === 1 || face === 6) k++;
    }
    counts[k]++;
  }
  const d: Dist = new Map();
  counts.forEach((c, k) => addTo(d, k, F(c, total)));
  return clean(d);
}

/** B：8 个球编号 1–8，1–5 号红；放回摸 4 次，8^4 个分先后的结果等可能，数红球次数。 */
function p2B(): Dist {
  const counts = new Array<number>(5).fill(0);
  const total = 8 ** 4;
  for (let code = 0; code < total; code++) {
    let c = code;
    let k = 0;
    for (let i = 0; i < 4; i++) {
      if ((c % 8) + 1 <= 5) k++;
      c = Math.floor(c / 8);
    }
    counts[k]++;
  }
  const d: Dist = new Map();
  counts.forEach((c, k) => addTo(d, k, F(c, total)));
  return clean(d);
}

/** C：10 封信装进 10 个信封，10! 种装法等可能，逐个枚举排列数装对（不动点）的封数。 */
function p2C(): Dist {
  const n = 10;
  const counts = new Array<number>(n + 1).fill(0);
  const used = new Array<boolean>(n).fill(false);
  const go = (pos: number, fixed: number): void => {
    if (pos === n) {
      counts[fixed]++;
      return;
    }
    for (let v = 0; v < n; v++) {
      if (used[v]) continue;
      used[v] = true;
      go(pos + 1, fixed + (v === pos ? 1 : 0));
      used[v] = false;
    }
  };
  go(0, 0);
  let total = 1;
  for (let i = 2; i <= n; i++) total *= i;
  if (counts.reduce((a, b) => a + b, 0) !== total) throw new Error('p2 C 排列没数全');
  const d: Dist = new Map();
  counts.forEach((c, k) => addTo(d, k, F(c, total)));
  return clean(d);
}

/** D：X ~ B(8, 1/6)（按定义的公式给出分布），再看 8 − X；另用 6^8 个点数序列数「1 点」的次数核对 X 的分布。 */
function p2D(): Dist {
  const dX: Dist = new Map();
  for (let k = 0; k <= 8; k++) addTo(dX, k, new Frac(binom(8, k)).mul(F(1, 6).pow(k)).mul(F(5, 6).pow(8 - k)));
  const byDice = successCountByProduct(Array.from({ length: 8 }, () => F(1, 6)));
  for (let k = 0; k <= 8; k++) if (!(dX.get(k) ?? ZERO).eq(byDice.get(k) ?? ZERO)) throw new Error('p2 D 公式和乘积样本空间不一致');
  const d: Dist = new Map();
  for (const [k, pr] of dX) addTo(d, 8 - k, pr);
  return clean(d);
}

/** E：两次投篮相互独立，命中的概率 0.9、0.5，数命中次数。 */
function p2E(): Dist {
  return successCountByProduct([F(9, 10), F(1, 2)]);
}

function p2Check(): { chosen: number[]; table: string[] } {
  const options: { label: string; dist: () => Dist }[] = [
    { label: 'A 骰子 8 次里 1 或 6 的次数', dist: p2A },
    { label: 'B 放回摸 4 次的红球数', dist: p2B },
    { label: 'C 10 封信装对的封数', dist: p2C },
    { label: 'D B(8,1/6) 的 8 − X', dist: p2D },
    { label: 'E 0.9、0.5 两次投篮的命中数', dist: p2E },
  ];
  const chosen: number[] = [];
  const table: string[] = [];
  options.forEach((o, i) => {
    const d = o.dist();
    const r = binomialParams(d);
    if (r) chosen.push(i + 1);
    const brief = d.size <= 5 ? show(d) : `取值 ${[...d.keys()].join(',')}`;
    table.push(`${o.label}：${brief}；${r ? `是 B(${r.n}, ${r.p})` : '不是二项分布'}`);
  });
  return { chosen, table };
}

// ---- p3：转盘红 0.15、黄 0.25、白 0.6，转到第一次红或黄为止，最后一次是红 ----

function p3Value(): { value: Frac; detail: string } {
  const red = F(15, 100);
  const yellow = F(25, 100);
  const white = ONE.sub(red).sub(yellow);
  // 第一步分析：记 r = P(最后一次是红)。第一次转出红就是；黄就不是；白则从头再来（以后各次和前面独立），
  // r = 0.15 + 0.6 r，系数 1 − 0.6 ≠ 0，解唯一
  const r = red.div(ONE.sub(white));
  // 直接加：第 k 次才第一次不是白、而且是红，概率 0.6^(k−1)·0.15；部分和到 K，余项不超过 0.6^K
  let partial = ZERO;
  let stopAll = ZERO;
  const K = 120;
  for (let k = 1; k <= K; k++) {
    partial = partial.add(white.pow(k - 1).mul(red));
    stopAll = stopAll.add(white.pow(k - 1).mul(red.add(yellow)));
  }
  const gap = r.sub(partial).toNumber();
  const tail = white.pow(K).toNumber();
  if (!(gap >= 0 && gap <= tail)) throw new Error('p3 部分和和解出的值对不上');
  // 「总会停」：前 K 次里停下的概率 = 1 − 0.6^K
  if (!stopAll.eq(ONE.sub(white.pow(K)))) throw new Error('p3 停下的概率不对');
  return { value: r, detail: `r = ${r}；部分和到 K=${K} 差 ${gap.toExponential(2)}，余项界 ${tail.toExponential(2)}` };
}

// ---- p4：每局甲胜 0.6、各局独立，先胜三局者胜；按真实的停赛过程逐局递归 ----

function p4Value(): { value: Frac; byLength: Frac[]; viaFive: Frac } {
  const a = F(6, 10);
  const b = ONE.sub(a);
  const byLength = [ZERO, ZERO, ZERO]; // 甲在第 3、4、5 局结束时获胜的概率
  const go = (wa: number, wb: number, pr: Frac): void => {
    if (wa === 3) {
      const len = wa + wb;
      byLength[len - 3] = byLength[len - 3].add(pr);
      return;
    }
    if (wb === 3) return;
    go(wa + 1, wb, pr.mul(a));
    go(wa, wb + 1, pr.mul(b));
  };
  go(0, 0, ONE);
  const value = byLength.reduce((s, x) => s.add(x), ZERO);
  // 核对：假想 5 局都下完，甲胜至少 3 局（乘积样本空间，32 个序列）
  const five = successCountByProduct(Array.from({ length: 5 }, () => a));
  const viaFive = [3, 4, 5].reduce((s, k) => s.add(five.get(k) ?? ZERO), ZERO);
  if (!value.eq(viaFive)) throw new Error('p4 停赛过程和「5 局下完至少胜 3 局」不一致');
  return { value, byLength, viaFive };
}

export const verification: Verification = {
  lesson: 'math.probability.discrete-distributions',
  notes: {
    p1:
      '掷 12 颗至少两个 6 点、掷 18 颗至少三个 6 点：用公式算 1 减去不够的概率，再一颗一颗地掷、逐颗更新个数的分布来加，有理数精确地对照；' +
      '掷 12 颗的另枚举 2^12 个是不是 6 点的序列核对。',
    p2:
      '逐个造出精确的分布再判：A 枚举 6^8 个等可能的点数序列数 1 或 6 的次数；B 球编号 1–8、1–5 号红，枚举 8^4 个等可能的结果数红球；' +
      'C 枚举 10! 个排列数不动点；D 由 B(8,1/6) 的公式给 X（另用乘积样本空间核对）再取 8 − X；E 两次独立投篮的 4 个结果按乘积给概率。' +
      '判法：0 < p < 1 时 B(n,p) 在 0..n 上处处为正，n 只能是最大取值、p 只能是均值 ÷ n，再逐个 k 比公式（退化的也算进去）。' +
      '结果 A 是 B(8,1/3)，B 是 B(4,5/8)，D 是 B(8,5/6)；C 的 P(X=9)=0 而 P(X=10)>0，E 的分布 0.05、0.5、0.45 不是 B(2,p)。',
    p3:
      '第一步分析：r = P(最后一次是红) 满足 r = 0.15 + 0.6r，解得 r = 0.15/0.4；' +
      '另把「前 k − 1 次白、第 k 次红」的概率 0.6^(k−1)·0.15 加到 k = 120，和 r 之差落在余项界 0.6^120 以内，并核对前 120 次停下的概率是 1 − 0.6^120（有理数精确）。',
    p4:
      '照比赛规则逐局递归（谁先到 3 胜就停），每条比赛过程的概率是各局之积，按甲在第 3、4、5 局获胜分开加：0.216 + 0.2592 + 0.20736；' +
      '再和「假想 5 局都下完、甲至少胜 3 局」的 32 个序列之和对照，两者相等。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'tuple', value: [r1.twelve.toNumber(), r1.eighteen.toNumber()] },
      p2: { type: 'choice', value: r2.chosen },
      p3: { type: 'number', value: r3.value.toNumber() },
      p4: { type: 'number', value: r4.value.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 掷 6、12、18 颗：${r1.six.toNumber()}、${r1.twelve.toNumber()}、${r1.eighteen.toNumber()}`);
  for (const line of p2Check().table) console.log(`p2 ${line}`);
  console.log(`p3 ${p3Value().detail}`);
  const r4 = p4Value();
  console.log(`p4 分局 ${r4.byLength.map(String).join('、')}，合计 ${r4.value}，5 局下完 ${r4.viaFive}`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
