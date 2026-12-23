// 独立验算 math.differential-geometry.riemannian-metrics 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.riemannian-metrics.ts
//
// p1 不直接代平方根：沿色差的方向往外走，二分找「刚好看得出」的那一点，看色差是它的几倍。
// p2 不用行列式：在许多点上扫方向，看取没取到正值、负值，再直接找「和谁配都是零」的向量。
// p3 不用体积元 √g：每一点数格子量出小椭圆盘占的坐标面积，把「每单位坐标面积放几个盘」积起来。
// p4 不用逆矩阵：按「单位长度上升得最快」扫方向找梯度，长短取最快的那个速率，偏导数用差商。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Sym = [number, number, number]; // g11, g12, g22
const pair = (g: Sym, v: number[], w: number[]) =>
  g[0] * v[0] * w[0] + g[1] * (v[0] * w[1] + v[1] * w[0]) + g[2] * v[1] * w[1];
const dir = (t: number) => [Math.cos(t), Math.sin(t)];

/** 在一点处：有没有取正、取负的方向，有没有非零向量和谁配都是零。 */
function pointType(g: Sym): { pos: boolean; neg: boolean; degenerate: boolean } {
  let [pos, neg, degenerate] = [false, false, false];
  const N = 3600;
  for (let k = 0; k <= N; k++) {
    const v = dir((k * Math.PI) / N);
    const q = pair(g, v, v);
    if (q > 1e-9) pos = true;
    if (q < -1e-9) neg = true;
    // 退化：g(v,·) 是零。粗扫每个方向，v 取坐标方向和 45° 方向时是准的
    if (Math.hypot(pair(g, v, [1, 0]), pair(g, v, [0, 1])) < 1e-9) degenerate = true;
  }
  return { pos, neg, degenerate };
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.riemannian-metrics',
  notes: {
    p1: '沿色差方向二分找长度为 1 的点，色差除以它。未舍入 1.140175、0.632456。',
    p2: '在 x、y 各取 −2、−1、−0.5、0、0.5、1、2 的点上扫 3600 个方向（C 只取 x>0）。B 没有取负的方向；E 在 x=0 退化，x<0 时处处不取正。',
    p3: '盘的坐标面积按极角积分 ½r(θ)² 量，再对 y 积分 1/盘的面积。未舍入 1591.549。',
    p4: '偏导数用中心差商；方向细扫找单位长度上升最快的一个，梯度的长短就是那个速率。',
  },
  compute() {
    // ---- p1 ----
    const g1: Sym = [4e5, -1e5, 1e5];
    const colour = (d: number[]) => {
      let [lo, hi] = [0, 100];
      for (let k = 0; k < 200; k++) {
        const m = (lo + hi) / 2;
        const v = d.map((x) => m * x);
        if (pair(g1, v, v) < 1) lo = m;
        else hi = m;
      }
      return 1 / lo;
    };
    const p1 = [colour([0.002, 0.001]), colour([0.001, 0.002])];

    // ---- p2 ----
    const grid = [-2, -1, -0.5, 0, 0.5, 1, 2];
    const candidates: { at: (a: number, b: number) => Sym; inside: (a: number, b: number) => boolean }[] = [
      { at: () => [0, 1, 0], inside: () => true },
      { at: () => [2, -1, 1], inside: () => true },
      { at: (x) => [x * x, 0, -1], inside: (x) => x > 0 }, // 坐标次序 (t, x)
      { at: () => [-3, 2, 0], inside: () => true },
      { at: (x) => [x, 0, -1], inside: () => true },
    ];
    const p2 = candidates.flatMap((c, i) => {
      for (const a of grid)
        for (const b of grid) {
          if (!c.inside(a, b)) continue;
          const t = pointType(c.at(a, b));
          if (!t.pos || !t.neg || t.degenerate) return [];
        }
      return [i + 1];
    });

    // ---- p3 ----
    const g3 = (y: number): Sym => [5e4 / y ** 2, -1e4 / y ** 2, 2e4 / y ** 2];
    const diskArea = (g: Sym) => {
      const N = 2000;
      let s = 0;
      for (let k = 0; k < N; k++) {
        const v = dir((2 * Math.PI * (k + 0.5)) / N);
        s += (0.5 / pair(g, v, v)) * ((2 * Math.PI) / N); // r² = 1/g(v,v)
      }
      return s;
    };
    const M = 4000;
    let count = 0;
    for (let k = 0; k < M; k++) {
      const y = 0.3 + (0.3 * (k + 0.5)) / M;
      count += (0.1 * (0.3 / M)) / diskArea(g3(y));
    }

    // ---- p4 ----
    const f = (m: number, s: number) => Math.log(s) + ((m - 103) ** 2 + 1) / (2 * s * s);
    const [m0, s0] = [100, 2];
    const g4: Sym = [1 / s0 ** 2, 0, 2 / s0 ** 2];
    const h = 1e-4;
    const d1 = (f(m0 + h, s0) - f(m0 - h, s0)) / (2 * h);
    const d2 = (f(m0, s0 + h) - f(m0, s0 - h)) / (2 * h);
    const unit = (t: number) => {
      const v = dir(t);
      const L = Math.sqrt(pair(g4, v, v));
      return v.map((x) => x / L);
    };
    const rate = (t: number) => { const u = unit(t); return d1 * u[0] + d2 * u[1]; };
    let best = 0;
    for (let k = 0; k < 3600; k++) if (rate((k * Math.PI) / 1800) > rate(best)) best = (k * Math.PI) / 1800;
    let [lo, hi] = [best - 0.01, best + 0.01];
    for (let k = 0; k < 200; k++) {
      const [a, b] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
      if (rate(a) < rate(b)) lo = a;
      else hi = b;
    }
    const t = (lo + hi) / 2;
    const grad = unit(t).map((x) => x * rate(t));
    const p4 = [m0 - 0.1 * grad[0], s0 - 0.1 * grad[1]].map((x) => Math.round(x * 1e6) / 1e6);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: count },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
