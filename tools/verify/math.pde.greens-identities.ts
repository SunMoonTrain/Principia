// 独立验算 math.pde.greens-identities 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 共用的办法：
//   ∇u、Δu 用中心差分；球面、长方体表面、平面闭曲线上的积分用高斯-勒让德和等距梯形直接求（球面 cosθ 方向高斯点、方位角等距点，
//   对次数不太高的多项式准到舍入误差）；外法向由几何给出，另从区域里面用单侧差分核对法向导数。
// 单独运行：npx tsx tools/verify/math.pde.greens-identities.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendreRule, seededRandom } from './math.analysis._numeric.ts';

type V3 = [number, number, number];
type V2 = [number, number];
type F3 = (p: V3) => number;
type F2 = (p: V2) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

const RULE = gaussLegendreRule(24);

/** [a, b] 上的 24 点高斯-勒让德积分，等分 m 段。 */
function quad(f: (x: number) => number, a: number, b: number, m = 1): number {
  let s = 0;
  const h = (b - a) / m;
  for (let j = 0; j < m; j++) {
    const c = a + (j + 0.5) * h;
    for (let i = 0; i < RULE.nodes.length; i++) s += RULE.weights[i] * f(c + (h / 2) * RULE.nodes[i]);
  }
  return (s * h) / 2;
}

/** 三元函数的梯度（四阶中心差分）。 */
function grad3(u: F3, p: V3, h = 1e-3): V3 {
  return [0, 1, 2].map((i) => {
    const at = (d: number): number => {
      const q = [...p] as V3;
      q[i] += d;
      return u(q);
    };
    return (-at(2 * h) + 8 * at(h) - 8 * at(-h) + at(-2 * h)) / (12 * h);
  }) as V3;
}

/** 三元函数的 Δu（四阶中心差分）。 */
function lap3(u: F3, p: V3, h = 2e-2): number {
  let s = 0;
  for (let i = 0; i < 3; i++) {
    const at = (d: number): number => {
      const q = [...p] as V3;
      q[i] += d;
      return u(q);
    };
    s += (-at(2 * h) + 16 * at(h) - 30 * at(0) + 16 * at(-h) - at(-2 * h)) / (12 * h * h);
  }
  return s;
}

function grad2(u: F2, p: V2, h = 1e-3): V2 {
  return [0, 1].map((i) => {
    const at = (d: number): number => {
      const q = [...p] as V2;
      q[i] += d;
      return u(q);
    };
    return (-at(2 * h) + 8 * at(h) - 8 * at(-h) + at(-2 * h)) / (12 * h);
  }) as V2;
}

function lap2(u: F2, p: V2, h = 1e-2): number {
  let s = 0;
  for (let i = 0; i < 2; i++) {
    const at = (d: number): number => {
      const q = [...p] as V2;
      q[i] += d;
      return u(q);
    };
    s += (-at(2 * h) + 16 * at(h) - 30 * at(0) + 16 * at(-h) - at(-2 * h)) / (12 * h * h);
  }
  return s;
}

const dot3 = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** 球面上的点连同外法向（sign = −1 时法向指向球心，用于球壳的内表面）。 */
type SurfacePoint = { p: V3; n: V3; w: number };

function sphere(center: V3, a: number, sign = 1, NA = 64): SurfacePoint[] {
  const out: SurfacePoint[] = [];
  for (let i = 0; i < RULE.nodes.length; i++) {
    const mu = RULE.nodes[i];
    const st = Math.sqrt(1 - mu * mu);
    for (let k = 0; k < NA; k++) {
      const ph = (2 * Math.PI * (k + 0.5)) / NA;
      const d: V3 = [st * Math.cos(ph), st * Math.sin(ph), mu];
      out.push({
        p: [center[0] + a * d[0], center[1] + a * d[1], center[2] + a * d[2]],
        n: [sign * d[0], sign * d[1], sign * d[2]],
        w: RULE.weights[i] * ((2 * Math.PI) / NA) * a * a,
      });
    }
  }
  return out;
}

/** 长方体 [0,A]×[0,B]×[0,C] 的六个面。 */
function box(dims: V3): SurfacePoint[][] {
  const faces: SurfacePoint[][] = [];
  for (let axis = 0; axis < 3; axis++) {
    for (const side of [0, 1]) {
      const [b, c] = [(axis + 1) % 3, (axis + 2) % 3];
      const pts: SurfacePoint[] = [];
      for (let i = 0; i < RULE.nodes.length; i++) {
        for (let j = 0; j < RULE.nodes.length; j++) {
          const p: V3 = [0, 0, 0];
          p[axis] = side * dims[axis];
          p[b] = (dims[b] / 2) * (1 + RULE.nodes[i]);
          p[c] = (dims[c] / 2) * (1 + RULE.nodes[j]);
          const n: V3 = [0, 0, 0];
          n[axis] = side === 1 ? 1 : -1;
          pts.push({ p, n, w: (RULE.weights[i] * RULE.weights[j] * dims[b] * dims[c]) / 4 });
        }
      }
      faces.push(pts);
    }
  }
  return faces;
}

const surfaceIntegral = (pts: SurfacePoint[], f: (s: SurfacePoint) => number): number => pts.reduce((acc, s) => acc + s.w * f(s), 0);
const normalDerivative = (u: F3, s: SurfacePoint): number => dot3(grad3(u, s.p), s.n);

/** 平面闭曲线（逆时针给参数方程，等距梯形或分段高斯）上的点、外法向和弧长权。 */
type CurvePoint = { p: V2; n: V2; w: number };

function ellipse(a: number, b: number, sign = 1, N = 400): CurvePoint[] {
  return Array.from({ length: N }, (_, k) => {
    const t = (2 * Math.PI * (k + 0.5)) / N;
    const p: V2 = [a * Math.cos(t), b * Math.sin(t)];
    const d: V2 = [-a * Math.sin(t), b * Math.cos(t)];
    const l = Math.hypot(d[0], d[1]);
    return { p, n: [(sign * d[1]) / l, (-sign * d[0]) / l] as V2, w: (l * 2 * Math.PI) / N };
  });
}

function rectangle(x0: number, x1: number, y0: number, y1: number): CurvePoint[] {
  const out: CurvePoint[] = [];
  for (let i = 0; i < RULE.nodes.length; i++) {
    const x = (x0 + x1) / 2 + ((x1 - x0) / 2) * RULE.nodes[i];
    const y = (y0 + y1) / 2 + ((y1 - y0) / 2) * RULE.nodes[i];
    const wx = (RULE.weights[i] * (x1 - x0)) / 2;
    const wy = (RULE.weights[i] * (y1 - y0)) / 2;
    out.push({ p: [x, y0], n: [0, -1], w: wx }, { p: [x, y1], n: [0, 1], w: wx });
    out.push({ p: [x0, y], n: [-1, 0], w: wy }, { p: [x1, y], n: [1, 0], w: wy });
  }
  return out;
}

const curveIntegral = (pts: CurvePoint[], f: (s: CurvePoint) => number): number => pts.reduce((acc, s) => acc + s.w * f(s), 0);
const normalDerivative2 = (u: F2, s: CurvePoint): number => {
  const g = grad2(u, s.p);
  return g[0] * s.n[0] + g[1] * s.n[1];
};

export const verification: Verification = {
  lesson: 'math.pde.greens-identities',
  notes: {
    p1:
      '办法一：在 {1, x} 上写出第二恒等式，由三个量解出灯的 x 坐标。' +
      '办法二：真造一个例子。球 |r| < a 的表面按 ∂u/∂n = −βu 散热，点源强 20 放在 (1.5, 0.4, −0.3)，用球谐展开写出 u，在球面上数值积分三个量；取 βa = 7/8 时正好是题面的 −20、−14、16，说明数据取得到。' +
      '再换 a、β、灯的位置各三组，由数值积分反推的位置都对。',
    p2:
      'A：反例 u = x，单位球里 Δu = 0，(1, 0, 0) 处法向导数是 1，错。' +
      'B：四块区域（半径 1.3、球心不在原点的球，长方体，球壳 1 < r < 2，分开的两个球）上各取 −Δu = 1 的函数' +
      '（−r²/6、−x²/2 加随机的调和多项式，球壳里再加 1/r），数值积分都等于体积的相反数，对。' +
      'C：同样的区域上随机的调和函数 ∮∂u/∂n 都是 0，而 ∮1 是面积、大于 0，一个也没有，错。' +
      'D：圆盘、椭圆、矩形、圆环（内圆的外法向指向圆心）上，调和函数 Re z^k、Im z^k、e^x cos y、e^{2y} sin 2x、圆环上的 ln r，两两配对，积分都是 0；' +
      '另取不调和的 u = x² 在椭圆上得非零值，说明检验有分辨力；对。' +
      'E：反例 u = 1，单位球里 Δu = 0，∮u∂u/∂n = 0，u 不恒为 0，错。',
    p3:
      '（1）按球壳数值积分整个球的发热，除以表面流走的热（球面数值积分）。' +
      '（2）二分厚度 H，使外层的发热等于流走的；再解径向方程核对：u′(r) 由里往外数值积分，地面处的 −κu′ 等于 0.0625，地面往下每千米正好升 25 度，层以下 u′ = 0。平的近似给 25.0 千米。',
    p4:
      'u 调和、球面上等于 x²：u = 1/3 + x² − r²/3（差分核对 Δu = 0、球面上等于 x²；另用三维泊松积分在三个内点核对），' +
      '直接求 ∮(x² − y²)∂u/∂n。再和第二恒等式给的 ∮x²·∂(x² − y²)/∂n = 2(4π/5 − 4π/15) 核对，题面给的两个积分也数值核对。',
  },
  compute() {
    const rand = seededRandom(20261125);

    // ---------------- p1 ----------------
    const locate = (I0: number, Ix: number, Jx: number): number => (Ix - Jx) / I0; // −P = I0，−x₀P = Ix − Jx
    const p1 = locate(-20, -14, 16);
    /** 球里点源、表面 ∂u/∂n = −βu：u = P[1/(4π|r − s|) + Σ c_l r^l P_l(cosγ)]，逐阶解 c_l，再在球面上积三个量。 */
    const lampData = (a: number, beta: number, s: V3, P: number): V3 => {
      const d = Math.hypot(...s);
      const LMAX = 80;
      const pts = sphere([0, 0, 0], a);
      let I0 = 0;
      let Ix = 0;
      let Jx = 0;
      for (const q of pts) {
        const cg = dot3(q.p, s) / (a * d);
        let [pm, pl] = [0, 1]; // P_{l−1}、P_l
        let u = 0;
        let un = 0;
        for (let l = 0; l <= LMAX; l++) {
          // 源的第 l 阶在 r 处是 d^l/(4π r^{l+1})
          const src = d ** l / (4 * Math.PI * a ** (l + 1));
          const dsrc = (-(l + 1) * src) / a;
          const reg = -(dsrc + beta * src) / (l / a + beta); // c_l a^l
          u += P * (src + reg) * pl;
          un += P * (dsrc + (l / a) * reg) * pl;
          [pm, pl] = [pl, ((2 * l + 1) * cg * pl - l * pm) / (l + 1)];
        }
        I0 += q.w * un;
        Ix += q.w * q.p[0] * un;
        Jx += q.w * u * q.n[0];
      }
      return [I0, Ix, Jx];
    };
    const ex1 = lampData(4, 7 / 32, [1.5, 0.4, -0.3], 20);
    check(Math.abs(ex1[0] + 20) < 1e-8 && Math.abs(ex1[1] + 14) < 1e-8 && Math.abs(ex1[2] - 16) < 1e-8, `p1 造的例子 ${ex1.join('、')}`);
    for (const [a, beta, s, P] of [
      [3, 0.2, [1.1, -0.7, 0.2], 5],
      [5, 2, [-2.3, 0.6, 1.4], 12],
      [2, 0.05, [0.4, 0.3, -0.9], 1],
    ] as [number, number, V3, number][]) {
      check(Math.abs(locate(...lampData(a, beta, s, P)) - s[0]) < 1e-6, 'p1 别的球、别的灯');
    }

    // ---------------- p2 ----------------
    // 随机的调和多项式（次数不超过 3）
    const harmonicBasis: F3[] = [
      ([x]) => x,
      ([, y]) => y,
      ([, , z]) => z,
      ([x, y]) => x * y,
      ([, y, z]) => y * z,
      ([x, , z]) => x * z,
      ([x, y]) => x * x - y * y,
      ([x, y, z]) => 2 * z * z - x * x - y * y,
      ([x, y]) => x * x * x - 3 * x * y * y,
      ([x, y, z]) => x * y * z,
    ];
    const randomHarmonic = (): F3 => {
      const c = harmonicBasis.map(() => 2 * rand() - 1);
      return (p) => harmonicBasis.reduce((s, f, i) => s + c[i] * f(p), 0);
    };
    type Region = { name: string; surface: SurfacePoint[]; volume: number; extra: F3; interior: V3[] };
    const regions: Region[] = [
      { name: '球', surface: sphere([0.3, -0.2, 0.5], 1.3), volume: (4 / 3) * Math.PI * 1.3 ** 3, extra: () => 0, interior: [[0.3, 0.1, 0.4], [0.9, -0.2, 0.8]] },
      { name: '长方体', surface: box([1, 2, 3]).flat(), volume: 6, extra: () => 0, interior: [[0.3, 1.1, 2.2], [0.7, 0.4, 0.9]] },
      {
        name: '球壳',
        surface: [...sphere([0, 0, 0], 2), ...sphere([0, 0, 0], 1, -1)],
        volume: (4 / 3) * Math.PI * (8 - 1),
        extra: ([x, y, z]) => 1 / Math.hypot(x, y, z),
        interior: [[1.1, 0.7, -0.4], [0.2, -1.4, 0.6]],
      },
      {
        name: '分开的两个球',
        surface: [...sphere([0, 0, 0], 1), ...sphere([5, 0, 0], 2)],
        volume: (4 / 3) * Math.PI * (1 + 8),
        extra: () => 0,
        interior: [[0.2, 0.1, 0.3], [5.4, 0.6, -0.8]],
      },
    ];
    // A
    const uA: F3 = ([x]) => x;
    const lapA = Math.max(...[[0.1, 0.2, 0.3], [-0.4, 0.5, 0.1]].map((q) => Math.abs(lap3(uA, q as V3))));
    const dnA = normalDerivative(uA, { p: [1, 0, 0], n: [1, 0, 0], w: 1 });
    const A = !(lapA < 1e-9 && Math.abs(dnA) > 0.5);
    // B、C
    let B = true;
    let C = false; // 有没有一个调和函数做得到
    let maxB = 0;
    let maxC = 0;
    for (const reg of regions) {
      for (let k = 0; k < 4; k++) {
        const H = randomHarmonic();
        const particular: F3 = k % 2 === 0 ? ([x, y, z]) => -(x * x + y * y + z * z) / 6 : ([x]) => (-x * x) / 2;
        const u: F3 = (p) => particular(p) + H(p) + reg.extra(p);
        for (const q of reg.interior) check(Math.abs(lap3(u, q) + 1) < 1e-5, `p2 B ${reg.name}：−Δu ≠ 1（${-lap3(u, q)}）`);
        const flux = surfaceIntegral(reg.surface, (s) => normalDerivative(u, s));
        maxB = Math.max(maxB, Math.abs(flux + reg.volume));
        if (Math.abs(flux + reg.volume) > 1e-6) B = false;
        const h: F3 = (p) => H(p) + reg.extra(p);
        const fluxH = surfaceIntegral(reg.surface, (s) => normalDerivative(h, s));
        const area = surfaceIntegral(reg.surface, () => 1);
        check(area > 1, 'p2 C 面积为正');
        maxC = Math.max(maxC, Math.abs(fluxH));
        if (Math.abs(fluxH - area) < 1e-6) C = true;
      }
    }
    check(maxC < 1e-6, `p2 C 调和函数的总通量 ${maxC}`);
    // D
    type Plane = { name: string; curve: CurvePoint[]; fns: F2[]; interior: V2[] };
    const common: F2[] = [
      ([x]) => x,
      ([x, y]) => x * x - y * y,
      ([x, y]) => 2 * x * y,
      ([x, y]) => x ** 3 - 3 * x * y * y,
      ([x, y]) => x ** 4 - 6 * x * x * y * y + y ** 4,
      ([x, y]) => Math.exp(x) * Math.cos(y),
      ([x, y]) => Math.exp(2 * y) * Math.sin(2 * x),
    ];
    const logR: F2 = ([x, y]) => Math.log(Math.hypot(x, y));
    const planes: Plane[] = [
      { name: '圆盘', curve: ellipse(1, 1), fns: common, interior: [[0.2, 0.3], [-0.4, 0.1]] },
      { name: '椭圆', curve: ellipse(1.7, 0.8), fns: common, interior: [[0.9, 0.2], [-0.4, 0.1]] },
      { name: '矩形', curve: rectangle(-0.5, 1.2, 0.3, 1.1), fns: common, interior: [[0.9, 0.5], [-0.2, 0.8]] },
      { name: '圆环', curve: [...ellipse(2, 2), ...ellipse(1, 1, -1)], fns: [...common, logR], interior: [[1.2, 0.7], [-0.4, 1.3]] },
    ];
    let D = true;
    let maxD = 0;
    for (const pl of planes) {
      for (const f of pl.fns) for (const q of pl.interior) check(Math.abs(lap2(f, q)) < 1e-4, `p2 D ${pl.name}：取的函数不调和`);
      for (const u of pl.fns) {
        for (const v of pl.fns) {
          const val = curveIntegral(pl.curve, (s) => u(s.p) * normalDerivative2(v, s) - v(s.p) * normalDerivative2(u, s));
          maxD = Math.max(maxD, Math.abs(val));
          if (Math.abs(val) > 1e-6) D = false;
        }
      }
    }
    const nonHarmonic = curveIntegral(planes[1].curve, (s) => s.p[0] ** 2 * 1 * normalDerivative2(([x, y]) => x * x - y * y, s) - (s.p[0] ** 2 - s.p[1] ** 2) * normalDerivative2(([x]) => x * x, s));
    check(Math.abs(nonHarmonic) > 0.1, `p2 D 的检验没有分辨力：${nonHarmonic}`);
    // E
    const uE: F3 = () => 1;
    const ball = sphere([0, 0, 0], 1);
    const energyE = surfaceIntegral(ball, (s) => uE(s.p) * normalDerivative(uE, s));
    const E = !(Math.abs(lap3(uE, [0.1, 0.2, 0.3])) < 1e-12 && Math.abs(energyE) < 1e-12 && uE([0.1, 0.2, 0.3]) !== 0);

    const p2: number[] = [];
    [A, B, C, D, E].forEach((ok, i) => {
      if (ok) p2.push(i + 1);
    });

    // ---------------- p3 ----------------
    const RE = 6.371e6;
    const qRock = 2.5e-6;
    const kRock = 2.5;
    const grad = 25 / 1000;
    const heatFrom = (r0: number): number => quad((r) => 4 * Math.PI * r * r * qRock, r0, RE, 20);
    const lost = surfaceIntegral(sphere([0, 0, 0], RE), () => kRock * grad);
    const ratio3 = heatFrom(0) / lost;
    let [hLo, hHi] = [0, RE];
    for (let k = 0; k < 200; k++) {
      const m = (hLo + hHi) / 2;
      if (heatFrom(RE - m) < lost) hLo = m;
      else hHi = m;
    }
    const H3 = (hLo + hHi) / 2;
    // 径向方程 −(1/r²)(r²u′)′ = q/κ，从球心往外用四阶龙格-库塔积 y = r²u′
    let y3 = 0;
    const N3 = 20000;
    const r3 = RE - H3;
    const dr3 = H3 / N3;
    const rhs = (r: number): number => (-r * r * qRock) / kRock;
    for (let i = 0; i < N3; i++) {
      const r = r3 + i * dr3;
      y3 += (dr3 * (rhs(r) + 4 * rhs(r + dr3 / 2) + rhs(r + dr3))) / 6;
    }
    check(Math.abs(y3 / RE ** 2 + grad) < 1e-9, `p3 地面的 u′ = ${y3 / RE ** 2}`);
    check(Math.abs(H3 / 1000 - 25) < 0.2, 'p3 平的近似');

    // ---------------- p4 ----------------
    const u4: F3 = ([x, y, z]) => 1 / 3 + x * x - (x * x + y * y + z * z) / 3;
    const unit = sphere([0, 0, 0], 1);
    for (let k = 0; k < 8; k++) {
      const q: V3 = [rand() - 0.5, rand() - 0.5, rand() - 0.5];
      check(Math.abs(lap3(u4, q)) < 1e-6, 'p4 u 调和');
    }
    check(Math.max(...unit.map((s) => Math.abs(u4(s.p) - s.p[0] ** 2))) < 1e-12, 'p4 球面上 u = x²');
    // 三维泊松积分（单位球）：u(r) = (1/4π)∮ (1 − |r|²)/|r − s|³ g(s) da
    const fine = sphere([0, 0, 0], 1, 1, 128);
    for (const q of [[0.2, 0.1, -0.1], [-0.15, 0.25, 0.05], [0, 0.2, 0.2]] as V3[]) {
      const r2 = dot3(q, q);
      const val = surfaceIntegral(fine, (s) => ((1 - r2) / (4 * Math.PI * Math.hypot(q[0] - s.p[0], q[1] - s.p[1], q[2] - s.p[2]) ** 3)) * s.p[0] ** 2);
      check(Math.abs(val - u4(q)) < 1e-8, `p4 泊松积分 ${val}、闭式 ${u4(q)}`);
    }
    const p4 = surfaceIntegral(unit, (s) => (s.p[0] ** 2 - s.p[1] ** 2) * normalDerivative(u4, s));
    const x4 = surfaceIntegral(unit, (s) => s.p[0] ** 4);
    const x2y2 = surfaceIntegral(unit, (s) => s.p[0] ** 2 * s.p[1] ** 2);
    check(Math.abs(x4 - (4 * Math.PI) / 5) < 1e-10 && Math.abs(x2y2 - (4 * Math.PI) / 15) < 1e-10, 'p4 题面给的两个积分');
    const viaIdentity = surfaceIntegral(unit, (s) => s.p[0] ** 2 * normalDerivative(([x, y]) => x * x - y * y, s));
    check(Math.abs(viaIdentity - 2 * (x4 - x2y2)) < 1e-8 && Math.abs(viaIdentity - p4) < 1e-8, `p4 第二恒等式 ${viaIdentity}、直接算 ${p4}`);

    console.log(
      `  （核对：p1 造的例子 ${ex1.map((v) => v.toPrecision(8)).join('、')}；p2 B 最大偏差 ${maxB.toExponential(1)}、C 调和函数总通量最大 ${maxC.toExponential(1)}、D 最大 ${maxD.toExponential(1)}（不调和的对照 ${nonHarmonic.toPrecision(4)}）；` +
        `p3 倍数 ${ratio3.toPrecision(8)}、厚 ${(H3 / 1000).toPrecision(8)} 千米；p4 直接算 ${p4.toPrecision(12)}、第二恒等式 ${viaIdentity.toPrecision(12)}）`,
    );

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [ratio3, H3 / 1000] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
