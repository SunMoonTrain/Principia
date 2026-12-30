// 独立验算 math.number-theory.rational-points 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.rational-points.ts
//
// p1 两种办法：一是用大整数算出两边的 44 位数，逐个除以 3 到 10；二是逐次相乘、每次只留余数。
//    题面说的位数、前十位，提示里算的末位，一并核。
// p2 不套勾股数的公式：斜行从小到大，逐个找整数的南行、东行，看路程之比是不是 9 比 5。
//    第二问把这组的南行、东行对调，直接约分；另用 (m + n) : (m − n) 再算一遍。
//    原题的 7 比 3 用同一个函数算，放大到南行 10 步，和书上的答案对。
// p3 有解的三个直接搜出一组解，解答里写的几组解另用大整数代进去。没有解的两个，搜不到只是旁证，另有证明：
//    A 是 x⁴ + y⁴ = (z³)²，C 是 (x³)⁴ + (y²)⁴ = (z⁵)²，x⁴ + y⁴ = z² 没有正整数解。
// p4 两种办法：一是只看各位数字之和；二是把每个数字插进每个位置，用大整数试勾股定理。
//
// 另外核讲解、例题（checkLesson）和难题、思考题（checkHardProblems）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};

const absBig = (n: bigint): bigint => (n < 0n ? -n : n);

function gcd(a: bigint, b: bigint): bigint {
  let [x, y] = [absBig(a), absBig(b)];
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

/** 非负整数开平方，不是平方数时返回 null。 */
function squareRoot(n: bigint): bigint | null {
  if (n < 0n) return null;
  let x = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (x * x > n) x--;
  while ((x + 1n) * (x + 1n) <= n) x++;
  return x * x === n ? x : null;
}

const isPower = (n: number, k: number): boolean => Math.round(n ** (1 / k)) ** k === n;
const digitSum = (n: bigint): number => [...String(n)].reduce((s, d) => s + Number(d), 0);

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 1998 年那个式子两边除以 d 的余数：逐次相乘，每次只留余数。 */
function sidesModulo(d: number): [number, number] {
  const twelfth = (n: number): number => {
    let r = 1;
    for (let k = 0; k < 12; k++) r = (r * (n % d)) % d;
    return r;
  };
  return [(twelfth(3987) + twelfth(4365)) % d, twelfth(4472)];
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

/** 快慢之比 fast : slow，三段路都是整数时斜行最短的一组 [南行, 东行, 斜行]。 */
function shortestWalk(fast: number, slow: number): [number, number, number] {
  for (let slant = 1; slant < 2000; slant++)
    for (let south = 1; south < slant; south++) {
      const square = slant * slant - south * south;
      const east = Math.round(Math.sqrt(square));
      if (east * east === square && (south + slant) * slow === east * fast) return [south, east, slant];
    }
  throw new Error('p2：找不到');
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** 五个方程在小范围里有没有正整数解。 */
function solvable(): boolean[] {
  const pairs = (reach: number, hit: (x: number, y: number) => boolean): boolean => {
    for (let x = 1; x <= reach; x++) for (let y = 1; y <= reach; y++) if (hit(x, y)) return true;
    return false;
  };
  // C 的数大，用大整数：先看是不是平方数，再看平方根是不是五次方
  const isTenth = (n: bigint): boolean => {
    const root = squareRoot(n);
    return root !== null && isPower(Number(root), 5);
  };
  return [
    pairs(400, (x, y) => isPower(x ** 4 + y ** 4, 6)),
    pairs(400, (x, y) => isPower(x ** 4 + y ** 4, 3)),
    pairs(40, (x, y) => isTenth(BigInt(x) ** 12n + BigInt(y) ** 8n)),
    pairs(20, (x, y) => isPower(x ** 3 + y ** 3, 4)),
    pairs(20, (x, y) => isPower(x ** 3 + y ** 3, 5)),
  ];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

const PRINTED = '456548602761';
const LEG = 1061652293520n;
const HYPOTENUSE = 4687298610289n;

/** 只看除以 9 的余数：合乎勾股定理、两条直角边之和又可能是平方数的漏掉的数字。 */
function digitsByNines(): number[] {
  const squares = new Set(Array.from({ length: 9 }, (_, r) => (r * r) % 9));
  const [b, c] = [digitSum(LEG) % 9, digitSum(HYPOTENUSE) % 9];
  const known = digitSum(BigInt(PRINTED));
  return Array.from({ length: 10 }, (_, d) => d).filter((d) => {
    const a = (known + d) % 9;
    return (a * a + b * b - c * c) % 9 === 0 && squares.has((a + b) % 9);
  });
}

/** 每个数字插进每个位置，用大整数试勾股定理。 */
function digitsByInsertion(): number[] {
  const out = new Set<number>();
  for (let at = 0; at <= PRINTED.length; at++)
    for (let d = 0; d < 10; d++) {
      const a = BigInt(PRINTED.slice(0, at) + String(d) + PRINTED.slice(at));
      if (a * a + LEG * LEG === HYPOTENUSE * HYPOTENUSE) out.add(d);
    }
  return [...out];
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

function checkLesson(): void {
  // 本原勾股数：公式给出的和直接搜出来的一样多，不重不漏
  const limit = 500;
  const found = new Set<string>();
  for (let a = 1; a < limit; a += 2)
    for (let b = 2; b < limit; b += 2) {
      const c = Math.round(Math.sqrt(a * a + b * b));
      if (c < limit && c * c === a * a + b * b && gcd(BigInt(a), BigInt(b)) === 1n) found.add(`${a},${b},${c}`);
    }
  let made = 0;
  for (let m = 2; m * m < limit; m++)
    for (let n = 1; n < m; n++) {
      if ((m - n) % 2 === 0 || gcd(BigInt(m), BigInt(n)) !== 1n || m * m + n * n >= limit) continue;
      made++;
      check(found.has(`${m * m - n * n},${2 * m * n},${m * m + n * n}`), `公式 ${m}, ${n}`);
    }
  check(made === found.size, '公式有漏的或重的');

  // 几条无解的定理，小范围里没有反例；x² + y² = 3 通分以后是 a² + b² = 3c²
  for (let x = 1n; x <= 200n; x++)
    for (let y = 1n; y <= x; y++) {
      check(squareRoot(x ** 4n + y ** 4n) === null, 'x⁴ + y⁴ = z²');
      check(x === y || squareRoot(x ** 4n - y ** 4n) === null, 'x⁴ − y⁴ = z²');
      check(squareRoot(x * x + y * y) === null || squareRoot((x * y) / 2n) === null, '面积是平方数');
      check((x * x + y * y) % 3n !== 0n || squareRoot((x * x + y * y) / 3n) === null, 'a² + b² = 3c²');
    }

  // 圆 x² + y² = 3 上试的三个横坐标：y² 的分子不是平方数
  for (const [x, d, rest] of [[1, 1, 2], [3, 2, 3], [8, 5, 11]] as [number, number, number][])
    check(3 * d * d - x * x === rest && !isPower(rest, 2), '半径 √3 的圆');

  // 例 1：过 (0, −4) 的直线
  for (const [t, x, y] of [[2, 16 / 5, 12 / 5], [3, 12 / 5, 16 / 5], [4, 32 / 17, 60 / 17]] as [number, number, number][]) {
    check(Math.abs((8 * t) / (1 + t * t) - x) < 1e-12 && Math.abs(t * x - 4 - y) < 1e-12, '例 1：交点');
    check(Math.abs(x * x + y * y - 16) < 1e-12, '例 1：在圆上');
  }

  // 例 2：内切圆半径是 3 的整数边直角三角形。(a − 6)(b − 6) = 18，所以两条直角边都不超过 24
  const inscribed: string[] = [];
  for (let a = 1; a <= 100; a++)
    for (let b = a; b <= 100; b++) {
      const c = Math.sqrt(a * a + b * b);
      if (Number.isInteger(c) && a + b - c === 6) inscribed.push(`${a},${b},${c}`);
    }
  check(inscribed.join(' ') === '7,24,25 8,15,17 9,12,15', '例 2');
}

// ---------------------------------------------------------------------------
// 难题、思考题
// ---------------------------------------------------------------------------

/** 与 p 互素的数，e 次方除以 m 的余数，从小到大。 */
function powerResidues(p: number, m: number, e: number): number[] {
  const out = new Set<number>();
  for (let x = 1; x < m; x++) {
    if (x % p === 0) continue;
    let r = 1;
    for (let k = 0; k < e; k++) r = (r * x) % m;
    out.add(r);
  }
  return [...out].sort((a, b) => a - b);
}

const zeroSum = (residues: number[], m: number): boolean =>
  residues.some((x) => residues.some((y) => residues.some((z) => (x + y + z) % m === 0)));

function checkHardProblems(): void {
  // p5
  const mod25 = powerResidues(5, 25, 5);
  const mod49 = powerResidues(7, 49, 7);
  const mod29 = powerResidues(29, 29, 7);
  check(mod25.join() === '1,7,18,24' && !zeroSum(mod25, 25), 'p5：25');
  check(mod49.join() === '1,18,19,30,31,48' && zeroSum(mod49, 49), 'p5：49');
  check(mod29.join() === '1,12,17,28' && !zeroSum(mod29, 29) && !mod29.includes(7), 'p5：29');
  const auxiliary: number[] = [];
  for (let l = 3; l < 3000; l += 2) {
    let prime = true;
    for (let d = 3; d * d <= l; d += 2) if (l % d === 0) prime = false;
    if (!prime) continue;
    const residues = new Set(powerResidues(l, l, 7));
    if (![...residues].some((r) => residues.has(r + 1))) auxiliary.push(l);
  }
  check(auxiliary.join() === '29,71,113,491', 'p5：辅助素数');
  check(29 * 71 * 113 * 491 === 114239497, 'p5：乘积');

  // p6
  for (let a = 1; a <= 1500; a++)
    for (let b = 1; b <= a; b++)
      if ((a * a + b * b) % (a * b + 1) === 0) check(isPower((a * a + b * b) / (a * b + 1), 2), `p6：${a}, ${b}`);
  for (const [a, b] of [[8, 2], [30, 8], [112, 30]] as [number, number][])
    check(a * a + b * b === 4 * (a * b + 1), 'p6：商是 4 的链');

  // p7
  const angle = (2 * Math.atan(15 / 56) * 180) / Math.PI;
  check(56 ** 2 - 15 ** 2 === 2911 && 56 ** 2 + 15 ** 2 === 3361 && 2 * 56 * 15 === 1680, 'p7：坐标');
  check(angle.toFixed(3) === '29.990' && 30 - angle < 0.02, 'p7：角');
  for (const [a, b, c] of [[3n, 4n, 5n], [-3n, 4n, 5n], [4n, -3n, 5n], [-15n, -8n, 17n], [56n, 33n, 65n]] as [bigint, bigint, bigint][]) {
    let [x, y] = [a, b];
    for (let n = 1n; n <= 30n; n++) {
      const factor = (2n * a) ** (n - 1n);
      check((x - factor * a) % c === 0n && (y - factor * b) % c === 0n && gcd(x, c) === 1n, `p7：${a}, ${b}`);
      [x, y] = [a * x - b * y, b * x + a * y];
    }
  }

  // p7（4）：转 n 次以后分母是 5 的 n 次方；连转 12 次差多少
  check(String(5n ** 1430n).length === 1000 && String(5n ** 1431n).length === 1001, 'p7：位数');
  check((360 - 12 * angle).toFixed(3) === '0.118' && (12 * angle).toFixed(3) === '359.882', 'p7：一圈');
  const other = (2 * Math.atan(41 / 153) * 180) / Math.PI;
  check((12 * other - 360).toFixed(3) === '0.032', 'p7：41/153');
  // 前 11 次转到的点，纵坐标变号以后再转一次，恰好回到 (1, 0)
  let [px, py] = [1n, 0n];
  for (let k = 0; k < 11; k++) [px, py] = [2911n * px - 1680n * py, 1680n * px + 2911n * py];
  check(px * px + py * py === 3361n ** 22n && gcd(px, 3361n) === 1n, 'p7：最后一步');
  check(String(3361n ** 11n).length === 39, 'p7：39 位');

  // p8：f(3/2 + h) 的展开在五个点上对一遍，四次式就相等
  const sixteenF = (h: number): number => {
    const x = 1.5 + h;
    return 16 * (x ** 4 + 4 * x ** 3 - 6 * x ** 2 - 4 * x + 1);
  };
  for (const h of [-2, -1, 0, 1, 2]) {
    check(sixteenF(h) === 16 * h ** 4 + 160 * h ** 3 + 408 * h ** 2 + 296 * h + 1, 'p8：展开');
    check((1 + 148 * h - 4 * h * h) ** 2 - sixteenF(h) === 21488 * h ** 2 - 1344 * h ** 3, 'p8：消项');
    check((1 + 148 * h + 4 * h * h) ** 2 - sixteenF(h) === 21504 * h ** 2 + 1024 * h ** 3, 'p8：q 取 4，消项');
  }
  check(21488 * 84 === 1343 * 1344 && 3 * 42 + 1343 === 1469, 'p8：h 和 x');
  // q 取 4：h = −21，x = −39/2，有一条直角边是负的
  check(21504 === 21 * 1024 && 1.5 - 21 === -39 / 2, 'p8：q 取 4 的 h 和 x');
  const [m4, n4] = [39n ** 2n - 2n ** 2n, 2n * 39n * -2n];
  check(m4 === 1517n && n4 === -156n, 'p8：q 取 4 的 m、n');
  check(m4 * m4 - n4 * n4 === 2276953n && 2n * m4 * n4 === -473304n && m4 * m4 + n4 * n4 === 1525n ** 2n, 'p8：q 取 4 的三边');
  check(2276953n - 473304n === 1343n ** 2n, 'p8：q 取 4 的两边之和');
  const [m, n] = [1469n ** 2n - 84n ** 2n, 2n * 1469n * 84n];
  check(m === 2150905n && n === 246792n, 'p8：m、n');
  check(m * m - n * n === 4565486027761n && 2n * m * n === LEG && m * m + n * n === HYPOTENUSE, 'p8：三边');

  // 斜边不超过它、两条直角边之和是平方数的，只有它。
  // 直角边写成 |p² − q²| 和 2pq，p、q 谁大都算，所以两次套公式的四种次序都在里面
  const minimal: string[] = [];
  for (let u = 1; u * u < 2165017; u++)
    for (let v = 1; v < u && u * u + v * v <= 2165017; v++) {
      if ((u - v) % 2 === 0) continue;
      const [p, q] = [BigInt(u * u - v * v), BigInt(2 * u * v)];
      const sum = absBig(p * p - q * q) + 2n * p * q;
      if (![0n, 1n, 4n, 7n].includes(sum % 9n) || gcd(BigInt(u), BigInt(v)) !== 1n) continue;
      if (squareRoot(sum) !== null) minimal.push(`${u},${v}`);
    }
  check(minimal.join(' ') === '1469,84', 'p8：最小');
}

export const verification: Verification = {
  lesson: 'math.number-theory.rational-points',
  notes: {
    p1: '一是用大整数算出两边的 44 位数，逐个除以 3 到 10，二是只留余数逐次相乘；位数、前十位、末位也核过',
    p2: '斜行从小到大逐个找整数的三段路，比 9 比 5 的第一组，对调两条直角边再约分；7 比 3 的一组和书上的答案对过',
    p3: 'B、D、E 搜出了解，解答里的几组解也代过；A、C 在小范围里没有，另由 x⁴ + y⁴ = z² 没有正整数解推出（见文件开头）',
    p4: '一是只看除以 9 的余数，二是逐个位置插数字试勾股定理，得数相同',
  },
  compute() {
    checkLesson();
    checkHardProblems();

    const left = 3987n ** 12n + 4365n ** 12n;
    const right = 4472n ** 12n;
    check(String(left).length === 44 && String(right).length === 44, 'p1：位数');
    check(String(left).slice(0, 10) === String(right).slice(0, 10), 'p1：前十位');
    check(left % 10n === 6n && right % 10n === 6n, 'p1：末位');
    check((1782n ** 12n + 1841n ** 12n) % 2n === 1n && 1922n ** 12n % 2n === 0n, 'p1：1995 年那个');
    const gap = Number(left - right);
    check(gap.toExponential(1) === '1.2e+33' && Math.round(Number(right) / gap / 1e10) === 5, 'p1：相差');

    const divisors = [3, 4, 5, 6, 7, 8, 9, 10];
    const blind = divisors.filter((d) => left % BigInt(d) === right % BigInt(d));
    const table = divisors.map(sidesModulo);
    check(table.every(([l, r], k) => BigInt(l) === left % BigInt(divisors[k] ?? 1) && BigInt(r) === right % BigInt(divisors[k] ?? 1)), 'p1：两种办法');
    check(table.map(String).join(' ') === '0,1 2,0 1,1 0,4 2,1 2,0 0,1 6,6', 'p1：余数表');

    const old = shortestWalk(7, 3);
    check(old.join() === '20,21,29' && (21 * 10) / 20 === 10.5 && (29 * 10) / 20 === 14.5, 'p2：原题');
    const walk = shortestWalk(9, 5);
    const [south, east, slant] = walk;
    const common = Number(gcd(BigInt(east + slant), BigInt(south)));
    const swapped: [number, number] = [(east + slant) / common, south / common];
    check(swapped[0] * (9 - 5) === swapped[1] * (9 + 5), 'p2：对调以后');

    // 解答里的几组解
    for (const [x, a, y, b, z, c] of [[4, 4, 4, 4, 8, 3], [2, 3, 2, 3, 2, 4], [9, 3, 18, 3, 9, 4], [8, 3, 8, 3, 4, 5], [3, 3, 6, 3, 3, 5]] as [number, number, number, number, number, number][])
      check(x ** a + y ** b === z ** c, 'p3：解答里的解');
    const p3 = solvable().flatMap((yes, k) => (yes ? [] : [k + 1]));

    const byNines = digitsByNines();
    check(byNines.length === 1 && String(byNines) === String(digitsByInsertion()), 'p4：两种办法');
    check(squareRoot(HYPOTENUSE) === 2165017n && squareRoot(4565486027761n + LEG) === 2372159n, 'p4：平方数');

    return {
      p1: { type: 'tuple', value: blind },
      p2: { type: 'tuple', value: [slant, ...swapped] },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: byNines[0] ?? Number.NaN },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
