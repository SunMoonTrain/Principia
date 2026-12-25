// 独立验算 math.representation-theory.regular-representation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.regular-representation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

type Mat = number[][];
type Vec = number[];
const mmul = (a: Mat, b: Mat): Mat => a.map((r) => b[0].map((_x, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
const apply = (a: Mat, v: Vec): Vec => a.map((r) => r.reduce((s, x, k) => s + x * v[k], 0));
const eye = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_x, j) => (i === j ? 1 : 0)));
const vkey = (v: readonly number[]): string => v.map((x) => Math.round(x * 1e4) + 0).join();
const key = (a: Mat): string => a.map(vkey).join(';');

function rank(rows: Mat): number {
  const m = rows.map((r) => [...r]);
  const width = m.length === 0 ? 0 : m[0].length;
  let r = 0;
  for (let j = 0; j < width && r < m.length; j++) {
    let p = r;
    for (let i = r; i < m.length; i++) if (Math.abs(m[i][j]) > Math.abs(m[p][j])) p = i;
    if (Math.abs(m[p][j]) < 1e-9) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = r + 1; i < m.length; i++) {
      const f = m[i][j] / m[r][j];
      for (let k = j; k < width; k++) m[i][k] -= f * m[r][k];
    }
    r++;
  }
  return r;
}

/** 由几个矩阵生成的群，大小超过 limit 就报错。 */
function generate(gens: readonly Mat[], limit: number): Mat[] {
  const list = [eye(gens[0].length)];
  const seen = new Set(list.map(key));
  for (let i = 0; i < list.length; i++) for (const g of gens) {
    const next = mmul(g, list[i]);
    if (seen.has(key(next))) continue;
    seen.add(key(next));
    list.push(next);
    assert(list.length <= limit, '矩阵群没有封闭');
  }
  return list;
}

// ---------------------------------------------------------------------------
// p1：S_5 余下三种不可约表示的维数
// ---------------------------------------------------------------------------
function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}
function partitions(n: number, max = n): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (let k = Math.min(n, max); k >= 1; k--) for (const rest of partitions(n - k, k)) out.push([k, ...rest]);
  return out;
}
function p1(): number[] {
  // 共轭类：直接枚举 120 个置换，数轮换的长度有几种
  const s5 = permutations(5);
  const types = new Set(s5.map((p) => {
    const seen = new Set<number>();
    const lengths: number[] = [];
    for (let i = 0; i < 5; i++) {
      let length = 0;
      for (let j = i; !seen.has(j); j = p[j]) { seen.add(j); length++; }
      if (length > 0) lengths.push(length);
    }
    return lengths.sort().join();
  }));
  assert(s5.length === 120 && types.size === 7, 'p1：S_5 应有 120 个元素、7 个共轭类');
  // 办法一：平方和凑 120，余下三个都不是 1，全部枚举
  const left = 120 - 1 - 1 - 16 - 16;
  const found: number[][] = [];
  for (let x = 2; x * x <= left; x++) for (let y = x; y * y <= left; y++) for (let z = y; z * z <= left; z++) if (x * x + y * y + z * z === left) found.push([x, y, z]);
  assert(found.length === 1, `p1：应只有一种凑法，实得 ${found.length} 种`);
  // 办法二：钩长公式
  const dims = partitions(5).map((shape) => {
    let hooks = 1;
    shape.forEach((width, i) => {
      for (let j = 0; j < width; j++) hooks *= width - j + shape.filter((w, k) => k > i && w > j).length;
    });
    return 120 / hooks;
  }).sort((a, b) => a - b);
  assert(dims.join() === [1, 1, 4, 4, ...found[0]].sort((a, b) => a - b).join(), 'p1：和钩长公式不一致');
  return found[0];
}

// ---------------------------------------------------------------------------
// p2：哪几批东西的置换表示把五种不可约表示都装进去了
// ---------------------------------------------------------------------------
function p2(): number[] {
  const quarter: Mat = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
  const third: Mat = [[0, 0, 1], [1, 0, 0], [0, 1, 0]];
  const group = generate([quarter, third], 24);
  assert(group.length === 24, 'p2：立方体应有 24 个旋转');
  // 五种不可约表示，都写成实矩阵
  const diagonals: Vec[] = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1]];
  const sign = (g: Mat): number => {
    const p = diagonals.map((d) => diagonals.findIndex((e) => Math.abs(apply(g, d).reduce((s, x, i) => s + x * e[i], 0)) === 3));
    let s = 1;
    for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) if (p[j] > p[i]) s = -s;
    return s;
  };
  // 2 维的那种：三条坐标轴的重排，限制在坐标和为 0 的平面，用标准正交基
  const plane: Mat = [[Math.SQRT1_2, -Math.SQRT1_2, 0], [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)]];
  const columns = plane[0].map((_x, j) => plane.map((r) => r[j]));
  const irreps: ((g: Mat) => Mat)[] = [
    () => [[1]],
    (g) => [[sign(g)]],
    (g) => mmul(plane, mmul(g.map((r) => r.map(Math.abs)), columns)),
    (g) => g,
    (g) => g.map((r) => r.map((x) => x * sign(g))),
  ];
  const trace = (a: Mat): number => a.reduce((s, r, i) => s + r[i], 0);
  irreps.forEach((r, i) => irreps.forEach((q, j) => {
    const mean = group.reduce((s, g) => s + trace(r(g)) * trace(q(g)), 0) / 24;
    assert(Math.abs(mean - (i === j ? 1 : 0)) < 1e-9, 'p2：五种表示应当两两不等价、各自不可约');
  }));

  // 每样东西写成空间里的一个集合（一组点），旋转就是转点
  type Thing = Vec[];
  const name = (t: Thing): string => t.map(vkey).sort().join('|');
  const range = [-1, 0, 1];
  const cube = range.flatMap((x) => range.flatMap((y) => range.map((z) => [x, y, z])));
  const size = (v: Vec): number => v.reduce((s, x) => s + Math.abs(x), 0);
  const faces = cube.filter((v) => size(v) === 1);
  const edges = cube.filter((v) => size(v) === 2);
  const corners = cube.filter((v) => size(v) === 3);
  const arrows: Thing[] = edges.flatMap((m) => {
    const axis = m.findIndex((x) => x === 0);
    // 箭头：中点，加上偏向箭头那头的一个点
    return [1, -1].map((s) => [m, m.map((x, i) => (i === axis ? s / 2 : x))]);
  });
  const triples: Thing[] = corners.flatMap((a, i) => corners.flatMap((b, j) => corners.flatMap((c, k) => (i < j && j < k ? [[a, b, c]] : []))));
  // 魔方的一格：落在哪一面，就在那个方向上取 1.5
  const stickers: Thing[] = faces.flatMap((f) => cube.filter((v) => v.reduce((s, x, i) => s + x * f[i], 0) === 1).map((v) => [v.map((x, i) => x + f[i] / 2)]));
  const lots: Thing[][] = [[...faces, ...edges].map((v) => [v]), arrows, triples, stickers, corners.map((v) => [v])];
  assert(lots.map((l) => l.length).join() === '18,24,56,54,8', 'p2：各批的件数');

  return lots.flatMap((things, index) => {
    const at = new Map(things.map((t, i) => [name(t), i]));
    assert(at.size === things.length, 'p2：有两样东西重名');
    const moves = group.map((g) => things.map((t) => {
      const to = at.get(name(t.map((v) => apply(g, v))));
      if (to === undefined) throw new Error('自检没过：转到这一批外面去了');
      return to;
    }));
    // 办法一：特征标的内积
    const byCharacter = irreps.map((r) => Math.round(group.reduce((s, g, i) => s + trace(r(g)) * moves[i].filter((to, from) => to === from).length, 0) / 24));
    // 办法二：每条轨道取一件，数它的稳定子群固定住几维（不用特征标）
    const done = new Set<number>();
    const byOrbit = irreps.map(() => 0);
    things.forEach((_t, i) => {
      if (done.has(i)) return;
      moves.forEach((m) => done.add(m[i]));
      const stabilizer = group.filter((_g, k) => moves[k][i] === i);
      irreps.forEach((r, k) => {
        const d = r(group[0]).length;
        const rows = stabilizer.flatMap((g) => r(g).map((row, a) => row.map((x, b) => x - (a === b ? 1 : 0))));
        byOrbit[k] += d - rank(rows);
      });
    });
    assert(byCharacter.join() === byOrbit.join(), `p2：第 ${index + 1} 批两种办法不一致`);
    assert(byOrbit.reduce((s, m, k) => s + m * [1, 1, 2, 3, 3][k], 0) === things.length, 'p2：维数对不上');
    return byOrbit.every((m) => m > 0) ? [index + 1] : [];
  });
}

// ---------------------------------------------------------------------------
// p3：和群能换先后的实对称矩阵，最多有几个不同的特征值
// ---------------------------------------------------------------------------
/** 实对称矩阵的特征值（雅可比旋转）。 */
function eigenvalues(input: Mat): number[] {
  const a = input.map((r) => [...r]);
  const n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) off += a[i][j] * a[i][j];
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-300) continue;
      const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
      const c = 1 / Math.sqrt(t * t + 1);
      const s = t * c;
      for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; }
      for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; }
    }
  }
  return a.map((r, i) => r[i]).sort((x, y) => x - y);
}
/** 在「和 moves 都交换的实对称矩阵」里随手取一个，数不同的特征值。随手取的那个取到最多。 */
function levels(moves: readonly number[][], seed: number): number[] {
  const n = moves[0].length;
  const h: Mat = Array.from({ length: n }, () => Array.from({ length: n }, () => Number.NaN));
  let state = seed;
  const random = (): number => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647 - 0.5;
  };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (!Number.isNaN(h[i][j])) continue;
    const x = random();
    for (const m of moves) { h[m[i]][m[j]] = x; h[m[j]][m[i]] = x; }
  }
  for (const m of moves) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) assert(h[m[i]][m[j]] === h[i][j] && h[i][j] === h[j][i], 'p3：矩阵应当对称、和群交换');
  const sizes: number[] = [];
  let previous = Number.NEGATIVE_INFINITY;
  for (const x of eigenvalues(h)) {
    if (x - previous > 1e-7) sizes.push(1);
    else sizes[sizes.length - 1]++;
    previous = x;
  }
  return sizes;
}
function p3(): number[] {
  const phi = (1 + Math.sqrt(5)) / 2;
  const axis = [0, 1, phi].map((x) => x / Math.hypot(1, phi));
  const c = Math.cos((2 * Math.PI) / 5), s = Math.sin((2 * Math.PI) / 5);
  const [x, y, z] = axis;
  const cross: Mat = [[0, -z, y], [z, 0, -x], [-y, x, 0]];
  const fifth = eye(3).map((r, i) => r.map((e, j) => c * e + s * cross[i][j] + (1 - c) * axis[i] * axis[j]));
  const third: Mat = [[0, 0, 1], [1, 0, 0], [0, 1, 0]];
  const group = generate([fifth, third], 60);
  assert(group.length === 60, 'p3：应有 60 个转动');
  // 足球的顶点之一：二十面体一条棱的三等分点。棱的两端是 (0,1,φ) 和 (0,-1,φ)
  const start = [0, 1 / 3, phi];
  const atoms = [...new Map(group.map((g) => { const v = apply(g, start); return [vkey(v), v] as const; })).values()];
  assert(atoms.length === 60, 'p3：足球应有 60 个顶点，每个恰好由一个转动送到');
  const at = new Map(atoms.map((v, i) => [vkey(v), i]));
  const cage = group.map((g) => atoms.map((v) => {
    const to = at.get(vkey(apply(g, v)));
    if (to === undefined) throw new Error('自检没过：足球的顶点转丢了');
    return to;
  }));
  const ring = Array.from({ length: 60 }, (_, k) => Array.from({ length: 60 }, (_x, i) => (i + k) % 60));
  const counts = [cage, ring].map((moves) => {
    const runs = [1, 7, 2026].map((seed) => levels(moves, seed));
    assert(runs.every((r) => r.length === runs[0].length), 'p3：几次随手取的个数应当相同');
    return runs[0];
  });
  // 笼子：d 维的那种出 d 个能级，每个 d 重
  assert([...counts[0]].sort((a, b) => a - b).join() === [1, 3, 3, 4, 5].flatMap((d) => Array.from({ length: d }, () => d)).sort((a, b) => a - b).join(), 'p3：笼子各能级的重数');
  return counts.map((r) => r.length);
}

// ---------------------------------------------------------------------------
// p4：1 到 100 里有几个是整数循环行列式的值
// ---------------------------------------------------------------------------
function p4(): number {
  // 行列式 = 和 × ½(三个差的平方和)。值在 1 到 100 之间时两个因子都是正整数、都不超过 100，
  // 所以差不超过 14，和不超过 100，三个数的绝对值都不超过 (100+28)/3 < 43。枚举到 60 足够。
  const hit = new Set<number>();
  for (let a = -60; a <= 60; a++) for (let b = -60; b <= 60; b++) for (let c = -60; c <= 60; c++) {
    // 照定义展开三行：(a b c)(c a b)(b c a)
    const det = a * (a * a - b * c) - b * (c * a - b * b) + c * (c * c - a * b);
    if (det >= 1 && det <= 100) hit.add(det);
  }
  assert(!hit.has(3) && hit.has(1) && hit.has(2), 'p4：最小的取不到的应是 3');
  let rule = 0;
  for (let n = 1; n <= 100; n++) {
    const ok = n % 3 !== 0 || n % 9 === 0;
    assert(ok === hit.has(n), `p4：${n} 和「不是 3 的倍数，或是 9 的倍数」不合`);
    if (ok) rule++;
  }
  assert(rule === hit.size, 'p4：两种数法不一致');
  return hit.size;
}

export const verification: Verification = {
  lesson: 'math.representation-theory.regular-representation',
  notes: {
    p1: '枚举 120 个置换数出 7 个共轭类；把 86 拆成三个大于 1 的数的平方和，全部枚举，只有一种；再用钩长公式算 S_5 的七个维数核对。',
    p2: '把 24 个旋转写成矩阵，每批东西写成空间里的点集真的去转。重数算两遍：特征标的内积；每条轨道取一件，数它的稳定子群在每种表示里固定住几维。',
    p3: '造出足球的 60 个顶点和 60 个转动，在和它们都交换的实对称矩阵里随手取三个，用雅可比旋转求特征值，数不同的有几个；圆圈同样做。',
    p4: '三个整数都从 −60 枚举到 60，照定义算行列式，收集 1 到 100 的值；另查恰好是「不是 3 的倍数，或是 9 的倍数」。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
