// 「二次剩余」简单题、中等题的独立验算。
// 不用判别法、高斯引理这些定理：谁是平方，一律把 1² 到 (p-1)² 逐个算出来看；
// 选择题的「一定对」在一批素数上逐个找反例；梅森数的那道直接数素数、直接看 2 是不是平方。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

/** 不超过 max 的全部素数（筛法）。 */
function primesUpTo(max: number): number[] {
  const composite = new Uint8Array(max + 1);
  const primes: number[] = [];
  for (let n = 2; n <= max; n++) {
    if (composite[n]) continue;
    primes.push(n);
    for (let m = n * n; m <= max; m += n) composite[m] = 1;
  }
  return primes;
}

const mod = (a: number, m: number): number => ((a % m) + m) % m;

/** 0², 1², …, (m-1)² 除以 m 的余数组成的集合。 */
function squareResidues(m: number): Set<number> {
  const s = new Set<number>();
  for (let x = 0; x < m; x++) s.add((x * x) % m);
  return s;
}

function p1(): Computed {
  const all = squareResidues(97);
  // 名单漏了余数 0：从 1² 起逐个试，第一个余数不在（漏了 0 的）名单里的平方数
  const list = new Set([...all].filter((r) => r !== 0));
  let n = 1;
  while (list.has((n * n) % 97)) n++;
  return { type: 'tuple', value: [all.size, n * n] };
}

function p2(): Computed {
  const alive = [true, true, true, true, true];
  let count = 0;
  for (const p of primesUpTo(3000)) {
    if (p <= 100) continue;
    const squares = squareResidues(p);
    const isSquare = (a: number): boolean => squares.has(mod(a, p));
    if (isSquare(98) || !isSquare(-50)) continue;
    count++;
    let root = false;
    for (let x = 0; x < p; x++) {
      const s = (x * x) % p;
      if (((s + 1) * mod(s - 2, p)) % p === 0) root = true;
    }
    const truth = [
      p % 8 === 3,
      isSquare(1800),
      root,
      isSquare(5),
      isSquare(3) !== isSquare(-12),
    ];
    truth.forEach((t, i) => {
      if (!t) alive[i] = false;
    });
  }
  if (count < 50) throw new Error('p2：满足两句话的素数太少，检验不够');
  return { type: 'choice', value: alive.flatMap((t, i) => (t ? [i + 1] : [])) };
}

function p3(): Computed {
  const limit = Math.floor(Math.sqrt(2 ** 31 - 1));
  if (limit !== 46340) throw new Error('p3：开方的界不是 46340');
  const primes = primesUpTo(limit);
  const step62 = primes.filter((q) => q % 62 === 1);
  // q 整除 2^31-1 时 2^32 除以 q 余 2，2 是 2^16 的平方；所以只留下「2 是平方」的那些
  const kept = step62.filter((q) => squareResidues(q).has(2));
  if (primes.length !== 4792 || step62.length !== 157 || kept.length !== 84) {
    throw new Error(`p3：题面的个数对不上：${primes.length}、${step62.length}、${kept.length}`);
  }
  const classes = [...new Set(kept.map((q) => q % 248))].sort((x, y) => x - y);
  if (classes.length !== 2) throw new Error(`p3：余数不是两种：${classes.join('、')}`);
  // 顺带核一遍：4792 个素数里没有一个整除 2^31-1
  if (primes.some((q) => 2147483647 % q === 0)) throw new Error('p3：2^31-1 有小因数');
  return { type: 'tuple', value: classes };
}

function p4(): Computed {
  const average = (n: number): number => {
    let total = 0;
    for (let k = 0; k < n; k++) total += (k * k) % n;
    return total / n;
  };
  return { type: 'tuple', value: [average(17), average(23)] };
}

export const verification: Verification = {
  lesson: 'math.number-theory.quadratic-residues',
  notes: {
    p1: '把 0² 到 96² 除以 97 的余数逐个列出来数；再从 1² 起逐个试，找第一个被漏了 0 的名单淘汰的平方数。',
    p2: '在 100 到 3000 之间满足两句话的全部素数上，逐个列平方，给五个选项找反例。',
    p3: '筛出不超过 46340 的素数，留下除以 62 余 1 的，再逐个列平方看 2 在不在里面，读出除以 248 的余数；三个个数一起核。',
    p4: '一个周期的深度逐条硬加，除以槽数。',
  },
  compute() {
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
