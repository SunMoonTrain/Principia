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
      '正二十面体：由 12 个顶点找出 20 个面，用绕各顶点转 72° 的转动一步步转，核对任何一个面都能转到任何另一个面，所以 20 个面对中心的份额相等、和为 1，写着 k 的面坏了时中心是 (210 − k)/20，逐个 k 找出等于 9.8 的那一个，只有一个。' +
      '另用随机走球（从中心出发，每次跳到以当前点为心、贴着最近的面的球面上，离面小于 10⁻⁴ 时停，20 万条路）直接估计有界解在中心的值，' +
      '把 1…20 打乱后随机排在各面上，三种排法里都令答案那一面是 0 度，中心和 9.8 相差小于 0.06（标准误差约 0.013）；另核对走到每一面的比例都在 1/20 的 4 倍标准误差以内。',
    p2:
      'A、B、D：圆盘半径取 1，u = 50 + 30x，差分核对调和，逐条核对读数（圆周上的最小、最大、平均，圆心，(1/2, 0) 处，直径 x = 0 上，圆心两侧）都相符，所以断定不了。' +
      'C：圆周上取 12 组随机的三角多项式，平移、缩放使最小值是 20、最大值不小于 23，用五点差分解狄利克雷问题，圆心都大于 20；这时没有热源的板做不到读数那样，能断定。' +
      'E：40 组随机的 n ≤ 6 次调和多项式，r = 1 和 r = 1/2 的圆周平均都相等，差不出 2 度，能断定；对照：Δu ≠ 0 的 u = x² + y² 两个平均不等。',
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
    const g = (1 + Math.sqrt(5)) / 2;
    const verts: V3[] = [];
    for (const s of [-1, 1]) for (const t of [-1, 1]) verts.push([0, s, t * g], [s, t * g, 0], [t * g, 0, s]);
    const dist = (a: V3, b: V3): number => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const faces: V3[] = []; // 每个面的外法向（单位向量）
    for (let i = 0; i < 12; i++)
      for (let j = i + 1; j < 12; j++)
        for (let k = j + 1; k < 12; k++)
          if ([dist(verts[i], verts[j]), dist(verts[j], verts[k]), dist(verts[i], verts[k])].every((d) => Math.abs(d - 2) < 1e-9))
            faces.push(unit([0, 1, 2].map((q) => verts[i][q] + verts[j][q] + verts[k][q]) as V3));
    check(faces.length === 20, 'p1 面数');
    const inradius = (g * g) / Math.sqrt(3); // 棱长 2 时中心到面的距离
    /** 绕单位轴 n 转 a 角。 */
    const rotate = (v: V3, n: V3, a: number): V3 => {
      const c = cross(n, v);
      const d = dot(n, v) * (1 - Math.cos(a));
      return [0, 1, 2].map((q) => v[q] * Math.cos(a) + c[q] * Math.sin(a) + n[q] * d) as V3;
    };
    const faceIndex = (v: V3): number => faces.findIndex((f) => dist(f, v) < 1e-9);
    const reached = new Set<number>([0]);
    for (let grew = true; grew; ) {
      grew = false;
      for (const i of [...reached])
        for (const axis of verts) {
          const j = faceIndex(rotate(faces[i], unit(axis), (2 * Math.PI) / 5));
          check(j >= 0, 'p1 绕顶点转 72° 应把面转到面');
          if (!reached.has(j)) {
            reached.add(j);
            grew = true;
          }
        }
    }
    check(reached.size === 20, 'p1 转动应能把一个面转到任何一个面');
    const measured = 9.8;
    const labels = Array.from({ length: 20 }, (_, k) => k + 1);
    const broken = labels.filter((bad) => Math.abs(labels.reduce((s, k) => s + (k === bad ? 0 : k), 0) / 20 - measured) < 1e-9);
    check(broken.length === 1, 'p1 坏掉的面应恰好有一个');
    const p1 = broken[0];
    {
      const rand = seededRandom(20261224);
      const hits = new Array<number>(20).fill(0);
      const walks = 200_000;
      for (let w = 0; w < walks; w++) {
        let p: V3 = [0, 0, 0];
        for (;;) {
          let near = 0;
          let gap = Infinity;
          for (let k = 0; k < 20; k++) {
            const d = inradius - dot(faces[k], p);
            if (d < gap) {
              gap = d;
              near = k;
            }
          }
          if (gap < 1e-4) {
            hits[near]++;
            break;
          }
          const mu = 2 * rand() - 1;
          const a = 2 * Math.PI * rand();
          const st = Math.sqrt(1 - mu * mu);
          p = [p[0] + gap * st * Math.cos(a), p[1] + gap * st * Math.sin(a), p[2] + gap * mu];
        }
      }
      for (let trial = 0; trial < 3; trial++) {
        const label = Array.from({ length: 20 }, (_, k) => k + 1);
        for (let k = 19; k > 0; k--) {
          const j = Math.floor(rand() * (k + 1));
          [label[k], label[j]] = [label[j], label[k]];
        }
        const centre = hits.reduce((s, h, k) => s + h * (label[k] === p1 ? 0 : label[k]), 0) / walks;
        check(Math.abs(centre - measured) < 0.06, 'p1 随机走球 ' + centre);
      }
      const se = Math.sqrt((0.05 * 0.95) / walks);
      check(hits.every((h) => Math.abs(h / walks - 0.05) < 4 * se), 'p1 各面的份额应都是 1/20');
    }

    // ---- p2 ----
    const conclusive: boolean[] = [];
    {
      const plate: F2 = (x) => 50 + 30 * x;
      check(Math.abs(lap2(plate, 0.2, -0.3)) < 1e-6, 'p2 的例子不调和');
      const rim = Array.from({ length: 720 }, (_, k) => plate(Math.cos((Math.PI * k) / 360), Math.sin((Math.PI * k) / 360)));
      const mean = circleMean(plate, [0, 0], 1);
      const same = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;
      const fitsA = same(Math.min(...rim), 20) && same(Math.max(...rim), 80) && same(plate(0, 0), 50) && same(plate(0.5, 0), 65);
      const fitsB = Math.max(...rim) > Math.min(...rim) && [-0.9, -0.4, 0.1, 0.8].every((y) => same(plate(0, y), 50));
      const fitsD = same(mean, 50) && same(plate(0, 0), 50) && plate(0.01, 0) > 50 && plate(-0.01, 0) < 50;
      // C：没有热源、四周最低 20 度而不全是 20 度时，圆心能不能正好 20 度
      const rand = seededRandom(708);
      let centreAlwaysHigher = true;
      for (let k = 0; k < 12; k++) {
        const a = Array.from({ length: 5 }, () => 2 * rand() - 1);
        const b = Array.from({ length: 5 }, () => 2 * rand() - 1);
        const raw = (t: number): number => a.reduce((s, an, n) => s + an * Math.cos((n + 1) * t) + b[n] * Math.sin((n + 1) * t), 0);
        const vals = Array.from({ length: 3600 }, (_, i) => raw((Math.PI * i) / 1800));
        const lo = Math.min(...vals);
        const scale = (3 + 60 * rand()) / (Math.max(...vals) - lo);
        const centre = diskDirichletAtCentre((x, y) => 20 + scale * (raw(Math.atan2(y, x)) - lo), 1, 20);
        if (!(centre > 20 + 0.1)) centreAlwaysHigher = false;
      }
      check(Math.abs(diskDirichletAtCentre((x, y) => Math.exp(x) * Math.cos(y), 1, 20) - 1) < 1e-3, '差分程序 eˣcos y');
      // E：没有热源时两个同心圆周上的平均
      let meansEqual = true;
      for (let k = 0; k < 40; k++) {
        const a = Array.from({ length: 7 }, () => 40 * (2 * rand() - 1));
        const b = Array.from({ length: 7 }, () => 40 * (2 * rand() - 1));
        const u: F2 = (x, y) => {
          const r = Math.hypot(x, y);
          const t = Math.atan2(y, x);
          return a.reduce((s, an, n) => s + r ** n * (an * Math.cos(n * t) + b[n] * Math.sin(n * t)), 50);
        };
        check(Math.abs(lap2(u, 0.31, -0.22)) < 1e-4, 'E 的例子不调和');
        if (Math.abs(circleMean(u, [0, 0], 1) - circleMean(u, [0, 0], 0.5)) > 1e-8) meansEqual = false;
      }
      check(Math.abs(circleMean((x, y) => x * x + y * y, [0, 0], 1) - circleMean((x, y) => x * x + y * y, [0, 0], 0.5)) > 0.5, 'E 的对照');
      conclusive.push(!fitsA, !fitsB, centreAlwaysHigher, !fitsD, meansEqual);
    }
    const p2 = conclusive.map((v, i) => (v ? i + 1 : 0)).filter((i) => i > 0);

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
