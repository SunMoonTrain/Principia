// 「二次剩余」简单题、中等题的独立验算。
// 不用判别法、高斯引理这些定理：谁是平方，一律把 1² 到 (p-1)² 逐个算出来看。
// 抓谎那道在一批素数上逐个对七句话，再用符号的全部搭配另算一遍；梅森数的那道直接数素数、直接看 2 是不是平方。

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
  const moduli = [97, 5, 7, 13, 17];
  const gates = moduli.map((m) => ({ m, pass: squareResidues(m) }));
  // 办法一：五个比例相乘
  const byProduct = gates.reduce((t, { m, pass }) => (t * pass.size) / m, 10000);
  // 办法二：余数的全部搭配走一遍，也就是把 0 到 750294 逐个过五关
  const period = moduli.reduce((t, m) => t * m, 1);
  let through = 0;
  for (let n = 0; n < period; n++) if (gates.every(({ m, pass }) => pass.has(n % m))) through++;
  const byCount = (10000 * through) / period;
  if (Math.abs(byProduct - byCount) > 1e-6) throw new Error('p1：两种算法对不上');
  return { type: 'tuple', value: [gates[0]!.pass.size, byCount] };
}

function p2(): Computed {
  const asked = [-1, 98, -50, 12, -27, 150, -24];
  const said = [false, false, true, true, false, true, true];
  // 办法一：100 到 5000 的素数，逐个列平方，留下恰好错一句的
  const seen = new Set<string>();
  let count = 0;
  for (const p of primesUpTo(5000)) {
    if (p <= 100) continue;
    const squares = squareResidues(p);
    const wrong = asked.filter((a, i) => squares.has(mod(a, p)) !== said[i]);
    if (wrong.length !== 1) continue;
    count++;
    seen.add(`${wrong[0]},${p % 8}`);
  }
  if (count < 50 || seen.size !== 1) {
    throw new Error(`p2：答案不唯一或检验太少：${[...seen].join('；')}，${count} 个素数`);
  }
  const [lie, rest] = [...seen][0]!.split(',').map(Number) as [number, number];
  // 办法二：-1、2、3 的符号共 8 种搭配，按保持乘法推出七句，只许错一句
  const parts = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const lies: number[] = [];
  for (let s = 0; s < 8; s++) {
    const non = [s & 1, (s >> 1) & 1, (s >> 2) & 1];
    const wrong = asked.filter(
      (_, i) => (parts[i]!.reduce((t, e, j) => t + e * non[j]!, 0) % 2 === 0) !== said[i],
    );
    if (wrong.length === 1) lies.push(wrong[0]!);
  }
  if (lies.length !== 1 || lies[0] !== lie) throw new Error('p2：两种算法对不上');
  return { type: 'tuple', value: [lie, rest] };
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
  // 办法一：一个周期逐条硬加；办法二：二次剩余的和乘 2 再除以槽数
  const average = (n: number): number => {
    let total = 0;
    for (let k = 0; k < n; k++) total += (k * k) % n;
    const sum = [...squareResidues(n)].reduce((t, r) => t + r, 0);
    if (2 * sum !== total) throw new Error(`p4：N=${n} 两种算法对不上`);
    return total / n;
  };
  if (average(31) !== 12 || average(47) !== 18) throw new Error('p4：解答里 31、47 的平均数不对');
  return { type: 'tuple', value: [average(17), average(23), average(1009)] };
}

export const verification: Verification = {
  lesson: 'math.number-theory.quadratic-residues',
  notes: {
    p1: '把 0² 到 96² 除以 97 的余数逐个列出来数；五关的比例相乘，再把 0 到 750294 逐个过五关数一遍，两个数一致。',
    p2: '100 到 5000 的素数逐个列平方，留下恰好错一句的，错的数和除以 8 的余数都只有一种；再把 -1、2、3 的八种符号搭配走一遍。',
    p3: '筛出不超过 46340 的素数，留下除以 62 余 1 的，再逐个列平方看 2 在不在里面，读出除以 248 的余数；三个个数一起核。',
    p4: '一个周期的深度逐条硬加，除以槽数；再用二次剩余的和乘 2 核一遍。解答里 31、47 的平均数一起核。',
  },
  compute() {
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
