// 独立验算 math.abstract-algebra.integral-domains 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用这一节的定理（整环的特征是素数、威尔逊定理），有限的一律穷举，大数用 BigInt 精确算。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.integral-domains.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function gcd(a: bigint, b: bigint): bigint {
  let [x, y] = [a < 0n ? -a : a, b < 0n ? -b : b];
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** p1 的五条说法在 Z_n 里逐条穷举。 */
function claims(n: number): boolean[] {
  let a = false;
  let b = true;
  let c = false;
  let d = false;
  let e = false;
  for (let x = 1; x < n; x++) {
    const seen = new Set<number>();
    let zero = false;
    let one = false;
    for (let y = 0; y < n; y++) {
      const v = (x * y) % n;
      if (seen.has(v)) e = true;
      seen.add(v);
      if (y !== 0 && v === 0) zero = true;
      if (v === 1) one = true;
    }
    if (zero) a = true;
    else b = false;
    if (!one) c = true;
    if (x === 2 && zero) d = true;
  }
  return [a, b, c, d, e];
}

/** 有限个 Z_n 直积的特征：把全 1 的元素一个个加，直到回到零。 */
function charOf(ns: number[]): number {
  const s = ns.map(() => 0);
  for (let k = 1; ; k++) {
    ns.forEach((n, i) => (s[i] = (s[i] + 1) % n));
    if (s.every((v) => v === 0)) return k;
  }
}

function hasZeroDivisor(n: number): boolean {
  for (let x = 1; x < n; x++) for (let y = 1; y < n; y++) if ((x * y) % n === 0) return true;
  return false;
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.integral-domains',
  notes: {
    p1:
      '题目只许用「n 是奇的、大于 1、不是素数」。对 9 到 399 的全部奇合数 n，在 Z_n 里逐个元素穷举五条说法，每个 n 都成立的才算可以断定；五条的真假在这些 n 上完全一样。再对真的 n=2^67-1 用科尔的两个因数核对：乘积相符，[2] 的逆元是 (n+1)/2，取 a、b 为两个因数时 A、C、E 都有实例。',
    p2:
      '特征 c 要满足：210 个 1 是 0，30 个 1 不是 0。对 c=1..210 在 Z_c 里真的加，合格的 c 共几个；超过 210 的 c 和特征 0 过不了第一句。每个合格的 c 由 Z_c 取到。整环里 1 生成的那些元素照 Z_c 相乘，所以 c 必须使 Z_c 没有零因子，逐个穷举，只剩一个；它由 Z_c 自己取到。',
    p3: '对 1 到 100 逐个漏乘，每一步取除以 101 的余数，看最后得 30 的是谁；核对恰好一个。',
    p4:
      '先核对两个平方和。1000²≡-3²、972²≡-235²（mod n），所以 1000·235 与 972·3 的平方同余；核对两数在 Z_n 里不相等、不相反，取最大公因数得真因数；另用试除从头分解 n，两种办法一致，并核对两个因数都是素数。交叉配对的另一种取法 1000·972 与 3·235 也算，结果一样。',
  },
  compute() {
    // p1
    let common: boolean[] | undefined;
    for (let n = 9; n < 400; n += 2) {
      if (isPrime(n)) continue;
      const now = claims(n);
      if (common && now.some((v, i) => v !== common?.[i])) throw new Error(`p1：n=${n} 时真假和别的 n 不同`);
      common = now;
    }
    if (!common) throw new Error('p1：没有样本');
    const N = 2n ** 67n - 1n;
    const [f, g] = [193707721n, 761838257287n];
    if (f * g !== N) throw new Error('p1：科尔的乘积不对');
    if ((2n * ((N + 1n) / 2n)) % N !== 1n) throw new Error('p1：[2] 的逆元不对');
    if (gcd(f, N) === 1n) throw new Error('p1：因数和 n 互素');
    const p1 = common.flatMap((v, i) => (v ? [i + 1] : []));

    // p2
    const chars: number[] = [];
    for (let c = 1; c <= 210; c++) {
      let s = 0;
      let at30 = -1;
      for (let k = 1; k <= 210; k++) {
        s = (s + 1) % c;
        if (k === 30) at30 = s;
      }
      if (s === 0 && at30 !== 0) {
        if (charOf([c]) !== c) throw new Error(`p2：Z_${c} 的特征不是 ${c}`);
        chars.push(c);
      }
    }
    const domainChars = chars.filter((c) => !hasZeroDivisor(c));
    if (domainChars.length !== 1) throw new Error(`p2：整环的特征有 ${domainChars.length} 种可能`);

    // p3
    const missing: number[] = [];
    for (let skip = 1; skip <= 100; skip++) {
      let r = 1;
      for (let k = 1; k <= 100; k++) if (k !== skip) r = (r * k) % 101;
      if (r === 30) missing.push(skip);
    }
    if (missing.length !== 1) throw new Error(`p3：漏乘的数有 ${missing.length} 种可能`);

    // p4
    const n = 1000009n;
    if (1000n ** 2n + 3n ** 2n !== n || 972n ** 2n + 235n ** 2n !== n) throw new Error('p4：平方和不对');
    const bySquares = (x: bigint, y: bigint): number[] => {
      if ((x * x - y * y) % n !== 0n) throw new Error('p4：两数平方不同余');
      if ((x - y) % n === 0n || (x + y) % n === 0n) throw new Error('p4：两数相等或相反');
      return [Number(gcd(x - y, n)), Number(gcd(x + y, n))].sort((u, v) => u - v);
    };
    const first = bySquares(1000n * 235n, 972n * 3n);
    const second = bySquares(1000n * 972n, 3n * 235n);
    const trial: number[] = [];
    let rest = Number(n);
    for (let d = 2; rest > 1; d++)
      while (rest % d === 0) {
        trial.push(d);
        rest /= d;
      }
    for (const way of [first, second])
      if (way.join() !== trial.join() || !way.every(isPrime)) throw new Error('p4：几种办法分解的结果不同');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [domainChars[0], chars.length] },
      p3: { type: 'number', value: missing[0] },
      p4: { type: 'tuple', value: first },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
