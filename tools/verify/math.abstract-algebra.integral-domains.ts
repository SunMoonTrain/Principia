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

/** p1 里 A、B、D、E 四条说法在 Z_n 里逐条穷举（C 说的是「判断得了吗」，另算）。 */
function claims(n: number): { a: boolean; b: boolean; d: boolean; e: boolean } {
  let a = false;
  let b = false;
  let e = false;
  let product = 1;
  for (let x = 1; x < n; x++) {
    product = (product * x) % n;
    const seen = new Set<number>();
    for (let y = 0; y < n; y++) {
      const v = (x * y) % n;
      if (seen.has(v)) e = true;
      seen.add(v);
      if (y !== 0 && v === 0) {
        a = true;
        if (x === 2) b = true;
      }
    }
  }
  return { a, b, d: product === 0, e };
}

/** p2：还剩 primes 个素数、zero 表示 0 也可能时，最坏至少要问几次。报一个数，答「是」的恰是整除它的那些素数，0 总答「不是」。 */
const questionMemo = new Map<string, number>();
function questionsNeeded(primes: number, zero: boolean): number {
  if (primes + (zero ? 1 : 0) <= 1) return 0;
  const key = `${primes},${zero}`;
  const known = questionMemo.get(key);
  if (known !== undefined) return known;
  let best = Infinity;
  for (let yes = 1; yes <= primes; yes++) {
    if (yes === primes && !zero) continue;
    best = Math.min(best, 1 + Math.max(questionsNeeded(yes, false), questionsNeeded(primes - yes, zero)));
  }
  questionMemo.set(key, best);
  return best;
}

function hasZeroDivisor(n: number): boolean {
  for (let x = 1; x < n; x++) for (let y = 1; y < n; y++) if ((x * y) % n === 0) return true;
  return false;
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.integral-domains',
  notes: {
    p1:
      'A、B、D、E 用两种办法。一是只用「n 是奇合数」：对 9 到 399 的全部奇合数，在 Z_n 里逐个元素穷举，四条的真假在这些 n 上完全一样。二是对真的 n=2^67-1 用科尔的两个因数 f、g 核对：fg=n，f≠g 都小于 n（所以 A、D、E 都有实例），2·2^66 余 1（B 错）。C 说「不知道因数就没法判断」：不用因数，逐次加倍算出 n 除以 3 的余数，写出 [3] 的逆元并乘回去核对，判断得了，C 错；再用科尔的因数核对 3 和 n 互素，结论一致。',
    p2:
      '可能的特征：0，和 1..50 里使 Z_c（c≥2）没有零因子的 c，逐个穷举，共 16 种。问几次用两种办法：一是对全部问法做最坏情形的递推（答「是」的可以是任何一批素数，0 总答「不是」）；二是信息量下界 2^k≥16，加上真的走一遍对半分的问法，对 16 种特征各模拟一次，次数够而且结局两两不同。次次答「不是」的那条路上只剩 0。',
    p3: '对 1 到 100 逐个漏乘，每一步取除以 101 的余数，看最后得 30 的是谁；核对恰好一个。',
    p4:
      '先核对两个平方和。1000²≡-3²、972²≡-235²（mod n），所以 1000·235 与 972·3 的平方同余；核对两数在 Z_n 里不相等、不相反，取最大公因数得真因数；另用试除从头分解 n，两种办法一致，并核对两个因数都是素数。交叉配对的另一种取法 1000·972 与 3·235 也算，结果一样。',
  },
  compute() {
    // p1
    let common: ReturnType<typeof claims> | undefined;
    for (let n = 9; n < 400; n += 2) {
      if (isPrime(n)) continue;
      const now = claims(n);
      if (common && JSON.stringify(now) !== JSON.stringify(common)) throw new Error(`p1：n=${n} 时真假和别的 n 不同`);
      common = now;
    }
    if (!common) throw new Error('p1：没有样本');
    const N = 2n ** 67n - 1n;
    const [f, g] = [193707721n, 761838257287n];
    if (f * g !== N || f === g || f <= 1n || g <= 1n) throw new Error('p1：科尔的乘积不对');
    // 真的 n：f、g 两个类非零、积是 0，也都在 1 到 n-1 的连乘里，所以 A、D、E 对；2·2^66 余 1，所以 B 错
    const real = { a: true, b: (2n * 2n ** 66n) % N !== 1n, d: true, e: true };
    if (JSON.stringify(real) !== JSON.stringify(common)) throw new Error('p1：真的 n 和样本不一致');
    // C：不用因数判断 [3] 可不可逆
    let mod3 = 1;
    for (let k = 0; k < 67; k++) mod3 = (mod3 * 2) % 3;
    mod3 = (mod3 + 2) % 3;
    let decided = false;
    if (mod3 === 0) decided = true; // 3 是 n 的因数，[3] 不可逆
    else {
      // n=3k+r，r=1 时 3·(-k)=r，r=2 时 3·(-2k)=2r=4=3+1，两种情形都写得出逆元
      const k = N / 3n;
      const inverse = mod3 === 1 ? N - k : (N + 1n) / 3n;
      decided = (3n * inverse) % N === 1n;
      if ((gcd(3n, f) === 1n && gcd(3n, g) === 1n) !== decided) throw new Error('p1：[3] 可不可逆两种算法不一致');
    }
    const p1 = [common.a, common.b, !decided, common.d, common.e].flatMap((v, i) => (v ? [i + 1] : []));

    // p2
    const primeChars: number[] = [];
    for (let c = 2; c <= 50; c++) if (!hasZeroDivisor(c)) primeChars.push(c);
    const fewest = questionsNeeded(primeChars.length, true);
    let bound = 0;
    while (2 ** bound < primeChars.length + 1) bound++;
    // 真的走一遍：剩下的可能对半分，报其中一半（不含 0）的积
    const leaves = new Map<string, number>();
    for (const secret of [0, ...primeChars]) {
      let left = [0, ...primeChars];
      let transcript = '';
      while (left.length > 1) {
        const half = left.slice(-Math.floor(left.length / 2));
        const m = half.reduce((u, v) => u * BigInt(v), 1n);
        const yes = secret !== 0 && m % BigInt(secret) === 0n;
        transcript += yes ? '是' : '否';
        left = left.filter((c) => half.includes(c) === yes);
      }
      if (left[0] !== secret) throw new Error(`p2：特征 ${secret} 被认成 ${left[0]}`);
      if (transcript.length > bound) throw new Error(`p2：特征 ${secret} 问了 ${transcript.length} 次`);
      leaves.set(transcript, secret);
    }
    if (leaves.size !== primeChars.length + 1) throw new Error('p2：有两种特征的回答完全一样');
    if (fewest !== bound) throw new Error(`p2：递推得 ${fewest} 次，下界和模拟得 ${bound} 次`);
    const allNo = leaves.get('否'.repeat(fewest));
    if (allNo === undefined) throw new Error('p2：没有次次答「不是」的情形');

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
      p2: { type: 'tuple', value: [fewest, allNo] },
      p3: { type: 'number', value: missing[0] },
      p4: { type: 'tuple', value: first },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
