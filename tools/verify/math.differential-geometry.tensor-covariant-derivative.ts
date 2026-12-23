// 独立验算 math.differential-geometry.tensor-covariant-derivative 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.tensor-covariant-derivative.ts
//
// 全程不用克里斯托费尔符号的公式，也不用散度公式。
// p1 把 1 形式换到直角坐标，在那里做差商，再代进 ∂ρ、∂ψ。
// p2 把曲面放进三维空间（空间的内积取正定、不定各一种）：先在空间里求差商，再投影回切平面。
// p3 让两条靠得很近的纬线随风走一小步，看它们夹着的面积变大还是变小。
// p4 在直角坐标里写出应力，在内壁一点列水平方向的受力平衡，解出圆周方向的应力。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = number[];
type Fn = (p: V) => number;
type Map3 = (p: V) => V;

const lin = (a: number, u: V, b: number, v: V) => u.map((x, i) => a * x + b * v[i]);
const h = 1e-4;
const shift = (p: V, i: number, e: number) => p.map((x, k) => (k === i ? x + e : x));
const d = (f: Fn, i: number) => (p: V) => (f(shift(p, i, h)) - f(shift(p, i, -h))) / (2 * h);
const dv = (f: Map3, i: number): Map3 => (p) => lin(1 / (2 * h), f(shift(p, i, h)), -1 / (2 * h), f(shift(p, i, -h)));

export const verification: Verification = {
  lesson: 'math.differential-geometry.tensor-covariant-derivative',
  notes: {
    p1: '直角坐标里 ω=ρ(x dy−y dx)，求差商后代进 ∂ρ、∂ψ。',
    p2: '例子：平面、闵可夫斯基平面（都用弯的坐标）、球面、单叶双曲面（不定）。V、ω、T 各取一般的函数；B 用平直情形的常向量场，再看长度平方有没有变。',
    p3: '两条纬线随风走一小步，二分找面积变化率变号处。未舍入 35.26439°。',
    p4: '内壁一点处水平方向的平衡，σψ 是唯一的未知数。',
  },
  compute() {
    // ---- p1 ----
    const om = [(p: V) => -Math.hypot(p[0], p[1]) * p[1], (p: V) => Math.hypot(p[0], p[1]) * p[0]];
    const [rho, psi] = [2, 0.7];
    const at = [rho * Math.cos(psi), rho * Math.sin(psi)];
    const eR = [Math.cos(psi), Math.sin(psi)];
    const eP = [-at[1], at[0]];
    const D = (a: V, b: V) => {
      let s = 0;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += a[i] * b[j] * d(om[j], i)(at);
      return s;
    };
    const p1 = [D(eR, eP), D(eP, eR)].map((x) => Math.round(x * 1e6) / 1e6);

    // ---- p2 ----
    type Case = { r: Map3; eta: V; flat: V | null };
    const cases: Case[] = [
      { r: ([u, v]) => [u * Math.cos(v), u * Math.sin(v), 0], eta: [1, 1, 1], flat: [0.6, -1.1, 0] },
      { r: ([u, v]) => [u * Math.sinh(v), u * Math.cosh(v), 0], eta: [-1, 1, 1], flat: [0.6, -1.1, 0] },
      { r: ([u, v]) => [Math.cos(u) * Math.cos(v), Math.cos(u) * Math.sin(v), Math.sin(u)], eta: [1, 1, 1], flat: null },
      { r: ([u, v]) => [Math.sinh(u), Math.cosh(u) * Math.cos(v), Math.cosh(u) * Math.sin(v)], eta: [-1, 1, 1], flat: null },
    ];
    const pts = [[0.7, 0.4], [1.2, -0.3], [0.5, 0.9]];
    const Vf: Fn[] = [([u, v]) => 1 + u * v, ([u, v]) => Math.sin(u) - v * v];
    const Tf: Fn[][] = [
      [([u, v]) => u * v, ([u]) => 1 + u * u],
      [([, v]) => Math.cos(v), ([u, v]) => 2 - u + v],
    ];
    /** 一张曲面、空间内积 eta 下的全部要用的量 */
    const geo = ({ r, eta }: Case) => {
      const ip = (a: V, b: V) => a.reduce((s, x, i) => s + eta[i] * x * b[i], 0);
      const e = [dv(r, 0), dv(r, 1)];
      const g = (p: V) => [0, 1].map((i) => [0, 1].map((j) => ip(e[i](p), e[j](p))));
      const inv = (p: V) => {
        const m = g(p), q = m[0][0] * m[1][1] - m[0][1] * m[1][0];
        return [[m[1][1] / q, -m[0][1] / q], [-m[1][0] / q, m[0][0] / q]];
      };
      // 空间里的箭投影回切平面后的两个分量
      const tan = (p: V, w: V) => { const c = e.map((x) => ip(w, x(p))), G = inv(p); return [0, 1].map((k) => G[k][0] * c[0] + G[k][1] * c[1]); };
      const arrow: Map3 = (p) => lin(Vf[0](p), e[0](p), Vf[1](p), e[1](p));
      const dV = (p: V) => [0, 1].map((i) => tan(p, dv(arrow, i)(p))); // [i][k]
      const dE = (p: V, i: number, j: number) => tan(p, dv(e[j], i)(p)); // 基向量沿 i 方向的变化
      // ω 取 V 对应的 1 形式之外的一般函数：ω_j = Vf[j]
      const dW = (p: V) => [0, 1].map((i) => [0, 1].map((j) => { const c = dE(p, i, j); return d(Vf[j], i)(p) - c[0] * Vf[0](p) - c[1] * Vf[1](p); }));
      const dT = (p: V, k: number) => [0, 1].map((i) => [0, 1].map((j) => {
        const [a, b] = [dE(p, k, i), dE(p, k, j)];
        let s = d(Tf[i][j], k)(p);
        for (let m = 0; m < 2; m++) s -= a[m] * Tf[m][j](p) + b[m] * Tf[i][m](p);
        return s;
      }));
      return { ip, g, inv, dV, dW, dT, e };
    };
    const near = (a: number, b: number) => Math.abs(a - b) < 1e-5;
    const all = (test: (c: Case, p: V) => boolean) => cases.every((c) => pts.every((p) => test(c, p)));
    const two = [0, 1];
    const sum2 = (f: (i: number, j: number) => number) => two.reduce((s, i) => s + f(i, 0) + f(i, 1), 0);
    const A = all((c, p) => {
      const G = geo(c);
      const tr: Fn = (q) => { const m = G.inv(q); return sum2((i, j) => m[i][j] * Tf[i][j](q)); };
      return two.every((k) => { const t = G.dT(p, k), m = G.inv(p); return near(d(tr, k)(p), sum2((i, j) => m[i][j] * t[i][j])); });
    });
    // B：协变导数为零的向量场，内积平方沿每个方向的导数是 2⟨∇V,V⟩，在平直情形里直接量；弯的情形用一般 V 核这个式子
    const B = all((c, p) => {
      const G = geo(c);
      const vals = (q: V) => two.map((i) => Vf[i](q));
      const sq: Fn = (q) => { const m = G.g(q), v = vals(q); return sum2((i, j) => m[i][j] * v[i] * v[j]); };
      const v = vals(p), m = G.g(p), DV = G.dV(p);
      const rule = two.every((k) => near(d(sq, k)(p), 2 * sum2((i, j) => m[i][j] * DV[k][i] * v[j])));
      if (!c.flat) return rule;
      const w = c.flat;
      const comp = (q: V) => { const co = G.e.map((x) => G.ip(w, x(q))), I = G.inv(q); return sum2((i, j) => I[i][j] * co[i] * co[j]); };
      return rule && near(comp(p), comp(pts[0]));
    });
    const C = all((c, p) => {
      const w = geo(c).dW(p);
      return two.every((i) => two.every((j) => near(w[i][j] + w[j][i], d(Vf[j], i)(p) + d(Vf[i], j)(p))));
    });
    const Dd = all((c, p) => {
      const [a, b] = [geo(c), geo({ ...c, eta: c.eta.map((x) => 5 * x) })];
      const [wa, wb, va, vb] = [a.dW(p), b.dW(p), a.dV(p), b.dV(p)];
      return two.every((i) => two.every((j) => near(wa[i][j], wb[i][j]))) && near(va[0][0] + va[1][1], vb[0][0] + vb[1][1]);
    });
    // E 说「不定时不保证相等」：在不定的例子里真找到不等的，才算对
    const E = cases.some((c) => c.eta[0] < 0 && pts.some((p) => {
      const G = geo(c);
      const low: Fn[] = two.map((j) => (q: V) => { const m = G.g(q); return m[j][0] * Vf[0](q) + m[j][1] * Vf[1](q); });
      const cov = (i: number, j: number) => { const [a, b] = [dv((q) => G.e[j](q), i)(p), G.inv(p)]; const c2 = G.e.map((x) => G.ip(a, x(p))); const k = two.map((m) => b[m][0] * c2[0] + b[m][1] * c2[1]); return d(low[j], i)(p) - k[0] * low[0](p) - k[1] * low[1](p); };
      const I = G.inv(p), DV = G.dV(p);
      return !near(sum2((i, j) => I[i][j] * cov(i, j)), DV[0][0] + DV[1][1]);
    }));
    const p2 = [A, B, C, Dd, E].flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    const wind = (x: number) => Math.sin(2 * x);
    const area = (a: number, b: number) => Math.sin(b) - Math.sin(a);
    const growth = (x: number) => {
      const w = 1e-3, t = 1e-4;
      const go = (y: number, s: number) => y + s * wind(y + (s / 2) * wind(y));
      return (area(go(x - w, t), go(x + w, t)) - area(go(x - w, -t), go(x + w, -t))) / (2 * t * area(x - w, x + w));
    };
    let [lo, hi] = [0.1, 1.4];
    if (!(growth(lo) > 0 && growth(hi) < 0)) throw new Error('p3 两端的符号和题意不合');
    for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (growth(mid) > 0) lo = mid; else hi = mid; }
    const p3 = (Math.round(((lo * 180) / Math.PI) * 1e4) / 1e4);

    // ---- p4 ----
    const sr = (q: number) => 50 * (1 - 4 / q ** 2);
    // 内壁上取点 (1,0)；水平方向：∂x T^{xx} + ∂y T^{xy} = 0。上下两点在同一个半径上，那里的 σψ 就是要求的数 s（差二阶小量）
    const force = (s: number) => {
      const e = 1e-5;
      const Txx = (x: number) => sr(x);
      const Txy = (y: number) => { const q = Math.hypot(1, y); return ((sr(q) - s) * y) / q ** 2; };
      return (Txx(1 + e) - Txx(1 - e)) / (2 * e) + (Txy(e) - Txy(-e)) / (2 * e);
    };
    const p4 = Math.round((force(0) / (force(0) - force(1))) * 1e4) / 1e4;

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
