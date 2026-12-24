// 独立验算 math.linear-algebra.inner-product-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.inner-product-spaces.ts
// 积分用辛普森公式数值算；p3 不用判别式，直接在单位圆上找 ⟨u,u⟩ 的最小值，看它是不是正数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { circleMinMax, rng, simpson, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.inner-product-spaces',
  notes: {
    p1: '办法一：由三个范数展开求 ⟨u, v⟩，除以 5。办法二：造出具体的电压，v 是有效值 50 的正弦，u 有效值 60（一次取正弦，一次掺进三次谐波），二分找出使 u + v 的有效值等于 100 的相位差，再用辛普森公式算 u·v/5 的平均值；两种波形得到同一个功率。',
    p2: '办法一：按线性展开，用三个基向量的内积算两个范数。办法二：另取点积下两个长度为 1、点积为 −0.8 的平面向量当 e₁、e₂，直接量两个组合的长度。',
    p3: '每个 a：对称、线性由式子的形状保证（另随机取 20 组向量核对）；在单位圆上粗扫再细化，求 ⟨u,u⟩ 的最小值，最小值大于 0 才是内积。',
    p4: '辛普森公式数值算 ⟨f,g⟩、‖f‖²、‖g‖²，再求 ⟨f,g⟩/(‖f‖‖g‖)。',
  },
  compute() {
    // p1
    const p1 = (100 ** 2 - 60 ** 2 - 50 ** 2) / 2 / 5;
    const mean = (f: (t: number) => number): number => simpson(f, 0, 2 * Math.PI) / (2 * Math.PI);
    const rms = (f: (t: number) => number): number => Math.sqrt(mean((t) => f(t) ** 2));
    const v1 = (t: number): number => 50 * Math.SQRT2 * Math.sin(t);
    for (const third of [0, 0.3]) {
      const shape = (t: number): number => Math.sin(t) + third * Math.sin(3 * t);
      const u1 = (phase: number) => (t: number): number => (60 / rms(shape)) * shape(t + phase);
      let [lo, hi] = [0, Math.PI]; // 相位差越大，合起来的有效值越小
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2;
        if (rms((t) => u1(mid)(t) + v1(t)) > 100) lo = mid;
        else hi = mid;
      }
      const u = u1(lo);
      if (Math.abs(rms(u) - 60) > 1e-6 || Math.abs(rms((t) => u(t) + v1(t)) - 100) > 1e-6) throw new Error('p1：没有凑出三个读数');
      if (Math.abs(mean((t) => (u(t) * v1(t)) / 5) - p1) > 1e-4) throw new Error('p1：两种办法不一致');
    }

    // p2
    const ip2 = (u: Vec, v: Vec): number => u[0] * v[0] - 0.8 * (u[0] * v[1] + u[1] * v[0]) + u[1] * v[1];
    const p2 = Math.sqrt(ip2([1, -1], [1, -1]) / ip2([2, 2], [2, 2]));
    const e1: Vec = [1, 0];
    const e2: Vec = [-0.8, 0.6]; // 长度是 1，和 e1 的点积是 −0.8
    const len = (a: number, b: number): number => Math.hypot(a * e1[0] + b * e2[0], a * e1[1] + b * e2[1]);
    if (Math.abs(len(1, -1) / len(2, 2) - p2) > 1e-12) throw new Error('p2：两种办法不一致');

    // p3
    const options = [0, 1.5, 2, -1, -2.5];
    const rand = rng(12);
    const p3: number[] = [];
    options.forEach((a, k) => {
      const ip = (u: Vec, v: Vec): number => u[0] * v[0] + a * (u[0] * v[1] + u[1] * v[0]) + 4 * u[1] * v[1];
      for (let t = 0; t < 20; t++) {
        const u = [rand() * 4 - 2, rand() * 4 - 2];
        const v = [rand() * 4 - 2, rand() * 4 - 2];
        const w = [rand() * 4 - 2, rand() * 4 - 2];
        const c = rand() * 4 - 2;
        if (Math.abs(ip(u, v) - ip(v, u)) > 1e-12) throw new Error('p3：不对称');
        const lhs = ip([u[0] + c * w[0], u[1] + c * w[1]], v);
        if (Math.abs(lhs - ip(u, v) - c * ip(w, v)) > 1e-12) throw new Error('p3：不线性');
      }
      const [min] = circleMinMax((u) => ip(u, u));
      if (min > 1e-7) p3.push(k + 1);
    });

    // p4
    const f = (x: number): number => 1 + x;
    const g = (x: number): number => 1 - x;
    const fg = simpson((x) => f(x) * g(x), -1, 1);
    const ff = simpson((x) => f(x) ** 2, -1, 1);
    const gg = simpson((x) => g(x) ** 2, -1, 1);
    const p4 = fg / Math.sqrt(ff * gg);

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
