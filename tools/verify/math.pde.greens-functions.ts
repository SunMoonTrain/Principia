// 独立验算 math.pde.greens-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 尽量不用镜像点和泊松核的现成式子，另走一条路核对：
//   一、半空间的调和延拓用平面上的傅里叶变换（汉克尔变换）：边界值 ∫ a(k)J₀(ks)dk 的延拓是 ∫ a(k)J₀(ks)e^{−kz}dk，
//       p1 的 v（边界值是 −Φ）、p3 的 u（边界值是圆环的示性函数）都这样算一遍；
//   二、p1 另用泊松核在平面上做二重求积（核本身先在几个点上核对：调和、权重总和是 1、z → 0 时收到边界值），和镜像点的式子对上；
//   三、p4 用径向方程 −(r²u′)′ = r²f 两次积分，再用 f/(4πR) 在球坐标里直接积，再在偏离原点的几个点上核对 −Δu = f；
//   四、p2 逐条判：A 用三个试验函数核对 ∬u(−Δφ)dA = φ(0)，B 在随机点对上看符号，C 数 z′ > 0 里通量不为零的小球，
//       D 用五个非负的 g 看 u 的最小值，E 直接在单位球面上积 Φ。
// 单独运行：npx tsx tools/verify/math.pde.greens-functions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, gaussLegendreRule, seededRandom } from './math.analysis._numeric.ts';

type Vec = [number, number, number];
type F1 = (s: number) => number;
type F2 = (x: number, y: number) => number;
type F3 = (p: Vec) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

const RULE = gaussLegendreRule(24);

/** [a, b] 上的积分：等分 m 段，每段 24 点高斯-勒让德。 */
function integrate(f: F1, a: number, b: number, m = 40): number {
  const pts = Array.from({ length: m + 1 }, (_, k) => a + ((b - a) * k) / m);
  return gaussLegendre(f, pts, RULE);
}

/** 整数阶贝塞尔函数 Jₙ(x) = (1/π)∫₀^π cos(nτ − x sin τ)dτ，中点公式（被积函数对周期光滑，收敛很快）。 */
function besselJ(n: number, x: number): number {
  const M = Math.max(64, Math.ceil(Math.abs(x)) * 2 + 64);
  let s = 0;
  for (let j = 0; j < M; j++) {
    const tau = ((j + 0.5) * Math.PI) / M;
    s += Math.cos(n * tau - x * Math.sin(tau));
  }
  return s / M;
}

const dist = (p: Vec, q: Vec): number => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
const Phi3 = (p: Vec, q: Vec): number => 1 / (4 * Math.PI * dist(p, q));

/** 半空间的格林函数：镜像点的式子（只拿来和别的办法对）。 */
const imageG = (r: Vec, q: Vec): number => Phi3(r, q) - Phi3(r, [q[0], q[1], -q[2]]);

/** 三维拉普拉斯算子：每个二阶偏导数用四阶中心差分。 */
function laplacian(u: F3, p: Vec, h: number): number {
  let s = 0;
  for (let i = 0; i < 3; i++) {
    const at = (k: number): number => {
      const q: Vec = [...p];
      q[i] += k * h;
      return u(q);
    };
    s += (-at(2) + 16 * at(1) - 30 * at(0) + 16 * at(-1) - at(-2)) / (12 * h * h);
  }
  return s;
}

/** 球面求积：cosθ 方向 24 点高斯-勒让德，方位角 48 点等距。 */
const MU = gaussLegendreRule(24);
const NPHI = 48;
function sphereIntegral(f: (n: Vec) => number): number {
  let s = 0;
  for (let i = 0; i < MU.nodes.length; i++) {
    const c = MU.nodes[i];
    const st = Math.sqrt(1 - c * c);
    for (let k = 0; k < NPHI; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / NPHI;
      s += MU.weights[i] * ((2 * Math.PI) / NPHI) * f([st * Math.cos(a), st * Math.sin(a), c]);
    }
  }
  return s;
}

/** 以 c 为球心、rho 为半径的小球面上 −∮∂u/∂n da（方向导数用四阶中心差分）。 */
function outflow(u: F3, c: Vec, rho: number): number {
  const h = rho / 50;
  return -sphereIntegral((n) => {
    const at = (s: number): number => u([c[0] + s * n[0], c[1] + s * n[1], c[2] + s * n[2]]);
    return (rho * rho * (at(rho - 2 * h) - 8 * at(rho - h) + 8 * at(rho + h) - at(rho + 2 * h))) / (12 * h);
  });
}

/** 定理 4 的公式：在以垂足为极点的极坐标里对整个平面积分，s = z·tan w，w ∈ [0, π/2)。 */
function poissonHalfSpace(g: F2, r: Vec, breaks: number[] = []): number {
  const z = r[2];
  const NA = 96;
  // 权重 z s ds/(s² + z²)^{3/2} = sin w dw
  const ws = [0, ...breaks.map((s) => Math.atan(s / z)), Math.PI / 2].sort((a, b) => a - b);
  const radial: F1 = (w) => {
    const s = z * Math.tan(w);
    let m = 0;
    for (let k = 0; k < NA; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / NA;
      m += g(r[0] + s * Math.cos(a), r[1] + s * Math.sin(a));
    }
    return Math.sin(w) * (m / NA);
  };
  let total = 0;
  for (let i = 1; i < ws.length; i++) if (ws[i] - ws[i - 1] > 1e-14) total += integrate(radial, ws[i - 1], ws[i], 12);
  return total;
}

export const verification: Verification = {
  lesson: 'math.pde.greens-functions',
  notes: {
    p1:
      'G = Φ + v，v 是边界值 −Φ 的调和延拓：平面上 Φ(r − r′) = (1/4π)∫₀^∞ J₀(kρ)e^{−2k}dk，延拓到高 2 处再乘 e^{−2k}，ρ = 3，数值积分；' +
      '另把 −Φ 当边界值、用泊松核在平面上二重求积；镜像点的式子 (1/4π)(1/3 − 1/5) 是第三种，三者差小于 10⁻⁹，交第一种的值。',
    p2:
      'A：φ 取 (1 − |r − c|²/ρ²)⁴（圆外为 0）的三个（c、ρ 不同），极坐标里积 ∬u(−Δφ)dA，和 φ(0) 比（常数 (ln 3)/2π 的贡献是 0；另拿系数改成 −1/π 的作对照，不相等）；' +
      'B：2000 对随机点（含靠近边界、靠得很近、离得很远的）上 G 都大于 0，又核对 |r − r′*|² − |r − r′|² = 4zz′；' +
      'C：固定 r = (0.4, −0.3, 1.2)，在 z′ > 0 的几十个小球（含以 r 为球心的）上算 −∮∂G/∂n，只有含 r 的是 1，其余是 0；一个大球含 r 时也只是 1，又在 200 个离 r 超过 0.1 的随机点上核对 Δ′G = 0；' +
      'D：五个 g ≥ 0（含只在一点附近不为零的、有跳跃的）在 200 个随机点上 u 的最小值不小于 0；' +
      'E：单位球面上 ∮Φ(r − r′)·1 da′，r = (0, 0, s)，s → 1，沿极轴积分，趋于 1 不趋于 0。',
    p3:
      '汉克尔变换：u(0, 0, h) = ∫₀^∞ e^{−kh}[bJ₁(kb) − aJ₁(ka)]dk，a = 3、b = 4√3、h = 4（不用泊松核）；' +
      '另用核在极坐标里积，再在直角坐标里用 ∬ 的格点求和粗核一遍（误差约 10⁻³）。交第一种的值。',
    p4:
      '径向方程两次积分：M(r) = ∫₀^r s²f ds，u(0) = ∫₀^∞ M(r)/r² dr；另在球坐标里直接对极角和半径积 f/(4πR)；' +
      '又在 (0.3, 0.2, 0.1)、(0.5, −0.4, 0.3)、(1.2, 0.3, 0) 三点核对径向解的 −Δu = f。三者差小于 10⁻⁹（差分核对 10⁻⁵），交第一种的值。',
  },
  compute() {
    // p1
    const r1: Vec = [0, 0, 2];
    const q1: Vec = [3, 0, 2];
    const rho1 = Math.hypot(r1[0] - q1[0], r1[1] - q1[1]);
    const v1 = -integrate((k) => besselJ(0, k * rho1) * Math.exp(-k * (r1[2] + q1[2])), 0, 12, 120) / (4 * Math.PI);
    const p1 = Phi3(r1, q1) + v1;
    // 同一个 v 用泊松核：边界值是 y ↦ −Φ(r − y)
    const v1b = poissonHalfSpace((x, y) => -Phi3(r1, [x, y, 0]), q1);
    check(Math.abs(Phi3(r1, q1) + v1b - p1) < 1e-9, `p1 泊松核 ${Phi3(r1, q1) + v1b} 和汉克尔变换 ${p1}`);
    check(Math.abs(imageG(r1, q1) - p1) < 1e-9, `p1 镜像点 ${imageG(r1, q1)} 和汉克尔变换 ${p1}`);
    // 泊松核本身：调和、总和是 1、收到边界值
    for (const p of [[0.3, 0.4, 0.7], [1, -1, 0.5], [0, 0, 2]] as Vec[]) {
      const K: F3 = ([x, y, z]) => z / (2 * Math.PI * Math.hypot(x - 0.2, y + 0.1, z) ** 3);
      check(Math.abs(laplacian(K, p, 1e-2)) < 1e-4, `泊松核在 ${p.join(',')} 处不调和`);
      check(Math.abs(poissonHalfSpace(() => 1, p) - 1) < 1e-10, '泊松核的总和不是 1');
    }
    const bump: F2 = (x, y) => Math.max(0, 1 - (x * x + y * y) / 4) ** 2;
    check(Math.abs(poissonHalfSpace(bump, [0.5, 0.3, 1e-3]) - bump(0.5, 0.3)) < 5e-3, '泊松核没有收到边界值');

    // p2
    // A：平面上的点源
    const uA: F1 = (s) => -Math.log(s / 3) / (2 * Math.PI);
    const uBad: F1 = (s) => -Math.log(s / 3) / Math.PI;
    const weak = (u: F1, c: [number, number], R: number): number => {
      // φ = (1 − d²/R²)⁴，d = |r − c| < R；Δφ 用解析式 φ = h(t)，t = d²：Δφ = 4h′ + 4t h″
      const lapPhi: F2 = (x, y) => {
        const t = (x - c[0]) ** 2 + (y - c[1]) ** 2;
        const w = 1 - t / (R * R);
        if (w <= 0) return 0;
        const h1 = (-4 / (R * R)) * w ** 3;
        const h2 = (12 / R ** 4) * w ** 2;
        return 4 * h1 + 4 * t * h2;
      };
      // 以原点为极点的极坐标
      const NA = 400;
      return integrate(
        (s) => {
          let m = 0;
          for (let k = 0; k < NA; k++) {
            const a = (2 * Math.PI * (k + 0.5)) / NA;
            m += lapPhi(s * Math.cos(a), s * Math.sin(a));
          }
          return -u(s) * s * (m * ((2 * Math.PI) / NA));
        },
        0,
        Math.hypot(c[0], c[1]) + R,
        200,
      );
    };
    const tests: { c: [number, number]; R: number }[] = [
      { c: [0.3, 0.1], R: 1 },
      { c: [-0.5, 0.8], R: 1.7 },
      { c: [2, 0.4], R: 1.2 }, // 原点不在圆里，φ(0) = 0
    ];
    const phi0 = ({ c, R }: { c: [number, number]; R: number }): number => Math.max(0, 1 - (c[0] ** 2 + c[1] ** 2) / R ** 2) ** 4;
    const A = tests.every((t) => Math.abs(weak(uA, t.c, t.R) - phi0(t)) < 1e-4);
    check(Math.abs(weak(uBad, tests[0].c, tests[0].R) - phi0(tests[0])) > 1e-2, 'p2 A 的对照没有分开');

    // B
    const rand = seededRandom(20261125);
    let minG = Infinity;
    for (let i = 0; i < 2000; i++) {
      const scale = 10 ** (4 * rand() - 2);
      const p: Vec = [scale * (2 * rand() - 1), scale * (2 * rand() - 1), scale * (rand() + 1e-3)];
      const near = 10 ** (4 * rand() - 3);
      let q: Vec = [p[0] + near * (2 * rand() - 1), p[1] + near * (2 * rand() - 1), p[2] + near * (2 * rand() - 1)];
      if (q[2] <= 0) q = [q[0], q[1], -q[2] + 1e-6];
      const d2 = dist(p, [q[0], q[1], -q[2]]) ** 2 - dist(p, q) ** 2;
      check(Math.abs(d2 - 4 * p[2] * q[2]) < 1e-6 * (1 + dist(p, [q[0], q[1], -q[2]]) ** 2), 'p2 B 距离的平方差');
      // 用 d2 > 0 判号，避免两个很接近的数相减
      minG = Math.min(minG, d2 > 0 ? imageG(p, q) : -1);
    }
    const B = minG > 0;

    // C
    const rC: Vec = [0.4, -0.3, 1.2];
    const GC: F3 = (q) => imageG(rC, q);
    let sources = 0;
    const balls: { c: Vec; R: number }[] = [{ c: rC, R: 0.2 }];
    for (let i = 0; i < 59; i++) {
      const z = 0.3 + 3 * rand();
      const c: Vec = [4 * rand() - 2, 4 * rand() - 2, z];
      const R = Math.min(0.25, 0.8 * z);
      if (Math.abs(dist(c, rC) - R) < 0.1) continue; // 球面太靠近点源时求积不准
      balls.push({ c, R });
    }
    for (const b of balls) {
      const f = outflow(GC, b.c, b.R);
      const inside = dist(b.c, rC) < b.R;
      check(Math.abs(f - (inside ? 1 : 0)) < 1e-4, `p2 C 小球 ${b.c.join(',')} 的通量 ${f}`);
    }
    // 互不相交地数：只有含 r 的小球有源；再看一个大球（落在 z′ > 0 里）的总量
    const big = outflow(GC, [0.4, -0.3, 3], 2.6);
    check(Math.abs(big - 1) < 1e-3, `p2 C 大球的通量 ${big}`);
    sources = Math.round(big);
    for (let i = 0; i < 200; i++) {
      const c: Vec = [4 * rand() - 2, 4 * rand() - 2, 0.1 + 3 * rand()];
      const d = dist(c, rC);
      if (d < 0.1) continue;
      check(Math.abs(laplacian(GC, c, 0.01 * Math.min(1, d))) * d ** 3 < 1e-4, `p2 C 在 ${c.join(',')} 处 Δ′G 不为零`);
    }
    const C = sources === 2;

    // D
    const gs: F2[] = [
      (x, y) => Math.exp(-(x * x + y * y)),
      (x, y) => (x * x + y * y < 1 ? 1 : 0),
      (x, y) => Math.max(0, 1 - 25 * ((x - 1) ** 2 + (y + 0.5) ** 2)),
      (x, y) => (Math.abs(x) < 1 && Math.abs(y) < 0.5 ? x * x + 1 : 0),
      () => 1,
    ];
    let minU = Infinity;
    for (let i = 0; i < 200; i++) {
      const p: Vec = [4 * rand() - 2, 4 * rand() - 2, 10 ** (3 * rand() - 2)];
      for (const g of gs) minU = Math.min(minU, poissonHalfSpace(g, p));
      // 核在随机点上的符号（格点求和的误差不会改变它）
      check(p[2] / (2 * Math.PI * Math.hypot(p[0] - 1, p[1] + 0.5, p[2]) ** 3) > 0, 'p2 D 核的符号');
    }
    const D = minU >= 0;

    // E：单位球面上 ∮ Φ(r − r′)·∂u/∂n da′，∂u/∂n = 1，u = 0，Δ′u = 0；r = (0, 0, s) 绕极轴对称
    const layer = (s: number): number => integrate((mu) => (2 * Math.PI) / (4 * Math.PI * Math.sqrt(1 + s * s - 2 * s * mu)), -1, 1, 400);
    const E0 = [0.9, 0.99, 0.999].map(layer);
    const E = Math.abs(E0[2]) < 1e-2;
    check(E0.every((x) => Math.abs(x - 1) < 1e-3), `p2 E 球面上的积分 ${E0.join(', ')}（应都是 1）`);

    const p2: number[] = [];
    [A, B, C, D, E].forEach((ok, i) => {
      if (ok) p2.push(i + 1);
    });

    // p3
    const a3 = 3;
    const b3 = 4 * Math.sqrt(3);
    const h3 = 4;
    const p3 = integrate((k) => Math.exp(-k * h3) * (b3 * besselJ(1, k * b3) - a3 * besselJ(1, k * a3)), 0, 10, 200);
    const ring: F2 = (x, y) => {
      const s = Math.hypot(x, y);
      return s > a3 && s < b3 ? 1 : 0;
    };
    const p3b = poissonHalfSpace(ring, [0, 0, h3], [a3, b3]);
    check(Math.abs(p3b - p3) < 1e-9, `p3 极坐标里的核 ${p3b} 和汉克尔变换 ${p3}`);
    // 直角坐标格点求和
    const N3 = 1600;
    const L3 = 7;
    const d3 = (2 * L3) / N3;
    let p3c = 0;
    for (let i = 0; i < N3; i++)
      for (let j = 0; j < N3; j++) {
        const x = -L3 + (i + 0.5) * d3;
        const y = -L3 + (j + 0.5) * d3;
        const s2 = x * x + y * y;
        if (s2 > a3 * a3 && s2 < b3 * b3) p3c += (h3 / (2 * Math.PI * (s2 + h3 * h3) ** 1.5)) * d3 * d3;
      }
    check(Math.abs(p3c - p3) < 1e-3, `p3 格点求和 ${p3c}`);

    // p4
    const f4: F1 = (s) => (s <= 1 ? (1 - s * s) ** 2 : 0);
    const M4: F1 = (s) => (s <= 1 ? integrate((t) => t * t * f4(t), 0, s, 4) : integrate((t) => t * t * f4(t), 0, 1, 4));
    const total = M4(1);
    // u(r) = ∫_r^∞ M(t)/t² dt；r < 1 时分两段，t > 1 时 M 是常数
    const u4: F1 = (s) => (s >= 1 ? total / s : integrate((t) => M4(t) / (t * t), s, 1, 8) + total);
    const p4 = integrate((t) => M4(t) / (t * t), 0, 1, 8) + total;
    // 球坐标直接积：∫∫ f/(4πt)·2πt² sin w dt dw = ∫∫ ½ t f sin w dt dw（t 是半径，w 是极角）
    const p4b = integrate((w) => integrate((t) => 0.5 * t * f4(t) * Math.sin(w), 0, 1, 4), 0, Math.PI, 8);
    check(Math.abs(p4b - p4) < 1e-9, `p4 直接积 ${p4b} 和径向方程 ${p4}`);
    for (const p of [[0.3, 0.2, 0.1], [0.5, -0.4, 0.3], [1.2, 0.3, 0]] as Vec[]) {
      const s = Math.hypot(...p);
      const res = laplacian((q) => u4(Math.hypot(...q)), p, 1e-2) + f4(s);
      check(Math.abs(res) < 1e-5, `p4 在 ${p.join(',')} 处 Δu + f = ${res}`);
    }
    check(Math.abs(u4(1e4)) < 1e-4, 'p4 远处趋于零');

    console.log(
      `  （核对：p1 镜像 ${imageG(r1, q1).toPrecision(10)}、泊松核 ${(Phi3(r1, q1) + v1b).toPrecision(10)}；p2 A ${A}、B 最小 ${minG.toExponential(2)}、C 大球通量 ${big.toPrecision(8)}、` +
        `D 最小 ${minU.toExponential(2)}、E 球面积分 ${E0.map((x) => x.toFixed(6)).join(' ')}；p3 核 ${p3b.toPrecision(10)}、格点 ${p3c.toPrecision(6)}；p4 直接积 ${p4b.toPrecision(10)}）`,
    );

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
