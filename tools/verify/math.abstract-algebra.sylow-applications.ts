// 独立验算 math.abstract-algebra.sylow-applications 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.sylow-applications.ts
//
// 造法：
// - p1：两种办法。甲：把四张、五张牌真摆开，每步对调两对，一步步搜出所有走得到的样子。
//   乙：求出 A_4、A_5 的全部子群，在正规的里面找含全部「对调两对」的最小一个。
// - p2：两种办法，都把 50 以内的合数逐个扫一遍。甲：落选的，真造出第二个群；留下的，查 pq 定理的条件。
//   乙：n 个元素的群只有一种，当且仅当 n 和 φ(n) 互素（已知的定理）。
// - p3：两种办法。甲：取最少的个数数元素，三样工具逐样查。乙：把每组候选个数全枚举，看有没有一组过得了关，
//   求候选、查阶乘、数位子都另写，位子数得更严；120 再由 S_5 真的数出 n_2、n_3、n_5，证明这组个数凑得到一起。
// - p4：两种办法。甲：由正二十面体的 12 个顶点真造出 60 个旋转矩阵，逐个求轴和重数，数轴。
//   乙：只用题面的条件，枚举三种轴的根数，用第三定理、「单群整除 k!」筛，只剩一组。
//
// 另外核讲解、例题、图和难题、思考题里的数（不对时直接抛错，不参与比对），见各个 check 开头的函数：
// - 60 以下的清点表、交错群共轭类断开的定理（n = 2 到 6 逐个比对）、A_5 的拼数；例 1 的 21 种、168 种换法，例 2 的 56 种动作。
// - 三张 SVG 里的数和位置。
// - p5 的两个同构（5 个立方体真的转一遍）；p6 过不了关的数、112 和 A_7；p7 剩下的 15 个、7 个，200 以内三样工具划不掉的 7 个；p8 的三个 8 元群、1023 个元素的不交换群。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

function must(ok: boolean, msg: string): void {
  if (!ok) throw new Error(msg);
}

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const divisors = (n: number): number[] => range(n).map((i) => i + 1).filter((d) => n % d === 0);
const isPrime = (n: number): boolean => n > 1 && divisors(n).length === 2;
const primesOf = (n: number): number[] => divisors(n).filter(isPrime);

/** 第三定理留下的 n_p 候选。 */
function candidates(n: number, p: number): number[] {
  let m = n;
  while (m % p === 0) m /= p;
  return divisors(m).filter((d) => d % p === 1);
}

// ---------------------------------------------------------------------------
// 置换群
// ---------------------------------------------------------------------------
type Perm = readonly number[];
const key = (p: Perm): string => p.join(',');
/** 先做 b 再做 a。 */
const mul = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const inverse = (a: Perm): Perm => range(a.length).map((i) => a.indexOf(i));
const conj = (g: Perm, x: Perm): Perm => mul(mul(g, x), inverse(g));

function allPerms(n: number): Perm[] {
  if (n === 0) return [[]];
  return allPerms(n - 1).flatMap((p) => range(n).map((i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}
function isEven(p: Perm): boolean {
  let inv = 0;
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) inv++;
  return inv % 2 === 0;
}
function permOrder(p: Perm): number {
  const e = key(range(p.length));
  let k = 1;
  for (let q = p; key(q) !== e; q = mul(q, p)) k++;
  return k;
}
/** 几个置换生成的子群（按键排序去重）。 */
function generate(gens: Perm[], n: number): Perm[] {
  const e: Perm = range(n);
  const seen = new Map<string, Perm>([[key(e), e]]);
  const queue: Perm[] = [e];
  for (const x of queue)
    for (const g of gens) {
      const y = mul(g, x);
      if (!seen.has(key(y))) {
        seen.set(key(y), y);
        queue.push(y);
      }
    }
  return queue;
}
const setKey = (s: Perm[]): string => s.map(key).sort().join('|');

/** 一个小群的全部子群：从一个元素生成的开始，不断并上一个元素再生成，到不再变多。 */
function allSubgroups(g: Perm[]): Perm[][] {
  const n = g[0].length;
  const found = new Map<string, Perm[]>();
  const queue: Perm[][] = [];
  const add = (s: Perm[]): void => {
    const k = setKey(s);
    if (!found.has(k)) {
      found.set(k, s);
      queue.push(s);
    }
  };
  add(generate([], n));
  for (const s of queue) {
    const inside = new Set(s.map(key));
    for (const x of g) if (!inside.has(key(x))) add(generate([...s, x], n));
  }
  return [...found.values()];
}
function isNormal(sub: Perm[], g: Perm[]): boolean {
  const s = new Set(sub.map(key));
  return g.every((a) => sub.every((x) => s.has(key(conj(a, x)))));
}
function classesOf(g: Perm[]): Perm[][] {
  const seen = new Set<string>();
  const out: Perm[][] = [];
  for (const x of g) {
    if (seen.has(key(x))) continue;
    const c = new Map(g.map((a) => conj(a, x)).map((y): [string, Perm] => [key(y), y]));
    for (const k of c.keys()) seen.add(k);
    out.push([...c.values()]);
  }
  return out;
}
/** 单群：每个不是 e 的共轭类都生成整个群。 */
const isSimple = (g: Perm[]): boolean => g.length > 1 && classesOf(g).every((c) => c.length === 1 && permOrder(c[0]) === 1 ? true : generate(c, g[0].length).length === g.length);

const A5 = allPerms(5).filter(isEven);

/** 每步挑四个位置、分成两对、各自对调，从开始的样子起搜出全部走得到的样子。 */
function reachable(n: number): number {
  const steps: [number, number, number, number][] = [];
  for (const a of range(n)) for (const b of range(n)) for (const c of range(n)) for (const d of range(n))
    if (a < b && c < d && a < c && new Set([a, b, c, d]).size === 4) steps.push([a, b, c, d]);
  const start = 'ABCDE'.slice(0, n);
  const seen = new Set([start]);
  for (const s of seen)
    for (const [a, b, c, d] of steps) {
      const x = [...s];
      [x[a], x[b], x[c], x[d]] = [x[b], x[a], x[d], x[c]];
      seen.add(x.join(''));
    }
  return seen.size;
}

function p1(): number[] {
  const byWalking = [4, 5].map(reachable);
  const byNormal = [4, 5].map((n) => {
    const An = allPerms(n).filter(isEven);
    const swaps = An.filter((x) => permOrder(x) === 2).map(key);
    must(swaps.length === (n === 4 ? 3 : 15), '对调两对的置换有 3 个、15 个');
    const normal = allSubgroups(An).filter((s) => isNormal(s, An));
    must(normal.length === (n === 4 ? 3 : 2), 'A_4 有 3 个正规子群，A_5 只有 2 个');
    return Math.min(...normal.filter((s) => swaps.every((k) => s.some((x) => key(x) === k))).map((s) => s.length));
  });
  must(byWalking.join() === byNormal.join(), '第 1 题：两种办法一致');
  // 解答里的例子：先对调 2、3 和 4、5 两对位置，再对调 1、2 和 4、5，前三张转一圈，4、5 不动。
  const both = mul([1, 0, 2, 4, 3], [0, 2, 1, 4, 3]);
  must(permOrder(both) === 3 && both[3] === 3 && both[4] === 4, '第 1 题解答：前三张转一圈');
  return byWalking;
}

/** 循环群 Z_a × Z_b × … 里各元素的阶，排好序。 */
function abelianOrders(parts: number[]): string {
  let all: number[] = [1];
  const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;
  for (const m of parts) all = all.flatMap((o) => range(m).map((x) => lcm(o, m / gcd(m, x))));
  return all.sort((a, b) => a - b).join();
}
/** 模 q 的 x ↦ ax + b，a 取 r 的各次幂。 */
function affineGroup(q: number, r: number): Perm[] {
  return generate([range(q).map((x) => (x + 1) % q), range(q).map((x) => (r * x) % q)], q);
}
const phi = (n: number): number => range(n).filter((i) => gcd(i + 1, n) === 1).length;

/** n 个元素的群里，造得出一个和 Z_n 不同构的吗？照解答的三种造法试。 */
function hasSecondGroup(n: number): boolean {
  const cyclic = abelianOrders([n]);
  const sq = primesOf(n).find((p) => n % (p * p) === 0);
  if (sq !== undefined) return abelianOrders([sq, n / sq]) !== cyclic;
  for (const q of primesOf(n)) for (const p of primesOf(n)) {
    if ((q - 1) % p !== 0) continue;
    const r = range(q).slice(2).find((a) => range(p).reduce((x) => (x * a) % q, 1) === 1);
    must(r !== undefined, '有 p 阶的乘数');
    const g = affineGroup(q, r as number);
    must(g.length === p * q && !g.every((x) => g.every((y) => key(mul(x, y)) === key(mul(y, x)))), `${p * q} 个元素、不交换`);
    return true; // 和 Z_{n/pq} 作直积，仍不交换
  }
  return false;
}

function p2(): number[] {
  const composites = range(51).filter((n) => n > 1 && !isPrime(n));
  const byBuilding = composites.filter((n) => !hasSecondGroup(n));
  for (const n of byBuilding) must(primesOf(n).length === 2 && primesOf(n).every((p) => candidates(n, p).join() === '1'), `${n}：两种西罗子群各只有一个`);
  const byTheorem = composites.filter((n) => gcd(n, phi(n)) === 1);
  must(byBuilding.join() === byTheorem.join(), '第 2 题：两种办法一致');
  // 提示里的话：不含平方因子的偶数，正 n/2 边形的对称恰有 n 个、不交换；划掉两类以后剩五个；45 的西罗子群都正规，却有两种。
  const squareFree = composites.filter((n) => primesOf(n).every((p) => n % (p * p) !== 0));
  for (const n of squareFree.filter((k) => k % 2 === 0)) {
    const d = affineGroup(n / 2, n / 2 - 1);
    must(d.length === n && !d.every((x) => d.every((y) => key(mul(x, y)) === key(mul(y, x)))), `正 ${n / 2} 边形的对称`);
  }
  must(squareFree.filter((n) => n % 2 === 1).join() === '15,21,33,35,39', '剩下的五个');
  must(candidates(45, 3).join() === '1' && candidates(45, 5).join() === '1' && abelianOrders([9, 5]) !== abelianOrders([3, 3, 5]), '45 的候选和两种群');
  return [byBuilding.length, Math.max(...byBuilding)];
}

/** 讲解的三样工具划不划得掉 n（n 至少有两种素因数）。甲：各取过得了「整除 k!」的最小候选。 */
function crossedOff(n: number): boolean {
  const ps = primesOf(n);
  const left = ps.map((p) => candidates(n, p).filter((k) => k > 1 && dividesFactorial(n, k)));
  if (left.some((c) => c.length === 0)) return true;
  const used = ps.reduce((s, p, i) => s + (pPart(n, p) === p ? left[i][0] * (p - 1) : 0), 0);
  const rest = n - used;
  return rest < 1 || ps.some((p) => pPart(n, p) > p && rest <= pPart(n, p));
}
/**
 * 乙：把每组候选个数全枚举，没有一组过得了关才算划掉。不和甲共用算法：
 * 候选在 n 的全部因数里找；整除 k! 用勒让德公式比指数；
 * 位子按「两个不同的西罗 p 子群至少占 2p^a − p^(a−1) 个元素」来数，比甲更严。
 */
function crossedOffByEnumeration(n: number): boolean {
  const parts = new Map<number, number>();
  for (let p = 2, m = n; m > 1; p++) for (; m % p === 0; m /= p) parts.set(p, (parts.get(p) ?? 0) + 1);
  const inFactorial = (k: number, p: number): number => (k < p ? 0 : Math.floor(k / p) + inFactorial(Math.floor(k / p), p));
  // 每一项是一组个数至少要占的位子，e 先占一个。
  let needs = [1];
  for (const [p, a] of parts) {
    const ks: number[] = [];
    for (let k = p + 1; k <= n; k += p) if (n % k === 0 && [...parts].every(([r, b]) => inFactorial(k, r) >= b)) ks.push(k);
    needs = needs.flatMap((s) => ks.map((k) => s + (a === 1 ? k * (p - 1) : 2 * p ** a - p ** (a - 1) - 1)));
  }
  return !needs.some((s) => s <= n);
}
function dividesFactorial(n: number, k: number): boolean {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * i) % n;
  return r === 0;
}

function p3(): number[] {
  const options = [105, 120, 132];
  for (const n of options) must(primesOf(n).every((p) => candidates(n, p).length > 1), `${n}：哪种西罗子群都不是非得只有一个`);
  const stuck = options.filter((n) => !crossedOff(n));
  must(stuck.length === 1 && stuck.join() === options.filter((n) => !crossedOffByEnumeration(n)).join(), '第 3 题：两种办法一致');
  const n5 = candidates(stuck[0], 5).filter((k) => k > 1);
  must(n5.length === 1, 'n_5 只剩一个候选');
  // 105、132 的数。
  must(candidates(105, 5).join() === '1,21' && candidates(105, 7).join() === '1,15' && 21 * 4 + 15 * 6 === 174, '105');
  must(candidates(132, 11).join() === '1,12' && candidates(132, 3).join() === '1,4,22' && 132 - 120 - 8 === 4, '132');
  // S_5 真的数一遍：每个素数的西罗子群个数，由「两个元素、三个元素生成的子群」里挑元素个数合适的。
  const S5 = allPerms(5);
  const bySize = (size: number): number => {
    const elems = S5.filter((x) => size % permOrder(x) === 0);
    const found = new Set<string>();
    for (const x of elems) for (const y of elems) {
      const g = generate([x, y], 5);
      if (g.length === size) found.add(setKey(g));
    }
    return found.size;
  };
  must(S5.length === 120 && [8, 3, 5].map(bySize).join() === '15,10,6', 'S_5 的 n_2、n_3、n_5');
  must(S5.filter((x) => permOrder(x) === 5).length === n5[0] * 4, 'S_5 里阶是 5 的元素一样多');
  return [stuck[0], n5[0] * 4];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------
type Vec = readonly [number, number, number];
const PHI = (1 + Math.sqrt(5)) / 2;
const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const near = (x: number, y: number): boolean => Math.abs(x - y) < 1e-9;
const det3 = (a: Vec, b: Vec, c: Vec): number => dot(a, cross(b, c));

/** 正二十面体的旋转，写成 12 个顶点的置换。 */
function icosahedronRotations(): Perm[] {
  const v: Vec[] = [1, -1].flatMap((s) => [1, -1].flatMap((t): Vec[] => [[0, s, t * PHI], [s, t * PHI, 0], [t * PHI, 0, s]]));
  const edge = (a: Vec, b: Vec): boolean => near(dot(a, b), PHI);
  // 一个三角面的三个顶点送到任一个三角面的三个顶点（保持定向），线性延拓。
  const tri: number[][] = [];
  for (const i of range(12)) for (const j of range(12)) for (const k of range(12))
    if (edge(v[i], v[j]) && edge(v[j], v[k]) && edge(v[i], v[k]) && det3(v[i], v[j], v[k]) > 0) tri.push([i, j, k]);
  const [a, b, c] = tri[0].map((i) => v[i]);
  const d = det3(a, b, c);
  const coords = v.map((x) => [det3(x, b, c) / d, det3(a, x, c) / d, det3(a, b, x) / d]);
  return tri.map(([i, j, k]) =>
    coords.map(([x, y, z]) => {
      const image = [0, 1, 2].map((t) => x * v[i][t] + y * v[j][t] + z * v[k][t]);
      const hit = v.findIndex((u) => u.every((ut, t) => near(ut, image[t])));
      must(hit >= 0, '旋转把顶点送到顶点');
      return hit;
    }),
  );
}

/** 同一根轴上的旋转（连同不转）是一个循环子群：极大循环子群和轴一一对应。 */
function axisCounts(g: Perm[]): number[] {
  const n = g[0].length;
  const cyclic = new Map<string, number>();
  for (const x of g) if (permOrder(x) > 1) cyclic.set(setKey(generate([x], n)), permOrder(x));
  const orders = [...cyclic.values()];
  return [5, 3, 2].map((k) => orders.filter((o) => o === k).length);
}

function p4(): number[] {
  const g = icosahedronRotations();
  must(g.length === 60 && new Set(g.map(key)).size === 60 && isSimple(g), '60 个旋转组成单群');
  const byShape = axisCounts(g);
  // 乙：不看形状。五重、三重轴的根数是 n_5、n_3，过得了第三定理、又大于 1，并且 60 整除 k!。
  const ok = (p: number): number[] => candidates(60, p).filter((k) => k > 1 && factorial(k) % 60 === 0);
  const solutions = ok(5).flatMap((f) => ok(3).map((t) => [f, t, 59 - 4 * f - 2 * t])).filter((s) => s[2] >= 0);
  must(solutions.length === 1 && solutions[0].join() === byShape.join(), '第 4 题：两种办法一致');
  return byShape;
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------
const TABLE: Record<number, number[]> = {
  3: [6, 18, 54], 5: [10, 15, 20, 40, 45, 50], 7: [14, 21, 28, 35, 42], 11: [22, 33, 44, 55],
  13: [26, 39, 52], 17: [34, 51], 19: [38, 57], 23: [46], 29: [58],
};
const PRIME_POWERS = [4, 8, 9, 16, 25, 27, 32, 49];
const HARD = [12, 24, 30, 36, 48, 56];

function checkLesson(): void {
  const composite = range(60).filter((n) => n > 1 && !isPrime(n));
  must(composite.length === 41, '60 以下的合数有 41 个');
  must(composite.filter((n) => primesOf(n).length === 1).join() === PRIME_POWERS.join(), '素数幂 8 个');
  for (const [p, list] of Object.entries(TABLE)) for (const n of list) must(candidates(n, Number(p)).join() === '1', `表：${n} 的 n_${p}`);
  const listed = Object.values(TABLE).flat();
  must(listed.length === 27 && new Set([...listed, ...PRIME_POWERS, ...HARD]).size === 41, '表 27 个，剩 6 个');
  const stuck = composite.filter((n) => primesOf(n).length > 1 && primesOf(n).every((p) => candidates(n, p).length > 1));
  must(stuck.join() === HARD.join(), '候选都不止 1 的正好是那六个');
  must(candidates(30, 3).join() === '1,10' && candidates(30, 5).join() === '1,6' && candidates(30, 2).length === 4, '30');
  must(candidates(36, 3).join() === '1,4' && candidates(36, 2).join() === '1,3,9', '36');
  must(candidates(56, 7).join() === '1,8' && candidates(56, 2).join() === '1,7', '56');
  must(candidates(99, 3).join() === '1' && candidates(99, 11).join() === '1', '99');

  // S_4 的三个 8 元子群两两共用 4 个元素。
  const S4 = allPerms(4);
  const eights = allSubgroups(S4).filter((s) => s.length === 8).map((s) => new Set(s.map(key)));
  must(eights.length === 3 && [[0, 1], [0, 2], [1, 2]].every(([i, j]) => [...eights[i]].filter((k) => eights[j].has(k)).length === 4), 'S_4 的西罗 2 子群');

  // 交错群的共轭类：对 n = 2 到 6，每个 x 照定理的判据和真求出的类比对。
  for (let n = 2; n <= 6; n++) {
    const Sn = allPerms(n);
    const An = Sn.filter(isEven);
    const split = classesOf(An);
    for (const c of classesOf(Sn)) {
      const x = c[0];
      if (!isEven(x)) continue;
      const odd = Sn.some((r) => !isEven(r) && key(mul(r, x)) === key(mul(x, r)));
      const inside = new Set(c.map(key));
      const parts = split.filter((d) => inside.has(key(d[0])));
      must(odd ? parts.length === 1 : parts.length === 2 && parts.every((d) => d.length * 2 === c.length), `A_${n} 的类`);
    }
  }
  must(classesOf(A5).map((c) => c.length).sort((a, b) => a - b).join() === '1,12,12,15,20', 'A_5 的类');
  must(classesOf(S4.filter(isEven)).map((c) => c.length).sort((a, b) => a - b).join() === '1,3,4,4', 'A_4 的类');
  const sums = new Set(range(16).map((m) => 1 + [12, 12, 15, 20].reduce((s, v, i) => s + ((m >> i) & 1 ? v : 0), 0)));
  must([...sums].sort((a, b) => a - b).join() === '1,13,16,21,25,28,33,36,40,45,48,60', 'A_5 的拼数');
}

const DAY = (b: number): number[] => [1, 2, 4].map((k) => (k + b) % 7).sort();

function checkExamples(): void {
  const days = range(7).map(DAY);
  const dayKeys = new Set(days.map((d) => d.join()));
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) must(days.filter((d) => d.includes(i) && d.includes(j)).length === 1, `例 1：${i}、${j} 同班一次`);
  must([...DAY(3)].join() === '0,4,5', '例 1：第 3 天');
  const affine = [1, 2, 4].flatMap((a) => range(7).map((b): Perm => range(7).map((x) => (a * x + b) % 7)));
  must(new Set(affine.map(key)).size === 21 && generate(affine, 7).length === 21, '例 1：21 种');
  const keeps = (p: Perm): boolean => days.every((d) => dayKeys.has(d.map((x) => p[x]).sort().join()));
  must(affine.every(keeps), '例 1：换完还是这张表');
  const full = allPerms(7).filter(keeps);
  must(full.length === 168 && isSimple(full), '例 1：168 种，单群');

  // 例 2：动作写成 7 盏灯 14 个（灯，亮灭）状态上的置换。灯在第 i 位、亮灭 s，记作 2i + s。
  const press = (set: number[]): Perm => range(14).map((k) => (set.includes(k >> 1) ? k ^ 1 : k));
  const turn = (r: number): Perm => range(14).map((k) => 2 * (((k >> 1) + r) % 7) + (k & 1));
  const off = [[] as number[], ...days.map((d) => range(7).filter((x) => !d.includes(x)))];
  const moves = off.flatMap((s) => range(7).map((r) => mul(turn(r), press(s))));
  must(new Set(moves.map(key)).size === 56 && generate(moves, 14).length === 56, '例 2：56 种成群');
  must(moves.filter((m) => permOrder(m) === 7).length === 48, '例 2：48 个 7 阶');
}

// ---------------------------------------------------------------------------
// 图：从 SVG 源码里读数，和重新算出的比对
// ---------------------------------------------------------------------------
function checkFigures(): void {
  const dir = path.join(ROOT, 'content', 'math', 'abstract-algebra', 'sylow-applications');
  const read = (name: string): string => fs.readFileSync(path.join(dir, name), 'utf8');

  const grid = read('up-to-sixty.svg');
  const rects = [...grid.matchAll(/<rect x="(\d+)" y="(\d+)" width="60"[^>]*>/g)];
  const labels = [...grid.matchAll(/font-size="15"[^>]*>(\d+)<\/text><text[^>]*font-size="12"[^>]*>(.*?)<\/text>/g)];
  must(rects.length === 60 && labels.length === 60, 'up-to-sixty.svg：60 格');
  labels.forEach(([, num, raw], i) => {
    const n = i + 1;
    const reason = raw.replace(/<[^>]*>/g, '');
    const [rect, x, y] = rects[i];
    must(Number(num) === n && Number(x) === 20 + 64 * (i % 10) && Number(y) === 16 + 52 * Math.floor(i / 10), `up-to-sixty.svg：第 ${n} 格的位置`);
    must(rect.includes('dasharray') === isPrime(n), `up-to-sixty.svg：${n} 的虚线`);
    must(rect.includes('accent') === (HARD.includes(n) || n === 60), `up-to-sixty.svg：${n} 的强调色`);
    const hit = /^n(\d+)=1$/.exec(reason);
    if (hit) must(candidates(n, Number(hit[1])).join() === '1' && primesOf(n).includes(Number(hit[1])), `up-to-sixty.svg：${n} 的理由`);
    else {
      const want = n === 1 ? '只有 e' : n === 60 ? '拆不开' : isPrime(n) ? '素数' : PRIME_POWERS.includes(n) ? '中心' : n === 30 || n === 56 ? '数元素' : '去作用';
      must(reason === want, `up-to-sixty.svg：${n} 写着「${reason}」`);
    }
  });

  const bars = read('class-sums.svg');
  const widths = [...bars.matchAll(/<rect x="\d+" y="36" width="(\d+)"/g)].map((m) => Number(m[1]) / 10);
  must(widths.join() === '1,12,12,15,20', 'class-sums.svg：五段的宽');
  const row = (y: number): number[] => [...bars.matchAll(new RegExp('<circle cx="(\\d+)" cy="' + y + '"', 'g'))].map((m) => (Number(m[1]) - 40) / 10);
  must(row(146).join() === '1,13,16,21,25,28,33,36,40,45,48,60' && row(192).join() === divisors(60).join(), 'class-sums.svg：两行刻度');

  const roster = read('roster.svg');
  const at = (cx: number, i: number): string => [cx + 96 * Math.sin((2 * Math.PI * i) / 7), 150 - 96 * Math.cos((2 * Math.PI * i) / 7)].map((v) => String(Math.round(v * 10) / 10)).join();
  const triangles = [...roster.matchAll(/<polygon points="([^"]*)"/g)].map((m) => m[1]).slice(-2);
  must(triangles.join(' | ') === [DAY(0), DAY(1)].map((d) => d.map((i) => at(510, i)).join(' ')).join(' | '), 'roster.svg：两个三角形');
}

// ---------------------------------------------------------------------------
// 难题、思考题
// ---------------------------------------------------------------------------
const pPart = (n: number, p: number): number => (n % p === 0 ? p * pPart(n / p, p) : 1);
/** 照第 6 题（1）的办法过不过得了关：有一个素数的候选只剩 1；或者 q 的候选除了 1 只剩最大的那个（数元素占满）。 */
const passesByCounting = (n: number, p: number, q: number): boolean =>
  candidates(n, p).length === 1 || candidates(n, q).every((k) => k === 1 || k === pPart(n, p));

function checkP5(): void {
  // 立方体：带号置换矩阵里行列式是 1 的 24 个，作用在四条体对角线上。
  const signs = range(8).map((m): Vec => [m & 1 ? -1 : 1, m & 2 ? -1 : 1, m & 4 ? -1 : 1]);
  const rotations = allPerms(3).flatMap((perm) => signs.filter((s) => s[0] * s[1] * s[2] * (isEven(perm) ? 1 : -1) === 1).map((s) => (v: Vec): Vec => [s[0] * v[perm[0]], s[1] * v[perm[1]], s[2] * v[perm[2]]]));
  const diagonals: Vec[] = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]];
  const images = rotations.map((r): Perm => diagonals.map((d) => diagonals.findIndex((x) => Math.abs(dot(x, r(d))) === 3)));
  must(rotations.length === 24 && new Set(images.map(key)).size === 24, '第 5 题（2）：同构');
  const fixed = (p: Perm): number => p.filter((x, i) => x === i).length;
  must(images.filter((p) => fixed(p) === 2).length === 6, '第 5 题（1）：对换 6 个');
  const axes: Vec[] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  must(rotations.filter((r) => axes.every((a) => Math.abs(dot(a, r(a))) === 1)).length === 4, '第 5 题（4）：三根轴都不动的有 4 个');

  // 正十二面体的 20 个顶点是正二十面体的 20 个面；一个立方体的 8 个顶点转来转去只有 5 个位置。
  const g = icosahedronRotations();
  const v: Vec[] = [1, -1].flatMap((s) => [1, -1].flatMap((t): Vec[] => [[0, s, t * PHI], [s, t * PHI, 0], [t * PHI, 0, s]]));
  const faces = range(12).flatMap((i) => range(i).flatMap((j) => range(j).map((k) => [k, j, i]))).filter(([i, j, k]) => near(dot(v[i], v[j]), PHI) && near(dot(v[j], v[k]), PHI) && near(dot(v[i], v[k]), PHI));
  const centre = (f: number[]): Vec => [0, 1, 2].map((t) => f.reduce((s, i) => s + v[i][t], 0)) as unknown as Vec;
  const cube = faces.filter((f) => centre(f).every((c) => near(Math.abs(c), Math.abs(centre(f)[0]))));
  must(faces.length === 20 && cube.length === 8, '第 5 题（3）：20 个顶点，立方体 8 个');
  const move = (c: number[][], r: Perm): string => c.map((f) => f.map((i) => r[i]).sort((a, b) => a - b).join('-')).sort().join('|');
  const cubes = [...new Set(g.map((r) => move(cube, r)))];
  must(cubes.length === 5, '第 5 题（3）：5 个立方体');
  const onCubes = g.map((r): Perm => cubes.map((c) => cubes.indexOf(move(c.split('|').map((f) => f.split('-').map(Number)), r))));
  must(new Set(onCubes.map(key)).size === 60 && onCubes.every(isEven), '第 5 题（3）：恰好是 A_5');
}

function checkP6(): void {
  const primes = range(200).filter(isPrime);
  const stuck = (a: number): number[] =>
    primes.slice(0, 12).flatMap((p) => primes.filter((q) => q !== p && !passesByCounting(p ** a * q, p, q)).map((q) => p ** a * q)).sort((x, y) => x - y);
  must(stuck(2).length === 0, '第 6 题（1）');
  must(stuck(3).join() === '24', '第 6 题（2）：只有 24');
  must(stuck(4).slice(0, 4).join() === '48,112,1053,19375', '第 6 题（3）：48、112、1053、19375');
  must(candidates(112, 2).join() === '1,7' && candidates(112, 7).join() === '1,8' && factorial(7) === 112 * 45 && factorial(8) === 112 * 360, '第 6 题（3）：112');
  must(factorial(7) / 2 === 2520 && 112 * 22 + 56 === 2520 && (factorial(8) / 2) % 112 === 0, '第 6 题（4）：112 不整除 |A_7|，整除 |A_8|');
  must(1053 === 3 ** 4 * 13 && !crossedOff(1053) && (factorial(13) / 2) % 1053 === 0 && candidates(1053, 3).join() === '1,13', '第 6 题：1053 三样工具划不掉');
  must(primes.filter((q) => q !== 2 && !passesByCounting(16 * q, 2, q)).filter((q) => !crossedOff(16 * q)).join() === '7', '第 6 题（4）：16q 里推论也划不掉的只有 112');
}

function checkP7(): void {
  const composite = range(60).filter((n) => n > 1 && !isPrime(n));
  const left = composite.filter((n) => factorial(n / Math.max(...primesOf(n))) % n === 0);
  must(left.join() === '8,12,16,18,24,27,30,32,36,40,45,48,50,54,56', '第 7 题（2）：剩 15 个');
  const last = left.filter((n) => primesOf(n).length > 1 && n % 4 !== 2);
  must(last.join() === '12,24,36,40,45,48,56', '第 7 题（2）：再剩 7 个');
  must(candidates(90, 5).join() === '1,6' && candidates(90, 3).join() === '1,10' && candidates(90, 2).join() === '1,3,5,9,15,45', '第 7 题（3）：候选');
  must([6, 9, 10, 15].every((k) => factorial(k) % 90 === 0) && [3, 5].every((k) => factorial(k) % 90 !== 0), '第 7 题（3）：阶乘');
  must(90 - 1 - 6 * 4 - 9 === 56 && 90 - 1 - 24 - 45 === 20, '第 7 题（3）：位子');
  // 10 个 Z_3 × Z_3 装进 13 个 3 元子群（3 阶射影平面取 10 条线）：两两至多共用一个 3 元子群，共 26 个元素。
  const lines = range(13).map((b) => [0, 1, 3, 9].map((k) => (k + b) % 13)).slice(0, 10);
  must(lines.every((l, i) => lines.slice(0, i).every((m) => l.filter((x) => m.includes(x)).length === 1)) && 13 * 2 <= 56, '第 7 题（3）：56 个位子放得下');
  const mixed = range(201).filter((n) => n > 1 && primesOf(n).length > 1);
  const seven = '60,90,112,120,144,168,180';
  must(mixed.filter((n) => !crossedOff(n)).join() === seven && mixed.filter((n) => !crossedOffByEnumeration(n)).join() === seven, '200 以内三样工具划不掉的七个数');
}

function checkP8(): void {
  must(candidates(1023, 31).join() === '1' && 1023 === 3 * 11 * 31 && 1022 === 2 * 7 * 73 && 1025 === 25 * 41, '第 8 题（1）');
  const g93 = affineGroup(31, 5);
  must(5 ** 3 === 4 * 31 + 1 && g93.length === 93 && 93 * 11 === 1023, '第 8 题（1）：93 个元素');
  must(g93.some((x) => g93.some((y) => key(mul(x, y)) !== key(mul(y, x)))) && 30 % 11 !== 0 && 10 % 3 !== 0, '第 8 题（1）：不交换');
  // 种数照 OEIS A000001；49 910 529 484 是 2001 年公布的总数，用的是旧数 49 487 365 422。
  const [now, before, total] = [49487367289, 49487365422, 49910529484];
  must(now - before === 1867 && before / total > 0.99 && now / (total + 1867) > 0.99, '第 8 题：1867 和 99%');
  // 三个 8 元群，写成 8 个点上的置换，各取题里说的 N，看商群每个元素的平方是不是都落在 N 里。
  const r: Perm = [1, 2, 3, 0, 4, 5, 6, 7];
  const groups: [Perm[], Perm][] = [
    [generate([[1, 0, 2, 3, 4, 5, 6, 7], [0, 1, 3, 2, 4, 5, 6, 7], [0, 1, 2, 3, 5, 4, 6, 7]], 8), [0, 1, 2, 3, 5, 4, 6, 7]],
    [generate([r, [0, 1, 2, 3, 5, 4, 6, 7]], 8), mul(r, r)],
    [generate([r, [0, 3, 2, 1, 4, 5, 6, 7]], 8), mul(r, r)],
  ];
  const shapes = groups.map(([g, z]) => {
    const n = new Set([key(range(8)), key(z)]);
    must(g.length === 8 && g.every((x) => key(mul(x, z)) === key(mul(z, x)) && n.has(key(mul(x, x)))), '第 8 题（3）：商群是 Z_2 × Z_2');
    return g.map(permOrder).sort().join();
  });
  must(new Set(shapes).size === 3, '第 8 题（3）：两两不同构');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.sylow-applications',
  notes: {
    p1: '真摆牌一步步搜；另求出 A_4、A_5 的正规子群，取含全部「对调两对」的最小一个。',
    p2: '把 50 以内的合数逐个扫：真造第二个群来排除；另用「n 和 φ(n) 互素」的定理判。',
    p3: '取最少个数查三样工具；另把候选个数全枚举，并在 S_5 里真数一遍。',
    p4: '真造正二十面体的 60 个旋转数轴；另由题面的条件枚举，只剩同一组。',
  },
  compute() {
    checkLesson();
    checkExamples();
    checkFigures();
    checkP5();
    checkP6();
    checkP7();
    checkP8();
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
