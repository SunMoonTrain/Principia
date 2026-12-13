// 独立验算 math.differential-geometry.christoffel-symbols 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.christoffel-symbols.ts
//
// 不套讲解的公式和 F = 0 的表：Γ 一律按定义算——曲面的参数式用中心差分求 r_i、r_ij，
// 再把 r_ij 在基 (r_1, r_2, n) 下解 3×3 方程组，取 r_1、r_2 前面的系数。
// p1 只给了第一基本形式 du² + e^{2u} dv²，没给曲面。令 v = k w（k = 1/2），I = du² + k² e^{2u} dw²，
//    在 u = 0 附近由旋转面 (k e^u cos w, k e^u sin w, h(u))、h' = √(1 − k² e^{2u}) 实现（|k e^u| < 1）；
//    在 (u, w) 下按定义求 Γ，再换回 (u, v)：Γ^u_vv = Γ^u_ww / k²，Γ^v_uv = Γ^w_uw。
//    另用一般式 ½ Σ g^{kl}(∂_i g_jl + ∂_j g_il − ∂_l g_ij)（g 的偏导数数值差分）旁证。
// p2 逐项在例子上核：A 用抛物面 z = x² + y² 在 (0.7, −0.4)，n 取两侧各解一次；B 由定义，并在抛物面原点核；
//    C 半径 1、2 的球面同一组经纬参数；D 平面 (u, v, 0) 和圆柱面 (cos u, sin u, v) 的 Γ 相同、L 不同；
//    E 同 C 的两张球面：Γ 相同、第一基本形式不同。
// p3 r = (x, y, (x² + y²)/4)，在 (2, 1) 处按定义解。
// p4 单位球面用墨卡托坐标参数化：(cos λ cos x, cos λ sin x, sin λ)，λ = arctan(sinh y)；
//    先核第一基本形式是 cos²λ (dx² + dy²)，再在 λ = 51.5° 处按定义解 Γ^y_xx。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, solve, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const add = (...vs: Vec[]): Vec => vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0));
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

type Param = (u: number, v: number) => Vec;

/** 按定义在 (u, v) 处分解 r_ij = Γ¹_ij r_1 + Γ²_ij r_2 + L_ij n。返回 G[k][i][j]（0 起）、L[i][j]、g[i][j]。 */
function decompose(r: Param, u: number, v: number, h = 1e-4, flipN = false) {
  const at = (du: number, dv: number): Vec => r(u + du, v + dv);
  const r1 = scale(add(at(h, 0), scale(at(-h, 0), -1)), 1 / (2 * h));
  const r2 = scale(add(at(0, h), scale(at(0, -h), -1)), 1 / (2 * h));
  const r0 = at(0, 0);
  const r11 = scale(add(at(h, 0), at(-h, 0), scale(r0, -2)), 1 / (h * h));
  const r22 = scale(add(at(0, h), at(0, -h), scale(r0, -2)), 1 / (h * h));
  const r12 = scale(add(at(h, h), scale(at(h, -h), -1), scale(at(-h, h), -1), at(-h, -h)), 1 / (4 * h * h));
  let n = unit(cross(r1, r2));
  if (flipN) n = scale(n, -1);
  const A = [0, 1, 2].map((row) => [r1[row], r2[row], n[row]]); // 列是 r1、r2、n
  const second = [
    [r11, r12],
    [r12, r22],
  ];
  const G = [0, 1].map((k) => [0, 1].map((i) => [0, 1].map((j) => solve(A, second[i][j])[k])));
  const L = [0, 1].map((i) => [0, 1].map((j) => solve(A, second[i][j])[2]));
  const g = [
    [dot(r1, r1), dot(r1, r2)],
    [dot(r2, r1), dot(r2, r2)],
  ];
  return { G, L, g, r: second, n };
}

const maxDiff = (a: number[][][], b: number[][][]): number =>
  Math.max(...a.flat(2).map((x, i) => Math.abs(x - b.flat(2)[i])));

/** 一般式（只用 g 和它的一阶偏导数）：Γ^k_ij = ½ Σ_l g^{kl}(∂_i g_jl + ∂_j g_il − ∂_l g_ij)。 */
function fromMetric(gOf: (u: number, v: number) => number[][], u: number, v: number, h = 1e-5): number[][][] {
  const g = gOf(u, v);
  const det = g[0][0] * g[1][1] - g[0][1] * g[1][0];
  const inv = [
    [g[1][1] / det, -g[0][1] / det],
    [-g[1][0] / det, g[0][0] / det],
  ];
  const dg = [0, 1].map((m) => {
    const p = m === 0 ? gOf(u + h, v) : gOf(u, v + h);
    const q = m === 0 ? gOf(u - h, v) : gOf(u, v - h);
    return [0, 1].map((a) => [0, 1].map((b) => (p[a][b] - q[a][b]) / (2 * h)));
  }); // dg[m][a][b] = ∂_m g_ab
  return [0, 1].map((k) =>
    [0, 1].map((i) =>
      [0, 1].map((j) =>
        [0, 1].reduce((s, l) => s + 0.5 * inv[k][l] * (dg[i][j][l] + dg[j][i][l] - dg[l][i][j]), 0),
      ),
    ),
  );
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.christoffel-symbols',
  notes: {
    p1:
      '令 v = w/2，由旋转面 (e^u cos w/2, e^u sin w/2, h(u)) 实现 du² + e^{2u}dv²，按定义解出 Γ^u_ww = −1/4、Γ^w_uw = 1，'
      + '换回 (u, v) 得 (Γ^1_22, Γ^2_12) = (−1, 1)；一般式旁证一致。',
    p2:
      'A 错（n 反向时 L 变号、Γ 不变）；B 对（Γ 全为 0 时 r_ij = L_ij n）；C 对（半径 1、2 的球面 Γ 差 < 1e-6）；'
      + 'D 错（平面和圆柱面 Γ 都是 0，L 不同）；E 错（C 的两张球面 Γ 同、g 差 4 倍）。',
    p3: '抛物面 (x, y, (x²+y²)/4) 在 (2, 1) 处按定义解：Γ^1_11 = 2/9、Γ^2_11 = 1/9。四位小数 0.2222、0.1111 相对偏 1e-4。',
    p4:
      '墨卡托参数化的单位球面，核过 I = cos²λ(dx² + dy²)；λ = 51.5° 处 Γ^y_xx = sin 51.5° = 0.782608。'
      + '三位小数 0.783 相对偏 4.9e-4，在默认相对容差 1e-3 以内；0.782、0.784 偏 7.9e-4、1.8e-3。',
  },
  compute() {
    // ---- p1 ----
    const k = 0.5;
    // h(u) = ∫_0^u √(1 − k² e^{2t}) dt，用 40 段辛普森法（|u| 很小，误差可忽略）
    const hp = (t: number): number => Math.sqrt(1 - k * k * Math.exp(2 * t));
    const hOf = (u: number): number => {
      const n = 40;
      const dt = u / n;
      let s = hp(0) + hp(u);
      for (let i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * hp(i * dt);
      return (s * dt) / 3;
    };
    const rev: Param = (u, w) => [k * Math.exp(u) * Math.cos(w), k * Math.exp(u) * Math.sin(w), hOf(u)];
    const d1 = decompose(rev, 0, 0.3);
    // 核第一基本形式确是 du² + k² e^{2u} dw²
    if (Math.abs(d1.g[0][0] - 1) > 1e-6 || Math.abs(d1.g[0][1]) > 1e-6 || Math.abs(d1.g[1][1] - k * k) > 1e-6) {
      throw new Error(`p1 旋转面的第一基本形式不对：${JSON.stringify(d1.g)}`);
    }
    const G122 = d1.G[0][1][1] / (k * k); // Γ^u_vv = Γ^u_ww / k²
    const G212 = d1.G[1][0][1]; // Γ^v_uv = Γ^w_uw
    const viaMetric = fromMetric((u) => [
      [1, 0],
      [0, Math.exp(2 * u)],
    ], 0, 0);
    if (Math.abs(viaMetric[0][1][1] - G122) > 1e-5 || Math.abs(viaMetric[1][0][1] - G212) > 1e-5) {
      throw new Error('p1 一般式和按定义解的不一致');
    }
    const p1 = [G122, G212].map((c) => {
      if (Math.abs(c - Math.round(c)) > 1e-4) throw new Error(`p1 不是整数：${c}`);
      return Math.round(c);
    });

    // ---- p2 ----
    const para: Param = (x, y) => [x, y, x * x + y * y];
    const up = decompose(para, 0.7, -0.4);
    const down = decompose(para, 0.7, -0.4, 1e-4, true);
    // A：n 反向后再解一次，Γ 是不是全部变号（这一点的 Γ 不全为 0，变号和不变分得开）
    if (Math.max(...up.G.flat(2).map(Math.abs)) < 0.1) throw new Error('p2 A：取的点 Γ 太小，分不开');
    const optA = maxDiff(up.G, down.G.map((a) => a.map((b) => b.map((x) => -x)))) < 1e-6;
    if (Math.abs(up.L[0][0] + down.L[0][0]) > 1e-6) throw new Error('p2 A：n 反向时 L 没变号');
    // B：Γ 全为 0 的点上 r_ij 与 n 平行
    const origin = decompose(para, 0, 0);
    if (maxDiff(origin.G, [[[0, 0], [0, 0]], [[0, 0], [0, 0]]]) > 1e-6) throw new Error('p2 B：抛物面原点的 Γ 不全为 0');
    const optB = [origin.r[0][0], origin.r[0][1], origin.r[1][1]].every((ri) => norm(cross(ri, origin.n)) < 1e-6);
    // C、E：半径 1、2 的球面，同一组经纬参数
    const sphere = (a: number): Param => (t, p) => [a * Math.sin(t) * Math.cos(p), a * Math.sin(t) * Math.sin(p), a * Math.cos(t)];
    const s1 = decompose(sphere(1), 0.9, 0.4);
    const s2 = decompose(sphere(2), 0.9, 0.4);
    const optC = maxDiff(s1.G, s2.G) < 1e-6;
    const sameMetric = Math.max(...s1.g.flat().map((x, i) => Math.abs(x - s2.g.flat()[i]))) < 1e-6;
    const optE = !(optC && !sameMetric); // 同一组 Γ 对应两个不同的 g，由 Γ 就定不出 g
    // D：平面与圆柱面第一基本形式相同，Γ 相同，L 不同
    const plane: Param = (u, v) => [u, v, 0];
    const cyl: Param = (u, v) => [Math.cos(u), Math.sin(u), v];
    const dp = decompose(plane, 0.5, 0.5);
    const dc = decompose(cyl, 0.5, 0.5);
    const sameG = maxDiff(dp.G, dc.G) < 1e-6;
    const diffL = Math.abs(dp.L[0][0] - dc.L[0][0]) > 0.5;
    const optD = !(sameG && diffL); // 有第一基本形式相同、第二基本形式不同、Γ 却相同的例子，D 就错
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    const dish: Param = (x, y) => [x, y, (x * x + y * y) / 4];
    const d3 = decompose(dish, 2, 1);
    const p3 = [d3.G[0][0][0], d3.G[1][0][0]];

    // ---- p4 ----
    const merc: Param = (x, y) => {
      const lam = Math.atan(Math.sinh(y));
      return [Math.cos(lam) * Math.cos(x), Math.cos(lam) * Math.sin(x), Math.sin(lam)];
    };
    const lam0 = 51.5 * deg;
    const y0 = Math.asinh(Math.tan(lam0));
    const d4 = decompose(merc, 0.2, y0);
    const c2 = Math.cos(lam0) ** 2;
    if (Math.abs(d4.g[0][0] - c2) > 1e-6 || Math.abs(d4.g[0][1]) > 1e-6 || Math.abs(d4.g[1][1] - c2) > 1e-6) {
      throw new Error(`p4 墨卡托参数化的第一基本形式不是 cos²λ(dx² + dy²)：${JSON.stringify(d4.g)}`);
    }
    const p4 = d4.G[1][0][0]; // Γ^y_xx

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
