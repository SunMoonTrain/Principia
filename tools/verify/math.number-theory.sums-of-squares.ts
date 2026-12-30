// 独立验算 math.number-theory.sums-of-squares 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.sums-of-squares.ts
//
// p1 两种办法：一是从 1 往上逐个数求最少个数（动态规划，用到的四次方不事先限定）；
//    二是按 81 用几个、16 用几个全部列出来取最小。解答里「三十万以内」的两句话也重算。
// p2 两种办法：一是直接搜 3a+1 是不是三个整数的平方和，去掉丢番图、巴歇排除的，取最小；
//    二是把 4^k(8b+7) 从小到大列出来，倒推 a。漏掉的数再用分母 1 到 60 的分数去凑，也凑不出。
//    题面当已知的那一条（是三平方和就分得成），a 小于 37 的每一个都搜出一组真的分法。
// p3 两种办法：一是把 x、y、z、w 全部试一遍，看 5000 以内漏哪些数；二是先列三项的缺口，再看缺口补不补得上。
//    系数 6 到 10 的五组只试到 5000，不算证明；题面说恰好一组漏、只漏一个，这就够定下来。
// p4 两种办法：一是对正负整数直接循环，看哪个平方数碰不到；二是由恒等式，看 1505 − s² 是不是三个整数的平方和。
//
// 另外核讲解、例题、图（checkLesson）和难题、思考题（checkHardProblems）里的数，不对时直接抛错。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

type Four = [number, number, number, number];

const isSquare = (n: number): boolean => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
const mod = (n: number, m: number): number => ((n % m) + m) % m;
const norm = (v: readonly number[]): number => v.reduce((s, x) => s + x * x, 0);

function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

/** 从 0 到 limit，每个数最少要用几个正整数的 k 次方。 */
function fewestPowers(k: number, limit: number): number[] {
  const fewest = [0];
  for (let n = 1; n <= limit; n++) {
    let best = Infinity;
    for (let b = 1; b ** k <= n; b++) best = Math.min(best, (fewest[n - b ** k] ?? Infinity) + 1);
    fewest.push(best);
  }
  return fewest;
}

/** 三个整数的平方和？0 也算。 */
function threeSquares(n: number): boolean {
  for (let x = 0; x * x <= n; x++) for (let y = x; x * x + y * y <= n; y++) if (isSquare(n - x * x - y * y)) return true;
  return false;
}

/** 讲解里那条恒等式的四个括号。 */
const brackets = ([a, b, c, d]: Four, [x, y, z, w]: Four): Four => [
  a * x + b * y + c * z + d * w,
  a * y - b * x + c * w - d * z,
  a * z - c * x + d * y - b * w,
  a * w - d * x + b * z - c * y,
];

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 只用 big、middle 和 1 去凑 n，最少几个。 */
function byList(n: number, big: number, middle: number): number {
  let best = Infinity;
  for (let i = 0; big * i <= n; i++)
    for (let j = 0; big * i + middle * j <= n; j++) best = Math.min(best, i + j + (n - big * i - middle * j));
  return best;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

/** 把 1 分成三份正的，每份加 a 都是分数的平方：找 x² + y² + z² = (3a + 1)d²，每个平方都大于 a·d²。 */
function split(a: number, reach: number): [number, number, number, number] | null {
  for (let d = 1; d <= reach; d++) {
    const total = (3 * a + 1) * d * d;
    for (let x = Math.floor(Math.sqrt(a) * d) + 1; 3 * x * x <= total; x++)
      for (let y = x; x * x + 2 * y * y <= total; y++) {
        const rest = total - x * x - y * y;
        if (isSquare(rest)) return [x, y, Math.round(Math.sqrt(rest)), d];
      }
  }
  return null;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** ax² + by² + cz² + dw² 在 limit 以内取不到的正整数。 */
function missed([a, b, c, d]: Four, limit: number): number[] {
  const hit = new Uint8Array(limit + 1);
  for (let x = 0; a * x * x <= limit; x++)
    for (let y = 0; a * x * x + b * y * y <= limit; y++)
      for (let z = 0; a * x * x + b * y * y + c * z * z <= limit; z++) {
        const part = a * x * x + b * y * y + c * z * z;
        for (let w = 0; part + d * w * w <= limit; w++) hit[part + d * w * w] = 1;
      }
  return Array.from({ length: limit }, (_, k) => k + 1).filter((n) => !hit[n]);
}

/** 四个正系数、从小到大，15 以内一个不漏的全部列出来（系数再大也没用：前几个漏掉的最小数就是下一个的上限）。 */
function universalForms(): string[] {
  const out: string[] = [];
  const firstGap = (coefficients: number[]): number => {
    let reached = new Set([0]);
    for (const c of coefficients) {
      const next = new Set<number>();
      for (const r of reached) for (let x = 0; r + c * x * x <= 200; x++) next.add(r + c * x * x);
      reached = next;
    }
    let n = 1;
    while (reached.has(n)) n++;
    return n;
  };
  const extend = (coefficients: number[]): void => {
    const gap = firstGap(coefficients);
    if (coefficients.length === 4) {
      if (gap > 15) out.push(coefficients.join());
      return;
    }
    for (let c = coefficients.at(-1) ?? 1; c <= gap; c++) extend([...coefficients, c]);
  };
  extend([]);
  return out;
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

function oneThreeFive(n: number): Four[] {
  const out: Four[] = [];
  for (let x = 0; x * x <= n; x++)
    for (let y = 0; y * y <= n; y++)
      for (let z = 0; z * z <= n; z++)
        for (let w = 0; w * w <= n; w++) if (norm([x, y, z, w]) === n && isSquare(x + 3 * y + 5 * z)) out.push([x, y, z, w]);
  return out;
}

/** 不计次序的四平方写法，从大到小。 */
function shapes(n: number): Four[] {
  const out: Four[] = [];
  for (let a = 0; a * a <= n; a++)
    for (let b = 0; b <= a; b++)
      for (let c = 0; c <= b; c++) for (let d = 0; d <= c; d++) if (norm([a, b, c, d]) === n) out.push([a, b, c, d]);
  return out.reverse();
}

const mixed = (v: readonly number[]): number => (v[0] ?? 0) + 3 * (v[1] ?? 0) + 5 * (v[2] ?? 0);

// ---------------------------------------------------------------------------
// 讲解、例题、图
// ---------------------------------------------------------------------------

function checkLesson(): void {
  const squares = fewestPowers(2, 10000);
  const needing = (count: number, limit: number): number[] =>
    Array.from({ length: limit }, (_, k) => k + 1).filter((n) => squares[n] === count);
  check(needing(1, 16).join() === '1,4,9,16' && needing(2, 16).join() === '2,5,8,10,13', '第一张表');
  check(needing(3, 16).join() === '3,6,11,12,14' && needing(4, 16).join() === '7,15', '第一张表');
  check(Math.max(...squares) === 4, '四平方和定理：10000 以内');
  check(Array.from({ length: 325 }, (_, k) => k + 1).filter((n) => n % 8 === 7).length === 40, '325 以内余 7 的');

  // 三平方和定理：两个方向都对到 10000
  const special = (n: number): boolean => (n % 4 === 0 ? special(n / 4) : n % 8 === 7);
  for (let n = 1; n <= 10000; n++) check((squares[n] === 4) === special(n), `三平方和：${n}`);
  check(needing(4, 1000).find((n) => n % 8 !== 7) === 28, '第一个例外是 28');

  // 图：从 svg 里读出每一格的填色，和最少个数比
  const svg = readFileSync(fileURLToPath(new URL('../../content/math/number-theory/sums-of-squares/squares-grid.svg', import.meta.url)), 'utf8');
  const drawn = new Array<number>(65).fill(1);
  [...svg.matchAll(/<path style="fill: var\(--accent, #2563eb\)"[^>]*? d="([^"]+)"/g)].forEach((path, k) => {
    for (const cell of (path[1] ?? '').matchAll(/M(\d+) (\d+)h60v42h-60z/g)) {
      const n = (Number(cell[1]) - 70) / 60 + ((Number(cell[2]) - 56) / 42) * 8 + 1;
      check(Number.isInteger(n) && drawn[n] === 1, `图：格子 ${n}`);
      drawn[n] = k + 2;
    }
  });
  for (let n = 1; n <= 64; n++) check(drawn[n] === squares[n], `图：${n}`);

  // 欧拉恒等式：各字母的次数都不超过 2，取 −1 到 1 全部相等就恒等
  const range = [-1, 0, 1];
  const all: Four[] = range.flatMap((a) => range.flatMap((b) => range.flatMap((c) => range.map((d): Four => [a, b, c, d]))));
  for (const u of all) for (const v of all) check(norm(u) * norm(v) === norm(brackets(u, v)), '欧拉恒等式');
  check(brackets([2, 1, 1, 1], [3, 3, 2, 1]).join() === '12,2,3,-2' && 144 + 4 + 9 + 4 === 161, '7 乘 23');

  // x² + y² + 1 = mp；两条引理；把递降走到底
  for (let p = 3; p < 600; p += 2) {
    if (!isPrime(p)) continue;
    let start: Four | null = null;
    for (let x = 0; x <= (p - 1) / 2; x++)
      for (let y = 0; y <= (p - 1) / 2; y++) {
        if ((x * x + y * y + 1) % p !== 0) continue;
        check((x * x + y * y + 1) / p < p, `m < p：${p}`);
        start = [x, y, 1, 0]; // 留最后一个，倍数大一些
      }
    check(start !== null, `x² + y² + 1：${p}`);
    let now: Four = start ?? [0, 0, 0, 0];
    while (norm(now) > p) {
      const m: number = norm(now) / p;
      let next: Four;
      if (m % 2 === 0) {
        const [a, b, c, d] = [...now].sort((s, t) => mod(s, 2) - mod(t, 2)) as Four;
        next = [(a + b) / 2, (a - b) / 2, (c + d) / 2, (c - d) / 2];
      } else {
        const small = now.map((v) => (mod(v, m) > m / 2 ? mod(v, m) - m : mod(v, m))) as Four;
        check(norm(small) % m === 0 && norm(small) > 0 && norm(small) < m * m, '下降的引理');
        next = brackets(now, small).map((v) => v / m) as Four;
      }
      check(next.every(Number.isInteger) && norm(next) % p === 0 && norm(next) < norm(now) && norm(next) > 0, `递降：${p}`);
      now = next;
    }
    check(norm(now) === p, `递降到底：${p}`);
  }

  // 例 1
  check(isPrime(331) && [326, 327, 328, 329, 330].every((n) => !isPrime(n)), '例 1：素数');
  check(25 ** 2 + 6 ** 2 + 1 === 2 * 331 && 44 ** 2 + 7 ** 2 + 1 === 6 * 331, '例 1：起点');
  check(norm([22, 22, 4, 3]) === 3 * 331, '例 1：对半');
  check(brackets([22, 22, 4, 3], [1, 1, 1, 0]).join() === '48,-3,21,15' && norm([16, 1, 7, 5]) === 331, '例 1：下降');
  // 例 2
  check(norm([4, 2, 2, 1]) === 25 && mod(-1, 7) === 4 + 1 + 1, '例 2');

  // 下降的引理前面的小例子
  check(norm([4, 2, 1, 0]) === 21 && brackets([4, 2, 1, 0], [1, -1, 1, 0]).join() === '3,-6,3,3' && norm([1, 2, 1, 1]) === 7, '21');
  check(squares[240] === 4 && 240 === 16 * 15, '240');

  // 三角形数
  const triangular = (t: number): number => (t * (t + 1)) / 2;
  check(triangular(63) === 2016 && triangular(4) === 10, '2026');

  // 雅可比：直接数，和公式比
  for (let n = 1; n <= 60; n++) {
    let count = 0;
    const side = Math.floor(Math.sqrt(n));
    for (let a = -side; a <= side; a++)
      for (let b = -side; b <= side; b++)
        for (let c = -side; c <= side; c++) for (let d = -side; d <= side; d++) if (norm([a, b, c, d]) === n) count++;
    let sum = 0;
    for (let d = 1; d <= n; d++) if (n % d === 0 && d % 4 !== 0) sum += d;
    check(count === 8 * sum, `雅可比：${n}`);
    if (n === 7) check(count === 64, '雅可比：64');
    if (n === 8 || n === 16) check(count === 24, '雅可比：2 的幂是 24');
  }

  // 沃林问题的下界
  for (const [k, n, count] of [[2, 7, 4], [3, 23, 9], [4, 79, 19], [5, 223, 37]] as [number, number, number][]) {
    const q = Math.floor(3 ** k / 2 ** k);
    check(2 ** k * q - 1 === n && 2 ** k + q - 2 === count && fewestPowers(k, n)[n] === count, `沃林：${k}`);
  }
  check(squares[9999] === 4 && squares[10000] === 1, '误区：9999');
}

// ---------------------------------------------------------------------------
// 难题、思考题
// ---------------------------------------------------------------------------

function checkHardProblems(): void {
  // p5：恒等式每个字母的次数不超过 4，取 −2 到 2 全部相等就恒等
  const range = [-2, -1, 0, 1, 2];
  for (const a of range)
    for (const b of range)
      for (const c of range)
        for (const d of range) {
          const v = [a, b, c, d];
          let right = 0;
          v.forEach((s, i) => v.slice(i + 1).forEach((t) => (right += (s + t) ** 4 + (s - t) ** 4)));
          check(6 * norm(v) ** 2 === right, 'p5：恒等式');
        }
  [0, 1, 2, 81, 16, 17].forEach((taken, r) => check(taken % 6 === r && taken <= 81, 'p5：零头'));
  check(Math.max(...Array.from({ length: 81 }, (_, n) => Math.floor(n / 16) + (n % 16))) === 19, 'p5：80 以内');
  check(Math.max(...fewestPowers(4, 20000)) === 19, 'p5：19');

  // 只改零头：四次方数除以 6 的余数里没有 2 和 5
  check([0, 1, 2, 3, 4, 5].map((x) => x ** 4 % 6).join() === '0,1,4,3,4,1', 'p5：余数');

  // p6：全是奇数又没有 1 的写法，最小的 n 是 4
  const oddNoOne = (n: number): boolean => shapes(8 * n + 4).some((v) => v.every((x) => x % 2 === 1 && x > 1));
  check([0, 1, 2, 3, 4].map(oddNoOne).join() === 'false,false,false,false,true', 'p6：最小的 n');
  check(norm([5, 3, 3, 3]) === 52, 'p6：52');
  for (const v of [[2, 2, 2, 0], [3, 1, 1, 1]]) check(norm(v) === 12, 'p6：12');
  for (const v of [[3, 3, 3, 3], [5, 3, 1, 1]]) check(norm(v) === 36, 'p6：36');
  check(shapes(28).join(' ') === '5,1,1,1 4,2,2,2 3,3,3,1', 'p6：28');

  // p7：分母 12 以内、n 不超过 14 的有理点，照题里的办法走，公分母总在变小（三个坐标）
  const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
  let steps = 0;
  for (let n = 1; n <= 14; n++)
    for (let t = 2; t <= 12; t++)
      for (let x = 0; x * x <= n * t * t; x++)
        for (let y = 0; y <= x && x * x + y * y <= n * t * t; y++) {
          const rest = n * t * t - x * x - y * y;
          const z = Math.round(Math.sqrt(rest));
          if (z * z !== rest || gcd(gcd(x, y), gcd(z, t)) !== 1) continue;
          const point = [x, y, z];
          const near = point.map((v) => Math.round(v / t));
          const t2 = norm(point.map((v, k) => v - t * (near[k] ?? 0))) / t; // t² A / t
          check(Number.isInteger(t2) && t2 >= 1 && t2 < t, 'p7：t′');
          const other = point.map((v, k) => (near[k] ?? 0) * t2 + (norm(near) - n) * (v - t * (near[k] ?? 0)));
          check(norm(other) === n * t2 * t2, 'p7：另一个交点');
          if (n === 3 && point.join() === '5,1,1' && t === 3) check(t2 === 1 && other.join() === '1,1,1', 'p7（1）');
          steps++;
        }
  check(steps > 300, 'p7：试过的点');
  // 四个坐标都是 1/2：取原点停在分母 2，取 (1,0,0,0) 一步到整数点。直线 Y + λ(P − Y)，λ = (|Y|² − 1) / A
  for (const [Y, end] of [[[0, 0, 0, 0], '-0.5,-0.5,-0.5,-0.5'], [[1, 0, 0, 0], '1,0,0,0']] as [number[], string][]) {
    const step = Y.map((v) => 0.5 - v);
    check(Y.map((v, k) => v + ((norm(Y) - 1) / norm(step)) * (step[k] ?? 0)).join() === end, 'p7（3）');
  }

  // p8
  const wronged = Array.from({ length: 400 }, (_, x) => x).filter((x) => !threeSquares(x));
  check((wronged[0] ?? 0) + 18 === 25, 'p8（1）');
  for (let x = 0; x <= 3000; x++) check(threeSquares(4 * x + 1) && threeSquares(4 * x + 2), 'p8（2）');
  // kx + r 等于三个平方数之和，恰好在 x ≥ 0 时成立的 k、r；负的 x 也查
  const exact: string[] = [];
  for (let k = 1; k <= 4; k++)
    for (let r = 1; r <= 60; r++) {
      let ok = true;
      for (let x = -80; x <= 80 && ok; x++) ok = (k * x + r >= 0 && threeSquares(k * x + r)) === x >= 0;
      if (ok) exact.push(`${k},${r}`);
    }
  check(exact.join(' ') === '4,1 4,2', 'p8（2）：k 最小是 4');
  const twoSquares = (n: number): boolean => {
    for (let x = 0; x * x <= n; x++) if (isSquare(n - x * x)) return true;
    return false;
  };
  for (let k = 1; k <= 40; k++) {
    let q = 3;
    while (!(isPrime(q) && q % 4 === 3 && (4 * k - 1) % q === 0)) q += 2;
    for (let r = 0; r <= 40; r++) {
      let x = 0;
      while (mod(k * x + r - q, q * q) !== 0) x++;
      check(!twoSquares(k * x + r), `p8（3）：${k}, ${r}`);
    }
  }
}

export const verification: Verification = {
  lesson: 'math.number-theory.sums-of-squares',
  notes: {
    p1: '一是从 1 往上逐个数求最少个数，二是按 81、16 各用几个全部列出；三十万以内要 19 个四次方的数、要 32 个五次方的数也核过',
    p2: '一是直接搜三个整数的平方和再去掉两人排除的，二是由 4^k(8b+7) 倒推；a 小于 37 该分得成的都搜出了真的分法，37 用分母 60 以内的分数也凑不出',
    p3: '一是 x、y、z、w 全部试到 5000，二是看三项的缺口补不补得上；只有系数 5 漏，漏的只有 15',
    p4: '一是正负整数全部试，二是看 1505 − s² 是不是三个整数的平方和；都只有 25 碰不到',
  },
  compute() {
    checkLesson();
    checkHardProblems();

    // p1
    const fourths = fewestPowers(4, 300000);
    check(fourths.flatMap((c, n) => (c === 19 ? [n] : [])).join() === '79,159,239,319,399,479,559', 'p1：要 19 个的');
    check(fourths.every((c) => c <= 19), 'p1：19 个够');
    check(fourths[160] === byList(160, 81, 16) && byList(79, 81, 16) + 1 === 20, 'p1：两种办法');
    const fifths = fewestPowers(5, 300000);
    check(fifths[223] === 37 && fifths[466] === 32 && byList(466, 243, 32) === 32, 'p1：五次方');
    check(fifths.every((c, n) => n <= 243 || c < 32 || n === 466), 'p1：比 243 大的');

    // p2
    const fails = Array.from({ length: 400 }, (_, k) => k + 1).filter((a) => !threeSquares(3 * a + 1));
    const missedByBoth = fails.filter((a) => a % 8 !== 2 && a % 32 !== 9);
    const answer = missedByBoth[0] ?? Number.NaN;
    const layered = [2, 3, 4].flatMap((k) => Array.from({ length: 6 }, (_, b) => (4 ** k * (8 * b + 7) - 1) / 3)).filter(Number.isInteger);
    check(Math.min(...layered) === answer && missedByBoth.includes(149), 'p2：两种办法');
    for (let a = 1; a <= 400; a++) if (a % 8 === 2 || a % 32 === 9) check(fails.includes(a), `p2：${a} 确实分不成`);
    for (let d = 1; d <= 60; d++) check(!threeSquares((3 * answer + 1) * d * d), 'p2：用分数也不行');
    for (let a = 1; a < answer; a++) check(fails.includes(a) || split(a, 400) !== null, `p2：${a} 分得成`);

    // p3
    const last = [5, 6, 7, 8, 9, 10];
    const gaps = last.map((d) => missed([1, 2, 5, d], 5000));
    check(gaps.map(String).join('|') === '15|||||', 'p3：漏的数');
    const holes = missed([1, 2, 5, 5000], 600).filter((n) => n < 600);
    check(holes.slice(0, 6).join() === '10,15,35,40,60,65', 'p3：三项的缺口');
    const unfilled = last.flatMap((d) =>
      holes.filter((n) => ![1, 2, 3, 4, 5, 6, 7, 8, 9, 10].some((w) => n - d * w * w >= 0 && !holes.includes(n - d * w * w))).map((n) => [d, n]),
    );
    check(unfilled.join('|') === '5,15', 'p3：两种办法');
    check(missed([1, 2, 5, 11], 600)[0] === 10, 'p3：不能超过 10');
    const list = universalForms();
    check(list.length === 54 && last.every((d) => list.includes(`1,2,5,${d}`) === (d !== 5)), 'p3：54 组');
    const absent = Array.from({ length: 20 }, (_, k) => k + 1).filter((n) => ![0, 1, 2, 3].some((y) => isSquare(n - 2 * y * y)));
    check(absent.join() === '5,7,10,13,14,15,20', 'p3：两项的缺口');

    // p4
    const candidates = [0, 1, 4, 9, 16, 25, 36];
    const reached = new Set<number>();
    for (let x = -6; x <= 6; x++)
      for (let y = -6; y <= 6; y++)
        for (let z = -6; z <= 6; z++) if (isSquare(43 - norm([x, y, z]))) reached.add(mixed([x, y, z]));
    check(Math.max(...reached) === 38, 'p4：38');
    const never = candidates.filter((s) => !reached.has(s));
    check(candidates.filter((s) => !threeSquares(35 * 43 - s * s)).join() === never.join(), 'p4：两种办法');
    check(candidates.map((s) => 1505 - s * s).join() === '1505,1504,1489,1424,1249,880,209', 'p4：表');
    const samples: [number, Four][] = [[0, [0, 5, -3, 3]], [1, [-5, -3, 3, 0]], [4, [-5, 3, 0, 3]], [9, [3, -3, 3, 4]], [16, [-4, 5, 1, 1]], [36, [1, 5, 4, 1]]];
    for (const [s, v] of samples) check(norm(v) === 43 && mixed(v) === s, `p4：${s}`);
    check(oneThreeFive(43).join('|') === '1,5,4,1', 'p4：原来的猜想');

    return {
      p1: { type: 'number', value: fourths[160] ?? Number.NaN },
      p2: { type: 'number', value: answer },
      p3: { type: 'tuple', value: gaps.flatMap((g, k) => g.flatMap((n) => [last[k] ?? 0, n])) },
      p4: { type: 'number', value: never.length === 1 ? (never[0] ?? Number.NaN) : Number.NaN },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
