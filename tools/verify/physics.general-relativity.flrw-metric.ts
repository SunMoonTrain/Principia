// 独立验算 physics.general-relativity.flrw-metric 的 p1–p4（简单题、中等题）。
// p1 用千米和秒把两个星系的位置推一亿年；
// p2 逐个选项数值检验：A 由线元沿半径积分出两个星系的固有距离，比今天和 a 减半时的比值，
//    B 用洛伦兹变换看光子气体，C 用数值求导的克里斯托费尔符号看共动世界线是不是测地线，
//    D 逐个分量比两个线元，E 给几条 a(t) 找反例；
// p3 直接按地面速度算，第（2）问扫描距离；
// p4 不用 FLRW 度规，把空间放进四维里当球面、双曲面，用两边一夹角的余弦定理反解张角。
// 单独运行：npx tsx tools/verify/physics.general-relativity.flrw-metric.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const MPC = 3.086e19; // km
const H0 = 70 / MPC; // 1/s

type Metric = (x: number[]) => number[]; // 对角度规的四个分量，c = 1

/** 对角的 FLRW 线元，x = (t, r, θ, φ)。 */
const flrw = (a: (t: number) => number, k: number): Metric => ([t, r, th]) => [
  1,
  -(a(t) ** 2) / (1 - k * r * r),
  -((a(t) * r) ** 2),
  -((a(t) * r * Math.sin(th)) ** 2),
];

/** 测地线方程右边 −Γ^μ_{αβ}u^αu^β，度规对角，导数用中心差分。 */
function acceleration(g: Metric, x: number[], u: number[]): number[] {
  const h = 1e-5;
  const g0 = g(x);
  const dg = x.map((_, s) => {
    const p = x.slice();
    const m = x.slice();
    p[s] += h;
    m[s] -= h;
    const gp = g(p);
    const gm = g(m);
    return gp.map((v, i) => (v - gm[i]) / (2 * h));
  });
  return x.map((_, mu) => {
    let sum = 0;
    for (let b = 0; b < 4; b++) {
      sum += dg[b][mu] * u[b] * u[mu] - 0.5 * dg[mu][b] * u[b] * u[b];
    }
    return -sum / g0[mu];
  });
}

/** 时刻 t 从原点沿半径到 r 的固有距离，由线元的 g_rr 用中点法积分。 */
function properDistance(g: Metric, t: number, r: number): number {
  const n = 4000;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += Math.sqrt(-g([t, ((i + 0.5) * r) / n, 1.1, 0.4])[1]);
  return (sum * r) / n;
}

/** f 在 [lo, hi] 上递增，二分求 f = target 的点。 */
function solve(f: (x: number) => number, target: number, lo: number, hi: number): number {
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 张角：半径 1 的三维球面（s = 1）或双曲空间（s = −1）里，两条长 D 的边、对边 w。 */
function spotAngle(s: 1 | -1, D: number, w: number): number {
  // 半角形式，免得小量相减丢位：sin²(w/2) = sin²D·sin²(δ/2)，双曲的把 sin 换成 sinh
  const f = s === 1 ? Math.sin : Math.sinh;
  // 用嵌入坐标核一遍上面的式子
  const delta = 2 * Math.asin(f(w / 2) / f(D));
  const co = s === 1 ? Math.cos : Math.cosh;
  const P = [co(D), f(D), 0];
  const Q = [co(D), f(D) * Math.cos(delta), f(D) * Math.sin(delta)];
  const chord2 = s * (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2 + (P[2] - Q[2]) ** 2;
  agree(Math.sqrt(chord2), 2 * f(w / 2), 'p4 嵌入坐标里的弦长', 1e-9);
  return delta;
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.flrw-metric',
  notes: {
    p1: '取今天相距 1、100、3000 Mpc 三对星系，速度按今天的值不变，走 10⁸ 年，增量除以今天的距离，三对一样。',
    p2: 'A：a ∝ t^{2/3}、e^{0.7t}、sinh^{2/3}(1.2t) 三种，今天归一成 1，k = −0.5、0、0.5（长度单位取一百亿光年）；先由今天的 0.2、0.6 反解两个 r，再在 a = 1/2 的时刻积分，得 0.1、0.3，比值都是 3。B：0.5c 飞过的人前后方光子频率比 3。C：a = t^{2/3}、e^{0.7t}、1+0.3sin t，同样三种 k，共动的初值代进测地线方程，四个加速度分量都是 0，所以加速度计读零。D：随机点上两个线元的分量相等；只改 a 不改 k 的则不等。E：a = t^{2/3} 时 D 发 ≠ D 今。',
    p3: '（2）把真实的 H0 和 ±300 km/s 叠加后除以距离，扫描最坏情形的相对误差，找刚好 5% 的距离。',
    p4: '曲率半径取 1、D = 1。斑宽取 10⁻³ 和 10⁻⁴，直接由四维里的球面、双曲面算张角，和平直空间的 w/D 相比。',
  },
  compute() {
    // p1
    const year = 3.156e7;
    const growth = [1, 100, 3000].map((mpc) => {
      const d0 = mpc * MPC;
      const v = 70 * mpc;
      return ((v * 1e8 * year) / d0) * 100;
    });
    growth.forEach((x) => agree(x, growth[0], 'p1 各对星系', 1e-12));
    agree(growth[0], H0 * 1e8 * year * 100, 'p1 用 H0', 1e-12);

    // p2
    const as: Array<(t: number) => number> = [(t) => t ** (2 / 3), (t) => Math.exp(0.7 * t), (t) => 1 + 0.3 * Math.sin(t)];
    let geodesic = true;
    for (const a of as) {
      for (const k of [-0.5, 0, 0.5]) {
        for (const t of [0.6, 1.3, 2.1]) {
          for (const r of [0.2, 0.9]) {
            const x = [t, r, 1.1, 0.4];
            const acc = acceleration(flrw(a, k), x, [1, 0, 0, 0]);
            if (acc.some((v) => Math.abs(v) > 1e-9)) geodesic = false;
          }
        }
      }
    }
    const C = !geodesic;
    // A：今天相距 0.2、0.6 的两个共动星系（一百亿光年为单位），a 减半时距离还是不是三倍
    const now = 1.5;
    const growing: Array<(t: number) => number> = [as[0], as[1], (t) => Math.sinh(1.2 * t) ** (2 / 3)];
    const A = growing.every((raw) => {
      const a = (t: number): number => raw(t) / raw(now);
      const half = solve(a, 0.5, 0, now);
      return [-0.5, 0, 0.5].every((k) => {
        const g = flrw(a, k);
        const [near, far] = [0.2, 0.6].map((d) => solve((r) => properDistance(g, now, r), d, 0, 1.2));
        const [d1, d2] = [near, far].map((r) => properDistance(g, half, r));
        agree(d1, 0.1, 'p2 A：近的一个，a 减半时', 1e-6);
        return Math.abs(d2 / d1 - 3) < 1e-6;
      });
    });
    // B：共动的人看四面八方光一样；另一个人以 0.5c 飞过，前后方频率之比
    const beta = 0.5;
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const ratio = (gamma * (1 + beta)) / (gamma * (1 - beta));
    const B = Math.abs(ratio - 1) < 1e-12;
    // D
    let D = true;
    let onlyA = true;
    for (const a of as) {
      for (const k of [-0.5, 0, 0.5]) {
        const x = [1.2, 0.8, 0.7, 0.3];
        const y = [1.2, 0.4, 0.7, 0.3];
        const u = [0.3, 0.2, -0.5, 0.9];
        const w = [0.3, 0.1, -0.5, 0.9];
        const ds2 = (g: Metric, p: number[], v: number[]): number => g(p).reduce((s, gi, i) => s + gi * v[i] * v[i], 0);
        const twice = (t: number): number => 2 * a(t);
        const old = ds2(flrw(a, k), x, u);
        if (Math.abs(old - ds2(flrw(twice, 4 * k), y, w)) > 1e-12) D = false;
        if (Math.abs(old - ds2(flrw(twice, k), y, w)) > 1e-6) onlyA = false;
      }
    }
    check(!onlyA, 'p2 D：k 不跟着变时线元确实变了');
    // E：发光时的距离 a(发)χ，今天的退行速度 ȧ(今)χ
    const chi = 0.4;
    const E = [as[0], as[1]].every((a) => {
      const emit = 1.0;
      const h = 1e-6;
      const adot = (a(now + h) - a(now - h)) / (2 * h);
      return Math.abs((adot / a(now)) * (a(emit) * chi) - adot * chi) < 1e-6;
    });

    // p3
    const flow = 70 * 16.5;
    const peculiar = -244 - flow;
    const worst = (d: number): number => Math.max(...[-300, 300].map((v) => Math.abs((70 * d + v) / d - 70) / 70));
    let lo = 1;
    let hi = 1000;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (worst(mid) > 0.05) lo = mid;
      else hi = mid;
    }

    // p4
    const ratios = ([1, -1] as const).map((s) => {
      const f = (w: number): number => spotAngle(s, 1, w) / w;
      return agree(f(1e-4), f(1e-3), 'p4 两种斑宽', 1e-6);
    });

    return {
      p1: { type: 'number', value: growth[0] },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: [Math.abs(peculiar), hi] },
      p4: { type: 'tuple', value: ratios },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
