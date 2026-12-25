// 独立验算 math.abstract-algebra.galois-correspondence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.galois-correspondence.ts
//
// p1 次数：直接数 cos(2π/257) 有几个不同的像；再在子群里从 {±1} 起一次翻一倍，数翻几次到顶，翻的倍数乘起来要和它一样。域的个数不用「循环群」和「子群个数是正因数个数」：在 Z_p^× 里从单个元素的闭包出发，反复取两个子群的并的闭包，直到不再多出来。
// p2 群里的 8 个自同构写成三个正负号，256 个子集逐个查是不是子群；另外从域这一边直接列出 16 个域核一遍。
// p3 两条假的直接在具体的域里找反例，不用基本定理；三条真的在一批有限群上查，群里取遍每个平方是恒等的元素当复共轭。
// p4 在 Z[x]/(x¹⁹ − 1) 里用整数准确乘开；（1）的整数另外在 −200 到 200 里逐个试计算器的游戏，再用浮点数代进方程核。
//
// 另外核讲解、例题（checkLesson）和各题解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) < eps;

// ---------------------------------------------------------------------------
// 有限群：元素编号 0…n−1，0 是恒等，乘法写成表
// ---------------------------------------------------------------------------

type Group = { name: string; size: number; mul: (a: number, b: number) => number };

/** 一组元素生成的子群，写成排好序的编号。 */
function closure(G: Group, gens: number[]): number[] {
  const seen = new Set([0]);
  const queue = [0];
  for (let x = queue.pop(); x !== undefined; x = queue.pop())
    for (const g of gens) {
      const y = G.mul(x, g);
      if (!seen.has(y)) {
        seen.add(y);
        queue.push(y);
      }
    }
  return [...seen].sort((a, b) => a - b);
}

/** 全部子群：单个元素生成的，再反复把两个并起来取闭包。 */
function subgroups(G: Group): number[][] {
  const found = new Map<string, number[]>();
  for (let g = 0; g < G.size; g++) {
    const H = closure(G, [g]);
    found.set(H.join(), H);
  }
  for (let grown = true; grown; ) {
    grown = false;
    const list = [...found.values()];
    for (const A of list)
      for (const B of list) {
        const H = closure(G, [...A, ...B]);
        if (!found.has(H.join())) {
          found.set(H.join(), H);
          grown = true;
        }
      }
  }
  return [...found.values()];
}

const inverse = (G: Group, a: number): number => {
  for (let b = 0; b < G.size; b++) if (G.mul(a, b) === 0) return b;
  throw new Error('没有逆');
};
const isNormal = (G: Group, H: number[]): boolean => {
  const inside = new Set(H);
  for (let g = 0; g < G.size; g++) {
    const back = inverse(G, g);
    if (!H.every((h) => inside.has(G.mul(G.mul(g, h), back)))) return false;
  }
  return true;
};
const isAbelian = (G: Group): boolean => {
  for (let a = 0; a < G.size; a++) for (let b = 0; b < a; b++) if (G.mul(a, b) !== G.mul(b, a)) return false;
  return true;
};

/** 模 n 的可逆元。 */
function units(n: number): Group {
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const list = Array.from({ length: n }, (_, i) => i).filter((i) => gcd(i, n) === 1);
  const index = new Map(list.map((u, i) => [u, i]));
  return { name: `Z_${n}^×`, size: list.length, mul: (a, b) => index.get(((list[a] as number) * (list[b] as number)) % n) as number };
}

/** 由置换生成的群。 */
function permutationGroup(name: string, gens: number[][]): Group {
  const n = (gens[0] as number[]).length;
  const identity = Array.from({ length: n }, (_, i) => i);
  const list = [identity];
  const index = new Map([[identity.join(), 0]]);
  for (let k = 0; k < list.length; k++)
    for (const g of gens) {
      const next = g.map((j) => (list[k] as number[])[j] as number);
      if (!index.has(next.join())) {
        index.set(next.join(), list.length);
        list.push(next);
      }
    }
  return {
    name,
    size: list.length,
    mul: (a, b) => index.get((list[b] as number[]).map((j) => (list[a] as number[])[j] as number).join()) as number,
  };
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

const fieldCount = (p: number): number => subgroups(units(p)).length;

function cosineDegree(p: number): number {
  // cos(2π/p) 的像是 cos(2πb/p)，不同的像有几个，次数就是几
  const images = new Set(Array.from({ length: p - 1 }, (_, i) => Math.cos((2 * Math.PI * (i + 1)) / p).toFixed(9)));
  let layers = 0;
  for (let d = images.size; d > 1; d /= 2) {
    check(d % 2 === 0, 'p1：次数是 2 的幂');
    layers++;
  }
  // 群这一边：从 {±1} 起，每次找一个恰好 2 倍大、含住它的子群。units 的编号 i 就是数 i + 1
  const all = subgroups(units(p));
  let H = [0, p - 2];
  let steps = 0;
  for (;;) {
    const next = all.find((K) => K.length === 2 * H.length && H.every((h) => K.includes(h)));
    if (!next) break;
    H = next;
    steps++;
  }
  check(H.length === p - 1 && steps === layers, 'p1：两边的层数一样');
  check(2 ** steps === images.size, 'p1：翻的倍数就是次数');
  // 解答里的「正好七层」
  if (p === 257) check(layers === 7, 'p1：七层');
  return images.size;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function threeRoots(): number {
  // 自同构写成三位二进制数，合成是按位异或
  let count = 0;
  for (let mask = 1; mask < 256; mask += 2) {
    const H = [0, 1, 2, 3, 4, 5, 6, 7].filter((g) => (mask >> g) & 1);
    if (H.every((a) => H.every((b) => H.includes(a ^ b)))) count++;
  }
  // 域这一边：由 √d 生成，d 取 2、3、5 的部分乘积。同一个域里能开出的 d 对乘法（去掉平方）封闭
  const d = [1, 2, 3, 5, 6, 10, 15, 30];
  const squarefree = (n: number): number => [2, 3, 5].reduce((m, p) => (m % (p * p) === 0 ? m / (p * p) : m), n);
  const fields = new Set<string>();
  for (const a of d) for (const b of d) for (const c of d) {
    const inside = new Set([1]);
    for (const x of [a, b, c]) for (const y of [...inside]) inside.add(squarefree(x * y));
    fields.add([...inside].sort((x, y) => x - y).join());
  }
  check(fields.size === count, 'p2：两边数出来一样多');
  check(new Set([[], [2], [3], [5], [2, 3], [2, 5], [3, 5], [2, 3, 5]].map((s) => s.join())).size === 8, 'p2：题面的 8 个');
  return count;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** 选项 B、C、D 只说到群的个数、可不可交换、复共轭：群里每个平方是恒等的元素都当一次复共轭来查。 */
function trueForEveryGroup(): { four: boolean; odd: boolean; abelian: boolean } {
  const groups: Group[] = [
    ...Array.from({ length: 38 }, (_, i) => units(i + 3)),
    permutationGroup('Z₃', [[1, 2, 0]]),
    permutationGroup('Z₅', [[1, 2, 3, 4, 0]]),
    permutationGroup('21 个元素的不交换群', [[1, 2, 3, 4, 5, 6, 0], [0, 2, 4, 6, 1, 3, 5]]),
    permutationGroup('S₃', [[1, 2, 0], [1, 0, 2]]),
    permutationGroup('D₄', [[1, 2, 3, 0], [0, 3, 2, 1]]),
    permutationGroup('A₄', [[1, 2, 0, 3], [1, 0, 3, 2]]),
    permutationGroup('S₄', [[1, 2, 3, 0], [1, 0, 2, 3]]),
  ];
  let four = true;
  let odd = true;
  let abelian = true;
  for (const G of groups)
    for (let c = 0; c < G.size; c++) {
      if (G.mul(c, c) !== 0) continue;
      if (G.size === 4 && !isNormal(G, closure(G, [c]))) four = false;
      if (G.size % 2 === 1 && c !== 0) odd = false;
      if (isAbelian(G) && !isNormal(G, closure(G, [c]))) abelian = false;
    }
  return { four, odd, abelian };
}

function realSubfield(): number[] {
  // 解答里的话：x³ − 2 的分裂域，K 装得下实根 ∛2，装不下另外两个根，因为它们不是实数
  const cbrt2 = 2 ** (1 / 3);
  const others = [1, 2].map((k) => cbrt2 * Math.sin((2 * Math.PI * k) / 3));
  check(others.every((im) => !near(im, 0)), 'p3：6 次时 K 不是伽罗瓦扩张');
  // A：Q(e^{2πi/5})。2 次的数 x 满足 [Q(x) : Q] = 2，也就是在 4 个自同构下只有两个不同的像。
  // 用基 ζ, ζ², ζ³, ζ⁴ 写系数，自同构只是把系数换位，所以逐个小整数系数查：像恰好两个的，都是实数
  let imaginaryQuadratic = false;
  const range = [-2, -1, 0, 1, 2];
  for (const c1 of range) for (const c2 of range) for (const c3 of range) for (const c4 of range) {
    const v = [0, c1, c2, c3, c4];
    const images = new Set([1, 2, 3, 4].map((k) => [1, 2, 3, 4].map((j) => v[(j * k) % 5]).join()));
    if (images.size === 2 && !(c1 === c4 && c2 === c3)) imaginaryQuadratic = true;
  }
  // E：L = Q(ω∛2)，基是 1, ω∛2, ω²∛4。虚部 (√3/2)(b∛2 − c∛4) 是 0 时 b = c∛2，有理数里只有 b = c = 0，
  // 所以 L₀ = Q，[L : L₀] = 3。在小的有理系数里查一遍
  let onlyRational = true;
  for (let b = -30; b <= 30; b++) for (let c = -30; c <= 30; c++)
    if ((b !== 0 || c !== 0) && near(b * cbrt2 - c * cbrt2 ** 2, 0)) onlyRational = false;
  const degreeOverReal = onlyRational ? 3 : 2;
  const { four, odd, abelian } = trueForEveryGroup();
  return [imaginaryQuadratic, four, odd, abelian, degreeOverReal === 2].flatMap((ok, i) => (ok ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

function gaussCubic(): number[] {
  const n = 19;
  const ring = [1];
  while (ring.length < 18) ring.push(((ring[ring.length - 1] as number) * 2) % n);
  check(new Set(ring).size === 18 && ring.slice(0, 7).join() === '1,2,4,8,16,13,7', 'p4：18 个根排成一圈');
  type V = number[];
  const zero = (): V => Array.from({ length: n }, () => 0);
  const mul = (x: V, y: V): V => {
    const z = zero();
    x.forEach((a, i) => y.forEach((b, j) => (z[(i + j) % n] = (z[(i + j) % n] as number) + a * b)));
    return z;
  };
  const add = (x: V, y: V): V => x.map((a, i) => a + (y[i] as number));
  /** 1 + ζ + … + ζ¹⁸ = 0，所以 ζ 到 ζ¹⁸ 的系数都相等时才是整数。 */
  const toInteger = (x: V): number => {
    check(x.slice(1).every((a) => a === x[1]), 'p4：对称式是整数');
    return (x[0] as number) - (x[1] as number);
  };
  const [r, s, t] = [0, 1, 2].map((k) => {
    const v = zero();
    ring.forEach((e, i) => (v[e] = i % 3 === k ? 1 : 0));
    return v;
  }) as [V, V, V];
  const cubic = [
    -toInteger(add(add(r, s), t)),
    toInteger(add(add(mul(r, s), mul(s, t)), mul(t, r))),
    -toInteger(mul(mul(r, s), t)),
  ];
  const [a, b, c] = cubic as [number, number, number];
  for (const v of [r, s, t]) {
    const x = v.reduce((sum, k, e) => sum + k * Math.cos((2 * Math.PI * e) / n), 0);
    check(near(x ** 3 + a * x * x + b * x + c, 0), 'p4：浮点数代入');
  }
  // r 含 ζ，s 含 ζ²，t 含 ζ⁴：r² + s、s² + t、t² + r 是同一个整数
  const sums = [add(mul(r, r), s), add(mul(s, s), t), add(mul(t, t), r)].map(toInteger);
  check(sums.every((k) => k === sums[0]), 'p4：三条等式');
  // 计算器的游戏：从 2.5070186441 起，平方，用整数 k 减去它，做三次。回得来的 k 只有一个
  const start = 2.5070186441;
  const back = Array.from({ length: 401 }, (_, i) => i - 200).filter((k) => {
    let x = start;
    for (let j = 0; j < 3; j++) x = k - x * x;
    return near(x, start, 1e-6);
  });
  check(back.join() === String(sums[0]), 'p4：计算器的游戏');
  return [sums[0] as number, ...cubic];
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

type C = [number, number];
const cAdd = (x: C, y: C): C => [x[0] + y[0], x[1] + y[1]];
const cSub = (x: C, y: C): C => [x[0] - y[0], x[1] - y[1]];
const cMul = (x: C, y: C): C => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]];
const cNear = (x: C, y: C, eps = 1e-9): boolean => near(x[0], y[0], eps) && near(x[1], y[1], eps);
const turn = (k: number, n: number): C => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)];
const cPow = (x: C, n: number): C => Array.from({ length: n }).reduce<C>((y) => cMul(y, x), [1, 0]);
const real = (x: number): C => [x, 0];
const distinct = (xs: C[]): C[] => xs.reduce<C[]>((out, x) => (out.some((y) => cNear(x, y, 1e-7)) ? out : [...out, x]), []);

function checkLesson(): void {
  // 五个子群那张表后面的两个数；三个数的有理系数关系
  const s2 = Math.SQRT2;
  const signs = [1, -1].flatMap((s) => [1, -1].map((u): [number, number] => [s, u]));
  const four = (g: (x: number, y: number) => number): number => distinct(signs.map(([s, u]) => real(g(s * s2, u * Math.sqrt(3))))).length;
  check(four((x, y) => 5 - 2 * x * y) === 2 && four((x, y) => 1 + x + x * y) === 4, '五个子群：两个数的像');
  for (const s of [s2, -s2]) check(near((1 + s) * -2 * s2 + 2 * s2 + s * 2 * s2, 0), 'm + 1 个数：E 里的解');
  check(near((1 + s2) * -2 + 2 + s2 * 2, 0), 'm + 1 个数：有理数解');

  // x³ − 2 的六行表、a²ω
  const a3 = 2 ** (1 / 3);
  const roots = [0, 1, 2].map((k) => cMul(real(a3), turn(k, 3)));
  const cube = cMul(real(a3 * a3), turn(1, 3));
  check(cNear(cPow(cube, 3), [4, 0]) && cNear(cube, cPow(roots[2] as C, 2)), 'a²ω');
  const S3 = permutationGroup('S₃', [[1, 2, 0], [1, 0, 2]]);
  check(subgroups(S3).map((H) => H.length).sort().join() === '1,2,2,2,3,6', 'S₃ 的子群');
  check(subgroups(S3).filter((H) => isNormal(S3, H)).map((H) => H.length).sort().join() === '1,3,6', 'S₃ 的正规子群');

  // 例 1：编号 k + 4e 是 r^k s^e，把 a 送到 i^k a，把 i 送到 (−1)^e i
  const D4: Group = {
    name: 'D₄',
    size: 8,
    mul: (x, y) => ((((x % 4) + (x >= 4 ? 4 - (y % 4) : y % 4)) % 4) + 4 * (Math.floor(x / 4) ^ Math.floor(y / 4))),
  };
  const a = 2 ** 0.25;
  const image = (g: number, expr: (a: C, i: C) => C): C => expr(cMul(turn(g % 4, 4), real(a)), [0, g >= 4 ? -1 : 1]);
  const one: C = [1, 0];
  const rows: [number[], ((a: C, i: C) => C)[], number, boolean][] = [
    [[0], [(x) => x, (_x, i) => i], 8, true],
    [[0, 4], [(x) => x], 4, false],
    [[0, 6], [(x, i) => cMul(i, x)], 4, false],
    [[0, 2], [(x) => cMul(x, x), (_x, i) => i], 4, true],
    [[0, 5], [(x, i) => cMul(cAdd(one, i), x)], 4, false],
    [[0, 7], [(x, i) => cMul(cSub(one, i), x)], 4, false],
    [[0, 2, 4, 6], [(x) => cMul(x, x)], 2, true],
    [[0, 1, 2, 3], [(_x, i) => i], 2, true],
    [[0, 2, 5, 7], [(x, i) => cMul(cMul(x, x), i)], 2, true],
    [[0, 1, 2, 3, 4, 5, 6, 7], [() => one], 1, true],
  ];
  const all = subgroups(D4).map((H) => H.join());
  check(all.length === 10 && rows.every(([H]) => all.includes(H.join())), '例 1：10 个子群');
  for (const [H, exprs, degree, normal] of rows) {
    const fixing = [0, 1, 2, 3, 4, 5, 6, 7].filter((g) => exprs.every((e) => cNear(image(g, e), image(0, e))));
    check(fixing.join() === H.join() && 8 / H.length === degree, '例 1：不动这个域的恰好是这个子群');
    check(isNormal(D4, H) === normal, '例 1：正规');
  }
  check(D4.mul(D4.mul(1, 4), 3) === 6 && D4.mul(D4.mul(1, 5), 3) === 7, '例 1：共轭');
  const stabilizer = (e: (a: C, i: C) => C): number => [0, 1, 2, 3, 4, 5, 6, 7].filter((g) => cNear(image(g, e), image(0, e))).length;
  check(stabilizer(cAdd) === 1, '例 1：a + i');
  check(stabilizer((x, i) => cSub([3, 0], cMul([7, 0], cMul(cMul(x, x), i)))) === 4, '例 1：3 − 7√2 i');

  // 例 2
  const powers = [1];
  while (powers.length < 16) powers.push(((powers[powers.length - 1] as number) * 3) % 17);
  check(powers.join() === '1,3,9,10,13,5,15,11,16,14,8,7,4,12,2,6', '例 2：3 的幂');
  const period = (start: number, step: number): number =>
    powers.filter((_, i) => i % step === start).reduce((sum, e) => sum + Math.cos((2 * Math.PI * e) / 17), 0);
  const [A, B, u, w, v, big] = [period(0, 2), period(1, 2), period(0, 4), period(1, 4), period(2, 4), period(0, 8)] as [number, number, number, number, number, number];
  const s17 = Math.sqrt(17);
  check(near(A + B, -1) && near(A * B, -4) && near(A, (s17 - 1) / 2), '例 2：第一层');
  check([1, 13, 16, 4].flatMap((x) => [9, 15, 8, 2].map((y) => (x + y) % 17)).join() === '10,16,9,3,5,11,4,15,8,14,7,1,13,2,12,6', '例 2：uv 的 16 个指数');
  let block = [1, 16];
  for (const [y, size] of [[4, 4], [2, 8], [3, 16]] as [number, number][]) {
    check(!block.includes(y) && block.includes((y * y) % 17), '翻倍：在外面，平方在里面');
    block = [...block, ...block.map((x) => (x * y) % 17)];
    check(new Set(block).size === size, '翻倍：17');
  }
  check(near(u + v, A) && near(u * v, -1) && near(u, (A + Math.sqrt(A * A + 4)) / 2) && near(w, (B + Math.sqrt(B * B + 4)) / 2), '例 2：第二层');
  check(u.toFixed(4) === '2.0495' && w.toFixed(4) === '0.3442' && big.toFixed(4) === '1.8649', '例 2：近似值');
  check(near(big * period(4, 8), w) && near(big, (u + Math.sqrt(u * u - 4 * w)) / 2), '例 2：第三层');
  const p = Math.sqrt(34 - 2 * s17);
  const q = Math.sqrt(34 + 2 * s17);
  check(near(4 * u, -1 + s17 + p) && near(4 * w, -1 - s17 + q) && near((1 + s17) * p, 4 * q), '例 2：4u、4w');
  check(near(16 * u * u, 52 - 4 * s17 + 2 * (s17 - 1) * p) && near(64 * w, -16 - 16 * s17 + 16 * q), '例 2：16u²、64w');
  check(near(16 * u * u - 64 * w, 4 * (17 + 3 * s17 - p - 2 * q)), '例 2：第二行');
  check(near(8 * big, 4 * u + 2 * Math.sqrt(17 + 3 * s17 - p - 2 * q)), '例 2：高斯的式子');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  // p4 提示：第一组的 1 加第一组，落在三组里 2、1、2 个；三个根；平方和 13、立方和 2；误差 56 倍
  const groups = [[1, 8, 7, 18, 11, 12], [2, 16, 14, 17, 3, 5], [4, 13, 9, 15, 6, 10]] as [number[], number[], number[]];
  const [P, Q, R] = groups.map((g) => g.reduce((sum, e) => sum + Math.cos((2 * Math.PI * e) / 19), 0)) as [number, number, number];
  check(groups[0].map((e) => (1 + e) % 19).join() === '2,9,8,0,12,13' && near(P * P, 6 + 2 * P + Q + 2 * R), 'p4：P²');
  check(near(P * P + Q * Q + R * R, 13) && near(P ** 3 + Q ** 3 + R ** 3, 2) && near(Math.abs(8 * P * Q * R), 56), 'p4：平方和、立方和');
  check([P, Q, R].map((x) => x.toFixed(3)).join() === '-1.222,2.507,-2.285' && Q.toFixed(10) === '2.5070186441', 'p4：三个根');

  // p5：g = x⁴ − 4x + 1 的四个根，六个和，三个平方
  let z: C[] = [0, 1, 2, 3].map((k) => cPow([0.4, 0.9], k));
  const g = (x: C): C => cAdd(cSub(cPow(x, 4), cMul([4, 0], x)), [1, 0]);
  for (let n = 0; n < 200; n++)
    z = z.map((x, i) => {
      const d = z.reduce<C>((acc, y, j) => (i === j ? acc : cMul(acc, cSub(x, y))), [1, 0]);
      const size = d[0] ** 2 + d[1] ** 2;
      return cSub(x, cMul(g(x), [d[0] / size, -d[1] / size]));
    });
  const sums = z.flatMap((x, i) => z.slice(i + 1).map((y) => cAdd(x, y)));
  const squares = distinct(sums.map((x) => cMul(x, x)));
  check(distinct(sums).length === 6 && squares.length === 3, 'p5：六个和、三个平方');
  check(squares.every((x) => cNear(cSub(cPow(x, 3), cAdd(cMul([4, 0], x), [16, 0])), [0, 0], 1e-7)), 'p5：t³ − 4t − 16 = 0');
  // S₄ 里：含住「不动第一个根」的子群只有两个；含住「不拆散前两个根」的真子群，除自己只有一个 8 个元素的
  const S4 = permutationGroup('S₄', [[1, 2, 3, 0], [1, 0, 2, 3]]);
  check(S4.size === 24, 'p5：S₄');
  const orders = (size: number, chain: number): boolean =>
    subgroups(S4).filter((H) => H.length === size).some((H) => {
      const above = subgroups(S4).filter((K) => H.every((h) => K.includes(h))).map((K) => K.length).sort((x, y) => x - y);
      return above.join() === (chain === 2 ? '6,24' : '4,8,24');
    });
  check(orders(6, 2) && orders(4, 3), 'p5：中间没有、恰有一个子群');

  // p6：BigInt 算到 40 位
  const unit = 10n ** 40n;
  const root = (n: number): bigint => {
    const target = BigInt(n) * unit * unit;
    let x = 100n * unit;
    for (;;) {
      const y = (x + target / x) / 2n;
      if (y >= x) return x;
      x = y;
    }
  };
  const total = (ns: number[]): bigint => ns.reduce((sum, n) => sum + root(n), 0n);
  const left = total([7, 14, 39, 70, 72, 76, 85]);
  const right = total([13, 16, 46, 55, 67, 73, 79]);
  check(left / 10n ** 23n === right / 10n ** 23n && left / 10n ** 32n === 4742163068n, 'p6：小数点后 17 位一样');
  check(near(Number(left - right) / 1e21, 1.88, 0.01), 'p6：差');
  const free = [7, 14, 39, 70, 2, 19, 85, 13, 1, 46, 55, 67, 73, 79];
  check(new Set(free).size === 14 && free.every((n) => [2, 3, 5, 7].every((d) => n % (d * d) !== 0)), 'p6：14 个数');

  // p7：六行分组
  const act = (row: string, from: string, to: string): string => [...row].map((x) => to[from.indexOf(x)]).join('');
  const orbit = (group: string[], from: string, to: string): string => group.map((row) => act(row, from, to)).sort().join();
  check(orbit(['abc', 'acb'], 'abc', 'bca') === 'bac,bca' && orbit(['bca', 'bac'], 'abc', 'bca') === 'cab,cba', 'p7：三组');
  check(orbit(['abc', 'bca', 'cab'], 'abc', 'acb') === 'acb,bac,cba', 'p7：两组');

  // p8
  const zeta = turn(1, 17);
  const S = [1, 3, 5, 7, 9, 11, 13, 15].map((k) => cPow(zeta, k)).reduce(cAdd);
  check(cNear(cMul(cAdd([1, 0], zeta), S), [-1, 0]) && near(S[0], -0.5) && S[1].toFixed(4) === '0.0935', 'p8：S');
  const images = Array.from({ length: 16 }, (_, b) => [1, 3, 5, 7, 9, 11, 13, 15].map((k) => turn(k * (b + 1), 17)).reduce(cAdd));
  check(distinct(images).length === 16, 'p8：S 是 16 次的');
  // 第（3）（4）问：每层的方程个数、每层从头算一个要归组的得数。定住一个指数，去加另一半的每个指数
  const layers = (p: number): { count: number; equations: number; sums: number } => {
    const m = p - 1;
    const ring = [1];
    while (ring.length < m) ring.push(((ring[ring.length - 1] as number) * 3) % p);
    check(new Set(ring).size === m, 'p8：3 的幂走遍');
    const place = new Map(ring.map((e, i) => [e, i]));
    const period = (start: number, step: number): number =>
      ring.reduce((sum, e, i) => (i % step === start ? sum + Math.cos((2 * Math.PI * e) / p) : sum), 0);
    let [count, equations, sums] = [0, 0, 0];
    for (let parents = 1; m / parents > 2; parents *= 2) {
      const step = 2 * parents;
      const tally = new Map<number, number>();
      const half = ring.filter((_, i) => i % step === parents);
      for (const e of half) {
        const at = place.get((1 + e) % p);
        if (at === undefined) throw new Error('p8：乘积里出现了 1');
        tally.set(at % step, (tally.get(at % step) ?? 0) + 1);
      }
      check([...tally].every(([k, n]) => tally.get((k + parents) % step) === n), 'p8：归组以后是上一层周期的组合');
      if (p === 257) {
        const product = [...tally].reduce((sum, [k, n]) => sum + n * period(k, step), 0);
        check(near(period(0, step) * period(parents, step), product, 1e-7), 'p8：归组的结果');
      }
      count++;
      equations += parents;
      sums += half.length;
    }
    return { count, equations, sums };
  };
  check(Object.values(layers(257)).join() === '7,127,254', 'p8：257');
  check(Object.values(layers(65537)).join() === '15,32767,65534' && Math.round(32767 / 3650) === 9, 'p8：65537');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.galois-correspondence',
  notes: {
    p1: '数 cos(2π/257) 有几个像，再从 {±1} 起在子群里一次翻一倍，两边对上；域的个数在 Z₂₅₇^×、Z₆₁^× 里取闭包，直接数子群，不用循环群的定理。',
    p2: '256 个子集逐个查；再从域这一边由 √d 列一遍，都是同一个数。',
    p3: 'A、E 的反例是 Q(e^{2πi/5})、Q(ω∛2)，直接在域里算；B、C、D 在 45 个有限群上取遍可能的复共轭。',
    p4: '在 Z[x]/(x¹⁹ − 1) 里用整数准确乘开；减去的整数再从 −200 到 200 逐个试一遍。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'tuple', value: [cosineDegree(257), fieldCount(257), fieldCount(61)] },
      p2: { type: 'number', value: threeRoots() },
      p3: { type: 'choice', value: realSubfield() },
      p4: { type: 'tuple', value: gaussCubic() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
