// 独立验算 math.probability.random-variables 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.random-variables.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

function ints(lo: number, hi: number): number[] {
  return Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
}

// ---- 精确的分数（大整数），概率都照分数算，最后才换成小数 ----

interface Frac {
  p: bigint;
  q: bigint; // > 0
}

function gcdBig(a: bigint, b: bigint): bigint {
  if (a < 0n) a = -a;
  if (b < 0n) b = -b;
  while (b) [a, b] = [b, a % b];
  return a;
}

function frac(p: bigint, q = 1n): Frac {
  if (q === 0n) throw new Error('分母是 0');
  if (q < 0n) [p, q] = [-p, -q];
  const g = gcdBig(p, q) || 1n;
  return { p: p / g, q: q / g };
}
const add = (a: Frac, b: Frac): Frac => frac(a.p * b.q + b.p * a.q, a.q * b.q);
const sub = (a: Frac, b: Frac): Frac => frac(a.p * b.q - b.p * a.q, a.q * b.q);
const mul = (a: Frac, b: Frac): Frac => frac(a.p * b.p, a.q * b.q);
const div = (a: Frac, b: Frac): Frac => frac(a.p * b.q, a.q * b.p);
const same = (a: Frac, b: Frac): boolean => a.p === b.p && a.q === b.q;
const toNumber = (a: Frac): number => Number(a.p) / Number(a.q);
const ZERO = frac(0n);
const ONE = frac(1n);

// ---- p1：{1,…,n} 的全部 4 元子集逐个写出来 ----

function combinations(items: number[], k: number): number[][] {
  if (k === 0) return [[]];
  if (items.length < k) return [];
  const [head, ...rest] = items;
  return [...combinations(rest, k - 1).map((c) => [head, ...c]), ...combinations(rest, k)];
}

// ---- p2：三颗骰子的六个面 ----

const DICE = { red: [3, 3, 3, 3, 3, 6], blue: [2, 2, 2, 5, 5, 5], green: [1, 4, 4, 4, 4, 4] };
type Die = keyof typeof DICE;

// ---- p3：有限样本空间上的事件、指示函数，照定义算分布 ----

interface Space {
  points: number[];
  weight: Frac[]; // 各样本点的概率，和为 1（允许有概率为 0 的样本点）
}

type RV = (w: number) => number;

/** 分布：取值 → 概率（只记概率不为 0 的取值）。 */
function distribution(space: Space, X: RV): Map<number, Frac> {
  const out = new Map<number, Frac>();
  for (const w of space.points) {
    const v = X(w);
    out.set(v, add(out.get(v) ?? ZERO, space.weight[w]));
  }
  for (const [v, pr] of [...out]) if (same(pr, ZERO)) out.delete(v);
  return out;
}

/** 讲解的定义：0 < p < 1，P(X = 1) = p，P(X = 0) = 1 − p。 */
function isBernoulli(space: Space, X: RV): boolean {
  const d = distribution(space, X);
  const p1 = d.get(1) ?? ZERO;
  const p0 = d.get(0) ?? ZERO;
  return p1.p > 0n && p1.p < p1.q && same(p0, sub(ONE, p1));
}

function prob(space: Space, A: Set<number>): Frac {
  return space.points.reduce((s, w) => (A.has(w) ? add(s, space.weight[w]) : s), ZERO);
}

function subsetsOf(u: number[]): Set<number>[] {
  const out: Set<number>[] = [];
  for (let mask = 0; mask < 1 << u.length; mask++) out.push(new Set(u.filter((_, i) => (mask >> i) & 1)));
  return out;
}

const ind = (A: Set<number>): RV => (w) => (A.has(w) ? 1 : 0);

/** 五个选项，各是 A、B 的指示函数拼成的随机变量。 */
const P3_OPTIONS: ((A: Set<number>, B: Set<number>) => RV)[] = [
  (A) => (w) => 1 - ind(A)(w),
  (A, B) => (w) => ind(A)(w) + ind(B)(w),
  (A) => (w) => 2 * ind(A)(w),
  (A, B) => (w) => ind(A)(w) * ind(B)(w),
  (A, B) => (w) => ind(A)(w) + ind(B)(w) - ind(A)(w) * ind(B)(w),
];

/** 几组样本点的权重（4 个样本点），含等可能、不等可能和带概率为 0 的样本点的。 */
const WEIGHTS: bigint[][] = [
  [1n, 1n, 1n, 1n],
  [1n, 2n, 3n, 4n],
  [5n, 1n, 1n, 3n],
  [1n, 0n, 2n, 1n],
  [0n, 1n, 1n, 1n],
  [3n, 1n, 0n, 0n],
];

// ---- p4：P(X = k) = c/((2k − 1)(2k + 1)) ----

const term4 = (k: number): Frac => frac(1n, BigInt((2 * k - 1) * (2 * k + 1)));

export const verification: Verification = {
  lesson: 'math.probability.random-variables',
  notes: {
    p1:
      '对 n = 14 到 40，把 {1,…,n} 的全部 4 元子集逐个写出来（等可能），数最大数不超过 14 的个数，除以总数，找出概率不小于 0.05 的最大的 n；' +
      '再按一辆一辆地缴获，用乘法 (14/n)(13/(n−1))(12/(n−2))(11/(n−3)) 精确地算，n 一直试到 2000，每个 n 都要越来越小，两种办法对照。' +
      '解答里 n = 20、27、28、40 的概率，错算成 P(X = 14) 时的 20，n = 28 时小于 1/16，也一起核。',
    p2:
      '两颗骰子的 36 对面逐对比大小，数前一颗大的对数，超过 18 就是过半，并核对没有平局；' +
      '再由各自的分布列算 Σ_{x>y} P(X=x)P(Y=y)（精确分数）对照。选项 D：对先挑的每一颗，看对手有没有一颗赢的机会过半。',
    p3:
      '在 4 个样本点的有限样本空间上取 6 组权重（等可能、不等可能、带概率为 0 的样本点），枚举全部事件对 (A, B)，' +
      '只留 P(A∩B) > 0、P(A∪B) < 1 的，五个随机变量逐个照定义算分布，按讲解的两点分布（0 < p < 1，P(X=1) = p，P(X=0) = 1 − p）判；组组都服从的才算。' +
      'A 是 1 − 1_A = 1_{Aᶜ}，D 是 1_{A∩B}，E 是 1_{A∪B}，取值只有 0、1，条件给出 0 < P(A∩B) ≤ P(A)、P(A∪B) < 1，参数都在 (0,1) 里；' +
      'B 在 A∩B 上取 2，P(B=2) = P(A∩B) > 0；C 在 A 上取 2，P(A) > 0；这两个在每一组里都不服从（脚本同时核对这一点）。',
    p4:
      '先由概率之和是 1 定 c：1/((2k−1)(2k+1)) = ½(1/(2k−1) − 1/(2k+1))，前 N 项和是 ½(1 − 1/(2N+1))，趋于 ½，所以 c = 2。' +
      '用分数精确地加前 N 项核对裂项（N = 1 到 200 逐个比），再数值加到 N = 10⁶ 看趋于 ½。' +
      'P(3 ≤ X ≤ 7) = 2·Σ_{k=3}^{7} 1/((2k−1)(2k+1))，用分数精确算，等于 1/5 − 1/15 = 2/15。',
  },
  compute() {
    // ---- p1 ----
    const LIMIT = frac(1n, 20n);
    const atLeast = (a: Frac, b: Frac): boolean => sub(a, b).p >= 0n;
    /** 一辆一辆地缴获，每辆的编号都不超过 14 的概率。 */
    const bySteps = (n: number): Frac =>
      ints(0, 3).reduce((s, i) => mul(s, frac(BigInt(14 - i), BigInt(n - i))), ONE);
    let p1 = 0;
    let wrongExact = 0; // 把 P(X ≤ 14) 错算成 P(X = 14) 时得到的上限
    for (let n = 14; n <= 40; n++) {
      const all = combinations(ints(1, n), 4);
      const share = (pred: (max: number) => boolean): Frac =>
        frac(BigInt(all.filter((c) => pred(Math.max(...c))).length), BigInt(all.length));
      const small = share((max) => max <= 14);
      if (!same(small, bySteps(n))) throw new Error(`p1：总数 ${n} 时枚举和一辆一辆相乘不一致`);
      if (atLeast(small, LIMIT)) p1 = n;
      if (atLeast(share((max) => max === 14), LIMIT)) wrongExact = n;
    }
    let bySearch = 0;
    for (let n = 14; n <= 2000; n++) {
      if (n > 14 && atLeast(bySteps(n), bySteps(n - 1))) throw new Error('p1：概率没有随总数变小');
      if (atLeast(bySteps(n), LIMIT)) bySearch = n;
    }
    if (p1 !== bySearch) throw new Error('p1：两种办法找到的上限不一致');
    if (wrongExact !== 20) throw new Error('p1：解答里常见错法的 20 不对');
    const shown: [number, string][] = [[20, '0.207'], [27, '0.057'], [28, '0.049'], [40, '0.011']];
    for (const [n, text] of shown)
      if (toNumber(bySteps(n)).toFixed(3) !== text) throw new Error(`p1：总数 ${n} 时不是 ${text}`);
    if (atLeast(bySteps(28), frac(1n, 16n))) throw new Error('p1：总数 28 时不小于 1/16');

    // ---- p2 ----
    const dieSpace: Space = { points: ints(0, 5), weight: ints(0, 5).map(() => frac(1n, 6n)) };
    const winPairs = (a: Die, b: Die): number => {
      let win = 0;
      for (const x of DICE[a])
        for (const y of DICE[b]) {
          if (x === y) throw new Error('p2：有平局');
          if (x > y) win++;
        }
      let viaTable = ZERO;
      for (const [x, px] of distribution(dieSpace, (w) => DICE[a][w]))
        for (const [y, py] of distribution(dieSpace, (w) => DICE[b][w])) if (x > y) viaTable = add(viaTable, mul(px, py));
      if (!same(viaTable, frac(BigInt(win), 36n))) throw new Error('p2：数对数和用分布列算不一致');
      return win;
    };
    const dice = Object.keys(DICE) as Die[];
    if (dice.some((d) => DICE[d].reduce((s, x) => s + x, 0) !== 21)) throw new Error('p2：有一颗骰子的点数之和不是 21');
    const p2 = trueOptions([
      winPairs('red', 'green') > 18,
      winPairs('red', 'blue') > 18,
      winPairs('blue', 'green') > 18,
      dice.some((first) => dice.every((second) => second === first || winPairs(second, first) <= 18)),
    ]);

    // ---- p3 ----
    const verdict = P3_OPTIONS.map(() => true);
    const everBernoulli = P3_OPTIONS.map(() => false);
    let pairs = 0;
    for (const ws of WEIGHTS) {
      const total = ws.reduce((s, x) => s + x, 0n);
      const space: Space = { points: ints(0, 3), weight: ws.map((x) => frac(x, total)) };
      const events = subsetsOf(space.points);
      for (const A of events)
        for (const B of events) {
          const inter = new Set([...A].filter((w) => B.has(w)));
          const union = new Set([...A, ...B]);
          const pi = prob(space, inter);
          const pu = prob(space, union);
          if (!(pi.p > 0n) || !(pu.p < pu.q)) continue;
          pairs++;
          P3_OPTIONS.forEach((opt, i) => {
            const b = isBernoulli(space, opt(A, B));
            if (!b) verdict[i] = false;
            else everBernoulli[i] = true;
          });
        }
    }
    if (pairs < 100) throw new Error('p3：满足条件的事件对比预期少');
    // B、C 在每一组里都不服从（取值 2 的概率为正），不是碰巧没找到例子
    if (everBernoulli[1] || everBernoulli[2]) throw new Error('p3：B 或 C 在某一组里服从两点分布，和手算不一致');
    const p3 = trueOptions(verdict);

    // ---- p4 ----
    let partial = ZERO;
    for (let N = 1; N <= 200; N++) {
      partial = add(partial, term4(N));
      const closed = mul(frac(1n, 2n), sub(ONE, frac(1n, BigInt(2 * N + 1))));
      if (!same(partial, closed)) throw new Error(`p4：前 ${N} 项和和裂项公式不一致`);
    }
    let s = 0;
    for (let k = 1; k <= 1_000_000; k++) s += 1 / ((2 * k - 1) * (2 * k + 1));
    if (Math.abs(s - 0.5) > 1e-6) throw new Error(`p4：数值部分和 ${s} 不趋于 1/2`);
    const c = div(ONE, frac(1n, 2n));
    if (!same(c, frac(2n))) throw new Error('p4：c 不是 2');
    let window = ZERO;
    for (let k = 3; k <= 7; k++) window = add(window, term4(k));
    const p4Frac = mul(c, window);
    if (!same(p4Frac, sub(frac(1n, 5n), frac(1n, 15n)))) throw new Error('p4：和 1/5 − 1/15 不一致');
    const p4 = toNumber(p4Frac);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
