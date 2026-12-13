// 独立验算 math.differential-geometry.second-fundamental-form 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.second-fundamental-form.ts
//
// 不套讲解的 κn = II/I：法曲率一律按定义 κn = r''(s)·n 算，曲线先数值地改成以弧长为参数，
// 再用二阶中心差分求 r''(s)。法向量按题面写的那一侧取。
// p1 按定义 L = r_xx·n、M = r_xy·n、N = r_yy·n，二阶偏导数用中心差分，n 取朝上（第三分量为正）。
// p2 北纬 60° 的纬线圈按弧长写成三维曲线，中心差分求 r''(s)；曲率 = |r''|，
//    切平面里的部分 = r'' 减去沿 n（朝外 = 位置向量方向）的投影后的长度。R 取 1。
// p3 在参数平面上走一条带弯的曲线 (2 + t a + 0.3t², 1 + t b − 0.7t²)，起步方向是 w 的坐标 (a, b)，
//    数值地改成弧长参数后算 r''(s)·n；再换一组弯法核对结果不变（法曲率只看切方向）。
// p4 在 (2,0,0) 处的切平面里取和竖直方向成 β 的方向 d = (0, sin β, cos β)，把直线 p + t d 沿水平径向
//    推到曲面上得到曲面上的曲线，按弧长算 κn(β)，n 取朝外（∇f 方向）；在 (0°, 90°) 上二分找 κn = 0。
//    另外核对求得的方向上那条直线整条落在曲面上（单叶双曲面的直母线），只作旁证，不参与求答案。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, cross, dot, norm, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));

/** 曲线 γ 在 t = 0 处，按弧长 s 参数化以后的 r''(s)。 */
function accelerationByArcLength(gamma: (t: number) => Vec, hs = 2e-3): Vec {
  const speed = (t: number): number => {
    const h = 1e-6;
    return norm(scale(sub(gamma(t + h), gamma(t - h)), 1 / (2 * h)));
  };
  // s(t) = ∫_0^t |γ'|，用 20 段的辛普森法
  const arc = (t: number): number => {
    const n = 20;
    const dt = t / n;
    let sum = speed(0) + speed(t);
    for (let k = 1; k < n; k++) sum += (k % 2 === 1 ? 4 : 2) * speed(k * dt);
    return (sum * dt) / 3;
  };
  const tOf = (s: number): number => bisect((t) => arc(t) - s, s > 0 ? 0 : -1, s > 0 ? 1 : 0);
  const plus = gamma(tOf(hs));
  const minus = gamma(tOf(-hs));
  const mid = gamma(0);
  return scale(sub(sub(plus, mid), sub(mid, minus)), 1 / (hs * hs));
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.second-fundamental-form',
  notes: {
    p1: 'r = (x, y, 2x² − 3xy + y²) 在原点中心差分求二阶偏导数，n = (0,0,1) 朝上；(L, M, N) = (4, −3, 2)。',
    p2:
      "纬线圈半径 R cos60° = R/2，按弧长写成三维曲线差分；曲率 2/R，r'' 沿 n 的部分 −1/R，切平面里的部分长 √3/R。"
      + '题面（复核时）要求写小数保留四位：1.7321 相对 √3 偏 4.9e-5，相邻的 1.7320、1.7322 偏 5.1e-5、1.5e-4。',
    p3:
      "r = (x, y, x²/2 + y²)，n 朝上；曲面上两种带弯的曲线、起步方向分别是 (1,1)、(1,−1)，弧长参数下 r''·n 分别是 1/18、1/2，"
      + '两种弯法差 < 1e-5。题面许写四位小数：0.0556 相对 1/18 偏 8.0e-4，0.5000 不偏。',
    p4:
      '切平面里和竖直成 β 的方向，曲面上的曲线按弧长算 κn(β)，n 朝外；二分得 β = arctan(1/3) = 18.4349°；'
      + '那个方向的直线 (2, 2t, 6t) 整条落在曲面上（旁证）。保留两位小数 18.43，相对偏差 2.7e-4。',
  },
  compute() {
    // ---- p1 ----
    const z1 = (x: number, y: number): number => 2 * x * x - 3 * x * y + y * y;
    const r1 = (x: number, y: number): Vec => [x, y, z1(x, y)];
    const h = 1e-4;
    const rxx = scale(sub(sub(r1(h, 0), r1(0, 0)), sub(r1(0, 0), r1(-h, 0))), 1 / (h * h));
    const ryy = scale(sub(sub(r1(0, h), r1(0, 0)), sub(r1(0, 0), r1(0, -h))), 1 / (h * h));
    const rxy = scale(sub(sub(r1(h, h), r1(h, -h)), sub(r1(-h, h), r1(-h, -h))), 1 / (4 * h * h));
    const rx = scale(sub(r1(h, 0), r1(-h, 0)), 1 / (2 * h));
    const ry = scale(sub(r1(0, h), r1(0, -h)), 1 / (2 * h));
    let n1 = unit(cross(rx, ry));
    if (n1[2] < 0) n1 = scale(n1, -1);
    const p1 = [dot(rxx, n1), dot(rxy, n1), dot(ryy, n1)].map((c) => {
      if (Math.abs(c - Math.round(c)) > 1e-4) throw new Error(`p1 系数不是整数：${c}`);
      return Math.round(c);
    });

    // ---- p2 ----
    const R = 1;
    const lat = 60 * deg;
    const rho = R * Math.cos(lat);
    const z0 = R * Math.sin(lat);
    const circle = (s: number): Vec => [rho * Math.cos(s / rho), rho * Math.sin(s / rho), z0];
    const hs = 1e-4;
    const acc = scale(sub(sub(circle(hs), circle(0)), sub(circle(0), circle(-hs))), 1 / (hs * hs));
    const nOut = unit(circle(0)); // 朝外：沿位置向量
    const normalPart = dot(acc, nOut);
    const tangential = norm(sub(acc, scale(nOut, normalPart)));
    const p2 = [norm(acc), tangential];

    // ---- p3 ----
    const r3 = (x: number, y: number): Vec => [x, y, (x * x) / 2 + y * y];
    const n3 = (() => {
      const e = 1e-6;
      const rx3 = scale(sub(r3(2 + e, 1), r3(2 - e, 1)), 1 / (2 * e));
      const ry3 = scale(sub(r3(2, 1 + e), r3(2, 1 - e)), 1 / (2 * e));
      const n = unit(cross(rx3, ry3));
      return n[2] < 0 ? scale(n, -1) : n;
    })();
    const kn3 = (a: number, b: number, c1: number, c2: number): number =>
      dot(accelerationByArcLength((t) => r3(2 + a * t + c1 * t * t, 1 + b * t + c2 * t * t)), n3);
    const k1 = kn3(1, 1, 0.3, -0.7);
    const k2 = kn3(1, -1, 0.3, -0.7);
    if (Math.abs(kn3(1, 1, -1.1, 0.4) - k1) > 1e-5 || Math.abs(kn3(1, -1, -1.1, 0.4) - k2) > 1e-5) {
      throw new Error('p3 换一种弯法，法曲率变了');
    }

    // ---- p4 ----
    const f4 = (p: Vec): number => p[0] * p[0] + p[1] * p[1] - (p[2] * p[2]) / 9;
    const p0: Vec = [2, 0, 0];
    if (Math.abs(f4(p0) - 4) > 1e-12) throw new Error('p4 的点不在曲面上');
    const n4 = unit([2 * p0[0], 2 * p0[1], (-2 * p0[2]) / 9]); // ∇f，朝外
    const onSurface = (beta: number) => (t: number): Vec => {
      const y = t * Math.sin(beta);
      const z = t * Math.cos(beta);
      // 水平方向径向伸缩到 x² + y² = 4 + z²/9
      const lam = Math.sqrt((4 + (z * z) / 9) / (4 + y * y));
      return [2 * lam, y * lam, z];
    };
    const kn4 = (beta: number): number => dot(accelerationByArcLength(onSurface(beta)), n4);
    // κn 在 β = 0（竖直）处为正，在 β = 90°（水平，沿最细一圈）处为负
    if (!(kn4(1e-3) > 0 && kn4(89.999 * deg) < 0)) throw new Error('p4 端点处的符号不对');
    const beta = bisect(kn4, 1e-3, 89.999 * deg, 80);
    const dir: Vec = [0, Math.sin(beta), Math.cos(beta)];
    for (const t of [-3, -1, 0.5, 2, 5]) {
      const q = [p0[0] + t * dir[0], p0[1] + t * dir[1], p0[2] + t * dir[2]];
      if (Math.abs(f4(q) - 4) > 1e-4) throw new Error(`p4 求出的方向上的直线不在曲面上：t=${t}`);
    }
    const p4 = beta / deg;

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: [k1, k2] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
