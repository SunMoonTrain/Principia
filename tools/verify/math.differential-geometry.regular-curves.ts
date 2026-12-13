// 独立验算 math.differential-geometry.regular-curves 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.regular-curves.ts
// 速度一律用位置的中心差分，不用手推的导数式；路程用内接折线的总长（配理查森外推），不用 ∫|r'| 的公式。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, bisect, derivative, norm, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

/** 参数化 r 在 t 处的速度（逐个分量中心差分）。 */
const velocity = (r: (t: number) => Vec, t: number): Vec => r(t).map((_, i) => derivative((s) => r(s)[i], t, 1e-6));

/**
 * 在 [lo, hi] 上找 |r'(t)| 的零点（奇点）：先在细格点上找 |r'| 的局部极小，再用黄金分割细化，
 * 细化后的极小值小于 tol 的算一个奇点。返回奇点的参数值（去重）。
 */
function singularPoints(r: (t: number) => Vec, lo: number, hi: number, steps = 20000, tol = 1e-5): number[] {
  const h = (hi - lo) / steps;
  const speed = (t: number): number => norm(velocity(r, t));
  const out: number[] = [];
  let prev = speed(lo - h);
  let cur = speed(lo);
  for (let i = 0; i <= steps; i++) {
    const t = lo + i * h;
    const next = speed(t + h);
    if (cur <= prev && cur <= next) {
      const tm = argMin(speed, t - h, t + h);
      if (speed(tm) < tol && tm >= lo - 1e-9 && tm < hi - 1e-9 && !out.some((x) => Math.abs(x - tm) < 1e-4)) out.push(tm);
    }
    prev = cur;
    cur = next;
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.regular-curves',
  notes: {
    p1: '五个参数化逐个在 [-20, 20]（A、B、C）或一个周期 [0, 2π]（D、E 的速度以 2π 为周期）上用中心差分算速率，找局部极小、细化，极小值小于 1e-5 的算有奇点；|t| > 20 时 A、B、C 的速率都由一个分量的导数单独控制（A 的 2t、B 的 3t²+1、C 的 e^t 或 e^{-t}），不会变成 0。',
    p2: '在 [0, 2] 上找 x(t) 的中心差分导数的零点（二分）；路程用 [0, 2] 上 4000、8000 段内接折线的总长（|Δx| 之和）做理查森外推。',
    p3: '路程 L(T) 取 [0, T] 上 2000、4000 段内接折线的总长做理查森外推；在 T ∈ [0.5, 20] 上二分解 L(T) = 8。',
    p4: '在 [0, 2π) 上用中心差分算 |r\'(t)|，找局部极小、细化，极小值小于 1e-5 的计数（端点 0 与 2π 只算一次）。',
  },
  compute() {
    // p1
    const cands: { r: (t: number) => Vec; lo: number; hi: number }[] = [
      { r: (t) => [t * t, t ** 5], lo: -20, hi: 20 }, // A
      { r: (t) => [t ** 3 + t, t * t], lo: -20, hi: 20 }, // B
      { r: (t) => [Math.exp(t), Math.exp(-t)], lo: -20, hi: 20 }, // C
      { r: (t) => [Math.cos(t), Math.sin(t) ** 3], lo: 0, hi: 2 * Math.PI }, // D
      { r: (t) => [2 * t + Math.sin(t), Math.cos(t)], lo: 0, hi: 2 * Math.PI }, // E
    ];
    const p1 = cands.flatMap((c, i) => (singularPoints(c.r, c.lo, c.hi, 40000).length === 0 ? [i + 1] : []));

    // p2
    const x2 = (t: number): number => t ** 3 - 3 * t;
    const tStop = bisect((t) => derivative(x2, t), 0.5, 1.5);
    const r2 = (t: number): Vec => [x2(t), 0, 0];
    const dist2 = richardson((n) => polylineSum(r2, 0, 2, n, (_p, d) => norm(d)), 4000);

    // p3
    const r3 = (t: number): Vec => [Math.cos(t) + t * Math.sin(t), Math.sin(t) - t * Math.cos(t)];
    const L3 = (T: number): number => richardson((n) => polylineSum(r3, 0, T, n, (_p, d) => norm(d)), 2000);
    const p3 = bisect((T) => L3(T) - 8, 0.5, 20, 80);

    // p4
    const r4 = (t: number): Vec => [2 * Math.cos(t) + Math.cos(2 * t), 2 * Math.sin(t) - Math.sin(2 * t)];
    const sing4 = singularPoints(r4, -0.01, 2 * Math.PI - 0.01, 40000).map((t) => ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI));
    const p4 = new Set(sing4.map((t) => t.toFixed(4))).size;

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [Math.round(tStop * 1e6) / 1e6, Math.round(dist2 * 1e6) / 1e6] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
