// 独立验算 math.pde.laplace-separation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.laplace-separation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { circleMean, integrate, laplacian, poissonDisc } from './math.complex-analysis._complex.ts';
import { simpson, solveLinear } from './math.ode._numeric.ts';

type F2 = (x: number, y: number) => number;

function check(ok: boolean, message: string): void {
  if (!ok) throw new Error(message);
}

/** z^k 的实部、虚部（k 可以是负整数），逐次复数相乘算出，是平面上（k < 0 时去掉原点）的调和函数。 */
function zPower(k: number, x: number, y: number): [number, number] {
  const m = Math.abs(k);
  let re = 1;
  let im = 0;
  for (let j = 0; j < m; j++) [re, im] = [re * x - im * y, re * y + im * x];
  if (k >= 0) return [re, im];
  const n = re * re + im * im;
  return [re / n, -im / n];
}

/**
 * 用给定的一组调和函数拟合边界值：在边界的取样点上解最小二乘（法方程），返回拟合出的调和函数和细取样上的最大边界误差。
 * 各基函数都严格调和，由极值原理，区域里的误差不超过边界误差，所以这个数就是误差的界。
 */
function harmonicFit(basis: F2[], fit: [number, number, number][], test: [number, number, number][]): { u: F2; boundaryError: number } {
  const rows = fit.map(([x, y]) => basis.map((b) => b(x, y)));
  const A = basis.map((_, i) => basis.map((__, j) => rows.reduce((s, r) => s + r[i] * r[j], 0)));
  const rhs = basis.map((_, i) => rows.reduce((s, r, k) => s + r[i] * fit[k][2], 0));
  const c = solveLinear(A, rhs);
  const u: F2 = (x, y) => basis.reduce((s, b, i) => s + c[i] * b(x, y), 0);
  const boundaryError = Math.max(...test.map(([x, y, g]) => Math.abs(u(x, y) - g)));
  return { u, boundaryError };
}

/** 圆周 |z| = a 上的取样点（角度错开 shift），第三个数是边界值。 */
function circlePoints(a: number, g: (theta: number) => number, n: number, shift = 0): [number, number, number][] {
  return Array.from({ length: n }, (_, k) => {
    const th = (2 * Math.PI * (k + shift)) / n;
    return [a * Math.cos(th), a * Math.sin(th), g(th)] as [number, number, number];
  });
}

/**
 * 矩形 [0, A] × [0, B] 上 u_xx + u_yy = 0 的五点差分（Nx × Ny 格），逐次超松弛迭代到每步最大变化 < 1e-13。
 * 左右两边：'neumann' 用虚格点 u_{−1} = u_1（u_x = 0），'periodic' 首尾相接（x = A 和 x = 0 是同一条边）。
 * 上下两边给定值 bottom(x)、top(x)。返回格点值。
 */
function rectangleFD(A: number, B: number, side: 'neumann' | 'periodic', bottom: (x: number) => number, top: (x: number) => number, Nx: number, Ny: number): number[][] {
  const hx = A / Nx;
  const hy = B / Ny;
  const cx = 1 / (hx * hx);
  const cy = 1 / (hy * hy);
  const last = side === 'periodic' ? Nx - 1 : Nx;
  const u = Array.from({ length: Nx + 1 }, (_, i) =>
    Array.from({ length: Ny + 1 }, (_, j) => (j === 0 ? bottom(i * hx) : j === Ny ? top(i * hx) : 0)),
  );
  const rho = (Math.cos(Math.PI / Nx) * cx + Math.cos(Math.PI / Ny) * cy) / (cx + cy);
  const omega = 2 / (1 + Math.sqrt(1 - rho * rho));
  for (let sweep = 0; sweep < 200_000; sweep++) {
    let change = 0;
    for (let i = 0; i <= last; i++) {
      const left = side === 'periodic' ? u[(i - 1 + Nx) % Nx] : i === 0 ? u[1] : u[i - 1];
      const right = side === 'periodic' ? u[(i + 1) % Nx] : i === Nx ? u[Nx - 1] : u[i + 1];
      for (let j = 1; j < Ny; j++) {
        const gs = (cx * (left[j] + right[j]) + cy * (u[i][j - 1] + u[i][j + 1])) / (2 * cx + 2 * cy);
        const d = omega * (gs - u[i][j]);
        u[i][j] += d;
        change = Math.max(change, Math.abs(d));
      }
    }
    if (change < 1e-13) return u;
  }
  throw new Error('超松弛迭代没有收敛');
}

/**
 * 圆盘 x² + y² < a² 上的五点差分：正方形格子（步长 a/N），伸到圆外的一臂改成到圆周的距离（Shortley–Weller，二阶精度）。
 * 点 at 不必是格点，那里的值由旁边 5 × 5 个格点的四次拉格朗日插值给出。
 */
function discFD(a: number, g: (theta: number) => number, N: number, at: [number, number]): number {
  const h = a / N;
  const key = (i: number, j: number): number => (i + N) * (2 * N + 1) + (j + N);
  const inside = (i: number, j: number): boolean => (i * i + j * j) * h * h < a * a - 1e-12;
  const u = new Map<number, number>();
  const cells: { i: number; j: number; w: [number, number][]; b: number; diag: number }[] = [];
  for (let i = -N; i <= N; i++)
    for (let j = -N; j <= N; j++) {
      if (!inside(i, j)) continue;
      u.set(key(i, j), 0);
      const x = i * h;
      const y = j * h;
      // 四个方向的臂长；臂端在圆上时用边界值
      const arms = ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [number, number][]).map(([di, dj]) => {
        if (inside(i + di, j + dj)) return { len: h, value: null as number | null, k: key(i + di, j + dj) };
        const len = di !== 0 ? Math.sqrt(a * a - y * y) - di * x : Math.sqrt(a * a - x * x) - dj * y;
        const px = x + di * len;
        const py = y + dj * len;
        return { len, value: g(Math.atan2(py, px)), k: -1 };
      });
      const w: [number, number][] = [];
      let b = 0;
      let diag = 0;
      for (const [p, q] of [[0, 1], [2, 3]]) {
        const s = arms[p].len + arms[q].len;
        diag += 2 / (arms[p].len * arms[q].len);
        for (const r of [p, q]) {
          const c = 2 / (arms[r].len * s);
          const v = arms[r].value;
          if (v === null) w.push([arms[r].k, c]);
          else b += c * v;
        }
      }
      cells.push({ i, j, w, b, diag });
    }
  const omega = 2 / (1 + Math.sin(Math.PI / (2 * N)));
  for (let sweep = 0; sweep < 200_000; sweep++) {
    let change = 0;
    for (const c of cells) {
      const k = key(c.i, c.j);
      const old = u.get(k) as number;
      let s = c.b;
      for (const [kk, cc] of c.w) s += cc * (u.get(kk) as number);
      const d = omega * (s / c.diag - old);
      u.set(k, old + d);
      change = Math.max(change, Math.abs(d));
    }
    if (change < 1e-13) break;
    if (sweep === 199_999) throw new Error('圆盘差分没有收敛');
  }
  // 目标点旁边 5 × 5 个格点上的二维四次拉格朗日插值
  const [X, Y] = at;
  const i0 = Math.round(X / h);
  const j0 = Math.round(Y / h);
  const lagrange = (t: number, m: number): number => {
    let v = 1;
    for (let q = -2; q <= 2; q++) if (q !== m) v *= (t - q) / (m - q);
    return v;
  };
  let value = 0;
  for (let di = -2; di <= 2; di++)
    for (let dj = -2; dj <= 2; dj++) value += lagrange(X / h - i0, di) * lagrange(Y / h - j0, dj) * (u.get(key(i0 + di, j0 + dj)) as number);
  return value;
}

/** 步长减半外推（差分误差是步长的平方量级）。 */
const extrapolate2 = (coarse: number, fine: number): number => fine + (fine - coarse) / 3;

export const verification: Verification = {
  lesson: 'math.pde.laplace-separation',
  notes: {
    p1:
      '用调和多项式 Re zᵏ、Im zᵏ（k ≤ 8，逐次复数相乘算出）在圆周 |z| = 2 的 64 个点上最小二乘拟合边界值，' +
      '在另外 2000 个点上核对边界误差 < 1e-11（由极值原理，这就是圆盘里的误差界），取 z = e^{iπ/4} 处的值；' +
      '再和泊松积分（双指数求积）比到 1e-9，和圆盘上的 Shortley–Weller 五点差分（步长 1/20、1/40 外推）比到 1e-4。',
    p2:
      'A：取 g = cos θ + cos 2θ、e^{cos θ}、三角波加一个尖峰三组边界值，圆心的值用泊松积分算（和边界平均核对），和边界最大最小值的平均相差 > 0.05，有反例就判错。' +
      'B：在割线（θ = 0 和 θ = 2π）上的点 (0.5, 0) 处查：函数值两侧接得上（都趋于 0），∂u/∂y 两侧却一正一负（跳跃），以它为心、半径 0.3 的圆周平均 > 0.1 而圆心值是 0，不合平均值性质，所以不是整个圆盘上的解；割线以外它确实调和。' +
      'C、D、E：在各自区域里取几十个点，五点差分外推的 ∇²u 近于 0；C 另查不碰到圆盘 r ≤ a 的圆周平均、圆周 r = a 上的值；D 另查左右两边的 u_x；E 另查两条直边上的值。参数取 a = b = 1 和 a = 2.3、b = 0.7 两组（D），a = 1、2.5（C、E）。',
    p3:
      '先按题意列方程不用公式：五点差分（左右虚格点 u_{−1} = u_1，上下给定），网格 80 × 40、160 × 80 外推；' +
      '再把 cos²x 的余弦系数用辛普森公式数值算到 n = 40，逐项乘上按 Y″ = n²Y、Y(0) = 0、Y(1) = 1 用四阶龙格-库塔打靶得到的 Y(1/2)（n = 0 时 Y″ = 0），两者相差 < 1e-5；' +
      '再核对这样拼出的函数在矩形里 ∇²u ≈ 0、四条边的条件都满足。',
    p4:
      '用圆环上的调和函数 1、ln r、Re z^{±k}、Im z^{±k}（k ≤ 5）在两个圆周各 60 个点上最小二乘拟合，另外各 1500 个点上核对边界误差 < 1e-9（极值原理给误差界）；' +
      '另令 s = ln r，方程化成 u_ss + u_θθ = 0，在 [0, ln 2] × [0, 2π] 上用周期的五点差分，网格外推，两者相差 < 1e-3。取 s = ln 2/2、θ = π/4。',
  },
  compute() {
    // ---- p1 ----
    const g1 = (th: number): number => 3 + 2 * Math.cos(th) - 4 * Math.sin(2 * th);
    const basis1: F2[] = [() => 1];
    for (let k = 1; k <= 8; k++) {
      basis1.push((x, y) => zPower(k, x / 2, y / 2)[0]);
      basis1.push((x, y) => zPower(k, x / 2, y / 2)[1]);
    }
    const fit1 = harmonicFit(basis1, circlePoints(2, g1, 64), circlePoints(2, g1, 2000, 0.37));
    check(fit1.boundaryError < 1e-11, `p1 边界误差 ${fit1.boundaryError}`);
    const q = Math.SQRT1_2;
    const p1 = fit1.u(q, q);
    const poisson1 = poissonDisc(g1, 0.5, Math.PI / 4);
    check(Math.abs(poisson1 - p1) < 1e-9, `p1 泊松积分 ${poisson1} 和拟合 ${p1}`);
    const fd1 = extrapolate2(discFD(2, g1, 40, [q, q]), discFD(2, g1, 80, [q, q]));
    check(Math.abs(fd1 - p1) < 1e-4, `p1 差分 ${fd1} 和拟合 ${p1}`);

    // ---- p2 ----
    const truth: boolean[] = [];
    // A：圆心值和边界最大最小值的平均
    const gsA: ((th: number) => number)[] = [
      (th) => Math.cos(th) + Math.cos(2 * th),
      (th) => Math.exp(Math.cos(th)),
      (th) => 1 - Math.abs(((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) / Math.PI + 3 * Math.max(0, Math.cos(th)) ** 3,
    ];
    let aHolds = true;
    for (const g of gsA) {
      const centre = poissonDisc(g, 0, 0);
      const values = Array.from({ length: 20_000 }, (_, k) => g((2 * Math.PI * k) / 20_000));
      const mid = (Math.max(...values) + Math.min(...values)) / 2;
      // 圆心值应等于边界上的平均（另用梯形公式核对泊松积分）
      check(Math.abs(values.reduce((s, v) => s + v, 0) / values.length - centre) < 1e-6, 'p2 A 圆心值等于边界平均');
      if (Math.abs(centre - mid) > 0.05) aHolds = false;
    }
    truth.push(aHolds);
    // B：整个圆盘上是不是解
    const uB: F2 = (x, y) => {
      const r = Math.hypot(x, y);
      let th = Math.atan2(y, x);
      if (th < 0) th += 2 * Math.PI;
      return Math.sqrt(r) * Math.sin(th / 2);
    };
    const eps = 1e-6;
    const above = (uB(0.5, 2 * eps) - uB(0.5, eps)) / eps;
    const below = (uB(0.5, -eps) - uB(0.5, -2 * eps)) / eps;
    check(Math.abs(uB(0.5, eps)) < 1e-5 && Math.abs(uB(0.5, -eps)) < 1e-5, 'p2 B 割线两侧的值都趋于 0');
    const meanB = circleMeanPlain(uB, 0.5, 0, 0.3);
    const bIsSolution = Math.abs(above - below) < 1e-3 && Math.abs(meanB - uB(0.5, 0)) < 1e-3;
    check(above > 0.5 && below < -0.5 && meanB > 0.1, `p2 B：两侧导数 ${above}、${below}，圆周平均 ${meanB}`);
    // 离开割线的地方它确实调和，问题只出在割线上
    check(Math.abs(laplacian(uB, -0.4, 0.3)) < 1e-5, 'p2 B 割线以外调和');
    truth.push(bIsSolution);
    // C：圆盘外面 r > a，圆周 r = a 上是 sin 3θ
    truth.push(
      [1, 2.5].every((a) => {
        const u: F2 = (x, y) => (a / Math.hypot(x, y)) ** 3 * Math.sin(3 * Math.atan2(y, x));
        let worst = 0;
        let mean = 0;
        for (let i = 0; i < 8; i++)
          for (let j = 0; j < 12; j++) {
            const r = a * (1.08 + 0.5 * i);
            const th = 0.2 + (2 * Math.PI * j) / 12;
            const [x, y] = [r * Math.cos(th), r * Math.sin(th)];
            worst = Math.max(worst, Math.abs(laplacian(u, x, y)));
            mean = Math.max(mean, Math.abs(circleMean(u, x, y, 0.6 * (r - a)) - u(x, y)));
          }
        let edge = 0;
        for (let k = 0; k < 360; k++) {
          const th = (2 * Math.PI * (k + 0.5)) / 360;
          edge = Math.max(edge, Math.abs(u(a * Math.cos(th), a * Math.sin(th)) - Math.sin(3 * th)));
        }
        return worst < 1e-4 && mean < 1e-9 && edge < 1e-9;
      }),
    );
    // D：矩形，左右 u_x = 0
    truth.push(
      ([[1, 1], [2.3, 0.7]] as [number, number][]).every(([a, b]) => {
        const u: F2 = (x, y) => Math.cos((Math.PI * x) / a) * Math.cosh((Math.PI * y) / a);
        let worst = 0;
        for (let i = 1; i < 8; i++) for (let j = 1; j < 8; j++) worst = Math.max(worst, Math.abs(laplacian(u, (a * i) / 8, (b * j) / 8)));
        let slope = 0;
        for (let j = 0; j <= 10; j++)
          for (const x of [0, a]) slope = Math.max(slope, Math.abs(u(x + 1e-5, (b * j) / 10) - u(x - 1e-5, (b * j) / 10)) / 2e-5);
        return worst < 1e-4 && slope < 1e-5;
      }),
    );
    // E：扇形 0 < θ < π/3
    truth.push(
      [1, 2.5].every((a) => {
        const u: F2 = (x, y) => Math.hypot(x, y) ** 3 * Math.sin(3 * Math.atan2(y, x));
        let worst = 0;
        for (let i = 1; i < 8; i++)
          for (let j = 1; j < 8; j++) {
            const r = (a * i) / 8;
            const th = ((Math.PI / 3) * j) / 8;
            worst = Math.max(worst, Math.abs(laplacian(u, r * Math.cos(th), r * Math.sin(th))));
          }
        let edge = 0;
        for (let i = 0; i <= 20; i++) for (const th of [0, Math.PI / 3]) edge = Math.max(edge, Math.abs(u(((a * i) / 20) * Math.cos(th), ((a * i) / 20) * Math.sin(th))));
        return worst < 1e-4 && edge < 1e-9;
      }),
    );
    const p2 = truth.map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    const top3 = (x: number): number => Math.cos(x) ** 2;
    const at3 = (Nx: number, Ny: number): number => rectangleFD(Math.PI, 1, 'neumann', () => 0, top3, Nx, Ny)[Nx / 2][Ny / 2];
    const fd3 = extrapolate2(at3(80, 40), at3(160, 80));
    // Y'' = n²Y、Y(0) = 0、Y'(0) = 1 积到 y 处，再除以 Y(1)
    const shoot = (n: number, y: number, steps = 800): number => {
      let Y = 0;
      let V = 1;
      const h = y / steps;
      for (let s = 0; s < steps; s++) {
        const k1y = V;
        const k1v = n * n * Y;
        const k2y = V + (h / 2) * k1v;
        const k2v = n * n * (Y + (h / 2) * k1y);
        const k3y = V + (h / 2) * k2v;
        const k3v = n * n * (Y + (h / 2) * k2y);
        const k4y = V + h * k3v;
        const k4v = n * n * (Y + h * k3y);
        Y += (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
        V += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
      }
      return Y;
    };
    const coef = (n: number): number => ((n === 0 ? 1 : 2) / Math.PI) * simpson((x) => top3(x) * Math.cos(n * x), 0, Math.PI, 2000);
    const coefs = Array.from({ length: 13 }, (_, n) => coef(n));
    const u3: F2 = (x, y) => coefs.reduce((s, c, n) => (Math.abs(c) < 1e-12 ? s : s + c * Math.cos(n * x) * (shoot(n, y) / shoot(n, 1))), 0);
    for (let n = 13; n <= 40; n++) check(Math.abs(coef(n)) < 1e-12, `p3 第 ${n} 个余弦系数应是 0`);
    const p3 = u3(Math.PI / 2, 0.5);
    check(Math.abs(fd3 - p3) < 1e-5, `p3 差分 ${fd3} 和级数 ${p3}`);
    for (const [x, y] of [[0.7, 0.3], [1.9, 0.6], [2.8, 0.45]]) check(Math.abs(laplacian(u3, x, y)) < 1e-4, 'p3 调和');
    for (let k = 0; k <= 8; k++) {
      const x = (Math.PI * k) / 8;
      const y = 0.05 + 0.11 * k;
      check(Math.abs(u3(x, 0)) < 1e-12 && Math.abs(u3(x, 1) - top3(x)) < 1e-9, 'p3 上下两边');
      for (const x0 of [0, Math.PI]) check(Math.abs(u3(x0 + 1e-4, y) - u3(x0 - 1e-4, y)) / 2e-4 < 1e-6, 'p3 左右两边 u_x = 0');
    }

    // ---- p4 ----
    const gOuter = (th: number): number => 3 * Math.cos(th) + 15 * Math.sin(2 * th);
    const basis4: F2[] = [() => 1, (x, y) => Math.log(Math.hypot(x, y))];
    for (let k = 1; k <= 5; k++)
      for (const s of [k, -k]) {
        basis4.push((x, y) => zPower(s, x / Math.SQRT2, y / Math.SQRT2)[0]);
        basis4.push((x, y) => zPower(s, x / Math.SQRT2, y / Math.SQRT2)[1]);
      }
    const rim = (n: number, shift: number): [number, number, number][] => [...circlePoints(1, () => 0, n, shift), ...circlePoints(2, gOuter, n, shift)];
    const fit4 = harmonicFit(basis4, rim(60, 0), rim(1500, 0.41));
    check(fit4.boundaryError < 1e-9, `p4 边界误差 ${fit4.boundaryError}`);
    const p4 = fit4.u(1, 1); // r = √2、θ = π/4 就是 (1, 1)
    // s = ln r：u_θθ + u_ss = 0，把 θ 当 x（周期 2π），s 当 y（0 到 ln 2）
    const at4 = (Nx: number, Ny: number): number => rectangleFD(2 * Math.PI, Math.LN2, 'periodic', () => 0, gOuter, Nx, Ny)[Nx / 8][Ny / 2];
    const fd4 = extrapolate2(at4(96, 16), at4(192, 32));
    check(Math.abs(fd4 - p4) < 1e-3, `p4 差分 ${fd4} 和拟合 ${p4}`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

/** 圆周平均（圆周穿过割线，被积函数在两点只是连续：分成上下两段各用双指数求积）。 */
function circleMeanPlain(u: F2, x0: number, y0: number, r: number): number {
  const f = (th: number): number => u(x0 + r * Math.cos(th), y0 + r * Math.sin(th));
  return (integrate(f, 0, Math.PI) + integrate(f, Math.PI, 2 * Math.PI)) / (2 * Math.PI);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
