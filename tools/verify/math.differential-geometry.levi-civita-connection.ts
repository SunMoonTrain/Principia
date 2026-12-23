// 独立验算 math.differential-geometry.levi-civita-connection 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.levi-civita-connection.ts
//
// 全程不用克里斯托费尔符号的公式。
// p1 在直角坐标里走一条直线，把位置换成球坐标，对时间做二阶差商。
// p2 联络写成「系数 + 求导」，拿具体的向量场、函数、点代进定义的三条规则和相容、无挠的式子，用差商核。
// p3 把这张截面放进三维空间（悬链面 r=√(ρ²+b²)、z=b·arsinh(ρ/b)），一小步一小步地让箭跟着切平面转。
// p4 用球极投影的逆映射回到空间里的球面，同样一步步搬，最后和格网北的像比角度。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type Fn = (p: V) => number;
type Field = (p: V) => V;
type Rule = (X: Field, Y: Field) => Field;

const dot = (a: V, b: V) => a.reduce((s, x, i) => s + x * b[i], 0);
const lin = (a: number, u: V, b: number, v: V) => u.map((x, i) => a * x + b * v[i]);
const unit = (a: V) => a.map((x) => x / Math.sqrt(dot(a, a)));
const cross = (a: V, b: V) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 沿曲面上的一条路，把箭一步步搬过去：每一步把切平面连同箭一起，照最小的转动从旧法向转到新法向。 */
function carry(w0: V, normal: (s: number) => V, N: number): V {
  let w = w0;
  let n = normal(0);
  for (let k = 1; k <= N; k++) {
    const m = normal(k / N);
    // 把 n 转到 m 的最小转动：w − (w·m)/(1+n·m)·(n+m)，对垂直于 n 的 w 成立
    w = lin(1, w, -dot(w, m) / (1 + dot(n, m)), lin(1, n, 1, m));
    n = m;
  }
  return w;
}
const angleDeg = (a: V, b: V) => (Math.acos(Math.max(-1, Math.min(1, dot(unit(a), unit(b))))) * 180) / Math.PI;

export const verification: Verification = {
  lesson: 'math.differential-geometry.levi-civita-connection',
  notes: {
    p1: '直角坐标里的直线换成球坐标后做二阶差商。未舍入 0.18、0.1558846。',
    p2: '两组平面上的联络、两个度规（一个正定、一个不定）、几组向量场和函数，在几个点上核三条规则、相容、无挠。B 用 h=1+x² 就不相容；E 的 g(∂₁,∂₂) 不变而右边是 x。',
    p3: '悬链面上绕一圈，分 2 万步搬。夹角 144°。',
    p4: '在空间的球面上从 (0.05,−0.3) 搬到 (0.05,0.3)，分 2 万步搬。未舍入 3.33175°。',
  },
  compute() {
    // ---- p1 ----
    const [r0, th0, dphi] = [2, Math.PI / 6, 0.6];
    const P = [r0 * Math.sin(th0), 0, r0 * Math.cos(th0)];
    const U = [0, r0 * Math.sin(th0) * dphi, 0]; // φ=0 处，φ 增加的方向是 +y
    const at = (t: number) => lin(1, P, t, U);
    const rOf = (t: number) => Math.sqrt(dot(at(t), at(t)));
    const thOf = (t: number) => Math.acos(at(t)[2] / rOf(t));
    const second = (f: (t: number) => number) => {
      const h = 1e-3;
      return (-f(2 * h) + 16 * f(h) - 30 * f(0) + 16 * f(-h) - f(-2 * h)) / (12 * h * h);
    };
    const p1 = [second(rOf), second(thOf)].map((x) => Math.round(x * 1e7) / 1e7);

    // ---- p2 ----
    const h = 1e-4;
    const d = (f: Fn, i: number): Fn => (p) => {
      const q = [...p], s = [...p];
      q[i] += h; s[i] -= h;
      return (f(q) - f(s)) / (2 * h);
    };
    const along = (X: Field, f: Fn): Fn => (p) => { const x = X(p); return x[0] * d(f, 0)(p) + x[1] * d(f, 1)(p); };
    const comp = (Y: Field, k: number): Fn => (p) => Y(p)[k];
    const bracket: Rule = (X, Y) => (p) =>
      [0, 1].map((k) => along(X, comp(Y, k))(p) - along(Y, comp(X, k))(p));
    // 系数 G(p)[k][i][j]：第一个下标 i 是求导的方向
    const fromCoef = (G: (p: V) => number[][][]): Rule => (X, Y) => (p) => {
      const [x, y, c] = [X(p), Y(p), G(p)];
      return [0, 1].map((k) => {
        let s = along(X, comp(Y, k))(p);
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += c[k][i][j] * x[i] * y[j];
        return s;
      });
    };
    const pts = [[0.7, 0.4], [-1.1, 0.8], [0.3, -0.9]];
    const X: Field = ([x, y]) => [1 + x * y, Math.sin(x) - y];
    const Y: Field = ([x, y]) => [y * y - x, 2 + Math.cos(x + y)];
    const Z: Field = ([x, y]) => [x - 0.5, 1 + x * y * y];
    const f: Fn = ([x, y]) => 1 + x * x * y + Math.sin(y);
    const times = (a: Fn, W: Field): Field => (p) => W(p).map((w) => a(p) * w);
    const plus = (A: Field, B: Field): Field => (p) => lin(1, A(p), 1, B(p));
    const same = (a: V, b: V) => a.every((x, i) => Math.abs(x - b[i]) < 1e-5);
    const isConnection = (R: Rule) => pts.every((p) =>
      same(R(times(f, X), Y)(p), times(f, R(X, Y))(p)) &&
      same(R(plus(X, Z), Y)(p), plus(R(X, Y), R(Z, Y))(p)) &&
      same(R(X, plus(Y, Z))(p), plus(R(X, Y), R(X, Z))(p)) &&
      same(R(X, times(f, Y))(p), lin(along(X, f)(p), Y(p), f(p), R(X, Y)(p))));
    type Metric = (p: V) => V; // g11, g12, g22
    const ip = (g: Metric, A: Field, B: Field): Fn => (p) => {
      const [a, b, m] = [A(p), B(p), g(p)];
      return m[0] * a[0] * b[0] + m[1] * (a[0] * b[1] + a[1] * b[0]) + m[2] * a[1] * b[1];
    };
    const isCompatible = (R: Rule, g: Metric) => pts.every((p) =>
      Math.abs(along(X, ip(g, Y, Z))(p) - ip(g, R(X, Y), Z)(p) - ip(g, Y, R(X, Z))(p)) < 1e-5);
    const isTorsionFree = (R: Rule) => pts.every((p) =>
      same(lin(1, R(X, Y)(p), -1, R(Y, X)(p)), bracket(X, Y)(p)));

    // 与 dx²+s·dy² 相容的联络：保长转动（s=1）或伪转动（s=−1），转的快慢 a(x,y)、b(x,y) 任意取
    const turning = (s: number, a: Fn, b: Fn) => fromCoef((p) => [
      [[0, -s * a(p)], [0, -s * b(p)]],
      [[a(p), 0], [b(p), 0]],
    ]);
    const general = [
      fromCoef(([x, y]) => [[[x, 1], [y, x * y]], [[2, -y], [x, 0.5]]]),
      fromCoef(([x, y]) => [[[0, y], [x, 1]], [[x * x, 0], [1, y]]]),
    ];
    const metrics = [1, -1].map((s) => {
      const g: Metric = () => [1, 0, s];
      const R1 = turning(s, ([x]) => x, ([, y]) => 1 + y);
      const R2 = turning(s, ([x, y]) => x * y, () => 0.5);
      return { g, R1, R2 };
    });
    // 自查：上面造的联络确实是联络、确实相容
    for (const { g, R1, R2 } of metrics)
      if (![R1, R2].every((R) => isConnection(R) && isCompatible(R, g))) throw new Error('p2 的例子造错了');
    if (!general.every(isConnection)) throw new Error('p2 的例子造错了');

    const sum = (A: Rule, B: Rule, c: number): Rule => (x, y) => (p) => lin(c, A(x, y)(p), c, B(x, y)(p));
    const swapped = (R: Rule): Rule => (x, y) => plus(R(y, x), bracket(x, y));
    const scaled = (g: Metric): Metric => (p) => g(p).map((m) => (1 + p[0] ** 2) * m);
    const eRule = fromCoef(([x]) => [[[0, 0], [0, x]], [[0, 0], [0, 0]]]);
    const truth = [
      isConnection(sum(general[0], general[1], 1)),
      metrics.every(({ g, R1 }) => isCompatible(R1, scaled(g))),
      [...general, metrics[0].R1, metrics[1].R2].every((R) => isConnection(swapped(R))),
      metrics.every(({ g, R1, R2 }) => { const m = sum(R1, R2, 0.5); return isConnection(m) && isCompatible(m, g); }),
      isConnection(eRule) && isTorsionFree(eRule) && !isCompatible(eRule, () => [1, 0, 1]),
    ];
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    const [b, rho] = [4, 3];
    const R = Math.hypot(rho, b);
    // 悬链面 (R cosφ, R sinφ, b arsinh(ρ/b))：∂ρ 的长是 1，∂φ 的长是 R
    const dRho = (phi: number) => [(rho / R) * Math.cos(phi), (rho / R) * Math.sin(phi), b / R];
    const dPhi = (phi: number) => [-Math.sin(phi), Math.cos(phi), 0];
    const end = carry(dRho(0), (s) => cross(dRho(2 * Math.PI * s), dPhi(2 * Math.PI * s)), 20000);
    const p3 = Math.round(angleDeg(end, dRho(0)) * 1e5) / 1e5;

    // ---- p4 ----
    const ball = ([x, y]: V) => { const q = 1 + x * x + y * y; return [(2 * x) / q, (2 * y) / q, (2 - q) / q]; };
    const north = ([x, y]: V) => unit(lin(1, ball([x, y + 1e-6]), -1, ball([x, y - 1e-6]))); // 格网北的像
    const [A, B] = [[0.05, -0.3], [0.05, 0.3]];
    const arrow = carry(north(A), (s) => ball([0.05, -0.3 + 0.6 * s]), 20000);
    const p4 = angleDeg(arrow, north(B));

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
