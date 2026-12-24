// 独立验算 math.vector-calculus.conservative-fields 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.conservative-fields.ts
// 不用「势函数在终点、起点的差」：功一律沿曲线切成折线直接累加（理查森外推），并且换一条路径再算一次核对；
// p2 另造一个具体的重力场，处处垂直于重力地走，把湖面描出来核对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { dot, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

const work = (F: (p: Vec) => Vec, r: (t: number) => Vec, t0 = 0, t1 = 1): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => dot(F(p), d)), 2000);

export const verification: Verification = {
  lesson: 'math.vector-calculus.conservative-fields',
  notes: {
    p1: '沿线段 (2t, −t) 和沿曲线 (2t, −t² + sin πt) 各算一次功，核对相等，取前者。',
    p2: '两种办法。一是由一圈做功为零列等式直接除；二是造一个具体的场 F = (−g′(x)y, −g(x))，x 从 0（北端）到 1（南端），g 从 9.807 变到 9.803，从 (0, 176) 起处处垂直于 F 走到 x = 1（四阶龙格-库塔），描出湖面，读出南端的高度，再沿整圈累加 F·Δr 核对是零。',
    p3: '从原点沿线段到 (1,1,2) 算功；再沿 (t, t², 2t³) 算一次核对。',
    p4: '沿题给曲线切成折线直接累加 F·Δr。',
  },
  compute() {
    // p1
    const F1 = ([x, y]: Vec): Vec => [2 * x * y, x * x + 3 * y * y];
    const p1 = work(F1, (t) => [2 * t, -t]);
    if (Math.abs(work(F1, (t) => [2 * t, -t * t + Math.sin(Math.PI * t)]) - p1) > 1e-8) throw new Error('p1：两条路径的功不同');

    // p2
    const south = (176 * 9.807) / 9.803;
    const p2 = (south - 176) * 100;
    // 第二种办法：g(x) = 9.807 − 0.004 sin²(πx/2)，x 是横向的位置（北端 0，南端 1），y 是离海平面的高度
    const g = (x: number): number => 9.807 - 0.004 * Math.sin((Math.PI * x) / 2) ** 2;
    const dg = (x: number): number => -0.002 * Math.PI * Math.sin(Math.PI * x);
    const gravity = ([x, y]: Vec): Vec => [-dg(x) * y, -g(x)];
    // 湖面处处垂直于重力：F₁dx + F₂dy = 0
    const slope = (x: number, y: number): number => -gravity([x, y])[0] / gravity([x, y])[1];
    const steps = 2000;
    const h = 1 / steps;
    const top = [176];
    for (let i = 0; i < steps; i++) {
      const x = i * h;
      const y = top[i];
      const k1 = slope(x, y);
      const k2 = slope(x + h / 2, y + (h / 2) * k1);
      const k3 = slope(x + h / 2, y + (h / 2) * k2);
      const k4 = slope(x + h, y + h * k3);
      top.push(y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4));
    }
    const end = top[steps];
    if (Math.abs(end - south) > 1e-7) throw new Error(`p2：两种办法不一致 ${end}`);
    let across = 0;
    for (let i = 0; i < steps; i++) {
      across += dot(gravity([(i + 0.5) * h, (top[i] + top[i + 1]) / 2]), [h, top[i + 1] - top[i]]);
    }
    const loop = work(gravity, (t) => [0, 176 * t]) + across + work(gravity, (t) => [1, end * (1 - t)]) + work(gravity, (t) => [1 - t, 0]);
    if (Math.abs(loop) > 1e-3) throw new Error(`p2：一圈做的功不是零 ${loop}`);

    // p3
    const F3 = ([x, y, z]: Vec): Vec => [y * z, x * z, x * y + 2 * z];
    const p3 = work(F3, (t) => [t, t, 2 * t]);
    if (Math.abs(work(F3, (t) => [t, t * t, 2 * t ** 3]) - p3) > 1e-8) throw new Error('p3：两条路径的功不同');

    // p4
    const p4 = work(([, y, z]) => [1, z, y], (t) => [t * Math.cos(Math.PI * t), t * t, Math.exp(t) - 1]);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
