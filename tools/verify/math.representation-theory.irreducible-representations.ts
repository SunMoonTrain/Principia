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
// p1：两页能不能断定整本册子不可约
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
const commonLine = (a: M, b: M): C[] | undefined => {
  const la = eigenLines(a);
  if (la === null) return eigenLines(b)?.[0] ?? [c(1), c(0)];
  return la.find((v) => keeps(b, v));
};
/** 由两页乘出来的矩阵张成几维。 */
function spanDim(a: M, b: M): number {
  let words: M[] = [mat([[1, 0], [0, 1]])];
  const all: M[] = [...words];
  for (let len = 0; len < 4; len++) {
    words = words.flatMap((w) => [mmul(w, a), mmul(w, b)]);
    all.push(...words);
  }
  return rank(all.map((m) => m.flat()));
}

const PAIRS: [M, M][] = [
  [mat([[c(0, 1), 0], [0, c(0, -1)]]), mat([[0, 1], [-1, 0]])],
  [mat([[0, -1], [1, 0]]), mat([[-0.5, -Math.sqrt(3) / 2], [Math.sqrt(3) / 2, -0.5]])],
  [mat([[0, 1], [1, 0]]), mat([[0, -1], [-1, 0]])],
  [mat([[1, 0], [0, -1]]), mat([[0, 1], [1, 0]])],
  [mat([[1, 1], [0, -1]]), mat([[1, 0], [0, -1]])],
];

function p1(): number[] {
  const good: number[] = [];
  PAIRS.forEach(([a, b], i) => {
    const line = commonLine(a, b);
    const dim = spanDim(a, b);
    // 两页有公共的特征方向时，由这两页生成的群就是一个可约的例子，所以断定不了；
    // 没有时，别的页再怎样也不会多出不变的直线，所以断定得了。
    // 另一种办法：两页乘出来的矩阵张成全部 2 阶矩阵，当且仅当没有公共方向。
    assert((line === undefined) === (dim === 4), `p1 第 ${i + 1} 对，两种办法不一致`);
    if (line === undefined) good.push(i + 1);
  });
  return good;
}

// ---------------------------------------------------------------------------
// p2：六人围圈。整数矩阵的特征多项式，数它有几个不同的根
// ---------------------------------------------------------------------------
function charPoly(a: number[][]): number[] {
  // 法捷耶夫—勒威耶算法，全程整数。返回首项在前的系数。
  const n = a.length;
  let m = a.map((r) => r.map(() => 0));
  const co = [1];
  for (let k = 1; k <= n; k++) {
    m = a.map((row, i) => row.map((_x, j) => row.reduce((s, x, t) => s + x * m[t][j], 0) + (i === j ? co[k - 1] : 0)));
    const am = a.map((row, i) => row.map((_x, j) => a[i].reduce((s, x, t) => s + x * m[t][j], 0)));
    co.push(-am.reduce((s, row, i) => s + row[i], 0) / k);
  }
  return co;
}

function p2(): number {
  const n = 6;
  const a = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_x, j) => (j === (i + 1) % n || j === (i + n - 1) % n ? 1 : 0)));
  const p = charPoly(a);
  // 首一整系数，实对称：有理根是整数；每人的数至多变成最大者的 2 倍，所以根在 [−2, 2]。
  let rest = p;
  const roots: number[] = [];
  for (let x = -2; x <= 2; x++) {
    for (;;) {
      const q: number[] = [];
      for (const co of rest) q.push(co + x * (q[q.length - 1] ?? 0));
      if (rest.length === 1 || q[q.length - 1] !== 0) break;
      rest = q.slice(0, -1);
      if (!roots.includes(x)) roots.push(x);
    }
  }
  assert(rest.length === 1, 'p2：六个根应当都是整数');
  // 每个根都要有一份不全为 0 的实数记法：A − x 的秩小于 6
  assert(roots.every((x) => rank(mat(a.map((r, i) => r.map((v, j) => v - (i === j ? x : 0))))) < n), 'p2 的记法');
  return roots.length;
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
// p4：成绩表的两个子空间。55 个数，直接算秩
// ---------------------------------------------------------------------------
function tables(n: number): { strength: number; balanced: number; both: number } {
  const pairs: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs.push([i, j]);
  // 第 k 个人的实力分是 1、别人是 0 时的成绩表，一行一张；它们张成全部实力表
  const byPlayer: number[][] = Array.from({ length: n }, (_, k) => pairs.map(([i, j]) => (i === k ? 1 : j === k ? -1 : 0)));
  const strength = rank(mat(byPlayer));
  // 第 k 个人的净胜分合计，是 55 个数的一个线性式；都为 0 的解空间
  const totals = Array.from({ length: n }, (_, k) => pairs.map(([i, j]) => (i === k ? 1 : j === k ? -1 : 0)));
  const balanced = pairs.length - rank(mat(totals));
  // 又是实力表又平手：把实力分代进合计
  const inside = totals.map((t) => byPlayer.map((b) => b.reduce((s, x, q) => s + x * t[q], 0)));
  const both = strength - rank(mat(inside));
  return { strength, balanced, both };
}

function p4(): number[] {
  const t = tables(11);
  assert(t.both === 0 && t.strength + t.balanced === 55, 'p4：两种表合起来应是直和');
  return [t.strength, t.balanced];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.irreducible-representations',
  notes: {
    p1: '逐对求公共的特征方向（复数上），另用两页乘出的矩阵张成几维核对。没有公共方向就断定得了；有的话，两页自己生成的群就是可约的例子。',
    p2: '6 阶整数矩阵的特征多项式用整数算出，全部因子试除，数不同的根，再核每个根都有记法。',
    p3: '枚举四个脚底的整数高度，要求共面、不低于地面，先取重心最低，再把被压的角压到最低，读另一角的空隙。',
    p4: '55 个数写成向量，实力表的维数是 11 张单人表的秩，平手表的维数是 55 减去 11 个合计的秩。',
  },
  compute() {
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
