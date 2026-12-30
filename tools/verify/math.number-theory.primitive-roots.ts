// 「原根与指标」简单题、中等题的独立验算。
// 不用次数、原根和指标的定理：指数那道另取小素数把 k 次方当真全算一遍；
// 循环节那道按长除法的余数走到重复为止；声呐那道把图平移每一种格数逐点数重合；
// 挪末位那道从 1 位起一位一位加长，每种位数把末位数字全试，头一个合格的当真搬一次末位再乘。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

function power(base: bigint, exponent: bigint, modulus: bigint): bigint {
  let result = 1n % modulus;
  let b = base % modulus;
  for (let e = exponent; e > 0n; e >>= 1n) {
    if (e & 1n) result = (result * b) % modulus;
    b = (b * b) % modulus;
  }
  return result;
}

function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

/** 0 到 p−1 的 k 次方除以 p，余数是不是各不相同（全部算一遍）。 */
function distinctPowers(k: number, p: number): boolean {
  const seen = new Set<bigint>();
  for (let x = 0; x < p; x++) seen.add(power(BigInt(x), BigInt(k), BigInt(p)));
  return seen.size === p;
}

function p1(): Computed {
  const primes: bigint[] = [2n ** 64n - 2n ** 32n + 1n, 2n ** 31n - 1n];
  if (primes[0]! - 1n !== 2n ** 32n * 3n * 5n * 17n * 257n * 65537n) throw new Error('p1：题面的分解不对');
  // 小素数上全部试一遍：k 次方各不相同，恰好在 k 和 p−1 互素的时候
  for (const p of [2, 3, 5, 7, 11, 13, 31, 41, 61, 71, 101, 211]) {
    for (let k = 1; k <= 12; k++) {
      if (distinctPowers(k, p) !== (gcd(BigInt(k), BigInt(p - 1)) === 1n)) {
        throw new Error(`p1：p=${p}、k=${k} 时全部算出来的和互素的判法不合`);
      }
    }
  }
  const smallest = primes.map((p) => {
    for (let k = 2n; ; k++) {
      if (gcd(k, p - 1n) === 1n) {
        // 够用的一面：有 u 使 ku ≡ 1（模 p−1），开得回来，拿一批 x 当真来回一趟
        let u = 1n;
        while ((u * (p - 1n) + 1n) % k !== 0n) u++;
        const back = (u * (p - 1n) + 1n) / k;
        for (let x = 0n; x < 300n; x++) {
          const y = (x * x * 1234567n + x) % p;
          if (power(power(y, k, p), back, p) !== y) throw new Error(`p1：k=${k} 时开不回来`);
        }
        return Number(k);
      }
      // 不行的一面：k 和 p−1 的公因子 d 大于 1，找一个不是 1 的数，它的 k 次方也是 1
      const d = gcd(k, p - 1n);
      let clash = false;
      for (let a = 2n; a < 200n && !clash; a++) {
        const x = power(a, (p - 1n) / d, p);
        if (x !== 1n && power(x, k, p) === 1n) clash = true;
      }
      if (!clash) throw new Error(`p1：k=${k} 没找到撞在一起的两个数`);
    }
  });
  return { type: 'tuple', value: smallest };
}

/** 1/n 的循环节：长除法的余数从 1 出发，走到又是 1 为止（n 和 10 互素）。 */
function period(n: number): number {
  let r = 10 % n;
  let k = 1;
  while (r !== 1) {
    r = (r * 10) % n;
    k++;
  }
  return k;
}

function p2(): Computed {
  if (period(7) !== 6 || period(49) !== 42 || period(343) !== 294) throw new Error('p2：题面 7 的三个数不对');
  if (period(487) !== 486) throw new Error('p2：题面 487 的循环节不对');
  const big = 10n ** 486n - 1n;
  if (big % 487n ** 2n !== 0n || big % 487n ** 3n === 0n) throw new Error('p2：题面 10^486−1 的倍数关系不对');
  return { type: 'tuple', value: [period(487 ** 2), period(487 ** 3)] };
}

/** 图 (i, f(i)) 平移 (a, b) 后和原图最多重合几点，(a, b) 取遍不是 (0, 0) 的一切整数格。 */
function mostHits(f: number[]): number {
  const n = f.length;
  let most = 0;
  for (let a = -n; a <= n; a++) {
    for (let b = -11; b <= 11; b++) {
      if (a === 0 && b === 0) continue;
      let hits = 0;
      for (let i = 0; i < n; i++) {
        const j = i + a;
        if (j >= 0 && j < n && f[j] === f[i]! + b) hits++;
      }
      most = Math.max(most, hits);
    }
  }
  return most;
}

function p3(): Computed {
  const rules: ((i: number) => number)[] = [
    (i) => 3 ** i % 11,
    (i) => i ** 2 % 11,
    (i) => i ** 3 % 11,
    (i) => (5 * 2 ** i) % 11,
    (i) => (3 * i) % 11,
  ];
  const slots = Array.from({ length: 10 }, (_, k) => k + 1);
  const good = rules.flatMap((rule, k) => (mostHits(slots.map(rule)) <= 1 ? [k + 1] : []));
  return { type: 'choice', value: good };
}

/** 末位挪到最前面正好变成 times 倍的最小正整数。 */
function parasite(times: bigint): bigint {
  for (let digits = 2; digits < 100; digits++) {
    const top = 10n ** BigInt(digits - 1);
    let best: bigint | null = null;
    for (let last = 1n; last < 10n; last++) {
      // n = 10a + last，搬完是 last·top + a；要 last·top + a = times·(10a + last)
      const right = last * (top - times);
      if (right < 0n || right % (10n * times - 1n) !== 0n) continue;
      const n = 10n * (right / (10n * times - 1n)) + last;
      if (n < top || n >= 10n * top) continue;
      const text = n.toString();
      if (BigInt(text.at(-1)! + text.slice(0, -1)) !== times * n) throw new Error('p4：当真搬一次对不上');
      if (best === null || n < best) best = n;
    }
    if (best !== null) return best;
  }
  throw new Error('p4：100 位以内没有');
}

function p4(): Computed {
  if (parasite(2n) !== 105263157894736842n) throw new Error('p4：2 倍的不是 18 位');
  // 六位以内另外逐个试，不列方程
  for (let n = 1; n < 1_000_000; n++) {
    const text = String(n);
    const moved = Number(text.at(-1)! + text.slice(0, -1));
    if (moved === 3 * n || moved === 2 * n) throw new Error(`p4：${n} 太短了`);
    if (moved === 5 * n) {
      if (BigInt(n) !== parasite(5n)) throw new Error('p4：5 倍的最小数两种算法不合');
      break;
    }
  }
  return {
    type: 'tuple',
    value: [parasite(3n).toString().length, parasite(5n).toString().length],
  };
}

export const verification: Verification = {
  lesson: 'math.number-theory.primitive-roots',
  notes: {
    p1: '十二个小素数上把 0 到 p−1 的 k 次方全部算一遍，核「互素才各不相同」；两个大素数从 k=2 起逐个试：不行的当真找出一个不是 1、k 次方却是 1 的数，行的拿 300 个数当真开回来。',
    p2: '按长除法的余数一步一步走到重复，走了 486 步和 236682 步；题面里 7、49、343 的三个位数和 10^486−1 的倍数关系也核了。',
    p3: '把图平移每一种横竖格数，逐点数重合，取最多的一次；只平移、不绕回来。',
    p4: '位数从 2 往上加，每种位数把末位 1 到 9 全试，找到以后当真搬一次末位核对；六位以内另外逐个数试过。2 倍的确实是 18 位。',
  },
  compute() {
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
