// 独立验算 math.abstract-algebra.direct-products 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.direct-products.ts
//
// 另外顺带核讲解、例题、图和难题、思考题里的事实（不对时直接抛错）：
// - 讲解：干支走到的 60 种恰是同奇同偶的；何时是循环群的定理在小模数（含 1）上穷举；孙子的 233、23；φ(360) = 96；1/41、1/287 的循环节 5 位、30 位。
// - 例 1：从第 1 年起逐年数，7980 年里三个轮回是 (10, 2, 4) 的只有第 4714 年；三个「只管自己」的数。
// - 例 2：把 D6 当作六个尖的置换，H、K 都正规、只共用恒等、乘起来是全体；D4 没有两个真正的因子（穷举由两个元素生成的子群）。
// - 图 residue-grids.svg：每个数的位置就是它的两个余数，短线恰连着图上挨着的相邻两步。
// - 第 5 题（1）：分子、分母不超过 60 的正分数，写成 2 的幂乘「奇 / 奇」恰有一种写法。
// - 第 5 题（3）：n ≤ 200 时，Z_n 有两个只共用 [0]、个数乘起来是 n 的非平凡子群，恰在 n 不是素数的幂时。
// - 第 6 题：2^73602、2^147204 模 294409；与它互素的 a 都骗得过费马检验；x² ≡ 1 的解数；两个最大公因数和五步辗转相除；n = ab（互素、都大于 2，n ≤ 200）时单位群不循环。
// - 第 7 题：两条同余式的判据在 m, n ≤ 15 上穷举；推计土功的两组模数在 0 到 102599 里的解都只有 1026；x = 25 是己丑。
// - 第 8 题（1）：四步四转的 70 种次序全部走一遍，停点恰是 25 个；（3）的两种次序停在 1 和 i。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

/** 两种算法必须给出同一个结果，否则抛错。 */
function agree<T>(what: string, a: T, b: T): T {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${what}：两种算法不一致 ${JSON.stringify(a)} / ${JSON.stringify(b)}`);
  return a;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;

// ---------------------------------------------------------------------------
// 第 1 题：玛雅年名
// ---------------------------------------------------------------------------

function p1(): number {
  // 法一：一天一天走，走满 400 年，每逢新年记下 (数, 词)。
  const names = new Set<string>();
  let num = 0;
  let word = 0;
  for (let day = 0; day < 365 * 400; day++) {
    if (day % 365 === 0) names.add(`${num},${word}`);
    num = (num + 1) % 13;
    word = (word + 1) % 20;
  }
  // 法二：365 在 260 天里反复加，数多少年回到 0。
  let years = 1;
  while ((365 * years) % 260 !== 0) years++;
  return agree('第 1 题', names.size, years);
}

// ---------------------------------------------------------------------------
// 第 2 题：两圈纸带剪掉一格
// ---------------------------------------------------------------------------

/** 真的一步一步走，看第几步第一次全部回到开头。 */
function walk(wheels: number[]): number {
  const pos = wheels.map(() => 0);
  let steps = 0;
  let away = 0;
  do {
    steps++;
    away = 0;
    for (let k = 0; k < wheels.length; k++) {
      pos[k] = pos[k] + 1 === wheels[k] ? 0 : pos[k] + 1;
      away += pos[k];
    }
  } while (away !== 0);
  return steps;
}

/** 从格数之积起，逐次除以素因子，只要各圈仍都回到开头就继续除。 */
function shrink(wheels: number[]): number {
  let period = wheels.reduce((a, b) => a * b, 1);
  for (let p = 2; p <= Math.max(...wheels); p++) {
    while (period % p === 0 && wheels.every((w) => (period / p) % w === 0)) period /= p;
  }
  return period;
}

function p2(): number {
  const period = (wheels: number[]) => agree(`第 2 题 ${wheels.join()}`, walk(wheels), shrink(wheels));
  // 解答里的两台机器。
  must(period([41, 31, 29, 26, 23]) === 22041682, '第 2 题解答：洛伦兹密码机');
  must(period([26, 25, 23, 21, 19, 17]) === 101405850, '第 2 题解答：M-209');
  return period([1000, 999]) - period([1000, 998]);
}

// ---------------------------------------------------------------------------
// 第 3 题：余米推数
// ---------------------------------------------------------------------------

function p3(): number {
  const scoops = [19, 17, 12];
  const left = [1, 14, 1];
  const fits: number[] = [];
  for (let x = 14; x < 3876; x++) {
    // 真的一勺一勺舀，舀到不够一次为止。
    const rest = scoops.map((s) => {
      let r = x;
      while (r >= s) r -= s;
      return r;
    });
    if (rest.every((r, i) => r === left[i])) fits.push(x);
  }
  if (fits.length !== 1) throw new Error(`第 3 题：合题意的 x 有 ${fits.length} 个`);
  const direct = fits.flatMap((x) => left.map((r) => x - r)).reduce((a, b) => a + b, 0);
  return agree('第 3 题', direct, 3 * fits[0] - (1 + 14 + 1));
}

// ---------------------------------------------------------------------------
// 第 4 题：循环节 12 位
// ---------------------------------------------------------------------------

const PRIMES = [3, 7, 11, 13, 37, 41, 73, 101, 137, 271];
const TABLE = [1, 6, 2, 6, 3, 5, 8, 4, 8, 5];

/** 法一：竖式算 1/n，余数第一次回到 1 时已经写了几位。 */
function repetend(n: number): number {
  let r = 1;
  let digits = 0;
  do {
    r = (r * 10) % n;
    digits++;
  } while (r !== 1);
  return digits;
}

function p4(): number {
  agree('第 4 题的表', PRIMES.map(repetend), TABLE);
  // 法一：从小到大试 n，只收几个（至少两个）表里的不同素数之积，用竖式数位数。
  let direct = 0;
  for (let n = 2; direct === 0; n++) {
    let rest = n;
    let count = 0;
    for (const p of PRIMES) {
      if (rest % p === 0) {
        rest /= p;
        count++;
      }
    }
    if (rest === 1 && count >= 2 && repetend(n) === 12) direct = n;
  }
  // 法二：枚举全部子集，由表里的位数取最小公倍数。
  let best = Infinity;
  for (let mask = 1; mask < 1 << PRIMES.length; mask++) {
    let n = 1;
    let len = 1;
    PRIMES.forEach((p, i) => {
      if (mask & (1 << i)) {
        n *= p;
        len = lcm(len, TABLE[i]);
      }
    });
    if (len === 12 && n < best) best = n;
  }
  must(repetend(77) === 6 && repetend(1001) === 6 && (10 ** 12 - 1) / 707 === 1414427157, '第 4 题：1/77 和 1/707');
  return agree('第 4 题', direct, best);
}

// ---------------------------------------------------------------------------
// 讲解、例题、图、难题、思考题
// ---------------------------------------------------------------------------

function must(ok: boolean, what: string): void {
  if (!ok) throw new Error(what);
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const primeFactors = (n: number) => range(n + 1).filter((p) => p > 1 && n % p === 0 && range(p).every((q) => q < 2 || p % q !== 0));

function checkLesson() {
  const seen = new Set(range(120).map((k) => `${k % 10},${k % 12}`));
  must(seen.size === 60 && [...seen].every((s) => (Number(s.split(',')[0]) - Number(s.split(',')[1])) % 2 === 0), '讲解：干支');
  // 循环群的定理：k = 3，模数取 1 到 7。
  for (let a = 1; a <= 7; a++)
    for (let b = 1; b <= 7; b++)
      for (let c = 1; c <= 7; c++) {
        const N = a * b * c;
        let cyclic = false;
        for (let v = 0; v < N && !cyclic; v++) {
          const g = [v % a, Math.floor(v / a) % b, Math.floor(v / (a * b))];
          let k = 1;
          while ((k * g[0]) % a !== 0 || (k * g[1]) % b !== 0 || (k * g[2]) % c !== 0) k++;
          cyclic = k === N;
        }
        must(cyclic === (gcd(a, b) === 1 && gcd(a, c) === 1 && gcd(b, c) === 1), `讲解：循环群的定理 ${a},${b},${c}`);
      }
  must(70 * 2 + 21 * 3 + 15 * 2 === 233 && 233 - 210 === 23, '讲解：233');
  must(range(105).filter((x) => x % 3 === 2 && x % 5 === 3 && x % 7 === 2).join() === '23', '讲解：23');
  must(range(360).filter((x) => gcd(x + 1, 360) === 1).length === 96, '讲解：φ(360)');
  must(repetend(41) === 5 && repetend(287) === 30, '讲解：1/41 和 1/287');
}

function checkExample1() {
  let c = [1, 1, 1];
  const hits: number[] = [];
  for (let year = 1; year <= 7980; year++) {
    if (c.join() === '10,2,4') hits.push(year);
    c = [(c[0] % 28) + 1, (c[1] % 19) + 1, (c[2] % 15) + 1];
  }
  must(hits.join() === '4714' && c.join() === '1,1,1', '例 1');
  const e = [4845, 4200, 6916];
  must(e.every((x, i) => [28, 19, 15].every((n, j) => x % n === (i === j ? 1 : 0))), '例 1：只管自己的数');
  must(10 * e[0] + 2 * e[1] + 4 * e[2] === 84514 && 84514 - 79800 === 4714, '例 1：84514');
}

type Perm = number[];
const mul = (g: Perm, h: Perm): Perm => h.map((x) => g[x]);
const inv = (g: Perm): Perm => g.map((_, i) => g.indexOf(i));
const key = (g: Perm) => g.join();

/** 由几个置换生成的群。 */
function generate(n: number, gens: Perm[]): Perm[] {
  const out = [range(n)];
  const seen = new Set([key(out[0])]);
  for (let i = 0; i < out.length; i++)
    for (const g of gens) {
      const x = mul(out[i], g);
      if (!seen.has(key(x))) {
        seen.add(key(x));
        out.push(x);
      }
    }
  return out;
}

function isNormal(G: Perm[], H: Perm[]): boolean {
  const set = new Set(H.map(key));
  return G.every((g) => H.every((h) => set.has(key(mul(mul(g, h), inv(g))))));
}

function isInternalProduct(G: Perm[], H: Perm[], K: Perm[]): boolean {
  const set = new Set(H.map(key));
  const products = new Set(H.flatMap((h) => K.map((k) => key(mul(h, k)))));
  return isNormal(G, H) && isNormal(G, K) && K.filter((k) => set.has(key(k))).length === 1 && products.size === G.length;
}

function checkExample2() {
  const r6 = range(6).map((i) => (i + 1) % 6);
  const s6 = range(6).map((i) => (6 - i) % 6); // 尖 0 朝上，竖直的轴过尖 0、3
  const D6 = generate(6, [r6, s6]);
  const H = D6.filter((g) => g[0] % 2 === 0); // 把尖朝上的三角形（尖 0、2、4）放回原处
  const r2 = mul(r6, r6);
  must(D6.length === 12 && H.length === 6 && H.some((g) => key(g) === key(s6)) && H.some((g) => key(g) === key(r2)), '例 2：H');
  must(isInternalProduct(D6, H, generate(6, [mul(r6, r2)])), '例 2：D6');
  const D4 = generate(4, [range(4).map((i) => (i + 1) % 4), range(4).map((i) => (4 - i) % 4)]);
  const subs = D4.flatMap((a) => D4.map((b) => generate(4, [a, b]))).filter((S) => S.length > 1 && S.length < 8);
  must(D4.length === 8 && !subs.some((A) => subs.some((B) => isInternalProduct(D4, A, B))), '例 2：D4');
}

function checkFigure() {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/abstract-algebra/direct-products/residue-grids.svg'), 'utf8');
  const texts = [...svg.matchAll(/<text x="(\d+)" y="(\d+)">(\d+)<\/text>/g)].map((m) => m.slice(1).map(Number));
  const lines = [...svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"/g)].map((m) => m.slice(1).map(Number)).filter((l) => l[0] !== l[2] && l[1] !== l[3]);
  for (const [x0, cols, rows, count] of [
    [84, 5, 3, 15],
    [398, 6, 4, 12],
  ]) {
    const inside = texts.filter(([x, y]) => x >= x0 && x <= x0 + 44 * (cols - 1) && y <= 229);
    must(inside.length === count, '图：格里的数的个数');
    for (const [x, y, a] of inside) must(x === x0 + 44 * (a % cols) && y === 229 - 44 * (a % rows), `图：${a} 的位置`);
    const steps = range(count).filter((a) => a % cols < cols - 1 && a % rows < rows - 1);
    const drawn = lines.filter((l) => l[0] >= x0 && l[0] <= x0 + 44 * cols);
    must(drawn.length === steps.length, '图：短线的条数');
    for (const a of steps) must(drawn.some((l) => l[0] === x0 + 44 * (a % cols) + 13 && l[1] === 211 - 44 * (a % rows)), `图：${a} 的短线`);
  }
}

function checkP5() {
  // （1）每个正分数恰有一个整数 k，使它除以 2 的 k 次幂以后，约成最简时分子、分母都是奇数。
  for (let m = 1; m <= 60; m++)
    for (let n = 1; n <= 60; n++) {
      const ways = range(21).filter((j) => {
        const [a, b] = j >= 10 ? [m, n * 2 ** (j - 10)] : [m * 2 ** (10 - j), n];
        return (a / gcd(a, b)) % 2 === 1 && (b / gcd(a, b)) % 2 === 1;
      });
      must(ways.length === 1, `第 5 题（1）${m}/${n}`);
    }
  for (let n = 2; n <= 200; n++) {
    const divisors = range(n + 1).filter((d) => d > 1 && d < n && n % d === 0);
    const splits = divisors.some((d) => {
      const H = new Set(range(d).map((i) => (i * n) / d));
      return range(n / d).filter((i) => H.has(i * d)).length === 1;
    });
    must(splits === primeFactors(n).length > 1, `第 5 题（3）n = ${n}`);
  }
}

function checkP6() {
  // （2）n = 294409：真的一次次乘 2，看两个幂；与 n 互素的 a 全部试一遍费马检验（平方累乘，乘积小于 2^53）。
  const n = 294409;
  let x = 1;
  for (let k = 1; k <= 147204; k++) {
    x = (x * 2) % n;
    if (k === 73602) must(x === 262144, '第 6 题：2^73602');
  }
  must(x === 1, '第 6 题：2^147204');
  const power = (a: number, e: number) => {
    let out = 1;
    for (let base = a % n; e > 0; e = Math.floor(e / 2), base = (base * base) % n) if (e % 2 === 1) out = (out * base) % n;
    return out;
  };
  for (let a = 1; a < n; a++) if (gcd(a, n) === 1) must(power(a, n - 1) === 1, `第 6 题：费马检验 a = ${a}`);
  // 逐个数试，找两个数的最大公因数，不用辗转相除。
  const slowGcd = (a: number, b: number) => range(a + 1).filter((d) => d > 0 && a % d === 0 && b % d === 0).pop();
  must(gcd(262143, n) === 73 && slowGcd(262143, n) === 73 && gcd(262145, n) === 4033 && 73 * 4033 === n, '第 6 题（2）：因数');
  must(primeFactors(4033).join() === '37,109' && 37 * 73 * 109 === n, '第 6 题（2）：分解');
  must([37, 73, 109].map((p) => 262144 % p).join() === '36,1,108', '第 6 题（2）：三个余数');
  // 解答写出的五步辗转相除。
  const steps = [[294409, 1, 262143, 32266], [262143, 8, 32266, 4015], [32266, 8, 4015, 146], [4015, 27, 146, 73], [146, 2, 73, 0]];
  must(steps.every(([a, q, b, r]) => a === q * b + r && r < b), '第 6 题（2）：辗转相除');
  const roots = (m: number) => range(m).filter((a) => (a * a) % m === 1);
  must(roots(n).join() === '1,7956,24308,32265,262144,270101,286453,294408', '第 6 题：八个解');
  for (const [n, k] of [[3, 1], [7, 1], [15, 2], [77, 2], [105, 3], [1155, 4]]) must(roots(n).length === 2 ** k, `第 6 题（1）n = ${n}`);
  for (let a = 3; a <= 66; a++)
    for (let b = a + 1; a * b <= 200; b++) {
      if (gcd(a, b) !== 1) continue;
      const units = range(a * b).filter((u) => gcd(u, a * b) === 1);
      const order = (u: number) => {
        let k = 1;
        for (let y = u; y !== 1; y = (y * u) % (a * b)) k++;
        return k;
      };
      must(units.every((u) => order(u) < units.length), `第 6 题（3）${a} × ${b}`);
      must(units.filter((u) => (u * u) % (a * b) === 1).length >= 4, `第 6 题（3）平方等于 1 的个数 ${a} × ${b}`);
    }
}

function checkP7() {
  for (let m = 1; m <= 15; m++)
    for (let n = 1; n <= 15; n++)
      for (let a = 0; a < m; a++)
        for (let b = 0; b < n; b++) {
          const count = range(lcm(m, n)).filter((x) => x % m === a && x % n === b).length;
          must(count === ((a - b) % gcd(m, n) === 0 ? 1 : 0), `第 7 题（1）${m},${n},${a},${b}`);
        }
  const solve = (mods: number[]) => range(102600).filter((x) => mods.every((n, i) => (x - [0, 0, 51, 18][i]) % n === 0)).join();
  must([54, 57, 75, 72].reduce(lcm) === 102600 && 27 * 19 * 25 * 8 === 102600, '第 7 题（2）：最小公倍数');
  must(solve([54, 57, 75, 72]) === '1026' && solve([27, 19, 25, 8]) === '1026', '第 7 题（2）：1026');
  must(range(60).filter((x) => x % 5 === 0 && x % 12 === 1).join() === '25', '第 7 题（3）');
  must('甲乙丙丁戊己庚辛壬癸'[25 % 10] + '子丑寅卯辰巳午未申酉戌亥'[25 % 12] === '己丑', '第 7 题（3）：己丑');
  // 公元 4 年是甲子年，所以年份减 4 看余数。
  const name = (y: number) => '甲乙丙丁戊己庚辛壬癸'[(y - 4) % 10] + '子丑寅卯辰巳午未申酉戌亥'[(y - 4) % 12];
  must(name(1984) === '甲子' && name(2009) === '己丑', '第 7 题（3）：1984、2009');
}

function checkP8() {
  // 船的状态：位置 w、船头 u（u 只取 1、i、-1、-i，用整数坐标算）。
  const sail = (log: (number | 'L')[]) => {
    let [x, y, dx, dy] = [0, 0, 1, 0];
    for (const step of log) {
      if (step === 'L') [dx, dy] = [-dy, dx];
      else [x, y] = [x + step * dx, y + step * dy];
    }
    return [x, y, dx, dy].map((v) => v + 0).join();
  };
  must(sail([1, 'L']) === '1,0,0,1' && sail(['L', 1]) === '0,1,0,1', '第 8 题（3）');
  const stops = new Set<string>();
  let orders = 0;
  for (let mask = 0; mask < 256; mask++) {
    const log = range(8).map((i) => ((mask >> i) & 1 ? 1 : 'L'));
    if (log.filter((s) => s === 1).length !== 4) continue;
    orders++;
    const [x, y, dx, dy] = sail(log).split(',').map(Number);
    must(dx === 1 && dy === 0, '第 8 题（1）：朝向');
    stops.add(`${x},${y}`);
  }
  const lattice = range(81).map((i) => [(i % 9) - 4, Math.floor(i / 9) - 4]).filter(([x, y]) => Math.abs(x) + Math.abs(y) <= 4 && (x + y) % 2 === 0);
  must(orders === 70 && stops.size === 25 && lattice.length === 25 && lattice.every(([x, y]) => stops.has(`${x},${y}`)), '第 8 题（1）：停点');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.direct-products',
  notes: {
    p1: '逐日模拟 400 年，收集新年第一天的（数，词）；再数 365 的倍数第几次整除 260。',
    p2: '两种纸带都真的一步一步走到第一次同时回到开头，相减；再用「逐次除素因子」求周期对一遍。',
    p3: 'x 从 14 到 3875 逐个真的一勺一勺舀，合题意的只有一个，再加三箩偷走的数。',
    p4: '竖式模拟核表里 10 个位数；从小到大试 n 用竖式数循环节；再枚举全部子集取最小公倍数，两法一致。',
  },
  compute() {
    checkLesson();
    checkExample1();
    checkExample2();
    checkFigure();
    checkP5();
    checkP6();
    checkP7();
    checkP8();
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
