// 独立验算 math.vector-calculus.curl-divergence 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.curl-divergence.ts
// 不用偏导数的公式：散度按「穿过小立方体的通量除以体积」，旋度按「沿小圆的环量除以面积」数值地算；
// p4 不算旋度，看两条不同路径上的功是否相等，差是 k 的一次函数，解出差为 0 的 k。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { circulationDensity, dot, fluxDensity, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.curl-divergence',
  notes: {
    p1: '从两岸各 L 千米处的竖直面吹进来的空气，等于从 1 千米高的水平面出去的，除以底面积（L 取 10、100 都一样）；另解出 R = kz 的 k，使穿过小立方体的净通量为 0。',
    p2: '以 (1,2,3) 为圆心、半径 10⁻³ 的小圆分别垂直于 x、y、z 轴，沿圆逆时针的环量除以面积，得旋度的三个分量。',
    p3: '以 (0.4, −0.3, 0.7) 为中心、边长 2×10⁻³ 的小立方体，六个面上各取 400 个中点算往外的通量，除以体积。算 a = 0 和 a = 1 两个场的散度，散度是 a 的一次函数，解出它为 0 的 a。',
    p4: '从 (0,0,0) 到 (1,1,1)：沿直线和沿 x、y、z 依次走的折线各算一次功（折线求和加理查森外推），差是 k 的一次函数，解出差为 0 的 k。',
  },
  compute() {
    // p1
    // 长方体：x 从 −L 到 L，南北宽 1，高 1 千米。南北两面一进一出，抵消。
    const budget = (L: number): number => {
      const inflow = 0.15 * L * 1 + 0.15 * L * 1;
      return (1000 * inflow) / (2 * L);
    };
    agree('p1 盒子大小', budget(10), budget(100));
    const net = (k: number): number => fluxDensity(([x, , z]: Vec): Vec => [-0.15 * x, 5, k * z], [30, -20, 0.5]);
    const k1 = -net(0) / (net(1) - net(0));
    const p1 = agree('p1', budget(100), 1000 * k1 * 1);

    // p2
    const F2 = ([x, y, z]: Vec): Vec => [y * y, z * z, x * x];
    const p2 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((n) => circulationDensity(F2, [1, 2, 3], n));

    // p3
    const F3 = (a: number) => ([x, y, z]: Vec): Vec => [a * x + 3 * y, 2 * x - 4 * y + z, y + 5 * z];
    const d0 = fluxDensity(F3(0), [0.4, -0.3, 0.7]);
    const d1 = fluxDensity(F3(1), [0.4, -0.3, 0.7]);
    const p3 = -d0 / (d1 - d0);

    // p4
    const F4 = (k: number) => ([x, y, z]: Vec): Vec => [y * z, k * x * z, x * y];
    const work = (F: (p: Vec) => Vec, r: (t: number) => Vec): number => richardson((n) => polylineSum(r, 0, 1, n, (p, d) => dot(F(p), d)), 400);
    const legs = (F: (p: Vec) => Vec): number =>
      work(F, (t) => [t, 0, 0]) + work(F, (t) => [1, t, 0]) + work(F, (t) => [1, 1, t]);
    const diff = (k: number): number => work(F4(k), (t) => [t, t, t]) - legs(F4(k));
    const p4 = -diff(0) / (diff(1) - diff(0));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
