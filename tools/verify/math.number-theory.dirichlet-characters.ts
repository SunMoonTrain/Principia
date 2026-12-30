// 「狄利克雷特征标」简单题、中等题的独立验算。
// 不用讲解的指标、提升、合成那几条：先把模 q 的特征标一张一张真的造出来
// （从 {1} 起逐个添元素，每添一个就把开得出的方根全部试一遍），再逐条照定义查、照题面数。
// 特征标的值写成「转几分之几圈」，用整数记，不用小数。
// 另外核讲解、例题（checkTheorems、checkLesson）和第 2、3、5 到 8 题（checkProblems）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Computed, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const mod = (a: number, m: number): number => ((a % m) + m) % m;

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

const unitsOf = (q: number): number[] =>
  Array.from({ length: q }, (_, i) => i + 1).filter((a) => gcd(a, q) === 1);

/** 模 q 的一个特征标：turns[a % q] 是转过的份数，一整圈分成 full 份；不互素的地方是 null。 */
interface Character {
  q: number;
  full: number;
  turns: (number | null)[];
}

/** 模 q 的全部特征标：从只含 1 的那张表起，逐个添元素，新元素的值把每一种方根都试一遍。 */
function allCharacters(q: number): Character[] {
  const units = unitsOf(q);
  const full = units.length; // 每个值的 φ(q) 次方是 1，所以转的份数是整数
  let tables: Map<number, number>[] = [new Map([[1 % q, 0]])];
  let covered = [1 % q];
  for (const u of units) {
    const g = u % q;
    if (covered.includes(g)) continue;
    // g 的几次方第一次落回已有的那一堆
    const powers = [1 % q];
    while (powers.length === 1 || !covered.includes(powers.at(-1)!)) powers.push((powers.at(-1)! * g) % q);
    const k = powers.length - 1;
    const back = powers[k]!;
    const next: Map<number, number>[] = [];
    for (const table of tables)
      for (let t = 0; t < full; t++) {
        if (mod(k * t - table.get(back)!, full) !== 0) continue;
        const bigger = new Map<number, number>();
        for (let j = 0; j < k; j++)
          for (const h of covered) bigger.set((h * powers[j]!) % q, (table.get(h)! + j * t) % full);
        next.push(bigger);
      }
    tables = next;
    covered = [...tables[0]!.keys()];
  }
  return tables.map((table) => ({
    q,
    full,
    turns: Array.from({ length: q }, (_, a) => table.get(a) ?? null),
  }));
}

const at = (c: Character, n: number): number | null => c.turns[mod(n, c.q)]!;
/** 实特征标的值 0、1、-1。 */
const realAt = (c: Character, n: number): number => {
  const t = at(c, n);
  return t === null ? 0 : t === 0 ? 1 : -1;
};
const isReal = (c: Character): boolean => c.turns.every((t) => t === null || (2 * t) % c.full === 0);
const isPrincipal = (c: Character): boolean => c.turns.every((t) => t === null || t === 0);

/** 导子：最小的正因数 d，使得和 q 互素、除以 d 同余的两个数总标一样的值。 */
function conductor(c: Character): number {
  const units = unitsOf(c.q);
  for (let d = 1; d <= c.q; d++) {
    if (c.q % d !== 0) continue;
    const seen = new Map<number, number>();
    const ok = units.every((a) => {
      const v = at(c, a)!;
      const old = seen.get(a % d);
      seen.set(a % d, v);
      return old === undefined || old === v;
    });
    if (ok) return d;
  }
  throw new Error('导子找不到');
}

function p1(): Computed {
  // 题面印的乘积：奇素数和它的分母
  const printed: [number, number][] = [[3, 2], [5, 6], [7, 8], [11, 10], [13, 14], [17, 16], [19, 18], [23, 24]];
  const asked = [9, 15, 21, 25, 33, 35];
  // 办法一：把每个因子 p/(p∓1) 摊成 1 ± 1/p + 1/p² ± …，真的一个一个乘开，读 1/n 的系数（n 不超过 28 只含这些素数）
  const N = 35;
  let row = Array.from({ length: N + 1 }, (_, n) => (n === 1 ? 1 : 0));
  for (const [p, below] of printed) {
    const next = [...row];
    for (let e = p, c = p - below; e <= N; e *= p, c *= p - below)
      for (let m = 1; m * e <= N; m++) next[m * e]! += c * row[m]!;
    row = next;
  }
  // 办法二：牛顿信里的正负号，两个两个地换，8 个数重复一次
  const newton = [0, 1, 0, 1, 0, -1, 0, -1];
  for (let n = 1; n <= 28; n++) check(row[n] === newton[n % 8], `p1：1/${n} 的系数对不上`);
  check(asked.every((n) => row[n] === newton[n % 8]), 'p1：问的六项两种办法对不上');
  // 乘积、级数都真的靠近 π/(2√2)
  let product = 1;
  for (let p = 3; p < 2_000_000; p += 2) if (isPrime(p)) product *= p / (p - newton[p % 8]!);
  let sum = 0;
  for (let n = 1; n <= 8_000_000; n++) sum += newton[n % 8]! / n;
  const target = Math.PI / (2 * Math.SQRT2);
  check(Math.abs(product - target) < 5e-4 && Math.abs(sum - target) < 1e-6, `p1：乘积 ${product}、级数 ${sum}`);
  return { type: 'tuple', value: asked.map((n) => row[n]!) };
}

function p2(): Computed {
  const rows: { every: number; signs: number[] }[] = [
    { every: 12, signs: [0, 1, 0, 0, 0, -1, 0, -1, 0, 0, 0, 1] },
    { every: 7, signs: [0, 1, 1, 1, -1, -1, -1] },
    { every: 2, signs: [-1, 1] },
    { every: 9, signs: [0, 1, -1, 0, 1, 1, 0, -1, -1] },
    { every: 7, signs: [0, 1, 1, -1, 1, -1, -1] },
  ];
  // 办法一：「某个模」不限定是题面的间隔。先看能不能乘（特征标一定能乘），能乘的再照定义查模 = 间隔
  const byDefinition = rows.map(({ every, signs }) => {
    const f = (n: number): number => signs[n % every]!;
    for (let m = 1; m <= 3 * every; m++) for (let n = 1; n <= 3 * every; n++) if (f(m * n) !== f(m) * f(n)) return false;
    return signs.every((v, a) => (v !== 0) === (gcd(a, every) === 1));
  });
  // 办法二：把间隔的 1 到 6 倍当模，造出全部特征标，看有没有一张和它处处相同
  const bySearch = rows.map(({ every, signs }) =>
    [1, 2, 3, 4, 5, 6].some((k) =>
      allCharacters(k * every).some(
        (c) => isReal(c) && c.turns.every((_, a) => realAt(c, a) === signs[a % every]),
      ),
    ),
  );
  check(byDefinition.join() === bySearch.join(), 'p2：两种办法对不上');
  // 办法三：照题面真的划。素数从小到大，第二行乘 1/p 以后加、减或者不用动，看 p 的倍数能不能消光
  const byStriking = rows.map(({ every, signs }) => {
    let row = Array.from({ length: 2001 }, (_, n) => signs[n % every]!);
    for (let p = 2; p < 50; p++) {
      if (!isPrime(p)) continue;
      const fits = [1, -1, 0].some((s) => row.every((_, m) => m === 0 || p * m > 2000 || row[p * m] === s * row[m]!));
      if (!fits) return false;
      row = row.map((x, n) => (n % p === 0 ? 0 : x));
    }
    return true;
  });
  check(byDefinition.join() === byStriking.join(), 'p2：真的划一遍，对不上');
  return { type: 'choice', value: byDefinition.flatMap((ok, i) => (ok ? [i + 1] : [])) };
}

function p3(): Computed {
  /** 每一堆看清的格子：办法一直接比特征标，办法二看乘来乘去走不走得遍。 */
  const seen = (q: number): { cells: number[]; enough: boolean }[] => {
    const units = unitsOf(q);
    const all = allCharacters(q);
    check(all.length === units.length, `p3：模 ${q} 的个数不对`);
    return Array.from({ length: 1 << units.length }, (_, mask) => {
      const cells = units.filter((_u, i) => (mask >> i) & 1);
      // 不管写的是什么都补得全：没有两张不同的表在这几格上一样
      const enough = new Set(all.map((c) => cells.map((a) => at(c, a)).join())).size === all.length;
      const reach = new Set([1]);
      for (const h of reach) for (const a of cells) reach.add((h * a) % q);
      check(enough === (reach.size === units.length), `p3：模 ${q}，${cells.join()} 两种办法对不上`);
      return { cells, enough };
    });
  };
  const thirteen = seen(13);
  const single = thirteen.filter((x) => x.cells.length === 1 && x.enough).map((x) => x.cells[0]!);
  check(single.join() === '2,6,7,11', `p3：格子是 ${single.join()}`);
  const stuck = Math.max(...thirteen.filter((x) => !x.enough).map((x) => x.cells.length));
  const worst = thirteen.filter((x) => !x.enough && x.cells.length === stuck).map((x) => x.cells.join());
  check(worst.join(';') === '1,3,4,9,10,12', `p3：补不全的 6 格是 ${worst.join(';')}`);
  const least = Math.min(...seen(24).filter((x) => x.enough).map((x) => x.cells.length));
  return { type: 'tuple', value: [single.length, stuck, least] };
}

function p4(): Computed {
  // 2521：真的找一个走得遍的数，给它标 1 或 -1，得到全部实特征标
  const p = 2521;
  check(isPrime(p) && !isPrime(2520), 'p4：2521、2520 的素合不对');
  let g = 1;
  let powers: number[] = [];
  while (powers.length !== p - 1) {
    g++;
    powers = [1];
    for (let x = g; x !== 1; x = (x * g) % p) powers.push(x);
  }
  const tables = new Set([1, -1].map((v) => powers.map((_, i) => v ** (i % 2)).join()));
  const all = allCharacters(2520);
  check(all.length === 576, 'p4：不是 576 个');
  const second = all.filter((c) => isReal(c) && !isPrincipal(c));
  const conductors = second.map(conductor);
  // 另一种数法：实特征标的个数，等于互素的类数除以平方的类数
  const realCount = (q: number): number => {
    const units = unitsOf(q);
    return units.length / new Set(units.map((a) => (a * a) % q)).size;
  };
  check(realCount(p) === tables.size && realCount(2520) === second.length + 1, 'p4：两种数法对不上');
  return { type: 'tuple', value: [tables.size - 1, second.length, Math.max(...conductors)] };
}

// ---------------------------------------------------------------------------
// 讲解、例题、解答、难题、思考题里的数和定理：不对时直接抛错
// ---------------------------------------------------------------------------

const near = (x: number, y: number, eps: number): boolean => Math.abs(x - y) < eps;

/** 克罗内克符号照前一节的定义算：逐个素因数相乘，奇素数处把平方列出来看。 */
function kronecker(D: number, n: number): number {
  let value = 1;
  for (let q = 2; n > 1; q++)
    for (; n % q === 0; n /= q) {
      if (q === 2) value *= D % 2 === 0 ? 0 : mod(D, 8) === 1 ? 1 : -1;
      else if (D % q === 0) value = 0;
      else {
        let square = false;
        for (let x = 1; x < q; x++) if ((x * x - D) % q === 0) square = true;
        value *= square ? 1 : -1;
      }
    }
  return value;
}

const squareFree = (n: number): boolean => {
  for (let d = 2; d * d <= Math.abs(n); d++) if (n % (d * d) === 0) return false;
  return true;
};
/** 讲解里「基本判别式」的两条，照字面。 */
const isFundamental = (D: number): boolean =>
  (mod(D, 4) === 1 && D !== 1 && squareFree(D)) ||
  (D % 4 === 0 && [2, 3].includes(mod(D / 4, 4)) && squareFree(D / 4));

function checkTheorems(): void {
  for (let q = 1; q <= 72; q++) {
    const units = unitsOf(q);
    const all = allCharacters(q);
    check(all.length === units.length, `特征标个数：q=${q}`);
    check(new Set(all.map((c) => c.turns.join())).size === all.length, `特征标重复：q=${q}`);
    const value = (c: Character, n: number): [number, number] => {
      const t = at(c, n);
      return t === null ? [0, 0] : [Math.cos((2 * Math.PI * t) / c.full), Math.sin((2 * Math.PI * t) / c.full)];
    };
    for (const c of all) {
      // 保持乘法、正交关系（一）、部分和的界
      for (const a of units) for (const b of units) check((at(c, a)! + at(c, b)! - at(c, a * b)!) % c.full === 0, `乘法：q=${q}`);
      let [x, y] = [0, 0];
      const walk: [number, number][] = [[0, 0]];
      for (let n = 1; n <= q; n++) {
        const [u, v] = value(c, n);
        [x, y] = [x + u, y + v];
        walk.push([x, y]);
      }
      check(near(x, isPrincipal(c) ? units.length : 0, 1e-9) && near(y, 0, 1e-9), `正交（一）：q=${q}`);
      if (!isPrincipal(c))
        for (const [a, b] of walk)
          for (const [s, t] of walk) check(Math.hypot(a - s, b - t) <= units.length / 2 + 1e-9, `部分和：q=${q}`);
      // 行得通的 d 都是导子的倍数；倍数也都行得通
      const f = conductor(c);
      for (let d = 1; d <= q; d++) {
        if (q % d !== 0) continue;
        const ok = units.every((n) => (n - 1) % d !== 0 || at(c, n) === 0);
        check(ok === (d % f === 0), `掺水的判据：q=${q}、d=${d}`);
      }
      // 恰由一个本原特征标诱导
      const inducers = allCharacters(f).filter(
        (p) => conductor(p) === f && units.every((n) => at(p, n)! * c.full === at(c, n)! * p.full),
      );
      check(inducers.length === 1, `诱导它的本原特征标：q=${q}`);
    }
    for (let n = 1; n <= q; n++) {
      const sum = all.reduce((s, c) => s + value(c, n)[0], 0);
      check(near(sum, n % q === 1 % q ? units.length : 0, 1e-9), `正交（二）：q=${q}、n=${n}`);
    }
  }
  // 引理：余数换成更大模数的互素的代表，照证明里的取法
  for (let q = 1; q <= 120; q++)
    for (let d = 1; d <= q; d++) {
      if (q % d !== 0) continue;
      for (let a = -d; a <= d; a++) {
        if (gcd(a, d) !== 1) continue;
        let t = 1;
        for (let p = 2; p <= q; p++) if (isPrime(p) && q % p === 0 && d % p !== 0 && a % p !== 0) t *= p;
        check(gcd(a + d * t, q) === 1, `提升引理：q=${q}、d=${d}、a=${a}`);
      }
    }
  // 实的本原特征标恰好是 χ_D
  for (let q = 2; q <= 160; q++) {
    const real = allCharacters(q)
      .filter((c) => isReal(c) && conductor(c) === q)
      .map((c) => Array.from({ length: q }, (_, i) => realAt(c, i + 1)).join())
      .sort();
    const symbols = [q, -q]
      .filter(isFundamental)
      .map((D) => Array.from({ length: q }, (_, i) => kronecker(D, i + 1)).join())
      .sort();
    check(real.join(';') === symbols.join(';'), `实的本原特征标：q=${q}`);
  }
}

function checkLesson(): void {
  // 开头和第 7 题：乘到一百万、一千万、两千万以内的素数
  const N = 20_000_000;
  const composite = new Uint8Array(N + 1);
  let product = 1;
  const seen: Record<number, number> = {};
  for (let n = 2; n <= N; n++) {
    if (!composite[n]) {
      for (let m = n * n; m <= N; m += n) composite[m] = 1;
      if (n > 2) product *= n / (n % 4 === 1 ? n - 1 : n + 1);
    }
    if (n === 1_000_000 || n === N) seen[n] = product;
  }
  check(seen[N]!.toFixed(6) === '0.785410' && seen[1_000_000]!.toFixed(6) === '0.785400', '开头的乘积不对');
  check(near(seen[N]! - Math.PI / 4, 1.14e-5, 1e-7), '和 π/4 的差不对');
  // 模 8 的表、例 1
  const primes = Array.from({ length: 100 }, (_, n) => n).filter((n) => n > 2 && isPrime(n));
  const sums = [-4, 8, -8].map((D) => primes.reduce((s, p) => s + kronecker(D, p), 0));
  check(primes.length === 24 && sums.join() === '-2,-2,0', `例 1：${sums.join()}`);
  check(primes.filter((p) => p % 8 === 3).join() === '3,11,19,43,59,67,83', '例 1：名单不对');
  // 实的本原那条证明里的 D=12：65 和 7
  check(kronecker(12, 65) === -1 && kronecker(12, 7) === -1, 'D=12 走一遍：65、7 不对');
  // 模 12 改过的、模 9 的例子
  check([1, 5, 7, 11].map((n) => kronecker(12, n)).join() === '1,-1,-1,1', 'χ_12 不对');
  check(!isFundamental(-12) && !isFundamental(20) && isFundamental(12), '基本判别式的例子不对');
  const nine = allCharacters(9);
  check(nine.length === 6 && nine.filter((c) => 6 * at(c, 2)! === c.full).every((c) => conductor(c) === 9), '模 9 不对');
  // 例 2
  const fifteen = allCharacters(15);
  check(fifteen.map(conductor).sort((a, b) => a - b).join() === '1,3,5,5,5,15,15,15', '例 2：导子不对');
  check(fifteen.filter(isReal).map(conductor).sort((a, b) => a - b).join() === '1,3,5,15', '例 2：实的不对');
  check(kronecker(-15, 2) === 1, '例 2：2 处不对');
}

function checkProblems(): void {
  // 第 2 题解答末尾的级数和：按整圈加
  let sum = 0;
  const signs = [0, 1, 1, -1, 1, -1, -1];
  for (let n = 1; n <= 7_000_000; n++) sum += signs[n % 7]! / n;
  check(near(sum, Math.PI / Math.sqrt(7), 1e-6) && sum.toFixed(4) === '1.1874', 'p2：和不对');
  // 第 3 题解答：2 处转四分之一圈的，7 处转四分之三圈
  const quarter = allCharacters(13).filter((c) => 4 * at(c, 2)! === c.full);
  check(quarter.length === 1 && 4 * at(quarter[0]!, 7)! === 3 * quarter[0]!.full, 'p3：χ(7) 不是 -i');
  // 第 5 题：高斯和，含换成 k 次方
  for (let p = 3; p < 60; p += 2) {
    if (!isPrime(p)) continue;
    const squares = new Set(Array.from({ length: p - 1 }, (_, i) => ((i + 1) ** 2) % p));
    const symbol = (a: number): number => (squares.has(mod(a, p)) ? 1 : -1);
    const root = Math.sqrt(p);
    for (let k = 1; k < p; k++) {
      let [x, y] = [0, 0];
      for (let a = 1; a < p; a++) {
        x += symbol(a) * Math.cos((2 * Math.PI * a * k) / p);
        y += symbol(a) * Math.sin((2 * Math.PI * a * k) / p);
      }
      const [u, v] = p % 4 === 1 ? [root, 0] : [0, root];
      check(near(x, symbol(k) * u, 1e-9) && near(y, symbol(k) * v, 1e-9), `p5：p=${p}、k=${k}`);
    }
  }
  // 第 6 题：题面的正负号，和是 π/2（取大的截断，只看前三位）
  const LIMIT = 4_000_000;
  const f = new Int8Array(LIMIT + 1).fill(1);
  for (let p = 5; p <= LIMIT; p += 4)
    if (isPrime(p)) for (let e = p; e <= LIMIT; e *= p) for (let m = e; m <= LIMIT; m += e) f[m] = -f[m]!;
  check([1, 3, 5, 7, 9, 11, 13, 15, 17].map((n) => f[n]).join() === '1,1,-1,1,1,1,-1,-1,-1', 'p6：题面的正负号不对');
  let half = 0;
  for (let n = 1; n <= LIMIT; n += 2) half += f[n]! / n;
  check(near(half, Math.PI / 2, 5e-3), `p6：和是 ${half}`);
  // 第 6 题（3）：模 2520、导子是 4 的特征标只有一个，最小周期是 420
  const four = allCharacters(2520).filter((c) => conductor(c) === 4);
  check(four.length === 1, 'p6：导子是 4 的不是恰有一个');
  let period = 1;
  while (four[0]!.turns.some((t, n) => t !== at(four[0]!, n + period))) period++;
  check(period === 420, `p6：最小周期是 ${period}`);
  // 第 7 题（1）：去掉 3 的倍数以后按原次序加；（3）去掉几串以后按原次序加，仍是 ln2
  let kept = 0;
  let logSum = 0;
  for (let n = 1; n <= 6_000_000; n++) {
    if (n % 2 === 1 && n % 3 !== 0) kept += (n % 4 === 1 ? 1 : -1) / n;
    let odd = n;
    while (odd % 2 === 0) odd /= 2;
    if (odd > 5) logSum += (n % 2 === 1 ? 1 : -1) / n;
  }
  check(near(kept, Math.PI / 3, 1e-6) && near(logSum, Math.LN2, 1e-5), `p7：${kept}、${logSum}`);
  // 第 8 题：名单，和「标得一样当且仅当只差一个平方」
  const list: number[] = [];
  for (let q = 1; q <= 1000; q++) if (unitsOf(q).every((a) => (a * a - 1) % q === 0)) list.push(q);
  check(list.join() === '1,2,3,4,6,8,12,24', `p8：${list.join()}`);
  for (let q = 1; q <= 72; q++) {
    const units = unitsOf(q);
    const real = allCharacters(q).filter(isReal);
    for (const a of units)
      for (const b of units)
        check(
          real.every((c) => at(c, a) === at(c, b)) === units.some((c) => (a - b * c * c) % q === 0),
          `p8：q=${q}、${a}、${b}`,
        );
  }
}

export const verification: Verification = {
  lesson: 'math.number-theory.dirichlet-characters',
  notes: {
    p1: '把题面八个因子摊成几何级数真的乘开，读 1/n 的系数；和牛顿信里的正负号逐项比，乘积、级数都和 π/(2√2) 对。',
    p2: '逐对查能不能乘；再把间隔的 1 到 6 倍当模，在全部特征标里找；再照题面一个一个素数真的划，看消不消得光。',
    p3: '模 13、模 24 的每一堆格子都试：直接看有没有两张表在这几格上一样，再看这几格乘来乘去走不走得遍，两种办法逐堆相同。',
    p4: '2520 造出全部 576 个来数，导子逐个因数试；2521 找一个走得遍的数标 1 或 -1；个数另用互素的类数除以平方的类数核。',
  },
  compute() {
    checkTheorems();
    checkLesson();
    checkProblems();
    return { p1: p1(), p2: p2(), p3: p3(), p4: p4() };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
