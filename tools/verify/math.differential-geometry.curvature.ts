// 独立验算 math.differential-geometry.curvature 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.curvature.ts
// 曲率一律用「过曲线上三个邻近点的圆」（门格尔曲率 4·面积/三边之积）取极限，配理查森外推；
// 不用讲解里的 |r'×r''|/|r'|^3、f''/(1+f'^2)^{3/2} 这些公式，免得和被审的推导犯同一个错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, bisect, derivative, richardson, type Vec } from './math.vector-calculus._vc.ts';

/** 平面上过三点的圆：返回 [圆心 x, 圆心 y, 半径]。 */
function circumcircle(a: Vec, b: Vec, c: Vec): [number, number, number] {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const a2 = a[0] ** 2 + a[1] ** 2;
  const b2 = b[0] ** 2 + b[1] ** 2;
  const c2 = c[0] ** 2 + c[1] ** 2;
  const ux = (a2 * (b[1] - c[1]) + b2 * (c[1] - a[1]) + c2 * (a[1] - b[1])) / d;
  const uy = (a2 * (c[0] - b[0]) + b2 * (a[0] - c[0]) + c2 * (b[0] - a[0])) / d;
  return [ux, uy, Math.hypot(a[0] - ux, a[1] - uy)];
}

/** 门格尔曲率：过 r(t-h)、r(t)、r(t+h) 的圆的半径的倒数（三点共线时为 0）。 */
function menger(r: (t: number) => Vec, t: number, h: number): number {
  const a = r(t - h);
  const b = r(t);
  const c = r(t + h);
  const area2 = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]));
  const ab = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const bc = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const ca = Math.hypot(a[0] - c[0], a[1] - c[1]);
  return (2 * area2) / (ab * bc * ca);
}

/** 曲率：门格尔曲率在 h、h/2 上做理查森外推（误差是 h 的二次）。 */
const curvatureAt = (r: (t: number) => Vec, t: number, h = 2e-3): number =>
  richardson((k) => menger(r, t, h / k), 1);

/** 曲率中心（h → 0 的外接圆圆心，取两档 h 外推）。 */
function centerAt(r: (t: number) => Vec, t: number, h = 2e-3): Vec {
  const c1 = circumcircle(r(t - h), r(t), r(t + h));
  const c2 = circumcircle(r(t - h / 2), r(t), r(t + h / 2));
  return [(4 * c2[0] - c1[0]) / 3, (4 * c2[1] - c1[1]) / 3];
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.curvature',
  notes: {
    p1: '72 km/h 换成 20 m/s；车速不变，加速度全在法向，大小等于 v² 除以曲率半径（向心加速度），R = v²/a。再拿一条非圆弧的弯道（y = x³ 在 x = 0.7 处，按 20 m/s 匀速走）用数值二阶导数核一遍：法向加速度 / v² 和门格尔曲率一致。',
    p2: 'A：拿 y = sin x、椭圆 (3cos t, sin t) 在几个点上比放大前后的门格尔曲率之比（应为 1/2）。B：反例——x 轴上方、在原点和 x 轴相切的半径 1、2 的两个圆，曲率 1、0.5。C：y = x⁴ 在 0 处门格尔曲率 → 0，两侧 f″ = 12x² > 0（下凸，向上弯）。D：曲率 ≡ 0 推出单位切向量为常向量，积分得直线；脚本另在直线 (1+2t, 3−t) 和 (t³+t, 2t³+2t)（同一条直线的正则参数化）上核曲率为 0。E：反例——y = x² 在 x = 0.3 处的曲率中心在曲线上方（凹的一侧），曲线向外鼓的是下方。',
    p3: '轨迹 r(t) = (10t, 10√3t − 4.9t²)；喷嘴处 t = 0，最高点 t = 10√3/9.8（由数值导数的 y 分量为零二分求得）；两处都用门格尔曲率外推，曲率半径取倒数。',
    p4: '曲线 (x, ln x)，在 x ∈ [0.05, 5] 上先粗扫门格尔曲率的最大处，再用黄金分割（对 −κ 求极小）细化；曲率在那一点取值。',
  },
  compute() {
    // p1
    const v = (72 * 1000) / 3600;
    const a = 2;
    const R1 = (v * v) / a;
    // 核对「加速度的法向分量 = κv²」：y = x³ 上匀速 v 走，取弧长 s 附近的数值二阶导数。
    {
      const f = (x: number): Vec => [x, x ** 3];
      const kappa = curvatureAt(f, 0.7);
      // 弧长参数化：s(x) 数值积分，反解 x(s)，再求 |d²r/ds²|。
      const sOf = (x: number): number => {
        const n = 4000;
        let s = 0;
        for (let i = 0; i < n; i++) {
          const xm = 0.7 + ((x - 0.7) * (i + 0.5)) / n;
          s += Math.sqrt(1 + 9 * xm ** 4) * ((x - 0.7) / n);
        }
        return s;
      };
      const xOf = (s: number): number => bisect((x) => sOf(x) - s, 0.2, 1.2, 80);
      const h = 1e-3;
      const pm = f(xOf(-h));
      const p0 = f(xOf(0));
      const pp = f(xOf(h));
      const acc = Math.hypot((pm[0] - 2 * p0[0] + pp[0]) / h ** 2, (pm[1] - 2 * p0[1] + pp[1]) / h ** 2);
      if (Math.abs(acc - kappa) > 1e-3 * kappa) throw new Error(`p1 核对失败：|r''(s)| = ${acc}，门格尔曲率 ${kappa}`);
    }

    // p2
    const ok: boolean[] = [];
    {
      // A：放大到 2 倍，曲率变为原来的 1/2
      const curves: ((t: number) => Vec)[] = [(t) => [t, Math.sin(t)], (t) => [3 * Math.cos(t), Math.sin(t)]];
      let allHalf = true;
      for (const c of curves) {
        for (const t of [0.3, 1.1, 2.0]) {
          const k1 = curvatureAt(c, t);
          const k2 = curvatureAt((s) => c(s).map((z) => 2 * z), t);
          if (Math.abs(k2 / k1 - 0.5) > 1e-6) allHalf = false;
        }
      }
      ok.push(allHalf);
      // B：两个圆在原点和 x 轴相切，曲率 1 和 0.5，不相等 → B 错
      const cA = (t: number): Vec => [Math.sin(t), 1 - Math.cos(t)];
      const cB = (t: number): Vec => [2 * Math.sin(t), 2 - 2 * Math.cos(t)];
      const tangentSame = Math.abs(derivative((t) => cA(t)[1], 0)) < 1e-9 && Math.abs(derivative((t) => cB(t)[1], 0)) < 1e-9;
      ok.push(!(tangentSame && Math.abs(curvatureAt(cA, 0) - curvatureAt(cB, 0)) > 0.1));
      // C：y = x^4 在原点曲率 0，两侧二阶差商为正
      const q = (t: number): Vec => [t, t ** 4];
      const k0 = curvatureAt(q, 0, 1e-2);
      const convex = [-0.5, -0.1, 0.1, 0.5].every((x) => (q(x - 1e-3)[1] - 2 * q(x)[1] + q(x + 1e-3)[1]) > 0);
      ok.push(k0 < 1e-6 && convex);
      // D：理论（T' = 0 ⇒ T 常向量 ⇒ r(s) = r0 + s T0）；这里只核两条直线参数化的曲率确为 0
      const l1 = (t: number): Vec => [1 + 2 * t, 3 - t];
      const l2 = (t: number): Vec => [t ** 3 + t, 2 * t ** 3 + 2 * t];
      ok.push([l1, l2].every((l) => [-1, 0, 0.7].every((t) => curvatureAt(l, t) < 1e-6)));
      // E：y = x² 在 x = 0.3 处，曲率中心在曲线上方（凹侧）；曲线向外鼓的是下方 → E 错
      const par = (t: number): Vec => [t, t * t];
      const cen = centerAt(par, 0.3);
      // 说法 E 成立，当且仅当圆心落在鼓出的一侧（下方）
      ok.push(cen[1] < par(0.3)[1]);
    }
    const p2 = ok.flatMap((b, i) => (b ? [i + 1] : []));

    // p3
    const r3 = (t: number): Vec => [10 * t, 10 * Math.sqrt(3) * t - 4.9 * t * t];
    const tTop = bisect((t) => derivative((s) => r3(s)[1], t), 0.5, 3, 80);
    const R3a = 1 / curvatureAt(r3, 0);
    const R3b = 1 / curvatureAt(r3, tTop);

    // p4
    const r4 = (x: number): Vec => [x, Math.log(x)];
    // h 取 1e-2：外推后截断误差约 h⁴，舍入误差约 1e-16/h²，都远小于 1e-6；
    // 极大处很平，直接对 κ 做黄金分割只能把位置定到约 1e-5，所以粗扫后改为对 dκ/dx 二分。
    const kappa4 = (x: number): number => curvatureAt(r4, x, 1e-2);
    let best = 0.05;
    for (let x = 0.05; x <= 5; x += 0.001) if (kappa4(x) > kappa4(best)) best = x;
    const coarse = argMin((x) => -kappa4(x), best - 0.01, best + 0.01);
    const x4 = bisect((x) => derivative(kappa4, x, 1e-3), coarse - 0.005, coarse + 0.005, 80);
    const k4 = kappa4(x4);

    return {
      p1: { type: 'number', value: R1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [R3a, R3b] },
      p4: { type: 'tuple', value: [x4, k4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
