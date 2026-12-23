// 独立验算 physics.general-relativity.linearized-gravity 的 p1–p4（简单题、中等题）。
// 不套讲解的 h_{00} = 2Φ/c²、T_{μν}k^μk^ν、2GJ/(c³r)：曲率、克里斯托费尔符号一律由度规用数值差分算（保留 ΓΓ）。
// p1 光束用严格的平面波阵面解 ds² = c²dt² − dx² − dz² + H(x,y)(c dt − dz)²，细线用弱场度规。
//    能量由爱因斯坦张量反推，再在截面上加起来，和旁边石头、弱光的横向加速度比；
// p2 每一项乘上很小的系数，直接算完整的黎曼张量，看一次项是不是零；
// p3 面积半径由球面的面积、尺长由度规积分得来，一次项的度规和严格的史瓦西解（各向同性坐标）各算一遍；
// p4 匀速转动的均匀球，动量密度对 1/距离 做三重数值积分得 h_{0i}，再由克里斯托费尔符号读陀螺的进动。
// 单独运行：npx tsx tools/verify/physics.general-relativity.linearized-gravity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
type Metric = (x: V) => M;

const N = [0, 1, 2, 3];
const ETA = [1, -1, -1, -1];
const G = 6.674e-11;
const C = 2.998e8;

function inverse(m: M): M {
  const a = m.map((r, i) => [...r, ...N.map((j) => (i === j ? 1 : 0))]);
  for (const c of N) {
    let p = c;
    for (let r = c + 1; r < 4; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
    [a[c], a[p]] = [a[p], a[c]];
    const pivot = a[c][c];
    a[c] = a[c].map((x) => x / pivot);
    for (const r of N) {
      if (r === c) continue;
      const f = a[r][c];
      a[r] = a[r].map((x, k) => x - f * a[c][k]);
    }
  }
  return a.map((r) => r.slice(4));
}

const shift = (x: V, i: number, e: number): V => x.map((v, k) => (k === i ? v + e : v));

/** Γ^m_{ik}，五点差商 */
function gamma(g: Metric, x: V, h: number): number[][][] {
  const inv = inverse(g(x));
  const dg = N.map((i) => {
    const [p1, m1, p2, m2] = [h, -h, 2 * h, -2 * h].map((e) => g(shift(x, i, e)));
    return N.map((a) => N.map((b) => (8 * (p1[a][b] - m1[a][b]) - p2[a][b] + m2[a][b]) / (12 * h)));
  });
  return N.map((m) => N.map((i) => N.map((k) =>
    N.reduce((s, l) => s + (inv[m][l] * (dg[i][k][l] + dg[k][i][l] - dg[l][i][k])) / 2, 0))));
}

/** R^r_{smn}（完整的式子） */
function riemann(g: Metric, x: V, h: number): number[][][][] {
  const c = gamma(g, x, h);
  const d = N.map((i) => {
    const [p1, m1, p2, m2] = [h, -h, 2 * h, -2 * h].map((e) => gamma(g, shift(x, i, e), h));
    return N.map((r) => N.map((a) => N.map((b) => (8 * (p1[r][a][b] - m1[r][a][b]) - p2[r][a][b] + m2[r][a][b]) / (12 * h))));
  });
  return N.map((r) => N.map((s) => N.map((m) => N.map((n) =>
    d[m][r][n][s] - d[n][r][m][s] + N.reduce((q, l) => q + c[r][m][l] * c[l][n][s] - c[r][n][l] * c[l][m][s], 0)))));
}

/** G_{μν} */
function einstein(g: Metric, x: V, h: number): M {
  const rm = riemann(g, x, h);
  const ric = N.map((s) => N.map((n) => N.reduce((q, r) => q + rm[r][s][r][n], 0)));
  const g0 = g(x);
  const inv = inverse(g0);
  const R = N.reduce((q, i) => q + N.reduce((p, j) => p + inv[i][j] * ric[i][j], 0), 0);
  return N.map((i) => N.map((j) => ric[i][j] - (R * g0[i][j]) / 2));
}

/** 横向的坐标加速度 d²x/dt²（单位 c = 1），起初横向速度是零 */
function push(g: Metric, x: V, k: V, h: number): number {
  const c = gamma(g, x, h);
  return -N.reduce((q, m) => q + N.reduce((p, n) => p + c[1][m][n] * k[m] * k[n], 0), 0);
}

const flat = (add: (x: V) => [number, number, number][]): Metric => (x) => {
  const m = N.map((i) => N.map((j) => (i === j ? ETA[i] : 0)));
  for (const [i, j, v] of add(x)) {
    m[i][j] += v;
    if (i !== j) m[j][i] += v;
  }
  return m;
};

/** [0,b] 上的辛普森 */
function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** [−1,1] 上的高斯–勒让德节点和权 */
function legendre(n: number): [number, number][] {
  return Array.from({ length: n }, (_, i) => {
    let x = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5));
    let d = 0;
    for (let t = 0; t < 50; t++) {
      let [a, b] = [1, x];
      for (let k = 2; k <= n; k++) [a, b] = [b, ((2 * k - 1) * x * b - (k - 1) * a) / k];
      d = (n * (x * b - a)) / (x * x - 1);
      x -= b / d;
    }
    return [x, 2 / ((1 - x * x) * d * d)];
  });
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.linearized-gravity',
  notes: {
    p1: '（倍数由数值差分得来，取整）光束：严格解里 G₀₀ 的截面积分给出每米的能量。细线：弱场度规同样积分。各除以石头、迎面光的加速度，比出要多重的线；功率除以 c³ 是光束每米的质量。',
    p2: 'A、B、E 在随机点上线性的黎曼张量不为零，C、D 处处是零（系数减到 1/10，剩下的按平方缩，是二次项）。',
    p3: '一次项的度规和各向同性坐标的严格史瓦西解各算一遍，三位有效数字相同。',
    p4: '均匀球每一小块的 ρv 对 1/距离积分得 h_{0i}，进动率取 −cΓ^x_{0y}；积分出的 J 归一到题面的 J。',
  },
  compute() {
    // ---- p1：势 s·ln(1+ρ²)/2 的光滑细束，离轴 3
    const s = 1e-5;
    const pot = (x: V) => (s * Math.log(1 + x[1] ** 2 + x[2] ** 2)) / 2;
    const beam = flat((x) => [[0, 0, pot(x)], [3, 3, pot(x)], [0, 3, -pot(x)]]);
    const wire = flat((x) => N.map((i): [number, number, number] => [i, i, pot(x)]));
    const mid = [0.3, 0.7, 0.2, 0.4];
    const gb = einstein(beam, mid, 0.02);
    // 光束：T^{00} = T^{03} = T^{33}，下标 T_{03} = −T_{00}，其余是零
    check(Math.abs(gb[0][3] / gb[0][0] + 1) < 1e-3 && Math.abs(gb[3][3] / gb[0][0] - 1) < 1e-3 && Math.abs(gb[1][1] / gb[0][0]) < 1e-3, 'p1 光束的源');
    const gw = einstein(wire, mid, 0.02);
    check([1, 2, 3].every((i) => Math.abs(gw[i][i] / gw[0][0]) < 1e-3 && Math.abs(gw[0][i] / gw[0][0]) < 1e-3), 'p1 细线只有质量');
    // 半径 3 以内每米的能量（同一个常数倍）
    const line = (g: Metric) => simpson((r) => 2 * Math.PI * r * einstein(g, [0, r, 0, 0], 0.02)[0][0], 0, 3, 60);
    const at = [0, 3, 0, 0];
    const per = (g: Metric, k: V) => push(g, at, k, 0.02) / line(g);
    const stone = per(beam, [1, 0, 0, 0]) / per(wire, [1, 0, 0, 0]);
    const facing = per(beam, [1, 0, 0, -1]) / per(wire, [1, 0, 0, -1]);
    check(Math.abs(per(beam, [1, 0, 0, 1])) < 1e-3 * Math.abs(per(wire, [1, 0, 0, 1])), 'p1 同向不受影响');
    const mu = 1.0e16 / C ** 3 / 1e-10;
    // 差商的误差在 1e-5 上下，倍数认准以后取整数
    check(Math.abs(stone - 2) < 1e-3 && Math.abs(facing - 4) < 1e-3, 'p1 倍数');
    const p1 = [Math.round(stone) * mu, Math.round(facing) * mu];

    // ---- p2
    const f = (t: number) => Math.sin(1.3 * t) + 0.4 * t * t;
    const list: ((x: V, a: number) => [number, number, number][])[] = [
      (x, a) => [[0, 0, a * (x[1] ** 2 + x[2] ** 2 - 2 * x[3] ** 2)]],
      (x, a) => [[0, 1, a * x[2] ** 2]],
      (x, a) => [[1, 1, a * Math.sin(1.7 * x[1])]],
      (x, a) => [[0, 0, 2 * a * f(x[0]) * x[1]]],
      (x, a) => [[2, 2, a * Math.cos(1.7 * (x[0] - x[1]))], [3, 3, -a * Math.cos(1.7 * (x[0] - x[1]))]],
    ];
    const points = [[0.2, 0.3, -0.4, 0.5], [0.7, -0.6, 0.1, 0.3], [-0.4, 0.5, 0.8, -0.2]];
    const size = (o: (x: V, a: number) => [number, number, number][], a: number) =>
      Math.max(...points.map((p) => Math.max(...riemann(flat((x) => o(x, a)), p, 0.03).flat(3).map(Math.abs)))) / a;
    const p2 = chosen(list.map((o) => {
      const [big, small] = [size(o, 1e-2), size(o, 1e-3)];
      const gauge = small < 0.02;
      if (gauge) check(big < 1e-6 || small / big < 0.2, 'p2 剩下的是二次项');
      else check(small > 0.5 && Math.abs(small / big - 1) < 0.1, 'p2 一次项不为零');
      return gauge;
    }));

    // ---- p3
    const m = (G * 1.989e30) / C ** 2;
    const r0 = 5.79e10;
    // 横着量的长度是坐标差的 1 + S 倍；S 只有 10⁻⁸，直接算 S，免得相减丢位数
    const scale: ((r: number) => number)[] = [
      (r) => Math.expm1(0.5 * Math.log1p((2 * m) / r)),
      (r) => Math.expm1(2 * Math.log1p(m / (2 * r))),
    ];
    const both = scale.map((S) => {
      const bigger = (r: number) => r * S(r); // R − r
      // 两点的 R 差 1 米：r 差 dr，dr + Δ(R−r) = 1；尺长 = (1 + S)·dr
      const slope = (bigger(r0 * 1.001) - bigger(r0 * 0.999)) / (0.002 * r0);
      return [bigger(r0) / 1e3, ((S(r0) - slope) / (1 + slope)) * 1e9];
    });
    const p3 = both[0].map((v, i) => agree(v, both[1][i], 'p3 两种度规', 1e-4));

    // ---- p4：球半径取 1，角速度取 1，密度取 1
    const nf = 48;
    const cells: [V, V, number][] = [];
    let J0 = 0;
    for (const [y, wr] of legendre(16)) for (const [u, wu] of legendre(48)) for (let k = 0; k < nf; k++) {
      const r = (1 + y) / 2;
      const a = (2 * Math.PI * (k + 0.5)) / nf;
      const w = (r * r * (wr / 2) * wu * 2 * Math.PI) / nf;
      const q = r * Math.sqrt(1 - u * u);
      const at3 = [q * Math.cos(a), q * Math.sin(a), r * u];
      const v = [-at3[1], at3[0], 0];
      cells.push([at3, v, w]);
      J0 += w * (at3[0] * v[1] - at3[1] * v[0]);
    }
    const Jgiven = 5.86e33;
    const R = 6.357e6;
    // −∇²h_{0i} = (−16πG/c⁴)T_{0i}，T_{0i} = −ρc v^i，所以 h_{0i} = (4G/c³)∫ρ v^i/距离
    const h0 = (x: V, i: number) =>
      ((4 * G) / C ** 3) * (Jgiven / J0 / R ** 2) * cells.reduce((q, [p, v, w]) => q + (w * v[i]) / Math.hypot(x[0] - p[0], x[1] - p[1], x[2] - p[2]), 0);
    // 极点外一点点，避开表面的格子；r³ 倍再换回极点
    const out = 1.5;
    const slope = (g: (e: number) => number, e = 0.01) => (8 * (g(e) - g(-e)) - g(2 * e) + g(-2 * e)) / (12 * e);
    const dxhy = slope((e) => h0([e, 0, out], 1));
    const dyhx = slope((e) => h0([0, e, out], 0));
    // Γ^x_{0y} = −½(∂_y h_{0x} − ∂_x h_{0y})；dS^x/dt = −cΓ^x_{0y}S^y，朝 +φ 转时 dS^x/dt = −ΩS^y
    const omega = ((C * 0.5 * (dxhy - dyhx)) / R) * out ** 3;
    const p4 = omega * 3.156e7 * 2.063e8;
    check(omega > 0, 'p4 和自转同向');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
