// 独立验算 physics.newtonian-mechanics.energy-diagrams 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的做法（U′ = 0 求平衡位置、U″ 的正负判稳定性、动能 = E − U）；二是不用这些式子：
// 力取势能的数值导数的负值，把运动方程交给四阶龙格-库塔法积分——p3 从转折点积到原点读速率，
// p1 不用给出的势能，由滚动的几何算板中心的高度，看两侧是升是降；p4 直接算重力和弹簧拉力对转轴的力矩，二分出各个角度都为零的钩子高度。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.energy-diagrams.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, deg, deriv, linear, rk4Until } from './physics.newtonian-mechanics._nm.ts';

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.energy-diagrams',
  notes: {
    p1: 'U″(0) = mg(R − h)，厚度 2h 小于直径 7.4 cm 才稳定；和几何核对：把板的下表面放在圆的切线上，接触点沿板移动 Rθ，逐点算板中心的高度，在 θ = ±0.01 处比水平时高就是稳定；U′、U″ 也用数值求导核对。',
    p2: '逐条用例子：A U = x² 在 x = 1、3 处斜率 2、6，力 −2、−6 N（对）；B U = x²、E = 4 J 时 x = 0、1、1.5 处动能 4、3、1.75 J，最低处最快（对）；C U = x³ − 3x 的平衡位置 ±1 和 E 无关（错）；D U = x⁴，从 x = 0.1 静止放开，积分出它在 ±0.1 之间来回、不跑开，是稳定平衡（错）；E U 和 U + 5 的数值导数相同（对）。',
    p3: 'E = U(1) = 3 J，原点处 v = √(2E/m)；和积分核对：从转折点 x = 1 静止出发，力 −U′(x)，积到 x = 0。',
    p4: '(m + m₀/2)gL = kah，h 和 m + m₀/2 成正比，15.0 × 750/650 − 15.0 = 2.31 cm；和力矩核对：把杆切成 200 小段逐段算重力的力矩，任取 L = 0.40 m、a = 0.12 m，由第一种情形定 k，再二分出 m = 0.60 kg 时力矩为零的 h，在 20°、75°、130° 三个角度都一样；换一组 L、a 也一样。',
  },
  compute() {
    // p1
    const R1 = 3.7;
    const thick = [11.5, 9.0, 8.0, 5.3, 2.0];
    const U1 = (h: number) => (t: number) => (R1 + h) * Math.cos(t) + R1 * t * Math.sin(t);
    const height = (h: number) => (t: number) => {
      // 圆上的接触点 R(sin t, cos t)，板沿切线 (cos t, −sin t)，板的中央在接触点后面 R t 处，再沿法线抬高 h
      return R1 * Math.cos(t) - R1 * t * -Math.sin(t) + h * Math.cos(t);
    };
    const byFormula = thick.map((d) => R1 - d / 2 > 0);
    const byGeometry = thick.map((d) => {
      const H = height(d / 2);
      return H(0.01) > H(0) && H(-0.01) > H(0);
    });
    thick.forEach((d, i) => {
      check(byFormula[i] === byGeometry[i], `p1 选项 ${'ABCDE'[i]} 两种判断一致`);
      agree(U1(d / 2)(0.3), height(d / 2)(0.3), 'p1 题面的势能', 1e-12);
      check(Math.abs(deriv(U1(d / 2), 0)) < 1e-8, 'p1 水平是平衡位置');
      agree(deriv((t) => deriv(U1(d / 2), t, 1e-3), 0, 1e-3), R1 - d / 2, 'p1 二阶导数', 1e-4);
    });
    const p1 = chosen(byGeometry);

    // p2
    const optA = Math.abs(-deriv((x) => x * x, 3)) > Math.abs(-deriv((x) => x * x, 1));
    const Kat = (x: number) => 4 - x * x;
    const optB = Kat(0) > Kat(1) && Kat(1) > Kat(1.5);
    const eq = (x: number) => 3 * x * x - 3;
    const optC = !(eq(1) === 0 && eq(-1) === 0); // 平衡位置只由 U′ = 0 定，和 E 无关
    let xmax = 0;
    rk4Until(linear((_t, x) => -4 * x ** 3), [0.1, 0], 0, 1e-3, 1e7, (t, s) => {
      xmax = Math.max(xmax, Math.abs(s[0]));
      return t > 200 ? 1 : -1;
    });
    const optD = xmax > 0.1 + 1e-6; // 跑开才算「不是稳定平衡」
    const optE = Math.abs(deriv((x) => x ** 3, 0.7) - deriv((x) => x ** 3 + 5, 0.7)) < 1e-9;
    check(!optC && !optD, 'C、D 的反例成立');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m/s）
    const U3 = (x: number) => 2 * x * x + x ** 4;
    const m3 = 0.5;
    const e3 = rk4Until(linear((_t, x) => -deriv(U3, x, 1e-6) / m3), [1, 0], 0, 1e-5, 1e8, (_t, s) => -s[0]);
    const p3 = agree(Math.abs(e3.y[1]), Math.sqrt((2 * U3(1)) / m3), 'p3 原点处的速率', 1e-7);

    // p4（cm）
    const g = 9.8;
    // 杆和竖直向上成 th 角时，重力和弹簧拉力对转轴的力矩（顺着倒下的方向为正），只用力和力臂
    const torque = (m: number, k: number, L: number, a: number, h: number, th: number) => {
      const [ax, ay] = [a * Math.sin(th), a * Math.cos(th)];
      const [fx, fy] = [k * (0 - ax), k * (h - ay)];
      const N = 200;
      let rod = 0;
      for (let i = 0; i < N; i++) rod += ((i + 0.5) / N) * L * Math.sin(th) * (0.3 / N) * g;
      return L * Math.sin(th) * m * g + rod + (ay * fx - ax * fy);
    };
    const rises: number[] = [];
    for (const [L, a] of [[0.4, 0.12], [0.55, 0.2]]) {
      for (const th of [20, 75, 130].map((d) => d * deg)) {
        const k = bisect((q) => torque(0.5, q, L, a, 0.15, th), 1, 1e4);
        rises.push(100 * (bisect((h) => torque(0.6, k, L, a, h, th), 0.01, 1) - 0.15));
      }
    }
    const formula4 = (15 * (600 + 150)) / (500 + 150) - 15;
    for (const r of rises) agree(r, formula4, 'p4 钩子升高', 1e-6);
    const p4 = formula4;

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
