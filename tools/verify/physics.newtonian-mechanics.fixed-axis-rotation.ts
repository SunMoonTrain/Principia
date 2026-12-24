// 独立验算 physics.newtonian-mechanics.fixed-axis-rotation 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 I = Σmd²、I = ∫d²dm、L_z = Iω；二是 p1 把三个原子放进平面、连碳原子在内逐个算 L_z/ω，再二分出原子间的距离，
// p3 把细杆分成很多小段数值求和（不用积分公式），p4 用 RK4 积分圆环和圆盘之间的摩擦力矩，直到两者转得一样快。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.fixed-axis-rotation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, rk4Until } from './physics.newtonian-mechanics._nm.ts';

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.fixed-axis-rotation',
  notes: {
    p1: 'd = √(I/2m)；和把氧、碳、氧三个原子放在转到 37° 的直线上（碳原子取 1.99×10⁻²⁶ kg），逐个算角动量的 z 分量再除以 ω，二分出让它等于 7.17×10⁻⁴⁶ 的 d 核对。另验线索：碳在中间时换成碳 13 不变，在一头时变大，一氧化碳变大约 4.6%。',
    p2: '质量 1、长 1 的铁丝分成 200000 小段，把每一小段放到改动以后的三维位置上，数值求 Σ(x²+y²)dm。原来 1/12；A 圆圈 1/(4π²)（变）；B 对折、轴过折点 1/12（不变）；C 对折、轴过折好以后的中点 1/48（变）；D 右半段沿 z 抬高 0.05，1/12（不变）；E 轴和铁丝成 60° 角 1/16（变）。',
    p3: '以轴为原点从 −L/4 积到 3L/4：(7/48)ML²；和把杆分成 200000 小段、取每段中点的 md² 求和核对。',
    p4: '角动量守恒 ½MR²·30 = (½MR² + mR²)ω；和用 RK4 积分恒定摩擦力矩 0.05 N·m（圆盘减速、圆环加速）到两者角速度相等核对。',
  },
  compute() {
    // p1（10⁻¹⁰ m；质量以 10⁻²⁶ kg、转动惯量以 10⁻⁴⁶ kg·m² 为单位）
    const mO = 2.66;
    const mC = 1.99;
    const th = (37 * Math.PI) / 180;
    const w = 2.5;
    const inertia = (d: number) => {
      const atoms = [
        { m: mO, s: -d },
        { m: mC, s: 0 },
        { m: mO, s: d },
      ];
      const Lz = atoms.reduce((acc, a) => {
        const x = a.s * Math.cos(th);
        const y = a.s * Math.sin(th);
        return acc + a.m * (x * (w * x) - y * (-w * y));
      }, 0);
      return Lz / w;
    };
    const p1 = agree(bisectN((d) => inertia(d) - 7.17, 0.1, 10, 100), Math.sqrt(7.17 / (2 * mO)), 'p1 原子间的距离', 1e-12);

    // p1 的线索：对质心算三个原子排成一线时的转动惯量，碳 12 换成碳 13，碳在中间才不变
    const aboutCm = (atoms: { m: number; s: number }[]) => {
      const mass = atoms.reduce((acc, a) => acc + a.m, 0);
      const c = atoms.reduce((acc, a) => acc + a.m * a.s, 0) / mass;
      return atoms.reduce((acc, a) => acc + a.m * (a.s - c) ** 2, 0);
    };
    const ratio = (sC: number, sO: number[]) =>
      aboutCm([{ m: 13.003, s: sC }, ...sO.map((s) => ({ m: 15.995, s }))]) / aboutCm([{ m: 12, s: sC }, ...sO.map((s) => ({ m: 15.995, s }))]);
    check(Math.abs(ratio(0, [-1, 1]) - 1) < 1e-12, 'p1 碳在中间，换成碳 13 不变');
    check(ratio(0, [1, 2]) > 1.03, 'p1 碳在一头，换成碳 13 就变大');
    check(Math.abs(ratio(0, [1]) - 1.046) < 5e-4, 'p1 一氧化碳换成碳 13，变大约 4.6%');

    // p2：铁丝质量 1、长 1，s 从 −1/2 到 1/2，place(s) 是改动以后那一小段的位置（转轴取作 z 轴）
    const wire = (place: (s: number) => [number, number, number]) => {
      const n = 200000;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const [x, y] = place(-0.5 + (i + 0.5) / n);
        sum += (x * x + y * y) / n;
      }
      return sum;
    };
    const I0 = wire((u) => [u, 0, 0]);
    check(Math.abs(I0 - 1 / 12) < 1e-9, 'p2 原来的转动惯量');
    const rc = 1 / (2 * Math.PI);
    const shapes = [
      wire((u) => [rc * Math.cos(2 * Math.PI * u), rc * Math.sin(2 * Math.PI * u), 0]),
      wire((u) => [Math.abs(u), 0, 0]),
      wire((u) => [Math.abs(u) - 0.25, 0, 0]),
      wire((u) => (u < 0 ? [u, 0, 0] : [u, 0, 0.05])),
      wire((u) => [u * Math.sin(Math.PI / 3), 0, u * Math.cos(Math.PI / 3)]),
    ];
    const p2 = chosen(shapes.map((v) => Math.abs(v - I0) < 1e-9));

    // p3（kg·m²）
    const M = 1.2;
    const L = 0.8;
    const N = 200000;
    const dx = L / N;
    let Ibar = 0;
    for (let i = 0; i < N; i++) {
      const x = -L / 4 + (i + 0.5) * dx;
      Ibar += (M / L) * dx * x * x;
    }
    const p3 = agree(Ibar, (7 / 48) * M * L * L, 'p3 细杆的转动惯量', 1e-9);

    // p4（rad/s）
    const Id = 0.5 * 2.0 * 0.1 ** 2;
    const Ir = 1.0 * 0.1 ** 2;
    const tau = 0.05;
    const slip = rk4Until((_t, _s) => [-tau / Id, tau / Ir], [30, 0], 0, 1e-4, 1e7, (_t, s) => s[1] - s[0]);
    const p4 = agree(slip.y[0], (Id * 30) / (Id + Ir), 'p4 共同的角速度', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
