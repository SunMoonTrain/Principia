// 独立验算 math.representation-theory.irreducible-representations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.irreducible-representations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

// ---------------------------------------------------------------------------
// 复数、复矩阵
// ---------------------------------------------------------------------------
type C = readonly [number, number];
type M = C[][];
const c = (re: number, im = 0): C => [re, im];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const abs = (a: C): number => Math.hypot(a[0], a[1]);
const div = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const csqrt = (a: C): C => {
  const r = Math.sqrt(abs(a));
  const t = Math.atan2(a[1], a[0]) / 2;
  return [r * Math.cos(t), r * Math.sin(t)];
};
const EPS = 1e-9;
const mat = (rows: (number | C)[][]): M => rows.map((r) => r.map((x) => (typeof x === 'number' ? c(x) : x)));
const mmul = (a: M, b: M): M =>
  a.map((row) => b[0].map((_x, j) => row.reduce<C>((s, x, k) => add(s, mul(x, b[k][j])), c(0))));

/** 复矩阵的秩（列主元消元）。 */
function rank(a: M): number {
  const w = a.map((r) => [...r]);
  let rk = 0;
  for (let j = 0; j < (w[0]?.length ?? 0) && rk < w.length; j++) {
    let p = rk;
    for (let i = rk; i < w.length; i++) if (abs(w[i][j]) > abs(w[p][j])) p = i;
    if (abs(w[p][j]) < EPS) continue;
    [w[rk], w[p]] = [w[p], w[rk]];
    for (let i = rk + 1; i < w.length; i++) {
      const f = div(w[i][j], w[rk][j]);
      w[i] = w[i].map((x, k) => sub(x, mul(f, w[rk][k])));
    }
    rk++;
  }
  return rk;
}

// ---------------------------------------------------------------------------
// p1：正六边形的 12 页，捡几页才保证断定整本不可约
// ---------------------------------------------------------------------------
/** 2 阶复矩阵的特征方向；数量矩阵返回 null（每个方向都是）。 */
function eigenLines(a: M): C[][] | null {
  const [[p, q], [r, s]] = a;
  if (abs(q) < EPS && abs(r) < EPS && abs(sub(p, s)) < EPS) return null;
  const tr = add(p, s);
  const root = csqrt(sub(mul(tr, tr), mul(c(4), sub(mul(p, s), mul(q, r)))));
  return [add(tr, root), sub(tr, root)].map((x) => {
    const l = div(x, c(2));
    const v1: C[] = [q, sub(l, p)];
    const v2: C[] = [sub(l, s), r];
    return Math.max(...v1.map(abs)) > Math.max(...v2.map(abs)) ? v1 : v2;
  });
}
const keeps = (a: M, v: C[]): boolean => {
  const w = a.map((row) => add(mul(row[0], v[0]), mul(row[1], v[1])));
  return abs(sub(mul(w[0], v[1]), mul(w[1], v[0]))) < 1e-7;
};
/** 几页共有一个特征方向吗？ */
function haveCommonLine(pages: M[]): boolean {
  const first = pages.find((a) => eigenLines(a) !== null);
  if (first === undefined) return true;
  return (eigenLines(first) ?? []).some((v) => pages.every((a) => keeps(a, v)));
}
/** 几页乘出来的矩阵张成几维。 */
function spanDim(pages: M[]): number {
  const basis: M[] = [mat([[1, 0], [0, 1]])];
  for (let i = 0; i < basis.length; i++)
    for (const a of pages) {
      const next = mmul(basis[i], a);
      if (rank([...basis, next].map((m) => m.flat())) > basis.length) basis.push(next);
    }
  return basis.length;
}

/** 正六边形的 12 个对称：把 6 个顶点仍送到顶点的正交矩阵，由顶点的像直接造出。 */
function hexagonPages(): M[] {
  const at = (k: number): [number, number] => [Math.cos((k * Math.PI) / 3), Math.sin((k * Math.PI) / 3)];
  const pages: M[] = [];
  // 顶点 0、1 送到相邻的两个顶点 k、k ± 1，矩阵由这两个像定下来
  const [p0, p1] = [at(0), at(1)];
  const det = p0[0] * p1[1] - p1[0] * p0[1];
  for (let k = 0; k < 6; k++)
    for (const step of [1, -1]) {
      const [q0, q1] = [at(k), at(k + step)];
      const row = (i: 0 | 1): number[] => [
        (q0[i] * p1[1] - q1[i] * p0[1]) / det,
        (q1[i] * p0[0] - q0[i] * p1[0]) / det,
      ];
      pages.push(mat([row(0), row(1)]));
    }
  return pages;
}

function p1(): number {
  const pages = hexagonPages();
  // 逐个试遍 2^12 个子集。手里的几页有公共的特征方向时，由它们生成的群就是一本可约的册子，断定不了；
  // 没有时，别的页再怎样也不会多出不变的直线，断定得了。
  // 另一种办法：几页乘出来的矩阵张成全部 2 阶矩阵（4 维），当且仅当没有公共方向。
  let worst = 0;
  for (let s = 1; s < 1 << pages.length; s++) {
    const hand = pages.filter((_a, i) => (s >> i) & 1);
    const undecided = haveCommonLine(hand);
    assert(undecided === spanDim(hand) < 4, `p1 子集 ${s}，两种办法不一致`);
    if (undecided) worst = Math.max(worst, hand.length);
  }
  return worst + 1;
}

// ---------------------------------------------------------------------------
// p2：n 个人围圈，有没有不全为 0 的记法，铃响后全变成 0
// ---------------------------------------------------------------------------
function p2(): number {
  let count = 0;
  for (let n = 5; n <= 20; n++) {
    // 办法一：「换成左右邻居之和」的矩阵不满秩
    const a = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_x, j) => (j === (i + 1) % n || j === (i + n - 1) % n ? 1 : 0)));
    const singular = rank(mat(a)) < n;
    // 办法二：头两人记 x、y，由「第 j−1 人加第 j+1 人等于 0」往下推两位，绕一圈接得上才行。
    // 推 n 步是一个 2 阶整数矩阵 S，有不为 0 的 (x, y) 满足 S(x, y) = (x, y)，当且仅当 det(S − I) = 0
    let [p, q, r, s] = [1, 0, 0, 1];
    for (let k = 0; k < n; k++) [p, q, r, s] = [r, s, -p, -q];
    assert(singular === ((p - 1) * (s - 1) - q * r === 0), `p2 n=${n}，两种办法不一致`);
    if (singular) count++;
  }
  return count;
}

// ---------------------------------------------------------------------------
// p3：桌子。脚底高度 h ≥ 地面 g，四脚共面；先落稳（重心最低），再往一角压
// ---------------------------------------------------------------------------
function p3(): number[] {
  const g = [2, 7, 9, 1];
  // 四个脚印的坐标，共面就是 h = a + b x + c y。用整数枚举 (h1, h2, h3)，h4 由平面算出。
  const settle = (press: number): number[] => {
    let best: { key: [number, number]; h: number[] } | null = null;
    for (let h1 = 0; h1 <= 30; h1++)
      for (let h2 = 0; h2 <= 30; h2++)
        for (let h3 = 0; h3 <= 30; h3++) {
          const h = [h1, h2, h3, h1 + h3 - h2];
          if (h.some((x, i) => x < g[i])) continue;
          const key: [number, number] = [h[0] + h[1] + h[2] + h[3], h[press]];
          if (!best || key[0] < best.key[0] || (key[0] === best.key[0] && key[1] < best.key[1])) best = { key, h };
        }
    if (!best) throw new Error('放不下');
    return best.h.map((x, i) => x - g[i]);
  };
  const a = settle(1);
  const b = settle(3);
  assert(a.filter((x) => x === 0).length === 3 && b.filter((x) => x === 0).length === 3, 'p3：都应当是三条腿着地');
  return [a[3], b[1]];
}

// ---------------------------------------------------------------------------
// p4：三个人的净胜分拆成实力差和绕圈；11 个人的实力表有几维
// ---------------------------------------------------------------------------
function strengthDim(n: number): number {
  const pairs: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
  assert(n !== 11 || pairs.length === 55, 'p4：11 人应有 55 对');
  // 办法一：第 k 个人的实力分是 1、别人是 0 时的成绩表，一行一张；它们张成全部这样的表
  const byPlayer = Array.from({ length: n }, (_, k) => pairs.map(([i, j]) => (i === k ? 1 : j === k ? -1 : 0)));
  // 办法二：这样的表当且仅当每三个人绕一圈，三个净胜分加起来是 0；数独立的条件
  const at = (i: number, j: number): number => pairs.findIndex(([x, y]) => x === i && y === j);
  const cycles: number[][] = [];
  for (let j = 1; j < n; j++)
    for (let k = j + 1; k < n; k++) {
      const row = pairs.map(() => 0);
      row[at(0, j)] = 1;
      row[at(j, k)] = 1;
      row[at(0, k)] = -1;
      cycles.push(row);
    }
  const dim = rank(mat(byPlayer));
  assert(dim === pairs.length - rank(mat(cycles)), 'p4：实力表的维数，两种办法不一致');
  return dim;
}

function p4(): number[] {
  // 三段依次是马歇尔对雷蒂、雷蒂对塔塔科维尔、塔塔科维尔对马歇尔
  const s = [1, 2, 1];
  // 办法一：实力分取净胜分合计的三分之一，减掉以后看剩下的
  const total = [s[0] - s[2], s[1] - s[0], s[2] - s[1]];
  const a = total.map((x) => x / 3);
  const rest = s.map((x, i) => x - (a[i] - a[(i + 1) % 3]));
  assert(rest.every((x) => Math.abs(x - rest[0]) < EPS), 'p4：剩下的应当三段一样多');
  // 办法二：塔塔科维尔的实力分定为 0，按 a − b + k = 1、b + k = 2、−a + k = 1 解出 k、a、b
  const k = (1 + 2 + 1) / 3;
  const [m, r] = [k - 1, 2 - k];
  assert(Math.abs(m - r + k - 1) < EPS && Math.abs(rest[0] - k) < EPS, 'p4：绕圈的那份');
  assert(Math.abs(a[0] - a[1] - (m - r)) < EPS, 'p4：实力分之差');
  // 第二个数是马歇尔的实力分减去雷蒂的
  return [rest[0], a[0] - a[1], strengthDim(11)];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.irreducible-representations',
  notes: {
    p1: '由顶点的像造出 12 个矩阵，试遍 4095 个子集：求公共的特征方向（复数上），另用它们乘出的矩阵张成几维核对。断定不了的最多几页，再加 1。',
    p2: 'n 从 5 到 20，求「换成左右邻居之和」的矩阵满不满秩；另由头两人的数往下推，看绕一圈接不接得上。',
    p3: '枚举四个脚底的整数高度，要求共面、不低于地面，先取重心最低，再把被压的角压到最低，读另一角的空隙。',
    p4: '三人：由合计定实力分，再解方程组核对。11 人：单人表的秩，和 55 减去三人绕圈条件的秩核对。',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
