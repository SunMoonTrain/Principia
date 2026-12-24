// 独立验算 physics.analytical-mechanics.hamiltons-principle 的 p1–p4（简单题、中等题）。
// 真实路径用打靶法求：按达朗贝尔原理数值积分，二分初速度让终点落在指定位置；作用量和运动一起积分（S' = L）。
// 作用量的变化用辛普森公式直接对变动后的路径积分，不用讲解里的二阶变分公式；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.hamiltons-principle.ts

import { fileURLToPath } from 'node:url';
import { RK4 } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import {
  accelerations,
  agree,
  chosen,
  derivative,
  eulerLagrange,
  lagrangian,
  simpson,
  type System,
} from './physics.analytical-mechanics._mech.ts';

const g = 9.8;

/** 一维系统从 (0, x0) 到 (T, x1) 的真实路径：打靶（割线法）求初速度，同时积分作用量。返回 [初速度, 作用量]。 */
function trueAction(sys: System, x0: number, x1: number, T: number): [number, number] {
  const run = (v: number): [number, number] => {
    const steps = 1000;
    const h = T / steps;
    const rk = new RK4(3);
    const y = Float64Array.from([x0, v, 0]);
    for (let i = 0; i < steps; i++) {
      rk.step(
        (t, s, out) => {
          out[0] = s[1];
          out[1] = accelerations(sys, [s[0]], [s[1]], t)[0];
          out[2] = lagrangian(sys, [s[0]], [s[1]], t);
        },
        i * h,
        y,
        h,
      );
    }
    return [y[0], y[2]];
  };
  let [va, vb] = [0, 1];
  let [fa, fb] = [run(va)[0] - x1, run(vb)[0] - x1];
  for (let k = 0; k < 30 && Math.abs(fb) > 1e-12; k++) {
    [va, fa, vb] = [vb, fb, vb - (fb * (vb - va)) / (fb - fa)];
    fb = run(vb)[0] - x1;
  }
  if (Math.abs(fb) > 1e-9) throw new Error('打靶没有收敛');
  return [vb, run(vb)[1]];
}

/** 沿路径 x(t)（t ∈ [0, T]）的作用量，辛普森积分；速度用数值求导。 */
function actionAlong(sys: System, x: (t: number) => number, T: number): number {
  return simpson((t) => lagrangian(sys, [x(t)], [derivative(x, t)], t), 0, T, 1000);
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.hamiltons-principle',
  notes: {
    p1: '任取一个质量、飞行时间和 η，直接积分 S(ε)；核对它没有一次项：由 ε = 1、2 两个值按 S0 + bε² 倒推的 S0 要等于直接积分的 S(0)。再把题里的两个数代进去。另外真的造一组质量、时间、η，使 S(1) = −4、S(2) = 5，直接积分 S(0)。',
    p2: '五个改过的 L 都数值地写出拉格朗日方程，在随机状态上看加速度是不是还等于 −g；再直接看原来的真实路径在新规则下 dS/dε 是不是零。',
    p3: '真实路径取 x ≡ 0 和一条不为零的正弦，直接积分 S[x + εη_n] − S[x]，从 n = 1 起一个一个试，记下头一次既见过变小又见过变大的 n；再用大于 2T/周期 的最小整数核对。',
    p4: '打靶求出 (0, 0) 到 (π/4 s, 1 m) 的真实运动，同时积分作用量。',
  },
  compute() {
    // p1：竖直抛出、原地接住。S(0) = −m g² T³/24，要它是 −7 J·s；η = h sin(πt/T)，要 ε² 的系数是 3
    const ball = (m: number): System => ({ masses: [m], positions: ([y]) => [[y]], potential: ([y]) => m * g * y });
    const T1 = 1.5;
    const throwAction = (m: number, h: number, e: number): number =>
      actionAlong(ball(m), (t) => (g / 2) * t * (T1 - t) + e * h * Math.sin((Math.PI * t) / T1), T1);
    // 任意一组质量、η：由 ε = 1、2 倒推的 S0 等于直接积分的 S(0)
    for (const [m, h] of [
      [0.2, 0.7],
      [1.3, -0.4],
    ]) {
      agree((4 * throwAction(m, h, 1) - throwAction(m, h, 2)) / 3, throwAction(m, h, 0), 'p1 倒推的 S0');
    }
    // 照题里的两个数造一组：S(1) = −4、S(2) = 5
    const m1 = (7 * 24) / (g * g * T1 ** 3);
    const h1 = Math.sqrt((3 * 4 * T1) / (m1 * Math.PI ** 2));
    agree(throwAction(m1, h1, 1), -4, 'p1 S(1)');
    agree(throwAction(m1, h1, 2), 5, 'p1 S(2)');
    const p1 = agree(throwAction(m1, h1, 0), (4 * -4 - 5) / 3, 'p1 真实路径的作用量');

    // p2：m = 1，t = 0 到 T = 2
    const fall: System = { masses: [1], positions: ([y]) => [[y]], potential: ([y]) => g * y };
    const T = 2;
    const real = (t: number): number => (g / 2) * t * (T - t);
    const eta = (t: number): number => t * (T - t) * (1 + t);
    const L = (q: number[], qd: number[], t: number): number => lagrangian(fall, q, qd, t);
    const rules: ((q: number[], qd: number[], t: number) => number)[] = [
      (q, qd, t) => 2 * L(q, qd, t),
      (q, qd, t) => -L(q, qd, t),
      (q, qd, t) => L(q, qd, t) + g * q[0],
      (q, qd, t) => L(q, qd, t) + g * 1.7 * qd[0],
      (q, qd, t) => L(q, qd, t) + g * t * qd[0],
    ];
    const moved = rules.map((rule) => {
      const byEquation = [
        [0.3, 1.2, 0.5],
        [-1.1, -0.4, 2.1],
      ].some(([q, qd, t]) => Math.abs(eulerLagrange(rule, [q], [qd], t)[0] + g) > 1e-5);
      const S = (e: number): number => {
        const x = (t: number): number => real(t) + e * eta(t);
        return simpson((t) => rule([x(t)], [derivative(x, t)], t), 0, T, 1000);
      };
      const byAction = Math.abs(derivative(S, 0)) > 1e-5;
      if (byEquation !== byAction) throw new Error('p2：运动方程和作用量两种判法不一致');
      return byEquation;
    });
    const p2 = chosen(moved);

    // p3：周期 3 s，T = 5 s；从 n = 1 起一个一个试
    const w3 = (2 * Math.PI) / 3;
    const osc3: System = { masses: [1], positions: ([x]) => [[x]], potential: ([x]) => 0.5 * w3 ** 2 * x * x };
    const T3 = 5;
    const bothFail = (path: (t: number) => number): number => {
      const S = (x: (t: number) => number): number =>
        simpson((t) => lagrangian(osc3, [x(t)], [derivative(x, t)], t), 0, T3, 4000);
      const base = S(path);
      let [smaller, larger] = [false, false];
      for (let n = 1; n <= 40; n++) {
        const change = S((t) => path(t) + 0.05 * Math.sin((n * Math.PI * t) / T3)) - base;
        if (change < 0) smaller = true;
        else larger = true;
        if (smaller && larger) return n;
      }
      throw new Error('p3：试到 40 还没有');
    };
    const tries = bothFail(() => 0);
    if (tries !== bothFail((t) => 0.3 * Math.sin(w3 * t + 0.4))) throw new Error('p3：两条真实路径的结果不同');
    const p3 = agree(tries, Math.floor((2 * T3) / 3) + 1, 'p3 试到第几个');

    // p4：m = 1、ω = 1，从 (0, 0) 到 (π/4, 1)
    const osc1: System = { masses: [1], positions: ([x]) => [[x]], potential: ([x]) => 0.5 * x * x };
    const [, S4] = trueAction(osc1, 0, 1, Math.PI / 4);
    const p4 = agree(S4, 0.5 / Math.tan(Math.PI / 4), 'p4 作用量');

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
