// 独立验算 math.pde.laplace-equation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.laplace-equation.ts
// 几套办法互相核对：
//   一、圆周、球面上的平均值直接求积（角度方向等距梯形，cosθ 方向分段高斯-勒让德，取一根斜着的轴）；
//   二、不用平均值性质，直接解边值问题：平面圆盘上的五点差分（Shortley–Weller 处理弯边界，SOR 迭代）、
//       球里 l = 1 的径向方程的三对角差分、球的格林函数的体积分；
//   三、写得出闭式解的，用四阶中心差分算拉普拉斯算子，再查边界值；
//   四、判断真假的选择题：找反例；说「一定」的选项，另取一组随机的例子核对没有反例，并核对检查本身认得出反例。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, gaussLegendreRule, seededRandom } from './math.analysis._numeric.ts';

type F1 = (s: number) => number;
type F2 = (x: number, y: number) => number;
type F3 = (x: number, y: number, z: number) => number;
type V3 = [number, number, number];

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

const RULE = gaussLegendreRule(24);

/** [a, b] 上的积分：等分 m 段，每段 24 点高斯-勒让德；breaks 里落在 (a, b) 的点另加为分段点。 */
function integrate(f: F1, a: number, b: number, m = 40, breaks: number[] = []): number {
  const pts = Array.from({ length: m + 1 }, (_, k) => a + ((b - a) * k) / m);
  for (const p of breaks) if (p > a && p < b) pts.push(p);
  pts.sort((u, v) => u - v);
  return gaussLegendre(f, pts, RULE);
}

const second = (g: F1, h: number): number => (-g(2 * h) + 16 * g(h) - 30 * g(0) + 16 * g(-h) - g(-2 * h)) / (12 * h * h);

/** 平面、三维的拉普拉斯算子，四阶中心差分。 */
const lap2 = (u: F2, x: number, y: number, h = 2e-3): number => second((s) => u(x + s, y), h) + second((s) => u(x, y + s), h);
const lap3 = (u: F3, x: number, y: number, z: number, h = 2e-3): number =>
  second((s) => u(x + s, y, z), h) + second((s) => u(x, y + s, z), h) + second((s) => u(x, y, z + s), h);

/** 以 c 为心、半径 R 的圆周上的平均（周期函数，等距梯形；|x| 这类有折角的函数由调用处给足点数并把折角放在节点上）。 */
function circleMean(u: F2, c: [number, number], R: number, n = 4096): number {
  let s = 0;
  for (let k = 0; k < n; k++) {
    const t = (2 * Math.PI * k) / n;
    s += u(c[0] + R * Math.cos(t), c[1] + R * Math.sin(t));
  }
  return s / n;
}

/** 以 c 为心、半径 R 的球面上的平均：cosθ 方向分段高斯-勒让德，方位角 96 点梯形，轴取斜的。 */
function sphereMean(u: F3, c: V3, R: number, m = 12): number {
  const n: V3 = unit([0.31, -0.58, 0.75]);
  const e1: V3 = unit(cross(n, [0, 1, 0]));
  const e2: V3 = cross(n, e1);
  const NA = 96;
  const ring = (mu: number): number => {
    const st = Math.sqrt(Math.max(0, 1 - mu * mu));
    let s = 0;
    for (let k = 0; k < NA; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / NA;
      const d = [0, 1, 2].map((i) => mu * n[i] + st * (Math.cos(a) * e1[i] + Math.sin(a) * e2[i]));
      s += u(c[0] + R * d[0], c[1] + R * d[1], c[2] + R * d[2]);
    }
    return s / NA;
  };
  return integrate(ring, -1, 1, m) / 2;
}

function unit(v: V3): V3 {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
}
function cross(a: V3, b: V3): V3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/**
 * 圆盘 x² + y² < a² 上的狄利克雷问题 Δu = 0、圆周上 u = g，在原点的值。
 * 边长 h = a/N 的方格，内点用五点格式；靠圆周的内点用 Shortley–Weller 的不等距格式（四个方向各量到圆周的距离）；SOR 迭代到收敛。
 */
function diskDirichletAtCentre(g: F2, a: number, N: number): number {
  const h = a / N;
  const M = 2 * N + 1;
  const at = (i: number, j: number): number => i * M + j;
  const inside = (i: number, j: number): boolean => {
    const x = (i - N) * h;
    const y = (j - N) * h;
    return x * x + y * y < a * a * (1 - 1e-12);
  };
  const u = new Float64Array(M * M);
  interface Node {
    k: number;
    w: [number, number, number, number]; // 东、西、北、南的权
    nb: [number, number, number, number]; // 邻点下标，−1 表示圆周上的点
    bv: [number, number, number, number]; // 圆周上的值
    d: number;
  }
  const nodes: Node[] = [];
  for (let i = 0; i < M; i++)
    for (let j = 0; j < M; j++) {
      if (!inside(i, j)) continue;
      const x = (i - N) * h;
      const y = (j - N) * h;
      const ex = Math.sqrt(a * a - y * y);
      const ey = Math.sqrt(a * a - x * x);
      const stepE = Math.min(h, ex - x);
      const stepW = Math.min(h, ex + x);
      const stepN = Math.min(h, ey - y);
      const stepS = Math.min(h, ey + y);
      const inE = i + 1 < M && inside(i + 1, j);
      const inW = i - 1 >= 0 && inside(i - 1, j);
      const inN = j + 1 < M && inside(i, j + 1);
      const inS = j - 1 >= 0 && inside(i, j - 1);
      const hE = inE ? h : stepE;
      const hW = inW ? h : stepW;
      const hN = inN ? h : stepN;
      const hS = inS ? h : stepS;
      const w: [number, number, number, number] = [2 / (hE * (hE + hW)), 2 / (hW * (hE + hW)), 2 / (hN * (hN + hS)), 2 / (hS * (hN + hS))];
      nodes.push({
        k: at(i, j),
        w,
        nb: [inE ? at(i + 1, j) : -1, inW ? at(i - 1, j) : -1, inN ? at(i, j + 1) : -1, inS ? at(i, j - 1) : -1],
        bv: [inE ? 0 : g(ex, y), inW ? 0 : g(-ex, y), inN ? 0 : g(x, ey), inS ? 0 : g(x, -ey)],
        d: w[0] + w[1] + w[2] + w[3],
      });
    }
  const omega = 2 / (1 + Math.sin(Math.PI / (2 * N)));
  for (let it = 0; it < 20000; it++) {
    let change = 0;
    for (const p of nodes) {
      let s = 0;
      for (let q = 0; q < 4; q++) s += p.w[q] * (p.nb[q] >= 0 ? u[p.nb[q]] : p.bv[q]);
      const next = u[p.k] + omega * (s / p.d - u[p.k]);
      change = Math.max(change, Math.abs(next - u[p.k]));
      u[p.k] = next;
    }
    if (change < 1e-12) break;
  }
  return u[at(N, N)];
}

/** 球 |r| < R 的泊松积分：球面上给 g(单位向量)，求球内一点 p 的值。p 的方向取作轴，cosγ 方向加密（核在 γ = 0 附近很尖）。 */
function ballPoisson(g: (d: V3) => number, R: number, p: V3): number {
  const r = Math.hypot(...p);
  const n: V3 = r > 1e-14 ? unit(p) : [0, 0, 1];
  const e1: V3 = unit(cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
  const e2: V3 = cross(n, e1);
  const NA = 128;
  const ring = (mu: number): number => {
    const st = Math.sqrt(Math.max(0, 1 - mu * mu));
    let s = 0;
    for (let k = 0; k < NA; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / NA;
      s += g([0, 1, 2].map((i) => mu * n[i] + st * (Math.cos(a) * e1[i] + Math.sin(a) * e2[i])) as V3);
    }
    return s / NA;
  };
  // 核：R (R² − r²) / (4π) / |p − q|³ · R² dΩ / R² → (R (R² − r²)/2) ∫ ring(μ) (R² + r² − 2Rrμ)^{−3/2} dμ
  const mesh: number[] = [];
  for (let k = 0; k <= 60; k++) mesh.push(1 - 2 * 0.72 ** k);
  mesh.push(1);
  const pts = [...new Set(mesh)].sort((x, y) => x - y);
  const kernel: F1 = (mu) => ring(mu) * (R * R + r * r - 2 * R * r * mu) ** -1.5;
  return 0.5 * R * (R * R - r * r) * gaussLegendre(kernel, pts, gaussLegendreRule(12));
}

/** 一组在整个空间里调和的函数（调和多项式、指数或双曲函数乘三角函数），用来当检验函数；compute() 里先用差分核对它们调和。 */
const HARMONIC3: { name: string; u: F3 }[] = [
  { name: '1', u: () => 1 },
  { name: 'x − 2z', u: (x, _y, z) => x - 2 * z },
  { name: 'xy + yz', u: (x, y, z) => x * y + y * z },
  { name: '2z² − x² − y²', u: (x, y, z) => 2 * z * z - x * x - y * y },
  { name: 'x³ − 3xy²', u: (x, y) => x ** 3 - 3 * x * y * y },
  { name: 'xyz', u: (x, y, z) => x * y * z },
  { name: 'x⁴ + y⁴ − 6x²y²', u: (x, y) => x ** 4 + y ** 4 - 6 * x * x * y * y },
  { name: 'eˣ cos y', u: (x, y) => Math.exp(x) * Math.cos(y) },
  { name: 'e^{z} cos(0.6x) cos(0.8y)', u: (x, y, z) => Math.exp(z) * Math.cos(0.6 * x) * Math.cos(0.8 * y) },
  { name: 'sinh(1.3x) sin(0.5y) cos(1.2z)', u: (x, y, z) => Math.sinh(1.3 * x) * Math.sin(0.5 * y) * Math.cos(1.2 * z) },
];

export const verification: Verification = {
  lesson: 'math.pde.laplace-equation',
  notes: {
    p1:
      '圆周 x² + y² = 4 上 |x| 的平均按定义求积（角度取 0 到 π/2 一段，4 倍，高斯-勒让德，得 4/π）；' +
      '另不用平均值性质，直接在闭圆盘上解狄利克雷问题：五点差分（靠圆周用 Shortley–Weller 不等距格式，SOR 迭代），N = 20、40、80，原点的值和 4/π 相差依次变小，N = 80 时小于 10⁻³，外推后小于 3×10⁻⁴。',
    p2:
      'A：10 个在整个空间里调和的函数（1、x − 2z、xy + yz、2z² − x² − y²、x³ − 3xy²、xyz、x⁴ + y⁴ − 6x²y²、eˣcos y、e^{z}cos 0.6x cos 0.8y、sinh 1.3x sin 0.5y cos 1.2z，先用差分核对调和），' +
      '各加一个常数使球面 |r| = 2 上的平均是 4，|r| = 5 上的平均都是 4（相差小于 10⁻⁸），对；对照：Δu = 1 的函数 |r|²/6 两个平均不等。' +
      'B：对同样 10 个函数，u² 在球面 |r| = 1 上的平均和球心的值比，有不等的（u = x − 2z、xyz 等；单看 u = x，x² 的平均是 1/3，球心是 0），不是「都等于」，错。' +
      'C：u = (x² + y²)/4、x²/2、y²/2、(x² + y²)/4 加 200 组随机系数的 n ≤ 5 次调和多项式，以及 (x² + y²)/4 + ln|r − p|（p = (1.2, 0.3)，在圆盘外）、(x² + y²)/4 ± eˣcos y，' +
      '在闭圆盘的极坐标网格上取最大值，都不大于圆周上的最大值，对；对照：Δu = −1 的 −(x² + y²)/4 查得出「最大值只在圆心」。' +
      'D：u = (x² + y²)/4，Δu = 1，圆心 0 比圆周 1/4 小，最小值不在圆周上取到，错。' +
      'E：球 |r| < 3，球面上的值取「只在一个很小的球冠上为正」的鼓包 max(0, d·n − c)（c = 0.5、0.9、0.98）、z²、|z| − z、1 + z/3 六种，用球的泊松积分算球里的点' +
      '（包括离鼓包最远、离球面只有 0.01 的点），都大于 0，泊松积分本身用差分核对调和、靠近球面核对边界值；对照：u = z（球面上有正有负）查得出小于 0 的点。所以选 A、C、E。',
    p3:
      '三种办法：球的格林函数 G = 1/(4π|p − q|) − 1/(4π|p||q − p*|)，p = (0, 0, 1/2)，p* = (0, 0, 2)，直接求 ∭G·10z dV；' +
      'u = f(r) cosθ，f″ + 2f′/r − 2f/r² = −10r，f(0) = f(1) = 0，三对角差分（N = 400、800、1600 外推）；' +
      '猜 u = z(1 − |r|²)，差分核对 −Δu = 10z、球面上为 0，代入得 1/2·3/4。三个数相差小于 10⁻⁶。',
    p4:
      '取特解 (x⁴ + y⁴ + z⁴)/12 和 |r|⁴/20（都满足 Δ = |r|²，差分核对），各加 10 个在整个空间里调和的检验函数中的每一个，再加常数使 |r| = 2 上的平均是 3，' +
      '算 u(0)，20 个例子都是同一个数；另按 M′(R) = (1/(4πR²))∭_{|r|<R}|r|²dV = R³/5 数值积分，3 − ∫_0^2 R³/5 dR 对照。',
  },
  compute() {
    // ---- p1 ----
    const p1 = (4 / (2 * Math.PI)) * integrate((t) => 2 * Math.cos(t), 0, Math.PI / 2);
    {
      check(Math.abs(p1 - 4 / Math.PI) < 1e-12, 'p1 求积');
      // 用梯形平均再核一遍（折角在节点上）
      check(Math.abs(circleMean((x) => Math.abs(x), [0, 0], 2, 1 << 16) - p1) < 1e-8, 'p1 圆周平均');
      const v = [20, 40, 80].map((N) => diskDirichletAtCentre((x) => Math.abs(x), 2, N));
      const errs = v.map((q) => Math.abs(q - p1));
      check(errs[2] < errs[1] && errs[1] < errs[0] && errs[2] < 1e-3, `p1 差分误差 ${errs.join(', ')}`);
      const ext = (4 * v[2] - v[1]) / 3;
      check(Math.abs(ext - p1) < 3e-4, `p1 外推 ${ext}`);
      // 差分程序本身的检验：圆周上给 x²（原点的值应为 2）、eˣcos y（应为 1）
      check(Math.abs(diskDirichletAtCentre((x) => x * x, 2, 40) - 2) < 1e-6, '差分程序 x²');
      check(Math.abs(diskDirichletAtCentre((x, y) => Math.exp(x) * Math.cos(y), 2, 40) - 1) < 1e-3, '差分程序 eˣcos y');
    }

    // ---- p2 ----
    const truth: boolean[] = [];
    for (const { name, u } of HARMONIC3)
      for (const p of [[0.3, -0.7, 0.4], [1.1, 0.2, -0.9]] as V3[]) check(Math.abs(lap3(u, ...p)) < 1e-6, `${name} 不调和`);
    // A
    {
      let same = true;
      for (const { u } of HARMONIC3) {
        const shift = 4 - sphereMean(u, [0, 0, 0], 2);
        const at5 = sphereMean((x, y, z) => u(x, y, z) + shift, [0, 0, 0], 5, 24);
        if (Math.abs(at5 - 4) > 1e-8) same = false;
      }
      const q: F3 = (x, y, z) => (x * x + y * y + z * z) / 6;
      check(Math.abs(sphereMean(q, [0, 0, 0], 5) - sphereMean(q, [0, 0, 0], 2)) > 1, 'A 的对照');
      truth.push(same);
    }
    // B
    {
      let always = true;
      for (const { u } of HARMONIC3) {
        const m = sphereMean((x, y, z) => u(x, y, z) ** 2, [0, 0, 0], 1);
        if (Math.abs(m - u(0, 0, 0) ** 2) > 1e-6) always = false;
      }
      check(Math.abs(sphereMean((x) => x * x, [0, 0, 0], 1) - 1 / 3) < 1e-10, 'B：x² 的平均');
      truth.push(always);
    }
    // C、D
    {
      const rand = seededRandom(20261125);
      const family: F2[] = [
        (x, y) => (x * x + y * y) / 4,
        (x) => (x * x) / 2,
        (_x, y) => (y * y) / 2,
        (x, y) => (x * x + y * y) / 4 + 0.5 * Math.log((x - 1.2) ** 2 + (y - 0.3) ** 2),
        (x, y) => (x * x + y * y) / 4 - 0.5 * Math.log((x - 1.2) ** 2 + (y - 0.3) ** 2),
        (x, y) => (x * x + y * y) / 4 + Math.exp(x) * Math.cos(y),
        (x, y) => (x * x + y * y) / 4 - Math.exp(x) * Math.cos(y),
      ];
      for (let k = 0; k < 200; k++) {
        const size = 10 ** (-2 + 3 * rand());
        const a = Array.from({ length: 6 }, () => size * (2 * rand() - 1));
        const b = Array.from({ length: 6 }, () => size * (2 * rand() - 1));
        family.push((x, y) => {
          const r = Math.hypot(x, y);
          const t = Math.atan2(y, x);
          let s = (r * r) / 4;
          for (let n = 1; n <= 5; n++) s += r ** n * (a[n] * Math.cos(n * t) + b[n] * Math.sin(n * t));
          return s;
        });
      }
      for (const u of family) for (const p of [[0.31, -0.22], [-0.55, 0.41]]) check(Math.abs(lap2(u, p[0], p[1]) - 1) < 1e-5, 'C、D 的例子 Δu ≠ 1');
      const extremes = (u: F2): { inMax: number; inMin: number; edgeMax: number; edgeMin: number } => {
        let inMax = -Infinity;
        let inMin = Infinity;
        let edgeMax = -Infinity;
        let edgeMin = Infinity;
        const NT = 720;
        for (let j = 0; j < NT; j++) {
          const t = (2 * Math.PI * j) / NT;
          for (let i = 0; i < 100; i++) {
            const r = i / 100;
            const v = u(r * Math.cos(t), r * Math.sin(t));
            if (v > inMax) inMax = v;
            if (v < inMin) inMin = v;
          }
          const e = u(Math.cos(t), Math.sin(t));
          if (e > edgeMax) edgeMax = e;
          if (e < edgeMin) edgeMin = e;
        }
        return { inMax, inMin, edgeMax, edgeMin };
      };
      let maxOnEdge = true;
      let minOnEdge = true;
      for (const u of family) {
        const s = extremes(u);
        // 圆周取 720 个点，最大值可能差一点点；容差按圆周上的起伏放
        const tol = 1e-4 * (1 + s.edgeMax - s.edgeMin);
        if (s.inMax > s.edgeMax + tol) maxOnEdge = false;
        if (s.inMin < s.edgeMin - tol) minOnEdge = false;
      }
      const ctrl = extremes((x, y) => -(x * x + y * y) / 4);
      check(ctrl.inMax > ctrl.edgeMax + 0.2, 'C 的对照');
      const d = extremes((x, y) => (x * x + y * y) / 4);
      check(d.inMin === 0 && Math.abs(d.edgeMin - 0.25) < 1e-12, 'D 的反例');
      truth.push(maxOnEdge, minOnEdge);
    }
    // E
    {
      const R = 3;
      const n: V3 = unit([0.2, 0.3, 0.93]);
      const data: { name: string; g: (d: V3) => number; smooth: boolean }[] = [
        { name: '鼓包 c = 0.5', g: (d) => Math.max(0, dot(d, n) - 0.5), smooth: false },
        { name: '鼓包 c = 0.9', g: (d) => Math.max(0, dot(d, n) - 0.9), smooth: false },
        { name: '鼓包 c = 0.98', g: (d) => Math.max(0, dot(d, n) - 0.98), smooth: false },
        { name: 'z²', g: (d) => d[2] * d[2], smooth: true },
        { name: '|z| − z', g: (d) => Math.abs(d[2]) - d[2], smooth: false },
        { name: '1 + z/3', g: (d) => 1 + d[2], smooth: true },
      ];
      const pts: V3[] = [
        [0, 0, 0],
        [0, 0, 2.99],
        [0, 0, -2.99],
        [n[0] * -2.99, n[1] * -2.99, n[2] * -2.99],
        [2.99, 0, 0],
        [0.7, -1.4, 0.9],
      ];
      let allPositive = true;
      for (const { g } of data) for (const p of pts) if (!(ballPoisson(g, R, p) > 0)) allPositive = false;
      // 泊松积分本身：光滑的边界值，差分核对调和、靠近球面核对边界值；z² 在单位向量 d 上是 d_z²，闭式解 1/3·(…) 另对照
      for (const { name, g, smooth } of data) {
        if (!smooth) continue;
        const w: F3 = (x, y, z) => ballPoisson(g, R, [x, y, z]);
        check(Math.abs(lap3(w, 0.5, -0.4, 0.8, 2e-2)) < 1e-5, `泊松积分 ${name} 不调和：${lap3(w, 0.5, -0.4, 0.8, 2e-2)}`);
        const d: V3 = unit([0.4, 0.6, -0.3]);
        const near = ballPoisson(g, R, [2.999 * d[0], 2.999 * d[1], 2.999 * d[2]]);
        check(Math.abs(near - g(d)) < 2e-3, `泊松积分 ${name} 的边界值`);
      }
      const closed = (p: V3): number => 1 / 3 + (2 * p[2] * p[2] - p[0] * p[0] - p[1] * p[1]) / (3 * R * R);
      check(Math.abs(ballPoisson((d) => d[2] * d[2], R, [0.7, -1.4, 0.9]) - closed([0.7, -1.4, 0.9])) < 1e-9, '泊松积分 z² 对照');
      check(ballPoisson((d) => d[2], R, [0, 0, -1]) < 0, 'E 的对照');
      truth.push(allPositive);
    }
    const p2 = truth.map((v, i) => (v ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    // 一、格林函数的体积分。源 10z = 10rμ 绕 z 轴对称，p 在 z 轴上；方位角先积掉（2π）。
    const s = 0.5;
    const inner = (r: number): number => {
      // ∫_{−1}^{1} μ/√(r² + s² − 2rsμ) dμ：令 t = √(r² + s² − 2rsμ)，μ = (r² + s² − t²)/(2rs)，dμ = −t/(rs) dt，被积函数变成多项式
      const t0 = Math.abs(r - s);
      const t1 = r + s;
      const a = integrate((t) => (r * r + s * s - t * t) / (2 * r * s) / (r * s), t0, t1, 4);
      // 镜像项：1/(|p||q − p*|)，|p*| = 1/s = 2，|q − p*| = √(r² + 4 − 4rμ)，没有奇点
      const b = integrate((mu) => mu / Math.sqrt(r * r + 1 / (s * s) - (2 * r * mu) / s), -1, 1, 8) / s;
      return a - b;
    };
    const green = (10 * 2 * Math.PI * integrate((r) => r ** 3 * inner(r), 1e-12, 1, 40, [0.5])) / (4 * Math.PI);
    // 二、径向方程的差分：f_i = f(i h)，i = 0..N，f_0 = f_N = 0
    const radial = (N: number): number => {
      const h = 1 / N;
      const low: number[] = [];
      const dia: number[] = [];
      const upp: number[] = [];
      const rhs: number[] = [];
      for (let i = 1; i < N; i++) {
        const r = i * h;
        low.push(1 / (h * h) - 1 / (r * h));
        dia.push(-2 / (h * h) - 2 / (r * r));
        upp.push(1 / (h * h) + 1 / (r * h));
        rhs.push(-10 * r);
      }
      for (let i = 1; i < N - 1; i++) {
        const m = low[i] / dia[i - 1];
        dia[i] -= m * upp[i - 1];
        rhs[i] -= m * rhs[i - 1];
      }
      const f = new Array<number>(N - 1).fill(0);
      f[N - 2] = rhs[N - 2] / dia[N - 2];
      for (let i = N - 3; i >= 0; i--) f[i] = (rhs[i] - upp[i] * f[i + 1]) / dia[i];
      return f[N / 2 - 1]; // r = 1/2，θ = 0，cosθ = 1
    };
    const rr = [400, 800, 1600].map(radial);
    const radialExt = (4 * rr[2] - rr[1]) / 3;
    // 三、闭式解
    const u3: F3 = (x, y, z) => z * (1 - x * x - y * y - z * z);
    for (const p of [[0.2, -0.3, 0.4], [-0.5, 0.1, -0.6], [0, 0, 0.5]] as V3[]) check(Math.abs(-lap3(u3, ...p) - 10 * p[2]) < 1e-6, 'p3 的闭式解不满足方程');
    for (const p of [[1, 0, 0], [0.6, 0, 0.8], [0.48, 0.6, -0.64]] as V3[]) check(Math.abs(u3(...p)) < 1e-12, 'p3 的闭式解边界值');
    const p3 = u3(0, 0, 0.5);
    check(Math.abs(green - p3) < 1e-6, `p3 格林函数 ${green}`);
    check(Math.abs(radialExt - p3) < 1e-6, `p3 径向差分 ${radialExt}`);

    // ---- p4 ----
    const particular: F3[] = [(x, y, z) => (x ** 4 + y ** 4 + z ** 4) / 12, (x, y, z) => (x * x + y * y + z * z) ** 2 / 20];
    const values: number[] = [];
    for (const w of particular) {
      for (const p of [[0.3, -0.8, 0.5], [1.2, 0.4, -0.7]] as V3[]) check(Math.abs(lap3(w, ...p) - dot(p, p)) < 1e-6, 'p4 的特解不满足方程');
      for (const { u } of HARMONIC3) {
        const v: F3 = (x, y, z) => w(x, y, z) + u(x, y, z);
        const shift = 3 - sphereMean(v, [0, 0, 0], 2);
        values.push(v(0, 0, 0) + shift);
      }
    }
    const spread = Math.max(...values) - Math.min(...values);
    check(values.length === 20 && spread < 1e-8, `p4 各例子不一致：${spread}`);
    const Mprime = (R: number): number => (R === 0 ? 0 : (4 * Math.PI * integrate((r) => r ** 4, 0, R, 4)) / (4 * Math.PI * R * R));
    const p4 = values.reduce((x, y) => x + y, 0) / values.length;
    check(Math.abs(3 - integrate(Mprime, 0, 2, 8) - p4) < 1e-8, 'p4 的 M′ 积分');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
