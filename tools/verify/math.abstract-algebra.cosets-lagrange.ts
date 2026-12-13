// 独立验算 math.abstract-algebra.cosets-lagrange 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解的公式（拉格朗日定理、欧拉定理），能逐个数、直接模拟的都直接做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.cosets-lagrange.ts
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错）：
// - 开头：2^100 − 1 是 31 位数、是 101 的倍数；误区 3：2 模 7 的阶是 3。
// - 图和例 1：钟面 Z12 按 ⟨[4]⟩ 分成的四组；D3（位置 1、2、3 的置换）里 H = {e, s} 的左、右陪集，
//   rH 都把位置 1 送到 2，Hr 都把位置 3 送到 1；sr = r²s、sr² = rs。
// - 第 2 题的魔方群的阶和它的素因数分解。
// - 第 6 题：561 = 3·11·17 是最小的卡迈克尔数（2 到 561 的合数逐个试全部与它互素的底数）。
// - 第 7 题：玩具 RSA n = 33、e = 3、d = 7，对 0–32 的每个原文（包括与 33 不互素的）都还原。
// - 第 8 题：2^32 + 1 = 641 × 6700417，两个因数都是素数，2 模它们的阶都是 64；
//   不超过 641 的奇素数 115 个，其中 64 整除 p − 1 的 5 个（193、257、449、577、641）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function powmod(a: bigint, k: bigint, m: bigint): bigint {
  let r = 1n % m;
  let b = ((a % m) + m) % m;
  let e = k;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}
function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}
function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
function orderMod(a: bigint, m: bigint): number {
  let x = a % m;
  for (let k = 1; k <= 1_000_000; k++) {
    if (x === 1n) return k;
    x = (x * a) % m;
  }
  return -1;
}

// ---------------------------------------------------------------------------
// p1：Z20 里从 [0] 起不断加 [15]，收集 ⟨[15]⟩；再把 0–19 按「差在 H 里」分组，数组数。
// ---------------------------------------------------------------------------
function p1Index(): number {
  const H = new Set<number>();
  let x = 0;
  do {
    H.add(x);
    x = (x + 15) % 20;
  } while (x !== 0);
  const seen = new Set<number>();
  let blocks = 0;
  for (let a = 0; a < 20; a++) {
    if (seen.has(a)) continue;
    blocks++;
    for (const h of H) seen.add((a + h) % 20);
  }
  if (seen.size !== 20) throw new Error('p1：陪集没铺满 Z20');
  return blocks;
}

// ---------------------------------------------------------------------------
// p2：魔方群的阶 |G|。选项里不整除 |G| 的数，才「只凭元素的阶整除群的阶」就能断定不是阶。
// ---------------------------------------------------------------------------
const CUBE = 43252003274489856000n;
function p2Options(): number[] {
  const f = 2n ** 27n * 3n ** 14n * 5n ** 3n * 7n ** 2n * 11n;
  if (f !== CUBE) throw new Error('p2：题面的素因数分解和群的阶对不上');
  const opts = [13n, 105n, 1260n, 19n, 22n];
  return opts.flatMap((d, i) => (CUBE % d === 0n ? [] : [i + 1]));
}

// ---------------------------------------------------------------------------
// p3：直接模拟完美外洗：40 张牌，上 20 张、下 20 张，从上叠的顶牌起交错合起来。洗到整副回到原序为止。
// （初审时题目是 52 张、答案 8；修订后换成 40 张。52 张仍作对照。）
// ---------------------------------------------------------------------------
function outShuffle(deck: number[]): number[] {
  const half = deck.length / 2;
  const top = deck.slice(0, half);
  const bottom = deck.slice(half);
  const out: number[] = [];
  for (let i = 0; i < half; i++) out.push(top[i], bottom[i]);
  return out;
}
function p3Shuffles(N = 40): number {
  const start = Array.from({ length: N }, (_, i) => i);
  let deck = outShuffle(start);
  // 顺带核题面的「位置 i 的牌到 2i 除以 N−1 的余数处，最底下的不动」
  const m = N - 1;
  for (let i = 0; i < m; i++) if (deck[(2 * i) % m] !== i) throw new Error(`p3：位置 ${i} 的牌没到 ${(2 * i) % m}`);
  if (deck[m] !== m) throw new Error('p3：最底下的牌动了');
  let k = 1;
  while (deck.some((c, i) => c !== i)) {
    deck = outShuffle(deck);
    k++;
    if (k > 1000) throw new Error('p3：洗了 1000 次还没回来');
  }
  return k;
}

// ---------------------------------------------------------------------------
// p4：3^2026 除以 100 的余数，BigInt 直接算整个幂。
// ---------------------------------------------------------------------------
function p4LastTwo(): number {
  const big = 3n ** 2026n;
  const r = Number(big % 100n);
  if (BigInt(r) !== powmod(3n, 2026n, 100n)) throw new Error('p4：两种算法不一致');
  return r;
}

// ---------------------------------------------------------------------------
// D3：位置 1、2、3 从上方起逆时针。置换写成数组，下标 0、1、2 对应位置 1、2、3；a∘b 先做 b。
// r：位置 i → i+1；s：沿过位置 1 的竖直轴翻折，位置 1 不动，2 ↔ 3。
// ---------------------------------------------------------------------------
type Perm = number[];
const comp = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const key = (p: Perm) => p.join('');
function checkD3(): void {
  const e: Perm = [0, 1, 2];
  const r: Perm = [1, 2, 0];
  const s: Perm = [0, 2, 1];
  const r2 = comp(r, r);
  const rs = comp(r, s);
  const r2s = comp(r2, s);
  if (key(comp(s, r)) !== key(r2s)) throw new Error('D3：sr 应等于 r²s');
  if (key(comp(s, r2)) !== key(rs)) throw new Error('D3：sr² 应等于 rs');
  const H = [e, s];
  const left = (g: Perm) => H.map((h) => key(comp(g, h))).sort().join('|');
  const right = (g: Perm) => H.map((h) => key(comp(h, g))).sort().join('|');
  const set = (...ps: Perm[]) => ps.map(key).sort().join('|');
  if (left(r) !== set(r, rs) || left(r2) !== set(r2, r2s)) throw new Error('D3：左陪集不对');
  if (right(r) !== set(r, r2s) || right(r2) !== set(r2, rs)) throw new Error('D3：右陪集不对');
  // rH 的两个都把位置 1（下标 0）送到位置 2（下标 1）
  if (r[0] !== 1 || rs[0] !== 1) throw new Error('D3：rH 不都把位置 1 送到 2');
  // Hr 的两个都把位置 3（下标 2）送到位置 1（下标 0）
  if (r[2] !== 0 || r2s[2] !== 0) throw new Error('D3：Hr 不都把位置 3 送到 1');
  // 两种划分只有 {e, s} 一块相同
  const L = new Set([left(e), left(r), left(r2)]);
  const R = [right(e), right(r), right(r2)];
  if (R.filter((b) => L.has(b)).length !== 1) throw new Error('D3：左右划分应只共用一块');
}

// 钟面：⟨[4]⟩ 的四个陪集，按图上的四种记号
function checkClock(): void {
  const blocks = [0, 1, 2, 3].map((a) => [0, 4, 8].map((h) => (a + h) % 12).sort((x, y) => x - y).join(','));
  if (blocks.join(' ') !== '0,4,8 1,5,9 2,6,10 3,7,11') throw new Error('钟面的陪集不对');
}

// 第 6 题：最小的卡迈克尔数
function smallestCarmichael(): number {
  for (let n = 4; n <= 2000; n++) {
    if (isPrime(n)) continue;
    let ok = true;
    for (let a = 2; a < n && ok; a++) if (gcd(a, n) === 1 && powmod(BigInt(a), BigInt(n - 1), BigInt(n)) !== 1n) ok = false;
    if (ok) return n;
  }
  return -1;
}

// 第 7 题：玩具 RSA
function checkRSA(): void {
  const n = 33;
  let phi = 0;
  for (let a = 1; a <= n; a++) if (gcd(a, n) === 1) phi++;
  if (phi !== 20) throw new Error('φ(33) 应是 20');
  const ds: number[] = [];
  for (let d = 1; d < phi; d++) if ((3 * d) % phi === 1) ds.push(d);
  if (ds.join() !== '7') throw new Error(`3d ≡ 1 (mod 20) 的 d：${ds}`);
  for (let m = 0; m < n; m++) {
    const c = powmod(BigInt(m), 3n, 33n);
    if (powmod(c, 7n, 33n) !== BigInt(m)) throw new Error(`原文 ${m} 没还原`);
  }
}

// 第 8 题：F5
function checkF5(): void {
  const F5 = 2n ** 32n + 1n;
  if (641n * 6700417n !== F5) throw new Error('2^32+1 ≠ 641 × 6700417');
  if (!isPrime(641) || !isPrime(6700417)) throw new Error('641、6700417 应都是素数');
  for (const p of [641n, 6700417n]) {
    if (orderMod(2n, p) !== 64) throw new Error(`2 模 ${p} 的阶应是 64`);
    if ((p - 1n) % 64n !== 0n) throw new Error(`64 应整除 ${p} − 1`);
  }
  const oddPrimes: number[] = [];
  for (let p = 3; p <= 641; p++) if (isPrime(p)) oddPrimes.push(p);
  const cand = oddPrimes.filter((p) => (p - 1) % 64 === 0);
  if (oddPrimes.length !== 115) throw new Error(`不超过 641 的奇素数：${oddPrimes.length} 个`);
  if (cand.join() !== '193,257,449,577,641') throw new Error(`64 整除 p−1 的：${cand}`);
  // 比 641 小的候选里没有 F5 的因数
  for (const p of cand.slice(0, 4)) if (F5 % BigInt(p) === 0n) throw new Error(`${p} 整除 F5`);
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.cosets-lagrange',
  notes: {
    p1: '从 [0] 起不断加 [15]（模 20）得 H = {0, 15, 10, 5}；把 0–19 按 a + H 分组，数出组数。',
    p2:
      '先核题面的分解 2^27·3^14·5^3·7^2·11 正是 43252003274489856000；选项 13、105、1260、19、22 里，' +
      '不整除它的（13、19）才能只凭「元素的阶整除群的阶」断定不是阶。',
    p3:
      '直接模拟：40 张牌分上下各 20 张，从上叠顶牌起交错合起来，重复到整副回到原序；同时核题面说的 i → 2i mod 39、最底下不动。' +
      '另核：逐个数 1–39 里与 39 互素的有 24 个，2 模 39 的阶（逐次乘 2）是 12；对照 52 张是 8 次（链接指向的置换群一节）。',
    p4: '用 BigInt 算出整个 3^2026，再取除以 100 的余数；另用快速幂核一遍。',
  },
  compute() {
    // 开头和误区
    const big = 2n ** 100n - 1n;
    if (big.toString().length !== 31) throw new Error('2^100 − 1 应是 31 位数');
    if (big % 101n !== 0n) throw new Error('2^100 − 1 应是 101 的倍数');
    if (!isPrime(101)) throw new Error('101 应是素数');
    if (orderMod(2n, 7n) !== 3) throw new Error('2 模 7 的阶应是 3');

    checkClock();
    checkD3();
    if (smallestCarmichael() !== 561) throw new Error('最小的卡迈克尔数应是 561');
    checkRSA();
    checkF5();
    let phi39 = 0;
    for (let a = 1; a <= 39; a++) if (gcd(a, 39) === 1) phi39++;
    if (phi39 !== 24) throw new Error(`φ(39) 应是 24，算得 ${phi39}`);
    if (orderMod(2n, 39n) !== 12) throw new Error('2 模 39 的阶应是 12');
    if (p3Shuffles(52) !== 8) throw new Error('对照：52 张应 8 次复原');

    return {
      p1: { type: 'number', value: p1Index() },
      p2: { type: 'choice', value: p2Options() },
      p3: { type: 'number', value: p3Shuffles() },
      p4: { type: 'number', value: p4LastTwo() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
