// 独立验算 math.differential-geometry.manifolds 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.manifolds.ts
//
// p1 不套投影公式：在球面上取赤道和赤纬 −23.4° 的点，各和南天极连直线，数值求直线和赤道平面的交点，两个半径相比。
// p2 不靠数自由度的口诀：写出每种状态的一个（过量的）参数化，映到「只由状态决定」的一组数里，数值求雅可比矩阵的秩。
// p3 在直线上取两点求斜率、截距（不写 m、b 的公式），把 (θ, ρ) 平面上的一个小正方形的边界送过去，用鞋带公式量面积，缩小正方形取极限。
// p4 逐项数值判：单射（严格单调）、像是不是开区间（这里 R 上连续单射就有）、各阶导数在分点两侧对不对得上、导数会不会为零。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Vec = number[];

/** 矩阵的秩：带主元的消元，阈值 1e-5。 */
function rank(m: number[][]): number {
  const a = m.map((r) => [...r]);
  let r = 0;
  for (let c = 0; c < a[0].length && r < a.length; c++) {
    let best = r;
    for (let i = r; i < a.length; i++) if (Math.abs(a[i][c]) > Math.abs(a[best][c])) best = i;
    if (Math.abs(a[best][c]) < 1e-5) continue;
    [a[r], a[best]] = [a[best], a[r]];
    for (let i = r + 1; i < a.length; i++) {
      const q = a[i][c] / a[r][c];
      for (let j = c; j < a[0].length; j++) a[i][j] -= q * a[r][j];
    }
    r++;
  }
  return r;
}

/** 中心差分的雅可比矩阵（每行一个自变量）。 */
function jac(f: (p: Vec) => Vec, p: Vec, h = 1e-5): number[][] {
  return p.map((_, i) => {
    const a = f(p.map((x, j) => (j === i ? x + h : x)));
    const b = f(p.map((x, j) => (j === i ? x - h : x)));
    return a.map((x, k) => (x - b[k]) / (2 * h));
  });
}

/** 直线 A + t(B − A) 在 z = 0 处离原点的距离，A 是南天极。 */
function hitEquatorPlane(decDeg: number): number {
  const d = (decDeg * Math.PI) / 180;
  const A = [0, -1];
  const B = [Math.cos(d), Math.sin(d)];
  const t = -A[1] / (B[1] - A[1]);
  return A[0] + t * (B[0] - A[0]);
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.manifolds',
  notes: {
    p1: '南天极 (0,−1) 和 (cos δ, sin δ) 连线交 z = 0；赤纬 −23.4° 和 0° 两个交点的距离之比乘 8.00。',
    p2:
      '(1) 两台的平面坐标，秩 4；(2) 点 (3 个数) 和方向 (3 个数) 共 6 个参数，映到「只由直线决定」的量'
      + '（投影矩阵 vvᵀ/|v|² 和离原点最近的点），秩 4；(3) 球面上的点和单位切向量，各写成 R³ 里的分量，秩 3。',
    p3: '直线上取 x = 0、1 两点求 b、m；(θ, ρ) = (π/6, ρ₀) 旁边长 h 的正方形，边界的像用鞋带公式量面积，h → 0。ρ₀ 取三个值都一样。',
    p4:
      'A：严格增，值域全体，导数 ≥ 1。B：严格增、连续，是卡；二阶导数在 0 两侧是 −2 和 2，不相容。'
      + 'C：0、±1 都到 0，不是单射，连卡也不是。D：严格增、连续，是卡；一阶导数在 0 两侧是 1 和 3，不相容。'
      + 'E：严格增，像是开区间 (−π/2, π/2)，导数处处为正。',
  },
  compute() {
    // ---- p1 ----
    const p1 = (8.0 * hitEquatorPlane(-23.4)) / hitEquatorPlane(0);

    // ---- p2 ----
    const d1 = rank(jac((p) => [...p], [0.3, 1.2, -0.7, 2.1]));
    const lineInv = (p: Vec): Vec => {
      const a = p.slice(0, 3);
      const v = p.slice(3);
      const vv = v.reduce((s, x) => s + x * x, 0);
      const av = a.reduce((s, x, i) => s + x * v[i], 0);
      const foot = a.map((x, i) => x - (av / vv) * v[i]);
      const proj = v.flatMap((x) => v.map((y) => (x * y) / vv));
      return [...foot, ...proj];
    };
    const d2 = rank(jac(lineInv, [0.4, -1.1, 0.9, 1.3, 0.5, -0.8]));
    const flight = ([lat, lon, h]: Vec): Vec => {
      const n = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
      const e = [-Math.sin(lon), Math.cos(lon), 0];
      const no = [-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat)];
      return [...n, ...e.map((x, i) => Math.sin(h) * x + Math.cos(h) * no[i])];
    };
    const d3 = rank(jac(flight, [0.6, 1.9, 0.8]));

    // ---- p3 ----
    const mb = (th: number, rho: number): Vec => {
      const y = (x: number) => (rho - x * Math.cos(th)) / Math.sin(th);
      return [y(1) - y(0), y(0)];
    };
    const ratio = (rho0: number, h: number): number => {
      const th0 = Math.PI / 6;
      const pts: Vec[] = [];
      const n = 200;
      const corner = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let c = 0; c < 4; c++)
        for (let k = 0; k < n; k++) {
          const a = corner[c];
          const b = corner[(c + 1) % 4];
          const u = a[0] + ((b[0] - a[0]) * k) / n;
          const w = a[1] + ((b[1] - a[1]) * k) / n;
          const [m, bb] = mb(th0 + (u * h) / 2, rho0 + (w * h) / 2);
          const [m0, b0] = mb(th0, rho0);
          pts.push([m - m0, bb - b0]);
        }
      let s = 0;
      for (let k = 0; k < pts.length; k++) {
        const [x1, y1] = pts[k];
        const [x2, y2] = pts[(k + 1) % pts.length];
        s += x1 * y2 - x2 * y1;
      }
      return Math.abs(s) / 2 / (h * h);
    };
    const ks = [-2, 0.7, 5].map((r) => ratio(r, 1e-4));
    if (Math.max(...ks) - Math.min(...ks) > 1e-5) throw new Error('p3：面积比和 ρ 有关，题面不够');
    const p3 = Math.round(ks[1] * 1e6) / 1e6;

    // ---- p4 ----
    const fs4: ((x: number) => number)[] = [
      (x) => x + x ** 3,
      (x) => x * Math.abs(x),
      (x) => x ** 3 - x,
      (x) => 2 * x + Math.abs(x),
      (x) => Math.atan(x),
    ];
    const p4 = fs4.flatMap((f, i) => {
      // 单射：密格点上严格增（连续函数，像自动是开区间）
      let inc = true;
      for (let k = -4000; k < 4000; k++) if (!(f((k + 1) / 400) > f(k / 400))) inc = false;
      if (!inc) return [];
      // 一阶、二阶单侧差商在 0 两侧对不对得上（五个式子唯一可能的分点是 0）
      const h = 1e-3;
      const d1R = (-3 * f(0) + 4 * f(h) - f(2 * h)) / (2 * h);
      const d1L = (3 * f(0) - 4 * f(-h) + f(-2 * h)) / (2 * h);
      const d2R = (2 * f(0) - 5 * f(h) + 4 * f(2 * h) - f(3 * h)) / (h * h);
      const d2L = (2 * f(0) - 5 * f(-h) + 4 * f(-2 * h) - f(-3 * h)) / (h * h);
      const smooth = Math.abs(d1R - d1L) < 1e-2 && Math.abs(d2R - d2L) < 0.1;
      // 导数处处不为零，反函数才光滑
      let minD = Infinity;
      for (let k = -4000; k <= 4000; k++) {
        const x = k / 400;
        minD = Math.min(minD, (f(x + 1e-5) - f(x - 1e-5)) / 2e-5);
      }
      return smooth && minD > 1e-3 ? [i + 1] : [];
    });

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: [d1, d2, d3] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
