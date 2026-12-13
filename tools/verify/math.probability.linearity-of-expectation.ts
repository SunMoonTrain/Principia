// 独立验算 math.probability.linearity-of-expectation 的 p1–p4（简单题、中等题），另核讲解、例题、图里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.linearity-of-expectation.ts
// 不套讲解的「和的期望等于期望的和」：能精确算的，先写出和本身的分布（或把所有等可能的结果数一遍）再照定义求期望；
// 另用固定种子的伪随机数模拟一遍。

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
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  toNumber(): number {
    // 分子分母可能很大：先按 10^-15 的精度做整数除法
    const scale = 10n ** 15n;
    const q = (this.n * scale) / this.d;
    return Number(q) / 1e15;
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
function shuffle<T>(a: T[], r: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** 调和数 H_n，精确。 */
function harmonic(n: number): Frac {
  let s = ZERO;
  for (let k = 1; k <= n; k++) s = s.add(F(1, k));
  return s;
}

// ---- p1：20 道判断题，答对 +5、答错 −2；前 10 道 0.9、后 10 道 0.6；对错可以互相牵连 ----
// 不用线性性：取几种满足「每道答对的概率」的联合分布，写出总分的分布列，照定义求期望。
//  (a) 各道独立：逐道卷积出总分的分布列（有理数精确）。
//  (b) 一根「状态」U 管所有题（U 在 [0,1) 均匀，第 i 道答对 ⇔ U < p_i）：只有三种结果，前后都对、只前 10 道对、全错。
//  (c) 前 10 道同对同错、后 10 道同对同错，两组之间独立。
//  (d) 前 10 道恰好答对 9 道（错的那道等可能是 10 道之一），后 10 道恰好答对 6 道（错的 4 道等可能）：每道的边缘概率仍是 0.9、0.6。

type Dist = Map<string, [Frac, Frac]>; // key -> [取值, 概率]
function addTo(d: Dist, x: Frac, p: Frac): void {
  const k = x.toString();
  const c = d.get(k);
  d.set(k, c ? [x, c[1].add(p)] : [x, p]);
}
function expectOf(d: Dist): Frac {
  let s = ZERO;
  let tot = ZERO;
  for (const [x, p] of d.values()) {
    s = s.add(x.mul(p));
    tot = tot.add(p);
  }
  if (!tot.eq(ONE)) throw new Error('概率和不是 1');
  return s;
}

function p1Value(): { indep: Frac; comono: Frac; blocks: Frac; exact: Frac; mc: number } {
  const ps = [...Array(10).fill(F(9, 10)), ...Array(10).fill(F(6, 10))] as Frac[];
  const score = (right: number): Frac => F(5 * right - 2 * (20 - right));
  // (a) 独立：答对题数的分布列逐道卷积
  let cnt: Frac[] = [ONE];
  for (const p of ps) {
    const nxt: Frac[] = Array(cnt.length + 1).fill(ZERO);
    cnt.forEach((q, k) => {
      nxt[k] = nxt[k].add(q.mul(ONE.sub(p)));
      nxt[k + 1] = nxt[k + 1].add(q.mul(p));
    });
    cnt = nxt;
  }
  const da: Dist = new Map();
  cnt.forEach((q, k) => addTo(da, score(k), q));
  // (b) 同一根 U：U < 0.6 全对（20 道），0.6 ≤ U < 0.9 只前 10 道对，U ≥ 0.9 全错
  const db: Dist = new Map();
  addTo(db, score(20), F(6, 10));
  addTo(db, score(10), F(3, 10));
  addTo(db, score(0), F(1, 10));
  // (c) 两组各自同对同错、组间独立
  const dc: Dist = new Map();
  for (const a of [0, 1]) for (const b of [0, 1]) {
    const pa = a ? F(9, 10) : F(1, 10);
    const pb = b ? F(6, 10) : F(4, 10);
    addTo(dc, score(10 * a + 10 * b), pa.mul(pb));
  }
  // (d) 恰好 9 对、恰好 6 对：总分是常数
  const dd: Dist = new Map();
  addTo(dd, score(15), ONE);
  // 核 (d) 的边缘概率：前 10 道里错的那道等可能，某一道答对的概率 9/10；后 10 道错 4 道，某一道答对的概率 C(9,4)/C(10,4) = 6/10
  const c = (n: number, k: number): number => {
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
    return r;
  };
  if (Math.abs(c(9, 4) / c(10, 4) - 0.6) > 1e-12) throw new Error('p1 (d) 的边缘概率不对');
  const ea = expectOf(da);
  const eb = expectOf(db);
  const ec = expectOf(dc);
  const ed = expectOf(dd);
  if (!ea.eq(eb) || !ea.eq(ec) || !ea.eq(ed)) throw new Error(`p1 四种联合分布的期望不一致：${ea} ${eb} ${ec} ${ed}`);
  // 模拟 (b)
  const r = rng(29001);
  let sum = 0;
  const N = 400_000;
  for (let t = 0; t < N; t++) {
    const u = r();
    let right = 0;
    for (const p of ps) if (u < p.toNumber()) right++;
    sum += 5 * right - 2 * (20 - right);
  }
  return { indep: ea, comono: eb, blocks: ec, exact: ed, mc: sum / N };
}

// ---- p2：五个选项逐条判 ----
// 用有限样本空间上的随机联合分布（样本点 6 个、概率是随机正整数权重归一化、X、Y 的取值是 −4..4 的随机整数）检验恒真的选项；
// 不成立的选项给出具体反例，并照定义（逐个样本点加）算出两边。

interface Sp {
  p: Frac[];
  x: number[];
  y: number[];
}
function E(sp: Sp, f: (i: number) => number): Frac {
  return sp.p.reduce((s, p, i) => s.add(F(f(i)).mul(p)), ZERO);
}
function distOf(sp: Sp, f: (i: number) => number): string {
  const m = new Map<number, Frac>();
  sp.p.forEach((p, i) => {
    const v = f(i);
    m.set(v, (m.get(v) ?? ZERO).add(p));
  });
  return [...m.entries()]
    .filter(([, p]) => !p.eq(ZERO))
    .sort((a, b) => a[0] - b[0])
    .map(([v, p]) => `${v}:${p}`)
    .join(',');
}
function randomSp(r: () => number): Sp {
  const m = 6;
  const ws = Array.from({ length: m }, () => 1 + Math.floor(r() * 9));
  const W = ws.reduce((a, b) => a + b, 0);
  return {
    p: ws.map((w) => F(w, W)),
    x: Array.from({ length: m }, () => Math.floor(r() * 9) - 4),
    y: Array.from({ length: m }, () => Math.floor(r() * 9) - 4),
  };
}
/** 同分布的一对：Y 是 X 在样本点上的一个保概率的重排（样本点等可能，Y(ω) = X(π(ω))）。 */
function randomSameDist(r: () => number): Sp {
  const m = 6;
  const x = Array.from({ length: m }, () => Math.floor(r() * 9) - 4);
  const perm = shuffle([...Array(m).keys()], r);
  return { p: Array(m).fill(F(1, m)), x, y: perm.map((j) => x[j]) };
}

function p2Check(): { label: string; holds: boolean; why: string }[] {
  const r = rng(29002);
  let aOk = true;
  let bOk = true;
  let eFail = 0;
  let cFail = 0;
  let dFail = 0;
  for (let t = 0; t < 20000; t++) {
    const s = randomSameDist(r);
    if (distOf(s, (i) => s.x[i]) !== distOf(s, (i) => s.y[i])) throw new Error('造同分布的一对出错');
    // A：分布列相同 ⇒ E(X − Y) = 0（左边照定义对 X − Y 逐点加）
    if (!E(s, (i) => s.x[i] - s.y[i]).eq(ZERO)) aOk = false;
    // D：分布列相同 ⇒ X + Y 与 2X 同分布？
    if (distOf(s, (i) => s.x[i] + s.y[i]) !== distOf(s, (i) => 2 * s.x[i])) dFail++;
    const g = randomSp(r);
    // B：E(2X − 3Y + 1) 与 2E(X) − 3E(Y) + 1
    const lhs = E(g, (i) => 2 * g.x[i] - 3 * g.y[i] + 1);
    const rhs = F(2).mul(E(g, (i) => g.x[i])).sub(F(3).mul(E(g, (i) => g.y[i]))).add(ONE);
    if (!lhs.eq(rhs)) bOk = false;
    // C：P(X > Y) > 1/2 ⇒ E(X) > E(Y)？
    let pgt = ZERO;
    g.p.forEach((p, i) => {
      if (g.x[i] > g.y[i]) pgt = pgt.add(p);
    });
    const ex = E(g, (i) => g.x[i]);
    const ey = E(g, (i) => g.y[i]);
    if (pgt.toNumber() > 0.5 && !(ex.toNumber() > ey.toNumber())) cFail++;
    // E：E((X+Y)^2) = E(X^2) + E(Y^2)？
    const l2 = E(g, (i) => (g.x[i] + g.y[i]) ** 2);
    const r2 = E(g, (i) => g.x[i] ** 2).add(E(g, (i) => g.y[i] ** 2));
    if (!l2.eq(r2)) eFail++;
  }
  // 具体反例
  // C：两个样本点，概率 0.6、0.4；X = (1, 0)，Y = (0, 100)：P(X > Y) = 0.6，E(X) = 0.6 < E(Y) = 40
  const cEx: Sp = { p: [F(6, 10), F(4, 10)], x: [1, 0], y: [0, 100] };
  const cOk = E(cEx, (i) => cEx.x[i]).toNumber() < E(cEx, (i) => cEx.y[i]).toNumber();
  // D：X 等可能取 ±1，Y = −X：X + Y 恒为 0，2X 取 ±2
  const dEx: Sp = { p: [F(1, 2), F(1, 2)], x: [1, -1], y: [-1, 1] };
  const dOk = distOf(dEx, (i) => dEx.x[i] + dEx.y[i]) !== distOf(dEx, (i) => 2 * dEx.x[i]);
  // E：X = Y 恒为 1：左边 4，右边 2
  const eEx: Sp = { p: [ONE], x: [1], y: [1] };
  const eOk = !E(eEx, (i) => (eEx.x[i] + eEx.y[i]) ** 2).eq(E(eEx, (i) => eEx.x[i] ** 2).add(E(eEx, (i) => eEx.y[i] ** 2)));
  if (!aOk || !bOk || !cOk || !dOk || !eOk || cFail === 0 || dFail === 0 || eFail === 0) throw new Error('p2 的判断出了意外');
  return [
    { label: 'A', holds: true, why: '同分布则期望相同，X − Y 的期望照定义逐点加为 0；20000 个随机同分布对没有反例' },
    { label: 'B', holds: true, why: '20000 个随机有限联合分布上照定义逐点算两边都相等' },
    { label: 'C', holds: false, why: `反例 P = (0.6, 0.4)，X = (1, 0)，Y = (0, 100)；随机例子里另有 ${cFail} 个反例` },
    { label: 'D', holds: false, why: `反例 X 等可能取 ±1、Y = −X；随机同分布对里另有 ${dFail} 个反例` },
    { label: 'E', holds: false, why: `反例 X = Y = 1：左边 4、右边 2；随机例子里另有 ${eFail} 个反例` },
  ];
}

// ---- p3：52 张牌、4 种花色各 13 张，洗乱后相邻同花色的对数的期望 ----
// 不用线性性：52! 种次序里，每种花色序列（13 个 ♠、13 个 ♥……排成的串）都对应 (13!)^4 种次序，所以花色序列等可能。
// 动态规划把所有花色序列数一遍：状态是各花色还剩几张、最后一张的花色，记「序列个数」和「相邻同花色对数的总和」。
function p3Value(): { value: Frac; seqs: bigint; mc: number; mcSe: number } {
  const S = 13;
  const B = S + 1;
  const idx = (a: number, b: number, c: number, d: number, last: number): number => ((((a * B + b) * B + c) * B + d) * 4 + last);
  const size = B ** 4 * 4;
  const cntArr: bigint[] = Array(size).fill(0n);
  const sumArr: bigint[] = Array(size).fill(0n);
  // 已用掉的张数 u = (u0,u1,u2,u3)，按总张数从小到大推
  const byTotal: number[][][] = Array.from({ length: 4 * S + 1 }, () => []);
  for (let a = 0; a <= S; a++) for (let b = 0; b <= S; b++) for (let c = 0; c <= S; c++) for (let d = 0; d <= S; d++) byTotal[a + b + c + d].push([a, b, c, d]);
  // 第一张
  for (let s = 0; s < 4; s++) {
    const u = [0, 0, 0, 0];
    u[s] = 1;
    cntArr[idx(u[0], u[1], u[2], u[3], s)] = 1n;
  }
  for (let t = 1; t < 4 * S; t++) {
    for (const u of byTotal[t]) {
      for (let last = 0; last < 4; last++) {
        const k = idx(u[0], u[1], u[2], u[3], last);
        const cn = cntArr[k];
        if (cn === 0n) continue;
        const sm = sumArr[k];
        for (let s = 0; s < 4; s++) {
          if (u[s] === S) continue;
          const v = [...u];
          v[s]++;
          const k2 = idx(v[0], v[1], v[2], v[3], s);
          cntArr[k2] += cn;
          sumArr[k2] += sm + (s === last ? cn : 0n);
        }
      }
    }
  }
  let seqs = 0n;
  let pairs = 0n;
  for (let last = 0; last < 4; last++) {
    seqs += cntArr[idx(S, S, S, S, last)];
    pairs += sumArr[idx(S, S, S, S, last)];
  }
  // 核对序列个数是多项式系数 52!/(13!)^4
  const fact = (n: number): bigint => {
    let r = 1n;
    for (let i = 2n; i <= BigInt(n); i++) r *= i;
    return r;
  };
  if (seqs !== fact(52) / fact(13) ** 4n) throw new Error('p3 花色序列个数不对');
  const value = new Frac(pairs, seqs);
  // 模拟
  const r = rng(29003);
  const deck = Array.from({ length: 52 }, (_, i) => i % 4);
  const N = 200_000;
  let s1 = 0;
  let s2 = 0;
  for (let t = 0; t < N; t++) {
    shuffle(deck, r);
    let c = 0;
    for (let i = 0; i < 51; i++) if (deck[i] === deck[i + 1]) c++;
    s1 += c;
    s2 += c * c;
  }
  const mc = s1 / N;
  const mcSe = Math.sqrt((s2 / N - mc * mc) / N);
  return { value, seqs, mc, mcSe };
}

// ---- p4：100 年、名次的 100! 种排法等可能，破纪录（比以前每年都多，第 1 年也算）的年数的期望 ----
// 小的 n 把 n! 种排法全数一遍，得出精确的期望，核对它就是 1 + 1/2 + … + 1/n；n = 100 用精确的 H_100，另用随机排列模拟。
function recordsOf(a: number[]): number {
  let best = -Infinity;
  let c = 0;
  for (const v of a) if (v > best) {
    best = v;
    c++;
  }
  return c;
}
function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out;
}
function p4Value(): { value: Frac; small: string; mc: number; mcSe: number } {
  const small: string[] = [];
  for (let n = 1; n <= 8; n++) {
    const ps = permutations(n);
    const tot = ps.reduce((s, p) => s + recordsOf(p), 0);
    const ex = F(tot, ps.length);
    if (!ex.eq(harmonic(n))) throw new Error(`p4 n = ${n} 枚举的期望 ${ex} 不是 H_n`);
    small.push(`${n}:${ex}`);
  }
  const value = harmonic(100);
  const r = rng(29004);
  const N = 200_000;
  const a = [...Array(100).keys()];
  let s1 = 0;
  let s2 = 0;
  for (let t = 0; t < N; t++) {
    shuffle(a, r);
    const c = recordsOf(a);
    s1 += c;
    s2 += c * c;
  }
  const mc = s1 / N;
  return { value, small: small.join(' '), mc, mcSe: Math.sqrt((s2 / N - mc * mc) / N) };
}

// ---- 讲解、例题、图里的数（不进比对，单独运行时打印） ----
function lessonNumbers(): string[] {
  const out: string[] = [];
  const H108 = harmonic(108).toNumber();
  const H54 = harmonic(54).toNumber();
  out.push(`例 1：108·H_108 = ${(108 * H108).toFixed(4)}，是 108 的 ${H108.toFixed(4)} 倍；前 54 种 108(H_108 − H_54) = ${(108 * (H108 - H54)).toFixed(4)}；后 54 种 108·H_54 = ${(108 * H54).toFixed(4)}；后一半占 ${((H54 / H108) * 100).toFixed(2)}%，前一半占 ${(((H108 - H54) / H108) * 100).toFixed(2)}%`);
  // 例 1 模拟
  const r = rng(29005);
  const N = 40_000;
  let tot = 0;
  let first = 0;
  for (let t = 0; t < N; t++) {
    const seen = new Uint8Array(108);
    let have = 0;
    let packs = 0;
    while (have < 108) {
      packs++;
      const c = Math.floor(r() * 108);
      if (!seen[c]) {
        seen[c] = 1;
        have++;
        if (have === 54) first += packs;
      }
    }
    tot += packs;
  }
  out.push(`例 1 模拟 ${N} 套：平均 ${(tot / N).toFixed(2)} 包，前 54 种 ${(first / N).toFixed(2)} 包`);
  // 例 2
  const e2 = 1000 * 0.999 ** 1000;
  let empt = 0;
  const M = 20_000;
  for (let t = 0; t < M; t++) {
    const b = new Uint8Array(1000);
    for (let k = 0; k < 1000; k++) b[Math.floor(r() * 1000)] = 1;
    for (let k = 0; k < 1000; k++) if (!b[k]) empt++;
  }
  out.push(`例 2：1000·0.999^1000 = ${e2.toFixed(4)}（${(e2 / 10).toFixed(3)}%，1/e = ${(1 / Math.E).toFixed(5)}）；模拟 ${M} 次平均 ${(empt / M).toFixed(2)} 个空桶`);
  // 图：n·H_n 与 x ln x + 0.5772x 的差，n = 1..60
  let maxGap = -Infinity;
  let minGap = Infinity;
  let maxAt = 0;
  for (let n = 1; n <= 60; n++) {
    const g = n * harmonic(n).toNumber() - (n * Math.log(n) + 0.5772 * n);
    if (g > maxGap) {
      maxGap = g;
      maxAt = n;
    }
    minGap = Math.min(minGap, g);
  }
  out.push(`图：绿点减蓝线在 n = 1..60 上介于 ${minGap.toFixed(5)} 和 ${maxGap.toFixed(5)}（最大在 n = ${maxAt}）；60·H_60 = ${(60 * harmonic(60).toNumber()).toFixed(2)}，蓝线在 x = 62 是 ${(62 * Math.log(62) + 0.5772 * 62).toFixed(2)}，y 轴上限 300`);
  // 绿点的凸性：相邻差 (n+1)H_{n+1} − nH_n 递增
  let convex = true;
  for (let n = 1; n < 60; n++) {
    const d1 = (n + 1) * harmonic(n + 1).toNumber() - n * harmonic(n).toNumber();
    const d2 = (n + 2) * harmonic(n + 2).toNumber() - (n + 1) * harmonic(n + 1).toNumber();
    if (!(d2 > d1)) convex = false;
  }
  out.push(`图：绿点相邻差递增（往上弯）：${convex}`);
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.linearity-of-expectation',
  notes: {
    p1:
      '不套线性性：取四种满足「每道答对的概率前 10 道 0.9、后 10 道 0.6」的联合分布——各道独立（逐道卷积出答对题数的分布列）、' +
      '一根 U 管所有题（U < p_i 则答对）、两组各自同对同错、前 10 道恰对 9 道且后 10 道恰对 6 道——各写出总分 5·对 − 2·错 的分布列照定义求期望，' +
      '四种都是 65；另模拟第二种 40 万次。题面给的边缘概率就够了。',
    p2:
      '在固定种子的 20000 个随机有限联合分布（6 个样本点、取值 −4..4）上照定义逐点算：A（同分布对，Y 是 X 在等可能样本点上的重排）、B 没有反例；' +
      'C 反例 P = (0.6, 0.4)、X = (1, 0)、Y = (0, 100)；D 反例 X 等可能取 ±1、Y = −X；E 反例 X = Y = 1（4 ≠ 2）。选 A、B。',
    p3:
      '52! 种次序里花色序列等可能（每个对应 (13!)^4 种），动态规划把 52!/(13!)^4 个花色序列全数一遍，累计相邻同花色的对数，平均恰是 12；另模拟 20 万副。',
    p4:
      'n ≤ 8 把 n! 种名次排法全数一遍，破纪录年数的平均恰是 1 + 1/2 + … + 1/n；n = 100 取精确的 H_100 ≈ 5.18738；另随机排列模拟 20 万次。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    const r4 = p4Value();
    return {
      p1: { type: 'number', value: r1.indep.toNumber() },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'number', value: r3.value.toNumber() },
      p4: { type: 'number', value: r4.value.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 独立 ${r1.indep}，一根 U ${r1.comono}，两组同对同错 ${r1.blocks}，恰对 9、6 道 ${r1.exact}；模拟 ${r1.mc.toFixed(3)}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不一定成立'}；${o.why}`);
  const r3 = p3Value();
  console.log(`p3 精确 ${r3.value}（花色序列 ${r3.seqs} 个），模拟 ${r3.mc.toFixed(4)} ± ${r3.mcSe.toFixed(4)}；每副当作放回地猜 51/4 = ${51 / 4}`);
  const r4 = p4Value();
  console.log(`p4 H_100 = ${r4.value.toNumber().toFixed(10)}，小 n 枚举 ${r4.small}；模拟 ${r4.mc.toFixed(4)} ± ${r4.mcSe.toFixed(4)}`);
  for (const l of lessonNumbers()) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
