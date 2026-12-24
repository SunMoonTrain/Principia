// 独立验算 math.vector-calculus.curvilinear-coordinates 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.curvilinear-coordinates.ts
// 先把函数、场换成直角坐标，不用柱坐标、球坐标下的公式：
// 梯度用中心差分，散度用小立方体的通量，旋度用小圆的环量，拉普拉斯算子用小球面上的平均（配理查森外推）；
// 坐标方向的单位向量用 ∂r/∂θ 的方向（中心差分再归一化）求。
// p2、p3 另用第二种办法核对：p2 量两条经线之间的宽度，p3 让十字架真的绕一圈，把它转过的角度累加起来。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { circulationDensity, dot, fluxDensity, grad, jacobian, norm, rk4, sphereMean, type Vec } from './math.vector-calculus._vc.ts';

/** 球坐标 (r, θ, φ) 对应的点。 */
const sph = (r: number, th: number, ph: number): Vec => [r * Math.sin(th) * Math.cos(ph), r * Math.sin(th) * Math.sin(ph), r * Math.cos(th)];
/** f 在 p 处的拉普拉斯算子：6(球面平均 − 中心值)/ε²，ε 取 1e-2 和 5e-3 外推。 */
const lap = (f: (p: Vec) => number, p: Vec): number => {
  const L = (eps: number): number => (6 * (sphereMean(f, p, eps) - f(p))) / (eps * eps);
  return (4 * L(5e-3) - L(1e-2)) / 3;
};

/** p2：沿经线往南的流速 speed(θ)，写成直角坐标的分量。 */
const southward = (speed: (th: number) => number) => ([x, y, z]: Vec): Vec => {
  const s = Math.hypot(x, y);
  const r = Math.hypot(s, z);
  return [(z * x) / (r * s), (z * y) / (r * s), -s / r].map((v) => v * speed(Math.acos(z / r)));
};

export const verification: Verification = {
  lesson: 'math.vector-calculus.curvilinear-coordinates',
  notes: {
    p1: 'f = r² cos θ 换成 z·|r|；在 (r, θ, φ) = (2, π/3, 0) 处中心差分求梯度，点乘 ∂r/∂θ 方向的单位向量。',
    p2: '流速场换成直角坐标，由小立方体的净通量为零定出流速沿经线的变化率，从赤道积分到北纬 80 度；再量两条相邻经线之间的宽度，流速和宽度成反比，互相核对。',
    p3: 'v 换成 k·s^(−3/2)·(−y, x, 0)；取几组 k、s，小圆环量除以面积再减半，和绕行的角速度比；另让十字架绕一整圈，累加两根杆平均转过的角度。',
    p4: 's³ cos φ 换成 (x² + y²)x；在 (1, 0, 0.3) 处用小球面平均求拉普拉斯算子。',
  },
  compute() {
    // p1
    const f1 = ([x, y, z]: Vec): number => z * Math.hypot(x, y, z);
    const [r, th, ph] = [2, Math.PI / 3, 0];
    const h = 1e-6;
    const dth = sph(r, th + h, ph).map((v, i) => (v - sph(r, th - h, ph)[i]) / (2 * h));
    const thetaHat = dth.map((v) => v / norm(dth));
    const p1 = dot(grad(f1, sph(r, th, ph)), thetaHat);

    // p2
    // 办法一：在 θ₀ 附近流速写成 v + k(θ − θ₀)，由小立方体的净通量为零定出 k，也就是 dv/dθ；从赤道积到北纬 80 度
    const slope = ([t, v]: Vec): Vec => {
      const at = sph(1, t, 0.4);
      const steady = fluxDensity(southward(() => 1), at);
      const growing = fluxDensity(southward((x) => x - t), at);
      return [1, (-v * steady) / growing];
    };
    const byFlux = rk4(slope, [Math.PI / 2, 1], -(Math.PI * 4) / 9 / 800, 800)[1];
    // 办法二：两条挨得很近的经线夹着的一条水，流速和宽度成反比
    const width = (t: number): number => norm(sph(1, t, 1e-4).map((v, i) => v - sph(1, t, 0)[i]));
    const byWidth = width(Math.PI / 2) / width(Math.PI / 18);
    if (Math.abs(byFlux - byWidth) > 1e-4) throw new Error('p2：两种算法不一致');
    const p2 = byWidth;

    // p3
    const wind = (k: number) => ([x, y]: Vec): Vec => {
      const s = Math.hypot(x, y);
      return [(-k * y) / s ** 1.5, (k * x) / s ** 1.5, 0];
    };
    const turns = [
      [1, 1],
      [3.7, 2.4],
      [0.6, 5.1],
    ].map(([k, s]) => {
      const F = wind(k);
      const at: Vec = [0.6 * s, 0.8 * s, 0];
      const own = circulationDensity(F, at, [0, 0, 1], 1e-3 * s) / 2;
      const byRatio = (360 * own) / (norm(F(at)) / s);
      // 绕一整圈：每一小步用雅可比矩阵求两根互相垂直的杆各自转得多快，取平均
      const n = 2000;
      const dt = (2 * Math.PI * s) / norm(F(at)) / n;
      let angle = 0.3;
      for (let i = 0; i < n; i++) {
        const t = (2 * Math.PI * (i + 0.5)) / n;
        const J = jacobian(F, [s * Math.cos(t), s * Math.sin(t), 0]);
        const rate = (a: number): number => {
          const [c, d] = [Math.cos(a), Math.sin(a)];
          return -d * (J[0][0] * c + J[0][1] * d) + c * (J[1][0] * c + J[1][1] * d);
        };
        angle += (dt * (rate(angle) + rate(angle + Math.PI / 2))) / 2;
      }
      const byWalk = ((angle - 0.3) * 180) / Math.PI;
      if (Math.abs(byRatio - byWalk) > 1e-3) throw new Error('p3：两种算法不一致');
      return byRatio;
    });
    if (Math.max(...turns) - Math.min(...turns) > 1e-3) throw new Error('p3：结果和 k、s 有关');
    const p3 = Math.round(turns[0] * 1e3) / 1e3;

    // p4
    const f4 = ([x, y]: Vec): number => (x * x + y * y) * x;
    const p4 = lap(f4, [1, 0, 0.3]);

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
