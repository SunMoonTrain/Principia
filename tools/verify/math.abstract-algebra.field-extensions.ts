// 独立验算 math.abstract-algebra.field-extensions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.field-extensions.ts
//
// p1 两组根号各算一遍：在 1、√2、√3、√5、√6、√10、√15、√30 上写坐标，三个根号反复相乘，求张成的空间在 Q 上的秩；
//    另数一个生成元（三个根号乘以 1、2、3 再相加）在 √2、√3、√5 各自变号之下取几个不同的值。
// p2 在 Q[t]/(t³ − 3) 里代 t，比 1、t、t² 前的系数；另用 (x³ − 3)(x − c) 的展开，由 x³ 前的 −7 定出 c。
// p3 整数 a、b、c 从 −60 到 60 逐个试近似值，合格的再在 Q[s]/(s³ − 28) 里准确地平方一遍，只许剩一组。
// p4 n 是角的阶（θ = 360°·k/n）。第一种算法：看 k ≡ ±1 (mod n)、与 4n 互质的自同构动不动 sinθ。
//    第二种算法：找整数 m 使 cos(mθ) = sinθ，找到就是 cosθ 的整系数多项式；找不到的，比 cosθ、sinθ 的次数。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const gcdInt = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcdInt(b, a % b));

// 有理数，用 BigInt 存成最简分数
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
const sameQ = (x: Q, y: Q): boolean => x[0] === y[0] && x[1] === y[1];
const toNumber = (x: Q): number => Number(x[0]) / Number(x[1]);

type Vec = Q[];
const ints = (...a: number[]): Vec => a.map((x) => q(x));
const sameVec = (x: Vec, y: Vec): boolean => x.length === y.length && x.every((a, i) => sameQ(a, y[i] as Q));
const addVec = (x: Vec, y: Vec, c: Q = q(1)): Vec => x.map((a, i) => addQ(a, mulQ(c, y[i] as Q)));

function rank(rows: Vec[]): number {
  const m = rows.map((r) => r.slice());
  let r = 0;
  const width = m[0]?.length ?? 0;
  for (let c = 0; c < width && r < m.length; c++) {
    const p = m.findIndex((row, i) => i >= r && !isZero(row[c] as Q));
    if (p < 0) continue;
    [m[r], m[p]] = [m[p] as Vec, m[r] as Vec];
    const pivot = m[r] as Vec;
    for (let i = r + 1; i < m.length; i++) {
      const row = m[i] as Vec;
      m[i] = addVec(row, pivot, negQ(divQ(row[c] as Q, pivot[c] as Q)));
    }
    r++;
  }
  return r;
}

/** Q[t]/(t^n − c) 里的乘法，坐标是 1、t、…、t^{n−1} 前的系数。 */
const pureMul =
  (n: number, c: number) =>
  (x: Vec, y: Vec): Vec => {
    const z: Vec = Array.from({ length: n }, () => q(0));
    x.forEach((a, i) =>
      y.forEach((b, j) => {
        const k = (i + j) % n;
        z[k] = addQ(z[k] as Q, mulQ(mulQ(a, b), q(i + j >= n ? c : 1)));
      }),
    );
    return z;
  };

/** Q(√p₁, …, √p_r) 里的乘法，第 k 个坐标对应 k 的二进制位选中的那几个 √p 的积。 */
const rootMul =
  (primes: number[]) =>
  (x: Vec, y: Vec): Vec => {
    const z: Vec = x.map(() => q(0));
    x.forEach((a, i) =>
      y.forEach((b, j) => {
        const shared = primes.reduce((s, p, bit) => (i & j & (1 << bit) ? s * p : s), 1);
        z[i ^ j] = addQ(z[i ^ j] as Q, mulQ(mulQ(a, b), q(shared)));
      }),
    );
    return z;
  };

/** 由几个元素乘出来的全部积张成的空间的维数。 */
function algebraRank(generators: Vec[], mul: (x: Vec, y: Vec) => Vec, one: Vec): number {
  let span = [one];
  for (;;) {
    const next = [...span, ...span.flatMap((v) => generators.map((g) => mul(v, g)))];
    const kept: Vec[] = [];
    for (const v of next) if (rank([...kept, v]) > kept.length) kept.push(v);
    if (kept.length === span.length) return kept.length;
    span = kept;
  }
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 三个根号写成 [位, 系数]：位 0、1、2 依次是 √2、√3、√5，例如 √24 = 2√6 是 [0b011, 2]。 */
function threeRootsDegree(squares: number[], roots: [number, number][]): number {
  const mul = rootMul([2, 3, 5]);
  const unit = (k: number, c: number): Vec => Array.from({ length: 8 }, (_, i) => q(i === k ? c : 0));
  const gens = roots.map(([k, c]) => unit(k, c));
  squares.forEach((n, i) => check(sameVec(mul(gens[i] as Vec, gens[i] as Vec), unit(0, n)), `p1：√${n}`));
  const byRank = algebraRank(gens, mul, unit(0, 1));
  const values = new Set<string>();
  for (const flip of [0, 1, 2, 3, 4, 5, 6, 7]) {
    // flip 的二进制位说明 √2、√3、√5 哪几个变号
    const sign = (k: number): number => ([1, 2, 4].filter((bit) => k & flip & bit).length % 2 ? -1 : 1);
    values.add(
      squares.reduce((s, n, i) => s + (i + 1) * sign((roots[i] as [number, number])[0]) * Math.sqrt(n), 0).toFixed(8),
    );
  }
  check(values.size === byRank, 'p1：两种算法不一致');
  return byRank;
}

const beforeAndAfter = (): number[] => [
  threeRootsDegree([24, 40, 60], [[0b011, 2], [0b101, 2], [0b110, 2]]),
  threeRootsDegree([2, 3, 5], [[0b001, 1], [0b010, 1], [0b100, 1]]),
];

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function inkedCoefficients(): number[] {
  const mul = pureMul(3, 3);
  const t = ints(0, 1, 0);
  const t2 = mul(t, t);
  const t3 = mul(t2, t);
  const known = addVec(mul(t3, t), t3, q(-7));
  // known + u t² + v t + w = 0
  const bySystem = [2, 1, 0].map((k) => -toNumber(known[k] as Q));
  const c = 7;
  // (x³ − 3)(x − c) = x⁴ − c x³ + 0 x² − 3 x + 3c
  const byFactor = [0, -3, 3 * c];
  check(bySystem.every((v, i) => v === byFactor[i]), 'p2：两种算法不一致');
  return byFactor;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

function ramanujan(): number[] {
  const s = Math.cbrt(28);
  const target = Math.sqrt(s - 3);
  const mul = pureMul(3, 28);
  const found: number[][] = [];
  for (let b = -60; b <= 60; b++)
    for (let c = -60; c <= 60; c++) {
      const a = Math.round(6 * target - b * s - c * s * s);
      if (Math.abs(a) > 60 || Math.abs((a + b * s + c * s * s) / 6 - target) > 1e-6) continue;
      const v: Vec = [q(a, 6), q(b, 6), q(c, 6)];
      if (sameVec(mul(v, v), ints(-3, 1, 0))) found.push([a, b, c]);
    }
  check(found.length === 1, 'p3：不止一组或没有');
  return found[0] as number[];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

const phi = (n: number): number => Array.from({ length: n }, (_, k) => k + 1).filter((k) => gcdInt(k, n) === 1).length;
/** 角度（度）写成 360·k/n，返回 [k, n]。 */
const turn = (degrees: number): [number, number] => {
  const g = gcdInt(degrees * 2, 720);
  return [(degrees * 2) / g, 720 / g];
};

function sineFixed(degrees: number): boolean {
  const [k, n] = turn(degrees);
  const theta = (2 * Math.PI * k) / n;
  const N = 4 * n;
  for (let j = 1; j < N; j++) {
    if (gcdInt(j, N) !== 1) continue;
    if (j % n !== 1 % n && j % n !== n - 1) continue;
    // σ_j 把 ζ 送到 ζ^j，把 i 送到 i^j；sinθ = (ζ − 1/ζ)/(2i)
    const image = Math.sin(j * theta) * (j % 4 === 1 ? 1 : -1);
    if (Math.abs(image - Math.sin(theta)) > 1e-9) return false;
  }
  return true;
}
function sineAsMultiple(degrees: number): boolean {
  const theta = (degrees * Math.PI) / 180;
  for (let m = 1; m <= 720; m++) if (Math.abs(Math.cos(m * theta) - Math.sin(theta)) < 1e-10) return true;
  const cosDegree = (d: number): number => {
    const n = turn(d)[1];
    return n <= 2 ? 1 : phi(n) / 2;
  };
  check(cosDegree(90 - degrees) > cosDegree(degrees), `p4：${degrees} 度，次数没有变大`);
  return false;
}

function sineAngles(): number[] {
  return [60, 36, 1, 20, 22.5].flatMap((d, i) => {
    const a = sineFixed(d);
    check(a === sineAsMultiple(d), `p4：${d} 度两种算法不一致`);
    return a ? [i + 1] : [];
  });
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps;

function checkLesson(): void {
  // Q(√2, √3)，坐标依次是 1、√2、√3、√6
  const mul = rootMul([2, 3]);
  const theta = ints(0, 1, 1, 0);
  const theta2 = mul(theta, theta);
  const theta3 = mul(theta2, theta);
  const theta4 = mul(theta2, theta2);
  check(sameVec(theta2, ints(5, 0, 0, 2)), 'θ²');
  check(sameVec(theta3, ints(0, 11, 9, 0)), 'θ³');
  check(sameVec(theta4, ints(49, 0, 0, 20)), 'θ⁴');
  check(sameVec(theta4, addVec(theta2.map((a) => mulQ(a, q(10))), ints(-1, 0, 0, 0))), 'θ⁴ = 10θ² − 1');
  check(rank([ints(1, 0, 0, 0), theta, theta2, theta3]) === 4, 'θ 的次数');
  const gap = Math.SQRT2 + Math.sqrt(3) - Math.PI;
  check(gap.toFixed(4) === '0.0047' && (Math.SQRT2 + Math.sqrt(3)).toFixed(4) === '3.1463', '开头的小数');

  // √2 + ∛5：次数恰好是 6，√2 = (α³ + 6α − 5)/(3α² + 2)
  const a = Math.SQRT2 + Math.cbrt(5);
  check(near((a ** 3 + 6 * a - 5) / (3 * a * a + 2), Math.SQRT2), '√2 + ∛5');

  // 例 1：49 个半音；s⁴ 的次数是 3
  const semitone = pureMul(12, 2);
  const s = Array.from({ length: 12 }, (_, i) => q(i === 1 ? 1 : 0));
  const one = Array.from({ length: 12 }, (_, i) => q(i === 0 ? 1 : 0));
  const power = (n: number): Vec => Array.from({ length: n }).reduce<Vec>((v) => semitone(v, s), one);
  check(sameVec(power(49), s.map((x) => mulQ(x, q(16)))), '例 1：s⁴⁹ = 16s');
  check(algebraRank([power(4)], semitone, one) === 3 && algebraRank([power(7)], semitone, one) === 12, '例 1：次数');

  // 「分母总能去掉」的开头：(1 + t)(1 − t + t²) = 3；例 2
  const cube2 = pureMul(3, 2);
  check(sameVec(cube2(ints(1, 1, 0), ints(1, -1, 1)), ints(3, 0, 0)), '(1 + t)(1 − t + t²) = 3');
  const beta = ints(1, 1, 1);
  const beta2 = cube2(beta, beta);
  const beta3 = cube2(beta2, beta);
  check(sameVec(beta2, ints(5, 4, 3)) && sameVec(beta3, ints(19, 15, 12)), '例 2：幂');
  check(sameVec(beta3, addVec(addVec(beta2.map((x) => mulQ(x, q(3))), beta, q(3)), ints(1, 0, 0))), '例 2：方程');
  check(sameVec(cube2(ints(-1, 1, 0), beta), ints(1, 0, 0)), '例 2：(t − 1)β = 1');
  const t = Math.cbrt(2);
  check((1 + t + t * t).toFixed(3) === '3.847' && (1 / 3.847).toFixed(2) === '0.26', '例 2：小数');

  // 1.3036：读数列的长度之比
  let word = '1';
  let before = 1;
  for (let k = 0; k < 45; k++) {
    before = word.length;
    word = word.replace(/(\d)\1*/g, (run) => `${run.length}${run[0]}`);
  }
  check((word.length / before).toFixed(3) === '1.304', '康威的倍数');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

/** ⌊10^digits · √n⌋ */
function scaledRoot(n: bigint, digits: number): bigint {
  const target = n * 10n ** BigInt(2 * digits);
  let x = 1n << BigInt(Math.ceil(target.toString(2).length / 2));
  for (;;) {
    const y = (x + target / x) >> 1n;
    if (y >= x) return x;
    x = y;
  }
}

function checkOtherNumbers(): void {
  // p1 解答：(2 + √6 + √10) = √2(√2 + √3 + √5)，添进答案以后是 8 维
  const mul = rootMul([2, 3, 5]);
  const unit = (k: number): Vec => Array.from({ length: 8 }, (_, i) => q(i === k ? 1 : 0));
  const answer = addVec(addVec(unit(1), unit(2)), unit(4));
  check(sameVec(mul(unit(1), answer), addVec(addVec(unit(0).map((x) => mulQ(x, q(2))), unit(3)), unit(5))), 'p1：√2');
  const square = [0, 3, 5, 6].reduce<Vec>((v, k) => addVec(v, unit(k), q(k === 0 ? 10 : 2)), unit(0).map(() => q(0)));
  check(sameVec(mul(answer, answer), square), 'p1：平方');
  check(algebraRank([answer], mul, unit(0)) === 8, 'p1：答案的次数');

  // p4 选项 B：y = 2 sin 36° 是 y⁴ − 5y² + 5 的根，(2y² − 5)² = 5
  const y36 = 2 * Math.sin(Math.PI / 5);
  check(near(y36 ** 4 - 5 * y36 ** 2 + 5, 0) && near(y36 ** 2, (5 - Math.sqrt(5)) / 2), 'p4：2 sin 36°');

  // p5（3）：截到第 5^N 位，误差在 q⁻⁵ 和 2q⁻⁵ 之间：下一个 1 在第 5^{N+1} = 5·5^N 位
  for (let N = 0; N < 8; N++) check(5 ** (N + 1) === 5 * 5 ** N, 'p5：位数');

  // p6（3）：反例。n = 3m 时 2^{1/n} 的立方是 2^{1/m}；n = 2m、3 不整除 m 时在 Q(β)(ω) 里算次数
  for (let n = 2; n <= 12; n++) {
    if (gcdInt(n, 6) === 1) continue;
    if (n % 3 === 0) {
      const m = pureMul(n, 2);
      const x = Array.from({ length: n }, (_, i) => q(i === 1 ? 1 : 0));
      const u = x.map((_, i) => q(i === 0 ? 1 : 0));
      check(algebraRank([x], m, u) === n && algebraRank([m(m(x, x), x)], m, u) === n / 3, `p6：n = ${n}`);
      continue;
    }
    // 坐标：β^i ω^j，j = 0、1，ω² = −1 − ω，β^m = 2
    const m = n / 2;
    const prod = (x: Vec, y: Vec): Vec => {
      const z: Vec = Array.from({ length: n }, () => q(0));
      const put = (i: number, j: number, c: Q): void => {
        const k = (i % m) + m * j;
        z[k] = addQ(z[k] as Q, i >= m ? mulQ(c, q(2)) : c);
      };
      x.forEach((c, k) =>
        y.forEach((d, l) => {
          const i = (k % m) + (l % m);
          const j = Math.floor(k / m) + Math.floor(l / m);
          const e = mulQ(c, d);
          if (j < 2) put(i, j, e);
          else {
            put(i, 0, negQ(e));
            put(i, 1, negQ(e));
          }
        }),
      );
      return z;
    };
    const u = Array.from({ length: n }, (_, i) => q(i === 0 ? 1 : 0));
    // m = 1 时 β = 2，α = 2ω
    const x = Array.from({ length: n }, (_, i) => q(m === 1 ? (i === 1 ? 2 : 0) : i === m + 1 ? 1 : 0));
    check(algebraRank([x], prod, u) === n && algebraRank([prod(prod(x, x), x)], prod, u) === m, `p6：n = ${n}`);
  }

  // p7：A = B，四个根，两组平方根之和
  const r5 = Math.sqrt(5);
  const r29 = Math.sqrt(29);
  const A = r5 + Math.sqrt(22 + 2 * r5);
  const B = Math.sqrt(11 + 2 * r29) + Math.sqrt(16 - 2 * r29 + 2 * Math.sqrt(55 - 10 * r29));
  const f = (x: number): number => x ** 4 - 54 * x * x - 40 * x + 269;
  check(near(A, 7.381175940895, 1e-11) && near(B, A, 1e-11) && near(f(A), 0, 1e-8), 'p7：A、B');
  // p7（2）：p = 11 + 2√29、m = 11 − 2√29，在 a + b√29 里准确地算 p + m、pm、5m；拆开的两步用小数看
  check(11 * 11 - 4 * 29 === 5 && 5 * 11 === 55 && 5 * 2 === 10 && 5 + 11 === 16, 'p7：pm = 5');
  const [rp, rm] = [Math.sqrt(11 + 2 * r29), Math.sqrt(11 - 2 * r29)];
  check(near((r5 + rm) ** 2, 16 - 2 * r29 + 2 * Math.sqrt(55 - 10 * r29)) && near(rp + r5 + rm, B), 'p7：拆开');
  check(near((rp + rm) ** 2, 22 + 2 * r5), 'p7：头尾之和');
  const roots = [r5, -r5].flatMap((r) => [r - Math.sqrt(22 + 2 * r), r + Math.sqrt(22 + 2 * r)]).sort((x, y) => x - y);
  check(roots.every((r) => near(f(r), 0, 1e-8)) && roots.map((r) => r.toFixed(2)).join() === '-6.42,-2.91,1.95,7.38', 'p7：根');
  const sum = (xs: number[]): bigint => xs.reduce((acc, x) => acc + scaledRoot(BigInt(1_000_000 + x), 45), 0n);
  const [left, right] = [sum([0, 18, 27, 58, 64, 89, 101]), sum([1, 13, 38, 44, 75, 84, 102])].map((v) => v.toString());
  const fraction = (v: string | undefined): string => (v ?? '').slice(-45);
  let same = 0;
  while (fraction(left)[same] === fraction(right)[same]) same++;
  check(same === 29, `p7：相同的位数是 ${same}`);

  // p8（4）：取 f = x² + bx + c，展开 f(x − iy)f(x + iy)、f(−ixy)f(ixy)，虚部都是 0
  for (const [b, c] of [[3, 5], [-2, 7], [0, 1]] as const)
    for (const [x, y] of [[1.3, 0.7], [-2.1, 1.9]] as const) {
      const g = (re: number, im: number): [number, number] => [re * re - im * im + b * re + c, 2 * re * im + b * im];
      const imag = (u: [number, number], v: [number, number]): number => u[0] * v[1] + u[1] * v[0];
      check(near(imag(g(x, -y), g(x, y)), 0) && near(imag(g(0, -x * y), g(0, x * y)), 0), 'p8：系数里有 i');
    }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.field-extensions',
  notes: {
    p1: '开方前、开方后各算一遍：三个根号写成 1、√2、√3、√5 等八个数的坐标，反复相乘求秩；另数生成元变号后的不同值。',
    p2: '在 Q[t]/(t³ − 3) 里代入比系数；另展开 (x³ − 3)(x − 7)。',
    p3: '逐个试 −60 到 60 的整数，再在 Q[s]/(s³ − 28) 里准确平方。',
    p4: '看固定 cosθ 的自同构动不动 sinθ；另找 m 使 cos(mθ) = sinθ，找不到的比次数。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'tuple', value: beforeAndAfter() },
      p2: { type: 'tuple', value: inkedCoefficients() },
      p3: { type: 'tuple', value: ramanujan() },
      p4: { type: 'choice', value: sineAngles() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
