// 独立验算 math.abstract-algebra.finite-abelian-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.finite-abelian-groups.ts
//
// 另外顺带核讲解、例题和难题、思考题里的事实（不对时直接抛错）：
// - 讲解：1000000 个元素的有 121 种；243 个元素、点名数 27 和 243 的只有 3、9、9；魔方 8 种拧法里 2r 生成的子群找不到另一半，r、r+l 找得到。
// - 例 1：72 个元素的六种，初等因子、不变因子、最大的阶；例 2：五个单位群里平方是 1 的个数。
// - 第 4 题：341 整除 2^170 − 1（萨吕原文验的数）。
// - 第 5 题（3）：第一轮的 c 只有 l 和 l+2r；商群里 r 的陪集阶是 4，2r 的陪集阶是 2，它生成的子群外面没有 2 阶元素。
// - 第 6 题（3）：27 个元素的结合律、逆元、立方，不交换。
// - 第 7 题：8、12、30 的写法数减真正的种数；n ≤ 200 时不多数恰在 n 是素数的幂时；Z12×Z18 恰有两种用两个因数的写法，用一个的没有。
// - 第 8 题：55 的两个 d；m 全都还原得出当且仅当 ed ≡ 1 (mod L)；d < L 的占 1/gcd。

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function must(ok: boolean, what: string): void {
  if (!ok) throw new Error(`不对：${what}`);
}

/** 两种算法必须给出同一个结果，否则抛错。 */
function agree<T>(what: string, a: T, b: T): T {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}：两种算法不一致 ${JSON.stringify(a)} / ${JSON.stringify(b)}`);
  return a;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;

/** 试除分解，返回 [素数, 指数]。 */
function factor(n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let p = 2; p * p <= n; p++) {
    let e = 0;
    while (n % p === 0) {
      n /= p;
      e++;
    }
    if (e > 0) out.push([p, e]);
  }
  if (n > 1) out.push([n, 1]);
  return out;
}

/** 把 a 写成不增的正整数之和，全部列出来。 */
function partitions(a: number, max = a): number[][] {
  if (a === 0) return [[]];
  const out: number[][] = [];
  for (let k = Math.min(a, max); k >= 1; k--) for (const rest of partitions(a - k, k)) out.push([k, ...rest]);
  return out;
}

/** 积是 n、都大于 1、前一个整除后一个的全部数列：每个 n 元阿贝尔群恰对应一列。 */
function chains(n: number, first = 1): number[][] {
  if (n === 1) return [[]];
  const out: number[][] = [];
  for (let d = Math.max(first, 2); d <= n; d++) {
    if (n % d !== 0 || d % first !== 0) continue;
    for (const rest of chains(n / d, d)) out.push([d, ...rest]);
  }
  return out;
}

/** Z_{m1} × … × Z_{mk} 里逐个元素数阶：histogram[阶] = 个数。 */
function orders(mods: number[]): Map<number, number> {
  let list = [1];
  for (const m of mods) {
    const next: number[] = [];
    for (const o of list) for (let x = 0; x < m; x++) next.push(lcm(o, m / gcd(x, m)));
    list = next;
  }
  const h = new Map<number, number>();
  for (const o of list) h.set(o, (h.get(o) ?? 0) + 1);
  return h;
}

// ---------------------------------------------------------------------------
// 第 1 题：999999 和 1000001 个元素的阿贝尔群各有几种
// ---------------------------------------------------------------------------

function countAbelian(n: number): number {
  const byPartitions = factor(n).reduce((s, [, e]) => s * partitions(e).length, 1);
  return agree(`${n} 个元素的阿贝尔群`, byPartitions, chains(n).length);
}

// ---------------------------------------------------------------------------
// 第 2 题：哪几条线索定得下群。对每个元素个数列出全部的群，逐个元素数阶，看符合线索的剩几种。
// ---------------------------------------------------------------------------

function p2(): number[] {
  const clues: [number, (h: Map<number, number>) => boolean][] = [
    [100, (h) => (h.get(50) ?? 0) > 0],
    [2310, () => true],
    [36, (h) => h.get(2) === 3],
    [64, (h) => Math.max(...h.keys()) === 16],
    [32, (h) => Math.max(...h.keys()) === 16],
  ];
  return clues.flatMap(([n, ok], i) => (chains(n).filter((c) => ok(orders(c))).length === 1 ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// 第 3 题：莱默的乘 23
// ---------------------------------------------------------------------------

const LEHMER = 100000001;

/** 从 start 起反复乘 mult，真的一步一步走，数到第一次回到走过的数为止出了几个不同的数（乘数可逆，所以先回到的是起点）。 */
function walk(mult: number, start: number, mod: number): number {
  const m = BigInt(mod);
  const g = BigInt(mult);
  const s = BigInt(start);
  let x = s;
  let n = 0;
  do {
    x = (x * g) % m;
    n++;
  } while (x !== s);
  return n;
}

function p3(): number {
  must(JSON.stringify(factor(LEHMER)) === '[[17,1],[5882353,1]]', '第 3 题的分解');
  const coprime = LEHMER - 5882353 - 17 + 1;
  must(coprime > 94_000_000 && coprime < 95_000_000, '第 3 题「九千四百多万」');
  // 上界：与模数互素的 a 满足 a^16 ≡ 1（模 17）、a^5882352 ≡ 1（模 5882353），所以个数整除两者的最小公倍数。
  const bound = lcm(16, 5882352);
  // 取得到：乘数取 23、起点取 1，走一整圈。
  return agree('第 3 题', walk(23, 1, LEHMER), bound);
}

// ---------------------------------------------------------------------------
// 第 4 题：341 的假证人
// ---------------------------------------------------------------------------

function powmod(a: number, e: number, m: number): number {
  let r = 1n;
  let b = BigInt(a) % BigInt(m);
  for (let k = e; k > 0; k = Math.floor(k / 2)) {
    if (k % 2 === 1) r = (r * b) % BigInt(m);
    b = (b * b) % BigInt(m);
  }
  return Number(r);
}

function liars(n: number): number {
  let count = 0;
  for (let a = 1; a < n; a++) if (powmod(a, n - 1, n) === 1) count++;
  // 另一种办法：老老实实连乘 n − 1 次。
  let slow = 0;
  for (let a = 1; a < n; a++) {
    let x = 1;
    for (let k = 1; k < n; k++) x = (x * a) % n;
    if (x === 1) slow++;
  }
  return agree(`${n} 的假证人`, count, slow);
}

// ---------------------------------------------------------------------------
// 讲解、例题、难题、思考题里的事实
// ---------------------------------------------------------------------------

/** 一个群的初等因子，从小到大。 */
function elementary(mods: number[]): string {
  return mods
    .flatMap((m) => factor(m).map(([p, e]) => p ** e))
    .sort((a, b) => a - b)
    .join();
}

/** 满足 m·x = 0 的元素个数，由各阶的个数算。 */
function killed(mods: number[], m: number): number {
  let n = 0;
  for (const [o, c] of orders(mods)) if (m % o === 0) n += c;
  return n;
}

function checkLesson(): void {
  must(countAbelian(1_000_000) === 121, '1000000 个元素的 121 种');
  must([1, 2, 3, 4, 5, 6].map((a) => partitions(a).length).join() === '1,2,3,5,7,11', '拆分的表');
  const hit = chains(243).filter((c) => killed(c, 3) === 27 && killed(c, 9) === 243);
  must(hit.length === 1 && hit[0].join() === '3,9,9', '243 个元素的例子');
  must(elementary([2, 6, 360]) === elementary([8, 2, 2, 9, 3, 5]), '六只轮子并成三只');

  const table = chains(72).map((c) => `${elementary(c)}|${c.join()}|${Math.max(...orders(c).keys())}`).sort();
  const claimed = ['8,9|72|72', '2,4,9|2,36|36', '2,2,2,9|2,2,18|18', '3,3,8|3,24|24', '2,3,3,4|6,12|12', '2,2,2,3,3|2,6,6|6'].sort();
  must(table.join(';') === claimed.join(';'), '例 1 的表');

  const roots = [15, 16, 20, 24, 30].map((n) => {
    const units = Array.from({ length: n }, (_, x) => x).filter((x) => gcd(x, n) === 1);
    must(units.length === 8, `${n} 的单位群有 8 个元素`);
    return units.filter((x) => (x * x) % n === 1).length;
  });
  must(roots.join() === '4,4,4,8,4', '例 2 的表');
}

/** 魔方的 8 种拧法记成 [r 的份数模 4, l 的份数模 2]，写成 4·l + r 的编号。 */
const plus = (a: number, b: number): number => (((a >> 2) + (b >> 2)) % 2) * 4 + (((a % 4) + (b % 4)) % 4);

function checkCube(): void {
  const all = [0, 1, 2, 3, 4, 5, 6, 7];
  const span = (a: number): number[] => {
    const out = [0];
    for (let x = a; x !== 0; x = plus(x, a)) out.push(x);
    return out;
  };
  const subgroups: number[][] = [];
  for (let mask = 1; mask < 256; mask += 2) {
    const h = all.filter((x) => mask & (1 << x));
    if (h.every((x) => h.every((y) => h.includes(plus(x, y))))) subgroups.push(h);
  }
  const splits = (a: number): boolean =>
    subgroups.some((k) => k.length * span(a).length === 8 && k.filter((x) => span(a).includes(x)).length === 1);
  must(splits(1) && splits(5) && !splits(2), 'r、r+l 切得下来，2r 切不下来');

  // 第 5 题（3）
  const a = span(2);
  must(all.filter((x) => !a.includes(x) && span(x).length === 2).join() === '4,6', '第一轮的 c 只有 l 和 l+2r');
  for (const c of [4, 6]) {
    const orderIn = (x: number): number => {
      let k = 1;
      for (let y = x; !span(c).includes(y); y = plus(y, x)) k++;
      return k;
    };
    must(orderIn(1) === 4 && orderIn(2) === 2, '商群里 r 的陪集阶是 4，2r 的陪集阶是 2');
    const outside = all.filter((x) => !span(c).some((y) => a.includes(plus(x, y))));
    must(outside.every((x) => orderIn(x) === 4), '商群里外面的陪集阶都是 4');
  }
}

function checkP6(): void {
  type V = [number, number, number];
  const els: V[] = [];
  for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) els.push([x, y, z]);
  const mul = (g: V, h: V): V => [(g[0] + h[0]) % 3, (g[1] + h[1]) % 3, (g[2] + h[2] + g[0] * h[1]) % 3];
  const same = (g: V, h: V): boolean => g.join() === h.join();
  const e: V = [0, 0, 0];
  for (const g of els) {
    const inv: V = [(3 - g[0]) % 3, (3 - g[1]) % 3, (3 - g[2] + g[0] * g[1]) % 3];
    must(same(mul(g, inv), e) && same(mul(inv, g), e), '第 6 题的逆元');
    must(same(mul(mul(g, g), g), e), '第 6 题的立方');
    for (const h of els) for (const k of els) must(same(mul(mul(g, h), k), mul(g, mul(h, k))), '第 6 题的结合律');
  }
  must(mul([1, 0, 0], [0, 1, 0]).join() === '1,1,1' && mul([0, 1, 0], [1, 0, 0]).join() === '1,1,0', '第 6 题不交换');
  must(orders([3, 3, 3]).get(3) === 26, '第 6 题的 26 个');
}

/** n 写成一个或几个大于 1 的因数之积，不计次序。 */
function products(n: number, first = 2): number[][] {
  if (n === 1) return [[]];
  const out: number[][] = [];
  for (let d = first; d <= n; d++) if (n % d === 0) for (const rest of products(n / d, d)) out.push([d, ...rest]);
  return out;
}

function checkP7(): void {
  const extra = (n: number): number => products(n).length - chains(n).length;
  must([8, 12, 30].map(extra).join() === '0,2,4', '第 7 题（2）');
  for (let n = 2; n <= 200; n++) must((extra(n) === 0) === (factor(n).length === 1), `第 7 题（3）n = ${n}`);
  const same = products(216).filter((c) => elementary(c) === elementary([12, 18]));
  must(same.filter((c) => c.length === 1).length === 0, '第 7 题（4）一个因数写不出');
  must(same.filter((c) => c.length === 2).map((c) => c.join('x')).join() === '6x36,12x18', '第 7 题（4）两个因数的写法');
}

function checkP8(): void {
  const least = (e: number, m: number): number => {
    let d = 1;
    while ((e * d) % m !== 1) d++;
    return d;
  };
  must(least(3, 40) === 27 && least(3, 20) === 7, '第 8 题（1）的两个 d');
  must(powmod(8, 7, 55) === 2 && powmod(8, 27, 55) === 2, '第 8 题（1）都还原');
  for (const [p, q] of [[3, 5], [5, 11], [5, 13], [7, 13], [11, 31], [13, 37]]) {
    const n = p * q;
    const M = (p - 1) * (q - 1);
    const L = lcm(p - 1, q - 1);
    const units = Array.from({ length: n }, (_, x) => x).filter((x) => gcd(x, n) === 1);
    for (let k = 1; k <= 2 * M; k++) must(units.every((m) => powmod(m, k, n) === m % n) === (k % L === 1), '第 8 题（2）');
    const es = Array.from({ length: M }, (_, i) => i + 1).filter((e) => gcd(e, M) === 1);
    const small = es.filter((e) => least(e, M) < L).length;
    must(small * gcd(p - 1, q - 1) === es.length, '第 8 题（3）');
  }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.finite-abelian-groups',
  notes: {
    p1: '一法分解后数拆分，一法直接枚举「前一个整除后一个、积是 n」的数列，两法一致。',
    p2: '对 100、2310、36、64、32 各列出全部的群，逐个元素数阶，看符合线索的是不是只剩一种。',
    p3: '乘数 23、起点 1，真的一步一步乘到回到起点；再和费马小定理给的上界比，恰好相等。',
    p4: '1 到 340 逐个算 a 的 340 次方，快速幂和老实连乘各一遍。',
  },
  compute() {
    checkLesson();
    checkCube();
    must(powmod(2, 170, 341) === 1, '341 整除 2^170 − 1');
    checkP6();
    checkP7();
    checkP8();
    return {
      p1: { type: 'tuple', value: [countAbelian(999999), countAbelian(1000001)] },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: liars(341) },
    };
  },
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
