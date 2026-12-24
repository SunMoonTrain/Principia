// 独立验算 math.calculus-of-variations.second-variation 的 p1–p4（简单题、中等题）。
// 数值题一是把泛函离散或数值积分、二分它变号的地方，二是由 F 数值求二阶偏导数或用另一种离散。勒让德条件的选择题在网格上数值求 F_y′y′，
// 判为不满足的选项再从一个 F_y′y′ < 0 的点数值地积分出一条极值曲线，确认反例真的在某条极值曲线上。
// 单独运行：npx tsx tools/verify/math.calculus-of-variations.second-variation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  bisect,
  chosen,
  derivative,
  eulerLagrangeAccel,
  extremalFlow,
  integrate,
  integrateTo,
  secondDerivative,
  type Integrand,
} from './math.calculus-of-variations._variational.ts';

type Fn = (x: number) => number;

/** 二阶偏导数：F 对第 i、j 个变量（0 = x，1 = y，2 = p）。 */
function partial2(F: Integrand, i: number, j: number, v: [number, number, number], h = 1e-3): number {
  const at = (di: number, dj: number): number => {
    const w: [number, number, number] = [...v];
    w[i] += di;
    w[j] += dj;
    return F(...w);
  };
  return (at(h, h) - at(h, -h) - at(-h, h) + at(-h, -h)) / (4 * h * h);
}

export const verification: Verification = {
  lesson: 'math.calculus-of-variations.second-variation',
  notes: {
    p1: '总价是 y 的二次式。一是把 J 离散成节点值的二次型，对路长 1、3、3.3、6、20、80 消元看它是不是正定：老规矩在 3 还是正定、3.3 就不是，添了新规矩处处正定，所以前三个选项都不对；二是由 F 的二阶偏导数数值求 P、Q，得 P = 2、Q ≡ 0，再对几条不低于 0 的路数值积分，总价等于 ∫y′²，都是正的。两者核对。',
    p2: '在 x、y、p ∈ [−2, 2] 的网格上数值求 F_y′y′：A、B、E 处处 ≥ 0；C 处处是 −6，D 在 p < 0 时为负。C、D 再从 F_y′y′ < 0 的点出发按数值的欧拉-拉格朗日方程积分一小段，确认那里真有一条极值曲线（C 是抛物线 y″ = −1/6，D 是斜率为负的直线），勒让德条件在它上面不成立。',
    p3: '一是对给定的 ω 数值积分 J[x(1 − x)]（导数数值求），二分变号的 ω，换算成每分钟的转数；二是把绳子离散成 η 的折线（400 段），用离散的和求变号的 ω，400、800 段外推。两者核对；和 6000/π 核对。另核对 sin πx 给出的约 1897 转。',
    p4: '一是数值求 W″，二分它的两个零点；二是不求导：比较「匀速 v」和「一半时间 v + δ、一半时间 v − δ」（δ = 10⁻²）的耗能，找相等的两个 v，减去 δ² 引起的偏差。两者核对；和 2、3 核对。',
  },
  compute() {
    // p1：老规矩 F = y′² − y²，新规矩 F = y′² − y² − 2x y y′，两端为零
    const oldRule: Integrand = (_x, y, p) => p * p - y * y;
    const newRule: Integrand = (x, y, p) => p * p - y * y - 2 * x * y * p;
    // 离散：J = Σ h F(中点, 平均, 差商)，三对角的二次型；沿对角线消元，主元全为正就是正定（没有一条路的总价是负的）
    const neverPays = (F: Integrand, b: number): boolean => {
      const N = Math.max(200, 40 * Math.ceil(b));
      const h = b / N;
      const seg = (i: number, u: number, v: number): number => h * F((i + 0.5) * h, (u + v) / 2, (v - u) / h);
      let pivot = 0;
      let prevOff = 0;
      for (let i = 1; i < N; i++) {
        const diag = seg(i - 1, 0, 1) + seg(i, 1, 0);
        const off = (seg(i, 1, 1) - seg(i, 1, 0) - seg(i, 0, 1)) / 2;
        pivot = i === 1 ? diag : diag - (prevOff * prevOff) / pivot;
        if (pivot <= 0) return false;
        prevOff = off;
      }
      return true;
    };
    if (!neverPays(oldRule, 3) || neverPays(oldRule, 3.3)) throw new Error('p1 老规矩的界不在 π');
    const byForm = [
      [1, 3].some((b) => !neverPays(newRule, b)),
      !neverPays(newRule, 3.3),
      neverPays(newRule, 3.3) && [6, 20, 80].some((b) => !neverPays(newRule, b)),
      [1, 3, 3.3, 6, 20, 80].every((b) => neverPays(newRule, b)),
    ];
    const Pnew = [0.3, 1.7, 5].map((x) => partial2(newRule, 2, 2, [x, 0, 0]));
    const Qnew = [0.3, 1.7, 5].map((x) => partial2(newRule, 1, 1, [x, 0, 0]) - derivative((t) => partial2(newRule, 1, 2, [t, 0, 0]), x));
    const zeroQ = Pnew.every((v) => Math.abs(v - 2) < 1e-6) && Qnew.every((v) => Math.abs(v) < 1e-6);
    const roads = [1, 3.3, 8].flatMap((b): [Fn, number][] => [
      [(x) => x * (b - x), b],
      [(x) => x ** 3 * (b - x) ** 2, b],
      [(x) => Math.sin((Math.PI * x) / b), b],
    ]);
    const dearer = roads.every(([y, b]) => {
      const total = integrate((x) => newRule(x, y(x), derivative(y, x)), 0, b, 64);
      const climb = integrate((x) => derivative(y, x) ** 2, 0, b, 64);
      return total > 0 && Math.abs(total - climb) < 1e-6 * climb;
    });
    if (byForm[3] !== (zeroQ && dearer)) throw new Error('p1 两种算法不一致');
    if (Math.abs(oldRule(2, 1, 2) - 3) > 1e-12 || Math.abs(newRule(2, 1, 2) + 5) > 1e-12) throw new Error('p1 题面里的净付 3 元、倒赚 5 元');
    const p1 = chosen(byForm);

    // p2
    const options: Integrand[] = [
      (x, _y, p) => x * x * Math.sqrt(1 + p * p),
      (x, y, p) => p * p + x * y * p,
      (_x, y, p) => y - 3 * p * p,
      (_x, _y, p) => p ** 3,
      (_x, _y, p) => (1 + p * p) ** 1.5,
    ];
    const grid = [-2, -1.3, -0.6, 0, 0.6, 1.3, 2];
    const p2 = chosen(
      options.map((F) => {
        let worst: [number, number, number] | null = null;
        let min = Infinity;
        for (const x of grid) for (const y of grid) for (const p of grid) {
          const v = partial2(F, 2, 2, [x, y, p]);
          if (v < min) [min, worst] = [v, [x, y, p]];
        }
        if (min >= -1e-6) return true;
        // 反例：从 F_y′y′ < 0 的点出发积分一小段极值曲线，沿途 F_y′y′ 仍为负、方程的余项为零
        const [x0, y0, p0] = worst!;
        const end = integrateTo(extremalFlow(F), [y0, p0, 0], x0, x0 + 0.2, 1e-3);
        const residual = Math.abs(eulerLagrangeAccel(F, x0 + 0.2, end[0], end[1]) - secondDerivative((t) => integrateTo(extremalFlow(F), [y0, p0, 0], x0, t, 1e-3)[0], x0 + 0.2, 1e-2));
        if (residual > 1e-5 || partial2(F, 2, 2, [x0 + 0.2, end[0], end[1]]) >= 0) throw new Error('p2 反例不成立');
        return false;
      }),
    );

    // p3：J = ∫(20y′² − 0.005ω²y²)
    const JRope = (eta: Fn) => (w: number): number => integrate((x) => 20 * derivative(eta, x) ** 2 - 0.005 * w * w * eta(x) ** 2, 0, 1, 64);
    const parabola: Fn = (x) => x * (1 - x);
    const rpm = (w: number): number => (w * 60) / (2 * Math.PI);
    const w3 = bisect(JRope(parabola), 50, 500);
    const polygon = (N: number): number => {
      let a = 0;
      let b = 0;
      for (let i = 0; i < N; i++) {
        const [u, v] = [parabola(i / N), parabola((i + 1) / N)];
        a += (v - u) ** 2 * N;
        b += (u * u + u * v + v * v) / 3 / N;
      }
      return Math.sqrt((20 * a) / (0.005 * b));
    };
    const p3 = agree(agree(rpm(w3), rpm((4 * polygon(800) - polygon(400)) / 3), 'p3 两种算法', 1e-6), 6000 / Math.PI, 'p3 转速', 1e-6);
    if (Math.abs(rpm(bisect(JRope((x) => Math.sin(Math.PI * x)), 50, 500)) - 1897) > 1) throw new Error('p3 sin πx 的转速不是约 1897');

    // p4
    const W = (v: number): number => 0.1 * v ** 4 - v ** 3 + 3.6 * v * v - 0.5 * v + 1.5;
    const Wpp = (v: number): number => secondDerivative(W, v, 1e-2);
    const zeros = [bisect(Wpp, 1, 2.5), bisect(Wpp, 2.5, 4)];
    const mixGain = (v: number, d: number): number => (W(v + d) + W(v - d)) / 2 - W(v);
    const mixed = [0, 1].map((i) => {
      const at = (d: number): number => (i === 0 ? bisect((v) => mixGain(v, d), 1, 2.5) : bisect((v) => mixGain(v, d), 2.5, 4));
      return (4 * at(1e-2) - at(2e-2)) / 3;
    });
    const p4 = zeros.map((z, i) => agree(agree(z, mixed[i], 'p4 两种算法', 1e-6), 2 + i, 'p4 速率', 1e-6));
    if (!(mixGain(2.5, 0.5) < 0 && Math.abs(W(2.5) - 11.03) < 0.005 && Math.abs((W(1.5) + W(3.5)) / 2 - 10.98) < 0.006)) throw new Error('p4 解答里的数');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
