// 独立验算 math.differential-geometry.riemann-curvature 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.riemann-curvature.ts
//
// 不套讲解里曲率的分量式。
// p1 在叶面上真的把箭 ∂φ 搬着绕一个小格子走两条路，量两次的差，除以格子的坐标大小。
// p2 在一批随机的度规上求两次协变导数，对调次序相减，得到全部分量，再逐条试选项。
// p3 在三维空间里的球面上走四段路，每走一小步就把箭投影回切平面，回来量角。
// p4 把（球面）×（直线）放进四维空间，由法向量的变化算法曲率，再用高斯方程。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type M = number[][];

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

/** 度规 g 在 p 处的 R_{lkij}：把 ∇_i∇_j∂_k − ∇_j∇_i∂_k 用差商算出，再和 ∂_l 作内积 */
const lowered = (g: (x: V) => M, p: V) => {
  const n = p.length, h = 1e-3, N = range(n);
  const sh = (x: V, i: number, e: number) => x.map((v, k) => (k === i ? v + e : v));
  // 五点差商
  const diff = <T>(f: (x: V) => T, x: V, i: number, get: (t: T) => number) =>
    (8 * (get(f(sh(x, i, h))) - get(f(sh(x, i, -h)))) - get(f(sh(x, i, 2 * h))) + get(f(sh(x, i, -2 * h)))) / (12 * h);
  // conn(x)[i][k][m]：∇_i ∂_k 的第 m 个分量，由相容、无挠解出
  const conn = (x: V) => {
    const inv = inverse(g(x));
    const dg = N.map((i) => N.map((a) => N.map((b) => diff(g, x, i, (t) => t[a][b]))));
    return N.map((i) => N.map((k) => {
      const low = N.map((s) => (dg[i][k][s] + dg[k][i][s] - dg[s][i][k]) / 2);
      return N.map((m) => dot(inv[m], low));
    }));
  };
  const C = conn(p), G = g(p);
  // 对向量场（分量 f(x)）沿 i 求协变导数，在 p 处
  const twice = (i: number, j: number, k: number) => N.map((m) => {
    let s = diff(conn, p, i, (t) => t[j][k][m]);
    for (const a of N) s += C[j][k][a] * C[i][a][m];
    return s;
  });
  const R: number[][][][] = N.map(() => N.map(() => N.map(() => N.map(() => 0))));
  const up: number[][][][] = N.map(() => N.map(() => N.map(() => N.map(() => 0))));
  for (const k of N) for (const i of N) for (const j of N) {
    const v = add(twice(i, j, k), twice(j, i, k), -1);
    for (const l of N) { up[l][k][i][j] = v[l]; R[l][k][i][j] = dot(G[l], v); }
  }
  return { R, up };
};

const randomMetric = (n: number, minus: number, seed: number) => {
  const r = rng(seed), N = range(n);
  const c1 = N.map(() => N.map(() => N.map(() => 0.1 * r())));
  const c2 = N.map(() => N.map(() => N.map(() => N.map(() => 0.4 * r()))));
  return (x: V): M => N.map((a) => N.map((b) => {
    const [i, j] = a < b ? [a, b] : [b, a];
    let s = i === j ? (i < minus ? -1 : 1) : 0;
    for (const u of N) { s += c1[i][j][u] * x[u]; for (const v of N) s += c2[i][j][u][v] * x[u] * x[v]; }
    return s + 0.1 * Math.sin(x[0] + 2 * x[n - 1]) * (i === j ? 1 : 0.5);
  }));
};

export const verification: Verification = {
  lesson: 'math.differential-geometry.riemann-curvature',
  notes: {
    p1: '绕 (r,φ) 小格子搬 ∂φ：R(∂r,∂φ)∂φ 的 ∂r 分量，格子边长 1e-3，外推后取整。',
    p2: '例子：n=3、4 的随机度规，号差正定、一个负号各若干；E 另取 g_23=0.3x1² 的三维度规（正定、一个负号各一）。',
    p3: '北、东、南、西各约 100 千米，在北纬 35°、南纬 20°、赤道各走一遍，围住恰好一万平方千米。未舍入 −50.817。',
    p4: '高斯方程，法向量是 (球面的径向, 0)。未舍入 1/9。',
  },
  compute() {
    // ---- p1 ----
    // 单位正交的箭 e1=∂r、e2=∂φ/L，L=r²。圈的长每走一步 dr 变长 L' dr，所以沿圈走 dφ 时，
    // 不转的箭相对 e1、e2 倒转 L' dφ；沿 r 走时圈处处垂直，不转。
    const L = (r: number) => (2 * Math.PI * r * r) / (2 * Math.PI);
    const dL = (r: number) => (L(r + 1e-4) - L(r - 1e-4)) / 2e-4;
    const turn = (w: V, a: number): V => [w[0] * Math.cos(a) - w[1] * Math.sin(a), w[0] * Math.sin(a) + w[1] * Math.cos(a)];
    // R(X,Y)Z ≈ (先 Y 后 X 的反向搬运的差)：绕 X、Y、−X、−Y 一圈回来，箭的改变 = −εδ R(X,Y)Z
    const loop = (e: number) => {
      const r = 2 - e / 2;
      const start: V = [0, L(r)]; // ∂φ
      let w = start;
      w = turn(w, -dL(r + e) * e); // 沿 r 走到 r+e（不转），再沿 φ 走 e
      w = turn(w, dL(r) * e); // 沿 −r 回到 r（不转），再沿 −φ 走 e
      return -(w[0] - start[0]) / (e * e);
    };
    const raw1 = 2 * loop(5e-4) - loop(1e-3);
    const p1 = Math.round(raw1);
    if (Math.abs(raw1 - p1) > 2e-2) throw new Error(`p1 不近整数：${raw1}`);

    // ---- p2 ----
    const samples = [
      { n: 3, g: randomMetric(3, 0, 11) }, { n: 3, g: randomMetric(3, 1, 12) }, { n: 3, g: randomMetric(3, 2, 13) },
      { n: 4, g: randomMetric(4, 0, 14) }, { n: 4, g: randomMetric(4, 1, 15) },
    ].map((s) => ({ ...s, p: range(s.n).map((i) => 0.05 * (i + 1)) }));
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
    const data = samples.map((s) => ({ ...lowered(s.g, s.p), n: s.n, s }));
    const A = data.every(({ R }) => near(R[0][1][0][2], R[0][2][0][1]));
    const B = data.every(({ R }) => near(R[0][1][2][0], -R[0][2][0][1]));
    const C = data.every(({ R, up, s }) => {
      const t = lowered((x) => s.g(x).map((r) => r.map((v) => 3 * v)), s.p), N = range(s.n);
      return N.every((l) => N.every((k) => N.every((i) => N.every((j) => near(t.up[l][k][i][j], up[l][k][i][j]) && near(t.R[l][k][i][j], 3 * R[l][k][i][j])))));
    });
    const D = data.every(({ R, n }) => {
      const N = range(n);
      return N.every((l) => N.every((k) => N.every((i) => N.every((j) => near(R[l][k][i][j], -R[i][k][l][j])))));
    });
    // E：找 R_1212=R_1313=R_2323=0、别的不为零的度规
    const E = ![1, -1].some((s) => {
      const g = (x: V): M => [[s, 0, 0], [0, 1, 0.3 * x[0] ** 2], [0, 0.3 * x[0] ** 2, 1]];
      const { R } = lowered(g, [0, 0, 0]);
      const three = [R[0][1][0][1], R[0][2][0][2], R[1][2][1][2]].every((v) => near(v, 0));
      return three && !near(R[0][1][0][2], 0);
    });
    const p2 = [A, B, C, D, E].flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    const Rad = 6371;
    const at = (lat: number, lon: number): V => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
    const carry = (lat0Deg: number) => {
      const lat0 = (lat0Deg * Math.PI) / 180, side = 100 / Rad;
      const dLon = 10000 / Rad ** 2 / (Math.sin(lat0 + side) - Math.sin(lat0));
      const corners = [[lat0, 0], [lat0 + side, 0], [lat0 + side, dLon], [lat0, dLon], [lat0, 0]];
      const north0: V = [-Math.sin(lat0), 0, Math.cos(lat0)], east0: V = [0, 1, 0];
      let w = north0;
      const steps = 20000;
      for (let s = 0; s < 4; s++) for (let k = 1; k <= steps; k++) {
        const f = k / steps;
        const q = at(corners[s][0] + f * (corners[s + 1][0] - corners[s][0]), corners[s][1] + f * (corners[s + 1][1] - corners[s][1]));
        w = add(w, q, -dot(w, q));
        w = w.map((x) => x / Math.hypot(...w));
      }
      // 从天上看，北在上时东在右；逆时针为正，就是由北向西
      return (Math.atan2(-dot(w, east0), dot(w, north0)) * 180 * 3600) / Math.PI;
    };
    const turns = [35, -20, 0].map(carry);
    if (turns.some((t) => Math.abs(t - turns[0]) > 0.005)) throw new Error(`p3 各处不一致：${turns}`);
    const p3 = turns[0];

    // ---- p4 ----
    const emb = ([t, f, z]: V): V => [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t), z];
    const nor = ([t, f]: V): V => [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t), 0];
    const pt = [Math.PI / 6, 0.4, 0.7];
    const along = (f: (x: V) => V, v: V) => add(f(add(pt, v, 1e-4)), f(add(pt, v, -1e-4)), -1).map((x) => x / 2e-4);
    const X = [1, 0, 2], Y = [0, 1, 1];
    const [ex, ey, nx, ny] = [along(emb, X), along(emb, Y), along(nor, X), along(nor, Y)];
    const p4raw = (dot(nx, ex) * dot(ny, ey) - dot(nx, ey) * dot(ny, ex)) / (dot(ex, ex) * dot(ey, ey) - dot(ex, ey) ** 2);
    const p4 = Math.round(p4raw * 1e7) / 1e7;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
