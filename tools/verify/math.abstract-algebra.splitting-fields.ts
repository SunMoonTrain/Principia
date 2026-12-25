// 独立验算 math.abstract-algebra.splitting-fields 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.splitting-fields.ts
//
// p1 除掉有理根，余下的二次式看判别式；另数素数：f 模 p 完全拆开的素数所占的比例是 1/[E:Q]。
// p2 在 Z_5[x] 里用试除法把 x⁵ − 3、x⁵ − x − 3 拆到底，次数是各不可约因式次数的最小公倍数；
//    另求最小的 k，使 5^k 个元素的域里有 f 的全部根（反复取五次方，不做分解）。
// p3 在 Q[r, i]/(r⁸ − 2, i² + 1)、Q[r, s, i]/(r⁸ − 3, s² − 2, i² + 1) 里由 r、ζ₈ 反复相乘求秩；
//    另数素数：x⁸ − a 模 p 完全拆开的比例。
// p4 整数 a、b、c 从 −40 到 40 逐个试近似值，合格的再在 Q[s]/(s⁶ − 7s⁴ + 14s² − 7) 里准确代回方程，只许剩一组。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps;
const mod = (a: number, p: number): number => ((a % p) + p) % p;

// ---------------------------------------------------------------------------
// Z_p[x]：系数从低到高
// ---------------------------------------------------------------------------

type Poly = number[];
const trim = (f: Poly): Poly => {
  const g = f.slice();
  while (g.length && g[g.length - 1] === 0) g.pop();
  return g;
};
const inv = (a: number, p: number): number => {
  for (let k = 1; k < p; k++) if (mod(a * k, p) === 1) return k;
  throw new Error('没有逆元');
};
const mulP = (f: Poly, g: Poly, p: number): Poly => {
  const h: Poly = Array.from({ length: Math.max(0, f.length + g.length - 1) }, () => 0);
  f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = mod((h[i + j] as number) + a * b, p))));
  return trim(h);
};
function divP(f: Poly, g: Poly, p: number): [Poly, Poly] {
  let r = trim(f.map((a) => mod(a, p)));
  const quotient: Poly = Array.from({ length: Math.max(0, r.length - g.length + 1) }, () => 0);
  const lead = inv(g[g.length - 1] as number, p);
  while (r.length >= g.length) {
    const shift = r.length - g.length;
    const c = mod((r[r.length - 1] as number) * lead, p);
    quotient[shift] = c;
    g.forEach((b, i) => (r[i + shift] = mod((r[i + shift] as number) - c * b, p)));
    r = trim(r);
  }
  return [trim(quotient), r];
}
/** 首一的 d 次多项式，全部列出。 */
function* monics(d: number, p: number): Generator<Poly> {
  for (let n = 0; n < p ** d; n++) {
    const f: Poly = [];
    for (let k = 0, m = n; k < d; k++, m = Math.floor(m / p)) f.push(m % p);
    yield [...f, 1];
  }
}
/** 试除法拆到底，返回首一不可约因式（重复的重复写）。 */
function factorP(f: Poly, p: number): Poly[] {
  let rest = trim(f.map((a) => mod(a, p)));
  const out: Poly[] = [];
  for (let d = 1; 2 * d <= rest.length - 1; d++)
    for (const g of monics(d, p))
      for (;;) {
        if (rest.length - 1 < d) break;
        const [quotient, r] = divP(rest, g, p);
        if (r.length) break;
        out.push(g);
        rest = quotient;
      }
  if (rest.length > 1) out.push(rest);
  return out;
}
const gcdInt = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcdInt(b, a % b));
const splitDegreeP = (f: Poly, p: number): number =>
  factorP(f, p).reduce((l, g) => (l * (g.length - 1)) / gcdInt(l, g.length - 1), 1);

// ---------------------------------------------------------------------------
// 数素数：整系数多项式模 p 完全拆开的素数，比例是 1/[分裂域:Q]
// ---------------------------------------------------------------------------

const primesUpTo = (n: number): number[] => {
  const sieve = new Uint8Array(n + 1);
  const out: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (sieve[i]) continue;
    out.push(i);
    for (let j = i * i; j <= n; j += i) sieve[j] = 1;
  }
  return out;
};
function splitDensity(f: Poly, distinct: number, limit: number): number {
  const primes = primesUpTo(limit).filter((p) => p > 50);
  let hits = 0;
  for (const p of primes) {
    let roots = 0;
    for (let x = 0; x < p; x++) {
      let v = 0;
      for (let k = f.length - 1; k >= 0; k--) v = mod(v * x + (f[k] as number), p);
      if (v === 0) roots++;
    }
    if (roots === distinct) hits++;
  }
  return hits / primes.length;
}
const powMod = (a: number, n: number, p: number): number => {
  let r = 1n;
  let b = BigInt(mod(a, p));
  for (let e = n; e > 0; e = Math.floor(e / 2), b = (b * b) % BigInt(p)) if (e % 2) r = (r * b) % BigInt(p);
  return Number(r);
};
const near1over = (x: number, n: number): boolean => Math.abs(x * n - 1) < 0.12;

// ---------------------------------------------------------------------------
// 有理系数的交换代数 Q[x₁, …, x_k]/(x_i^{n_i} − c_i)：坐标是各单项式前的系数，用 BigInt 分数
// ---------------------------------------------------------------------------

type Q = [bigint, bigint];
const gcdBig = (a: bigint, b: bigint): bigint => (b === 0n ? (a < 0n ? -a : a) : gcdBig(b, a % b));
const q = (a: number | bigint, b: number | bigint = 1): Q => {
  let n = BigInt(a);
  let d = BigInt(b);
  if (d < 0n) [n, d] = [-n, -d];
  const g = gcdBig(n, d) || 1n;
  return [n / g, d / g];
};
const addQ = (x: Q, y: Q): Q => q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const mulQ = (x: Q, y: Q): Q => q(x[0] * y[0], x[1] * y[1]);
const divQ = (x: Q, y: Q): Q => q(x[0] * y[1], x[1] * y[0]);
const negQ = (x: Q): Q => [-x[0], x[1]];
const isZero = (x: Q): boolean => x[0] === 0n;
type Vec = Q[];
const sameVec = (x: Vec, y: Vec): boolean =>
  x.length === y.length && x.every((a, i) => isZero(addQ(a, negQ(y[i] as Q))));

/** 把 v 并进已经化成阶梯形的一组，新添了一维就返回 true。 */
function insert(basis: Map<number, Vec>, v: Vec): boolean {
  let r = v;
  for (let c = 0; c < r.length; c++) {
    if (isZero(r[c] as Q)) continue;
    const b = basis.get(c);
    if (!b) {
      basis.set(c, r);
      return true;
    }
    const k = negQ(divQ(r[c] as Q, b[c] as Q));
    r = r.map((x, i) => addQ(x, mulQ(k, b[i] as Q)));
  }
  return false;
}
function algebraRank(generators: Vec[], mul: (x: Vec, y: Vec) => Vec, one: Vec): number {
  const basis = new Map<number, Vec>();
  const queue = [one];
  insert(basis, one);
  for (let v = queue.shift(); v; v = queue.shift())
    for (const g of generators) {
      const w = mul(v, g);
      if (insert(basis, w)) queue.push(w);
    }
  return basis.size;
}
/** 每个变量 x_i^{n_i} = c_i。 */
function pureAlgebra(spec: [number, number][]) {
  const size = spec.reduce((s, [n]) => s * n, 1);
  const digits = (k: number): number[] => {
    let m = k;
    return spec.map(([n]) => {
      const d = m % n;
      m = Math.floor(m / n);
      return d;
    });
  };
  const index = (e: number[]): number => e.reduceRight((acc, d, i) => acc * (spec[i] as [number, number])[0] + d, 0);
  const mono = (e: number[], c: Q = q(1)): Vec => Array.from({ length: size }, (_, i) => (i === index(e) ? c : q(0)));
  const mul = (x: Vec, y: Vec): Vec => {
    const z: Vec = Array.from({ length: size }, () => q(0));
    x.forEach((a, i) => {
      if (isZero(a)) return;
      const di = digits(i);
      y.forEach((b, j) => {
        if (isZero(b)) return;
        let c = mulQ(a, b);
        const e = digits(j).map((d, k) => {
          const [n, v] = spec[k] as [number, number];
          const s = d + (di[k] as number);
          if (s < n) return s;
          c = mulQ(c, q(v));
          return s - n;
        });
        const t = index(e);
        z[t] = addQ(z[t] as Q, c);
      });
    });
    return z;
  };
  const add = (...vs: Vec[]): Vec => vs.reduce((x, y) => x.map((a, i) => addQ(a, y[i] as Q)));
  return { mono, mul, add };
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

function girard(): number {
  // x⁴ − 4x + 3，综合除法反复除掉有理根（±1、±3）
  let f = [1, 0, 0, -4, 3];
  for (let again = true; again; ) {
    again = false;
    for (const r of [1, -1, 3, -3]) {
      const row: number[] = [];
      for (const c of f) row.push(c + r * (row.at(-1) ?? 0));
      if (row.pop() === 0) {
        f = row;
        again = true;
        break;
      }
    }
  }
  check(f.join() === '1,2,3', 'p1：余下的二次式');
  const [a, b, c] = f as [number, number, number];
  const disc = b * b - 4 * a * c;
  const degree = disc >= 0 && Number.isInteger(Math.sqrt(disc)) ? 1 : 2;
  check(near1over(splitDensity([3, -4, 0, 0, 1], 3, 6000), degree), 'p1：素数的比例');
  return degree;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

/** 不分解：最小的 k，使 f 整除 (x^(5^k) − x)⁵，也就是 5^k 个元素的域里有 f 的全部根。五次以内的多项式，重数不超过 5。 */
function frobeniusDegree(f: Poly, p: number): number {
  const rem = (g: Poly): Poly => divP(g, f, p)[1];
  const pth = (g: Poly): Poly => {
    let r: Poly = [1];
    for (let i = 0; i < p; i++) r = rem(mulP(r, g, p));
    return r;
  };
  let power = rem([0, 1]);
  for (let k = 1; k <= 120; k++) {
    power = pth(power);
    const size = Math.max(power.length, 2);
    const minusX = trim(Array.from({ length: size }, (_, i) => mod((power[i] ?? 0) - (i === 1 ? 1 : 0), p)));
    if (pth(minusX).length === 0) return k;
  }
  throw new Error('p2：没有找到 k');
}

function overFive(): number[] {
  return [[2, 0, 0, 0, 0, 1], [2, -1, 0, 0, 0, 1]].map((raw) => {
    const f = raw.map((c) => mod(c, 5));
    const product = factorP(f, 5).reduce<Poly>((h, g) => mulP(h, g, 5), [1]);
    check(product.join() === f.join(), 'p2：因式乘回去');
    const degree = splitDegreeP(f, 5);
    check(frobeniusDegree(f, 5) === degree, 'p2：两种算法');
    return degree;
  });
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

function eighthRoots(): number[] {
  // a = 2：√2 = r⁴，ζ₈ = (1 + i)/√2 = r⁴(1 + i)/2。Q(r) 是实数域的子域，i 不在里面，所以这个 16 维的代数是域
  const A = pureAlgebra([[8, 2], [2, -1]]);
  const zetaA = A.add(A.mono([4, 0], q(1, 2)), A.mono([4, 1], q(1, 2)));
  const two = algebraRank([A.mono([1, 0]), zetaA], A.mul, A.mono([0, 0]));
  // a = 3：Q(⁸√3) 里二次的子域只有 Q(√3)，√2 不在里面，所以这个 32 维的代数也是域
  const B = pureAlgebra([[8, 3], [2, 2], [2, -1]]);
  const zetaB = B.add(B.mono([0, 1, 0], q(1, 2)), B.mono([0, 1, 1], q(1, 2)));
  const three = algebraRank([B.mono([1, 0, 0]), zetaB], B.mul, B.mono([0, 0, 0]));
  check(sameVec(A.mul(zetaA, zetaA), A.mono([0, 1])) && sameVec(B.mul(zetaB, zetaB), B.mono([0, 0, 1])), 'p3：ζ₈² = i');
  const primes = primesUpTo(2_000_000).filter((p) => p > 3);
  for (const [a, n] of [[2, two], [3, three]] as const) {
    const hits = primes.filter((p) => p % 8 === 1 && powMod(a, (p - 1) / 8, p) === 1).length;
    check(Math.abs((hits / primes.length) * n - 1) < 0.05, `p3：x⁸ − ${a} 素数的比例`);
  }
  return [two, three];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** Q[s]/(s⁶ − 7s⁴ + 14s² − 7)，整数坐标。 */
const heptMul = (x: number[], y: number[]): number[] => {
  const z = Array.from({ length: 11 }, () => 0);
  x.forEach((a, i) => y.forEach((b, j) => (z[i + j] = (z[i + j] as number) + a * b)));
  for (let k = 10; k >= 6; k--) {
    const c = z[k] as number;
    z[k] = 0;
    z[k - 2] = (z[k - 2] as number) + 7 * c;
    z[k - 4] = (z[k - 4] as number) - 14 * c;
    z[k - 6] = (z[k - 6] as number) + 7 * c;
  }
  return z.slice(0, 6);
};
function satisfiesHept(v: number[]): boolean {
  const v2 = heptMul(v, v);
  const v4 = heptMul(v2, v2);
  const v6 = heptMul(v4, v2);
  return v6.every((c, i) => c - 7 * (v4[i] as number) + 14 * (v2[i] as number) - (i === 0 ? 7 : 0) === 0);
}
const chord = (k: number, n = 7): number => 2 * Math.sin((Math.PI * k) / n);

function heptagon(): number[] {
  const s = chord(1);
  const target = chord(2);
  const found: number[][] = [];
  for (let a = -40; a <= 40; a++)
    for (let b = -40; b <= 40; b++) {
      const c = Math.round((target - a * s ** 5 - b * s ** 3) / s);
      if (Math.abs(c) > 200 || !near(a * s ** 5 + b * s ** 3 + c * s, target)) continue;
      if (satisfiesHept([0, c, 0, b, 0, a])) found.push([a, b, c]);
    }
  check(found.length === 1, `p4：找到 ${found.length} 组`);
  // 题面给的长对角线
  check(near(3 * s - s ** 3, chord(3)) && satisfiesHept([0, 3, 0, -1, 0, 0]), 'p4：长对角线');
  return found[0] as number[];
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

type IntPoly = number[];
const mulZ = (f: IntPoly, g: IntPoly): IntPoly => {
  const h: IntPoly = Array.from({ length: f.length + g.length - 1 }, () => 0);
  f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = (h[i + j] as number) + a * b)));
  return h;
};
const addZ = (f: IntPoly, g: IntPoly, c = 1): IntPoly => {
  const h = Array.from({ length: Math.max(f.length, g.length) }, (_, i) => (f[i] ?? 0) + c * (g[i] ?? 0));
  while (h.length && h[h.length - 1] === 0) h.pop();
  return h;
};
const sameZ = (f: IntPoly, g: IntPoly): boolean => addZ(f, g, -1).length === 0;
const evalZ = (f: IntPoly, x: number): number => f.reduceRight((acc, c) => acc * x + c, 0);
const derivative = (f: IntPoly): IntPoly => f.slice(1).map((c, i) => c * (i + 1));

/** Z[α]/(α³ − 3α + 1)，坐标是 1、α、α²。 */
const cubicMul = (x: number[], y: number[]): number[] => {
  const z = mulZ(x, y);
  for (let k = z.length - 1; k >= 3; k--) {
    const c = z[k] as number;
    z[k] = 0;
    z[k - 2] = (z[k - 2] as number) + 3 * c;
    z[k - 3] = (z[k - 3] as number) - c;
  }
  return z.slice(0, 3);
};

function checkLesson(): void {
  // Z_3 上的 x² + 1：没有根，不可约，分裂域是 2 次、9 个元素
  check(factorP([1, 0, 1], 3).length === 1 && splitDegreeP([1, 0, 1], 3) === 2, 'Z_3 上的 x² + 1');
  check([0, 1, 2].map((x) => (x * x + 1) % 3).join() === '1,2,2', 'Z_3 上的值');

  // Q(√3) 里没有 √2：2 = a² + 3b²、ab = 0 没有有理数解，等于说 2 和 2/3 都不是平方数
  check([2, 6].every((n) => !Number.isInteger(Math.sqrt(n))), '搬不过去');

  // 例 1（2）：判别式、三个根，全在 Z[α] 里算。两根之差就是 root
  const root = [-4, 1, 2];
  check(sameZ(addZ([-2, 0, 1], [2, -1, -1], -1), root), '例 1：两根之差');
  check(sameZ(cubicMul(root, root), [12, 0, -3]), '例 1：12 − 3α² 是平方');
  for (const beta of [[0, 1, 0], [-2, 0, 1], [2, -1, -1]]) {
    const cube = cubicMul(cubicMul(beta, beta), beta);
    check(sameZ(addZ(addZ(cube, beta, -3), [1]), []), '例 1：三个根');
  }
  const cosines = [40, 80, 160].map((d) => 2 * Math.cos((d * Math.PI) / 180));
  check(cosines.map((x) => x.toFixed(3)).join() === '1.532,0.347,-1.879', '例 1：小数');
  check(cosines.every((x, i) => near(x * x - 2, cosines[(i + 1) % 3] as number)), '例 1：转一圈');

  // 讲解和两道例题里的次数，用素数的比例核
  check(near1over(splitDensity([-2, 0, 0, 1], 3, 6000), 6), 'x³ − 2');
  check(near1over(splitDensity([1, -3, 0, 1], 3, 6000), 3), 'x³ − 3x + 1');
  check(near1over(splitDensity([-1, 0, 0, 0, 0, 0, 1], 6, 6000), 2), 'x⁶ − 1');
  check(near1over(splitDensity([-2, 0, 0, 0, 0, 0, 1], 6, 12000), 12), 'x⁶ − 2');

  // x⁵ − x − 1：5f − xf' = −4x − 5，f'(−5/4) 不是 0
  const quintic = [-1, -1, 0, 0, 0, 1];
  const slope = derivative(quintic);
  check(sameZ(addZ(quintic.map((c) => 5 * c), mulZ([0, 1], slope), -1), [-5, -4]), 'x⁵ − x − 1');
  check(near(evalZ(slope, -1.25), 3125 / 256 - 1), 'x⁵ − x − 1 的导数');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p1 解答；p2 解答里的 20、代 0 到 4 都得 2、α + 1 也是根
  check(sameZ(mulZ(mulZ([-1, 1], [-1, 1]), [3, 2, 1]), [3, -4, 0, 0, 1]), 'p1：因式');
  const fifth = primesUpTo(1_000_000);
  const hits = fifth.filter((p) => p % 5 === 1 && powMod(3, (p - 1) / 5, p) === 1).length;
  check(near1over(hits / fifth.length, 20), 'p2：20');
  check([0, 1, 2, 3, 4].every((x) => mod(x ** 5 - x - 3, 5) === 2), 'p2：没有根');
  const shifted = [1, 5, 10, 10, 5, 1].map((c, k) => c - (k <= 1 ? 1 : 0) - (k === 0 ? 3 : 0));
  check(shifted.map((c) => mod(c, 5)).join() === '2,4,0,0,0,1', 'p2：α + 1');
  // 题面：两个多项式的实根各只有一个。x⁵ − 3 递增；x⁵ − x − 3 的极大值在 x = −5^(−1/4)，是负的
  const top = -(5 ** -0.25);
  check(near(5 * top ** 4, 1) && top ** 5 - top - 3 < 0, 'p2：x⁵ − x − 3 的实根');
  for (const f of [[-3, 0, 0, 0, 0, 1], [-3, -1, 0, 0, 0, 1]]) {
    let changes = 0;
    for (let k = -4000; k < 4000; k++) if (evalZ(f, k / 1000) < 0 !== evalZ(f, (k + 1) / 1000) < 0) changes++;
    check(changes === 1, 'p2：实根个数');
  }

  // p5：12 = [Q(∛2, √5, ω) : Q]；48 不整除 120，12、30 整除；可约的四次多项式也能到 4 次
  const twelve = mulZ([-2, 0, 0, 1], [-5, 0, 1]);
  check(near1over(splitDensity(twelve, 5, 12000), 12), 'p5：12');
  check(120 % 12 === 0 && 120 % 48 !== 0 && 120 % 30 === 0, 'p5：整除');
  check(near1over(splitDensity(mulZ([-2, 0, 1], [-3, 0, 1]), 4, 6000), 4), 'p5：反例');

  // p6：两个等差数列，按降幂乘
  const hudde = (f: IntPoly, a: number, d: number): IntPoly => {
    const n = f.length - 1;
    return addZ(f.map((c, k) => c * (a + d * (n - k))), []);
  };
  const cubic = [16, -12, 0, 1];
  check(sameZ(cubic, mulZ(mulZ([-2, 1], [-2, 1]), [4, 1])), 'p6：因式');
  check(sameZ(hudde(cubic, 3, -1), [0, -12, 0, 3]) && sameZ(hudde(cubic, 0, 1), [48, -24]), 'p6：两次相乘');
  check(sameZ(hudde(cubic, 2, -1), [-16, 0, 0, 2]), 'p6：乘 2、1、0、−1');
  check([0, 2, -2].every((x) => evalZ([0, -12, 0, 3], x) === 0), 'p6：三个根');
  // 第（4）问：x³ + px + q 有重根，当且仅当 4p³ + 27q² = 0。逐个 p、q，拿 f' 的根 x = ±√(−p/3) 代回去看
  for (let p = -30; p <= 30; p++)
    for (let c = -120; c <= 120; c++) {
      if (p === 0) continue;
      const a = Math.sqrt(Math.abs(p) / 3);
      const repeated = p < 0 && [a, -a].some((x) => near(x ** 3 + p * x + c, 0, 1e-9));
      check(repeated === (4 * p ** 3 + 27 * c * c === 0), `p6：判别 ${p}, ${c}`);
      const r = (-3 * c) / (2 * p);
      check(near(r ** 3 + p * r + c, (-c * (4 * p ** 3 + 27 * c * c)) / (8 * p ** 3), 1e-6), 'p6：代回去');
    }
  // 边界：f = x³ 乘 0、1、2、3，新方程整个是 0，不能说 0 是它的二重根
  check(hudde([0, 0, 0, 1], 0, 1).length === 0, 'p6：零多项式');
  // 单根 0 总混进去，别的单根只在公差是 0 时混进去；(x − 1)³ 整除 f 时 (x − 1)² 整除新的多项式
  for (const [a, d] of [[0, 1], [5, -2], [1, 3], [4, 0]] as const) {
    check(evalZ(hudde([0, -2, -1, 1], a, d), 0) === 0, 'p6：单根 0');
    check((evalZ(hudde(cubic, a, d), -4) === 0) === (d === 0), 'p6：单根 −4');
    const g = hudde(mulZ(mulZ([-1, 1], [1, -2, 1]), [-3, 1]), a, d);
    check(evalZ(g, 1) === 0 && evalZ(derivative(g), 1) === 0, 'p6：三重根');
  }

  // p7：辗转相除、因式；(x² − 2)² 的形式导数
  const g7 = [2, 3, 2, 1];
  check(sameZ(addZ([4, 0, 3, 0, 1], mulZ([-2, 1], g7), -1), [8, 4, 4]), 'p7：第一步');
  check(sameZ(mulZ([1, 1], [2, 1, 1]), g7) && sameZ(mulZ([2, 1, 1], [2, -1, 1]), [4, 0, 3, 0, 1]), 'p7：因式');
  check(sameZ(mulZ(g7, [2, -1, 1]), mulZ([1, 1], [4, 0, 3, 0, 1])), 'p7：乘积是 (α + 1)f(α)');
  check(sameZ(derivative([4, 0, -4, 0, 1]), mulZ([0, 4], [-2, 0, 1])), 'p7：导数');

  // p4、p8：三条弦；3t − t³ = s；y 的三次方程没有有理根；五边形
  const [s, t, u] = [chord(1), chord(2), chord(3)];
  check([s, t, u].map((x) => x.toFixed(4)).join() === '0.8678,1.5637,1.9499', 'p4：小数');
  check([s, t, u].map((x) => x.toFixed(1)).join() === '0.9,1.6,1.9' && near(3 * t - t ** 3, s), 'p8：去处');
  check([1, -1, 7, -7].every((y) => evalZ([-7, 14, -7, 1], y) !== 0), 'p8：有理根');
  check([chord(1, 5), chord(2, 5)].every((x) => near(evalZ([5, 0, -5, 0, 1], x), 0)), 'p8：五边形');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.splitting-fields',
  notes: {
    p1: '综合除法除掉有理根，看余下二次式的判别式；另数模 p 完全拆开的素数的比例。',
    p2: '在 Z_5[x] 里试除到底，取因式次数的最小公倍数；另反复取五次方，求最小的 k，使 5^k 个元素的域里有全部的根。',
    p3: '在带 r、√2、i 的代数里反复相乘求秩；另数到两百万以内的素数的比例。',
    p4: '逐个试整数系数，再在 Q[s]/(s⁶ − 7s⁴ + 14s² − 7) 里准确代回方程。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'number', value: girard() },
      p2: { type: 'tuple', value: overFive() },
      p3: { type: 'tuple', value: eighthRoots() },
      p4: { type: 'tuple', value: heptagon() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
