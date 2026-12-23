// 独立验算 physics.general-relativity.schwarzschild-solution 的 p1–p4（简单题、中等题）。
// 不套讲解里的红移式、守恒量、固有距离的原函数：先用数值差分核度规真的满足真空场方程，
// 再从度规差分出 Γ，把石头和光的测地线一步步积出来，沿途让静止的人去量。
// p1 对质量二分；p2 逐条拿例子判，见 notes；p3 先积光线定 r_s/R，再由静止世界线的四维加速度定 R；
// p4 从有限远处静止放下，积到表面，三个起点外推到无穷远；光从表面积出去，同样外推。
// 单独运行：npx tsx tools/verify/physics.general-relativity.schwarzschild-solution.ts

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

/** R_{kj} = R^i_{kij}（本站约定），全是下标 */
function ricci(g: Metric, x: V, h = 4e-3): M {
  const C = gamma(g, x, h);
  const dC = N.map((d) => {
    const at = (e: number) => gamma(g, x.map((v, k) => (k === d ? v + e : v)), h);
    const [p1, m1, p2, m2] = [at(h), at(-h), at(2 * h), at(-2 * h)];
    return N.map((m) => N.map((i) => N.map((k) => (8 * (p1[m][i][k] - m1[m][i][k]) - p2[m][i][k] + m2[m][i][k]) / (12 * h))));
  });
  return N.map((k) => N.map((j) => {
    let s = 0;
    for (const i of N) {
      s += dC[i][i][j][k] - dC[j][i][i][k];
      for (const a of N) s += C[i][i][a] * C[a][j][k] - C[i][j][a] * C[a][i][k];
    }
    return s;
  }));
}

/** 长度以 r_s 为单位，坐标 (ct, r, θ, φ) */
const star: Metric = (x) => {
  const f = 1 - 1 / x[1];
  return diag([f, -1 / f, -(x[1] ** 2), -((x[1] * Math.sin(x[2])) ** 2)]);
};

/** 度规作用两个矢量 */
const dot = (g: M, u: V, v: V) => N.reduce((s, i) => s + N.reduce((q, j) => q + g[i][j] * u[i] * v[j], 0), 0);

/** 静止的人的四维速度（除以 c） */
const still = (r: number): V => [1 / Math.sqrt(star([0, r, Math.PI / 2, 0])[0][0]), 0, 0, 0];

/** 沿半径的测地线：从 r0 积到 r1，返回到达时的切矢量。Γ 只由度规的数值差分来。 */
function radial(r0: number, u0: V, r1: number): V {
  const rate = (y: V): V => {
    const C = gamma(star, [0, y[0], Math.PI / 2, 0], 1e-3 * y[0]);
    const u = [y[1], y[2], 0, 0];
    const acc = (m: number) => -N.reduce((s, i) => s + N.reduce((q, j) => q + C[m][i][j] * u[i] * u[j], 0), 0);
    return [y[2], acc(0), acc(1)];
  };
  const step = (y: V, h: number): V => {
    const add = (k: V, e: number) => y.map((v, i) => v + e * k[i]);
    const k1 = rate(y);
    const k2 = rate(add(k1, h / 2));
    const k3 = rate(add(k2, h / 2));
    const k4 = rate(add(k3, h));
    return y.map((v, i) => v + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6);
  };
  const outward = r1 > r0;
  let y = [r0, u0[0], u0[1]];
  for (let n = 0; n < 200000; n++) {
    const h = 0.02 * Math.min(y[0] ** 1.5, y[0] / Math.max(Math.abs(y[2]), 1e-12));
    const next = step(y, h);
    if (outward ? next[0] >= r1 : next[0] <= r1) {
      const last = bisect((e) => step(y, e)[0] - r1, 0, h);
      y = step(y, last);
      return [y[1], y[2], 0, 0];
    }
    y = next;
  }
  throw new Error('没有走到');
}

/** 把 f(x) 用三个小 x 外推到 x = 0 */
function toZero(f: (x: number) => number, x: number): number {
  const [a, b, c] = [f(x), f(x / 2), f(x / 4)];
  const [p, q] = [2 * b - a, 2 * c - b];
  return (4 * q - p) / 3;
}

/** 表面静止的灯射出的光，极远处静止的人量到的能量比上发出时的 */
function received(R: number): number {
  const g = star([0, R, Math.PI / 2, 0]);
  const p0 = [1 / Math.sqrt(g[0][0]), 1 / Math.sqrt(-g[1][1]), 0, 0]; // 当地能量是 1
  return toZero((e) => {
    const far = 1 / e;
    return dot(star([0, far, Math.PI / 2, 0]), radial(R, p0, far), still(far));
  }, 1 / 100);
}

/** 梯形加中点（辛普森），两层球面沿半径的尺长 */
function ruler(r1: number, r2: number): number {
  const n = 2000;
  const f = (r: number) => Math.sqrt(-star([0, r, Math.PI / 2, 0])[1][1]);
  let s = f(r1) + f(r2);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(r1 + ((r2 - r1) * i) / n);
  return (s * (r2 - r1)) / (3 * n);
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.schwarzschild-solution',
  notes: {
    p1: '对质量二分：半径由质量和密度算，要求它等于 2GM/c²。',
    p2:
      'A 半径取 1.15、1.5、1.9 个 r_s 的星，拿两只钟相隔一段坐标时发出的光到远处的间隔比。B 静止世界线两个量不变，四维加速度不是零。' +
      'C 质量随推迟时变的度规（外面有球对称往外飞的光），数值算 R_{uu}：能量是正的，质量只能减少；光过去以后又是真空。' +
      'D 同一个外部度规，表面在不同的半径、以不同的速度动，到远处的频率不同。E 十组远近两对球面，周长都差同样多。',
    p3: '把光从表面积到远处，二分求 R/r_s 使波长比是 1.25；静止世界线的四维加速度由 Γ 直接算，再定长度。',
    p4: '石头从 100、200、400 个 r_s 处静止放下，积测地线到表面，静止的人量速率，外推到无穷远。动能全变成光，光积到远处再外推。',
  },
  compute() {
    // 度规本身：真空
    for (const r of [1.2, 2, 5]) {
      const ric = ricci(star, [0, r, 1.1, 0.3], 2e-3);
      check(ric.flat().every((v) => Math.abs(v) < 1e-5), `真空 r = ${r}`);
    }

    const G = 6.674e-11;
    const c = 2.998e8;
    const sun = 1.989e30;
    const radius = (m: number) => Math.cbrt((3 * m) / (4 * Math.PI * 1000));
    const p1 = bisect((x) => (2 * G * x * 1e8 * sun) / c ** 2 - radius(x * 1e8 * sun), 0.01, 100);

    // p2 A：钟在 r 处隔 Δτ 发两束光，时空静态，到远处隔的 t 就是发出时隔的 t
    const slow = (r: number) => 1 / still(r)[0];
    const optA = [1.15, 1.5, 1.9].every((R) => R < 2 && slow(2) < slow(3) && slow(3) < 1);
    // B
    const at3 = gamma(star, [0, 3, Math.PI / 2, 0], 1e-3);
    const optB = Math.abs(at3[1][0][0] * still(3)[0] ** 2) < 1e-6;
    // C：ds² = (1 − m(u)/r)du² + 2du dr − r²dΩ²，m 是 r_s
    const shine = (m: (u: number) => number): Metric => (x) => {
      const g = diag([1 - m(x[0]) / x[1], 0, -(x[1] ** 2), -((x[1] * Math.sin(x[2])) ** 2)]);
      g[0][1] = g[1][0] = 1;
      return g;
    };
    const losing = ricci(shine((u) => 1 - 0.1 * Math.tanh(u)), [0, 4, 1.1, 0.3]);
    const gaining = ricci(shine((u) => 1 + 0.1 * Math.tanh(u)), [0, 4, 1.1, 0.3]);
    const after = ricci(shine((u) => 1 - 0.1 * Math.tanh(u)), [30, 4, 1.1, 0.3]);
    // R_{uu} = κT_{uu}，光往外飞、能量是正的，T_{uu} > 0
    check(N.every((i) => N.every((j) => i + j === 0 || Math.abs(losing[i][j]) < 1e-5)), 'p2 C 只有往外飞的光');
    check(after.flat().every((v) => Math.abs(v) < 1e-5), 'p2 C 光过去以后是真空');
    const optC = losing[0][0] > 1e-3 && gaining[0][0] < -1e-3;
    // D：表面以坐标无关的当地速度 v（往外为正）动，静止的人看到多普勒，再传出去
    const seen = (R: number, v: number) => Math.sqrt((1 + v) / (1 - v)) * received(R);
    const [d1, d2, d3] = [seen(3, 0), seen(3.3, 0), seen(3, 0.05)];
    const optD = Math.abs(d1 - d2) < 1e-4 && Math.abs(d1 - d3) < 1e-4;
    // E
    let optE = true;
    for (let i = 0; i < 10; i++) {
      const near = 1.05 + 0.4 * i;
      const gap = 0.01 + 0.03 * i;
      const far = near + gap * (1 + i);
      if (!(ruler(near, near + gap) > ruler(far, far + gap))) optE = false;
    }
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const x = bisect((r) => 1 / received(r) - 1.25, 1.5, 10); // R/r_s
    const C = gamma(star, [0, x, Math.PI / 2, 0], 1e-3);
    const push = C[1][0][0] * still(x)[0] ** 2 * Math.sqrt(-star([0, x, Math.PI / 2, 0])[1][1]); // c²/r_s 为单位
    const rs = ((push * c ** 2) / 1.8e12) / 1000;
    const p3 = [rs * x, rs / (2 * 1.477)];

    // p4
    const R = 12.7 / (2 * 1.34 * 1.477);
    const g = star([0, R, Math.PI / 2, 0]);
    const gam = toZero((e) => dot(g, radial(1 / e, still(1 / e), R), still(R)), 1 / 100);
    const p4 = [Math.sqrt(1 - 1 / gam ** 2), (gam - 1) * received(R)];
    agree(p4[0], Math.sqrt(1 / R), 'p4 速率对闭式', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
