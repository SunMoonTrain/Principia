// 独立验算 math.vector-calculus.space-curves 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.space-curves.ts
// 速度用位置的中心差分；弧长不用 ∫|r'| 的公式，用内接折线的总长，再做理查森外推。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, derivative, dot, norm, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.space-curves',
  notes: {
    p1: '两种办法。一是对题给的位置中心差分，把一整天分成 7200 份，逐点取速率，最大的除以最小的；二是从头算：惯性系里斜 33° 的匀速圆周，减去坐标系转动带来的速度 ω × r，同样扫一整天，和前者差不到 0.01。',
    p2: '把 [0,1] 分成 2000、4000 段，内接折线的总长做理查森外推。',
    p3: '两种办法。速度用中心差分；一是由三个采样点求外接圆，看其余的点是否都在这个圆上，并且绕圆心转满一圈；二是看速端曲线的曲率（再差分两次）处处相等、不为零且共面。两种判法一致才算。',
    p4: '把 |r(t)| 当一元函数，在 t = 1 处中心差分。',
  },
  compute() {
    // p1
    const r1 = (t: number): Vec => [0.84 + 0.16 * Math.cos(t) ** 2, -0.16 * Math.sin(t) * Math.cos(t), 0.54 * Math.sin(t)];
    const speed = (t0: number): number => norm([0, 1, 2].map((i) => derivative((t) => r1(t)[i], t0)));
    /** 一整天里最快的速率除以最慢的速率。 */
    const extremes = (v: (t: number) => number): number => {
      const all = Array.from({ length: 7200 }, (_, k) => v((2 * Math.PI * k) / 7200));
      return Math.max(...all) / Math.min(...all);
    };
    const p1 = extremes(speed);
    // 第二种办法：惯性系里的速度减去 ω × r（ω = (0, 0, 1)），转动不改变长度
    const inc = (33 * Math.PI) / 180;
    const relative = (t: number): number => {
      const pos: Vec = [Math.cos(t), Math.cos(inc) * Math.sin(t), Math.sin(inc) * Math.sin(t)];
      const vel: Vec = [-Math.sin(t), Math.cos(inc) * Math.cos(t), Math.sin(inc) * Math.cos(t)];
      return norm(cross([0, 0, 1], pos).map((w, i) => vel[i] - w));
    };
    if (Math.abs(extremes(relative) - p1) > 0.01) throw new Error('p1：两种办法不一致');

    // p2
    const r2 = (t: number): Vec => [t, t * t, (2 / 3) * t ** 3];
    const p2 = richardson((n) => polylineSum(r2, 0, 1, n, (_p, d) => norm(d)), 2000);

    // p3
    const motions: ((t: number) => Vec)[] = [
      (t) => [t, 0, -t * t],
      (t) => [Math.cos(t), Math.sin(t), t],
      (t) => [t - Math.sin(t), 1 - Math.cos(t), 0],
      (t) => [Math.cos(t * t), Math.sin(t * t), 0],
      (t) => [2 * Math.cos(t), Math.sin(t), 0],
    ];
    const minus = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
    /** 第一种判法：三点定圆，其余的点都在圆上，相邻采样点的转角加起来不少于一圈。 */
    const onOneCircle = (w: (t: number) => Vec): boolean => {
      const [a, b, c] = [w(0.5), w(1.5), w(3)];
      const u = minus(b, a);
      const v = minus(c, a);
      const n = cross(u, v);
      const nn = dot(n, n);
      if (nn < 1e-8) return false;
      const uu = dot(u, u);
      const vv = dot(v, v);
      const center = cross(v.map((x, i) => uu * x - vv * u[i]), n).map((x, i) => a[i] + x / (2 * nn));
      const radius = norm(minus(a, center));
      let turned = 0;
      for (let k = 0; k < 800; k++) {
        const p = minus(w(0.01 * k), center);
        const q = minus(w(0.01 * (k + 1)), center);
        if (Math.abs(norm(p) - radius) > 1e-5 || Math.abs(dot(p, n)) / Math.sqrt(nn) > 1e-5) return false;
        turned += Math.atan2(dot(cross(p, q), n) / Math.sqrt(nn), dot(p, q));
      }
      return Math.abs(turned) >= 2 * Math.PI;
    };
    /** 第二种判法：曲率处处相等、不为零，又都在垂直于同一方向的平面里。 */
    const constantCurvature = (w: (t: number) => Vec): boolean => {
      const h = 1e-3;
      const data = Array.from({ length: 40 }, (_, k) => {
        const t = 0.3 + 0.17 * k;
        const d1 = minus(w(t + h), w(t - h)).map((x) => x / (2 * h));
        const d2 = w(t + h).map((x, i) => (x - 2 * w(t)[i] + w(t - h)[i]) / (h * h));
        const b = cross(d1, d2);
        return { k: norm(b) / norm(d1) ** 3, b: b.map((x) => x / (norm(b) || 1)) };
      });
      return data.every((d) => d.k > 1e-3 && Math.abs(d.k - data[0].k) < 1e-2 && norm(minus(d.b, data[0].b)) < 1e-2);
    };
    const p3: number[] = [];
    motions.forEach((r, i) => {
      const w = (t: number): Vec => [0, 1, 2].map((j) => derivative((s) => r(s)[j], t, 1e-4));
      const first = onOneCircle(w);
      if (first !== constantCurvature(w)) throw new Error(`p3：选项 ${i + 1} 两种判法不一致`);
      if (first) p3.push(i + 1);
    });

    // p4
    const r4 = (t: number): Vec => [t, t * t, 1];
    const p4 = derivative((t) => norm(r4(t)), 1);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
