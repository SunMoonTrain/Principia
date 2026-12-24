// 独立验算 math.vector-calculus.delta-3d 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.delta-3d.ts
// 不用筛选性质和 ∇²(1/r) = −4πδ³：
// - p1 把 δ³ 换成宽度为 ε 的三维高斯分布，做三重高斯-勒让德求积，ε 取 0.02、0.01 外推到 0，负电荷按半径积分；再用电场穿过那两个球面的通量核对；
// - p2 对每一团直接做三重求积，看 ∫fρ 是不是趋于 f(0)；再看总电荷和离原点最远的距离核对；
// - p3 把 1/|r − a| 换成光滑的 1/√(|r − a|² + ε²)，它的拉普拉斯算子用直角坐标的二阶差分求，在以 a 为中心的球坐标里对全空间积分（R = ε tan u），ε 取得很小；
// - p4 在球面上直接积通量，不用散度定理。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, surfaceFlux, type Vec } from './math.vector-calculus._vc.ts';

/** g 对以 a 为中心、各方向标准差为 eps 的三维高斯分布的平均（[−8ε, 8ε]³ 上 48³ 个高斯-勒让德点）。 */
function gaussAverage(g: (p: Vec) => number, a: Vec, eps: number): number {
  const { x, w } = gaussLegendre(48);
  const L = 8;
  const phi = (u: number): number => Math.exp(-u * u / 2) / Math.sqrt(2 * Math.PI);
  let s = 0;
  for (let i = 0; i < x.length; i++)
    for (let j = 0; j < x.length; j++)
      for (let k = 0; k < x.length; k++) {
        const [u, v, t] = [L * x[i], L * x[j], L * x[k]];
        const weight = L ** 3 * w[i] * w[j] * w[k] * phi(u) * phi(v) * phi(t);
        s += weight * g([a[0] + eps * u, a[1] + eps * v, a[2] + eps * t]);
      }
  return s;
}
const smeared = (g: (p: Vec) => number, a: Vec): number => (4 * gaussAverage(g, a, 0.01) - gaussAverage(g, a, 0.02)) / 3;

export const verification: Verification = {
  lesson: 'math.vector-calculus.delta-3d',
  notes: {
    p1: '取 Q = R = 1：正电荷的 δ³ 换成宽 ε 的高斯分布在小球里求积，负电荷按半径数值积分；小球的半径取 1/2 和 3.4e-4；再用点电荷的场和均匀球的场，在两个球面上积通量核对。',
    p2: '取三个连续函数 f，五团电荷各在 ε = 1e-3 时求 ∫fρ，和 f(0) 比；再查「总电荷趋于 1」和「离原点最远的距离趋于 0」是不是都满足。',
    p3: '1/|r − a| 换成 1/√(|r − a|² + ε²)（ε = 1e-5），拉普拉斯算子用二阶差分求，在以 a 为中心的球坐标里对全空间积分。',
    p4: '球面 (2 sin θ cos φ, 2 sin θ sin φ, 2 cos θ) 上直接积 F·(r_θ × r_φ)。',
  },
  compute() {
    // p1
    const c = 1 / ((4 / 3) * Math.PI); // 原子不带电：c 乘单位球的体积等于 1
    const inSmall = smeared(([x, y, z]) => (Math.hypot(x, y, z) < 0.5 ? 1 : 0), [0, 0, 0]);
    const g1 = gaussLegendre(20);
    /** 半径 a 的球里负电荷的大小。 */
    const negative = (a: number): number => g1.x.reduce((s, u, i) => s + (a / 2) * g1.w[i] * 4 * Math.PI * ((a / 2) * (u + 1)) ** 2 * c, 0);
    const stop = 3.4e-12 / 1e-8;
    const p1 = [inSmall - negative(0.5), negative(stop) / 1e-11];
    const ballOf = (a: number) => (th: number, ph: number): Vec => [a * Math.sin(th) * Math.cos(ph), a * Math.sin(th) * Math.sin(ph), a * Math.cos(th)];
    const point = (p: Vec): Vec => p.map((v) => v / (4 * Math.PI * Math.hypot(...p) ** 3));
    const spread = (p: Vec): Vec => p.map((v) => (c * v) / 3); // 均匀的球里 c·r/3 的散度是 c
    const fluxOf = (F: (p: Vec) => Vec, a: number): number => surfaceFlux(F, ballOf(a), 0, Math.PI, 0, 2 * Math.PI);
    const byFlux = [fluxOf(point, 0.5) - fluxOf(spread, 0.5), fluxOf(spread, stop) / 1e-11];
    if (p1.some((v, i) => Math.abs(v - byFlux[i]) > 1e-6)) throw new Error('p1：两种算法不一致');

    // p2
    const tests: ((p: Vec) => number)[] = [
      ([x, y, z]) => Math.exp(x + 2 * y) + Math.cos(3 * z),
      ([, , z]) => z * z,
      ([x, y, z]) => 5 - Math.abs(x) + Math.sin(y - z),
    ];
    const g2 = gaussLegendre(16);
    /** 以 center 为球心、半径 a 到 b 的球壳上 f 的积分。 */
    const shell = (f: (p: Vec) => number, center: Vec, a: number, b: number): number => {
      let s = 0;
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++)
          for (let k = 0; k < 32; k++) {
            const R = (a + b) / 2 + ((b - a) / 2) * g2.x[i];
            const st = Math.sqrt(1 - g2.x[j] ** 2);
            const ph = (Math.PI * (k + 0.5)) / 16;
            const q = [center[0] + R * st * Math.cos(ph), center[1] + R * st * Math.sin(ph), center[2] + R * g2.x[j]];
            s += ((b - a) / 2) * g2.w[i] * g2.w[j] * (Math.PI / 16) * R * R * f(q);
          }
      return s;
    };
    /** 细杆 [−e/2, e/2]² × [−1/2, 1/2] 上 f 的积分。 */
    const rod = (f: (p: Vec) => number, e: number): number => {
      let s = 0;
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 16; j++)
          for (let k = 0; k < 16; k++) s += (g2.w[i] * g2.w[j] * g2.w[k] * e * e) / 8 * f([(e / 2) * g2.x[i], (e / 2) * g2.x[j], g2.x[k] / 2]);
      return s;
    };
    const one = (): number => 1;
    const blobs: { integral: (f: (p: Vec) => number, e: number) => number; far: (e: number) => number }[] = [
      { integral: (f, e) => shell(f, [0, 0, 0], 0, e) / e ** 2, far: (e) => e },
      { integral: (f, e) => shell(f, [0, 0, 0], e, 2 * e) / shell(one, [0, 0, 0], e, 2 * e), far: (e) => 2 * e },
      { integral: (f, e) => rod(f, e) / e ** 2, far: (e) => Math.hypot(e / 2, e / 2, 1 / 2) },
      { integral: (f, e) => shell(f, [3 * e, 0, 0], 0, e) / shell(one, [3 * e, 0, 0], 0, e), far: (e) => 4 * e },
      { integral: (f, e) => shell(f, [0, 0, 0], 0, e) / e ** 3, far: (e) => e },
    ];
    const tiny = 1e-3;
    const p2: number[] = [];
    blobs.forEach(({ integral, far }, i) => {
      const works = tests.every((f) => Math.abs(integral(f, tiny) - f([0, 0, 0])) < 0.02);
      const byRule = Math.abs(integral(one, tiny) - 1) < 0.02 && far(tiny) < 0.02;
      if (works !== byRule) throw new Error('p2：两种判法不一致');
      if (works) p2.push(i + 1);
    });

    // p3
    const a: Vec = [Math.PI / 6, Math.PI / 6, 0];
    const eps = 1e-5;
    const Phi = (p: Vec): number => 1 / Math.sqrt((p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2 + (p[2] - a[2]) ** 2 + eps * eps);
    const lapPhi = (p: Vec, R: number): number => {
      const h = 2e-4 * Math.max(R, eps);
      const c = Phi(p);
      let s = 0;
      for (let i = 0; i < 3; i++) {
        const q1 = [...p];
        const q2 = [...p];
        q1[i] += h;
        q2[i] -= h;
        s += (Phi(q1) - 2 * c + Phi(q2)) / (h * h);
      }
      return s;
    };
    const gu = gaussLegendre(400);
    const gm = gaussLegendre(48);
    const nPhi = 48;
    let p3 = 0;
    for (let i = 0; i < gu.x.length; i++) {
      const u = (Math.PI / 4) * (gu.x[i] + 1);
      const wu = (Math.PI / 4) * gu.w[i];
      const R = eps * Math.tan(u);
      const jac = eps ** 3 * Math.tan(u) ** 2 / Math.cos(u) ** 2; // R² dR/du
      for (let j = 0; j < gm.x.length; j++) {
        const mu = gm.x[j];
        const st = Math.sqrt(1 - mu * mu);
        for (let k = 0; k < nPhi; k++) {
          const ph = (2 * Math.PI * (k + 0.5)) / nPhi;
          const p: Vec = [a[0] + R * st * Math.cos(ph), a[1] + R * st * Math.sin(ph), a[2] + R * mu];
          p3 += wu * gm.w[j] * ((2 * Math.PI) / nPhi) * jac * Math.cos(p[0] + p[1] + p[2]) * lapPhi(p, R);
        }
      }
    }

    // p4
    const b: Vec = [0, 0, 5];
    const F4 = (p: Vec): Vec => {
      const r = Math.hypot(...p);
      const d = p.map((v, i) => v - b[i]);
      const db = Math.hypot(...d);
      return p.map((v, i) => (3 * v) / r ** 3 + d[i] / db ** 3);
    };
    const sphere = (th: number, ph: number): Vec => [2 * Math.sin(th) * Math.cos(ph), 2 * Math.sin(th) * Math.sin(ph), 2 * Math.cos(th)];
    const p4 = surfaceFlux(F4, sphere, 0, Math.PI, 0, 2 * Math.PI);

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
