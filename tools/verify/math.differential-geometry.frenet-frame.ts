// 独立验算 math.differential-geometry.frenet-frame 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.frenet-frame.ts
// 不用讲解里的 (r'×r'')·r'''/|r'×r''|² 和例 1 的 b/(a²+b²)，免得和被审的推导犯同一个错：
// 副法向量取「过曲线上三个邻近点的平面」的单位法向量（(b−a)×(c−b) 的方向，即 T×N，取极限、配理查森外推）；
// 主法向量取二阶差分 r(t+h) − 2r(t) + r(t−h) 去掉切向分量后的方向（指向弯的一侧）；
// 挠率照定义 B'(s) = −τN：τ = −(B(t+δ) − B(t−δ))·N / （t−δ 到 t+δ 的弧长），弧长用细分折线求和，再对 δ 做理查森外推。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, type Vec } from './math.vector-calculus._vc.ts';

type Curve = (t: number) => Vec;

const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const add = (a: Vec, b: Vec): Vec => a.map((x, i) => x + b[i]);
const scale = (a: Vec, k: number): Vec => a.map((x) => x * k);
const dot = (a: Vec, b: Vec): number => a.reduce((s, x, i) => s + x * b[i], 0);
const norm = (a: Vec): number => Math.sqrt(dot(a, a));
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 单位切向量：对称差 r(t+h) − r(t−h) 的方向，两档 h 外推。 */
function tangent(r: Curve, t: number, h = 1e-3): Vec {
  const d = (k: number): Vec => sub(r(t + h / k), r(t - h / k));
  return unit(sub(scale(unit(d(2)), 4), unit(d(1))));
}

/** 误差是步长的偶次幂时的三档理查森外推：g(1)、g(2)、g(4) 分别用步长 h、h/2、h/4。 */
function richardson3(g: (k: number) => Vec): Vec {
  const [g1, g2, g4] = [g(1), g(2), g(4)];
  const r1 = sub(scale(g2, 4 / 3), scale(g1, 1 / 3));
  const r2 = sub(scale(g4, 4 / 3), scale(g2, 1 / 3));
  return sub(scale(r2, 16 / 15), scale(r1, 1 / 15));
}

/** 副法向量：过 r(t−h)、r(t)、r(t+h) 的平面的单位法向量，取 (b−a)×(c−b) 的方向；三档 h 外推。 */
function binormal(r: Curve, t: number, h = 2e-2): Vec {
  const n = (k: number): Vec => {
    const a = r(t - h / k);
    const b = r(t);
    const c = r(t + h / k);
    return unit(cross(sub(b, a), sub(c, b)));
  };
  return unit(richardson3(n));
}

/** 主法向量：二阶差商去掉切向分量，指向弯的一侧；两档 h 外推。 */
function normal(r: Curve, t: number, h = 1e-2): Vec {
  const T = tangent(r, t);
  const second = (k: number): Vec => scale(add(sub(r(t + h / k), scale(r(t), 2)), r(t - h / k)), (k / h) ** 2);
  const acc = sub(scale(second(2), 4 / 3), scale(second(1), 1 / 3));
  return unit(sub(acc, scale(T, dot(acc, T))));
}

/** t0 到 t1 的弧长：细分折线求和，两档外推。 */
function arcLength(r: Curve, t0: number, t1: number, n = 400): number {
  const poly = (m: number): number => {
    let s = 0;
    let prev = r(t0);
    for (let k = 1; k <= m; k++) {
      const p = r(t0 + ((t1 - t0) * k) / m);
      s += norm(sub(p, prev));
      prev = p;
    }
    return s;
  };
  return (4 * poly(2 * n) - poly(n)) / 3;
}

/** 挠率：照定义 B'(s) = −τN，对 δ 做三档理查森外推。 */
function torsion(r: Curve, t: number, delta = 2e-2): number {
  const N = normal(r, t);
  const est = (k: number): Vec => {
    const d = delta / k;
    return [-dot(sub(binormal(r, t + d), binormal(r, t - d)), N) / arcLength(r, t - d, t + d)];
  };
  return richardson3(est)[0];
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.frenet-frame',
  notes: {
    p1: '在两条曲线上核：半径 1、每圈升 2 的右手螺旋线（扶手）在 t = 0.7 处，(t, t², t³) 在 t = 0.5 处。反向就是 r̃(u) = r(−u)，在同一点（u = −t）上用同样的数值方法求 T、N、B、τ 和密切平面（过三个邻近点的平面）的法向，逐条和原方向比。',
    p2: '曲线 (t, t², t³) 在 t = 0 处，照定义数值求挠率（三点平面的法向作 B，求它对弧长的变化率在 −N 上的分量），取最近的整数，并核对和整数差不到 1e-6。',
    p3: '中线 (cos t, sin t, P t / 2π)，P 是螺距；照定义数值求挠率 τ(P)。在 P ∈ [0.5, 30] 上粗扫最大处，再对数值导数 dτ/dP（五点差分）二分；最大挠率取那一点的 τ。没用例 1 的公式。',
    p4: '曲线 (eᵗ cos t, eᵗ sin t, eᵗ) 在 t = ln 2 处照定义数值求挠率；另核这条曲线确在圆锥面 z = √(x² + y²) 上。',
  },
  compute() {
    // p1：五个说法逐条核
    const helix: Curve = (t) => [Math.cos(t), Math.sin(t), (2 * t) / (2 * Math.PI)];
    const cubic: Curve = (t) => [t, t * t, t ** 3];
    const tests: [Curve, number][] = [
      [helix, 0.7],
      [cubic, 0.5],
    ];
    const same = (a: Vec, b: Vec): boolean => norm(sub(a, b)) < 1e-5;
    const flips = (a: Vec, b: Vec): boolean => norm(add(a, b)) < 1e-5;
    const claims = [true, true, true, true, true];
    for (const [r, t] of tests) {
      const rev: Curve = (u) => r(-u);
      const u = -t;
      // A：N 变成 −N
      if (!flips(normal(rev, u), normal(r, t))) claims[0] = false;
      // B：T 变成 −T
      if (!flips(tangent(rev, u), tangent(r, t))) claims[1] = false;
      // C：τ 变成 −τ（原来的 τ 不为零，才分得开）
      const tau = torsion(r, t);
      const tauRev = torsion(rev, u);
      if (Math.abs(tau) < 1e-3 || Math.abs(tauRev + tau) > 1e-5) claims[2] = false;
      // D：密切平面不变（过同一点，法向平行）
      if (norm(cross(binormal(rev, u), binormal(r, t))) > 1e-5) claims[3] = false;
      // E：B 变成 −B
      if (!flips(binormal(rev, u), binormal(r, t))) claims[4] = false;
      // 反过来核一遍：不变的那几个确实不变（免得因为数值差而误判成「不翻转」）
      if (claims[0] === false && !same(normal(rev, u), normal(r, t))) throw new Error('p1：N 既不翻转也不相等');
      if (claims[2] === false && Math.abs(tauRev - tau) > 1e-5) throw new Error(`p1：τ 既不变号也不相等（${tau}、${tauRev}）`);
    }
    const p1 = claims.flatMap((b, i) => (b ? [i + 1] : []));

    // p2
    const tau2 = torsion(cubic, 0);
    const p2v = Math.round(tau2);
    if (Math.abs(tau2 - p2v) > 1e-6) throw new Error(`p2：数值挠率 ${tau2} 不是整数`);

    // p3
    const tauOfPitch = (P: number): number => torsion((t) => [Math.cos(t), Math.sin(t), (P * t) / (2 * Math.PI)], 0.3);
    let best = 0.5;
    let bestVal = tauOfPitch(best);
    for (let P = 0.5; P <= 30; P += 0.05) {
      const v = tauOfPitch(P);
      if (v > bestVal) {
        best = P;
        bestVal = v;
      }
    }
    // 极大处很平：导数用四阶的五点差分，免得二阶差分的截断误差把位置推偏 1e-6 量级。
    const d5 = (P: number, h = 2e-2): number =>
      (-tauOfPitch(P + 2 * h) + 8 * tauOfPitch(P + h) - 8 * tauOfPitch(P - h) + tauOfPitch(P - 2 * h)) / (12 * h);
    const P3 = bisect((P) => d5(P), best - 0.1, best + 0.1, 60);
    const tau3 = tauOfPitch(P3);

    // p4
    const r4: Curve = (t) => [Math.exp(t) * Math.cos(t), Math.exp(t) * Math.sin(t), Math.exp(t)];
    for (const t of [-1, 0, 0.693, 2]) {
      const [x, y, z] = r4(t);
      if (Math.abs(z - Math.hypot(x, y)) > 1e-12 * z) throw new Error('p4：曲线不在圆锥面上');
    }
    const tau4 = torsion(r4, Math.log(2));

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2v },
      p3: { type: 'tuple', value: [P3, tau3] },
      p4: { type: 'number', value: tau4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
