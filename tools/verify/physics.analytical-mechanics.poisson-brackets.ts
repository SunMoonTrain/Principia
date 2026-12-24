// 独立验算 physics.analytical-mechanics.poisson-brackets 的 p1–p4（简单题、中等题）。
// 泊松括号按本节的定义用数值偏导数算；「守不守恒」既看 {f, H} 在随机状态上是不是零，也积分一段运动看 f 变没变；
// 周期平均把被平均的量挂在状态上和运动一起积分；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.poisson-brackets.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, integrateTo, integrateUntil, random } from './physics.analytical-mechanics._mech.ts';
import { canonical, onePeriod, poisson, withIntegral, type PhaseFunction } from './physics.analytical-mechanics._hamilton.ts';

const rnd = random(1781);

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.poisson-brackets',
  notes: {
    p1: '取 H = −Γ₁Γ₂ ln r。一种办法：在随机状态上数值求 {x₁, H}、{x₂, H}，由 a{x₁, H} + b{x₂, H} = 0 定出 a:b，再求 (a·0 + b·12)/(a + b)。另一种办法：从 (0, 0)、(12, 0) 出发积分，由每个漩涡走过的三个点各求圆心，两个圆心应当重合。',
    p2: '对每个量：在 6 个随机状态上数值求 {f, H}，再从一个随机状态积分 5 秒看 f 的变化；两样都为零才算守恒。A、D 守恒，L_z 和 p_y 不守恒。',
    p3: '在题给的状态处数值求 {L_z, A_x}（L_z 在前），和 −p_xL_z − y/r 核对；e 另外由运动核对：倒着积分到近日点，最近的距离应当是 L_z²/(1 + e)。',
    p4: '从 q = 0、p = √6（E = 3）出发积分一个周期，同时积分 p²/2，除以周期得到平均动能；顺带核对 qp 回到原值。和 ⟨p²⟩ = ⟨q⁴⟩ 推出的 2E/3 核对。',
  },
  compute() {
    // p1：q = (x₁, x₂)，p = (Γ₁y₁, Γ₂y₂)
    const vortexH =
      (G1: number, G2: number): PhaseFunction =>
      (q, p) =>
        -G1 * G2 * Math.log(Math.hypot(q[0] - q[1], p[0] / G1 - p[1] / G2));
    // 由括号定出 a:b（取 a = 1），几个随机状态给出的比应当相同
    const fromBracket = (G1: number, G2: number): number => {
      const H = vortexH(G1, G2);
      const ratios = Array.from({ length: 4 }, () => {
        const [q, p] = [
          [rnd(), 2 + rnd()],
          [G1 * (1 + rnd()), -G2 * rnd()],
        ];
        return -poisson((s) => s[0], H, q, p) / poisson((s) => s[1], H, q, p);
      });
      const b = ratios.reduce((s, r) => agree(s, r, 'p1 a:b 随状态变', 1e-6));
      return (12 * b) / (1 + b);
    };
    // 积分运动，由走过的三个点求圆心
    const fromMotion = (G1: number, G2: number): number => {
      const f = canonical(vortexH(G1, G2));
      const states = [0, 25, 50].map((t) => (t === 0 ? [0, 12, 0, 0] : integrateTo(f, [0, 12, 0, 0], 0, t, 2e-2)));
      const centre = (a: number[], b: number[], c: number[]): number => {
        const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
        const n = (v: number[]): number => v[0] ** 2 + v[1] ** 2;
        const x = (n(a) * (b[1] - c[1]) + n(b) * (c[1] - a[1]) + n(c) * (a[1] - b[1])) / d;
        const y = (n(a) * (c[0] - b[0]) + n(b) * (a[0] - c[0]) + n(c) * (b[0] - a[0])) / d;
        if (Math.abs(y) > 1e-5) throw new Error('p1 圆心不在 x 轴上');
        return x;
      };
      const [a1, b1, c1] = states.map((y) => [y[0], y[2] / G1]);
      const [a2, b2, c2] = states.map((y) => [y[1], y[3] / G2]);
      return agree(centre(a1, b1, c1), centre(a2, b2, c2), 'p1 两个圆心不重合', 1e-5);
    };
    const p1 = [
      agree(fromBracket(3, 1), fromMotion(3, 1), 'p1 同向', 1e-5),
      agree(fromBracket(3, -1), fromMotion(3, -1), 'p1 反向', 1e-5),
    ];

    // p2：H = ½(p_x² + p_y²) + ½(x² + 4y²)，状态 q = (x, y)、p = (p_x, p_y)
    const H2: PhaseFunction = (q, p) => 0.5 * (p[0] ** 2 + p[1] ** 2) + 0.5 * (q[0] ** 2 + 4 * q[1] ** 2);
    const fs: PhaseFunction[] = [
      (q, p) => 0.5 * (p[0] ** 2 + q[0] ** 2),
      (q, p) => q[0] * p[1] - q[1] * p[0],
      (_q, p) => p[1],
      (q, p) => 0.5 * p[1] ** 2 + 2 * q[1] ** 2,
    ];
    const state = (): [number[], number[]] => [
      [2 * rnd() - 1, 2 * rnd() - 1],
      [2 * rnd() - 1, 2 * rnd() - 1],
    ];
    const conserved = (f: PhaseFunction): boolean => {
      const bracketZero = Array.from({ length: 6 }, () => {
        const [q, p] = state();
        return Math.abs(poisson(f, H2, q, p)) < 1e-7;
      }).every(Boolean);
      const [q0, p0] = state();
      const end = integrateTo(canonical(H2), [...q0, ...p0], 0, 5, 1e-3);
      const drift = Math.abs(f([end[0], end[1]], [end[2], end[3]], 5) - f(q0, p0, 0));
      return bracketZero && drift < 1e-7;
    };
    const p2 = chosen(fs.map(conserved));

    // p3：H = ½p² − 1/r，x = 0、y = 1、p_x = −0.75、p_y = 1.49
    const H3: PhaseFunction = (q, p) => 0.5 * (p[0] ** 2 + p[1] ** 2) - 1 / Math.hypot(...q);
    const Lz: PhaseFunction = (q, p) => q[0] * p[1] - q[1] * p[0];
    const Ax: PhaseFunction = (q, p) => p[1] * (q[0] * p[1] - q[1] * p[0]) - q[0] / Math.hypot(...q);
    for (let i = 0; i < 4; i++) {
      const [q, p] = [[1 + rnd(), 1 + rnd()], [rnd(), rnd()]];
      if (Math.abs(poisson(Lz, H3, q, p)) > 1e-7 || Math.abs(poisson(Ax, H3, q, p)) > 1e-7) throw new Error('p3 L_z 或 A_x 不守恒');
    }
    const [q3, mom3] = [[0, 1], [-0.75, 1.49]];
    const C3 = agree(poisson(Lz, Ax, q3, mom3), 0.75 * 0.75 - 1, 'p3 C');
    const e3 = Math.hypot(Ax(q3, mom3, 0), C3);
    // 倒着走就是把动量反号；r·p 变号的时候在近日点
    const peri = integrateUntil(canonical(H3), [0, 1, 0.75, -1.49], 0, 1e-4, 10, (_t, y) => y[0] * y[2] + y[1] * y[3]);
    if (!peri) throw new Error('p3 没有找到近日点');
    agree(0.75 ** 2 / Math.hypot(peri.y[0], peri.y[1]) - 1, e3, 'p3 离心率');
    const p3 = [C3, e3];

    // p4：H = p²/2 + q⁴/4，E = 3，周期平均的动能
    const H4: PhaseFunction = (q, p) => p[0] ** 2 / 2 + q[0] ** 4 / 4;
    const f4 = withIntegral(canonical(H4), 1, (_q, p) => p[0] ** 2 / 2);
    const per = onePeriod(f4, [0, Math.sqrt(6), 0], 0, 1e-4, 100);
    if (Math.abs(per.y[0] * per.y[1] - 0) > 1e-6) throw new Error('p4 qp 没回到原值');
    const p4 = agree(per.y[2] / per.T, (2 * 3) / 3, 'p4 平均动能');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
