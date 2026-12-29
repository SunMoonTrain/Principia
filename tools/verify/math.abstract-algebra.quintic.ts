// 独立验算 math.abstract-algebra.quintic 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.quintic.ts
//
// p1 不用「数实根」的定理：对 400 以内不整除判别式的素数 p，把多项式模 p 分解，记下各因式的次数（换法的轮换类型）。
//    出现「一整个 5 次」说明不可约，再出现「2 次乘 3 次」说明群里有 6 阶元。5 个字母的传递子群里，
//    元素个数是 6 的倍数的有 A₅、S₅，有 6 阶元的只有 S₅，不可解，根一个也写不出。
//    其余三个：找出次数不超过 4 的整系数因式，或者平移以后只剩两项。
// p2 （1）同样分解模 p：有 7 次因式，说明传递；有「一个 2 次，其余都是奇数次」，取奇数次幂得到对换，所以是 S₇。
//    （2）把 S₇ 的 5040 个置换全列出来，对每一组已知的根数「一个也不动它们的」换法，只剩 1 个才算够。
// p3 左边的系数用 2 sin 的倍角递推造出来（整数），和题面给的几项对；
//    再按角度密集取点数变号。方程是 45 次的，数出的实根恰好 45 个，说明没有漏；再数其中正的。
// p4 y 用二分法解，再把 1 到 100 的整数 a、b 全试一遍，看哪一对写出的数等于 y。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const at = (xs: readonly number[], i: number): number => xs[i] ?? 0;

/** 多项式都从最高次写起 */
type Poly = number[];
const evalPoly = (f: Poly, x: number): number => f.reduce((s, c) => s * x + c, 0);

function bisect(f: (x: number) => number, lo: number, hi: number): number {
  check(f(lo) * f(hi) < 0, '二分法：两头要异号');
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}

/** 实根：密集取点找变号 */
function realRoots(f: (x: number) => number, lo: number, hi: number, steps = 40_000): number[] {
  const xs = range(steps + 1).map((i) => lo + ((hi - lo) * (i + 0.31)) / (steps + 1));
  const out: number[] = [];
  for (let i = 0; i < steps; i++) {
    const [a, b] = [at(xs, i), at(xs, i + 1)];
    if (f(a) * f(b) < 0) out.push(bisect(f, a, b));
  }
  return out;
}

// ---------------------------------------------------------------------------
// 模 p 的多项式：只求各个不可约因式的次数
// ---------------------------------------------------------------------------

const mod = (a: number, p: number): number => ((a % p) + p) % p;
const trim = (f: Poly): Poly => {
  const i = f.findIndex((c) => c !== 0);
  return i < 0 ? [] : f.slice(i);
};
function inverse(a: number, p: number): number {
  let [r, e, b] = [1, p - 2, mod(a, p)];
  for (; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) r = (r * b) % p;
    b = (b * b) % p;
  }
  return r;
}
function divmod(f: Poly, g: Poly, p: number): [Poly, Poly] {
  const r = f.slice();
  const q: Poly = [];
  const inv = inverse(at(g, 0), p);
  for (let i = 0; i + g.length <= f.length; i++) {
    const c = (at(r, i) * inv) % p;
    q.push(c);
    g.forEach((gc, j) => {
      r[i + j] = mod(at(r, i + j) - c * gc, p);
    });
  }
  return [q, trim(r.slice(Math.max(0, f.length - g.length + 1)))];
}
function gcd(f: Poly, g: Poly, p: number): Poly {
  let [a, b] = [f, g];
  while (b.length > 0) [a, b] = [b, divmod(a, b, p)[1]];
  return a;
}
function mulMod(f: Poly, g: Poly, m: Poly, p: number): Poly {
  if (f.length === 0 || g.length === 0) return [];
  const out: Poly = range(f.length + g.length - 1).map(() => 0);
  f.forEach((a, i) => {
    g.forEach((b, j) => {
      out[i + j] = (at(out, i + j) + a * b) % p;
    });
  });
  return out.length < m.length ? trim(out) : divmod(trim(out), m, p)[1];
}
const subPoly = (f: Poly, g: Poly, p: number): Poly => {
  const n = Math.max(f.length, g.length);
  return trim(range(n).map((i) => mod(at(f, i - n + f.length) - at(g, i - n + g.length), p)));
};
/** 模 p 分解的次数，从小到大；模 p 有重因式时返回 null */
function factorDegrees(poly: Poly, p: number): number[] | null {
  let f = trim(poly.map((c) => mod(c, p)));
  const n = f.length - 1;
  const df = trim(f.slice(0, -1).map((c, i) => (c * (n - i)) % p));
  if (df.length === 0 || gcd(f, df, p).length > 1) return null;
  const out: number[] = [];
  let h: Poly = divmod([1, 0], f, p)[1];
  for (let d = 1; f.length > 1; d++) {
    // h ← h^p mod f
    let [r, b, e] = [[1] as Poly, h, p];
    for (; e > 0; e = Math.floor(e / 2)) {
      if (e % 2 === 1) r = mulMod(r, b, f, p);
      b = mulMod(b, b, f, p);
    }
    h = r;
    const g = gcd(f, subPoly(h, [1, 0], p), p);
    if (g.length > 1) {
      for (let k = 0; k < (g.length - 1) / d; k++) out.push(d);
      f = divmod(f, g, p)[0];
      if (f.length > 1) h = divmod(h, f, p)[1];
    }
  }
  return out;
}
const primes = (max: number): number[] =>
  range(max + 1).filter((n) => n > 1 && range(n).every((d) => d < 2 || d * d > n || n % d !== 0));
/** 出现过的次数分法 */
function cycleTypes(poly: Poly, max = 400): Set<string> {
  const seen = new Set<string>();
  for (const p of primes(max)) {
    if (mod(at(poly, 0), p) === 0) continue;
    const t = factorDegrees(poly, p);
    if (t) seen.add(t.join('+'));
  }
  return seen;
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 五次首一整系数多项式有没有一次、二次的整系数首一因式 */
function smallFactor(f: Poly): boolean {
  const c0 = at(f, 5);
  const divisors = range(2 * Math.abs(c0) + 1)
    .map((i) => i - Math.abs(c0))
    .filter((d) => d !== 0 && c0 % d === 0);
  if (divisors.some((r) => evalPoly(f, r) === 0)) return true;
  for (const c of divisors)
    for (let b = -30; b <= 30; b++) {
      const r = f.slice();
      for (let i = 0; i < 4; i++) {
        r[i + 1] = at(r, i + 1) - b * at(r, i);
        r[i + 2] = at(r, i + 2) - c * at(r, i);
      }
      if (at(r, 4) === 0 && at(r, 5) === 0) return true;
    }
  return false;
}
/** 平移 x = y + k 以后只剩 y⁵ 和常数 */
function shiftedPure(f: Poly): boolean {
  return range(41).some((j) => {
    const k = j - 20;
    const g = f.slice();
    for (let i = 5; i > 0; i--) for (let m = 1; m <= i; m++) g[m] = at(g, m) + k * at(g, m - 1);
    return [1, 2, 3, 4].every((i) => at(g, i) === 0);
  });
}

function formulaFails(): number[] {
  const options: Poly[] = [
    [1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, -8, 2],
    [1, 0, 0, 0, 1, 1],
    [1, 5, 10, 10, 5, 3],
    [1, 0, 0, 0, -9, 3],
  ];
  const out: number[] = [];
  options.forEach((f, i) => {
    const types = cycleTypes(f);
    const s5 = types.has('5') && types.has('2+3');
    const solvable = smallFactor(f) || shiftedPure(f);
    check(s5 !== solvable, `p1 第 ${i + 1} 项：要么群是 S₅，要么根写得出`);
    if (s5) out.push(i + 1);
  });
  return out;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap((p) => range(n).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}
function septic(): [number, number] {
  const f: Poly = [1, 0, 2, 0, -376, 0, 1408, -2];
  check(realRoots((x) => evalPoly(f, x), -30, 30).length === 5, 'p2：恰有五个实根');
  const types = cycleTypes(f, 2000);
  check(types.has('7'), 'p2：模某个素数不可约');
  const oneEven = [...types].some((t) => {
    const parts = t.split('+').map(Number);
    return parts.filter((d) => d === 2).length === 1 && parts.every((d) => d === 2 || d % 2 === 1);
  });
  check(oneEven, 'p2：有一个对换');
  const group = permutations(7);
  const enough = (known: number[]): boolean => group.filter((s) => known.every((i) => s[i] === i)).length === 1;
  const subsets = range(1 << 7).map((mask) => range(7).filter((i) => (mask >> i) & 1));
  const need = range(8).find((k) => subsets.filter((s) => s.length === k).every(enough));
  check(need !== undefined, 'p2：总有够用的个数');
  // 五个实根够不够：任何五个都不够
  check(!subsets.filter((s) => s.length === 5).some(enough), 'p2：知道五个，哪五个都不够');
  return [group.length, need as number];
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** 2 sin(kφ) 用 x = 2 sin φ 写出的整系数多项式（k 是奇数），下标是次数 */
function sinePolynomial(k: number): bigint[] {
  // 2 sin((m+2)φ) = (2 cos 2φ)·2 sin(mφ) − 2 sin((m−2)φ)，2 cos 2φ = 2 − x²
  let [prev, cur]: [bigint[], bigint[]] = [
    [0n, -1n],
    [0n, 1n],
  ];
  for (let m = 1; m < k; m += 2) {
    const next: bigint[] = range(m + 3).map((i) => 2n * (cur[i] ?? 0n) - (cur[i - 2] ?? 0n) - (prev[i] ?? 0n));
    [prev, cur] = [cur, next];
  }
  return cur;
}
function vanRoomen(): number {
  const c = sinePolynomial(45);
  const given: [number, bigint][] = [
    [1, 45n],
    [3, -3795n],
    [5, 95634n],
    [41, 945n],
    [43, -45n],
    [45, 1n],
  ];
  for (const [i, v] of given) check(c[i] === v, `p3：${i} 次项的系数`);
  check(c.length === 46 && c.every((v, i) => i % 2 === 1 || v === 0n), 'p3：只有奇次项');
  const A = 2 * Math.sin(Math.PI / 15);
  check(A.toFixed(7) === '0.4158234', 'p3：右边的数');
  const inner = Math.sqrt(7 / 4 - Math.sqrt(5 / 16) - Math.sqrt(15 / 8 - Math.sqrt(45 / 64)));
  check(Math.abs(inner - A) < 1e-12, 'p3：套着的平方根');
  // 用角度取点，只当作一种取点的办法；|x| > 2 时左边绝对值超过 2，没有根
  const f = (t: number): number => 2 * Math.sin(45 * t) - A;
  const roots = realRoots(f, -Math.PI / 2, Math.PI / 2, 200_000).map((t) => 2 * Math.sin(t));
  check(roots.length === 45, 'p3：实根一共 45 个');
  return roots.filter((x) => x > 0).length;
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

function deMoivre(): [number, number] {
  const y = bisect((t) => 5 * t + 20 * t ** 3 + 16 * t ** 5 - 4, 0, 1);
  const root5 = (t: number): number => Math.sign(t) * Math.abs(t) ** 0.2;
  const hits: [number, number][] = [];
  for (let a = 1; a <= 100; a++)
    for (let b = 1; b <= 100; b++) {
      const v = (root5(Math.sqrt(b) + a) - root5(Math.sqrt(b) - a)) / 2;
      if (Math.abs(v - y) < 1e-10) hits.push([a, b]);
    }
  check(hits.length === 1, 'p4：只有一对');
  return hits[0] as [number, number];
}

// ---------------------------------------------------------------------------
// 讲解、例题、难题、思考题里的数
// ---------------------------------------------------------------------------

const near = (x: number, y: number, eps: number): boolean => Math.abs(x - y) <= eps;
const countReal = (f: Poly): number => realRoots((x) => evalPoly(f, x), -30, 30).length;
/** 群是 S₅：不可约，并且有 6 阶元 */
const isS5 = (f: Poly): boolean => {
  const t = cycleTypes(f);
  return t.has('5') && t.has('2+3');
};
/** x⁵ − 4x + 2 在 0 和 1 之间的根，截到小数点后 n 位（不进位） */
function middleRootDigits(n: number): string {
  const unit = 10n ** BigInt(n + 5);
  let [lo, hi] = [0n, unit];
  while (hi - lo > 1n) {
    const m = (lo + hi) / 2n;
    if (m ** 5n - 4n * m * unit ** 4n + 2n * unit ** 5n > 0n) lo = m;
    else hi = m;
  }
  return String(lo).padStart(n + 5, '0').slice(0, n);
}
type C = [number, number];
const mul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const add = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const power = (x: C, n: number): C => range(n).reduce<C>((r) => mul(r, x), [1, 0]);

function checkLesson(): void {
  const f: Poly = [1, 0, 0, 0, -4, 2];
  check([-2, 0, 1, 2].map((x) => evalPoly(f, x)).join() === '-22,2,-1,26', '讲解：四个值');
  check(countReal(f) === 3 && isS5(f), '讲解：三个实根，群是 S₅');
  // 头十位小数是 5084994846，第 11 位起是 57。四舍五入到十位才是 …4847
  check(middleRootDigits(14) === '50849948465733', '讲解：中间那个根的小数');
  // 几何图像：c 取 0 到 3 有三个实根，4、5 只有一个。c = 3 时最低点只比横轴低 0.0264
  check(range(6).map((c) => countReal([1, 0, 0, 0, -4, c])).join() === '3,3,3,3,1,1', '几何图像：实根个数');
  check(isS5([1, 0, 0, 0, -4, 1]), '几何图像：c = 1');
  check(near(evalPoly([1, 0, 0, 0, -4, 3], 0.8 ** 0.25), -0.0264, 5e-5), '几何图像：c = 3 的最低点');
  // 例 1
  const g: Poly = [1, 0, 0, 0, -10, 6];
  check([-2, 0, 1, 2].map((x) => evalPoly(g, x)).join() === '-6,6,-3,18' && isS5(g), '例 1：四个值，群');
  const [x1, x2] = realRoots((x) => evalPoly(g, x), 0, 2) as [number, number];
  check(near(x1, 0.60833, 5e-6) && near(1 / x1 - 1, 0.644, 5e-4), '例 1：0.644');
  check(near(x2, 1.5778, 5e-5) && near(1 / x2 - 1, -0.366, 5e-4), '例 1：-0.366');
  // 最后倒贴 8 亿元时，一个收益率也没有：−6 + 10x − 8x⁵ 在 x > 0 时总是负的
  check(range(3000).every((i) => -6 + (10 * i) / 1000 - 8 * (i / 1000) ** 5 < 0), '倒贴 8 亿元没有收益率');
  // 例 2
  const h: Poly = [1, 0, -5, 0, 5, -3];
  check(evalPoly(h, 3) === 120 && cycleTypes(h).has('5') && !isS5(h), '例 2：不可约，群不是 S₅');
  const u = ((3 + Math.sqrt(5)) / 2) ** 0.2;
  check(near(u + 1 / u, 2.0372, 5e-5), '例 2：2.0372');
  const points = range(5).map((k): C => {
    const t = (2 * Math.PI * k) / 5;
    return [(u + 1 / u) * Math.cos(t), (u - 1 / u) * Math.sin(t)];
  });
  for (const z of points) check(Math.hypot(...h.reduce<C>((s, c) => add(mul(s, z), [c, 0]), [0, 0])) < 1e-9, '例 2：五个根');
  // 五个点对原点的转角不是各差 72°：前两个只差约 30.3°
  const [px, py] = points[1] as C;
  check(near((Math.atan2(py, px) * 180) / Math.PI, 30.34, 0.01), '例 2：转角');
}

function checkOtherNumbers(): void {
  // p1 德根给的方程（见报告「史料」）：群也是 S₅，只有一个实根
  check(isS5([1, -2, 0, 3, -4, 5]) && countReal([1, -2, 0, 3, -4, 5]) === 1, '德根的方程');
  // p4 解答：682
  check(682 ** 2 + 1 === 5 * 305 ** 2 && 5 * 2 + 20 * 8 + 16 * 32 === 682, 'p4：682');
  const s5 = Math.sqrt(5);
  check(near((2 + s5) ** 5, 682 + 305 * s5, 1e-9), 'p4：(2 + √5)⁵');
  // p5（1）和（2）的造法：p = 5、7、11、13，m 取使 2m 超过平方和的最小偶数
  for (const p of [5, 7, 11, 13]) {
    const evens = range(p - 2).map((i) => 2 * i - (p - 3));
    const squares = evens.reduce((s, n) => s + n * n, 0);
    const m = 2 * (Math.floor(squares / 4) + 1);
    const g = (x: number): number => evens.reduce((s, n) => s * (x - n), x * x + m);
    const odd = range(p - 1).map((i) => 2 * i - (p - 2));
    check(odd.every((x) => Math.abs(g(x)) >= 3), 'p5：奇数处绝对值不小于 3');
    check(odd.slice(1).every((x, i) => (g(x) - 2) * (g(at(odd, i)) - 2) < 0), 'p5：符号交替');
    check(realRoots((x) => g(x) - 2, -30, 30).length === p - 2, 'p5：恰有 p − 2 个实根');
    if (p === 7) check(m === 22 && range(5).every((x) => g(x) - 2 === evalPoly([1, 0, 2, 0, -376, 0, 1408, -2], x)), 'p5（1）');
  }
  // p6（4）（5）
  const cosines: Poly = [1, 1, -4, -3, 3, 1];
  check(countReal(cosines) === 5 && !isS5(cosines) && cycleTypes(cosines).has('5'), 'p6：余弦的五次方程');
  check(countReal([1, 0, 0, 0, 0, -7]) === 1 && !isS5([1, 0, 0, 0, 0, -7]), 'p6：x⁵ − 7');
  check(countReal([1, 0, 0, 0, -1, -1]) === 1 && isS5([1, 0, 0, 0, -1, -1]), 'p6：x⁵ − x − 1');
  // p7（1）（2）：u³ = −3 + √−18，v = 3 ÷ u
  const r = Math.hypot(3, Math.sqrt(18)) ** (1 / 3);
  const t = Math.atan2(Math.sqrt(18), -3) / 3;
  const u: C = [r * Math.cos(t), r * Math.sin(t)];
  const v: C = [u[0], -u[1]];
  const w: C = [-0.5, Math.sqrt(3) / 2];
  const w2 = mul(w, w);
  const [a, b, c] = [add(u, v), add(mul(w, u), mul(w2, v)), add(mul(w2, u), mul(w, v))];
  for (const z of [a, b, c]) check(near(z[1], 0, 1e-12) && near(evalPoly([1, 0, -9, 6], z[0]), 0, 1e-9), 'p7：三个实根');
  const back = add(a, add(mul(w2, b), mul(w, c)));
  check(near(back[0], 3 * u[0], 1e-12) && near(back[1], 3 * u[1], 1e-12), 'p7：3u');
  const back2 = add(a, add(mul(w, b), mul(w2, c)));
  check(near(back2[0], 3 * v[0], 1e-12) && near(back2[1], 3 * v[1], 1e-12), 'p7：3v');
  check(near(power(u, 3)[0], -3, 1e-12) && near(power(u, 3)[1] ** 2, 18, 1e-9), 'p7：u³');
  // p8（4）
  const z = bisect((x) => x ** 5 - x + Math.SQRT2 / 4, 0, 0.6);
  check(near(z, 0.359563, 5e-7) && near(z * Math.SQRT2, 0.508499, 5e-7), 'p8：新键');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.quintic',
  notes: {
    p1: '把五个多项式模 400 以内的素数分解，从因式的次数看群里有没有 5 阶元、6 阶元；其余的直接找出整系数因式或平移成两项。',
    p2: '模素数分解看出群是 S₇；再列出 5040 个置换，数固定住已知根的有几个。',
    p3: '45 次多项式由倍角递推造出，按角度取点数变号，全部 45 个实根里数正的。',
    p4: '二分法求 y，1 到 100 的整数 a、b 全试一遍。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'choice', value: formulaFails() },
      p2: { type: 'tuple', value: septic() },
      p3: { type: 'number', value: vanRoomen() },
      p4: { type: 'tuple', value: deMoivre() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
