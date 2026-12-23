// 独立验算 physics.general-relativity.friedmann-equations 的 p1–p4（简单题、中等题）。
// 不套讲解里的弗里德曼方程：由 FLRW 度规的分量数值求导，算克里斯托费尔符号、黎曼张量、里奇张量，
// 拼出爱因斯坦张量 G^μ_ν，再由场方程 G^μ_ν = (8πG/c⁴)T^μ_ν + Λδ^μ_ν 读出密度、压强或 Λ。
// 顺带核讲解里 R₀₀、R_ij 的式子（c 取不等于 1 的数，把 c 的次数也核进去）。
// p1、p3 的密度由「一块跟着膨胀的空间」的能量账 d(ρV) = −p dV/c² 逐步积分。
// 单独运行：npx tsx tools/verify/physics.general-relativity.friedmann-equations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Scale = (t: number) => number;
type Metric = (x: number[]) => number[]; // 对角度规的四个分量，坐标 (x⁰ = ct, r, θ, φ)

const N = [0, 1, 2, 3];

const flrw = (a: Scale, k: number, c: number): Metric => ([x0, r, th]) => {
  const s = a(x0 / c) ** 2;
  return [1, -s / (1 - k * r * r), -s * r * r, -s * r * r * Math.sin(th) ** 2];
};

/** Γ^m_{ij}，由度规的中心差分算（四阶）。 */
function gammas(g: Metric, x: number[], h: number): number[][][] {
  const at = (s: number, d: number): number[] => g(x.map((v, i) => (i === s ? v + d : v)));
  const dg = N.map((s) => {
    const [p2, p1, m1, m2] = [2 * h, h, -h, -2 * h].map((d) => at(s, d));
    return N.map((i) => (-p2[i] + 8 * p1[i] - 8 * m1[i] + m2[i]) / (12 * h));
  });
  const g0 = g(x);
  return N.map((m) =>
    N.map((i) =>
      N.map((j) => ((m === i ? dg[j][m] : 0) + (m === j ? dg[i][m] : 0) - (i === j ? dg[m][i] : 0)) / (2 * g0[m])),
    ),
  );
}

/** 里奇张量，本站约定 R_{jk} = R^i_{jik} = ∂_iΓ^i_{jk} − ∂_kΓ^i_{ij} + ΓΓ − ΓΓ。 */
function ricci(g: Metric, x: number[]): number[][] {
  const h = 2e-3;
  const G = gammas(g, x, h);
  const dG = N.map((s) => {
    const [p2, p1, m1, m2] = [2 * h, h, -h, -2 * h].map((d) =>
      gammas(g, x.map((v, i) => (i === s ? v + d : v)), h),
    );
    return N.map((m) => N.map((i) => N.map((j) => (-p2[m][i][j] + 8 * p1[m][i][j] - 8 * m1[m][i][j] + m2[m][i][j]) / (12 * h))));
  });
  return N.map((j) =>
    N.map((k) => {
      let sum = 0;
      for (const i of N) {
        sum += dG[i][i][j][k] - dG[k][i][i][j];
        for (const l of N) sum += G[i][i][l] * G[l][j][k] - G[i][k][l] * G[l][i][j];
      }
      return sum;
    }),
  );
}

/** 混合分量 G^0_0、G^1_1。 */
function einstein(g: Metric, x: number[]): [number, number] {
  const R = ricci(g, x);
  const g0 = g(x);
  const scalar = N.reduce((s, i) => s + R[i][i] / g0[i], 0);
  return [R[0][0] / g0[0] - scalar / 2, R[1][1] / g0[1] - scalar / 2];
}

/** 给此刻 a、ȧ、ä、k（c = 8πG = 1），由场方程读出 ρ、p（Λ = lam）。 */
function source(a0: number, v: number, acc: number, k: number, lam: number): { rho: number; p: number } {
  const a: Scale = (t) => a0 + v * t + (acc * t * t) / 2;
  const [g00, g11] = einstein(flrw(a, k, 1), [0, 0.4, 1.1, 0.3]);
  return { rho: g00 - lam, p: -(g11 - lam) };
}

/** 一块跟着膨胀的空间：a 从 a0 到 a1，d(ρa³) = −wρ d(a³)，RK4 积分，返回 ρ(a1)/ρ(a0)。 */
function dilute(w: number, a0: number, a1: number, n = 4000): number {
  // 自变量取 ln a，E = ρa³，dE/dln a = −3wE
  const h = Math.log(a1 / a0) / n;
  let E = 1;
  for (let i = 0; i < n; i++) {
    const f = (e: number): number => -3 * w * e;
    const k1 = f(E);
    const k2 = f(E + (h * k1) / 2);
    const k3 = f(E + (h * k2) / 2);
    const k4 = f(E + h * k3);
    E += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
  }
  return E * (a0 / a1) ** 3;
}

/** f 在 [lo, hi] 上由负变正，二分求零点。 */
function root(f: (x: number) => number, lo: number, hi: number): number {
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.friedmann-equations',
  notes: {
    p1: '普通物质 w = 0，跟着膨胀的一块空间里个数不变；由今天往回积分到 a = 1/1090，密度乘上去，再换成每立方厘米。',
    p2: '取 c = 8πG = 1。A：H = 0.8，k = −0.4、0、0.7，由场方程反读 ρ，p 取 0 或 ρ/3（用不同的 ä 调出来），ρ 相同。B：固定 ρ、p、a、Λ，k 从 0 换成 0.05，反解 ȧ、ä：ȧ 变小、ä 不变；尘埃、光、带 Λ 各试一组。C：a = 1 时尘埃 1、光 0.5，k = −0.5、0、0.2，密度由能量账积分到 a = 1.3，由场方程反解 ȧ（都大于零），3H² 乘 a³ 三种情形都变了；对照：k = 0、只有尘埃时它不变。D：k = 0.5、ȧ = 0、p = 0 时 ρ 不为零。E：两种密度由能量账往回积分到 a = 1/2，比值是 1/2，不是 2。',
    p3: '两种密度由能量账逐步积分，二分找相等的 a；那一刻的 ρ、p（物质 p = 0，辐射 p = ρ/3）代进场方程，k = 0、Λ = 0，数值反解 ȧ、ä，再算 −aä/ȧ²。对照：漏掉辐射的压强得 0.5，容差分得开。',
    p4: '取 a = e^{Ht}，H² = 0.7H0²，数值算 G^μ_ν：四个对角分量相等，就是 Λ；能量密度是它乘 c⁴/8πG。',
  },
  compute() {
    // 核 R₀₀、R_ij
    for (const c of [1, 1.7]) {
      for (const k of [-0.6, 0, 0.5]) {
        const a: Scale = (t) => 1.1 + 0.6 * t - 0.35 * t * t + 0.1 * t ** 3;
        const t = 0.3;
        const [A, V, W] = [a(t), 0.6 - 0.7 * t + 0.3 * t * t, -0.7 + 0.6 * t];
        const x = [c * t, 0.5, 1.0, 0.2];
        const R = ricci(flrw(a, k, c), x);
        agree(R[0][0], (-3 * W) / (c * c * A), 'R00', 1e-6);
        const spatial = [1 / (1 - k * 0.25), 0.25, 0.25 * Math.sin(1) ** 2];
        spatial.forEach((gam, i) =>
          agree(R[i + 1][i + 1], ((A * W + 2 * V * V + 2 * k * c * c) / (c * c)) * gam, 'Rij', 1e-6),
        );
        for (const i of N) for (const j of N) if (i !== j) check(Math.abs(R[i][j]) < 1e-6, 'R 的非对角分量是零');
      }
    }

    // p1
    const perM3 = 0.25 * dilute(0, 1, 1 / 1090);

    // p2：由场方程反解 ȧ（> 0）、ä
    const solve = (a0: number, rho: number, p: number, k: number, lam: number): { v: number; acc: number } => {
      const v = root((x) => source(a0, x, 0, k, lam).rho - rho, 0, 10);
      // p 随 ä 增大而减小
      const acc = root((x) => p - source(a0, v, x, k, lam).p, -20, 20);
      return { v, acc };
    };
    const A = [-0.4, 0, 0.7].every((k) => {
      const dust = root((x) => -source(1, 0.8, x, k, 0).p, -20, 20);
      const light = root((x) => source(1, 0.8, x, k, 0).rho / 3 - source(1, 0.8, x, k, 0).p, -20, 20);
      const r1 = source(1, 0.8, dust, k, 0);
      const r2 = source(1, 0.8, light, k, 0);
      check(Math.abs(dust - light) > 0.05, 'p2 A：尘埃和光的减速不同');
      return Math.abs(r1.rho - r2.rho) < 1e-6;
    });
    const B = [
      [1, 0, 0],
      [1, 1 / 3, 0],
      [1, 0, 2],
    ].every(([rho, p, lam]) => {
      const flat = solve(1, rho, p, 0, lam);
      const bent = solve(1, rho, p, 0.05, lam);
      return bent.v > 0 && bent.v < flat.v - 1e-3 && Math.abs(bent.acc - flat.acc) < 1e-5;
    });
    // C：临界密度 3H²/8πG 乘 a³（取 8πG = 1），a 从 1 到 1.3；H 由场方程反解
    const critical = (a: number, light: number, k: number): number => {
      const rho = dilute(0, 1, a) + light * dilute(1 / 3, 1, a);
      const v = root((x) => source(a, x, 0, k, 0).rho - rho, 0, 10);
      check(v > 0.05, 'p2 C：宇宙正在膨胀');
      return 3 * (v / a) ** 2 * a ** 3;
    };
    const steady = (light: number, k: number): boolean => Math.abs(critical(1.3, light, k) / critical(1, light, k) - 1) < 1e-3;
    check(steady(0, 0), 'p2 C 的对照：空间平直、只有尘埃时，临界密度按 a⁻³ 变');
    const C = [-0.5, 0, 0.2].some((k) => steady(0.5, k));
    const top = source(1, 0, root((x) => -source(1, 0, x, 0.5, 0).p, -20, 20), 0.5, 0);
    const D = Math.abs(top.rho) < 1e-6;
    const E = Math.abs(dilute(0, 1, 0.5) / dilute(1 / 3, 1, 0.5) - 2) < 1e-3;

    // p3
    const [om, or] = [0.3, 8.5e-5];
    const aeq = root((a) => om * dilute(0, 1, a) - or * dilute(1 / 3, 1, a), 1e-6, 1);
    const matter = om * dilute(0, 1, aeq);
    const light = or * dilute(1 / 3, 1, aeq);
    agree(matter / light, 1, 'p3 两种密度相等', 1e-6);
    // 以物质的密度为单位（只改时间的单位，−aä/ȧ² 不变），a 取 1
    const slowing = (p: number): number => {
      const { v, acc } = solve(1, 1 + light / matter, p, 0, 0);
      return -acc / v ** 2;
    };
    const ratio = slowing(light / matter / 3);
    agree(slowing(0), 0.5, 'p3 漏掉辐射的压强', 1e-6);

    // p4
    const mpc = 3.086e22;
    const c = 2.998e8;
    const G = 6.674e-11;
    const h = Math.sqrt(0.7) * (7e4 / mpc); // 1/s
    // 长度单位取 c/h，数值算出 Λ·(c/h)²，再换回来
    const [g00, g11] = einstein(flrw(Math.exp, 0, 1), [0, 0.4, 1.1, 0.3]);
    agree(g00, g11, 'p4 G⁰₀ = G¹₁', 1e-6);
    const lambda = g00 * (h / c) ** 2;
    const energy = ((lambda * c ** 4) / (8 * Math.PI * G)) * 1e9;

    return {
      p1: { type: 'number', value: perM3 / 1e6 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: [1 / aeq, ratio] },
      p4: { type: 'tuple', value: [lambda * 1e52, energy] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
