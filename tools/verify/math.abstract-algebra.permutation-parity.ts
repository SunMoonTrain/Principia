// 独立验算 math.abstract-algebra.permutation-parity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.permutation-parity.ts
//
// 置换一律写成「x 去 p[x]」的数组，下标 0 空着；乘积 στ = σ∘τ，先做右边的 τ（本领域的约定）。
// 奇偶不套讲解的定理：一律用「真的一次次对调、数对调了几次」来定（把置换逐位换回恒等，每换一次乘一个对换），
// 再和逆序数的奇偶互相核对。
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错）：
// - 定理 1 的式子 (a1 … ak) = (a1 ak)…(a1 a2)，在 S_6 里对 k = 2..6 的若干轮换核；拆法的三个例子。
// - 定理 2：S_6 全部 σ、全部 i，N(σ s_i) − N(σ) = ±1；右乘 s_i = 对调下一行第 i、i+1 个位置上的数（不是对调值 i、i+1）。
// - 定理 3：S_7 里全部 i<j，(i j) = s_i…s_{j−2} s_{j−1} s_{j−2}…s_i，个数 2(j−i)−1。
// - 定理 4–7：S_6 全部元素，sgn 乘法、k-轮换的符号、轮换型（含 1）判奇偶、|A_n| = n!/2（n = 2..6），n = 1 时 |A_1| = 1。
// - 误区：(1 3) 的逆序数 3；(1 2 3) 偶。
// - 图 inversions.svg：σ = 2 5 1 6 3 4 的逆序 6 个、σ s_3 = 2 5 6 1 3 4 的逆序 7 个；按 SVG 里的坐标算线段交点，
//   和图上画的圆点逐个比（个数、位置、有没有三线共点）。
// - 例 1：十五数码的滑动 = 右乘位置的对换；空格回原处时步数为偶；(14 15) 局面在 BFS 里不可达用 2×3、3×3 的小盘核这套论证。
// - 难题、思考题（读过 problems.yaml 以后补的，不参与比对，在 checkHard() 里）：
//   p5 用贴纸模型模拟魔方：每拧一面 90° 角块、棱块各一个 4-轮换；随机拧 2000 串，角块、棱块奇偶总相同；
//   T-perm（R U R' U' R' F R2 U' R' U' R U R' F'）只对调两角两棱、朝向不变。
//   p6 的四个恒等式；3-轮换在 S_3、S_4、S_5 里生成 A_n，再加 (1 2) 得 S_n。
//   p7 绕 2×2 一圈 = (16 12)(12 11)(11 15)(15 16) = (11 15 12)，真在盘上滑一遍核；P C P⁻¹ = (P(11) P(15) P(12))；15!/2。
//   p8 莱布尼茨和：D(I) = 1，等于消元算出的行列式，两列相同时为 0（n = 2, 3, 4）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Perm = number[];

const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const identity = (n: number): Perm => Array.from({ length: n + 1 }, (_, i) => i);
const same = (a: Perm, b: Perm) => a.length === b.length && a.every((x, i) => x === b[i]);
const isId = (p: Perm) => p.every((x, i) => x === i);

/** S_n 里若干轮换之积，最右边的先做。 */
function fromCycles(n: number, cycles: number[][]): Perm {
  let p = identity(n);
  for (let c = cycles.length - 1; c >= 0; c--) {
    const cyc = cycles[c];
    const q = identity(n);
    cyc.forEach((a, i) => (q[a] = cyc[(i + 1) % cyc.length]));
    p = compose(q, p);
  }
  return p;
}

function fromTwoLine(n: number, bottom: number[]): Perm {
  return [0, ...bottom, ...Array.from({ length: n - bottom.length }, (_, i) => bottom.length + 1 + i)];
}

/** 逐位换回恒等，数对换的个数：第 x 位不对，就把它和应在的位置对调（右乘对换）。 */
function swapsToSort(p: Perm): number {
  const q = p.slice();
  let k = 0;
  for (let x = 1; x < q.length; x++) {
    while (q[x] !== x) {
      const y = q[x];
      [q[x], q[y]] = [q[y], q[x]];
      k++;
    }
  }
  return k;
}

function inversions(p: Perm): number {
  let c = 0;
  for (let i = 1; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) c++;
  return c;
}

function sign(p: Perm): number {
  const a = swapsToSort(p) % 2;
  const b = inversions(p) % 2;
  if (a !== b) throw new Error(`对换个数和逆序数的奇偶不一致：${p}`);
  return a === 0 ? 1 : -1;
}

function order(p: Perm): number {
  let q = p;
  let m = 1;
  while (!isId(q)) {
    q = compose(p, q);
    m++;
  }
  return m;
}

function allPerms(n: number): Perm[] {
  const out: Perm[] = [];
  const rec = (prefix: number[], rest: number[]) => {
    if (rest.length === 0) {
      out.push([0, ...prefix]);
      return;
    }
    rest.forEach((r, i) => rec([...prefix, r], [...rest.slice(0, i), ...rest.slice(i + 1)]));
  };
  rec([], Array.from({ length: n }, (_, i) => i + 1));
  return out;
}

function cycleLengths(p: Perm): number[] {
  const seen = new Set<number>();
  const out: number[] = [];
  for (let x = 1; x < p.length; x++) {
    if (seen.has(x)) continue;
    let y = x;
    let len = 0;
    while (!seen.has(y)) {
      seen.add(y);
      y = p[y];
      len++;
    }
    out.push(len);
  }
  return out.sort((a, b) => b - a);
}

// ---------------------------------------------------------------------------
// 讲解、误区、图
// ---------------------------------------------------------------------------

const adj = (n: number, i: number) => fromCycles(n, [[i, i + 1]]);

function checkLesson() {
  // 定理 1
  for (let k = 2; k <= 6; k++)
    for (const a of [
      [1, 2, 3, 4, 5, 6],
      [3, 1, 6, 2, 5, 4],
      [6, 4, 2, 5, 1, 3],
    ]) {
      const cyc = a.slice(0, k);
      const ts: number[][] = [];
      for (let m = k - 1; m >= 1; m--) ts.push([cyc[0], cyc[m]]); // (a1 ak)(a1 a_{k−1})…(a1 a2)
      if (!same(fromCycles(6, [cyc]), fromCycles(6, ts))) throw new Error(`定理 1：${cyc} 的拆法不对`);
    }
  if (!same(fromCycles(3, [[1, 2, 3]]), fromCycles(3, [[1, 3], [1, 2]]))) throw new Error('(1 2 3) = (1 3)(1 2)');
  if (!same(fromCycles(3, [[1, 2, 3]]), fromCycles(3, [[2, 3], [1, 3]]))) throw new Error('(1 2 3) = (2 3)(1 3)');
  if (!same(fromCycles(3, [[1, 3]]), fromCycles(3, [[1, 2], [2, 3], [1, 2]]))) throw new Error('(1 3) = (1 2)(2 3)(1 2)');

  // 定理 2 和「右乘 s_i 是对调下一行第 i、i+1 个位置」
  for (const s of allPerms(6))
    for (let i = 1; i < 6; i++) {
      const t = compose(s, adj(6, i));
      const swappedPos = s.slice();
      [swappedPos[i], swappedPos[i + 1]] = [swappedPos[i + 1], swappedPos[i]];
      if (!same(t, swappedPos)) throw new Error('右乘 s_i 应是对调下一行第 i、i+1 个位置上的数');
      if (Math.abs(inversions(t) - inversions(s)) !== 1) throw new Error('定理 2 有反例');
    }
  // 左乘 s_i 才是对调值 i、i+1（核一个例子，说明两者确实不同）
  {
    const s = fromTwoLine(6, [2, 5, 1, 6, 3, 4]);
    if (same(compose(s, adj(6, 3)), compose(adj(6, 3), s))) throw new Error('例子里左乘、右乘应不同');
  }

  // 定理 3
  for (let i = 1; i <= 7; i++)
    for (let j = i + 1; j <= 7; j++) {
      const word: number[][] = [];
      for (let m = i; m <= j - 1; m++) word.push([m, m + 1]);
      for (let m = j - 2; m >= i; m--) word.push([m, m + 1]);
      if (word.length !== 2 * (j - i) - 1) throw new Error('定理 3 的个数');
      if (!same(fromCycles(7, word), fromCycles(7, [[i, j]]))) throw new Error(`定理 3：(${i} ${j}) 不对`);
    }

  // 定理 5、6，轮换型判奇偶，定理 7
  const S6 = allPerms(6);
  for (const a of S6.filter((_, k) => k % 7 === 0))
    for (const b of S6) if (sign(compose(a, b)) !== sign(a) * sign(b)) throw new Error('sgn 不保持乘法');
  for (const p of S6) {
    const lens = cycleLengths(p); // 含不动点的 1
    const byType = lens.reduce((s, k) => s * (k % 2 === 0 ? -1 : 1), 1);
    if (byType !== sign(p)) throw new Error('轮换型判奇偶不对');
    const evenCount = lens.filter((k) => k % 2 === 0).length;
    if ((evenCount % 2 === 0 ? 1 : -1) !== sign(p)) throw new Error('「偶数出现偶数次」的读法不对');
  }
  for (let n = 1; n <= 6; n++) {
    const all = allPerms(n);
    const ev = all.filter((p) => sign(p) === 1).length;
    if (n >= 2 && ev * 2 !== all.length) throw new Error(`|A_${n}| 应是 n!/2`);
    if (n === 1 && ev !== 1) throw new Error('|A_1| = 1');
  }
  // A_3
  const A3 = allPerms(3).filter((p) => sign(p) === 1);
  const want = [identity(3), fromCycles(3, [[1, 2, 3]]), fromCycles(3, [[1, 3, 2]])];
  if (A3.length !== 3 || !want.every((w) => A3.some((p) => same(p, w)))) throw new Error('A_3 不对');

  // 误区
  if (inversions(fromCycles(3, [[1, 3]])) !== 3) throw new Error('误区 2：(1 3) 的逆序数应是 3');
  if (sign(fromCycles(3, [[1, 2, 3]])) !== 1) throw new Error('误区 1：(1 2 3) 应是偶置换');
}

/** inversions.svg：按坐标算交点，和图上的圆点比。 */
function checkFigure() {
  const xs = (x0: number) => [0, 1, 2, 3, 4, 5, 6].map((k) => x0 + 46 * (k - 1));
  const yTop = 58;
  const yBot = 198;
  const panels: { x0: number; bottom: number[]; dots: [number, number][] }[] = [
    {
      x0: 85,
      bottom: [2, 5, 1, 6, 3, 4],
      dots: [
        [115.7, 151.3],
        [158.6, 86],
        [213.8, 142],
        [241.4, 170],
        [246, 93],
        [269, 128],
      ],
    },
    {
      x0: 365,
      bottom: [2, 5, 6, 1, 3, 4],
      dots: [
        [399.5, 163],
        [457, 104.7],
        [493.8, 142],
        [521.4, 170],
        [480, 81.3],
        [512.2, 114],
        [539.8, 142],
      ],
    },
  ];
  for (const { x0, bottom, dots } of panels) {
    const X = xs(x0);
    const seg = bottom.map((b, k) => ({ a: [X[k + 1], yTop], b: [X[b], yBot] }));
    const pts: [number, number][] = [];
    for (let i = 0; i < 6; i++)
      for (let j = i + 1; j < 6; j++) {
        // 参数 t 是高度的比例：x = xa + t (xb − xa)
        const s1 = seg[i];
        const s2 = seg[j];
        const d1 = s1.b[0] - s1.a[0];
        const d2 = s2.b[0] - s2.a[0];
        if (d1 === d2) continue;
        const t = (s2.a[0] - s1.a[0]) / (d1 - d2);
        if (t > 0 && t < 1) pts.push([s1.a[0] + t * d1, yTop + t * (yBot - yTop)]);
      }
    const inv = inversions([0, ...bottom]);
    if (pts.length !== inv) throw new Error(`图：交点 ${pts.length} 个，逆序 ${inv} 个`);
    if (dots.length !== pts.length) throw new Error(`图：画了 ${dots.length} 个圆点，交点 ${pts.length} 个`);
    for (const d of dots)
      if (!pts.some((p) => Math.hypot(p[0] - d[0], p[1] - d[1]) < 0.6)) throw new Error(`图：圆点 ${d} 不在交点上`);
    // 三线共点：两两交点之间至少隔 6 像素，免得两个点画成一个
    for (let a = 0; a < pts.length; a++)
      for (let b = a + 1; b < pts.length; b++)
        if (Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]) < 6) throw new Error('图：两个交点挨得太近');
  }
}

// ---------------------------------------------------------------------------
// 滑块拼图：盘面 board[格] = 块，格从 0 编号，空格记作 0。
// ---------------------------------------------------------------------------

function bfs(rows: number, cols: number, start: number[]): Map<string, number> {
  const key = (b: number[]) => b.join(',');
  const dist = new Map<string, number>([[key(start), 0]]);
  let frontier = [start];
  while (frontier.length) {
    const next: number[][] = [];
    for (const b of frontier) {
      const z = b.indexOf(0);
      const r = Math.floor(z / cols);
      const c = z % cols;
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue;
        const y = rr * cols + cc;
        const nb = b.slice();
        [nb[z], nb[y]] = [nb[y], nb[z]];
        const k = key(nb);
        if (!dist.has(k)) {
          dist.set(k, dist.get(key(b))! + 1);
          next.push(nb);
        }
      }
    }
    frontier = next;
  }
  return dist;
}

const solved = (n: number) => [...Array.from({ length: n - 1 }, (_, i) => i + 1), 0];
let eightCache: Map<string, number> | null = null;
const eight = () => (eightCache ??= bfs(3, 3, solved(9)));

function checkExample1() {
  // 十五数码本身状态太多，用 2×3、3×3、2×4 的小盘核同一个论证：
  // 只对调最后两块、空格在原位的局面不可达；可达局面恰好一半。
  for (const [r, c] of [
    [2, 3],
    [3, 3],
    [2, 4],
  ]) {
    const n = r * c;
    const reach = bfs(r, c, solved(n));
    let f = 1;
    for (let k = 2; k <= n; k++) f *= k;
    if (reach.size * 2 !== f) throw new Error(`${r}×${c}：可达局面应是一半`);
    const sw = solved(n);
    [sw[n - 3], sw[n - 2]] = [sw[n - 2], sw[n - 3]];
    if (reach.has(sw.join(','))) throw new Error(`${r}×${c}：对调最后两块应不可达`);
  }
  // 「推一步 = 右乘位置的对换 (b c)」：π(c) 是第 c 格里的块，空格是第 16 块
  const pi = fromTwoLine(16, [3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 16]);
  const b = 16;
  const cc = 12; // 第 12 格在第 16 格的正上方
  const after = pi.slice();
  [after[b], after[cc]] = [after[cc], after[b]];
  if (!same(after, compose(pi, fromCycles(16, [[b, cc]])))) throw new Error('例 1：推一步应是右乘 (b c)');
  if (sign(fromCycles(16, [[14, 15]])) !== -1) throw new Error('例 1：(14 15) 是奇置换');
  // 棋盘涂色：相邻格颜色不同
  for (let x = 0; x < 16; x++)
    for (let y = 0; y < 16; y++) {
      const nbr = Math.abs((x % 4) - (y % 4)) + Math.abs(Math.floor(x / 4) - Math.floor(y / 4)) === 1;
      const col = (z: number) => ((z % 4) + Math.floor(z / 4)) % 2;
      if (nbr && col(x) === col(y)) throw new Error('涂色');
    }
}

// ---------------------------------------------------------------------------
// 简单题、中等题
// ---------------------------------------------------------------------------

function p1(): number[] {
  const opts: Perm[] = [
    fromTwoLine(8, [3, 4, 5, 1, 2]),
    fromCycles(8, [[1, 2], [3, 4, 5, 6, 7, 8]]),
    fromCycles(8, [[1, 4], [2, 5], [3, 6]]),
    fromCycles(8, [[1, 2, 3, 4], [2, 4]]),
    fromCycles(8, [[1, 2, 3], [4, 5, 6, 7]]),
  ];
  return opts.flatMap((p, i) => (sign(p) === 1 ? [i + 1] : []));
}

function p2(): number {
  // 照题面：从左往右扫相邻两数，前大后小就对调；一遍遍扫到没有可调的。
  const a = [5, 6, 2, 4, 1, 3];
  let swaps = 0;
  let changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i + 1 < a.length; i++)
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        swaps++;
        changed = true;
      }
  }
  // 换一种扫法（每次只对调最左边的一对逆序，再从头扫），对调次数应一样
  const b = [5, 6, 2, 4, 1, 3];
  let swaps2 = 0;
  for (;;) {
    const i = b.findIndex((x, k) => k + 1 < b.length && x > b[k + 1]);
    if (i < 0) break;
    [b[i], b[i + 1]] = [b[i + 1], b[i]];
    swaps2++;
  }
  // 再换一种：每次对调最右边的一对
  const c = [5, 6, 2, 4, 1, 3];
  let swaps3 = 0;
  for (;;) {
    let i = -1;
    for (let k = 0; k + 1 < c.length; k++) if (c[k] > c[k + 1]) i = k;
    if (i < 0) break;
    [c[i], c[i + 1]] = [c[i + 1], c[i]];
    swaps3++;
  }
  if (swaps !== swaps2 || swaps !== swaps3) throw new Error('p2：对调次数和扫法有关？');
  return swaps;
}

function p3(): number {
  return allPerms(6).filter((p) => sign(p) === 1 && order(p) === 2).length;
}

function p4(): number[] {
  const reach = eight();
  if (reach.size !== 181440) throw new Error(`p4：八数码可达局面应是 181440，算得 ${reach.size}`);
  // 0 是空格，按行读
  const opts = [
    [1, 2, 3, 4, 8, 5, 7, 6, 0],
    [1, 2, 3, 4, 0, 6, 7, 5, 8],
    [4, 1, 3, 5, 2, 6, 7, 8, 0],
    [1, 2, 3, 4, 5, 6, 0, 8, 7],
    [1, 2, 3, 4, 5, 6, 8, 0, 7],
  ];
  return opts.flatMap((b, i) => (reach.has(b.join(',')) ? [] : [i + 1]));
}

// ---------------------------------------------------------------------------
// 难题、思考题里的数（读过 problems.yaml 以后补的核对，不参与比对）
// ---------------------------------------------------------------------------

// 魔方：块用位置 (x, y, z) ∈ {−1,0,1}³ 记，贴纸记成（位置，法向）。R = +x，U = +y，F = +z。
// 拧一个面（顺时针，从这一面的外面看）= 绕外法向 n 转 −90°：v ↦ −(n×v) + n(n·v)。
type V3 = [number, number, number];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const rot = (n: V3, v: V3): V3 => {
  const c = cross(n, v);
  const d = dot(n, v);
  return [-c[0] + n[0] * d, -c[1] + n[1] * d, -c[2] + n[2] * d];
};
const FACES: Record<string, V3> = { R: [1, 0, 0], L: [-1, 0, 0], U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1] };
const k3 = (v: V3) => v.join(',');

interface Sticker {
  home: string; // 块的原位置
  pos: V3;
  nor: V3;
}

function newCube(): Sticker[] {
  const out: Sticker[] = [];
  for (const x of [-1, 0, 1])
    for (const y of [-1, 0, 1])
      for (const z of [-1, 0, 1]) {
        const p: V3 = [x, y, z];
        const nz = p.filter((c) => c !== 0).length;
        if (nz < 2) continue; // 只看角块（3 个非零）、棱块（2 个非零）
        for (let a = 0; a < 3; a++)
          if (p[a] !== 0) {
            const n: V3 = [0, 0, 0];
            n[a] = p[a];
            out.push({ home: k3(p), pos: p, nor: n });
          }
      }
  return out;
}

function turn(cube: Sticker[], face: string, times: number) {
  const n = FACES[face];
  for (let t = 0; t < times; t++)
    for (const s of cube)
      if (dot(s.pos, n) === 1) {
        s.pos = rot(n, s.pos);
        s.nor = rot(n, s.nor);
      }
}

function runAlg(cube: Sticker[], alg: string) {
  for (const m of alg.split(' ')) {
    const times = m.endsWith("'") ? 3 : m.endsWith('2') ? 2 : 1;
    turn(cube, m[0], times);
  }
}

/** 块的位置置换：原在 home 的块现在在哪。返回角块、棱块各自长度 ≥ 2 的轮换的长度。 */
function cubeCycles(cube: Sticker[]) {
  const where = new Map<string, string>();
  for (const s of cube) where.set(s.home, k3(s.pos));
  const lens = (kind: number) => {
    const homes = [...where.keys()].filter((h) => h.split(',').filter((c) => c !== '0').length === kind);
    const seen = new Set<string>();
    const out: number[] = [];
    for (const h of homes) {
      if (seen.has(h)) continue;
      let y = h;
      let len = 0;
      while (!seen.has(y)) {
        seen.add(y);
        y = where.get(y)!;
        len++;
      }
      if (len > 1) out.push(len);
    }
    return out.sort((a, b) => b - a);
  };
  return { corners: lens(3), edges: lens(2) };
}

function sameNormalHome(s: Sticker): boolean {
  // 块回到原位时，这张贴纸的法向应和开始时一样：开始时法向在 home 的某个非零坐标上
  const h = s.home.split(',').map(Number);
  return h.some((c, a) => c !== 0 && s.nor[a] === c && s.nor.every((d, b) => b === a || d === 0));
}

function parityOf(lens: number[]) {
  return lens.reduce((s, k) => s + (k - 1), 0) % 2;
}

function checkHard() {
  // p5：每拧一个面 90°，角块、棱块各一个 4-轮换
  for (const f of Object.keys(FACES)) {
    const c = newCube();
    turn(c, f, 1);
    const { corners, edges } = cubeCycles(c);
    if (corners.join(',') !== '4' || edges.join(',') !== '4') throw new Error(`p5：拧 ${f} 应是角块、棱块各一个 4-轮换`);
  }
  // p5（1）的不变量：随机拧 2000 串，角块、棱块的奇偶总相同，从没有「只对调两个棱块」
  let seed = 12345;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const fs = Object.keys(FACES);
  for (let trial = 0; trial < 2000; trial++) {
    const c = newCube();
    const len = 1 + Math.floor(rnd() * 30);
    for (let k = 0; k < len; k++) turn(c, fs[Math.floor(rnd() * 6)], 1 + Math.floor(rnd() * 3));
    const { corners, edges } = cubeCycles(c);
    if (parityOf(corners) !== parityOf(edges)) throw new Error('p5：角块、棱块的奇偶应相同');
    if (corners.length === 0 && edges.join(',') === '2') throw new Error('p5：竟拧出了只对调两个棱块');
  }
  // p5（2）：T-perm 只对调两个角块、两个棱块，朝向也都不变
  {
    const c = newCube();
    runAlg(c, "R U R' U' R' F R2 U' R' U' R U R' F'");
    const { corners, edges } = cubeCycles(c);
    if (corners.join(',') !== '2' || edges.join(',') !== '2') throw new Error(`p5：T-perm 应对调两角两棱，算得角 ${corners} 棱 ${edges}`);
    const moved = new Set(c.filter((s) => k3(s.pos) !== s.home).map((s) => s.home));
    const twisted = c.filter((s) => k3(s.pos) === s.home && !sameNormalHome(s));
    if (moved.size !== 4 || twisted.length !== 0) throw new Error('p5：T-perm 应只动 4 块、不扭朝向');
  }

  // p6：几个恒等式；3-轮换在 S_4、S_5 里生成 A_n
  for (const [a, b, c, d] of [
    [1, 2, 3, 4],
    [3, 1, 4, 2],
  ]) {
    const n = 4;
    if (!same(fromCycles(n, [[a, b], [a, c]]), fromCycles(n, [[a, c, b]]))) throw new Error('p6：(a b)(a c) = (a c b)');
    if (!same(fromCycles(n, [[a, b], [c, d]]), fromCycles(n, [[a, b, c], [b, c, d]]))) throw new Error('p6：(a b)(c d) = (a b c)(b c d)');
    if (!same(fromCycles(n, [[a, b], [b, c]]), fromCycles(n, [[a, b, c]]))) throw new Error('p6：(a b)(b c) = (a b c)');
    if (!same(fromCycles(n, [[b, c], [c, d]]), fromCycles(n, [[b, c, d]]))) throw new Error('p6：(b c)(c d) = (b c d)');
  }
  for (const n of [3, 4, 5]) {
    const all = allPerms(n);
    const threes = all.filter((p) => cycleLengths(p).join(',') === ['3', ...Array(n - 3).fill('1')].join(','));
    const key = (p: Perm) => p.join(',');
    const gen = new Map<string, Perm>([[key(identity(n)), identity(n)]]);
    let frontier = [identity(n)];
    while (frontier.length) {
      const next: Perm[] = [];
      for (const p of frontier)
        for (const t of threes) {
          const q = compose(p, t);
          if (!gen.has(key(q))) {
            gen.set(key(q), q);
            next.push(q);
          }
        }
      frontier = next;
    }
    const An = all.filter((p) => sign(p) === 1);
    if (gen.size !== An.length || !An.every((p) => gen.has(key(p)))) throw new Error(`p6：3-轮换应生成 A_${n}`);
    // （2）后一半：加一个奇置换就生成 S_n
    const withOdd = new Set([...gen.keys()]);
    for (const p of gen.values()) withOdd.add(key(compose(p, fromCycles(n, [[1, 2]]))));
    if (withOdd.size !== all.length) throw new Error(`p6：再加一个对换应得 S_${n}`);
  }

  // p7（2）：空格从第 16 格往上、左、下、右，四步右乘 (16 12)(12 11)(11 15)(15 16)
  {
    const word = [
      [16, 12],
      [12, 11],
      [11, 15],
      [15, 16],
    ];
    const C = fromCycles(16, word);
    if (!same(C, fromCycles(16, [[11, 15, 12]]))) throw new Error('p7：绕一圈应是 (11 15 12)');
    // 真的在盘上滑：board[格] = 块，空格是 16
    const board = identity(16);
    let blank = 16;
    for (const to of [12, 11, 15, 16]) {
      [board[blank], board[to]] = [board[to], board[blank]];
      blank = to;
    }
    if (!same(board, C)) throw new Error('p7：真滑出来的局面应和 (11 15 12) 一样');
    if (board[11] !== 15 || board[15] !== 12 || board[12] !== 11) throw new Error('p7：第 11、15、12 格应放 15、12、11');
    // （3）P C P⁻¹ = (P(11) P(15) P(12))，P 不动 16
    const inv = (p: Perm) => {
      const q = p.slice();
      p.forEach((y, x) => (q[y] = x));
      return q;
    };
    for (let trial = 0; trial < 200; trial++) {
      const P = identity(16);
      for (let k = 15; k > 1; k--) {
        const j = 1 + Math.floor(rnd() * k);
        [P[k], P[j]] = [P[j], P[k]];
      }
      if (!same(compose(P, compose(C, inv(P))), fromCycles(16, [[P[11], P[15], P[12]]]))) throw new Error('p7（3）：换标签不对');
    }
    let f15 = 1;
    for (let k = 2; k <= 15; k++) f15 *= k;
    if (Math.abs(f15 / 2 / 6.5e11 - 1) > 0.01) throw new Error('p7：15!/2 ≈ 6.5×10¹¹');
  }

  // p8（3）：莱布尼茨和，两列相同为 0；还核它等于消元算出的行列式、D(I) = 1
  const leibniz = (A: number[][]) => {
    const n = A.length;
    return allPerms(n).reduce((s, p) => {
      let prod = sign(p);
      for (let j = 1; j <= n; j++) prod *= A[p[j] - 1][j - 1];
      return s + prod;
    }, 0);
  };
  const gauss = (M: number[][]) => {
    const A = M.map((r) => r.slice());
    const n = A.length;
    let det = 1;
    for (let c = 0; c < n; c++) {
      let piv = c;
      while (piv < n && Math.abs(A[piv][c]) < 1e-12) piv++;
      if (piv === n) return 0;
      if (piv !== c) {
        [A[piv], A[c]] = [A[c], A[piv]];
        det = -det;
      }
      det *= A[c][c];
      for (let r = c + 1; r < n; r++) {
        const f = A[r][c] / A[c][c];
        for (let k = c; k < n; k++) A[r][k] -= f * A[c][k];
      }
    }
    return det;
  };
  for (const n of [2, 3, 4]) {
    const I = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
    if (leibniz(I) !== 1) throw new Error('p8：D(I) 应是 1');
    for (let trial = 0; trial < 30; trial++) {
      const A = Array.from({ length: n }, () => Array.from({ length: n }, () => Math.floor(rnd() * 11) - 5));
      if (Math.abs(leibniz(A) - gauss(A)) > 1e-6) throw new Error('p8：莱布尼茨和应等于行列式');
      const p = Math.floor(rnd() * n);
      let q = Math.floor(rnd() * n);
      if (q === p) q = (p + 1) % n;
      for (let r = 0; r < n; r++) A[r][q] = A[r][p];
      if (leibniz(A) !== 0) throw new Error('p8：两列相同时 D 应为 0');
    }
  }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.permutation-parity',
  notes: {
    p1: '五个置换都在 S_8 里：逐位对调换回恒等、数对调次数定奇偶（和逆序数的奇偶互核）；A 5-轮换、B、D 偶，C、E 奇。',
    p2: '照题面真的冒泡：一遍遍从左往右扫、前大后小就对调，数对调次数；另用「每次调最左（最右）一对」两种扫法核次数相同。',
    p3: '穷举 S_6 的 720 个元素，逐个算阶和奇偶（奇偶同 p1 的办法）。',
    p4: '对 3×3 拼图从标准局面 BFS，可达局面 181440 个（9!/2），逐个看五个选项在不在里面。',
  },
  compute() {
    checkLesson();
    checkFigure();
    checkExample1();
    checkHard();
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
