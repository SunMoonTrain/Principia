// 独立验算 math.calculus-of-variations.direct-methods 的 p1–p4（简单题、中等题）。
// 里茨近似一是把 J 在 y = Σc_iφ_i 上数值积分、直接对系数求极小（一元时黄金分割，多元时求二次函数的驻点）；
// 二是用多项式精确积分写出方程组 A c = b 再解。氢分子一题逐个检验「真正的值不高于计算值」允许的情形；
// 精确解恰好是基函数组合的那题，再和离散成节点值的完整问题（不用欧拉-拉格朗日方程）比较。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.direct-methods.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  chosen,
  derivative,
  discreteExtremal,
  discretize,
  goldenMin,
  integrate,
  polyAdd,
  polyDer,
  polyInt01,
  polyMul,
  polyScale,
  quadraticStationary,
  richardson,
  solve,
  type Integrand,
  type Vec,
} from './math.calculus-of-variations._variational.ts';

type Fn = (x: number) => number;

/** J[y] = ∫_0^1 F(x, y, y′)，y′ 数值求。 */
const J = (F: Integrand) => (y: Fn): number => integrate((x) => F(x, y(x), derivative(y, x)), 0, 1, 64);

/** 在 Σc_iφ_i 里求 J 的极小（J 是 c 的二次函数）：返回 [系数, 极小值]。 */
function ritzNumeric(F: Integrand, basis: Fn[]): [Vec, number] {
  const shape = (c: Vec): Fn => (x) => basis.reduce((s, phi, i) => s + c[i] * phi(x), 0);
  const Jc = (c: Vec): number => J(F)(shape(c));
  const c = quadraticStationary(Jc, basis.length);
  return [c, Jc(c)];
}

/** 完整问题离散成节点值（N 段、2N 段外推）的极小值。 */
function fullMinimum(F: Integrand, N: number): number {
  const value = (n: number): number => {
    const d = discretize(F, 0, 1, n, 0, 0);
    return d.J(quadraticStationary(d.J, d.count));
  };
  return richardson(value(N), value(2 * N));
}

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.direct-methods',
  notes: {
    p1: '两个基函数各做一次：一是对 J(c) = J[cφ]（数值积分）黄金分割求极小；二是 −b²/A，A = ∫φ′²、b = ∫xφ 按多项式精确积分。两者核对；和 −1/48、−3/160 核对，并核对精确解的最高点约在 0.58。',
    p2: '把「真正的最低能量 E ≤ 计算值」当作唯一的约束，在 E 的网格上逐个检验：A、C 要对每个（某个）允许的 E 成立，B 看允许的 E 和实验值的差是否总远大于误差，D 看加基函数后不升的计算值离实验值会不会更近，E 把计算值换成 −36110.0 再看实验值是否一定被排除。加基函数不升这一条，另在 p1 的泛函上用 1、2、3 个基函数实际算过。',
    p3: '一是在 c₁φ₁ + c₂φ₂ 上数值积分 J、求二次函数的驻点；二是多项式精确积分写出 2 × 2 方程组再解。两者核对；和 −1/45 核对（两个基函数正好张出精确解 (x − x³)/6，所以它也等于完整问题离散后外推的极小值，一并核过）。',
    p4: '一是对 J(c)（y = 1 + c·x(1 − x)，数值积分）黄金分割求极小；二是 J(c) 的多项式系数精确积分，配方。两者核对；和 c = −5/2、80·y(½) = 30 核对。另把完整问题离散成节点值求驻点，核对解答里的精确值 80/cosh(√10/2) ≈ 31.6，并核对 3 厘米粗时约 1/4600。',
  },
  compute() {
    const F1: Integrand = (x, y, p) => p * p - 2 * x * y;
    const phi: Fn = (x) => x * (1 - x);
    const phiPoly: Vec = [0, 1, -1];

    // p1
    const phi2: Fn = (x) => x * x * (1 - x);
    const twice = (
      [
        [phi, phiPoly],
        [phi2, [0, 0, 1, -1]],
      ] as [Fn, Vec][]
    ).map(([f, poly]) => {
      const Jc = (c: number): number => J(F1)((x) => c * f(x));
      const A = polyInt01(polyMul(polyDer(poly), polyDer(poly)));
      const b = polyInt01(polyMul([0, 1], poly));
      return agree(Jc(goldenMin(Jc, -2, 2)), -(b * b) / A, 'p1 两种算法', 1e-6);
    });
    agree(twice[0], -1 / 48, 'p1 左右对称的');
    agree(twice[1], -3 / 160, 'p1 偏右的');
    const top = goldenMin((x) => -(x - x ** 3) / 6, 0, 1);
    if (Math.abs(top - 0.58) > 0.005) throw new Error('p1 精确解的最高点不在约 0.58');

    // p2
    const basis = [0, 1, 2].map((k) => (x: number) => x * (1 - x) * x ** k);
    const ritzValues = [1, 2, 3].map((n) => ritzNumeric(F1, basis.slice(0, n))[1]);
    if (!ritzValues.every((v, i) => i === 0 || v <= ritzValues[i - 1] + 1e-12)) throw new Error('p2 加基函数以后升高了');
    const measured = -36113.6;
    const err = 0.3;
    // 真正的最低能量 E 允许取的值：不高于计算值
    const allowed = (computed: number): number[] => Array.from({ length: 4001 }, (_, i) => -36140 + i / 100).filter((E) => E <= computed + 1e-9);
    const near = (u: number, v: number): boolean => Math.abs(u - v) < 1e-6;
    const real = allowed(-36117.4);
    const A2 = real.every((E) => near(E, -36117.4));
    const B2 = real.every((E) => Math.abs(E - measured) > 10 * err);
    const C2 = real.some((E) => near(E, measured));
    const D2 = [0, 0.1, 1, 5].every((drop) => Math.abs(-36117.4 - drop - measured) >= Math.abs(-36117.4 - measured) - 1e-9);
    const E2 = allowed(-36110.0).every((E) => Math.abs(E - measured) > err);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const [, ritz3] = ritzNumeric(F1, [phi, (x) => x * x * (1 - x)]);
    const polys: Vec[] = [phiPoly, [0, 0, 1, -1]];
    const Aex = polys.map((pi) => polys.map((pj) => polyInt01(polyMul(polyDer(pi), polyDer(pj)))));
    const bex = polys.map((pi) => polyInt01(polyMul([0, 1], pi)));
    const cex = solve(Aex, bex);
    const yPoly = polyAdd(polyScale(polys[0], cex[0]), polyScale(polys[1], cex[1]));
    const exact3 = polyInt01(polyMul(polyDer(yPoly), polyDer(yPoly))) - 2 * polyInt01(polyMul([0, 1], yPoly));
    const p3 = agree(agree(ritz3, exact3, 'p3 两种算法', 1e-6), -1 / 45, 'p3 里茨极小值');
    agree(fullMinimum(F1, 64), p3, 'p3 和完整问题', 1e-6);

    // p4
    const F4: Integrand = (_x, y, p) => p * p + 10 * y * y;
    const shape4 = (c: number): Fn => (x) => 1 + c * phi(x);
    const cNum = goldenMin((c) => J(F4)(shape4(c)), -5, 5);
    const quad = polyInt01(polyAdd(polyMul(polyDer(phiPoly), polyDer(phiPoly)), polyScale(polyMul(phiPoly, phiPoly), 10)));
    const lin = polyInt01(polyScale(phiPoly, 20));
    const cExact = agree(-lin / (2 * quad), -5 / 2, 'p4 c');
    agree(cNum, cExact, 'p4 两种算法', 1e-6);
    const p4 = agree(80 * shape4(cExact)(0.5), 30, 'p4 温度');
    const middle = 80 * discreteExtremal(F4, 0, 1, 40, 1, 1)(0.5);
    agree(middle, 80 / Math.cosh(Math.sqrt(10) / 2), 'p4 完整问题', 1e-4);
    if (Math.abs(middle - 31.6) > 0.05) throw new Error('p4 精确值不是约 31.6');
    if (Math.abs(Math.cosh(Math.sqrt(10 / 0.03) / 2) - 4600) > 50) throw new Error('p4 细棒不是约 1/4600');

    return {
      p1: { type: 'tuple', value: twice },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
