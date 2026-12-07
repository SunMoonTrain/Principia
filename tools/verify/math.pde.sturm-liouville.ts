// 独立验算 math.pde.sturm-liouville 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 特征值一律打靶求（扫右端条件的变号再二分，不用「第 n 个特征函数有 n − 1 个零点」），特征函数按格点存下来，积分用辛普森公式。
// 单独运行：npx tsx tools/verify/math.pde.sturm-liouville.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { d1, d2, simpson } from './math.ode._numeric.ts';

type F1 = (x: number) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

/** −(p y′)′ + q y = λ w y，左端 l[0] y + l[1] y′ = 0，右端 r[0] y + r[1] y′ = 0。 */
interface Problem {
  name: string;
  a: number;
  b: number;
  p: F1;
  dp: F1;
  q: F1;
  w: F1;
  l: [number, number];
  r: [number, number];
}

/** 格点上的 C² 函数：值、导数、二阶导数（格点数 M + 1，等距）。 */
interface Grid {
  y: Float64Array;
  dy: Float64Array;
  ddy: Float64Array;
}

const M = 2000;

function gridX(P: Problem, j: number): number {
  return P.a + ((P.b - P.a) * j) / M;
}

/** 格点值的辛普森公式。 */
function integrate(P: Problem, f: (j: number) => number): number {
  const h = (P.b - P.a) / M;
  let s = f(0) + f(M);
  for (let j = 1; j < M; j++) s += (j % 2 === 1 ? 4 : 2) * f(j);
  return (s * h) / 3;
}

/** 从左端出发（满足左端条件）积到右端，Y = (y, v = p y′)；keep 时存下格点上的 y、y′、y″。 */
function shoot(P: Problem, lambda: number, keep: boolean): { end: [number, number]; grid?: Grid } {
  const h = (P.b - P.a) / M;
  let y = P.l[1];
  let v = -P.l[0] * P.p(P.a);
  const g: Grid = { y: new Float64Array(M + 1), dy: new Float64Array(M + 1), ddy: new Float64Array(M + 1) };
  const save = (j: number): void => {
    const x = gridX(P, j);
    g.y[j] = y;
    g.dy[j] = v / P.p(x);
    g.ddy[j] = ((P.q(x) - lambda * P.w(x)) * y - P.dp(x) * g.dy[j]) / P.p(x);
  };
  const Fy = (x: number, vv: number): number => vv / P.p(x);
  const Fv = (x: number, yy: number): number => (P.q(x) - lambda * P.w(x)) * yy;
  if (keep) save(0);
  for (let j = 0; j < M; j++) {
    const x = gridX(P, j);
    const xm = x + h / 2;
    const xe = gridX(P, j + 1);
    const k1y = Fy(x, v);
    const k1v = Fv(x, y);
    const k2y = Fy(xm, v + (h / 2) * k1v);
    const k2v = Fv(xm, y + (h / 2) * k1y);
    const k3y = Fy(xm, v + (h / 2) * k2v);
    const k3v = Fv(xm, y + (h / 2) * k2y);
    const k4y = Fy(xe, v + h * k3v);
    const k4v = Fv(xe, y + h * k3y);
    y += (h / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    v += (h / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    if (keep) save(j + 1);
  }
  return { end: [y, v / P.p(P.b)], grid: keep ? g : undefined };
}

/** λ 从 from 起以 step 为步往上扫右端条件的变号，二分，取前 k 个。 */
function eigenvalues(P: Problem, from: number, step: number, k: number): number[] {
  const G = (lam: number): number => {
    const [y, dy] = shoot(P, lam, false).end;
    return P.r[0] * y + P.r[1] * dy;
  };
  const roots: number[] = [];
  let a = from;
  let ga = G(a);
  for (let i = 1; roots.length < k && i < 20000; i++) {
    const b = from + i * step;
    const gb = G(b);
    if (ga * gb < 0) {
      let lo = a;
      let hi = b;
      let gl = ga;
      for (let it = 0; it < 60; it++) {
        const m = (lo + hi) / 2;
        const gm = G(m);
        if (gl * gm <= 0) hi = m;
        else {
          lo = m;
          gl = gm;
        }
      }
      roots.push((lo + hi) / 2);
    }
    a = b;
    ga = gb;
  }
  check(roots.length === k, `${P.name}：找到 ${k} 个特征值`);
  return roots;
}

/** 开区间里的零点个数（格点值变号；两端的格点不算）。 */
function interiorZeros(v: Float64Array): number {
  let n = 0;
  for (let j = 2; j < M - 1; j++) if (v[j - 1] * v[j] < 0 || v[j] === 0) n++;
  return n;
}

/** 可重复的伪随机数。 */
function rng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** 随机的光滑函数：几个正弦、余弦加三次多项式（值、导数、二阶导数都有解析式），再加 1、x、x² 的组合凑满足两端的条件。 */
function randomTrial(P: Problem, rand: () => number): Grid {
  const L = P.b - P.a;
  const terms = Array.from({ length: 5 }, () => ({ A: 2 * rand() - 1, k: 1 + 9 * rand(), ph: 6.283 * rand() }));
  const cub = [2 * rand() - 1, 2 * rand() - 1, 2 * rand() - 1];
  const f = (x: number): [number, number, number] => {
    const s = (x - P.a) / L;
    let y = cub[0] * s + cub[1] * s * s + cub[2] * s ** 3;
    let d = (cub[0] + 2 * cub[1] * s + 3 * cub[2] * s * s) / L;
    let dd = (2 * cub[1] + 6 * cub[2] * s) / (L * L);
    for (const { A, k, ph } of terms) {
      y += A * Math.sin(k * s + ph);
      d += ((A * k) / L) * Math.cos(k * s + ph);
      dd -= A * (k / L) ** 2 * Math.sin(k * s + ph);
    }
    return [y, d, dd];
  };
  // 修正项 c0 g0 + c1 g1：在 1、s、s²、s³ 里挑一对使 2×2 方程组的行列式最大
  const basis: ((x: number) => [number, number, number])[] = [
    () => [1, 0, 0],
    (x) => [(x - P.a) / L, 1 / L, 0],
    (x) => [((x - P.a) / L) ** 2, (2 * (x - P.a)) / L ** 2, 2 / L ** 2],
    (x) => [((x - P.a) / L) ** 3, (3 * ((x - P.a) / L) ** 2) / L, (6 * (x - P.a)) / L ** 3],
  ];
  const bc = (g: (x: number) => [number, number, number]): [number, number] => {
    const ga = g(P.a);
    const gb = g(P.b);
    return [P.l[0] * ga[0] + P.l[1] * ga[1], P.r[0] * gb[0] + P.r[1] * gb[1]];
  };
  let best = { det: 0, i: 0, j: 1 };
  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++) {
      const u = bc(basis[i]);
      const v = bc(basis[j]);
      const det = u[0] * v[1] - u[1] * v[0];
      if (Math.abs(det) > Math.abs(best.det)) best = { det, i, j };
    }
  check(Math.abs(best.det) > 1e-3, `${P.name}：修正项的行列式不为零`);
  const u = bc(basis[best.i]);
  const v = bc(basis[best.j]);
  const F = bc(f);
  const c0 = (-F[0] * v[1] + F[1] * v[0]) / best.det;
  const c1 = (-u[0] * F[1] + u[1] * F[0]) / best.det;
  const g: Grid = { y: new Float64Array(M + 1), dy: new Float64Array(M + 1), ddy: new Float64Array(M + 1) };
  for (let j = 0; j <= M; j++) {
    const x = gridX(P, j);
    const fx = f(x);
    const b0 = basis[best.i](x);
    const b1 = basis[best.j](x);
    g.y[j] = fx[0] + c0 * b0[0] + c1 * b1[0];
    g.dy[j] = fx[1] + c0 * b0[1] + c1 * b1[1];
    g.ddy[j] = fx[2] + c0 * b0[2] + c1 * b1[2];
  }
  return g;
}

function inner(P: Problem, u: Float64Array, v: Float64Array): number {
  return integrate(P, (j) => u[j] * v[j] * P.w(gridX(P, j)));
}

/** R[y] = ∫[−(p y′)′ + q y] y dx / ‖y‖²_w，分子直接按算子算（不分部积分，不管端点项）。 */
function rayleigh(P: Problem, g: Grid): number {
  const num = integrate(P, (j) => {
    const x = gridX(P, j);
    return (-(P.p(x) * g.ddy[j] + P.dp(x) * g.dy[j]) + P.q(x) * g.y[j]) * g.y[j];
  });
  return num / inner(P, g.y, g.y);
}

/** 同一个量分部积分以后的样子：∫(p y′² + q y²) dx − [p y y′]。 */
function rayleighByParts(P: Problem, g: Grid): number {
  const num = integrate(P, (j) => {
    const x = gridX(P, j);
    return P.p(x) * g.dy[j] ** 2 + P.q(x) * g.y[j] ** 2;
  });
  const end = P.p(P.b) * g.y[M] * g.dy[M] - P.p(P.a) * g.y[0] * g.dy[0];
  return (num - end) / inner(P, g.y, g.y);
}

/** 减去在 ys 上的（带权）投影；返回的还满足两端的条件。 */
function orthogonalize(P: Problem, g: Grid, ys: Grid[]): Grid {
  const out: Grid = { y: g.y.slice(), dy: g.dy.slice(), ddy: g.ddy.slice() };
  for (const e of ys) {
    const c = inner(P, out.y, e.y) / inner(P, e.y, e.y);
    for (let j = 0; j <= M; j++) {
      out.y[j] -= c * e.y[j];
      out.dy[j] -= c * e.dy[j];
      out.ddy[j] -= c * e.ddy[j];
    }
  }
  return out;
}

/** p2 的检验问题：常系数、变系数、绝热端、散热端、从外面受热的端（λ₁ 可以是负的）。 */
const problems: Problem[] = [
  { name: '两端恒温', a: 0, b: 1, p: () => 1, dp: () => 0, q: () => 0, w: () => 1, l: [1, 0], r: [1, 0] },
  { name: 'w = 1 + x、右端散热', a: 0, b: 1, p: () => 1, dp: () => 0, q: () => 0, w: (x) => 1 + x, l: [1, 0], r: [2, 1] },
  {
    name: '变系数、左端绝热',
    a: 0,
    b: 2,
    p: (x) => 1 + x,
    dp: () => 1,
    q: (x) => 2 * Math.cos(3 * x),
    w: (x) => 1 + x * x,
    l: [0, 1],
    r: [1, 0],
  },
  {
    name: '变系数、两端罗宾（右端从外面受热）',
    a: 0,
    b: 1,
    p: (x) => Math.exp(x),
    dp: (x) => Math.exp(x),
    q: () => -1,
    w: (x) => 2 - x,
    l: [-0.5, 1],
    r: [-3, 1],
  },
];

/** [lo, hi] 上 f 的唯一零点，f(lo)、f(hi) 异号，二分。 */
function bisect(f: F1, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  let fa = f(a);
  check(fa * f(b) < 0, '二分的两端异号');
  for (let k = 0; k < 200; k++) {
    const m = (a + b) / 2;
    const fm = f(m);
    if (fa * fm <= 0) b = m;
    else {
      a = m;
      fa = fm;
    }
  }
  return (a + b) / 2;
}

export const verification: Verification = {
  lesson: 'math.pde.sturm-liouville',
  notes: {
    p1:
      '先核对 e^{−x} sin nx（n = 1…6）满足方程（λ = n² + 1，五点差分）和两端的条件、按权 e^{2x} 两两正交；' +
      '系数按 c_n = ⟨f, y_n⟩_w / ⟨y_n, y_n⟩_w 用辛普森公式（20000 段）算。另用前 6 项的带权最小二乘（解法方程，不假定正交）得到的 c₃ 核对。',
    p2:
      '4 个问题（两端恒温；w = 1 + x、右端散热；变系数、左端绝热；变系数、两端罗宾而右端从外面受热，λ₁ < 0），打靶求前 5 个特征值、特征函数。' +
      'A：数 y₃ 的内部零点（都是 2 个，反例）。B：y₁、y₄ 乘不同的常数，‖2y₁ − 3y₄‖²_w 跟着变。' +
      'C：每个问题取 300 个随机连续函数（含带折点的），减去在 y₁ 上的投影，都有变号；y₁ 在内部不变号，所以 f 不变号时 ∫ f y₁ w ≠ 0。' +
      'D、E：每个问题取 400 个满足两端条件的随机试探函数，R[y] 按算子直接算、和分部积分的式子核对，最小的不小于 λ₁；' +
      '减去在 y₁、y₂ 上的投影以后不小于 λ₃，取 y₃ 时等于 λ₃。另用 y₁ + 0.02·随机函数核对 λ₁ 附近也不会更小。',
    p3:
      'β 由 y′(1) + 2y(1) = 0 二分求；R[y] 用辛普森公式按算子（−y″ y）和分部积分（y′² 加端点项 2y(1)²）两种写法算，互相核对；' +
      '再打靶求 λ₁，核对 R[y] 略大于 λ₁ ≈ 3.1943（差不到 3%），漏掉端点项就小于 λ₁。',
    p4:
      'μ_n 在 ((n − ½)π, nπ) 里对 μ cos μ + 2 sin μ 二分（n 到 4000，尾项 < 10⁻¹²，再用 ∫ 估计补上），直接求和。' +
      '另按定理 3 的等式：c_n 用辛普森公式数值算（n 到 60），核对 c_n²‖y_n‖² = K/(μ_n²(μ_n² + 6)) 里的 K 与 n 无关，和为 (1/3)/K。',
  },
  compute() {
    // ---- p1 ----
    const yn = (n: number): F1 => (x) => Math.exp(-x) * Math.sin(n * x);
    const w1: F1 = (x) => Math.exp(2 * x);
    for (let n = 1; n <= 6; n++) {
      const y = yn(n);
      check(Math.abs(y(0)) < 1e-14 && Math.abs(y(Math.PI)) < 1e-14, `p1：y_${n} 两端为零`);
      for (const x of [0.3, 1, 1.9, 2.8]) {
        const lhs = -(d2(y, x, 2e-3) * w1(x) + 2 * w1(x) * d1(y, x, 2e-3));
        check(Math.abs(lhs - (n * n + 1) * w1(x) * y(x)) < 1e-5 * w1(x), `p1：y_${n} 满足方程`);
      }
    }
    const f1: F1 = (x) => Math.exp(-x);
    const ip = (u: F1, v: F1): number => simpson((x) => u(x) * v(x) * w1(x), 0, Math.PI, 20000);
    for (let n = 1; n <= 6; n++)
      for (let m = 1; m < n; m++) check(Math.abs(ip(yn(n), yn(m))) < 1e-9, `p1：y_${n}、y_${m} 带权正交`);
    const p1 = ip(f1, yn(3)) / ip(yn(3), yn(3));
    // 法方程（不假定正交）
    const A = Array.from({ length: 6 }, (_, i) => Array.from({ length: 6 }, (_, j) => ip(yn(i + 1), yn(j + 1))));
    const rhs = Array.from({ length: 6 }, (_, i) => ip(f1, yn(i + 1)));
    const aug = A.map((row, i) => [...row, rhs[i]]);
    for (let c = 0; c < 6; c++)
      for (let r = 0; r < 6; r++) {
        if (r === c) continue;
        const k = aug[r][c] / aug[c][c];
        for (let j = c; j <= 6; j++) aug[r][j] -= k * aug[c][j];
      }
    check(Math.abs(aug[2][6] / aug[2][2] - p1) < 1e-9, 'p1：最小二乘的 c₃ 一致');

    // ---- p2 ----
    const ok = { A: true, B: true, C: true, D: false, E: true };
    problems.forEach((P, idx) => {
      const lams = eigenvalues(P, -60, 0.25, 5);
      if (idx === 3) check(lams[0] < 0, 'p2：第 4 个问题的 λ₁ 是负的');
      const ys = lams.map((lam) => shoot(P, lam, true).grid!);
      ys.forEach((g, n) => {
        for (let m = 0; m < n; m++) {
          const cos = inner(P, g.y, ys[m].y) / Math.sqrt(inner(P, g.y, g.y) * inner(P, ys[m].y, ys[m].y));
          check(Math.abs(cos) < 1e-7, `p2：${P.name} 的 y_${n + 1}、y_${m + 1} 带权正交`);
        }
        check(Math.abs(rayleigh(P, g) - lams[n]) < 1e-5 * (1 + Math.abs(lams[n])), `p2：R[y_${n + 1}] = λ_${n + 1}`);
      });
      // A
      if (interiorZeros(ys[2].y) !== 3) ok.A = false;
      check(interiorZeros(ys[0].y) === 0, `p2：${P.name} 的 y₁ 在内部没有零点`);
      // B
      for (const [s1, s4] of [
        [1, 1],
        [2, 1],
        [1, -0.3],
      ]) {
        const f = new Float64Array(M + 1);
        for (let j = 0; j <= M; j++) f[j] = 2 * s1 * ys[0].y[j] - 3 * s4 * ys[3].y[j];
        if (Math.abs(inner(P, f, f) - 13) > 1e-3) ok.B = false;
      }
      // C、D、E
      const rand = rng(20261125 + idx);
      for (let t = 0; t < 300; t++) {
        const g = randomTrial(P, rand);
        const f = g.y.slice();
        if (t % 2 === 0) {
          // 带折点的连续函数
          const x0 = P.a + (P.b - P.a) * rand();
          const s = 6 * rand() - 3;
          for (let j = 0; j <= M; j++) f[j] += s * Math.abs(gridX(P, j) - x0);
        }
        const c = inner(P, f, ys[0].y) / inner(P, ys[0].y, ys[0].y);
        for (let j = 0; j <= M; j++) f[j] -= c * ys[0].y[j];
        if (interiorZeros(f) === 0) ok.C = false;
      }
      for (let t = 0; t < 400; t++) {
        let g = randomTrial(P, rand);
        if (t % 4 === 0) {
          const e = orthogonalize(P, g, []);
          for (let j = 0; j <= M; j++) {
            e.y[j] = ys[0].y[j] + 0.02 * g.y[j];
            e.dy[j] = ys[0].dy[j] + 0.02 * g.dy[j];
            e.ddy[j] = ys[0].ddy[j] + 0.02 * g.ddy[j];
          }
          g = e;
        }
        const R = rayleigh(P, g);
        check(Math.abs(R - rayleighByParts(P, g)) < 1e-6 * (1 + Math.abs(R)), `p2：${P.name} 的 R 两种写法一致`);
        if (R < lams[0] - 1e-7 * (1 + Math.abs(lams[0]))) ok.D = true;
        const h = orthogonalize(P, randomTrial(P, rand), [ys[0], ys[1]]);
        if (rayleigh(P, h) < lams[2] - 1e-6 * (1 + Math.abs(lams[2]))) ok.E = false;
      }
    });
    const p2 = [ok.A, ok.B, ok.C, ok.D, ok.E].flatMap((v, i) => (v ? [i + 1] : []));

    // ---- p3 ----
    const beta = bisect((be) => 1 - 2 * be + 2 * (1 - be), 0, 2);
    const y3: F1 = (x) => x - beta * x * x;
    const dy3: F1 = (x) => 1 - 2 * beta * x;
    check(Math.abs(y3(0)) < 1e-15 && Math.abs(dy3(1) + 2 * y3(1)) < 1e-12, 'p3：试探函数满足两端的条件');
    const den = simpson((x) => (1 + x) * y3(x) ** 2, 0, 1, 2000);
    const byOperator = simpson((x) => 2 * beta * y3(x), 0, 1, 2000) / den; // −y″ = 2β
    const noEnd = simpson((x) => dy3(x) ** 2, 0, 1, 2000) / den;
    const p3 = noEnd + (2 * y3(1) ** 2) / den;
    check(Math.abs(p3 - byOperator) < 1e-10, 'p3：两种写法一致');
    const lam3 = eigenvalues(problems[1], -20, 0.05, 1)[0];
    check(p3 > lam3 && p3 < 1.03 * lam3, `p3：R[y] = ${p3} 略大于 λ₁ = ${lam3}`);
    check(noEnd < lam3, 'p3：漏掉端点项不是上界');

    // ---- p4 ----
    const mu = (n: number): number => bisect((m) => m * Math.cos(m) + 2 * Math.sin(m), (n - 0.5) * Math.PI, n * Math.PI);
    let p4 = 0;
    const N4 = 4000;
    for (let n = 1; n <= N4; n++) {
      const m2 = mu(n) ** 2;
      p4 += 1 / (m2 * (m2 + 6));
    }
    p4 += 1 / (3 * Math.PI ** 4 * N4 ** 3);
    const Ks: number[] = [];
    let partial = 0;
    for (let n = 1; n <= 60; n++) {
      const m = mu(n);
      check(Math.abs(Math.tan(m) + m / 2) < 1e-9 * (1 + m * m), `p4：μ_${n} 是 tan μ = −μ/2 的根`);
      const num = simpson((x) => x * Math.sin(m * x), 0, 1, 4000);
      const norm = simpson((x) => Math.sin(m * x) ** 2, 0, 1, 4000);
      const term = (num * num) / norm;
      partial += term;
      Ks.push(term * m * m * (m * m + 6));
    }
    const K = Ks[0];
    check(Ks.every((k) => Math.abs(k - K) < 1e-5 * K), 'p4：K 与 n 无关');
    check(partial < 1 / 3 && 1 / 3 - partial < 1e-6, 'p4：等式左边的部分和趋于 ∫x² = 1/3');
    check(Math.abs(p4 - 1 / 3 / K) < 1e-9, 'p4：直接求和与定理 3 的等式一致');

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
