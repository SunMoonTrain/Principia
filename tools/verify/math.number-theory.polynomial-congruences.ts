// 「同余方程与亨泽尔引理」简单题、中等题的独立验算。
// 不用亨泽尔引理，也不用中国剩余定理：尾巴从末位起一位一位往左添，每一位把全部数字试一遍，平方直接用 BigInt 乘。
// 年份那道把 0² 到 9999² 的末四位全列出来；编译器那道把 1 到 999 的每个字节数当真照机器的两步做一遍。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

/** base 进制里末 digits 位的全部尾巴 x，使 ok(x, base^k) 对每个 k 不超过 digits 都成立。 */
function tails(
  base: bigint,
  digits: number,
  ok: (x: bigint, modulus: bigint) => boolean,
): bigint[] {
  let kept = [0n];
  let place = 1n;
  for (let k = 0; k < digits; k++) {
    const modulus = place * base;
    const next: bigint[] = [];
    for (const x of kept) {
      for (let d = 0n; d < base; d++) if (ok(x + d * place, modulus)) next.push(x + d * place);
    }
    kept = next;
    place = modulus;
  }
  return kept;
}

const idempotent = (x: bigint, m: bigint): boolean => (x * x - x) % m === 0n;
const rootOfOne = (x: bigint, m: bigint): boolean => (x * x - 1n) % m === 0n;

function p1(): Computed {
  const ten = tails(10n, 10, idempotent);
  if (!ten.includes(8212890625n)) throw new Error('p1：题面的 8212890625 不对');
  if (ten.length !== 4) throw new Error(`p1：10 进制的尾巴是 ${ten.length} 条`);
  const six = ten.filter((x) => x % 10n === 6n);
  if (six.length !== 1 || six[0]! < 10n ** 9n) throw new Error('p1：末位是 6 的不是恰有一个十位数');
  // 60 进制：取 1 位到 8 位，每一种位数都数一遍，另把前三位的 216000 个余数全部试一遍
  const counts = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => tails(60n, k, idempotent).length);
  let direct = 0;
  for (let x = 0; x < 60 ** 3; x++) if ((x * x - x) % 60 ** 3 === 0) direct++;
  if (counts.some((c) => c !== direct)) throw new Error(`p1：60 进制的条数随位数变：${counts.join('、')}`);
  // 16 进制：同样 1 位到 8 位各数一遍，前三位的 4096 个余数另外全部试一遍
  const hex = [1, 2, 3, 4, 5, 6, 7, 8].map((k) => tails(16n, k, idempotent).length);
  let hexDirect = 0;
  for (let x = 0; x < 16 ** 3; x++) if ((x * x - x) % 16 ** 3 === 0) hexDirect++;
  if (hex.some((c) => c !== hexDirect)) throw new Error(`p1：16 进制的条数随位数变：${hex.join('、')}`);
  return { type: 'tuple', value: [Number(six[0]), hexDirect - 2, direct - 2] };
}

function p2(): Computed {
  const years = [1976, 1981, 1996, 2000, 2009];
  const endings = new Set<number>();
  for (let x = 0; x < 10000; x++) endings.add((x * x) % 10000);
  for (const y of years) {
    let two = false;
    for (let x = 0; x < 100; x++) if ((x * x) % 100 === y % 100) two = true;
    if (!two) throw new Error(`p2：${y} 的末两位当不了平方数的末两位`);
  }
  const lucky = years.flatMap((y, i) => (endings.has(y) ? [i + 1] : []));
  if (lucky.length !== 1) throw new Error(`p2：沾光的不是恰好一个：${lucky.join('、')}`);
  // 三个平方数年份之间没有别的
  if (44 ** 2 !== 1936 || 45 ** 2 !== 2025 || 46 ** 2 !== 2116) throw new Error('p2：平方数年份不对');
  return { type: 'choice', value: lucky };
}

function p3(): Computed {
  const multiplier = 5738987045154082725n;
  const word = 1n << 64n;
  const machine = (bytes: bigint): bigint => ((bytes >> 3n) * multiplier) % word;
  const good: number[] = [];
  for (let size = 1; size < 1000; size++) {
    const s = BigInt(size);
    const most = (word - 1n) / s;
    let fits = true;
    // 隔着的元素个数：0 到 200，再在能放下的范围里均匀取 200 个，最大的一个也试
    for (let i = 0n; i <= 200n && fits; i++) {
      for (const n of [i, (most * i) / 200n]) if (machine(n * s) !== n) fits = false;
    }
    if (fits) good.push(size);
  }
  if (good.length !== 1) throw new Error(`p3：合适的字节数不是恰好一个：${good.join('、')}`);
  // 另一种算法：辗转相除求乘数模 2^64 的逆元，再乘 8
  let [r0, r1, t0, t1] = [word, multiplier, 0n, 1n];
  while (r1 !== 0n) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  const inverse = ((t0 % word) + word) % word;
  if (Number(inverse) * 8 !== good[0]) throw new Error(`p3：逆元是 ${inverse}，和逐个试的对不上`);
  return { type: 'number', value: good[0]! };
}

function p4(): Computed {
  if (425781249n ** 2n !== 181289672000000001n) throw new Error('p4：题面的平方不对');
  const gauss = 425781249n;
  const changed = 925781249n;
  const nine = tails(10n, 9, rootOfOne);
  if (!nine.includes(gauss) || !nine.includes(changed)) throw new Error('p4：题面的两个数不都合格');
  /** 九位以上的数 x（共 digits 位）往左再添 more 位，每位十个数字全试，返回还剩几种写法。 */
  const survivors = (x: bigint, digits: number, more: number): number => {
    let kept = [x];
    let place = 10n ** BigInt(digits);
    for (let k = 0; k < more; k++) {
      const next: bigint[] = [];
      for (const y of kept) {
        for (let d = 0n; d < 10n; d++) if (rootOfOne(y + d * place, 10n * place)) next.push(y + d * place);
      }
      kept = next;
      place *= 10n;
    }
    return kept.length;
  };
  const dead = nine.filter((x) => survivors(x, 9, 1) === 0);
  const pair = [gauss, changed].filter((x) => dead.includes(x));
  if (pair.length !== 1) throw new Error(`p4：两个数里走到头的不是恰好一个：${pair.join('、')}`);
  // 没走到头的四个，再添 12 位也都还在
  if (nine.some((x) => !dead.includes(x) && survivors(x, 9, 12) === 0)) throw new Error('p4：有的数后来才断');
  // 第十位：先过十位的检查，再要求往后 12 位都写得下去
  const tenth = [0n, 1n, 2n, 3n, 4n, 5n, 6n, 7n, 8n, 9n].filter((d) =>
    rootOfOne(gauss + d * 10n ** 9n, 10n ** 10n),
  );
  const lasting = tenth.filter((d) => survivors(gauss + d * 10n ** 9n, 10, 12) > 0);
  if (lasting.length !== 1) throw new Error(`p4：第十位不是恰好一种：${lasting.join('、')}`);
  // 另一条路：例 1 的十位数乘 2 减 1，末十位该是同一个数
  if ((2n * 8212890625n - 1n) % 10n ** 10n !== gauss + lasting[0]! * 10n ** 9n) throw new Error('p4：和例 1 对不上');
  return { type: 'tuple', value: [Number(pair[0]), dead.length, Number(lasting[0])] };
}

export const verification: Verification = {
  lesson: 'math.number-theory.polynomial-congruences',
  notes: {
    p1: '从末位起一位一位往左添，每位把全部数字试一遍，得到 10 进制十位的四条尾巴；16 进制、60 进制取 1 到 8 位各数一遍，三位的 4096 个、216000 个余数另外全部试过。',
    p2: '把 0² 到 9999² 的末四位全列出来，看五个年份在不在里面；末两位都过得了关也一起核。',
    p3: '1 到 999 的每个字节数，照「右移 3 位、乘、留低 64 位」当真做四百来次，留下次次都对的，只有一个；另用辗转相除求逆元，结果相同。',
    p4: '平方末九位是 000000001 的九位尾巴逐位试出来，再往左逐位试十个数字，看谁断：断的在第十位就断，别的再添 12 位都还在。高斯的数添 1 到第十一位断，添 6 不断，和例 1 的数乘 2 减 1 对得上。',
  },
  compute() {
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
