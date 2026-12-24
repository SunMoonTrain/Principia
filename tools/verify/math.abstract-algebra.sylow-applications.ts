// 独立验算 math.abstract-algebra.sylow-applications 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.sylow-applications.ts
//
// 造法：
// - p1：真造出 A_5 的 60 个置换，求出全部子群（两个元素生成的子群逐个合并到不再变多），逐条判五句话。
// - p2：先确认 91 个元素的群只有一种：西罗子群的个数逐个候选去试，再查 Z_7、Z_13 互相能不能搅动；
//   然后在 Z_91 里逐个元素求阶。
// - p3：候选个数由第三定理逐个试，去掉 1，再数元素。
// - p4：两种办法。甲：由正二十面体的 12 个顶点真造出 60 个旋转矩阵，逐个求轴和重数，数轴。
//   乙：只用题面的条件，枚举三种轴的根数，用第三定理、「单群整除 k!」筛，只剩一组。
//
// 另外核讲解、例题、图和难题、思考题里的数（不对时直接抛错，不参与比对），见各个 check 开头的函数：
// - 60 以下的清点表、交错群共轭类断开的定理（n = 2 到 6 逐个比对）、A_5 的拼数；例 1 的 21 种、168 种换法，例 2 的 56 种动作。
// - 三张 SVG 里的数和位置。
// - p5 的两个同构（5 个立方体真的转一遍）；p6 过不了关的数；p7 剩下的 15 个、7 个；p8 的三个 8 元群。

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

function p1(): number[] {
  const subs = allSubgroups(A5);
  must(A5.length === 60 && subs.length === 59, 'A_5 有 60 个元素、59 个子群');
  must(subs.filter((s) => isNormal(s, A5)).length === 2, 'A_5 是单群');
  const swaps = A5.filter((x) => permOrder(x) === 2);
  must(swaps.length === 15, '对调两对数的置换有 15 个');
  // B：同态的像可交换，核含全部换位子 xyx^{-1}y^{-1}；它们生成整个 A_5 时，同态把谁都送到单位元。
  const commutators = A5.flatMap((x) => A5.map((y) => mul(mul(x, y), mul(inverse(x), inverse(y)))));
  const verdicts = [
    generate(swaps, 5).length === 60,
    generate(commutators, 5).length === 60,
    subs.length === 2,
    subs.filter((s) => s.length > 1 && s.length < 60).every(isSimple),
    60 % 30 === 0 && !subs.some((s) => s.length === 30),
  ];
  return verdicts.flatMap((v, i) => (v ? [i + 1] : []));
}

function p2(): number {
  const n = 91;
  for (const p of primesOf(n)) must(candidates(n, p).join() === '1', `91 的西罗 ${p} 子群只能有一个`);
  // 7 阶、13 阶的两个子群都正规，互相可交换；再验没有非平凡的搅动：a 的 13 次方除以 7、b 的 7 次方除以 13 余 1 的只有 1。
  const power = (a: number, k: number, m: number): number => range(k).reduce((r) => (r * a) % m, 1);
  must(range(7).slice(1).filter((a) => power(a, 13, 7) === 1).join() === '1', '13 阶搅不动 7 阶');
  must(range(13).slice(1).filter((a) => power(a, 7, 13) === 1).join() === '1', '7 阶搅不动 13 阶');
  // 所以只有 Z_91：逐个元素累加到 0，数步数。
  const order = (x: number): number => {
    let k = 1;
    for (let y = x; y !== 0; y = (y + x) % n) k++;
    return k;
  };
  return range(n).filter((x) => order(x) === n).length;
}

function p3(): number[] {
  const n = 132;
  const n11 = candidates(n, 11).filter((k) => k > 1);
  const n3 = candidates(n, 3).filter((k) => k > 1);
  must(n11.join() === '12' && n3.join() === '4,22', '132 的候选');
  const eleven = n11[0] * 10;
  const three = Math.min(...n3) * 2;
  return [eleven, three, n - eleven - three];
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
  must((factorial(7) / 2) % 16 !== 0, '第 6 题参考解答：16 不整除 |A_7|');
}

function checkP7(): void {
  const composite = range(60).filter((n) => n > 1 && !isPrime(n));
  const left = composite.filter((n) => factorial(n / Math.max(...primesOf(n))) % n === 0);
  must(left.join() === '8,12,16,18,24,27,30,32,36,40,45,48,50,54,56', '第 7 题（2）：剩 15 个');
  const last = left.filter((n) => primesOf(n).length > 1 && n % 4 !== 2);
  must(last.join() === '12,24,36,40,45,48,56', '第 7 题（2）：再剩 7 个');
  must(candidates(90, 5).join() === '1,6' && candidates(90, 3).join() === '1,10' && candidates(90, 2).join() === '1,3,5,9,15,45', '第 7 题（3）：候选');
  must([6, 9, 10, 15].every((k) => factorial(k) % 90 === 0) && [3, 5].every((k) => factorial(k) % 90 !== 0), '第 7 题（3）：阶乘');
}

function checkP8(): void {
  must(candidates(1023, 31).join() === '1' && 1023 === 3 * 11 * 31 && 1022 === 2 * 7 * 73 && 1025 === 25 * 41, '第 8 题（1）');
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
    p1: '造出 A_5 的全部 59 个子群和全部换位子，五句话逐条判。',
    p2: '第三定理把两种西罗子群的个数都定成 1，再在 Z_91 里逐个求阶。',
    p3: '候选逐个试，去掉 1，取最少的个数数元素。',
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
      p1: { type: 'choice', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
