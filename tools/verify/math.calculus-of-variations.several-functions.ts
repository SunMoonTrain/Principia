// 独立验算 math.calculus-of-variations.several-functions 的 p1–p4（简单题、中等题）。
// 含 y″ 的泛函：一是离散成节点值的二次函数（y″ 用二阶差分，两端给定的斜率用镜像的虚节点），直接求驻点，N 和 2N 外推；
// 二是在满足四个端点条件的多项式里直接求极小（里茨法），都不用欧拉-泊松方程。
// 两个未知函数：离散求驻点，另外按数值的欧拉-拉格朗日方程组打靶。
// 含 y‴ 的那一题（p1）以加速度为未知数离散，另用带约束的里茨法核对。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.several-functions.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  derivative,
  integrate,
  integrateTo,
  quadraticStationary,
  richardson,
  secondDerivative,
  solve,
  type Vec,
} from './math.calculus-of-variations._variational.ts';

type Second = (x: number, y: number, ypp: number) => number;

/** ∫₀¹ G(x, y, y″) dx 在两端给定 y、y′ 时的极小：节点 0…N，虚节点 y₋₁ = y₁ − 2h y′(0)、y_{N+1} = y_{N−1} + 2h y′(1)，梯形公式。 */
function minimizeSecond(G: Second, N: number, y0: number, yp0: number, y1: number, yp1: number): { y: Vec; J: number } {
  const h = 1 / N;
  const nodes = (u: Vec): Vec => [y0, ...u, y1];
  const J = (u: Vec): number => {
    const y = nodes(u);
    const at = (i: number): number => (i < 0 ? y[1] - 2 * h * yp0 : i > N ? y[N - 1] + 2 * h * yp1 : y[i]);
    let s = 0;
    for (let i = 0; i <= N; i++) {
      const w = i === 0 || i === N ? 0.5 : 1;
      s += w * h * G(i * h, at(i), (at(i + 1) - 2 * at(i) + at(i - 1)) / (h * h));
    }
    return s;
  };
  const u = quadraticStationary(J, N - 1);
  return { y: nodes(u), J: J(u) };
}

/** 里茨法：y = p(x) + x²(1 − x)²·(c₀ + c₁x + … ) 自动满足四个端点条件，对系数求 ∫₀¹ G 的极小。 */
function ritzSecond(G: Second, base: (x: number) => number, terms: number): (x: number) => number {
  const bump = (x: number): number => x * x * (1 - x) ** 2;
  const shape = (c: Vec) => (x: number): number => base(x) + bump(x) * c.reduce((s, ck, k) => s + ck * x ** k, 0);
  const J = (c: Vec): number => integrate((x) => G(x, shape(c)(x), secondDerivative(shape(c), x)), 0, 1, 16);
  return shape(quadraticStationary(J, terms));
}

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.several-functions',
  notes: {
    p1: '一是以各节点的加速度为未知数（两端为零），∫y‴² 用差商离散，速度回到零、走完全程当两个线性约束，直接求极小，40、80 段外推中点的速度；二是里茨法，y 取 t³ 到 t⁷ 的组合，右端三个条件当约束求极小，再找速度的最大值。两者核对；和 15/8 核对。',
    p2: '一是把重物依次放在第 1 到第 7 个点，离散求 ∫y″² 在「那一点的高低等于量得的数、两端夹紧」下的极小，看别的六个点对不对得上，只有第 3 个点对得上；二是左右两头各用最外面的两个点定出一个三次多项式，看各自能延到哪一点，两段恰好在同一点交接。两者核对。',
    p3: '一是离散求驻点（两个函数的值都是未知数，二次型不定，求的是鞍点；40 段、80 段外推）；二是由 F 数值地写出两个欧拉-拉格朗日方程打靶（两个初始斜率，方程是线性的，三次打靶解出）。两者核对；和 y = x、z = x³/3 − x/3 核对。',
    p4: '同 p1 的两种算法，里茨法在 x²(1 − x)²·（二次多项式）里求极小；和 y = x²(1 − x)²/24、y(½) = 1/384 核对。',
  },
  compute() {
    // p1：∫ y‴²，两端 y、y′、y″ 给定
    const ritzJerk = (terms: number): ((t: number) => number) => {
      // y = Σ c_k t^{3+k}(k = 0…terms+2)，右端的三个条件当线性约束
      const n = terms + 3;
      const dk = (m: number, t: number, order: number): number => {
        let f = 1;
        for (let i = 0; i < order; i++) f *= m - i;
        return f === 0 ? 0 : f * t ** (m - order);
      };
      const val = (c: Vec, t: number, order: number): number => c.reduce((s, ck, k) => s + ck * dk(3 + k, t, order), 0);
      const c = quadraticStationary((v) => integrate((t) => val(v, t, 3) ** 2, 0, 1, 8), n, [
        (v) => val(v, 1, 0) - 1,
        (v) => val(v, 1, 1),
        (v) => val(v, 1, 2),
      ]);
      return (t) => val(c, t, 1);
    };
    const speed = ritzJerk(2);
    let peak = 0;
    for (let i = 0; i <= 1000; i++) peak = Math.max(peak, speed(i / 1000));
    // 离散：未知数是各节点的加速度 a_i（两端为零），J = Σ (Δa)²/h，约束 ∫a = 0、y(1) = 1
    const discretePeak = (N: number): number => {
      const h = 1 / N;
      const acc = (u: Vec): Vec => [0, ...u, 0];
      const a = acc(
        quadraticStationary(
          (u) => acc(u).reduce((s, v, i, all) => (i === 0 ? 0 : s + (v - all[i - 1]) ** 2 / h), 0),
          N - 1,
          [(u) => u.reduce((s, v) => s + v * h, 0), (u) => u.reduce((s, v, i) => s + v * h * (1 - (i + 1) * h), 0) - 1],
        ),
      );
      let v = 0;
      for (let i = 1; i <= N / 2; i++) v += (h * (a[i - 1] + a[i])) / 2;
      return v;
    };
    const p1 = agree(agree(richardson(discretePeak(40), discretePeak(80)), peak, 'p1 两种算法', 1e-5), 15 / 8, 'p1 倍数', 1e-6);

    // p2：重物靠在哪一点
    const marks = [0, 7.25, 22, 33.75, 34.56, 26.73, 15.12, 4.59, 0];
    // 离散：一格 1/8，每格分 M 段；重物处的高低当约束，虚节点实现两端斜率为零
    const batten = (k: number, M: number): Vec => {
      const N = 8 * M;
      const J = (u: Vec): number => {
        const y = [0, ...u, 0];
        const at = (i: number): number => (i < 0 ? y[1] : i > N ? y[N - 1] : y[i]);
        let s = 0;
        for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 0.5 : 1) * (at(i + 1) - 2 * at(i) + at(i - 1)) ** 2;
        return s;
      };
      const y = [0, ...quadraticStationary(J, N - 1, [(u) => u[k * M - 1] - marks[k]]), 0];
      return marks.map((_, i) => y[i * M]);
    };
    const fits = [1, 2, 3, 4, 5, 6, 7].filter((k) => {
      const [coarse, fine] = [batten(k, 4), batten(k, 8)];
      return marks.every((m, i) => Math.abs(richardson(coarse[i], fine[i]) - m) < 0.01);
    });
    // 一头夹紧的三次多项式 ax² + bx³，由最外面两个点定，返回对得上的最远一点
    const reach = (m: number[]): number => {
      const [a, b] = solve(
        [
          [1, 1],
          [4, 8],
        ],
        [m[1], m[2]],
      );
      let k = 2;
      while (k < 7 && Math.abs(a * (k + 1) ** 2 + b * (k + 1) ** 3 - m[k + 1]) < 0.005) k++;
      return k;
    };
    const fromLeft = reach(marks);
    const fromRight = 8 - reach([...marks].reverse());
    if (fits.length !== 1 || fromLeft !== fromRight) throw new Error(`p2 定不下来：${fits} / ${fromLeft}、${fromRight}`);
    const p2 = agree(fits[0], fromLeft, 'p2 两种算法');

    // p3：J[y, z] = ∫ (y′z′ + 2xy)，y(0) = 0、y(1) = 1、z(0) = z(1) = 0
    const zHalf = (N: number): number => {
      const h = 1 / N;
      const J = (u: Vec): number => {
        const y = [0, ...u.slice(0, N - 1), 1];
        const z = [0, ...u.slice(N - 1), 0];
        let s = 0;
        for (let i = 0; i < N; i++) {
          const x = (i + 0.5) * h;
          s += h * (((y[i + 1] - y[i]) / h) * ((z[i + 1] - z[i]) / h) + 2 * x * ((y[i] + y[i + 1]) / 2));
        }
        return s;
      };
      const u = quadraticStationary(J, 2 * (N - 1));
      return u[N - 1 + N / 2 - 1];
    };
    const discrete3 = richardson(zHalf(40), zHalf(80));
    // 打靶：F(x, y, z, p, q) = pq + 2xy；数值地写出 F_pp、F_pq … 解出 y″、z″
    const F3 = (x: number, y: number, _z: number, p: number, q: number): number => p * q + 2 * x * y;
    const vars = (s: Float64Array, x: number) => [x, s[0], s[1], s[2], s[3]];
    const part = (f: (v: number[]) => number, v: number[], k: number): number => derivative((e) => f(v.map((vi, i) => (i === k ? vi + e : vi))), 0);
    const F3v = (v: number[]): number => F3(v[0], v[1], v[2], v[3], v[4]);
    const flow: Derivative = (x, s, out) => {
      const v = vars(s, x);
      const Fp = (w: number[]): number => part(F3v, w, 3);
      const Fq = (w: number[]): number => part(F3v, w, 4);
      const M = [
        [part(Fp, v, 3), part(Fp, v, 4)],
        [part(Fq, v, 3), part(Fq, v, 4)],
      ];
      const rhs = [
        part(F3v, v, 1) - part(Fp, v, 0) - part(Fp, v, 1) * s[2] - part(Fp, v, 2) * s[3],
        part(F3v, v, 2) - part(Fq, v, 0) - part(Fq, v, 1) * s[2] - part(Fq, v, 2) * s[3],
      ];
      const acc = solve(M, rhs);
      out[0] = s[2];
      out[1] = s[3];
      out[2] = acc[0];
      out[3] = acc[1];
    };
    const endAt = (sy: number, sz: number, x: number): Float64Array => integrateTo(flow, [0, 0, sy, sz], 0, x, 1e-3);
    const e00 = endAt(0, 0, 1);
    const e10 = endAt(1, 0, 1);
    const e01 = endAt(0, 1, 1);
    const [sy, sz] = solve(
      [
        [e10[0] - e00[0], e01[0] - e00[0]],
        [e10[1] - e00[1], e01[1] - e00[1]],
      ],
      [1 - e00[0], 0 - e00[1]],
    );
    const shot3 = endAt(sy, sz, 0.5)[1];
    const p3 = agree(agree(discrete3, shot3, 'p3 两种算法', 1e-6), 1 / 24 - 1 / 6, 'p3 z(½)');

    // p4：∫ (½y″² − y)，两端夹紧
    const G4: Second = (_x, y, q) => 0.5 * q * q - y;
    const fd4 = richardson(minimizeSecond(G4, 40, 0, 0, 0, 0).y[20], minimizeSecond(G4, 80, 0, 0, 0, 0).y[40]);
    const ritz4 = ritzSecond(G4, () => 0, 3)(0.5);
    const p4 = agree(agree(fd4, ritz4, 'p4 两种算法', 1e-6), 1 / 384, 'p4 y(½)');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
