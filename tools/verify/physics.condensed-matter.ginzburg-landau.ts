// 独立验算 physics.condensed-matter.ginzburg-landau 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：单条涡旋由金兹堡-朗道方程的径向形式直接数值求解，在解上逐条判选项；整片的膜一小格一小格地攒磁通量、攒够一份记一条，膜条由「正方形里正好一份」二分；
// 格子的求和由最低朗道能级的波函数在一格里直接求平均来对照；磁化曲线下的面积一小段一小段加，再反求掉到几成。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.ginzburg-landau.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 解三对角方程 lo·x[i−1] + di·x[i] + up·x[i+1] = rhs。 */
function tridiagonal(lo: number[], di: number[], up: number[], rhs: number[]): number[] {
  const n = di.length;
  const c = new Array<number>(n).fill(0);
  const d = new Array<number>(n).fill(0);
  for (let i = 0; i < n; i++) {
    const m = di[i] - (i > 0 ? lo[i] * c[i - 1] : 0);
    c[i] = up[i] / m;
    d[i] = (rhs[i] - (i > 0 ? lo[i] * d[i - 1] : 0)) / m;
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) x[i] = d[i] - (i < n - 1 ? c[i] * x[i + 1] : 0);
  return x;
}

interface Vortex {
  r: number[];
  /** |ψ|/ψ₀ */
  f: number[];
  /** 1 减去圈里的磁通量占一份的几成；流动的速度正比于 p/r */
  p: number[];
  /** 磁场，以 ħ/(2eξ²) 为单位，取在两个格点中间 */
  b: number[];
}

/**
 * 相位绕一圈转一整圈的直涡旋，长度以 ξ 为单位，格点在 [rMin, rMax] 上按对数排。
 *   (r f′)′ / r − (p/r)² f + f − f³ = 0，  κ² r (p′/r)′ = f² p。
 * rigid 为真时硬规定 f = 1，只解第二条。两条轮流解，第一条每次走一步牛顿法。
 */
function vortex(kappa: number, rigid = false, rMin = 1e-3, rMax = 15 * kappa, n = 2400): Vortex {
  const h = Math.log(rMax / rMin) / (n - 1);
  const r = Array.from({ length: n }, (_, i) => rMin * Math.exp(i * h));
  let f = r.map((x) => (rigid ? 1 : Math.tanh(x / 1.5)));
  let p = r.map((x) => Math.exp(-x / kappa));
  for (let sweep = 0; sweep < 400; sweep++) {
    // s = ln r：p″ − 2p′ = (r/κ)² f² p；p(rMin) = 1，p(rMax) = 0
    const lo = r.map((_, i) => (i === 0 || i === n - 1 ? 0 : 1 / h ** 2 + 1 / h));
    const up = r.map((_, i) => (i === 0 || i === n - 1 ? 0 : 1 / h ** 2 - 1 / h));
    const di = r.map((x, i) => (i === 0 || i === n - 1 ? 1 : -2 / h ** 2 - (x * f[i] / kappa) ** 2));
    p = tridiagonal(lo, di, up, r.map((_, i) => (i === 0 ? 1 : 0)));
    if (rigid) break;
    // f″ − p² f + r² (f − f³) = 0；里头 f 正比于 r，外头 f = 1
    const res = r.map((x, i) => {
      if (i === 0) return f[0] - f[1] * Math.exp(-h);
      if (i === n - 1) return f[i] - 1;
      return (f[i + 1] - 2 * f[i] + f[i - 1]) / h ** 2 - p[i] ** 2 * f[i] + x ** 2 * (f[i] - f[i] ** 3);
    });
    const step = tridiagonal(
      r.map((_, i) => (i === 0 || i === n - 1 ? 0 : 1 / h ** 2)),
      r.map((x, i) => (i === 0 || i === n - 1 ? 1 : -2 / h ** 2 - p[i] ** 2 + x ** 2 * (1 - 3 * f[i] ** 2))),
      r.map((_, i) => (i === 0 ? -Math.exp(-h) : i === n - 1 ? 0 : 1 / h ** 2)),
      res.map((x) => -x),
    );
    f = f.map((x, i) => Math.min(1, Math.max(0, x + step[i])));
    if (Math.max(...step.map(Math.abs)) < 1e-11) break;
  }
  const b = r.slice(1).map((x, i) => (-2 * (p[i + 1] - p[i])) / (x ** 2 - r[i] ** 2));
  return { r, f, p, b };
}

/**
 * 最低朗道能级里的一种格子：每隔 k 一条高斯，系数轮流是 1、c（长度以磁长度为单位，每条涡旋分到 2π）。
 * 返回 |ψ|⁴ 的平均除以 |ψ|² 平均的平方。
 */
function latticeRatio(k: number, c: { re: number; im: number }, n = 160): number {
  const width = 2 * k;
  const height = (2 * Math.PI) / k;
  let two = 0;
  let four = 0;
  for (let i = 0; i < n; i++) {
    const x = (width * (i + 0.5)) / n;
    for (let j = 0; j < n; j++) {
      const y = (height * (j + 0.5)) / n;
      let re = 0;
      let im = 0;
      for (let m = -8; m <= 10; m++) {
        const g = Math.exp(-((x - m * k) ** 2) / 2);
        const odd = Math.abs(m) % 2 === 1;
        const cr = odd ? c.re : 1;
        const ci = odd ? c.im : 0;
        const cos = Math.cos(m * k * y);
        const sin = Math.sin(m * k * y);
        re += g * (cr * cos - ci * sin);
        im += g * (cr * sin + ci * cos);
      }
      const s = re ** 2 + im ** 2;
      two += s;
      four += s ** 2;
    }
  }
  return four / n ** 2 / (two / n ** 2) ** 2;
}

/** 棒在外磁场 B 下每单位体积省下的能量（以高斯² 为单位，省去 1/μ₀）：把磁矩对外磁场一小段一小段加起来。 */
function area(moment: (B: number) => number, breaks: number[], n = 20_000): number {
  let sum = 0;
  for (let k = 0; k + 1 < breaks.length; k++) {
    const h = (breaks[k + 1] - breaks[k]) / n;
    for (let i = 0; i < n; i++) sum += moment(breaks[k] + (i + 0.5) * h) * h;
  }
  return sum;
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.ginzburg-landau',
  notes: {
    p1: 'κ = 30 的单条涡旋由径向的两条方程数值求解，看电流、速度、磁场往中心怎样变；再硬规定 |ψ| 不变，格点往里伸，看中心的磁场停不停',
    p2: '整片：一小格一小格地加磁通量，每攒够一份记一条，零头照比例算；条：正方形里的磁通量减去一份，对宽度二分',
    p3: '两个求和直接加；另由最低朗道能级的波函数在一格里求 |ψ|⁴ 与 |ψ|² 的平均，得同样两个数；磁矩之比用波函数那一路的平均再算一次',
    p4: '磁矩对外磁场一小段一小段加，先反求垮掉的磁场换成能量之比，再二分掉到几成时面积和纯铅相等',
  },

  compute() {
    // ---------- p1 ----------
    const kappa = 30;
    const v = vortex(kappa);
    const at = (x: number) => v.r.findIndex((r) => r >= x);
    const speed = (i: number) => v.p[i] / v.r[i];
    const current = (i: number) => v.f[i] ** 2 * speed(i);
    const currents = v.r.map((_, i) => current(i));
    const peak = v.r[currents.indexOf(Math.max(...currents))];
    check(peak > 0.3 && peak < 3, 'p1：电流最大处离中心约一个 ξ');
    const A = current(at(0.01)) > current(at(0.1)) && current(at(0.1)) > current(at(1));
    const centre = v.b[1];
    const B = Math.abs(centre) < 1e-3 * Math.max(...v.b.map(Math.abs));
    agree(centre / Math.max(...v.b), 1, 'p1：中心的磁场就是最强的', 1e-3);
    const C = Math.abs((speed(at(0.002)) * v.r[at(0.002)]) / (speed(at(0.2)) * v.r[at(0.2)]) - 1) < 0.01;
    // 格点往里伸十倍、一百倍，中心的磁场每次添一样多，就是没有上限
    const [c1, c2, c3] = [1e-2, 1e-3, 1e-4].map((rMin) => vortex(kappa, true, rMin, 15 * kappa, 4000).b[1]);
    const D = c2 - c1 > 1e-3 && Math.abs((c3 - c2) / (c2 - c1) - 1) < 0.02;
    const [s1, s2] = [1e-2, 1e-3].map((rMin) => vortex(kappa, false, rMin).b[1]);
    agree(s1, s2, 'p1：|ψ| 能变时，中心的磁场停得住', 1e-2);
    // 每单位体积里流动的动能，正比于 |ψ|² v²：越靠近中心，它停在一个有限的数上
    const kinetic = (i: number) => (v.f[i] * speed(i)) ** 2;
    const [k1, k2, k3] = [0.2, 0.02, 0.002].map((x) => kinetic(at(x)));
    agree(k3, k2, 'p1：流动的动能在中心停得住', 1e-2);
    const E = k3 > 2 * k2 && k2 > 2 * k1;
    const p1 = chosen([A, B, C, D, E]);

    // ---------- p2 ----------
    const quantum = 2.07e-15;
    // 1 nT，1 厘米见方：分成 1000 × 1000 格，攒够一份就记一条
    const cell = 1e-9 * (0.01 / 1000) ** 2;
    let count = 0;
    let left = 0;
    for (let i = 0; i < 1_000_000; i++) {
      left += cell;
      if (left >= quantum) {
        left -= quantum;
        count += 1;
      }
    }
    const vortices = count + left / quantum;
    const width = bisectN((w) => 50e-6 * (w * 1e-6) ** 2 - quantum, 1e-3, 1e4, 100);

    // ---------- p3 ----------
    let square = 0;
    let triangle = 0;
    for (let m = -12; m <= 12; m++) {
      for (let n = -12; n <= 12; n++) {
        square += Math.exp(-Math.PI * (m * m + n * n));
        triangle += Math.exp(((-2 * Math.PI) / Math.sqrt(3)) * (m * m + m * n + n * n));
      }
    }
    const squareWave = latticeRatio(Math.sqrt(2 * Math.PI), { re: 1, im: 0 });
    const triangleWave = latticeRatio(Math.sqrt(Math.sqrt(3) * Math.PI), { re: 0, im: 1 });
    agree(squareWave, square, 'p3：方格子和波函数直接求平均一致', 1e-6);
    agree(triangleWave, triangle, 'p3：三角格子和波函数直接求平均一致', 1e-6);
    // 磁矩和 b 成反比，大的比小的，就是大的 b 比小的 b
    const moments = Math.max(square, triangle) / Math.min(square, triangle);
    agree(squareWave / triangleWave, moments, 'p3：磁矩之比两种算法一致', 1e-6);
    check(Math.abs(1.1595 - triangle) > 5e-5, 'p3：只加一圈的 1.1595 落在容差外');

    // ---------- p4 ----------
    const [first, last, lead] = [360, 3480, 770];
    const pure = area((B) => B, [0, lead]);
    const ratio = area((B) => B, [0, last]) / pure;
    const kept = bisectN((x) => area((B) => (B < first ? B : (x * first * (last - B)) / (last - first)), [0, first, last], 2000) - pure, 0, 1);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [vortices, width] },
      p3: { type: 'tuple', value: [square, triangle, moments] },
      p4: { type: 'tuple', value: [ratio, kept * 100] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
