// 独立验算 math.abstract-algebra.burnside 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套伯恩赛德引理，也不套 k^c(g)：对象全部造出来，用挪法把能互相挪到的并成一堆，数堆数。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.burnside.ts
//
// 造法：
// - p1：砖按「黑的那一半的直角在哪个角」记成 0..3，画成点阵图案再转整个图案，比图案本身。先按先后数出 64 种摆法，图案去重得 32。
// - p2：积木用占住的格子表示，46 种放法是数出来的；五层一共 46^5 座塔逐座转 180°，数能和自己重合的，其余两座一对。
// - p3：2^12 个子集逐个用移调连边，数堆数；每堆不满 12 个的，就是升高不到 12 个半音便回到自己的。另用引理和容斥再算一遍。
// - p4：角的坐标 (±1, ±1, ±1)，旋转是行列式为 1 的带符号置换矩阵；256 种情形逐个连边；第（3）问数不含 0、255 的堆。
//
// 另外顺带核讲解、例题、误区和难题、思考题里的数（不对时直接抛错，不参与比对），见 checkRest。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 把 0..n−1 按「moves 里的映射能送到」并成堆，返回每个元素所在堆的代表。 */
function merge(n: number, moves: ((x: number) => number)[]): number[] {
  const parent = Array.from({ length: n }, (_, i) => i);
  const root = (x: number): number => {
    let r = x;
    while (parent[r] !== r) r = parent[r];
    while (parent[x] !== r) [x, parent[x]] = [parent[x], r];
    return r;
  };
  for (let x = 0; x < n; x++) for (const m of moves) parent[root(x)] = root(m(x));
  return parent.map((_, i) => root(i));
}
const count = (n: number, moves: ((x: number) => number)[]) => new Set(merge(n, moves)).size;

// ---------------------------------------------------------------------------
// p1：特吕谢的两块砖
// ---------------------------------------------------------------------------
type Pic = string[];
const rotatePic = (p: Pic): Pic =>
  Array.from({ length: p[0].length }, (_, r) => Array.from({ length: p.length }, (_, c) => p[p.length - 1 - c][r]).join(''));
/** 5×5 的砖，对角线上的点记 '/'，两边分黑、白。 */
const TILE: Pic = Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (r === c ? 'o' : r > c ? '#' : '.')).join(''));
function truchet(): { pictures: number; classes: number } {
  const tiles = [TILE];
  for (let i = 0; i < 3; i++) tiles.push(rotatePic(tiles[i]));
  if (new Set(tiles.map((t) => t.join('|'))).size !== 4) throw new Error('砖应有 4 种摆法');
  const pics = new Map<string, Pic>();
  let ordered = 0; // 分先后：第一块 a，第二块 b 贴在它的右、左、下、上
  for (const a of tiles)
    for (const b of tiles)
      for (const p of [a.map((row, i) => row + b[i]), b.map((row, i) => row + a[i]), [...a, ...b], [...b, ...a]]) {
        ordered++;
        pics.set(p.join('|'), p);
      }
  if (ordered !== 64) throw new Error('p1 题面说分先后有 64 种');
  const keys = [...pics.keys()];
  const index = new Map(keys.map((k, i) => [k, i]));
  const turn = (i: number) => index.get(rotatePic(pics.get(keys[i])!).join('|'))!;
  return { pictures: keys.length, classes: count(keys.length, [turn]) };
}

// ---------------------------------------------------------------------------
// p2：六层的积木塔
// ---------------------------------------------------------------------------
/** 积木用中心坐标的两倍和方向表示：d = 0 时占 x 方向 4 格、y 方向 2 格，d = 1 相反。 */
interface Brick {
  x: number;
  y: number;
  d: 0 | 1;
}
const half = (d: 0 | 1): [number, number] => (d === 0 ? [4, 2] : [2, 4]); // 中心坐标两倍的单位里，半边长是格数
function placements(d: 0 | 1): Brick[] {
  const [hx, hy] = half(d);
  const out: Brick[] = [];
  for (const e of [0, 1] as const) {
    const [ex, ey] = half(e);
    for (let x = -10; x <= 10; x++)
      for (let y = -10; y <= 10; y++) {
        // 凸点对得上格子：左下角的格点坐标之差是整数，即两倍坐标里相差偶数
        if (((x - ex + hx) & 1) !== 0 || ((y - ey + hy) & 1) !== 0) continue;
        // 至少有一格叠在一起
        if (Math.abs(x) < hx + ex && Math.abs(y) < hy + ey) out.push({ x, y, d: e });
      }
  }
  return out;
}
function legoTowers(): { placementsPerBrick: number; towers: number; symmetric: number; classes: number } {
  const p0 = placements(0);
  const p1 = placements(1);
  if (p0.length !== p1.length) throw new Error('两种方向的放法应一样多');
  // 塔 = 五次「相对下面那块」的放法。整座塔绕底块中心转 180°，每个相对位移变号、方向不变。
  let towers = 0;
  let symmetric = 0;
  const walk = (level: number, d: 0 | 1, same: boolean) => {
    if (level === 5) {
      towers++;
      if (same) symmetric++;
      return;
    }
    for (const b of d === 0 ? p0 : p1) walk(level + 1, b.d, same && b.x === 0 && b.y === 0);
  };
  walk(0, 0, true);
  return { placementsPerBrick: p0.length, towers, symmetric, classes: symmetric + (towers - symmetric) / 2 };
}

// ---------------------------------------------------------------------------
// p3：音级集合
// ---------------------------------------------------------------------------
const mapSet = (s: number, f: (a: number) => number) => {
  let t = 0;
  for (let a = 0; a < 12; a++) if (s & (1 << a)) t |= 1 << f(a);
  return t;
};
const up = (s: number) => mapSet(s, (a) => (a + 1) % 12);
const invert = (s: number) => mapSet(s, (a) => (12 - a) % 12);

// ---------------------------------------------------------------------------
// p4：立方体的角
// ---------------------------------------------------------------------------
type V3 = [number, number, number];
const CORNERS: V3[] = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CORNERS.push([x, y, z]);
const cornerIndex = (v: V3) => CORNERS.findIndex((c) => c[0] === v[0] && c[1] === v[1] && c[2] === v[2]);
interface SignedPerm {
  p: V3;
  s: V3;
  det: number;
}
const SIGNED: SignedPerm[] = [];
for (const [p, sign] of [
  [[0, 1, 2], 1], [[1, 2, 0], 1], [[2, 0, 1], 1], [[1, 0, 2], -1], [[0, 2, 1], -1], [[2, 1, 0], -1],
] as [V3, number][])
  for (const s of CORNERS) SIGNED.push({ p, s, det: sign * s[0] * s[1] * s[2] });
const applyTo = (m: SignedPerm, v: V3): V3 => [m.s[0] * v[m.p[0]], m.s[1] * v[m.p[1]], m.s[2] * v[m.p[2]]];
const cornerPerms = (ms: SignedPerm[]) => ms.map((m) => CORNERS.map((c) => cornerIndex(applyTo(m, c))));
const ROT = SIGNED.filter((m) => m.det === 1);
if (ROT.length !== 24) throw new Error('立方体应有 24 个旋转');
const moveMask = (perm: number[]) => (mask: number) => perm.reduce((t, to, from) => (mask & (1 << from) ? t | (1 << to) : t), 0);
const rotMoves = cornerPerms(ROT).map(moveMask);
const complement = (mask: number) => 255 - mask;

// ---------------------------------------------------------------------------
// 讲解、例题、误区、难题、思考题里的数（读过 problems.yaml 以后补的）
// ---------------------------------------------------------------------------
function must(ok: boolean, what: string) {
  if (!ok) throw new Error(`核对不上：${what}`);
}
const compose = (a: number[], b: number[]) => b.map((x) => a[x]); // 先做右边
const orbitsOn = (n: number, perms: number[][]) => count(n, perms.map((p) => (x: number) => p[x]));
/** 由生成元造出整个置换群。 */
function generate(gens: number[][]): number[][] {
  const e = gens[0].map((_, i) => i);
  const seen = new Map([[e.join(), e]]);
  const queue = [e];
  for (let q = queue.pop(); q; q = queue.pop())
    for (const g of gens) {
      const r = compose(g, q);
      if (!seen.has(r.join())) {
        seen.set(r.join(), r);
        queue.push(r);
      }
    }
  return [...seen.values()];
}
/** n 个位置、k 种颜色，着色在 perms 下的轨道条数；直接连边。 */
function colorings(n: number, k: number, perms: number[][]): number {
  const pow = Array.from({ length: n + 1 }, (_, i) => k ** i);
  return count(
    k ** n,
    perms.map((p) => (x: number) => p.reduce((t, to, from) => t + (Math.floor(x / pow[from]) % k) * pow[to], 0)),
  );
}
/** 恰有 m 个黑点的着色的轨道条数。 */
function subsetsOrbits(n: number, m: number, perms: number[][]): number {
  const cls = merge(1 << n, perms.map(moveMask));
  const size = (x: number) => x.toString(2).replaceAll('0', '').length;
  return new Set(cls.filter((_, x) => size(x) === m)).size;
}
/** p3 第二种算法：引理加容斥，不连边。 */
function messiaenByFormula(): [number, number] {
  let fixed = 0;
  for (let t = 0; t < 12; t++) for (let s = 0; s < 4096; s++) if (mapSet(s, (a) => (a + t) % 12) === s) fixed++;
  const short = 2 ** 6 + 2 ** 4 - 2 ** 2;
  return [fixed / 12, fixed / 12 - (4096 - short) / 12];
}
/** p3 解答：梅西安的七种（音级），和其余几类的关系。 */
function checkMessiaen() {
  const modes = [
    [0, 2, 4, 6, 8, 10], [0, 1, 3, 4, 6, 7, 9, 10], [0, 2, 3, 4, 6, 7, 8, 10, 11], [0, 1, 2, 5, 6, 7, 8, 11],
    [0, 1, 5, 6, 7, 11], [0, 2, 4, 5, 6, 8, 10, 11], [0, 1, 2, 3, 5, 6, 7, 8, 9, 11],
  ].map((m) => m.reduce((t, a) => t | (1 << a), 0));
  const cls = merge(4096, [up]);
  const size = new Map<number, number>();
  cls.forEach((c) => size.set(c, (size.get(c) ?? 0) + 1));
  must(modes.map((m) => size.get(cls[m])).join() === '2,3,4,6,6,6,6', '七种各能移几次');
  const shifts = (s: number) => Array.from({ length: 12 }, (_, t) => mapSet(s, (a) => (a + t) % 12));
  const inside = (s: number, m: number) => shifts(s).some((x) => x !== m && (x & m) === x);
  const mine = new Set(modes.map((m) => cls[m]));
  must(mine.size === 7, '七种互不同类');
  const rest = [...size].filter(([c, n]) => n < 12 && !mine.has(c) && c !== cls[0] && c !== cls[4095]).map(([c]) => c);
  must(rest.length === 8 && rest.every((c) => modes.some((m) => inside(c, m))), '其余 8 类都能去掉几个音得到');
  must([0, 1, 3, 4, 5].every((i) => inside(modes[i], modes[6])), '第 1、2、4、5、6 种装在第 7 种里');
  must(![0, 1, 3, 4, 5, 6].some((i) => inside(modes[2], modes[i])) && !modes.some((m) => m !== modes[6] && inside(modes[6], m)), '第 3、7 种不是');
  must(count(4096, [up, invert]) === 224, '连倒影 224 类');
}
function checkRest() {
  checkMessiaen();
  // 讲解：方章 6 种
  const turn4 = generate([[1, 2, 3, 0]]);
  must(colorings(4, 2, turn4) === 6, '方章 6 种');
  // 例 1、误区第 1 条：立方体的面涂 2、3、6 种颜色
  const faces: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const facePerms = ROT.map((m) => faces.map((c) => faces.findIndex((d) => applyTo(m, c).every((v, i) => v === d[i]))));
  must(colorings(6, 2, facePerms) === 10, '立方体两色 10 种');
  must(colorings(6, 3, facePerms) === 57, '立方体三色 57 种');
  must(colorings(6, 6, facePerms) === 2226, '立方体六色 2226 种');
  must([0, 1, 2, 3, 4, 5, 6].map((m) => subsetsOrbits(6, m, facePerms)).join() === '1,1,2,2,2,1,1', '红面个数分开数');
  // 讲解：每面一条对角线，绕竖直轴转 90° 一种也留不住（顶面的对角线换成另一条）
  const diagonal = (p: V3) => [p[1], -p[0], p[2]]; // 绕 z 轴转 90°
  must(diagonal([1, 1, 1]).join() !== [1, 1, 1].join() && diagonal([1, 1, 1]).join() !== [-1, -1, 1].join(), '顶面对角线被换掉');
  // 讲解、例 1 末尾：每面一条对角线，记成那个面上的一对角（掩码），24 个旋转连边，8 种
  const near = (a: number, b: number) => CORNERS[a].filter((v, i) => v !== CORNERS[b][i]).length === 2;
  const diags: number[] = [];
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) if (near(a, b)) diags.push((1 << a) | (1 << b));
  const sideOf = (d: number) => {
    const [u, v] = CORNERS.filter((_, i) => d & (1 << i));
    return faces.findIndex((f) => f.every((c, i) => c === 0 || (u[i] === c && v[i] === c)));
  };
  const pairs = faces.map((_, i) => diags.filter((d) => sideOf(d) === i));
  must(diags.length === 12 && pairs.every((p) => p.length === 2), '每面两条对角线');
  const drawn = rotMoves.map((m) => (x: number) =>
    pairs.reduce((t, p, i) => {
      const image = m(p[(x >> i) & 1]);
      const j = sideOf(image);
      return t | (pairs[j].indexOf(image) << j);
    }, 0));
  must(count(64, drawn) === 8, '每面一条对角线：8 种');
  must(drawn.reduce((t, m) => t + Array.from({ length: 64 }, (_, x) => x).filter((x) => m(x) === x).length, 0) === 192, '对角线：留住的共 192');
  // 例 2、p8：六边形 D6 与三棱柱
  const hexRot = [1, 2, 3, 4, 5, 0];
  const d6 = generate([hexRot, [0, 5, 4, 3, 2, 1]]);
  must(d6.length === 12 && subsetsOrbits(6, 2, d6) === 3 && subsetsOrbits(6, 3, d6) === 3, '六边形 3、3');
  // 三棱柱：标号 1、3、5 在上底，正下方依次 4、6、2；用坐标的距离判断哪些置换是挪法
  const a = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const at: number[][] = [];
  [[0, 0, 1], [2, 1, 1], [4, 2, 1], [3, 0, -1], [5, 1, -1], [1, 2, -1]].forEach(([label, k, z]) => {
    at[label] = [Math.cos(a[k]), Math.sin(a[k]), 0.8 * z];
  });
  const dist = (i: number, j: number) => Math.hypot(...at[i].map((v, c) => v - at[j][c]));
  const all = generate([[1, 0, 2, 3, 4, 5], [1, 2, 3, 4, 5, 0]]);
  must(all.length === 720, 'S6');
  const prism = all.filter((p) => p.every((_, i) => p.every((__, j) => Math.abs(dist(i, j) - dist(p[i], p[j])) < 1e-9)));
  const keys = (g: number[][]) => g.map((p) => p.join()).sort().join('|');
  must(keys(prism) === keys(d6), '三棱柱的 12 个挪法就是 D6 的 12 个置换');
  const det = (u: number[], v: number[], w: number[]) =>
    u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
  const proper = prism.filter((p) => det(at[p[0]], at[p[2]], at[p[3]]) * det(at[0], at[2], at[3]) > 0);
  must(proper.length === 6 && subsetsOrbits(6, 2, proper) === 4, '三棱柱只许转动：6 个、二取代 4 种');
  // p8 参考解答：两个取代基不同时数有序对。只许转动，三棱柱 5 种（同底 2、对角线 2、竖棱 1），六边形 3 种
  const orderedPairs = (perms: number[][], keep: (i: number, j: number) => boolean) => {
    const cls = merge(36, perms.map((p) => (x: number) => 6 * p[Math.floor(x / 6)] + p[x % 6]));
    return new Set(cls.filter((_, x) => x % 7 !== 0 && keep(Math.floor(x / 6), x % 6))).size;
  };
  const sameBase = (i: number, j: number) => i % 2 === j % 2;
  const upright = (i: number, j: number) => Math.abs(i - j) === 3;
  must(orderedPairs(proper, () => true) === 5 && orderedPairs(d6, () => true) === 3, '两个取代基不同：5 种、3 种');
  must(
    orderedPairs(proper, sameBase) === 2 && orderedPairs(proper, upright) === 1 && orderedPairs(proper, (i, j) => !sameBase(i, j) && !upright(i, j)) === 2,
    '两个取代基不同：同底 2、竖棱 1、对角线 2',
  );
  const pairClass = merge(64, proper.map(moveMask));
  const pair = (i: number, j: number) => pairClass[(1 << (i - 1)) | (1 << (j - 1))];
  must(pair(1, 2) === pair(3, 4) && pair(3, 4) === pair(5, 6), '1-2、3-4、5-6 一组');
  must(pair(2, 3) === pair(4, 5) && pair(4, 5) === pair(6, 1) && pair(1, 2) !== pair(2, 3), '2-3、4-5、6-1 另一组');
  const triple = merge(64, prism.map(moveMask));
  const grow = (i: number, j: number) =>
    new Set([1, 2, 3, 4, 5, 6].filter((k) => k !== i && k !== j).map((k) => triple[(1 << (i - 1)) | (1 << (j - 1)) | (1 << (k - 1))])).size;
  must(grow(1, 3) === 3 && grow(1, 4) === 1 && grow(1, 2) === 2, '再换一个：同底 3、竖棱 1、对角线 2');
  // p4 解答的「差一个」：连照镜子也算一种时，正好少一种
  const allMoves = cornerPerms(SIGNED).map(moveMask);
  must(count(256, allMoves) === 22 && count(256, [...allMoves, complement]) === 14, '连镜像算：22 种、14 种');
  // p5：项链
  const ring = (n: number) => generate([Array.from({ length: n }, (_, i) => (i + 1) % n)]);
  for (const p of [2, 3, 5, 7]) for (const c of [1, 2, 3]) must(colorings(p, c, ring(p)) === (c ** p + (p - 1) * c) / p, `项链 p=${p}, a=${c}`);
  for (const c of [1, 2, 3, 4, 5]) must(colorings(4, c, ring(4)) === (c ** 4 + c ** 2 + 2 * c) / 4, `项链 n=4, a=${c}`);
  // p5 第（3）问：341
  const pow2 = 2n ** 341n - 2n;
  must(pow2 % 341n === 0n && 2n ** 10n - 1n === 3n * 341n && 2n ** 11n - 2n === 6n * 341n && (2n ** 31n - 2n) % 341n === 0n, '341');
  let binomial = 1n;
  let sum = 0n;
  const rests: bigint[] = [];
  for (let r = 1n; r <= 340n; r++) {
    binomial = (binomial * (342n - r)) / r;
    sum += binomial;
    rests.push(binomial % 341n);
  }
  must(rests.filter((x) => x !== 0n).length === 38 && rests[10] === 31n && sum === pow2, '341 的组合数：38 个不是倍数，第 11 个余 31');
  must(orbitsOn(341, [Array.from({ length: 341 }, (_, i) => (i + 11) % 341)]) === 11, '341 颗珠子挪 11 位：11 个圈');
  for (let n = 4; n < 341; n++) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) prime = false;
    if (!prime) must((2n ** BigInt(n) - 2n) % BigInt(n) !== 0n, `341 是最小的反例，${n}`);
  }
  // p6：两条轨道、每个元素都留住点的群；参考解答里的另一个例子
  const fixed = (p: number[]) => p.filter((x, i) => x === i).length;
  const g6 = generate([[1, 2, 0, 3, 4], [1, 0, 2, 4, 3]]);
  must(g6.length === 6 && orbitsOn(5, g6) === 2 && g6.every((p) => fixed(p) > 0), 'p6 的例子');
  const g4 = generate([[1, 0, 3, 2, 4, 5], [1, 0, 2, 3, 5, 4]]);
  must(g4.length === 4 && orbitsOn(6, g4) === 3 && g4.every((p) => fixed(p) > 0), 'p6 的另一个例子');
  // p7：数独
  const X = 6670903752021072936960n;
  const G = 362880n * 3359232n;
  must(G === 1218998108160n, '数独的挪法');
  const N = 5472730538n;
  const excess = Number(N * G - X) / Number(G);
  must(Math.abs(excess - 282543.7) < 0.05, '多出约 282543.7');
  must(Math.floor(excess) + 1 === 282544 && Math.floor(2 * excess) === 565087, 'p7 的界');
  must(Math.abs(excess / 560151 - 0.504) < 5e-4 && Math.abs(Number(N * G) / Number(X) - 1.00005) < 5e-6, 'p7 的 0.504、1.00005');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.burnside',
  notes: {
    p1: '32 幅图案按点阵画出来，转 90° 连边，数堆数',
    p2: '放法按格子数出来；46^5 座塔逐座看转 180° 能否和自己重合，其余两座一对',
    p3: '4096 个子集：升半音连边，数堆数和不满 12 个的堆；再用引理、容斥算一遍对照',
    p4: '256 种情形：24 个旋转连边；再加上里外对调连边；再去掉全在一边的堆',
  },
  compute() {
    checkRest();
    const t = truchet();
    if (t.pictures !== 32) throw new Error(`p1 题面说 32 种拼法，数出 ${t.pictures}`);
    const l = legoTowers();
    if (l.placementsPerBrick !== 46 || l.towers !== 205962976) throw new Error(`p2 题面的数不对：${JSON.stringify(l)}`);
    const scales = new Map<number, number>();
    for (const c of merge(4096, [up])) scales.set(c, (scales.get(c) ?? 0) + 1);
    const p3 = [scales.size, [...scales.values()].filter((n) => n < 12).length];
    if (p3.join() !== messiaenByFormula().join()) throw new Error(`p3 两种算法不合：${p3} / ${messiaenByFormula()}`);
    const cube = merge(256, [...rotMoves, complement]);
    const surfaces = new Set(cube.filter((c) => c !== cube[0] && c !== cube[255]));
    return {
      p1: { type: 'number', value: t.classes },
      p2: { type: 'number', value: l.classes },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [count(256, rotMoves), new Set(cube).size, surfaces.size] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
