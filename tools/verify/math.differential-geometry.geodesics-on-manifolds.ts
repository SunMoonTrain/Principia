// 独立验算 math.differential-geometry.geodesics-on-manifolds 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.geodesics-on-manifolds.ts
//
// 不用讲解里的解析式（指数、半圆、ln tan、守恒量）。
// p1 度规给成函数，Γ 用差商现算，再把测地线方程一步步积出来。
// p2 在几个正定、不定的度规上，逐条数值检验或找反例。
// p3 照波速直接累计用时，再拿斜着走的路去比。
// p4 照声速随深度变，一步步追声线，调出射角使它回到同一层时恰好走 50 千米；再拿扰动过的折线去比用时。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type Metric = (p: V) => number[][];
const H = 1e-4;

function inverse(a: number[][]): number[][] {
  const n = a.length;
  const m = a.map((r, i) => [...r, ...r.map((_x, j) => (i === j ? 1 : 0))]);
  for (let c = 0; c < n; c++) {
    let q = c;
    for (let r = c; r < n; r++) if (Math.abs(m[r][c]) > Math.abs(m[q][c])) q = r;
    [m[c], m[q]] = [m[q], m[c]];
    const d = m[c][c];
    m[c] = m[c].map((x) => x / d);
    for (let r = 0; r < n; r++) if (r !== c) { const f = m[r][c]; m[r] = m[r].map((x, k) => x - f * m[c][k]); }
  }
  return m.map((r) => r.slice(n));
}

/** 使 ½g(v,v) 的作用量驻定的加速度：g·a = ½∂_k g(v,v) − (v 方向上 g 的变化)·v，偏导数用四阶差商。 */
function accel(g: Metric, x: V, v: V): V {
  const n = x.length;
  const dg = x.map((_x, k) => {
    const at = (s: number) => g(x.map((y, i) => (i === k ? y + s * H : y)));
    const [a, b, c, d] = [at(2), at(1), at(-1), at(-2)];
    return a.map((r, i) => r.map((_y, j) => (-a[i][j] + 8 * b[i][j] - 8 * c[i][j] + d[i][j]) / (12 * H)));
  });
  const rhs = x.map((_x, k) => {
    let s = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += 0.5 * dg[k][i][j] * v[i] * v[j] - dg[i][k][j] * v[i] * v[j];
    return s;
  });
  return inverse(g(x)).map((r) => r.reduce((s, y, j) => s + y * rhs[j], 0));
}

function shoot(g: Metric, x0: V, v0: V, T: number, N = 2000): V[] {
  const n = x0.length;
  const f = (s: V) => [...s.slice(n), ...accel(g, s.slice(0, n), s.slice(n))];
  const add = (s: V, c: number, k: V) => s.map((y, i) => y + c * k[i]);
  const h = T / N;
  let s = [...x0, ...v0];
  const out = [s];
  for (let m = 0; m < N; m++) {
    const k1 = f(s), k2 = f(add(s, h / 2, k1)), k3 = f(add(s, h / 2, k2)), k4 = f(add(s, h, k3));
    s = s.map((y, i) => y + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    out.push(s);
  }
  return out;
}
const norm = (g: Metric, s: V) => {
  const n = s.length / 2;
  const m = g(s.slice(0, n));
  let q = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) q += m[i][j] * s[n + i] * s[n + j];
  return q;
};
const near = (a: V, b: V, tol = 1e-6) => a.every((x, i) => Math.abs(x - b[i]) < tol);

const hyp: Metric = ([, y]) => [[1 / y ** 2, 0], [0, 1 / y ** 2]];
const mink3: Metric = () => [[1, 0, 0], [0, -1, 0], [0, 0, -1]];
const mink2: Metric = () => [[1, 0], [0, -1]];
/** 圆环面，坐标 (u,v) 都以 2π 为周期 */
const torus: Metric = ([u]) => [[1, 0], [0, (2 + Math.cos(u)) ** 2]];
/** 有交叉项、随处变的不定度规 */
const wavy: Metric = ([t, x]) => [[1 + 0.3 * Math.sin(x), 0.4 * Math.cos(t)], [0.4 * Math.cos(t), -1 - 0.2 * Math.cos(x + t)]];

export const verification: Verification = {
  lesson: 'math.differential-geometry.geodesics-on-manifolds',
  notes: {
    p1: '度规的偏导数用差商，方程用龙格-库塔积出来。',
    p2: 'A 查一个有交叉项的不定度规上的两条测地线；B 取上半平面的点积乘 1/y²，从 (0,1) 水平出发积出测地线，t=1 时 y 已降到 0.648，不沿水平直线走；C 用三维平直不定度规里的螺旋线 (u,cos u,sin u)，速度和自己的内积是零，加速度和速度不平行；D 查圆环面的内外赤道、经圆和不定平直环面上的闭路；E 查双曲半平面的反演、平移和不定平面的伪转动。',
    p3: '按水深累计用时，未舍入 67.3435 分；斜着走的路都更久。直接用震中波速是 33.67 分。',
    p4: '追声线，二分出射角。未舍入 3.47330 千米、32.9027 秒；水平直走 33.33 秒。扰动过的折线都更慢。',
  },
  compute() {
    // ---- p1 ----
    const v = 3 * Math.log(4);
    const endY = (c: number) => shoot(hyp, [5, 3], [0, c * v], 1)[2000][1];
    const p1 = [endY(1), endY(-0.5)].map((y) => Math.round(y * 1e7) / 1e7);

    // ---- p2 ----
    const A = [
      shoot(wavy, [0.2, 0.3], [0.2, 1], 3),
      shoot(wavy, [-1, 0.5], [0.5, -1.2], 3),
    ].every((path) => {
      const q0 = norm(wavy, path[0]);
      return q0 < 0 && path.every((s) => Math.abs(norm(wavy, s) - q0) < 1e-6);
    });
    // g 是上半平面的点积，f = 1/y²。水平直线是 g 的测地线。fg 的测地线要沿同一条路，
    // 就得从同一点、朝同一方向出发，y 一直不变。初值定下测地线，所以积一条就够
    const flat: Metric = () => [[1, 0], [0, 1]];
    const staysLevel = (g: Metric) => shoot(g, [0, 1], [1, 0], 1).every((s) => Math.abs(s[1] - 1) < 1e-6);
    if (!staysLevel(flat)) throw new Error('p2 B 的例子造错了');
    const B = staysLevel(hyp);
    // 螺旋线：若换参数后是测地线，坐标加速度就要处处平行于速度
    const C = [0, 0.7, 2].every((u) => {
      const w = [1, -Math.sin(u), Math.cos(u)];
      const a = [0, -Math.cos(u), -Math.sin(u)];
      if (Math.abs(norm(mink3, [0, 0, 0, ...w])) > 1e-12) throw new Error('p2 C 的例子造错了');
      const cr = [w[1] * a[2] - w[2] * a[1], w[2] * a[0] - w[0] * a[2], w[0] * a[1] - w[1] * a[0]];
      return Math.hypot(...cr) < 1e-9;
    });
    const L = 2 * Math.PI;
    const closed: [Metric, V, V][] = [
      [torus, [0, 0.4], [0, L]],
      [torus, [Math.PI, 0.4], [0, L]],
      [torus, [1, 0.4], [L, 0]],
      [mink2, [0.3, 0.1], [L, L]],
      [mink2, [0.3, 0.1], [L, 2 * L]],
    ];
    const D = closed.every(([g, x, w]) => {
      const path = shoot(g, x, w, 2, 4000);
      // 走一圈回到同一点（坐标差 2π 的整数倍），速度也一样；往后每一刻都重复
      return path.slice(0, 2001).every((s, i) => {
        const e = path[i + 2000];
        const dx = [0, 1].map((k) => e[k] - s[k] - w[k]);
        return near(dx, [0, 0], 1e-5) && near(e.slice(2), s.slice(2), 1e-5);
      });
    });
    const inv = ([x, y]: V): V => [x / (x * x + y * y), y / (x * x + y * y)];
    const boost = ([t, x]: V): V => [Math.SQRT2 * t + x, t + Math.SQRT2 * x];
    const pushed: [Metric, (p: V) => V, V, V][] = [
      [hyp, inv, [0.5, 1.2], [0.7, -0.4]],
      [hyp, ([x, y]) => [x + 3, y], [0.5, 1.2], [0.7, -0.4]],
      [mink2, boost, [0.2, 0.1], [1, 0.3]],
      [mink2, boost, [0.2, 0.1], [0.3, 1]],
    ];
    const E = pushed.every(([g, F, x, w]) => {
      const path = shoot(g, x, w, 1);
      const along = (s: number) => F(x.map((y, i) => y + s * w[i]));
      const Fw = [0, 1].map((k) => (along(1e-5)[k] - along(-1e-5)[k]) / 2e-5);
      return near(F(path[2000].slice(0, 2)), shoot(g, F(x), Fw, 1)[2000].slice(0, 2), 1e-6);
    });
    const p2 = [A, B, C, D, E].flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    // 换 y = u²（只为让积分在岸边不发散），中点法累计 dy/波速。k = sinψ/波速 不变，k=0 就是正对海岸
    const toShore = (k: number) => {
      const N = 200000, U = Math.sqrt(400e3);
      let t = 0;
      for (let i = 0; i < N; i++) {
        const u = ((i + 0.5) * U) / N;
        const c = Math.sqrt((9.8 * 4000 * u * u) / 400e3);
        t += (2 * u * (U / N)) / (c * Math.sqrt(1 - (k * c) ** 2));
      }
      return t / 60;
    };
    const p3 = toShore(0);
    const cMax = Math.sqrt(9.8 * 4000);
    if (![0.2, 0.5, 0.9].every((s) => toShore(s / cMax) > p3)) throw new Error('p3：斜着走反而更快');

    // ---- p4 ----
    const c = (z: number) => 1500 + 0.017 * z;
    // 声线：(x,z,θ)，θ 是往下偏的角；θ' = −cosθ·dc/dz
    const trace = (th0: number) => {
      const f = ([, z, th]: V) => [c(z) * Math.cos(th), c(z) * Math.sin(th), -Math.cos(th) * 0.017];
      const h = 0.005;
      let s = [0, 0, th0], t = 0, deep = 0;
      for (;;) {
        const go = (k: V, m: number) => s.map((y, i) => y + m * k[i]);
        const k1 = f(s), k2 = f(go(k1, h / 2)), k3 = f(go(k2, h / 2)), k4 = f(go(k3, h));
        const e = s.map((y, i) => y + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
        if (e[1] <= 0) { const r = s[1] / (s[1] - e[1]); return { X: s[0] + r * (e[0] - s[0]), t: t + r * h, deep }; }
        s = e; t += h; deep = Math.max(deep, s[1]);
      }
    };
    let [lo, hi] = [0.05, 1.2];
    for (let i = 0; i < 45; i++) { const m = (lo + hi) / 2; if (trace(m).X < 50e3) lo = m; else hi = m; }
    const ray = trace((lo + hi) / 2);
    // 用时不比扰动过的折线长（折线不高过声源那一层）
    const timeOf = (d: (x: number) => number) => {
      const N = 20000;
      let t = 0;
      for (let i = 0; i < N; i++) {
        const [a, b] = [(i * 50e3) / N, ((i + 1) * 50e3) / N];
        t += Math.hypot(b - a, d(b) - d(a)) / c((d(a) + d(b)) / 2);
      }
      return t;
    };
    for (const [amp, m] of [[3000, 1], [4000, 1], [2500, 1], [3473, 1]])
      for (const w of [0, 200, -200])
        if (timeOf((x) => Math.max(0, amp * Math.sin((m * Math.PI * x) / 50e3) + w * Math.sin((3 * Math.PI * x) / 50e3))) < ray.t - 1e-4)
          throw new Error('p4：有更快的路');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: Number(p3.toFixed(7)) },
      p4: { type: 'tuple', value: [ray.deep / 1000, ray.t] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (process.argv.includes('--raw')) console.log(verification.compute());
  else process.exitCode = runVerification(verification) ? 0 : 1;
}
