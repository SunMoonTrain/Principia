// 独立验算 physics.general-relativity.einstein-field-equations 的 p1–p4（简单题、中等题）。
// 不套讲解里的 4πG(ε+3p)/c²、R = −κT、Λc²r/3：曲率一律由度规用数值差分直接算。
// p1 一大团起初静止不了的水不好摆，改用两个现成的例子：正在匀称散开的尘埃（尺度因子由牛顿的能量守恒定），
//    和均匀水球里面的弱场度规（势由牛顿引力来）。两处的 R₀₀、R 应当一样；
// p2 逐条拿例子判，见 notes；
// p3 用密度均匀的星的准确内部解（中心 p/ε = 0.2），先数值核它的爱因斯坦张量确实是理想流体，再在中心读 R₀₀、量压强的降低；
// p4 先数值核「质点加 Λ」的静态度规满足 R_{μν} = −Λg_{μν}，再二分找静止的钟不需要支撑的地方。
// 单独运行：npx tsx tools/verify/physics.general-relativity.einstein-field-equations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
type Metric = (x: V) => M;

const N = [0, 1, 2, 3];
const diag = (d: V): M => N.map((i) => N.map((j) => (i === j ? d[i] : 0)));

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

/** 五点差商 */
function diff(f: (x: V) => number, x: V, i: number, h: number): number {
  const at = (e: number) => f(x.map((v, k) => (k === i ? v + e : v)));
  return (8 * (at(h) - at(-h)) - at(2 * h) + at(-2 * h)) / (12 * h);
}

/** Γ^m_{ik} */
function gamma(g: Metric, x: V, h: number): number[][][] {
  const inv = inverse(g(x));
  const dg = N.map((i) => N.map((a) => N.map((b) => diff((y) => g(y)[a][b], x, i, h))));
  return N.map((m) => N.map((i) => N.map((k) => {
    let s = 0;
    for (const l of N) s += (inv[m][l] * (dg[i][k][l] + dg[k][i][l] - dg[l][i][k])) / 2;
    return s;
  })));
}

/** R_{kj} = R^i_{kij}，标量曲率，爱因斯坦张量（全是下标） */
function curvature(g: Metric, x: V, h = 4e-3): { ric: M; scalar: number; G: M } {
  const C = gamma(g, x, h);
  const dC = N.map((d) => {
    const at = (e: number) => gamma(g, x.map((v, k) => (k === d ? v + e : v)), h);
    const [p1, m1, p2, m2] = [at(h), at(-h), at(2 * h), at(-2 * h)];
    return N.map((m) => N.map((i) => N.map((k) => (8 * (p1[m][i][k] - m1[m][i][k]) - p2[m][i][k] + m2[m][i][k]) / (12 * h))));
  });
  const ric = N.map((k) => N.map((j) => {
    let s = 0;
    for (const i of N) {
      s += dC[i][i][j][k] - dC[j][i][i][k];
      for (const a of N) s += C[i][i][a] * C[a][j][k] - C[i][j][a] * C[a][i][k];
    }
    return s;
  }));
  const G0 = g(x);
  const inv = inverse(G0);
  let scalar = 0;
  for (const i of N) for (const j of N) scalar += inv[i][j] * ric[i][j];
  return { ric, scalar, G: N.map((i) => N.map((j) => ric[i][j] - (scalar * G0[i][j]) / 2)) };
}

/** 平直的空间按 a(t) 一起胀缩 */
const scaled = (a: (t: number) => number): Metric => (x) => diag([1, -(a(x[0]) ** 2), -(a(x[0]) ** 2), -(a(x[0]) ** 2)]);

/** 固定种子的伪随机数，-1 到 1 */
function seeded(seed: number): () => number {
  let x = seed;
  return () => {
    x = (x * 48271) % 2147483647;
    return (2 * x) / 2147483647 - 1;
  };
}

/** 密度均匀的球的内部解（G = c = 1），直角形式的坐标。A = √(1 − kR²)，k = 8πε/3。 */
function uniformStar(k: number, A: number): { g: Metric; p: (r: number) => number; eps: number } {
  const eps = (3 * k) / (8 * Math.PI);
  const B = (r: number) => Math.sqrt(1 - k * r * r);
  return {
    eps,
    p: (r) => (eps * (B(r) - A)) / (3 * A - B(r)),
    g: (x) => {
      const r2 = x[1] ** 2 + x[2] ** 2 + x[3] ** 2;
      const b = Math.sqrt(1 - k * r2);
      const f = ((3 * A - b) / (3 * A - 1)) ** 2; // 时间的单位取成中心静止的钟
      return N.map((i) => N.map((j) => {
        if (i === 0 || j === 0) return i === j ? f : 0;
        return -(i === j ? 1 : 0) - (k * x[i] * x[j]) / (1 - k * r2);
      }));
    },
  };
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.einstein-field-equations',
  notes: {
    p1: '匀称散开的尘埃 a = (1+3Ht/2)^{2/3}（H² 由牛顿的动能加势能等于零定），和均匀球里的弱场度规 Φ = 2πGρr²/3，数值差分各算一遍 R₀₀、R，两处一致；再乘水的 4πGρ/c²。',
    p2:
      'A 箱里总能量守恒，外面量到的质量不变。B 只有光的匀称膨胀 a = √(1+2Ht)：R = 0，R₀₀ ≠ 0。C 造一个一阶偏导数在原点全是零的度规，G₀₀ 照样不是零。' +
      'D 对随机的对称矩阵，R_{μν} − ½R g_{μν} = 0 只有零解；能量密度是零，就没有物质和光。E 随机取尘埃的密度和速度场，数值核 ∇_μT^{μν} 的横向部分是 ρ 乘四维加速度。',
    p3: '密度均匀、中心 p/ε = 0.2 的内部解，数值核 G_{μν} = 8π diag(ε, p, p, p)。和同样 ε、p → 0 的星比中心的 R₀₀；压强的降低按尺量的 ℓ 算，和牛顿的 2πGρ²ℓ²/3 比。',
    p4: 'g₀₀ = 1 − 2m/r − Λr²/3 的度规先数值核 R_{μν} = −Λ g_{μν}，再用两项加速度之差二分。',
  },
  compute() {
    // p1：长度单位取成使 4πGρ/c² = 1，于是 H² = 8πGρ/(3c²) = 2/3
    const H = Math.sqrt(2 / 3);
    const dust = curvature(scaled((t) => (1 + 1.5 * H * t) ** (2 / 3)), [0, 0.1, 0.2, 0.3]);
    // 弱场：Φ/c² = s r²/6，∇²Φ/c² = s
    const s = 1e-4;
    const ball: Metric = (x) => {
      const phi = (s * (x[1] ** 2 + x[2] ** 2 + x[3] ** 2)) / 6;
      return diag([1 + 2 * phi, -(1 - 2 * phi), -(1 - 2 * phi), -(1 - 2 * phi)]);
    };
    const weak = curvature(ball, [0, 0.1, 0.05, -0.1], 0.05);
    const c1 = 2.998e8;
    const unit = (4 * Math.PI * 6.674e-11 * 1000) / c1 ** 2 / 1e-23;
    const r00 = agree(dust.ric[0][0], weak.ric[0][0] / s, 'p1 R00', 1e-3);
    const scal = agree(dust.scalar, weak.scalar / s, 'p1 R', 1e-3);
    // 核题面：尘埃的 G₀₀ 正好是 8πGρ/c²（这里是 2），其余是零
    check(Math.abs(dust.G[0][0] - 2) < 1e-6 && Math.abs(dust.G[1][1]) < 1e-6, 'p1 尘埃的爱因斯坦张量');
    const p1 = [dust.ric[0][0] * unit, dust.scalar * unit];
    check(Math.abs(r00 - 1) < 1e-3 && Math.abs(scal + 2) < 2e-3, 'p1 倍数');

    // p2
    const optA = false; // 盒子封死，总能量不变
    const light = curvature(scaled((t) => Math.sqrt(1 + 2 * t)), [0, 0, 0, 0]);
    check(Math.abs(light.scalar) < 1e-6, 'p2 B 前半句：R = 0');
    const optB = Math.abs(light.ric[0][0]) < 1e-6;
    const flatFirst: Metric = (x) => {
      const r2 = x[1] ** 2 + x[2] ** 2 + x[3] ** 2;
      return diag([1 + r2 / 3, -(1 - r2 / 3), -(1 - r2 / 3), -(1 - r2 / 3)]);
    };
    check(gamma(flatFirst, [0, 0, 0, 0], 1e-3).flat(2).every((x) => Math.abs(x) < 1e-9), 'p2 C 一阶偏导数是零');
    const optC = Math.abs(curvature(flatFirst, [0, 0, 0, 0]).G[0][0]) < 1e-6;
    // D：R_{μν} − ½ R g_{μν} = 0 时取迹得 −R = 0。随机矩阵核逆映射 R_{μν} = G_{μν} − ½ G g_{μν}
    const rand = seeded(20261223);
    let optD = true;
    const eta = [1, -1, -1, -1];
    for (let t = 0; t < 200; t++) {
      const ric = N.map(() => N.map(() => 0));
      for (const i of N) for (let j = 0; j <= i; j++) ric[i][j] = ric[j][i] = rand();
      const R = N.reduce((q, i) => q + eta[i] * ric[i][i], 0);
      const G = N.map((i) => N.map((j) => ric[i][j] - (i === j ? (R * eta[i]) / 2 : 0)));
      const trG = N.reduce((q, i) => q + eta[i] * G[i][i], 0);
      for (const i of N) for (const j of N) {
        if (Math.abs(G[i][j] - (i === j ? (trG * eta[i]) / 2 : 0) - ric[i][j]) > 1e-9) optD = false;
      }
    }
    // E：平直时空里随便取 ρ、速度场，∂_μ(ρU^μU^ν) 去掉沿 U 的部分以后等于 ρ a^ν，所以守恒逼出 a = 0
    let optE = true;
    for (let t = 0; t < 20; t++) {
      const k = N.map(() => N.map(() => 0.3 * rand()));
      const rho = (x: V) => 2 + Math.sin(k[0].reduce((q, v, i) => q + v * x[i], 0));
      const U = (x: V): V => {
        const v = [1, 2, 3].map((i) => 0.4 * Math.sin(k[i].reduce((q, w, j) => q + w * x[j], i)));
        const g = 1 / Math.sqrt(1 - v[0] ** 2 - v[1] ** 2 - v[2] ** 2);
        return [g, g * v[0], g * v[1], g * v[2]];
      };
      const x = [0.1, 0.4, -0.3, 0.2];
      const u = U(x);
      const div = N.map((n) => N.reduce((q, m) => q + diff((y) => rho(y) * U(y)[m] * U(y)[n], x, m, 1e-3), 0));
      const acc = N.map((n) => N.reduce((q, m) => q + u[m] * diff((y) => U(y)[n], x, m, 1e-3), 0));
      const along = N.reduce((q, n) => q + eta[n] * div[n] * u[n], 0);
      if (N.some((n) => Math.abs(div[n] - along * u[n] - rho(x) * acc[n]) > 1e-8)) optE = false;
    }
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：B(0) = 1，中心 p/ε = (1 − A)/(3A − 1)
    const k = 0.1;
    const A = bisect((a) => (1 - a) / (3 * a - 1) - 0.2, 0.5, 0.99);
    const star = uniformStar(k, A);
    const centre = curvature(star.g, [0, 0, 0, 0]);
    const p0 = star.p(0);
    check(Math.abs(p0 / star.eps - 0.2) < 1e-9, 'p3 中心的压强');
    check(Math.abs(centre.G[0][0] - 8 * Math.PI * star.eps) < 1e-6 && Math.abs(centre.G[1][1] - 8 * Math.PI * p0) < 1e-6, 'p3 内部解是理想流体');
    const cold = curvature(uniformStar(k, 1 - 1e-7).g, [0, 0, 0, 0]);
    const share = 1 - cold.ric[0][0] / centre.ric[0][0];
    const r = 1e-3 / Math.sqrt(k);
    const ell = Math.asin(Math.sqrt(k) * r) / Math.sqrt(k);
    const drop = star.p(0) - star.p(r);
    const newton = (2 * Math.PI * star.eps ** 2 * ell ** 2) / 3;
    const p3 = [share, drop / newton];

    // p4
    const mass = 0.05;
    const lam = 0.3;
    const sds: Metric = (x) => {
      const f = 1 - (2 * mass) / x[1] - (lam * x[1] ** 2) / 3;
      return diag([f, -1 / f, -(x[1] ** 2), -((x[1] * Math.sin(x[2])) ** 2)]);
    };
    const at = [0, 1, 1.1, 0.3];
    const vac = curvature(sds, at);
    const g0 = sds(at);
    check(vac.ric.every((row, i) => row.every((v, j) => Math.abs(v + lam * g0[i][j]) < 1e-4)), 'p4 度规满足带 Λ 的真空方程');
    const gm = 2.0e12 * 1477;
    const mpc = 3.086e22;
    // 静止的钟要受的支撑正比于 dg₀₀/dr
    const slope = (d: number) => {
      const q = d * mpc;
      return (2 * gm) / q ** 2 - (2 * 1.1e-52 * q) / 3;
    };
    const p4 = bisect(slope, 0.1, 100);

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
