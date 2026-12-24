// 独立验算 math.abstract-algebra.ideals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.ideals.ts
//
// p1 用一组检验函数逐条找反例，没有反例的再写明理由（见 p1 处的注释）；p2 穷举 Z_1000 的全部理想；
// p3 逐行算 1 到 59 的平方，另用中国剩余定理拆成模 4、3、5 数一遍；
// p4 试除分解，再直接看 s^3 − M 除以哪个素数除得尽，另用辗转相除求最大公因数。
//
// 另外顺带核讲解、例题里的事实（不对时直接抛错）：
// - 斐波那契：Z[x]/(x²−x−1) 里 x^n = F_n x + F_{n−1}（n ≤ 40），(5x+3)² = 55x+34。
// - 例 1：ψ(a+bi) = [a+5b] 保持乘法；在 |a|,|b| ≤ 40 上，核恰是 3+2i 的倍数；(100+19i)/(3+2i) = 26−11i。
// - 例 2：8^43 ≡ 50、50^7 ≡ 8（模 77），−21+22 = 1，公私钥 7·43 ≡ 1（模 60 和模 30）。
// - 中国剩余定理：m, n ≤ 30 时 a ↦ (a mod m, a mod n) 在 Z_mn 上是双射，恰在 gcd = 1；94 除以 9、11 余 4、6。
// - 去掉「交换」的反例：上三角二阶阵里 I·J = 0，而 I ∩ J ≠ 0，I + J 是整个环（在系数 −2..2 上）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const mod = (a: number, n: number): number => ((a % n) + n) % n;
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const powMod = (a: number, k: number, n: number): number => {
  let r = 1 % n;
  for (let i = 0; i < k; i++) r = mod(r * a, n);
  return r;
};
const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

// ---------------------------------------------------------------------------
// p1：函数 R → R。每一批给一个判别（在很细的点列上看），再拿检验函数试「差还在」「乘任何函数还在」。
// ---------------------------------------------------------------------------

type Fn = (x: number) => number;

/** 趋于 0 的点列：2^{-k} 和它的相反数，另加几个无关的点。 */
const near0 = Array.from({ length: 200 }, (_, k) => 2 ** -(k + 1)).flatMap((x) => [x, -x]);
const ints = Array.from({ length: 41 }, (_, k) => k - 20);
const others = Array.from({ length: 400 }, (_, k) => (k - 200) / 7 + 0.013);

/** x→0 时极限是 0（只在检验点列上看：越靠近 0，绝对值越小于给定的界）。 */
const inA = (f: Fn): boolean => near0.slice(-40).every((x) => Math.abs(f(x)) < 1e-6);
/** 只在有限个点非零：用无关的点（除去一小批）上全是 0 来看。 */
const inB = (f: Fn): boolean => [...near0, ...others].filter((x) => f(x) !== 0).length <= 3;
/** 在 0 处的值是 0。 */
const inC = (f: Fn): boolean => f(0) === 0;
/** |f(x)| ≤ K|x|：检验点上 |f(x)/x| 的上界不超过 1e6 就算有这样的 K（检验函数的 K 都很小），另要 f(0) = 0。 */
const inD = (f: Fn): boolean =>
  f(0) === 0 && [...ints, ...near0, ...others].every((x) => x === 0 || Math.abs(f(x)) <= 1e6 * Math.abs(x));
/** 在 0 附近的一个区间上处处为 0。 */
const inE = (f: Fn): boolean => f(0) === 0 && near0.slice(-60).every((x) => f(x) === 0);

const multipliers: Fn[] = [
  () => 1,
  (x) => x,
  (x) => (x === 0 ? 0 : 1 / x),
  (x) => (x === 0 ? 0 : 1 / x ** 3),
  (x) => Math.sin(x),
  (x) => (Number.isInteger(x) ? 1e6 : -3),
  (x) => Math.floor(x),
];

const samples: Record<'A' | 'B' | 'C' | 'D' | 'E', { test: (f: Fn) => boolean; fns: Fn[] }> = {
  // f(x) = x 极限是 0，乘 1/x 得 1
  A: { test: inA, fns: [(x) => x, (x) => x * x, (x) => x * Math.sin(x)] },
  // 理由：两个有限集的并有限；乘法不添新的非零点
  B: { test: inB, fns: [() => 0, (x) => (x === 0 ? 5 : 0), (x) => (x === 1 || x === 2 ? 3 : 0)] },
  // 理由：只看 0 这一点，0 − 0 = 0，0 乘任何实数是 0
  C: { test: inC, fns: [(x) => x, (x) => (x === 0 ? 0 : 1), (x) => (x === 0 ? 0 : 1 / x)] },
  // f(x) = x 在里面（K = 1），乘 1/x 得 1，在 0 附近超过任何 K|x|
  D: { test: inD, fns: [(x) => x, (x) => 3 * x * Math.sin(x), (x) => -2 * Math.abs(x)] },
  // 理由：取两个 c 里较小的；0 乘任何实数是 0
  E: { test: inE, fns: [(x) => (Math.abs(x) < 1 ? 0 : 7), (x) => (Math.abs(x) < 1e-3 ? 0 : x)] },
};

function isIdealOnSamples({ test, fns }: { test: (f: Fn) => boolean; fns: Fn[] }): boolean {
  for (const f of fns) check(test(f), 'p1：检验函数自己不在这一批里');
  if (!test(() => 0)) return false;
  for (const f of fns) {
    for (const g of fns) if (!test((x) => f(x) - g(x))) return false;
    for (const h of multipliers) if (!test((x) => h(x) * f(x))) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// 讲解、例题里的事实
// ---------------------------------------------------------------------------

function checkLesson(): void {
  // 斐波那契
  let [p, q] = [1, 0]; // x^1 = 1·x + 0
  let [F, Fprev] = [1, 0];
  for (let n = 1; n <= 40; n++) {
    check(p === F && q === Fprev, `x^${n} 的系数不是斐波那契数`);
    [p, q] = [p + q, p]; // (px+q)x = p(x+1) + qx
    [F, Fprev] = [F + Fprev, F];
  }
  check(25 + 30 === 55 && 25 + 9 === 34, '(5x+3)²');

  // 例 1
  const isMultiple = (a: number, b: number): boolean => (3 * a + 2 * b) % 13 === 0 && (3 * b - 2 * a) % 13 === 0;
  for (let a = -40; a <= 40; a++)
    for (let b = -40; b <= 40; b++) check(isMultiple(a, b) === (mod(a + 5 * b, 13) === 0), `例 1：${a}+${b}i`);
  for (let a = -6; a <= 6; a++)
    for (let b = -6; b <= 6; b++)
      for (let c = -6; c <= 6; c++)
        for (let d = -6; d <= 6; d++)
          check(mod(a * c - b * d + 5 * (a * d + b * c) - (a + 5 * b) * (c + 5 * d), 13) === 0, '例 1：乘法');
  check(3 * 26 + 2 * 11 === 100 && 2 * 26 - 3 * 11 === 19, '例 1：商');

  // 例 2
  check(powMod(8, 43, 77) === 50 && powMod(50, 7, 77) === 8 && mod(-104, 77) === 50, '例 2');
  check(mod(7 * 43, 60) === 1 && mod(7 * 43, 30) === 1, '例 2：指数');

  // 中国剩余定理
  for (let m = 1; m <= 30; m++)
    for (let n = 1; n <= 30; n++) {
      const seen = new Set<number>();
      for (let a = 0; a < m * n; a++) seen.add((a % m) * n + (a % n));
      check((seen.size === m * n) === (gcd(m, n) === 1), `CRT ${m},${n}`);
    }
  check(94 % 9 === 4 && 94 % 11 === 6, '94');

  // 上三角阵 [a b; 0 d]：I 第一列为 0（b,d 任意），J 第二行为 0（a,b 任意）
  const r = [-2, -1, 0, 1, 2];
  for (const b of r) for (const d of r) for (const a2 of r) for (const b2 of r) {
    // [0 b; 0 d][a2 b2; 0 0] = [0·a2 + b·0, 0·b2 + b·0; 0, d·0]
    const prod = [0 * a2 + b * 0, 0 * b2 + b * 0, d * 0];
    check(prod.every((v) => Math.abs(v) === 0), 'IJ 应是零');
  }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.ideals',
  notes: {
    p1: '在检验函数上逐条找反例：A、D 都用 x·(1/x)；没有反例的三项另有一句证明，见注释',
    p2: '穷举 Z_1000 的加法子群，造出商环，看 2 的类有没有逆，取类数最多的',
    p3: '1 到 59 逐个平方，写成六十进制，看末一位；另拆成模 4、3、5 的解再拼回来',
    p4: '试除分解 n，再看 s³−1996 除以哪个素数除得尽；另用辗转相除核对',
  },
  compute() {
    checkLesson();

    // p1
    const p1 = (['A', 'B', 'C', 'D', 'E'] as const).flatMap((k, i) => (isIdealOnSamples(samples[k]) ? [i + 1] : []));

    // p2：像同构于 Z_1000 对核的商。穷举 Z_1000 的加法子群（都是某个 d 的倍数），
    // 真的造出商环，看 2 的类有没有逆，记下最多的类数。
    let p2 = 0;
    for (let d = 1; d <= 1000; d++) {
      if (1000 % d !== 0) continue;
      let inv = false;
      for (let b = 0; b < d; b++) if (mod(2 * b, d) === mod(1, d)) inv = true;
      if (inv) p2 = Math.max(p2, d);
    }

    // p3：平方写成六十进制，看末一位
    const rows: number[] = [];
    for (let k = 1; k <= 59; k++) {
      const digits: number[] = [];
      for (let v = k * k; v > 0; v = Math.floor(v / 60)) digits.push(v % 60);
      if (digits[0] === k) rows.push(k);
    }
    // 另一种办法：模 4、3、5 各自的解，配成 0 到 59 的数，去掉 0
    const sol = (m: number): number[] => Array.from({ length: m }, (_, x) => x).filter((x) => mod(x * x, m) === x);
    const glued = sol(4)
      .flatMap((a) => sol(3).flatMap((b) => sol(5).map((c) => mod(45 * a + 40 * b + 36 * c, 60))))
      .filter((x) => x !== 0)
      .sort((x, y) => x - y);
    check(glued.join() === rows.join(), 'p3：两种办法不一致');
    // 题面：49 = 40 和 1；50、51、52 的末位是 40、21、4；49 到 59 一行也没有
    check(49 * 49 === 40 * 60 + 1, 'p3：49 的平方');
    check([50, 51, 52].map((k) => mod(k * k, 60)).join() === '40,21,4', 'p3：50、51、52 的末位');
    check(rows.every((k) => k < 49), 'p3：泥板上的十一行');

    // p4：乘积超过安全整数，用 BigInt
    const n = 10471663;
    const s = 1730785n;
    const factors: number[] = [];
    let rest = n;
    for (let d = 2; d <= rest; d++) while (rest % d === 0) {
      factors.push(d);
      rest /= d;
    }
    check(factors.length === 2, `p4：n 分解成 ${factors.join('×')}`);
    const v = s ** 3n - 1996n;
    const right = factors.filter((f) => v % BigInt(f) === 0n);
    const wrong = factors.filter((f) => v % BigInt(f) !== 0n);
    check(right.length === 1 && wrong.length === 1, 'p4：应恰有一半算对');
    for (const f of factors) check(gcd(3, f - 1) === 1, `p4：3 和 ${f}−1 不互素，签名指数不存在`);
    check(gcd(Number(v % BigInt(n)), n) === right[0], 'p4：gcd(s³−M, n)');
    // 解答里说的正确签名；它和错签名只在一半上相同
    check((1536800n ** 3n - 1996n) % BigInt(n) === 0n, 'p4：正确的签名');
    check(1536800 % right[0] === Number(s) % right[0] && 1536800 % wrong[0] !== Number(s) % wrong[0], 'p4：只错一半');

    // p6（2）（3）：P、Q 和一批随机的非零阵，照提示里的凑法都得到单位矩阵的非零倍
    type M2 = [number, number, number, number];
    const mul = ([a, b, c, d]: M2, [e, f, g, h]: M2): M2 => [a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h];
    const unit = (i: number, j: number): M2 => [0, 1, 2, 3].map((k) => (k === 2 * i + j ? 1 : 0)) as M2;
    for (let t = 1; t < 625; t++) {
      const A = [0, 1, 2, 3].map((k) => (Math.floor(t / 5 ** k) % 5) - 2) as M2;
      const at = A.findIndex((x) => x !== 0);
      if (at < 0) continue;
      const [r, c] = [Math.floor(at / 2), at % 2];
      const X = mul(mul(unit(0, r), A), unit(c, 0));
      const Y = mul(mul(unit(1, r), A), unit(c, 1));
      check(X.map((x, k) => x + Y[k]).join() === [A[at], 0, 0, A[at]].join(), 'p6：凑单位矩阵');
    }

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: [rows.length, Math.max(...rows)] },
      p4: { type: 'tuple', value: [right[0], wrong[0]] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
