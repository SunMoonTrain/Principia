// 独立验算 physics.general-relativity.black-holes 的 p1–p4（简单题、中等题）。
// 不套讲解里的落下时间、潮汐、向内坐标的原函数。度规写成 (v, r, θ, φ) 的样子，
// 先用数值差分核它在 r > r_s、r = r_s、r < r_s 三处都满足真空场方程，再由同一个度规的差分做下面的事：
// p1 每走一小段 dr，把 dv 当成自由的量，数值找出最长的固有时，再加起来，对质量二分；
// p2 逐条拿光线和人的路线去试，见 notes；
// p3 由数值黎曼张量求自由下落的人那里每米差多少加速度，再对质量二分；
// p4 从远处静止放下，一步步积测地线，记下穿过视界和到 r = 0 时的 v，起点往外推。
// 单独运行：npx tsx tools/verify/physics.general-relativity.black-holes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
const N = [0, 1, 2, 3];

/** 长度以 r_s 为单位，坐标 (v, r, θ, φ)：ds² = (1 − 1/r)dv² − 2dv dr − r²dΩ² */
function metric(x: V): M {
  const g = N.map(() => [0, 0, 0, 0]);
  g[0][0] = 1 - 1 / x[1];
  g[0][1] = g[1][0] = -1;
  g[2][2] = -(x[1] ** 2);
  g[3][3] = -((x[1] * Math.sin(x[2])) ** 2);
  return g;
}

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
const five = (at: (e: number) => number, h: number) => (8 * (at(h) - at(-h)) - at(2 * h) + at(-2 * h)) / (12 * h);
const moved = (x: V, i: number, e: number) => x.map((v, k) => (k === i ? v + e : v));

/** Γ^m_{ik} */
function gamma(x: V, h: number): number[][][] {
  const inv = inverse(metric(x));
  const dg = N.map((i) => N.map((a) => N.map((b) => five((e) => metric(moved(x, i, e))[a][b], h))));
  return N.map((m) => N.map((i) => N.map((k) =>
    N.reduce((s, l) => s + (inv[m][l] * (dg[i][k][l] + dg[k][i][l] - dg[l][i][k])) / 2, 0))));
}

/** R_{mkij}，全是下标；R^m_{kij} = ∂_iΓ^m_{jk} − ∂_jΓ^m_{ik} + … */
function riemann(x: V, h: number): number[][][][] {
  const C = gamma(x, h);
  const g = metric(x);
  const dC = N.map((d) => {
    const [p1, m1, p2, m2] = [h, -h, 2 * h, -2 * h].map((e) => gamma(moved(x, d, e), h));
    return N.map((m) => N.map((i) => N.map((k) => (8 * (p1[m][i][k] - m1[m][i][k]) - p2[m][i][k] + m2[m][i][k]) / (12 * h))));
  });
  const up = N.map((m) => N.map((k) => N.map((i) => N.map((j) => {
    let s = dC[i][m][j][k] - dC[j][m][i][k];
    for (const a of N) s += C[m][i][a] * C[a][j][k] - C[m][j][a] * C[a][i][k];
    return s;
  }))));
  return N.map((m) => N.map((k) => N.map((i) => N.map((j) => N.reduce((s, l) => s + g[m][l] * up[l][k][i][j], 0)))));
}

function ricci(x: V, h: number): M {
  const R = riemann(x, h);
  const inv = inverse(metric(x));
  return N.map((k) => N.map((j) => {
    let s = 0;
    for (const m of N) for (const i of N) s += inv[i][m] * R[m][k][i][j];
    return s;
  }));
}

/** R_{mkij}R^{mkij} */
function square(x: V, h: number): number {
  const R = riemann(x, h);
  const v = inverse(metric(x));
  const raise = (T: number[][][][]) => // 升第一个指标，并把它转到最后
    N.map((k) => N.map((i) => N.map((j) => N.map((m) => N.reduce((s, l) => s + v[m][l] * T[l][k][i][j], 0)))));
  const U = raise(raise(raise(raise(R))));
  let s = 0;
  for (const a of N) for (const b of N) for (const c of N) for (const d of N) s += R[a][b][c][d] * U[a][b][c][d];
  return s;
}

const eq = (r: number): V => [0, r, Math.PI / 2, 0];

/** 沿半径的测地线：y = [v, r, v', r']，走到 r1 为止（朝里） */
function fall(y0: V, r1: number): { y: V; tau: number } {
  const rate = (y: V): V => {
    const C = gamma(eq(y[1]), 1e-3 * y[1]);
    const acc = (m: number) => -(C[m][0][0] * y[2] ** 2 + 2 * C[m][0][1] * y[2] * y[3] + C[m][1][1] * y[3] ** 2);
    return [y[2], y[3], acc(0), acc(1)];
  };
  const step = (y: V, h: number): V => {
    const add = (k: V, e: number) => y.map((q, i) => q + e * k[i]);
    const k1 = rate(y);
    const k2 = rate(add(k1, h / 2));
    const k3 = rate(add(k2, h / 2));
    const k4 = rate(add(k3, h));
    return y.map((q, i) => q + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6);
  };
  let y = y0;
  let tau = 0;
  for (let n = 0; n < 100000; n++) {
    const h = 0.02 * Math.min(y[1] ** 1.5, y[1] / Math.max(Math.abs(y[3]), 1e-12));
    const next = step(y, h);
    if (next[1] <= r1) {
      const last = bisect((e) => step(y, e)[1] - r1, 0, h);
      return { y: step(y, last), tau: tau + last };
    }
    y = next;
    tau += h;
  }
  throw new Error('没有走到');
}

/** 在 r0 处静止放下 */
const release = (r0: number): V => [0, r0, 1 / Math.sqrt(metric(eq(r0))[0][0]), 0];

/** 从 r0 静止放下，由 r = 1 到 r = 0：电台的钟（v 的差）、自己的钟 */
function inside(r0: number): { v: number; tau: number } {
  const a = fall(release(r0), 1);
  // 末端 v'、dr/dv 都趋于有限的比；r 从 1e-3、5e-4 外推，剩下的量级是 r²
  const [b, c] = [2e-3, 1e-3].map((e) => fall(a.y, e));
  return { v: (4 * c.y[0] - b.y[0]) / 3 - a.y[0], tau: c.tau };
}

/** 三个起点外推到无穷远（误差先按 1/r0 走） */
function fromFar(f: (r0: number) => number): number {
  const [a, b, c] = [f(200), f(400), f(800)];
  const [p, q] = [2 * b - a, 2 * c - b];
  return (4 * q - p) / 3;
}

/** 从极远处落下的人那里，尺沿半径时每单位长度的相对加速度（c²/r_s² 为单位，正的是拉开） */
function tide(r: number): number {
  const g = metric(eq(r));
  // u：g(u,u) = 1，∂_v 方向的守恒量是 1，朝里；s：和 u 垂直、长为 −1、沿半径
  const down = -Math.sqrt(1 / r);
  const u = [bisect((q) => g[0][0] * q * q - 2 * q * down - 1, 0, 0.999), down, 0, 0];
  check(Math.abs(g[0][0] * u[0] + g[0][1] * u[1] - 1) < 1e-9, '守恒量是 1');
  const low = [g[0][0] * u[0] + g[0][1] * u[1], g[1][0] * u[0], 0, 0];
  let s = [-low[1], low[0], 0, 0]; // low·s = 0
  const len = Math.sqrt(-(g[0][0] * s[0] ** 2 + 2 * g[0][1] * s[0] * s[1]));
  s = s.map((q) => q / len);
  const R = riemann(eq(r), 2e-3 * r);
  // D²ξ^m/dτ² = −R^m_{kij}u^kξ^iu^j，和 s 作内积后因号差再变一次号
  let k = 0;
  for (const m of [0, 1]) for (const a of [0, 1]) for (const i of [0, 1]) for (const j of [0, 1]) k += R[m][a][i][j] * s[m] * u[a] * s[i] * u[j];
  return k;
}

/** 径向光，朝外的一支：dr/dv = f/2。从 (v0, r0) 走到 v1 时的 r（掉到 0 返回 0） */
function outward(v0: number, r0: number, v1: number): number {
  const n = 4000;
  const h = (v1 - v0) / n;
  let r = r0;
  const k = (q: number) => metric(eq(q))[0][0] / 2;
  for (let i = 0; i < n; i++) {
    const m = r + (h / 2) * k(r);
    if (m <= 1e-3) return 0;
    r += h * k(m);
    if (r <= 1e-3) return 0;
  }
  return r;
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.black-holes',
  notes: {
    p1: '每走一小段 dr，在朝里、比光慢的 dv 里数值找固有时最长的一个，加起来就是任何开法的上界；取得到（逐段照着走）。再对质量二分。',
    p2:
      'A 由线元 dq²/(4q) + q dφ² 数值差分求高斯曲率，q = 0.01 到 1 处都是零。B 两个质量下数值求时间和潮汐。' +
      'C 人越过以后才出发的朝里的光（v 不变），到达时人还在 r > 0。D 视界上朝外的光 r 不动，头随后落到那里，时刻由头的世界线求；这道光到很晚也没出去。' +
      'E 追的人最快是朝里的光；v 比越过时刻晚出发的，追上时已经在里面。',
    p3: '数值黎曼张量得每米的潮汐，乘恒星半径，等于表面重力加速度，且正好发生在 r = r_s，对质量二分。',
    p4: '从 200、400、800 个 r_s 处静止放下，积测地线，数两次到达之间的 v，外推到无穷远。极远处的钟和 v/c 走得一样快。',
  },
  compute() {
    for (const r of [0.4, 1, 1.7, 5]) {
      const x = [0, r, 1.1, 0.3];
      check(ricci(x, 2e-3 * r).flat().every((q) => Math.abs(q) < 1e-5 / r ** 3), `真空 r = ${r}`);
      agree(square(x, 2e-3 * r) * r ** 6, 12, `曲率的平方和 r = ${r}`, 1e-5);
      agree(tide(r) * r ** 3, 1, `沿半径的潮汐 r = ${r}`, 1e-6);
    }

    const c = 2.998e8;
    const sun = 1477; // GM☉/c²，米

    // p1：r = 1 − cos²… 用 r = sin²a 避开两端
    const longest = (() => {
      const n = 20000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * (Math.PI / 2);
        const r = Math.sin(a) ** 2;
        const dr = ((2 * Math.sin(a) * Math.cos(a)) * Math.PI) / (2 * n);
        const g = metric(eq(r))[0][0];
        const tau2 = (q: number) => g * q * q + 2 * q; // q = dv/|dr|，朝里
        // 三分找最大
        let [lo, hi] = [0, -2 / g];
        for (let k = 0; k < 90; k++) {
          const [m1, m2] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
          if (tau2(m1) < tau2(m2)) lo = m1;
          else hi = m2;
        }
        s += Math.sqrt(tau2((lo + hi) / 2)) * dr;
      }
      return s;
    })();
    const p1 = bisect((x) => (longest * 2 * sun * x * 1e8) / c - 3 * 3600, 0.1, 100);

    // p2
    const gauss = (q: number) => {
      // E = 1/(4q)，G = q：K = −(1/(2√(EG)))·d/dq( G'/√(EG) )
      const E = (z: number) => 1 / (4 * z);
      const G = (z: number) => z;
      const h = q * 1e-3;
      const w = (z: number) => five((e) => G(z + e), h) / Math.sqrt(E(z) * G(z));
      return -five((e) => w(q + e), h) / (2 * Math.sqrt(E(q) * G(q)));
    };
    const optA = [0.01, 0.1, 1].every((q) => Math.abs(gauss(q)) < 1e-6);
    // B：长度换成米：时间 ∝ r_s，潮汐 ∝ 1/r_s²·(r_s 单位下的数)
    const hold = (m: number) => (longest * 2 * sun * m) / c;
    const pull = (m: number) => (tide(1) * c * c) / (2 * sun * m) ** 2;
    const optB = Math.abs(hold(10) / hold(1) - 10) < 1e-6 && Math.abs(pull(10) / pull(1) - 10) < 1e-2;
    // C：从 30 r_s 处静止放下
    const cross = fall(release(30), 1);
    const end = fall(cross.y, 1e-3);
    const late = (cross.y[0] + end.y[0]) / 2; // 这个 v 的光朝里走，v 不变
    const meet = bisect((r) => fall(cross.y, r).y[0] - late, 1e-3, 0.999);
    const optC = late > cross.y[0] && meet > 1e-2 && meet < 1;
    // D：脚从 30 处放下，头高 1e-4 个 r_s，沿半径跟着落。脚在 r = 1 时闪光，光一直在 r = 1
    const head = fall(release(30 + 1e-4), 1);
    check(Math.abs(outward(cross.y[0], 1, cross.y[0] + 50) - 1) < 1e-9, '视界上朝外的光不动');
    const optD = head.y[0] > cross.y[0] && outward(cross.y[0], 1, cross.y[0] + 50) <= 1 + 1e-9;
    // E：晚于 v_cross 出发的朝里的光
    const catchUp = [0.05, 0.2, 0.5].map((e) => bisect((r) => fall(cross.y, r).y[0] - (cross.y[0] + e * (end.y[0] - cross.y[0])), 1e-3, 0.9999));
    const optE = catchUp.every((r) => r > 1);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：黑洞质量 x 个太阳，恒星质量 mu、半径 R
    const GM = 1.327e20;
    const heaviest = (mu: number, R: number) => {
      const at = tide(1);
      return bisect((lx) => {
        const rs = 2 * sun * 10 ** lx;
        return Math.log((at * c * c * R) / rs ** 2) - Math.log((mu * GM) / R ** 2);
      }, 2, 12);
    };
    const p3 = [10 ** heaviest(1, 6.957e8) / 1e8, 10 ** heaviest(0.6, 8.8e6) / 1e5];

    // p4
    const rs = 2 * sun * 4.3e6;
    const heard = fromFar((r0) => inside(r0).v);
    const p4 = (heard * rs) / c;

    return {
      p1: { type: 'number', value: p1 },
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
