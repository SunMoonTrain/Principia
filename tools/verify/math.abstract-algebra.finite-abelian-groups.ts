// 独立验算 math.abstract-algebra.finite-abelian-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.finite-abelian-groups.ts
//
// 另外顺带核讲解、例题和难题、思考题里的事实（不对时直接抛错）：
// - 讲解：1000000 个元素的有 121 种；243 个元素、点名数 27 和 243 的只有 3、9、9；魔方 8 种拧法里 2r 生成的子群找不到另一半，r、r+l 找得到。
// - 例 1：72 个元素的六种，初等因子、不变因子、最大的阶；例 2：五个单位群里平方是 1 的个数。
// - 讲解：p < 200 的素数，单位群里有阶是 p − 1 的元素；模 7 时 3 的各次幂；模 8 时 x² = 1 有四个解。
// - 第 1 题解答：行列式 −576 的二次型，主族恰有 4 个类，除单位元外合成自己都得单位元（真的列出约化型来合成）。
// - 第 2 题解答：2 到 64 的 2 的幂，三个数总认得出；128 是头一个认不出的；4x = 0 的个数是 32 和 64。
// - 第 3 题解答：与模数互素的数恰是 23 那一圈的 16 倍。
// - 第 4 题：341 整除 2^170 − 1（萨吕原文验的数），不整除任何 a^170 + 1；看 a^340 也是同样 100 个；3^170 除以 31 余 5。
// - 第 5 题（1）：第一轮的 c 只有 l 和 l+2r；商群里 r 的陪集阶是 4，2r 的陪集阶是 2，它生成的子群外面没有 2 阶元素。
// - 第 5 题（3）：a = r 时另一半恰有两个，⟨l⟩ 和 ⟨l+2r⟩。
// - 第 6 题（3）：27 个元素的结合律、逆元、立方，不交换。
// - 第 7 题：8、12、30 的写法数减真正的种数；n ≤ 200 时不多数恰在 n 是素数的幂时；n = 24 是头一个「因数最少」留下两种写法的，2×12 和 4×6。
// - 第 8 题：55 的两个 d；m 全都还原得出当且仅当 ed ≡ 1 (mod L)；d < L 的占 1/gcd；e = 65537、随机七位素数对的超标比例约 68%；e = 3、素数都大于 3 时，d 总是 (2M+1)/3，把把超标。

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
// 第 1 题：只知道类的个数是 n，哪几个 n 足以断定群由一个元素生成
// ---------------------------------------------------------------------------

function countAbelian(n: number): number {
  const byPartitions = factor(n).reduce((s, [, e]) => s * partitions(e).length, 1);
  return agree(`${n} 个元素的阿贝尔群`, byPartitions, chains(n).length);
}

function p1(): number[] {
  const ns = [4, 210, 45, 500, 1001];
  // 一法：把 n 个元素的阿贝尔群全列出来，逐个元素数阶，看是不是每一种都有阶是 n 的元素。
  const byOrders = ns.flatMap((n, i) => (chains(n).every((c) => orders(c).has(n)) ? [i + 1] : []));
  // 二法：高斯的判据，n 没有大于 1 的平方因数。
  const bySquares = ns.flatMap((n, i) => {
    for (let d = 2; d * d <= n; d++) if (n % (d * d) === 0) return [];
    return [i + 1];
  });
  return agree('第 1 题', byOrders, bySquares);
}

/** 行列式 −D 的正常本原型 ax² + bxy + cy²（b 偶，b² − 4ac = −4D）的约化型，和它们的合成。返回主族里各个类的阶。 */
function principalGenusOrders(D: number): number[] {
  type F = [number, number, number];
  const mod = (a: number, m: number): number => ((a % m) + m) % m;
  const reduce = ([a, b, c]: F): F => {
    for (;;) {
      if (c < a || (c === a && b < 0)) [a, b, c] = [c, -b, a];
      const k = Math.floor((a - b) / (2 * a));
      [b, c] = [b + 2 * a * k, a * k * k + b * k + c];
      if (b > -a && b <= a && (a < c || (a === c && b >= 0))) return [a, b, c];
    }
  };
  const all: F[] = [];
  for (let a = 1; 3 * a * a <= 4 * D; a++) {
    for (let b = -a + 1; b <= a; b++) {
      if (b % 2 !== 0 || (b * b + 4 * D) % (4 * a) !== 0) continue;
      const c = (b * b + 4 * D) / (4 * a);
      if (c < a || (c === a && b < 0) || gcd(gcd(a, b), c) !== 1 || (a % 2 === 0 && c % 2 === 0)) continue;
      all.push([a, b, c]);
    }
  }
  const compose = (f: F, h: F): F => {
    const [a1, b1] = f;
    const [a, b, c] = h;
    for (let x = 0; x < 60; x++) {
      for (let y = 0; y < 60; y++) {
        const a2 = a * x * x + b * x * y + c * y * y;
        if (gcd(x, y) !== 1 || gcd(a2, a1) !== 1) continue;
        // 找 z、w 使 xw − yz = 1，换元后首项系数是 a2。
        for (let z = -60; z <= 60; z++) {
          for (let w = -60; w <= 60; w++) {
            if (x * w - y * z !== 1) continue;
            const b2 = 2 * a * x * z + b * (x * w + y * z) + 2 * c * y * w;
            for (let k = 0; k < a2; k++) {
              const B = b1 + 2 * a1 * k;
              if (mod(B - b2, 2 * a2) === 0) return reduce([a1 * a2, B, (B * B + 4 * D) / (4 * a1 * a2)]);
            }
          }
        }
      }
    }
    throw new Error('合成不出来');
  };
  const one = [1, 0, D].join();
  // 主族就是各个类合成自己得到的全体。
  const genus = [...new Map(all.map((f) => compose(f, f)).map((f) => [f.join(), f] as const)).values()];
  return genus
    .map((f) => {
      let k = 1;
      for (let g = f; g.join() !== one; g = compose(g, f)) k++;
      return k;
    })
    .sort((a, b) => a - b);
}

// ---------------------------------------------------------------------------
// 第 2 题：128 个元素，最大的阶是 8，恰有 7 个 2 阶元素
// ---------------------------------------------------------------------------

/** 把 n 个元素的阿贝尔群按「最大的阶、2 阶元素个数」分组，每组里是符合这两个数的全部的群。 */
function signatures(n: number): Map<string, number[][]> {
  const m = new Map<string, number[][]>();
  for (const c of chains(n)) {
    const h = orders(c);
    const key = `${Math.max(...h.keys())},${h.get(2) ?? 0}`;
    m.set(key, [...(m.get(key) ?? []), c]);
  }
  return m;
}

function p2(): number {
  const found = signatures(128).get('8,7') ?? [];
  must(found.map((c) => killed(c, 4)).sort((a, b) => a - b).join() === '32,64', '第 2 题解答的 32 和 64');
  for (const n of [2, 4, 8, 16, 32, 64]) must([...signatures(n).values()].every((v) => v.length === 1), `第 2 题：${n} 个元素认得出`);
  // 另一法：7 写成恰好 3 个正整数之和，最大的是 3。
  const shapes = partitions(7).filter((q) => q.length === 3 && q[0] === 3).length;
  return agree('第 2 题', found.length, shapes);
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
  must(coprime === 16 * bound, '第 3 题：九千四百多万个数是 16 圈');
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

/** 1 到 n − 1 里，有几个 a 使 n 整除 a^((n−1)/2) − 1 或 a^((n−1)/2) + 1。 */
function fooled(n: number): number {
  const half = (n - 1) / 2;
  const fast: number[] = [];
  const plus: number[] = [];
  const fermat: number[] = [];
  for (let a = 1; a < n; a++) {
    const r = powmod(a, half, n);
    if (r === 1 || r === n - 1) fast.push(a);
    if (r === n - 1) plus.push(a);
    if (powmod(a, n - 1, n) === 1) fermat.push(a);
  }
  must(plus.length === 0, '第 4 题：341 不整除 a^170 + 1');
  must(fast.join() === fermat.join(), '第 4 题：看 a^340 也是同样这些');
  // 另一种办法：老老实实连乘。
  const slow: number[] = [];
  for (let a = 1; a < n; a++) {
    let x = 1;
    for (let k = 1; k <= half; k++) x = (x * a) % n;
    if (x === 1 || x === n - 1) slow.push(a);
  }
  return agree(`${n} 的底数`, fast, slow).length;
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

  const orderMod = (a: number, n: number): number => {
    let k = 1;
    for (let x = a % n; x !== 1; x = (x * a) % n) k++;
    return k;
  };
  for (let p = 3; p < 200; p++) {
    if (factor(p).length !== 1 || factor(p)[0][1] !== 1) continue;
    must(Array.from({ length: p - 1 }, (_, i) => i + 1).some((a) => orderMod(a, p) === p - 1), `模 ${p} 的单位群是循环群`);
  }
  must([1, 2, 3, 4, 5, 6].map((k) => powmod(3, k, 7)).join() === '3,2,6,4,5,1', '模 7 时 3 的各次幂');
  must([1, 3, 5, 7].every((x) => (x * x) % 8 === 1), '模 8 的四个解');
  must(principalGenusOrders(576).join() === '1,2,2,2', '第 1 题解答：行列式 −576');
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

  // 第 5 题（3）：a = r 的另一半
  const halves = subgroups.filter((k) => k.length === 2 && k.filter((x) => span(1).includes(x)).length === 1);
  must(halves.map((k) => k.join()).join(' ') === '0,4 0,6', 'a = r 时 K 恰有两个');

  // 第 5 题（1）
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
  // （4）每个群留因数最少的写法，头一个留下两种的 n。
  const ties = (n: number): string[] => {
    const groups = new Map<string, number[][]>();
    for (const c of products(n)) groups.set(elementary(c), [...(groups.get(elementary(c)) ?? []), c]);
    return [...groups.values()].flatMap((v) => {
      const least = Math.min(...v.map((c) => c.length));
      const kept = v.filter((c) => c.length === least);
      return kept.length > 1 ? [kept.map((c) => c.join('x')).join()] : [];
    });
  };
  for (let n = 2; n < 24; n++) must(ties(n).length === 0, `第 7 题（4）n = ${n}`);
  must(ties(24).join(';') === '2x12,4x6', '第 7 题（4）24 的两种写法');
}

function checkP8(): void {
  const least = (e: number, m: number): number => {
    let d = 1;
    while ((e * d) % m !== 1) d++;
    return d;
  };
  must(least(3, 40) === 27 && least(3, 20) === 7, '第 8 题提示的两个 d');
  must(powmod(8, 7, 55) === 2 && powmod(8, 27, 55) === 2, '第 8 题提示的小例都还原');
  for (const [p, q] of [[3, 5], [5, 11], [5, 13], [7, 13], [11, 31], [13, 37]]) {
    const n = p * q;
    const M = (p - 1) * (q - 1);
    const L = lcm(p - 1, q - 1);
    const units = Array.from({ length: n }, (_, x) => x).filter((x) => gcd(x, n) === 1);
    for (let k = 1; k <= 2 * M; k++) must(units.every((m) => powmod(m, k, n) === m % n) === (k % L === 1), '第 8 题（1）');
    const es = Array.from({ length: M }, (_, i) => i + 1).filter((e) => gcd(e, M) === 1);
    const small = es.filter((e) => least(e, M) < L).length;
    must(small * gcd(p - 1, q - 1) === es.length, '第 8 题（2）的比例');
  }

  // （3）取定 e = 3，两个素数都大于 3：逐个试出来的 d 总是 (2M+1)/3，总不小于 L。
  let pairs = 0;
  const odd = Array.from({ length: 96 }, (_, i) => i + 5).filter((n) => factor(n)[0][0] === n);
  for (const p of odd) {
    for (const q of odd) {
      const M = (p - 1) * (q - 1);
      if (p >= q || gcd(3, M) !== 1) continue;
      const d = least(3, M);
      must(3 * d === 2 * M + 1 && d >= lcm(p - 1, q - 1), `第 8 题（3）e = 3，素数 ${p}、${q}`);
      pairs++;
    }
  }
  must(pairs > 50, '第 8 题（3）e = 3 真的试过');

  // （3）取定 e = 65537，随机挑七位的素数对，教科书的 d 不小于 L 的比例。随机数用固定的种子。
  let seed = 20261225;
  const random = (): number => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const isPrime = (n: number): boolean => {
    for (let k = 2; k * k <= n; k++) if (n % k === 0) return false;
    return true;
  };
  const prime = (): number => {
    for (;;) {
      const n = 1_000_000 + Math.floor(random() * 9_000_000);
      if (n % 65537 !== 1 && isPrime(n)) return n;
    }
  };
  let over = 0;
  const trials = 20_000;
  for (let i = 0; i < trials; i++) {
    const p = prime();
    let q = prime();
    while (q === p) q = prime();
    const M = BigInt(p - 1) * BigInt(q - 1);
    let [r, s, x, y] = [65537n, M, 1n, 0n];
    while (s !== 0n) {
      const t = r / s;
      [r, s, x, y] = [s, r - t * s, y, x - t * y];
    }
    const d = ((x % M) + M) % M;
    if (d >= M / BigInt(gcd(p - 1, q - 1))) over++;
  }
  must(Math.abs(over / trials - 0.68) < 0.015, `第 8 题（3）模拟的比例 ${over / trials}`);
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.finite-abelian-groups',
  notes: {
    p1: '一法对五个个数各列出全部的群，逐个元素数阶，看是不是都有阶是 n 的元素；一法查有没有平方因数。',
    p2: '一法列出 128 个元素的全部 15 种群，逐个元素数阶；一法数 7 的拆分里恰有三项、最大是 3 的。',
    p3: '乘数 23、起点 1，真的一步一步乘到回到起点；再和费马小定理给的上界比，恰好相等。',
    p4: '1 到 340 逐个算 a 的 170 次方，看余不余 1 或 340，快速幂和老实连乘各一遍。',
  },
  compute() {
    checkLesson();
    checkCube();
    must(powmod(2, 170, 341) === 1, '341 整除 2^170 − 1');
    must(powmod(3, 170, 31) === 5 && powmod(3, 170, 341) !== 1, '第 4 题解答：3 露馅');
    checkP6();
    checkP7();
    checkP8();
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: fooled(341) },
    };
  },
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
