// 独立验算 math.differential-geometry.ricci-curvature 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.ricci-curvature.ts
//
// 曲率一律由度规用差商直接算（把 ∇_i∇_j∂_k − ∇_j∇_i∂_k 算出来），不用讲解里「各平面截面曲率相加」那几条。
// p1 真的取一个球对称的空间度规（球外的史瓦西空间部分），算出三个截面曲率确实是题面说的比例，再算里奇张量。
// p2 在一批度规上逐个试选项；E 的高斯曲率由小圈的周长量出。
// p3 的 r² 系数由三维球面上球的体积直接积分、拟合得到，再解方程；另用准确的体积解一遍对照。
// p4 在一批随机度规上照两本书的约定各算一遍，读出 R_11、R、G_11 之间的倍数，再套到题面的数上。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type M = number[][];
type Metric = (x: V) => M;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const dot = (a: V, b: V) => a.reduce((s, x, i) => s + x * b[i], 0);
const add = (a: V, b: V, c = 1) => a.map((x, i) => x + c * b[i]);

/** 可复现的随机数，(-1, 1) */
const rng = (seed: number) => () => {
  seed = (seed * 48271) % 2147483647;
  return (2 * seed) / 2147483647 - 1;
};

const inverse = (m: M): M => {
  const n = m.length;
  const a = m.map((r, i) => [...r, ...range(n).map((j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
    [a[c], a[p]] = [a[p], a[c]];
    a[c] = a[c].map((x, _k, row) => x / row[c]);
    for (let r = 0; r < n; r++) if (r !== c) a[r] = add(a[r], a[c], -a[r][c]);
  }
  return a.map((r) => r.slice(n));
};

const H = 4e-3;
/** 五点差商 */
const diff = <T>(f: (x: V) => T, x: V, i: number, get: (t: T) => number, h = H) => {
  const at = (e: number) => get(f(x.map((v, k) => (k === i ? v + e : v))));
  return (8 * (at(h) - at(-h)) - at(2 * h) + at(-2 * h)) / (12 * h);
};

/** conn(x)[i][k][m]：∇_i ∂_k 的第 m 个分量 */
const connection = (g: Metric, n: number) => (x: V) => {
  const N = range(n), inv = inverse(g(x));
  const dg = N.map((i) => N.map((a) => N.map((b) => diff(g, x, i, (t) => t[a][b]))));
  return N.map((i) => N.map((k) => {
    const low = N.map((s) => (dg[i][k][s] + dg[k][i][s] - dg[s][i][k]) / 2);
    return N.map((m) => dot(inv[m], low));
  }));
};

/** up[l][k][i][j] = R^l_{kij} */
const riemann = (g: Metric, p: V) => {
  const n = p.length, N = range(n), conn = connection(g, n), C = conn(p);
  const d = N.map((i) => N.map((j) => N.map((k) => N.map((m) => diff(conn, p, i, (t) => t[j][k][m])))));
  const twice = (i: number, j: number, k: number, m: number) =>
    d[i][j][k][m] + N.reduce((s, a) => s + C[j][k][a] * C[i][a][m], 0);
  return N.map((l) => N.map((k) => N.map((i) => N.map((j) => twice(i, j, k, l) - twice(j, i, k, l)))));
};

/** 缩并。last=false：第一、三个指标；last=true：第一、四个指标 */
const ricci = (g: Metric, p: V, last = false) => {
  const up = riemann(g, p), N = range(p.length);
  return N.map((k) => N.map((j) => N.reduce((s, i) => s + (last ? up[i][k][j][i] : up[i][k][i][j]), 0)));
};
const scalar = (g: Metric, p: V, Ric: M) => inverse(g(p)).reduce((s, r, i) => s + dot(r, Ric[i]), 0);

/** 平面 span(X,Y) 的截面曲率 */
const sectional = (g: Metric, p: V, X: V, Y: V) => {
  const up = riemann(g, p), G = g(p), N = range(p.length);
  const RY = N.map((l) => N.reduce((s, k) => s + N.reduce((t, i) => t + N.reduce((u, j) => u + up[l][k][i][j] * Y[k] * X[i] * Y[j], 0), 0), 0));
  const ip = (a: V, b: V) => dot(a, G.map((r) => dot(r, b)));
  return ip(RY, X) / (ip(X, X) * ip(Y, Y) - ip(X, Y) ** 2);
};

const randomMetric = (n: number, minus: number, seed: number): Metric => {
  const r = rng(seed), N = range(n);
  const c1 = N.map(() => N.map(() => N.map(() => 0.1 * r())));
  const c2 = N.map(() => N.map(() => N.map(() => N.map(() => 0.4 * r()))));
  return (x) => N.map((a) => N.map((b) => {
    const [i, j] = a < b ? [a, b] : [b, a];
    let s = i === j ? (i < minus ? -1 : 1) : 0;
    for (const u of N) { s += c1[i][j][u] * x[u]; for (const v of N) s += c2[i][j][u][v] * x[u] * x[v]; }
    return s + 0.1 * Math.sin(x[0] + 2 * x[n - 1]) * (i === j ? 1 : 0.5);
  }));
};

const near = (a: number, b: number, tol = 1e-5) => Math.abs(a - b) < tol;
const integer = (x: number, what: string) => {
  if (Math.abs(x - Math.round(x)) > 1e-3) throw new Error(`${what} 不近整数：${x}`);
  return Math.round(x) + 0;
};

export const verification: Verification = {
  lesson: 'math.differential-geometry.ricci-curvature',
  notes: {
    p1: '度规 dr²/(1−2m/r)+r²dΩ²，取 m=0.02、r=1，q=m/r³。三个截面曲率先核成 −q、−q、2q。',
    p2: '例子：随机度规（正定、一个负号、两个负号）；A 用半径 1、2 的四维球面，先核六张坐标平面的截面曲率都是 1/a²，再拿 R 和 6/a² 比；B 用 g_ij=δ_ij−⅓R_ikjl x^k x^l 造出截面曲率 −1、2、2；E 用 K=3 的球面，K 由小圈周长量出；另在随机二维度规上核 R_ij 是 g_ij 的截面曲率倍。',
    p3: '两个球各留到 r²，两数相除，不再化简：未舍入 14.1492。先化简成 1−3x 得 14.142，准确体积得 14.13，取三位都是 14.1。',
    p4: '三个随机度规（n=3、4，号差不同）上，两本书的 R_11、R、G_11 之比依次是 −1、1、−1。',
  },
  compute() {
    // ---- p1 ----
    const m = 0.02;
    const space: Metric = ([r, t]) => [[1 / (1 - (2 * m) / r), 0, 0], [0, r * r, 0], [0, 0, (r * Math.sin(t)) ** 2]];
    const at1 = [1, 1.1, 0.3];
    const K = [[[1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 0.6, 0.7]], [[0, 1, 0], [0, 0, 1]]].map(([X, Y]) => sectional(space, at1, X, Y) / m);
    if (!near(K[0], -1) || !near(K[1], -1) || !near(K[2], 2)) throw new Error(`p1 题面的截面曲率不对：${K}`);
    const Ric1 = ricci(space, at1), G1 = space(at1);
    const p1 = [Ric1[0][0] / G1[0][0] / m, Ric1[1][1] / G1[1][1] / m, scalar(space, at1, Ric1) / m].map((x, i) => integer(x, `p1 第 ${i + 1} 个`));

    // ---- p2 ----
    const S4 = (a: number): Metric => (x) => range(4).map((i) => range(4).map((j) => (i === j ? (a * x.slice(0, i).reduce((s, t) => s * Math.sin(t), 1)) ** 2 : 0)));
    const p0 = [0.9, 1.1, 1.3, 0.4];
    for (const a of [1, 2]) for (let i = 0; i < 4; i++) for (let j = 0; j < i; j++) {
      const K4 = sectional(S4(a), p0, range(4).map((t) => +(t === i)), range(4).map((t) => +(t === j)));
      if (!near(K4, 1 / (a * a))) throw new Error(`p2 A 的例子截面曲率不对：${K4}`);
    }
    const A = [1, 2].every((a) => near(scalar(S4(a), p0, ricci(S4(a), p0)), 6 / (a * a)));
    // B：K12=−1，K13=K23=2 → 逐个平面给 R_ijij，g_ij=δ_ij−⅓Σ R_ikjl x^k x^l
    const S = [[0, -1, 2], [-1, 0, 2], [2, 2, 0]];
    const bent: Metric = (x) => range(3).map((i) => range(3).map((j) =>
      i === j ? 1 - range(3).reduce((s, k) => s + S[i][k] * x[k] ** 2, 0) / 3 : (S[i][j] * x[i] * x[j]) / 3));
    const o = [0, 0, 0], RicB = ricci(bent, o);
    const allPos = RicB.every((r, i) => r[i] > 0.5 && r.every((v, j) => i === j || near(v, 0)));
    if (!allPos) throw new Error(`p2 B 的例子里奇张量不正：${RicB}`);
    const B = sectional(bent, o, [1, 0, 0], [0, 1, 0]) > 0;
    const samples = [
      { n: 2, g: randomMetric(2, 0, 21) }, { n: 3, g: randomMetric(3, 0, 22) },
      { n: 3, g: randomMetric(3, 1, 23) }, { n: 4, g: randomMetric(4, 2, 24) },
    ].map((s) => ({ ...s, p: range(s.n).map((i) => 0.05 * (i + 1)) }));
    const C = samples.every(({ g, p }) => {
      const g4: Metric = (x) => g(x).map((r) => r.map((v) => 4 * v));
      const a = ricci(g, p), b = ricci(g4, p);
      return a.every((r, i) => r.every((v, j) => near(v, b[i][j]))) && near(scalar(g, p, a), 4 * scalar(g4, p, b));
    });
    // D：∇^i R_ij
    const D = samples.slice(0, 2).every(({ n, g, p }) => {
      const N = range(n), C0 = connection(g, n)(p), R0 = ricci(g, p), inv = inverse(g(p));
      const d = N.map((k) => { const plus = ricci(g, p.map((v, i) => v + (i === k ? 0.01 : 0))), minus = ricci(g, p.map((v, i) => v - (i === k ? 0.01 : 0)));
        return N.map((i) => N.map((j) => (plus[i][j] - minus[i][j]) / 0.02)); });
      return N.every((j) => {
        let s = 0;
        for (const k of N) for (const i of N) s += inv[k][i] * (d[k][i][j] - N.reduce((t, a) => t + C0[k][i][a] * R0[a][j] + C0[k][j][a] * R0[i][a], 0));
        return Math.abs(s) < 1e-3;
      });
    });
    // E：由曲面 dr²+L(r)²dφ² 的小圈周长 2πr(1−K r²/6) 量 K，和 R_ij/g_ij 比；再在随机的二维度规上核 R_ij 总是 g_ij 的倍数，
    // 倍数就是仅有的那张平面的截面曲率。
    const E = [
      { L: (r: number) => Math.sin(Math.sqrt(3) * r) / Math.sqrt(3), K: 3 },
      { L: (r: number) => Math.sinh(r), K: -1 },
    ].every(({ L, K: k }) => {
      const e = 0.02, byCircle = (6 * (1 - L(e) / e)) / e ** 2;
      const g: Metric = ([r]) => [[1, 0], [0, L(r) ** 2]], q = [0.5, 0.3], Rc = ricci(g, q), G = g(q);
      return near(byCircle, k, 1e-2) && near(Rc[0][0] / G[0][0], k) && near(Rc[1][1] / G[1][1], k);
    }) && [31, 32, 33].every((seed) => {
      const g = randomMetric(2, 0, seed), q = [0.05, 0.1], Rc = ricci(g, q), G = g(q), k = sectional(g, q, [1, 0], [0, 1]);
      return Rc.every((r, i) => r.every((v, j) => near(v, k * G[i][j])));
    });
    const p2 = [A, B, C, D, E].flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    // 三维球面（半径 a）上半径 r 的球：∫ 4π a² sin²(s/a) ds，辛普森积分
    const ball = (a: number, r: number) => {
      const steps = 400, h = r / steps;
      return range(steps + 1).reduce((s, i) => s + (i === 0 || i === steps ? 1 : i % 2 ? 4 : 2) * 4 * Math.PI * (a * Math.sin((i * h) / a)) ** 2, 0) * (h / 3);
    };
    const flat = (r: number) => (4 / 3) * Math.PI * r ** 3;
    const coef = (e: number) => (1 - ball(1, e) / flat(e)) / e ** 2;
    const c = (4 * coef(0.02) - coef(0.04)) / 3; // V/V平 ≈ 1 − c r²/a²
    const solve = (ratio: (a: number) => number) => {
      let lo = 5, hi = 100;
      for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (ratio(mid) < 7.976) lo = mid; else hi = mid; }
      return lo;
    };
    const p3 = solve((a) => (8 * (1 - (4 * c) / a ** 2)) / (1 - c / a ** 2));
    const exact = solve((a) => ball(a, 2) / ball(a, 1));
    if (p3.toFixed(1) !== exact.toFixed(1)) throw new Error(`p3 近似 ${p3}，准确 ${exact}`);

    // ---- p4 ----
    const factors = samples.slice(1).map(({ g, p }) => {
      const neg: Metric = (x) => g(x).map((r) => r.map((v) => -v));
      const one = ricci(g, p), two = ricci(neg, p, true);
      const s1 = scalar(g, p, one), s2 = scalar(neg, p, two);
      const g1 = one[0][0] - 0.5 * s1 * g(p)[0][0], g2 = two[0][0] - 0.5 * s2 * neg(p)[0][0];
      return [two[0][0] / one[0][0], s2 / s1, g2 / g1].map((x) => integer(x, 'p4 的倍数'));
    });
    if (factors.some((f) => f.some((v, i) => v !== factors[0][i]))) throw new Error(`p4 各例不一致：${factors}`);
    const p4 = [3, 8, 3 - 0.5 * 8 * 2].map((v, i) => v * factors[0][i]);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
