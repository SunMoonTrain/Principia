// 独立验算 math.representation-theory.representations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解里的判据：都回到「ρ(gh) = ρ(g)ρ(h)，每个矩阵可逆」，把整张乘法表核一遍。
// 单独运行：npx tsx tools/verify/math.representation-theory.representations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---------------------------------------------------------------------------
// 复数和复矩阵
// ---------------------------------------------------------------------------
type C = readonly [number, number];
type M = C[][];
const c = (re: number, im = 0): C => [re, im];
const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const csub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cabs = (a: C) => Math.hypot(a[0], a[1]);
const cinv = (a: C): C => {
  const d = a[0] * a[0] + a[1] * a[1];
  return [a[0] / d, -a[1] / d];
};
const cis = (deg: number): C => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
const EPS = 1e-8;

const real = (rows: number[][]): M => rows.map((r) => r.map((x) => c(x)));
const eye = (n: number): M => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => c(i === j ? 1 : 0)));
const mul = (a: M, b: M): M =>
  a.map((row) => b[0].map((_, j) => row.reduce<C>((s, x, k) => cadd(s, cmul(x, b[k][j])), c(0))));
const scale = (k: C, a: M): M => a.map((r) => r.map((x) => cmul(k, x)));
const same = (a: M, b: M) => a.length === b.length && a.every((r, i) => r.every((x, j) => cabs(csub(x, b[i][j])) < EPS));
const transpose = (a: M): M => a[0].map((_, j) => a.map((r) => r[j]));
const conj = (a: M): M => a.map((r) => r.map((x) => c(x[0], -x[1])));

/** 高斯消元：行列式和逆（行列式为 0 时逆是 null）。 */
function detInv(a: M): { det: C; inv: M | null } {
  const n = a.length;
  const w: M = a.map((r, i) => [...r, ...eye(n)[i]]);
  let det = c(1);
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k; i < n; i++) if (cabs(w[i][k]) > cabs(w[p][k])) p = i;
    if (cabs(w[p][k]) < EPS) return { det: c(0), inv: null };
    if (p !== k) {
      [w[p], w[k]] = [w[k], w[p]];
      det = cmul(det, c(-1));
    }
    det = cmul(det, w[k][k]);
    const q = cinv(w[k][k]);
    w[k] = w[k].map((x) => cmul(x, q));
    for (let i = 0; i < n; i++) if (i !== k) w[i] = w[i].map((x, j) => csub(x, cmul(w[i][k], w[k][j])));
  }
  return { det, inv: w.map((r) => r.slice(n)) };
}
const inv = (a: M): M => {
  const { inv: b } = detInv(a);
  if (!b) throw new Error('矩阵不可逆');
  return b;
};
const mpow = (a: M, k: number): M => {
  const base = k < 0 ? inv(a) : a;
  let out = eye(a.length);
  for (let i = 0; i < Math.abs(k); i++) out = mul(out, base);
  return out;
};
const rot = (deg: number): M => real([
  [Math.cos((deg * Math.PI) / 180), -Math.sin((deg * Math.PI) / 180)],
  [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180)],
]);

// ---------------------------------------------------------------------------
// 有限群：元素编号 0…n−1，乘法表 t[g][h]（先 h 后 g）
// ---------------------------------------------------------------------------
type Table = number[][];
/** rho 是不是表示：每个矩阵可逆，整张乘法表都对得上。 */
const isRep = (t: Table, rho: M[]) =>
  rho.every((m) => detInv(m).inv !== null) && t.every((row, g) => row.every((gh, h) => same(rho[gh], mul(rho[g], rho[h]))));

/** 由若干置换（p[x] = x 去的位置）生成的群。 */
function permGroup(gens: number[][]): { el: number[][]; t: Table } {
  const comp = (g: number[], h: number[]) => h.map((x) => g[x]);
  const el: number[][] = [gens[0].map((_, i) => i)];
  const idx = (p: number[]) => el.findIndex((q) => q.every((x, i) => x === p[i]));
  for (let i = 0; i < el.length; i++) for (const g of gens) if (idx(comp(g, el[i])) < 0) el.push(comp(g, el[i]));
  return { el, t: el.map((g) => el.map((h) => idx(comp(g, h)))) };
}

// D_4：从 24 个置换里挑出「原来挨着的换完还挨着」的，不用 r^k s^j
const D4 = (() => {
  const all = permGroup([
    [1, 2, 3, 0],
    [1, 0, 2, 3],
  ]).el;
  const adj = (a: number, b: number) => (a - b + 4) % 2 === 1;
  const el = all.filter((p) => [0, 1, 2, 3].every((x) => adj(p[x], p[(x + 1) % 4])));
  const idx = (p: number[]) => el.findIndex((q) => q.every((x, i) => x === p[i]));
  return { el, t: el.map((g) => el.map((h) => idx(h.map((x) => g[x])))) };
})();
const CORNERS: [number, number][] = [
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
];
/** 角的置换 → 平面的线性变换：1、2 号角是一组基，由它们的去处解出矩阵。 */
const planeOf = (p: number[]): M => {
  const from = transpose(real([CORNERS[0], CORNERS[1]]));
  const to = transpose(real([CORNERS[p[0]], CORNERS[p[1]]]));
  return mul(to, inv(from));
};
const permMatrix = (p: number[]): M => real(p.map((_, y) => p.map((q) => (q === y ? 1 : 0))));

// ---------------------------------------------------------------------------
// p1：[k] ↦ A^k 要有意义（同一个剩余类配同一个矩阵），并且是 Z_6 的表示
// ---------------------------------------------------------------------------
function p1(): number[] {
  const options: M[] = [
    real([[0, -1], [1, 1]]),
    real([[0, 1], [1, 0]]),
    real([[1, 1], [0, 1]]),
    real([[-1, 0], [0, -1]]),
    rot(45),
  ];
  if (options.some((A) => same(A, rot(60)))) throw new Error('题面说五个矩阵都不是转 60° 的矩阵');
  const z6: Table = Array.from({ length: 6 }, (_, k) => Array.from({ length: 6 }, (_, l) => (k + l) % 6));
  return options.flatMap((A, i) => {
    if (detInv(A).inv === null) return [];
    const rho = z6.map((_, k) => mpow(A, k));
    let wellDefined = true;
    for (let k = -12; k <= 12; k++) if (!same(mpow(A, k), rho[((k % 6) + 6) % 6])) wellDefined = false;
    return wellDefined && isRep(z6, rho) ? [i + 1] : [];
  });
}

// ---------------------------------------------------------------------------
// p2：D_4 → 非零复数。由 e·e = e 得 e 贴 1。每个元素做 8 次都回到 e，所以每个数都是 8 次单位根；8 个元素逐个试 8 个单位根，乘法表一对不上就剪掉。
// 数用指数（mod 8）表示，全是整数运算。
// ---------------------------------------------------------------------------
function p2(): number {
  let count = 0;
  const lab: number[] = [];
  const ok = () => {
    const n = lab.length;
    for (let g = 0; g < n; g++) for (let h = 0; h < n; h++) {
      const gh = D4.t[g][h];
      if (gh < n && lab[gh] !== (lab[g] + lab[h]) % 8) return false;
    }
    return true;
  };
  const rec = () => {
    if (lab.length === D4.el.length) {
      count++;
      return;
    }
    for (let z = 0; z < 8; z++) {
      lab.push(z);
      if (ok()) rec();
      lab.pop();
    }
  };
  rec();
  return count;
}

// ---------------------------------------------------------------------------
// p3：六个分式。乘法表由真代入数值得到（取几个 λ），矩阵抄法的倍数由「自己代入自己若干次回到 λ」限出有限个候选，
// 再把所有候选组合逐个核 36 个乘积。t[f][g] 是「把 g 代进 f」，对应矩阵 M_f M_g。
// ---------------------------------------------------------------------------
const CROSS: M[] = [
  real([[1, 0], [0, 1]]), // λ
  real([[0, 1], [1, 0]]), // 1/λ
  real([[-1, 1], [0, 1]]), // 1 − λ
  real([[0, 1], [-1, 1]]), // 1/(1 − λ)
  real([[1, -1], [1, 0]]), // (λ − 1)/λ
  real([[1, 0], [1, -1]]), // λ/(λ − 1)
];
const FORMULAS: ((x: number) => number)[] = [(x) => x, (x) => 1 / x, (x) => 1 - x, (x) => 1 / (1 - x), (x) => (x - 1) / x, (x) => x / (x - 1)];
function crossTable(): Table {
  const xs = [0.3, 2.7, -1.9, 5.1];
  return FORMULAS.map((f) =>
    FORMULAS.map((g) => {
      const k = FORMULAS.findIndex((h) => xs.every((x) => Math.abs(h(x) - f(g(x))) < 1e-9));
      if (k < 0) throw new Error('代入以后应还在六个式子里');
      return k;
    }),
  );
}
function p3(): number {
  const t = crossTable();
  const moebius = (m: M, x: number) => (m[0][0][0] * x + m[0][1][0]) / (m[1][0][0] * x + m[1][1][0]);
  CROSS.forEach((m, i) => {
    if ([0.3, 2.7, -1.9].some((x) => Math.abs(moebius(m, x) - FORMULAS[i](x)) > 1e-9)) throw new Error('抄法和式子对不上');
  });
  const order = (g: number) => {
    let k = 1;
    for (let x = g; x !== 0; x = t[x][g]) k++;
    return k;
  };
  // 阶是 n 的式子，抄法 cM 要满足 (cM)^n = I；M^n = μI，所以 c^n = 1/μ，恰有 n 个 c
  const cands: M[][] = CROSS.map((m, g) => {
    const n = order(g);
    const mu = mpow(m, n)[0][0];
    if (!same(mpow(m, n), scale(mu, eye(2)))) throw new Error('M^n 应是数乘矩阵');
    const w = cinv(mu);
    const radius = cabs(w) ** (1 / n);
    const arg = (Math.atan2(w[1], w[0]) * 180) / Math.PI;
    return Array.from({ length: n }, (_, j) => scale(cmul(c(radius), cis((arg + 360 * j) / n)), m));
  });
  let count = 0;
  const rec = (chosen: M[]) => {
    if (chosen.length === 6) {
      if (isRep(t, chosen)) count++;
      return;
    }
    for (const m of cands[chosen.length]) rec([...chosen, m]);
  };
  rec([]);
  return count;
}

// ---------------------------------------------------------------------------
// p4：五种改法。拿一批 D_4 的表示去试：平面的 2 维、四个角的 4 维、四种 1 维、几个直接拼成的分块，
// 再各用不规则的复矩阵换基（免得全是实的、正交的矩阵把差别盖住）。
// 能推翻的由反例推翻；全过的三种另有一行证明，写在 notes 里。
// ---------------------------------------------------------------------------
function sampleReps(): M[][] {
  const plane = D4.el.map(planeOf);
  const corners = D4.el.map(permMatrix);
  const det = plane.map((m): M => [[detInv(m).det]]);
  const diag = D4.el.map((p): M => real([[p[0] % 2 === 0 ? 1 : -1]])); // 两条对角线对不对调
  const block = (a: M, b: M): M => [
    ...a.map((r) => [...r, ...b[0].map(() => c(0))]),
    ...b.map((r) => [...a[0].map(() => c(0)), ...r]),
  ];
  const base = [plane, corners, det, diag, plane.map((m, g) => block(m, det[g])), det.map((m, g) => block(m, diag[g])), D4.el.map(() => eye(3))];
  const twisted = base.map((rho) => {
    const n = rho[0].length;
    const P: M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => c(i === j ? 2 : (i + 2 * j) % 3, i < j ? 1 : 0.5 * i)));
    const Q = inv(P);
    return rho.map((m) => mul(mul(Q, m), P));
  });
  const reps = [...base, ...twisted];
  if (!reps.every((rho) => isRep(D4.t, rho))) throw new Error('检验用的册子本身应是表示');
  return reps;
}
function p4(): number[] {
  const ops: ((m: M) => M)[] = [transpose, conj, inv, (m) => scale(detInv(m).det, m), (m) => transpose(inv(m))];
  const reps = sampleReps();
  return ops.flatMap((f, i) => (reps.every((rho) => isRep(D4.t, rho.map(f))) ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// 讲解、例题、难题、思考题里的数（读过 lesson.md、problems.yaml 以后补的，不参与比对；不对时直接抛错）
// ---------------------------------------------------------------------------
function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(what);
}
const near = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) < eps;
const trace = (m: M) => m.reduce<C>((s, r, i) => cadd(s, r[i]), c(0));
const diag = (...d: C[]): M => d.map((x, i) => d.map((_, j) => (i === j ? x : c(0))));

function checkLesson(): void {
  // 两本舞谱：r 逆时针挪一格，s 沿 y 轴翻折；例 1 的表和 2×2 矩阵
  const r = [1, 2, 3, 0];
  const s = [1, 0, 3, 2];
  const comp = (g: number[], h: number[]) => h.map((x) => g[x]);
  assert(same(planeOf(r), rot(90)) && same(planeOf(s), real([[-1, 0], [0, 1]])), '乙的 r、s');
  const table: [number[], number[], number[][]][] = [
    [comp(r, r), [3, 4, 1, 2], [[-1, 0], [0, -1]]],
    [comp(r, comp(r, r)), [4, 1, 2, 3], [[0, 1], [-1, 0]]],
    [comp(r, s), [3, 2, 1, 4], [[0, -1], [-1, 0]]],
    [comp(r, comp(r, s)), [4, 3, 2, 1], [[1, 0], [0, -1]]],
    [comp(r, comp(r, comp(r, s))), [1, 4, 3, 2], [[0, 1], [1, 0]]],
    [comp(s, r), [1, 4, 3, 2], [[0, 1], [1, 0]]], // 先 r 后 s：只对调 2、4
  ];
  for (const [p, to, m] of table) assert(p.every((x, i) => x + 1 === to[i]) && same(planeOf(p), real(m)), `例 1 的表：${to}`);
  const R4 = permMatrix(r);
  const S4 = permMatrix(s);
  assert(same(mul(mul(S4, R4), S4), inv(R4)) && same(mpow(R4, 4), eye(4)), '甲的三条式子');
  // 丙的轴
  const P = real([[1, -1], [1, 1]]);
  assert(same(mul(mul(inv(P), planeOf(r)), P), rot(90)) && same(mul(mul(inv(P), planeOf(s)), P), real([[0, 1], [1, 0]])), '丙的 r、s');
  // 例 2、Z_5
  assert(same(mul(mul(planeOf(s), rot(-6)), planeOf(s)), rot(6)) && same(mpow(rot(-12), 30), eye(2)), '例 2');
  assert(near(trace(rot(72))[0], 0.618, 5e-4) && near(trace(rot(144))[0], -1.618, 5e-4), 'Z_5 的迹');
  assert(near(trace(rot(6))[0], 1.989, 5e-4) && near(trace(rot(12))[0], 1.956, 5e-4), '例 2 的迹');
}

/** Q_8 的八个 2×2 复矩阵，次序 1, −1, i, −i, j, −j, k, −k；乘法表由矩阵乘出来。 */
const Q8: M[] = [
  eye(2),
  [[c(0), c(0, -1)], [c(0, -1), c(0)]],
  real([[0, -1], [1, 0]]),
  [[c(0, -1), c(0)], [c(0), c(0, 1)]],
].flatMap((m) => [m, scale(c(-1), m)]);
const q8Table: Table = Q8.map((a) => Q8.map((b) => Q8.findIndex((m) => same(m, mul(a, b)))));

function checkQuaternion(): void {
  assert(q8Table.flat().every((k) => k >= 0) && isRep(q8Table, Q8), 'Q_8 应封闭');
  assert(q8Table[2][4] === 6 && q8Table[4][6] === 2 && q8Table[6][2] === 4, 'ij = k，jk = i，ki = j');
  const involutions = (t: Table) => t.filter((row, g) => g !== 0 && row[g] === 0).length;
  const e = D4.t.findIndex((row) => row.every((x, h) => x === h));
  assert(involutions(q8Table) === 1 && D4.t.filter((row, g) => g !== e && row[g] === e).length === 5, '2 阶元：Q_8 一个，D_4 五个');
  // p7（1）：三个半圈；（3）：a+bi 换成 2×2 实小块
  const half = [diag(c(1), c(1), c(1)), diag(c(1), c(-1), c(-1)), diag(c(-1), c(1), c(-1)), diag(c(-1), c(-1), c(1))].flatMap((m) => [m, m]);
  assert(isRep(q8Table, half), 'p7（1）应是表示');
  const blow = (m: M): M => m.flatMap((row) => [row.flatMap((x) => [c(x[0]), c(-x[1])]), row.flatMap((x) => [c(x[1]), c(x[0])])]);
  const big = Q8.map(blow);
  assert(isRep(q8Table, big) && big.every((m, i) => big.every((n, j) => i === j || !same(m, n))), 'p7（3）4×4 实矩阵应忠实');
}

function checkP5P6P8(): void {
  // p5：ζ、diag(i^a, (−1)^b)、三个正负号
  const zeta = c(Math.SQRT1_2, Math.SQRT1_2);
  const pw = (z: C, k: number) => Array.from({ length: k }).reduce<C>((s) => cmul(s, z), c(1));
  const distinct = (ms: M[]) => ms.every((m, i) => ms.every((n, j) => i === j || !same(m, n)));
  const add = (mods: number[]): { el: number[][]; t: Table } => {
    const el = mods.reduce<number[][]>((acc, m) => acc.flatMap((x) => Array.from({ length: m }, (_, k) => [...x, k])), [[]]);
    return { el, t: el.map((x) => el.map((y) => el.findIndex((z) => z.every((v, i) => v === (x[i] + y[i]) % mods[i])))) };
  };
  const z8 = add([8]);
  const z42 = add([4, 2]);
  const z222 = add([2, 2, 2]);
  const r1 = z8.el.map(([k]) => diag(pw(zeta, k), c(1)));
  const r2 = z42.el.map(([a, b]) => diag(pw(c(0, 1), a), pw(c(-1), b)));
  const r3 = z222.el.map((v) => diag(...v.map((x) => pw(c(-1), x))));
  assert(isRep(z8.t, r1) && distinct(r1) && isRep(z42.t, r2) && distinct(r2) && isRep(z222.t, r3) && distinct(r3), 'p5 的忠实表示');
  // p6：n = 3…12
  for (let n = 3; n <= 12; n++) {
    const th = (2 * Math.PI) / n;
    const R = real([[Math.cos(th), -Math.sin(th), 0], [Math.sin(th), Math.cos(th), 0], [0, 0, 1]]);
    const P = real([[0, -1, 0], [1, 0, 0], [0, 0, 1]]);
    for (const S of [diag(c(-1), c(1), c(-1)), diag(c(-1), c(1), c(1)), diag(c(1), c(-1), c(1))])
      assert(same(mpow(R, n), eye(3)) && same(mul(S, S), eye(3)) && same(mul(mul(S, R), S), inv(R)), 'p6 的三条式子');
    assert(same(mul(mul(inv(P), R), P), R) && same(mul(mul(inv(P), diag(c(1), c(-1), c(1))), P), diag(c(-1), c(1), c(1))), 'p6（3）的 P');
  }
  // p8：24 点一圈，f 是只在 8 点为 1 的早高峰
  const mod = (t: number) => ((t % 24) + 24) % 24;
  const f = (t: number) => (mod(t) === 8 ? 1 : 0);
  const peak = (h: (t: number) => number) => Array.from({ length: 24 }, (_, t) => t).filter((t) => h(t) === 1).join(',');
  const fast = (h: (t: number) => number) => (t: number) => h(t - 1);
  const back = (h: (t: number) => number) => (t: number) => h(-t);
  assert(peak(fast(f)) === '9' && peak(back(fast(f))) === '15' && peak(fast(back(f))) === '17', 'p8（1）（2）');
  const his = (h: (t: number) => number) => (t: number) => h(t + 1);
  assert(peak((t) => f(-t - 1)) === '15' && peak(back(his(f))) === '17', 'p8（4）');
  // 报告里给 p8（4）建议的新问：f(g·x) 的规定是表示，当且仅当任两个操作交换。在 D_4 作用于四个角、两条对角线上各核一次
  const rule = (acts: number[][], t: Table) => isRep(t, acts.map((p) => transpose(permMatrix(p))));
  const diagActs = D4.el.map((p) => (p[0] % 2 === 0 ? [0, 1] : [1, 0]));
  assert(!rule(D4.el, D4.t) && rule(diagActs, D4.t), 'f(g·x)：四个角上不行，两条对角线上行');
}

export const verification: Verification = {
  lesson: 'math.representation-theory.representations',
  notes: {
    p1: '对 k = −12…12 核 A^k 只由 k 除以 6 的余数决定，再核 Z_6 的 36 个乘积。',
    p2: '每个数都是 8 次单位根（g^8 = e）；8 个元素逐个试 8 种，按 64 个乘积剪枝，数剩下几种。',
    p3: '真代入数值得到六个式子的乘法表；阶是 n 的式子恰有 n 个可能的倍数，1·2·2·3·3·2 = 72 种组合逐个核 36 个乘积。',
    p4: '拿 14 本 D_4 的册子（含用复矩阵换过基的）核改完以后的 64 个乘积和可逆。A、C 有反例。B、D、E 全过，一般的理由：取共轭保持乘积；det 是乘法的，数能提到前面；(ab)⁻¹ᵀ = a⁻¹ᵀ b⁻¹ᵀ。',
  },
  compute() {
    if (D4.el.length !== 8) throw new Error('正方形的对称应有 8 个');
    checkLesson();
    checkQuaternion();
    checkP5P6P8();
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
