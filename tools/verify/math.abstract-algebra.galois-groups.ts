// 独立验算 math.abstract-algebra.galois-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.galois-groups.ts
//
// p1 在 720 种排法里，逐个试第一行：每一行（错开若干位）都是 Q[ζ₇] 的换法，并且开头是 ζ、ζ³ 的恰有一种；另用「每次乘 3」算一遍。
// p2 在 Q[t]/(t⁴ − 20t² + 90) 里，四个根都写成 t 的多项式；把 t 换成另一个根，准确算出其余的根去了哪里。
// p3 数保住已知关系的换法；另数素数：六次多项式模 p 完全拆开的素数所占的比例是 1/|群|。
// p4 在 Z[√2, √3, √7][x] 里准确乘开八个一次因式，读常数项；另照海伦四个因子之积的平方算一遍。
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
// 首一整系数多项式给出的环 Q[t]/(m)：系数从低到高。只用到整数和分母是 3 的分数，比较时留 1e-9
// ---------------------------------------------------------------------------

type Poly = number[];
function quotientRing(m: Poly) {
  const n = m.length - 1;
  const norm = (f: Poly): Poly => {
    const r = Array.from({ length: Math.max(n, f.length) }, (_, i) => f[i] ?? 0);
    for (let k = r.length - 1; k >= n; k--) {
      const c = r[k] as number;
      for (let j = 0; j <= n; j++) r[k - n + j] = (r[k - n + j] as number) - c * (m[j] as number);
    }
    return r.slice(0, n);
  };
  const mul = (f: Poly, g: Poly): Poly => {
    const h: Poly = Array.from({ length: f.length + g.length - 1 }, () => 0);
    f.forEach((a, i) => g.forEach((b, j) => (h[i + j] = (h[i + j] as number) + a * b)));
    return norm(h);
  };
  const add = (f: Poly, g: Poly): Poly => norm(f).map((a, i) => a + (norm(g)[i] as number));
  /** 把 f 里的 t 换成 g。 */
  const substitute = (f: Poly, g: Poly): Poly =>
    f.reduceRight<Poly>((acc, c) => add(mul(acc, g), [c]), norm([0]));
  const same = (f: Poly, g: Poly): boolean => norm(f).every((a, i) => near(a, norm(g)[i] as number));
  return { norm, mul, add, substitute, same };
}

const permutations = (n: number): number[][] =>
  n === 0
    ? [[]]
    : permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, k) => [...p.slice(0, k), n - 1, ...p.slice(k)]));

// ---------------------------------------------------------------------------
// 数素数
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
const rootsMod = (f: Poly, p: number): number => {
  let roots = 0;
  for (let x = 0; x < p; x++) {
    let v = 0;
    for (let k = f.length - 1; k >= 0; k--) v = mod(v * x + mod(f[k] as number, p), p);
    if (v === 0) roots++;
  }
  return roots;
};
/** 恰好有 count 个根的素数所占的比例（跳过 50 以内的）。 */
function rootDensity(f: Poly, count: number, limit: number): number {
  const primes = primesUpTo(limit).filter((p) => p > 50);
  return primes.filter((p) => rootsMod(f, p) === count).length / primes.length;
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

function firstRow(): number[] {
  const R = quotientRing([1, 1, 1, 1, 1, 1, 1]);
  const power = (k: number): Poly => R.norm([...Array.from({ length: k }, () => 0), 1]);
  // 六个换法：ζ 换成 ζ^k，准确算出 ζ^e 去了哪里
  const genuine = [1, 2, 3, 4, 5, 6].map((k) =>
    [1, 2, 3, 4, 5, 6].map((e) => {
      const to = R.substitute(power(e), power(k));
      return [1, 2, 3, 4, 5, 6].findIndex((g) => R.same(to, power(g))) + 1;
    }).join(),
  );
  // 一行 row 当第一行：错开 s 位，把 row[j] 换成 row[j + s]，写成「1 到 6 各换成谁」
  const shifted = (row: number[], s: number): string =>
    [1, 2, 3, 4, 5, 6].map((e) => row[(row.indexOf(e) + s) % 6]).join();
  const good = permutations(6)
    .map((p) => p.map((x) => x + 1))
    .filter((row) => row[0] === 1 && [0, 1, 2, 3, 4, 5].every((s) => genuine.includes(shifted(row, s))));
  // 合格的第一行只有两种（乘 3、乘 5），圆周次序和 1、2 开头的都不行
  check(good.map((r) => r.join()).sort().join('|') === '1,3,2,6,4,5|1,5,4,6,2,3', 'p1：合格的第一行');
  const byCubes = [1];
  while (byCubes.length < 6) byCubes.push(mod(3 * (byCubes[byCubes.length - 1] as number), 7));
  const rows = good.filter((row) => row[1] === 3);
  check(rows.length === 1 && (rows[0] as number[]).join() === byCubes.join(), 'p1：两种算法一致');
  return (rows[0] as number[]).slice(2);
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function numberedRoots(): number[] {
  // t 是 4 号根 √(10 + √10)，√10 = t² − 10。3 号根 3√10/t：由 t⁴ − 20t² + 90 = 0，90/t = 20t − t³，
  // 所以 3 号根 = √10·(20t − t³)/30
  const m = [90, 0, -20, 0, 1];
  const R = quotientRing(m);
  const t: Poly = [0, 1, 0, 0];
  const r3 = R.mul([-10, 0, 1], [0, 20, 0, -1]).map((c) => c / 30);
  const neg = (f: Poly): Poly => f.map((c) => -c);
  const roots = [neg(t), neg(r3), r3, t];
  // 四个都真是根，大小次序对
  check(roots.every((r) => R.same(R.substitute(m, r), [0])), 'p2：都是根');
  const at = Math.sqrt(10 + Math.sqrt(10));
  const values = roots.map((r) => r.reduceRight((acc, c) => acc * at + c, 0));
  check(values.map((v) => v.toFixed(2)).join() === '-3.63,-2.61,2.61,3.63', 'p2：小数');
  const image = [0, 1, 2].map((i) => {
    const to = R.substitute(roots[i] as Poly, r3);
    return roots.findIndex((r) => R.same(r, to)) + 1;
  });
  check(R.same(R.mul(t, r3), [-30, 0, 3, 0]), 'p2：3 号乘 4 号 = 3√10');
  return image;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

function threePairs(): number[] {
  const s3 = permutations(3);
  const at = (p: number[], i: number): number => p[i] as number;
  const pairs = s3.flatMap((a) => s3.map((b) => [a, b] as const));
  const counts = [
    // x³ − 3：两组根的公比 ω 由两边共用
    pairs.filter(([a, b]) => mod(at(a, 1) - at(a, 0), 3) === mod(at(b, 1) - at(b, 0), 3)).length,
    // x³ − 4：∛4·ω^(2i) 是 ∛2·ω^i 的平方，左边一定，右边就定了
    pairs.filter(([a, b]) => [0, 1, 2].every((i) => at(b, mod(2 * i, 3)) === mod(2 * at(a, i), 3))).length,
    // x³ − 3x + 1：后一个根是前一个的平方减 2，只能转
    pairs.filter(([, b]) => [0, 1, 2].every((i) => at(b, (i + 1) % 3) === (at(b, i) + 1) % 3)).length,
  ];
  // 这样数出来的是上界；准不准由素数的比例定
  const sextics = [[6, 0, 0, -5, 0, 0, 1], [8, 0, 0, -6, 0, 0, 1], [-2, 6, 0, -1, -3, 0, 1]];
  sextics.forEach((f, i) => {
    const density = rootDensity(f, 6, 14000);
    check(Math.abs(density * (counts[i] as number) - 1) < 0.15, `p3：第 ${i + 1} 个，比例 ${density}`);
  });
  return counts;
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** Z[√2, √3, √7]：坐标按下标的二进位对应 √2、√3、√7 的乘积。 */
const squares = [2, 3, 7];
const surdMul = (x: number[], y: number[]): number[] => {
  const z = Array.from({ length: 8 }, () => 0);
  x.forEach((a, i) =>
    y.forEach((b, j) => {
      const c = squares.reduce((acc, s, k) => ((i & j) >> k) & 1 ? acc * s : acc, a * b);
      z[i ^ j] = (z[i ^ j] as number) + c;
    }),
  );
  return z;
};
function constantTerm(): number {
  const zero = Array.from({ length: 8 }, () => 0);
  const side = (sa: number, sb: number, sc: number): number[] => [0, sa, sb, 0, sc, 0, 0, 0];
  const signs = [1, -1].flatMap((a) => [1, -1].flatMap((b) => [1, -1].map((c) => side(a, b, c))));
  // 八个根互不相同
  const value = (x: number[]): number => (x[1] as number) * Math.sqrt(2) + (x[2] as number) * Math.sqrt(3) + (x[4] as number) * Math.sqrt(7);
  const sorted = signs.map(value).sort((x, y) => x - y);
  check(sorted.every((v, i) => i === 0 || v - (sorted[i - 1] as number) > 0.1), 'p4：八个根互不相同');
  // 乘开 ∏(x − 根)，系数是 Z[√2, √3, √7] 的元素
  const product = signs.reduce<number[][]>((poly, root) => {
    const next = Array.from({ length: poly.length + 1 }, () => [...zero]);
    poly.forEach((c, k) => {
      const low = surdMul(c, root);
      c.forEach((v, i) => ((next[k + 1] as number[])[i] = ((next[k + 1] as number[])[i] as number) + v));
      low.forEach((v, i) => ((next[k] as number[])[i] = ((next[k] as number[])[i] as number) - v));
    });
    return next;
  }, [[1, 0, 0, 0, 0, 0, 0, 0]]);
  check(product.every((c) => c.slice(1).every((v) => v === 0)), 'p4：系数都是有理数');
  const f = product.map((c) => c[0] as number);
  // 分裂域是 8 次的：模 p 完全拆开的素数占 1/8，所以八个根都在一个 8 次的域里
  check(orderIs(f, 8, 14000), 'p4：八次');
  // 海伦的四个因子
  const heron = [side(1, 1, 1), side(-1, 1, 1), side(1, -1, 1), side(1, 1, -1)].reduce(surdMul);
  check(heron.slice(1).every((c) => c === 0) && heron[0] === 20, 'p4：16S² = 20');
  check([side(1, 1, 1), side(-1, 1, 1), side(1, -1, 1), side(1, 1, -1)].map((x) => value(x).toFixed(2)).join() === '5.79,2.96,2.33,0.50', 'p4：四个因子');
  check((heron[0] as number) ** 2 === f[0], 'p4：两种算法一致');
  return f[0] as number;
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

type C = [number, number];
const cAdd = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const cMul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const cScale = (x: C, k: number): C => [x[0] * k, x[1] * k];
const cNear = (x: C, y: C): boolean => near(x[0], y[0], 1e-8) && near(x[1], y[1], 1e-8);
const turn = (k: number, n: number): C => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)];

/** 群的阶用素数核：没有重根的多项式，全部根都在 Z_p 里的素数占 1/阶。 */
const orderIs = (f: Poly, order: number, limit = 9000): boolean =>
  Math.abs(rootDensity(f, f.length - 1, limit) * order - 1) < 0.15;

function checkLesson(): void {
  // 开头的四条等式；24 种换法里保住「对面相加得 0」的恰有 8 种，和自同构给出的 8 种是同一批
  const alpha = 2 ** 0.25;
  const r = [0, 1, 2, 3].map((k) => cScale(turn(k, 4), alpha));
  const at = (k: number): C => r[k] as C;
  const relations = [
    (p: number[]): boolean => cNear(cAdd(at(p[0] as number), at(p[2] as number)), [0, 0]),
    (p: number[]): boolean => cNear(cMul(at(p[1] as number), at(p[1] as number)), cMul(at(p[0] as number), at(p[2] as number))),
    (p: number[]): boolean => cNear(cMul(at(p[0] as number), at(p[1] as number)), cMul(at(p[2] as number), at(p[3] as number))),
  ];
  check([[0, 1, 2, 3], [2, 1, 0, 3]].every((p) => relations.every((ok) => ok(p))), '开头：对调 r₁ 和 r₃');
  check(!(relations[0] as (p: number[]) => boolean)([1, 0, 2, 3]), '开头：对调 r₁ 和 r₂');
  const kept = permutations(4).filter((p) => (relations[0] as (q: number[]) => boolean)(p)).map((p) => p.join());
  const genuine = [0, 1, 2, 3].flatMap((k) => [1, -1].map((s) => [0, 1, 2, 3].map((j) => mod(k + s * j, 4)).join()));
  check(kept.length === 8 && [...kept].sort().join('|') === [...genuine].sort().join('|'), '例 1：8 种');

  // 各个群的阶
  check(orderIs([-2, 0, 0, 0, 1], 8), 'x⁴ − 2');
  check(orderIs([-2, 0, 0, 1], 6) && orderIs([1, -3, 0, 1], 3), '两个三次');
  check(orderIs([6, 0, -5, 0, 1], 4), '(x² − 2)(x² − 3)');
  check(orderIs([1, 1, 1, 1, 1, 1, 1], 6), '7 次单位根');

  // 例 2：在 Z[α]/(α³ − 3α + 1) 里准确算
  const R = quotientRing([1, -3, 0, 1]);
  const next = (f: Poly): Poly => R.add(R.mul(f, f), [-2]);
  const roots = [[0, 1, 0], next([0, 1, 0]), next(next([0, 1, 0]))] as [Poly, Poly, Poly];
  check(R.same(next(roots[2]), roots[0]), '例 2：转一圈');
  const cyclic = permutations(3).filter((p) =>
    [0, 1, 2].every((i) => R.same(next(roots[p[i] as number] as Poly), roots[p[(i + 1) % 3] as number] as Poly)));
  check(cyclic.length === 3, '例 2：对调都露馅');

  // x⁴ + px² + qx + r，p = −7、q = −3、r = 1：判别式、三次预解式模 2、两个因数 4 和 3 都整除阶
  const [p, q, s] = [-7, -3, 1];
  const disc = 16 * p ** 4 * s - 4 * p ** 3 * q ** 2 - 128 * p ** 2 * s ** 2 + 144 * p * q ** 2 * s - 27 * q ** 4 + 256 * s ** 3;
  check(disc === 33489 && disc === 183 ** 2, '判别式');
  check([-p, -4 * s, 4 * p * s - q * q].join() === '7,-4,-37', '三次预解式');
  check([0, 1].every((y) => mod(y ** 3 + 7 * y * y - 4 * y - 37, 2) === 1), '预解式模 2 没有根');
  check(orderIs([1, -3, -7, 0, 1], 12, 14000), 'A₄');
  // 模 p 没有不可约的：没有根时，四次式模 p 拆成 2 + 2（有一个二次因式）
  for (const prime of primesUpTo(60)) {
    const f = [1, -3, -7, 0, 1].map((c) => mod(c, prime));
    let splits = rootsMod(f, prime) > 0;
    for (let a = 0; a < prime && !splits; a++)
      for (let b = 0; b < prime && !splits; b++) {
        // (x² + ax + b)(x² − ax + c)：c = p + a² − b，a(c − b) = q，bc = r
        const c = mod(p + a * a - b, prime);
        splits = mod(a * (c - b) - q, prime) === 0 && mod(b * c - s, prime) === 0;
      }
    check(splits, `模 ${prime} 拆得开`);
  }
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p1 解答：从 ζ、ζ² 开头，每次平方，三步就回头
  check([1, 2, 4].every((e, i, row) => mod(2 * e, 7) === row[(i + 1) % 3]), 'p1：乘 2 走不遍');

  // p3 解答：36 种里坏掉的 18 种，都是一边奇一边偶
  const parity = (a: number[]): number => a.reduce((n, x, i) => n + a.slice(i + 1).filter((y) => y < x).length, 0) % 2;
  const s3 = permutations(3);
  const broken = s3.flatMap((a) => s3.map((b) => parity(a) !== parity(b))).filter(Boolean).length;
  check(broken === 18, 'p3：露馅的一半');

  // p4 解答：S² = 5/4，照秦九韶的次序也算一遍
  const [a2, b2, c2] = [2, 3, 7];
  check((a2 * c2 - ((a2 + c2 - b2) / 2) ** 2) / 4 === 5 / 4 && 20 / 16 === 5 / 4, 'p4：面积');

  // p6（1）：四个自同构写成四个根的置换
  const rootsOf = (list: [number, number][]): string[] =>
    [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([s, t]) =>
      list.map(([x, y]) => list.findIndex(([u, v]) => u === x * (s as number) && v === y * (t as number)) + 1).join(''));
  check(rootsOf([[1, 0], [-1, 0], [0, 1], [0, -1]]).join() === '1234,2134,1243,2143', 'p6：左边');
  check(rootsOf([[1, 1], [-1, -1], [1, -1], [-1, 1]]).join() === '1234,4321,3412,2143', 'p6：右边');
  check(orderIs([1, 0, -10, 0, 1], 4), 'p6：x⁴ − 10x² + 1');

  // p6：参考解答里的例子；四次的四种阶
  check(orderIs([0, -2, 6, 1, -5, 0, 1], 6, 14000), 'p6：例子');
  check([[1, 0, 0, 0, 1], [-2, 0, 0, 0, 1], [1, -3, -7, 0, 1], [2, -4, 0, 0, 1]].every((f, i) =>
    orderIs(f, [4, 8, 12, 24][i] as number, 14000)), 'p6：4、8、12、24');
  check([4, 8, 12, 16, 20, 24].filter((n) => 24 % n === 0).join() === '4,8,12,24', 'p6：整除');

  // p7：V = a − b
  const w = turn(1, 3);
  const a: C = [2 ** (1 / 3), 0];
  const [b, c] = [cMul(a, w), cMul(a, cMul(w, w))];
  const root = [a, b, c];
  const V = cAdd(a, cScale(b, -1));
  const power = (x: C, n: number): C => Array.from({ length: n }).reduce<C>((acc) => cMul(acc, x), [1, 0]);
  check(cNear(power(V, 6), [-108, 0]) && cNear(power(V, 3), [0, -6 * Math.sqrt(3)]), 'p7：V⁶');
  const row = (v: C): string => {
    const v4 = power(v, 4);
    return [cAdd(cScale(v, 1 / 2), cScale(v4, -1 / 36)), cAdd(cScale(v, -1 / 2), cScale(v4, -1 / 36)), cScale(v4, 1 / 18)]
      .map((x) => 'abc'[root.findIndex((y) => cNear(x, y))])
      .join('');
  };
  const w2 = cMul(w, w);
  const factors: C[] = [[1, 0], [-1, 0], w, w2, cScale(w, -1), cScale(w2, -1)];
  check(factors.map((k) => row(cMul(k, V))).join() === 'abc,bac,bca,cab,cba,acb', 'p7：六行');
  check(cNear(cAdd(a, cScale(b, 2)), cMul(w, V)), 'p7：a + 2b = ωV');
  const minusC = cAdd(a, b);
  check(cNear(power(minusC, 3), [-2, 0]), 'p7：a + b 是 x³ + 2 的根');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.galois-groups',
  notes: {
    p1: '在全部排法里找每次错开都合格的第一行；另用每次乘 3 算一遍。',
    p2: '四个根写成 t 的多项式，t 换成 3 号根，准确算出其余的去处。',
    p3: '数保住已知关系的换法；另数模 p 完全拆开的素数的比例。',
    p4: '在 Z[√2, √3, √7][x] 里准确乘开八个一次因式；另算海伦四个因子之积的平方。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'tuple', value: firstRow() },
      p2: { type: 'tuple', value: numberedRoots() },
      p3: { type: 'tuple', value: threePairs() },
      p4: { type: 'number', value: constantTerm() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
