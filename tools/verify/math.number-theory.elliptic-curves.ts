// 独立验算 math.number-theory.elliptic-curves 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.elliptic-curves.ts
//
// p1 五个数逐个找有理数 s，使 s² + n、s² − n 都是有理数的平方，分母从 1 找到 60。找得到的四个各有一组实例。
//    找不到的只是旁证，另有证明：n = 4 有解，把 s 减半，n = 1 就有解，可 1 不是同余数。
// p2 不用弦的公式：把曲线上的点写成 a/c、b/c，在分母不超过 12 的范围里穷举 a³ + b³ = 1729c³，
//    再挑出和 (1, 12)、(9, 10) 在一条直线上的。
// p3 k 从 −20 到 20 逐个代，看约掉一个 y 以后常数项是不是 0，再在分母不超过 60 的正有理数里穷举 y。
// p4 k、d 都从 1 到 58 穷举，两条同余式一起成立的只留一组。另造一条模 71 的真曲线，把两份签名从头签一遍。
//
// 另外核讲解、例题（checkLesson）和难题、思考题（checkHardProblems）里的数，全部用大整数的分数算，不对时直接抛错。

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
  if (n < 2n) return n;
  let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
  for (;;) {
    const next = (x + n / x) / 2n;
    if (next >= x) break;
    x = next;
  }
  return x * x === n ? x : null;
}

// ---------------------------------------------------------------------------
// 有理数
// ---------------------------------------------------------------------------

/** 最简分数，分母是正的。 */
class Q {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint | number, d: bigint | number = 1n) {
    let [p, q] = [BigInt(n), BigInt(d)];
    if (q === 0n) throw new Error('分母是 0');
    if (q < 0n) [p, q] = [-p, -q];
    const g = gcd(p, q);
    this.n = p / g;
    this.d = q / g;
  }
  add(o: Q): Q { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o: Q): Q { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o: Q): Q { return new Q(this.n * o.n, this.d * o.d); }
  div(o: Q): Q { return new Q(this.n * o.d, this.d * o.n); }
  neg(): Q { return new Q(-this.n, this.d); }
  abs(): Q { return new Q(absBig(this.n), this.d); }
  eq(o: Q): boolean { return this.n === o.n && this.d === o.d; }
  isSquare(): boolean { return squareRoot(this.n) !== null && squareRoot(this.d) !== null; }
  toNumber(): number { return Number(this.n) / Number(this.d); }
  toString(): string { return this.d === 1n ? String(this.n) : `${this.n}/${this.d}`; }
}

const q = (n: bigint | number, d: bigint | number = 1n): Q => new Q(n, d);
const sq = (x: Q): Q => x.mul(x);
const cube = (x: Q): Q => x.mul(x).mul(x);

type Point = readonly [Q, Q] | null;

const show = (p: Point): string => (p === null ? 'O' : `(${p[0]}, ${p[1]})`);

/** 曲线 y² = x³ + a₂x² + a₄x + a₆。 */
interface Cubic { a2: Q; a4: Q; a6: Q }
const short = (a: number | bigint, b: number | bigint): Cubic => ({ a2: q(0), a4: q(a), a6: q(b) });

const onCurve = (e: Cubic, p: Point): boolean =>
  p === null || sq(p[1]).eq(cube(p[0]).add(e.a2.mul(sq(p[0]))).add(e.a4.mul(p[0])).add(e.a6));

/** 连线（同一点画切线），取第三个交点，再上下翻。第三个交点由三个根的和得到，再代回曲线核对。 */
function add(e: Cubic, p: Point, r: Point): Point {
  if (p === null) return r;
  if (r === null) return p;
  const [[x1, y1], [x2, y2]] = [p, r];
  if (x1.eq(x2) && y1.eq(y2.neg())) return null;
  const m = x1.eq(x2)
    ? q(3).mul(sq(x1)).add(q(2).mul(e.a2).mul(x1)).add(e.a4).div(q(2).mul(y1))
    : y2.sub(y1).div(x2.sub(x1));
  const x3 = sq(m).sub(e.a2).sub(x1).sub(x2);
  const out: Point = [x3, y1.add(m.mul(x3.sub(x1))).neg()];
  check(onCurve(e, out), '得到的点不在曲线上');
  return out;
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

/** 找有理数 s = u/w，使 s² ± n 都是有理数的平方。 */
function threeSquares(n: Q, reach: number): Q | null {
  for (let w = 1; w <= reach; w++)
    for (let u = 1; u <= 12 * w; u++) {
      const s2 = sq(q(u, w));
      if (s2.sub(n).isSquare() && s2.add(n).isSquare()) return q(u, w);
    }
  return null;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

/** 曲线 x³ + y³ = 1729 上分母不超过 reach 的有理点里，和 (1, 12)、(9, 10) 共线的别的点。 */
function taxicabThird(reach: number): Q[][] {
  const out: Q[][] = [];
  for (let c = 1n; c <= BigInt(reach); c++)
    for (let a = -60n * c; a <= 60n * c; a++) {
      const rest = 1729n * c ** 3n - a ** 3n;
      let b = BigInt(Math.round(Math.cbrt(Number(rest))));
      while (b ** 3n > rest) b--;
      while ((b + 1n) ** 3n <= rest) b++;
      if (b ** 3n !== rest || gcd(gcd(a, b), c) !== 1n) continue;
      const [x, y] = [q(a, c), q(b, c)];
      // 共线：(x − 1)(10 − 12) = (y − 12)(9 − 1)
      if (!x.sub(q(1)).mul(q(-2)).eq(y.sub(q(12)).mul(q(8)))) continue;
      if ((x.eq(q(1)) && y.eq(q(12))) || (x.eq(q(9)) && y.eq(q(10)))) continue;
      out.push([x, y]);
    }
  return out;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** x = ky − 1 代进 y(6 − y) = x³ − x，两边之差除以 y。 */
const diophantus = (k: Q, y: Q): Q => {
  const x = k.mul(y).sub(q(1));
  return cube(x).sub(x).sub(y.mul(q(6).sub(y))).div(y);
};

/** 除以 y 以后是 y 的二次式，由三点的值求常数项。 */
const constantTerm = (k: Q): Q =>
  q(3).mul(diophantus(k, q(1))).sub(q(3).mul(diophantus(k, q(2)))).add(diophantus(k, q(3)));

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

const mod = (a: number, n: number): number => ((a % n) + n) % n;

function inverse(a: number, n: number): number {
  for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x;
  throw new Error('没有逆元');
}

type ModPoint = readonly [number, number] | null;

function addMod(a: number, p: number, u: ModPoint, v: ModPoint): ModPoint {
  if (u === null) return v;
  if (v === null) return u;
  if (u[0] === v[0] && mod(u[1] + v[1], p) === 0) return null;
  const m = u[0] === v[0]
    ? mod((3 * u[0] * u[0] + a) * inverse(mod(2 * u[1], p), p), p)
    : mod((v[1] - u[1]) * inverse(mod(v[0] - u[0], p), p), p);
  const x = mod(m * m - u[0] - v[0], p);
  return [x, mod(m * (u[0] - x) - u[1], p)];
}

const pointsMod = (a: number, b: number, p: number): ModPoint[] => {
  const out: ModPoint[] = [null];
  for (let x = 0; x < p; x++) for (let y = 0; y < p; y++) if (mod(y * y - x * x * x - a * x - b, p) === 0) out.push([x, y]);
  return out;
};

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

/** 由曲线 y² = x³ − n²x 上的点得到的三角形。 */
function triangle(n: Q, p: Point): [Q, Q, Q] {
  if (p === null) throw new Error('O 不给三角形');
  const [x, y] = [p[0], p[1].abs()];
  const [x2, n2] = [sq(x), sq(n)];
  const sides: [Q, Q, Q] = [x2.sub(n2).abs().div(y), q(2).mul(n).mul(x).abs().div(y), x2.add(n2).div(y)];
  check(sq(sides[0]).add(sq(sides[1])).eq(sq(sides[2])) && sides[0].mul(sides[1]).eq(q(2).mul(n)), '三角形');
  return sides;
}

const pyramid = (x: Q): Q => x.mul(x.add(q(1))).mul(q(2).mul(x).add(q(1))).div(q(6));

function checkLesson(): void {
  // 炮弹堆：小范围里只有 1 层和 24 层
  const layers: number[] = [];
  let total = 0n;
  for (let n = 1; n <= 20000; n++) {
    total += BigInt(n) ** 2n;
    if (squareRoot(total) !== null) layers.push(n);
  }
  check(layers.join() === '1,24', '炮弹堆');
  for (const [x, y] of [[q(0), q(0)], [q(1), q(1)], [q(1, 2), q(1, 2)], [q(24), q(70)]] as const) {
    check(pyramid(x).eq(sq(y)), '炮弹的点');
    check(onCurve(short(-36, 0), [q(12).mul(x).add(q(6)), q(72).mul(y)]), '换坐标');
  }
  check([q(1), q(1, 2), q(24)].every((x) => pyramid(x).eq(sq(q(3).mul(x).sub(q(2))))), '第二条直线');

  // 加法：开头的路和结合律
  const e = short(-36, 0);
  const [P, R2, R]: Point[] = [[q(-3), q(9)], [q(-2), q(8)], [q(18), q(72)]] as Point[];
  if (P === undefined || R2 === undefined || R === undefined) throw new Error('取点');
  check(show(add(e, [q(6), q(0)], R)) === '(12, -36)', '第一次相加');
  check(show(add(e, [q(12), q(-36)], R)) === '(294, -5040)', '第二次相加');
  check(show(add(e, P, R2)) === '(6, 0)' && show(add(e, R2, R)) === '(-144/25, 504/125)', '结合律的中间两步');
  check(show(add(e, add(e, P, R2), R)) === '(12, -36)' && show(add(e, P, add(e, R2, R))) === '(12, -36)', '结合律');

  // 去掉判别式的条件：有结点的曲线上，过结点的直线
  for (const m of [q(1), q(2), q(5, 3), q(-7, 2)]) {
    const x = sq(m).sub(q(2));
    const y = m.mul(x.sub(q(1)));
    check(sq(y).eq(cube(x).sub(q(3).mul(x)).add(q(2))), '结点');
  }

  // 三角形和曲线
  const six = q(6);
  const start: [Q, Q, Q] = [q(3), q(4), q(5)];
  let [a, b, c] = start;
  const twos = (v: bigint): number => { let [k, w] = [0, absBig(v)]; while (w % 2n === 0n) { w /= 2n; k++; } return k; };
  let exponent = twos(c.n) - twos(c.d);
  for (let step = 1; step <= 5; step++) {
    const p: Point = [sq(c.div(q(2))), c.mul(sq(a).sub(sq(b))).div(q(8))];
    check(onCurve(e, p), '三角形给的点');
    // 倍点的横坐标等于 (c/2)²
    [a, b, c] = triangle(six, p);
    const twice = add(e, p, p);
    check(twice !== null && twice[0].eq(sq(c.div(q(2)))), '机器画的是切线');
    if (step === 1) check(`${a} ${b} ${c}` === '7/10 120/7 1201/70', '3、4、5 走一圈');
    check(twos(c.n) - twos(c.d) === exponent - 1, '分母多一个 2');
    exponent--;
  }

  // 157
  const [u, v] = [q(411340519227716149383203n, 21666555693714761309610n), q(6803298487826435051217540n, 411340519227716149383203n)];
  const w2 = sq(u).add(sq(v));
  check(u.mul(v).eq(q(314)) && w2.isSquare() && String(squareRoot(w2.n)).length === 48, '157');

  // 换成余数
  const five = pointsMod(1, 1, 5);
  check(five.length === 9 && five.slice(1).map(String).join(' ') === '0,1 0,4 2,1 2,4 3,1 3,4 4,2 4,3', '模 5');
  check(String(addMod(1, 5, [0, 1], [2, 1])) === '3,4', '模 5 的加法');
  for (const x of five) for (const y of five) for (const z of five)
    check(String(addMod(1, 5, addMod(1, 5, x, y), z)) === String(addMod(1, 5, x, addMod(1, 5, y, z))), '模 5 的结合律');

  // 例 1
  const bachet = short(0, -2);
  const B: Point = [q(3), q(5)];
  const twiceB = add(bachet, B, B);
  check(show(twiceB) === '(129/100, -383/1000)', '例 1');
  const fourB = add(bachet, twiceB, twiceB);
  check(fourB !== null && fourB[0].d === 7660n ** 2n && String(fourB[0].n).length === 10, '例 1：再画一次');

  // 例 2
  const f = short(-25, 0);
  const S: Point = [q(-4), q(6)];
  check(onCurve(f, S) && triangle(q(5), S).join(' ') === '3/2 20/3 41/6', '例 2：第一个');
  const twiceS = add(f, S, S);
  check(twiceS !== null && String(twiceS[0]) === '1681/144' && String(twiceS[1].abs()) === '62279/1728', '例 2：倍点');
  check(triangle(q(5), twiceS).map(String).join(' ') === [q(1519, 492), q(4920, 1519), q(3344161, 747348)].map(String).join(' '), '例 2：第二个');
}

// ---------------------------------------------------------------------------
// 难题、思考题
// ---------------------------------------------------------------------------

/** 过 x³ + y³ = 9 上两点的直线（同一点画切线）的第三个交点：直接解参数的三次方程，不用题里的公式。 */
function thirdOnNine(p: readonly [Q, Q], r: readonly [Q, Q]): [Q, Q] {
  const same = p[0].eq(r[0]) && p[1].eq(r[1]);
  const [dx, dy] = same ? [sq(p[1]), sq(p[0]).neg()] : [r[0].sub(p[0]), r[1].sub(p[1])];
  // 参数 t：t³ 和 t² 的系数给出三个根的和；已知的根是 0、0 或 0、1
  const top = cube(dx).add(cube(dy));
  const second = q(3).mul(p[0].mul(sq(dx)).add(p[1].mul(sq(dy))));
  const t = second.neg().div(top).sub(q(same ? 0 : 1));
  const out: [Q, Q] = [p[0].add(t.mul(dx)), p[1].add(t.mul(dy))];
  check(cube(out[0]).add(cube(out[1])).eq(q(9)), '药瓶：在曲线上');
  return out;
}

function checkHardProblems(): void {
  // p5
  const tangent = (p: readonly [Q, Q]): [Q, Q] => thirdOnNine(p, p);
  const [A, B] = [tangent([q(2), q(1)]), tangent(tangent([q(2), q(1)]))];
  check(A.join() === '20/7,-17/7' && B.join() === '-36520/90391,188479/90391', 'p5：A、B');
  for (const [x, y] of [[q(2), q(1)], A, B] as const) {
    const [x3, y3] = [cube(x), cube(y)];
    const formula = [x.mul(x3.add(q(2).mul(y3))).div(x3.sub(y3)), y.mul(q(2).mul(x3).add(y3)).div(x3.sub(y3)).neg()];
    check(formula.join() === tangent([x, y]).join(), 'p5：切线公式');
  }
  const C = tangent(B);
  check(C.join() === '487267171714352336560/609623835676137297449,1243617733990094836481/609623835676137297449', 'p5：第三次');
  check(String(C[0].d).length === 21, 'p5：21 位');
  check(thirdOnNine(A, B).join() === A.join(), 'p5：不对调就回到 A');
  const swapped: [Q, Q] = [B[1], B[0]];
  const dudeney = thirdOnNine(A, swapped);
  check(dudeney.join() === '415280564497/348671682660,676702467503/348671682660', 'p5：杜德尼');
  check(q(258260, 90391).eq(A[0]) && q(-219521, 90391).eq(A[1]) && 188479 - 258260 === -69781 && -36520 + 219521 === 183001, 'p5：通分');
  check(A[0].add(q(107500247219n, 49810240380n).mul(q(-69781, 90391))).eq(dudeney[0]), 'p5：u');
  const phial = dudeney.map((x) => x.toNumber().toFixed(3)).join();
  check(phial === '1.191,1.941', `p5：近似值 ${phial}`);

  // p6
  check(triangle(q(6), [q(18), q(72)]).join() === '4,3,5' && triangle(q(6), [q(294), q(5040)]).join() === '120/7,7/10,1201/70', 'p6（1）');
  const layer = (a: Q, b: Q, c: Q): Q => {
    const n = a.add(c).sub(b).div(q(2).mul(b));
    check(pyramid(n).eq(sq(a.add(c).div(sq(b)))), 'p6（2）');
    return n;
  };
  check(layer(q(4), q(3), q(5)).eq(q(1)) && layer(q(3), q(4), q(5)).eq(q(1, 2)), 'p6：1 层');
  let [a, b, c]: [Q, Q, Q] = [q(4), q(3), q(5)];
  const found: string[] = [];
  for (let step = 1; step <= 4; step++) {
    const gap = sq(a).sub(sq(b));
    const next: [Q, Q, Q] = [q(24).mul(c).div(gap), gap.div(q(2).mul(c)), sq(sq(c)).add(q(576)).div(q(2).mul(c).mul(gap))];
    check(sq(next[0]).add(sq(next[1])).eq(sq(next[2])) && next[0].mul(next[1]).eq(q(12)), 'p6：新三角形');
    const n = layer(next[0], next[1], next[2]);
    check(n.eq(q(24).div(sq(a.sub(b)))), 'p6（3）');
    check(layer(next[1], next[0], next[2]).eq(sq(a.sub(b)).div(q(48))), 'p6：换另一条直角边');
    found.push(String(n));
    [a, b, c] = next[0].sub(next[1]).n > 0n ? next : [next[1], next[0], next[2]];
  }
  check(found[0] === '24' && found[1] === '117600/1324801' && 1151 ** 2 === 1324801, `p6（4）${found.join(' ')}`);

  // p7：只连线、画切线，不翻
  const reach = 60;
  const closure = (seeds: number[]): Set<number> => {
    const have = new Set(seeds);
    for (let grew = true; grew; ) {
      grew = false;
      const now = [...have];
      for (const i of now) for (const j of now) {
        const k = -(i + j);
        if (Math.abs(k) <= reach && !have.has(k)) { have.add(k); grew = true; }
      }
    }
    return have;
  };
  const alone = closure([1]);
  for (let k = -reach; k <= reach; k++) check(alone.has(k) === (mod(k, 3) === 1), `p7（2）：${k}`);
  for (const seeds of [[1, 0], [1, -1], [1, 2]]) check(closure(seeds).size === 2 * reach + 1, `p7（3）：${seeds.join()}`);

  // p8
  const fruit: Cubic = { a2: q(109), a4: q(224), a6: q(0) };
  const start: Point = [q(-4), q(-28)];
  const fruitSum = (x: bigint, y: bigint, z: bigint): Q => q(x, y + z).add(q(y, x + z)).add(q(z, x + y));
  const image = (x: bigint, y: bigint, z: bigint): Point => {
    const under = 6n * (x + y) - z;
    return [q(-28n * (x + y + 2n * z), under), q(364n * (x - y), under)];
  };
  check(onCurve(fruit, start) && show(image(4n, 11n, -1n)) === '(-4, -28)', 'p8：P');
  let kP: Point = null;
  const digits: number[] = [];
  const firstPositive: number[] = [];
  for (let k = 1; k <= 11; k++) {
    kP = add(fruit, kP, start);
    if (kP === null) throw new Error('p8：P 走回来了');
    const [x, y] = kP;
    const ratio = [q(56).sub(x).add(y), q(56).sub(x).sub(y), q(-12).mul(x).sub(q(56))];
    const common = ratio.reduce((m, r) => (m * r.d) / gcd(m, r.d), 1n);
    let abc = ratio.map((r) => (r.n * common) / r.d);
    const g = abc.reduce((m, r) => gcd(m, r), 0n);
    abc = abc.map((r) => r / g);
    const [s, t, r] = abc as [bigint, bigint, bigint];
    check(fruitSum(s, t, r).eq(q(4)) && show(image(s, t, r)) === show(kP), 'p8：换回来');
    check((x.n < 0n) === (k % 2 === 1), 'p8：奇数倍在圈上');
    const positive = abc.every((m) => m > 0n) || abc.every((m) => m < 0n);
    if (positive) firstPositive.push(k);
    const lengths = abc.map((m) => String(absBig(m)).length);
    if (k <= 9) digits.push(Math.max(...lengths));
    if (k === 9) check([...lengths].sort((m, n) => m - n).join() === '79,80,81', 'p8：79、80、81 位');
  }
  check(firstPositive[0] === 9 && digits.join() === '2,4,9,16,25,36,49,64,81', `p8：位数 ${digits.join()}`);
  const root = (7 + Math.sqrt(65)) / 2;
  check(root.toFixed(2) === '7.53' && Math.abs(root / 2 + 2 / (root + 1) - 4) < 1e-12, 'p8（5）');
}

export const verification: Verification = {
  lesson: 'math.number-theory.elliptic-curves',
  notes: {
    p1: '五个数逐个找有理数 s（分母到 60），B、C、D、E 各找到一组；A 找不到，另由 1 不是同余数证（见文件开头）',
    p2: '分母不超过 12 的有理点穷举，挑出和两个已知点共线的，只有一个',
    p3: 'k 从 −20 到 20 逐个看约掉一个 y 以后的常数项，只有一个 k 是 0；再在正有理数里穷举 y，代回原式',
    p4: 'k、d 从 1 到 58 穷举，恰好一组；另在模 71、59 个点的真曲线上照这组数签名，r、s 都对得上',
  },
  compute() {
    checkLesson();
    checkHardProblems();

    // p1
    const options = [q(4), q(24), q(20), q(30), q(1, 5)];
    const answers = options.map((n) => threeSquares(n, 60));
    check(threeSquares(q(5), 12)?.toString() === '41/12', 'p1：斐波那契的答案');
    const p1 = answers.flatMap((s, k) => (s === null ? [k + 1] : []));

    // p2
    const third = taxicabThird(12);
    check(third.length === 1, 'p2：不止一个');
    const taxi = (third[0] ?? []).map((x) => x.toNumber());

    // p3
    const ks = Array.from({ length: 41 }, (_, k) => k - 20).filter((k) => constantTerm(q(k)).eq(q(0)));
    check(ks.length === 1, 'p3：k 不止一个');
    const k3 = ks[0] ?? Number.NaN;
    const ys: Q[] = [];
    for (let d = 1; d <= 60; d++) for (let n = 1; n < 6 * d; n++) if (gcd(BigInt(n), BigInt(d)) === 1n && diophantus(q(k3), q(n, d)).eq(q(0))) ys.push(q(n, d));
    const y3 = ys[0];
    if (ys.length !== 1 || y3 === undefined) throw new Error('p3：y');
    const x3 = q(k3).mul(y3).sub(q(1));
    check(y3.mul(q(6).sub(y3)).eq(cube(x3).sub(x3)) && x3.n > 0n, 'p3：代回去');
    // 换成 2 时剩下 8y² − 11y − 2 = 0，判别式不是平方数
    for (const y of [q(1), q(2), q(5)]) check(diophantus(q(2), y).eq(q(8).mul(sq(y)).sub(q(11).mul(y)).sub(q(2))), 'p3：丢番图先试的');
    check(!q(11 * 11 + 64).isSquare(), 'p3：根不是有理数');

    // p4
    const n = 59;
    const keys: number[][] = [];
    for (let k = 1; k < n; k++)
      for (let d = 1; d < n; d++)
        if (mod(26 * k - 31 - 15 * d, n) === 0 && mod(13 * k - 20 - 15 * d, n) === 0) keys.push([k, d]);
    check(keys.length === 1, 'p4：不止一组');
    const [k4, d4] = keys[0] as [number, number];
    check(pointsMod(1, 1, 71).length === 59, 'p4：曲线的点数');
    let kG: ModPoint = null;
    for (let i = 0; i < k4; i++) kG = addMod(1, 71, kG, [0, 1]);
    check(kG !== null && kG[0] % n === 15, 'p4：r');
    for (const [h, s] of [[31, 26], [20, 13]] as const) check(mod(inverse(k4, n) * (h + 15 * d4), n) === s, 'p4：s');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: taxi },
      p3: { type: 'tuple', value: [k3, y3.toNumber(), x3.toNumber()] },
      p4: { type: 'tuple', value: [k4, d4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
