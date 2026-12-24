// 独立验算 math.vector-calculus.divergence-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.divergence-theorem.ts
// p1、p2 各用两种办法算，对不上就报错。p3、p4 不用散度定理：逐块写出边界曲面的参数方程，直接算每一块往外的通量 ∬F·(r_u × r_v) du dv 再相加；
// 参数的先后按「r_u × r_v 朝外」排好，每块都在一点核对过朝向。p4 只算上半球面本身，不补底面。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, cross, dot, solve, surfaceFlux, type Vec } from './math.vector-calculus._vc.ts';

type Patch = [(u: number, v: number) => Vec, number, number, number, number, Vec];

/** 一组边界曲面块的通量之和；每块附一个「这块内部的点 → 区域外」的参考方向，用来核对朝向。 */
function totalFlux(F: (p: Vec) => Vec, patches: Patch[], inside: Vec): number {
  return patches.reduce((s, [r, u0, u1, v0, v1]) => {
    const u = (u0 + u1) / 2 + 0.01 * (u1 - u0);
    const v = (v0 + v1) / 2 + 0.01 * (v1 - v0);
    const h = 1e-6;
    const ru = r(u + h, v).map((x, i) => (x - r(u - h, v)[i]) / (2 * h));
    const rv = r(u, v + h).map((x, i) => (x - r(u, v - h)[i]) / (2 * h));
    const out = r(u, v).map((x, i) => x - inside[i]);
    if (dot(cross(ru, rv), out) <= 0) throw new Error('有一块的朝向不是朝外');
    return s + surfaceFlux(F, r, u0, u1, v0, v1);
  }, 0);
}

const close = (name: string, a: number, b: number, tol: number): void => {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两种办法对不上，${a} 和 ${b}`);
};

/** p1 甲：由两次读数解出体积和漏掉的面积。乙：真搭一个圆台，下底在桌面、高 5，上底取漏掉的面积，体积取甲的结果；只在底面和侧面上积 z·n_z，看两次读数是不是 40 和 37。 */
function p1Leak(): number {
  const [V, A] = solve(
    [
      [1, -5],
      [1, -6],
    ],
    [40, 37],
  );
  const top = Math.sqrt(A / Math.PI);
  // 圆台体积 πh(R² + R·top + top²)/3 = V，二分找下底半径 R
  const R = bisect((x) => (Math.PI * 5 * (x * x + x * top + top * top)) / 3 - V, 0.1, 20);
  const reading = (h: number): number => {
    const Fz = ([, , z]: Vec): Vec => [0, 0, z];
    const patches: Patch[] = [
      [(s, phi) => [s * Math.sin(phi), s * Math.cos(phi), h], 0, R, 0, 2 * Math.PI, [0, 0, -1]],
      [(phi, t) => [(R + (top - R) * t) * Math.cos(phi), (R + (top - R) * t) * Math.sin(phi), h + 5 * t], 0, 2 * Math.PI, 0, 1, [0, 0, 1]],
    ];
    return totalFlux(Fz, patches, [0, 0, h + 1]);
  };
  close('p1 放在桌面上', reading(0), 40, 1e-3);
  close('p1 抬高 1 厘米', reading(1), 37, 1e-3);
  return V;
}

/** p2 甲：解水和盐的两个收支方程。乙：给定暗流，让黑海一年一年混下去，看盐度稳定在多少，再找使它稳定在 18 的暗流。 */
function p2Undercurrent(): number {
  // y = x + 300，18 y = 38 x
  const x = (18 * 300) / (38 - 18);
  const steady = (q: number): number => {
    const V = 5000; // 体积取小一点，只为了稳得快，稳定值和它无关
    let S = 0;
    for (let k = 0; k < 4000; k++) S += (38 * q - S * (q + 300)) / V;
    return S;
  };
  close('p2', x, bisect((q) => steady(q) - 18, 50, 1000, 80), 1e-6);
  return x;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.divergence-theorem',
  notes: {
    p1: '甲：由两次读数解出体积和漏掉的面积。乙：照甲的结果搭一个高 5 的圆台，不要顶面，在底面和侧面上直接积 z·n_z，桌面上得 40，抬高 1 得 37。',
    p2: '甲：解水、盐两个收支方程。乙：给定暗流，逐年混合直到盐度稳定，二分找出稳定在 18 的暗流。',
    p3: '上底圆盘 z = 1 和抛物面 (s sin φ, s cos φ, s²) 两块逐块算往外的通量相加。',
    p4: '只算上半球面 (2 sin θ cos φ, 2 sin θ sin φ, 2 cos θ) 本身往外的通量，不补底面、不用散度。',
  },
  compute() {
    const p1 = p1Leak();
    const p2 = p2Undercurrent();

    // p3
    const bowl: Patch[] = [
      [(s, phi) => [s * Math.cos(phi), s * Math.sin(phi), 1], 0, 1, 0, 2 * Math.PI, [0, 0, 1]],
      [(s, phi) => [s * Math.sin(phi), s * Math.cos(phi), s * s], 0, 1, 0, 2 * Math.PI, [0, 0, -1]],
    ];
    const p3 = totalFlux(([x, y, z]) => [x, y, z * z], bowl, [0.05, 0.05, 0.8]);

    // p4
    const hemi: Patch[] = [[(th, phi) => [2 * Math.sin(th) * Math.cos(phi), 2 * Math.sin(th) * Math.sin(phi), 2 * Math.cos(th)], 0, Math.PI / 2, 0, 2 * Math.PI, [0, 0, 1]]];
    const p4 = totalFlux(([, , z]) => [0, 0, z], hemi, [0, 0, 0]);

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
