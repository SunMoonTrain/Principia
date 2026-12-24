// 独立验算 physics.electromagnetism.electric-field 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式；二是把点电荷摆在坐标上逐个算电场再按矢量相加、用龙格-库塔法积分运动，
// 第 1 题反过来按距离二分，不解方程。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.electric-field.ts

import { fileURLToPath } from 'node:url';
import { RK4, type Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { E_CHARGE, K8988, K_EXACT, M_E, agree, bisect, check, chosen, fieldAt, norm, scale, type Charge, type V3 } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.electric-field',
  notes: {
    p1: '反过来核对：小球放在原点，电荷由贴着纸屏的读数定出，对纸屏的距离二分，使退后 10 cm 处的电场（矢量形式的点电荷电场）正好是 40 N/C；和 10 cm ÷ (√(90/40) − 1) 核对。',
    p2: 'P 点取原点。A、B：两个 +1 nC 放在两侧各 1 cm 处，电场为零而总和不为零、离得很近（反例）；C、D、E：随机放 200 组各 5 个点电荷，再补一个点电荷使原点的电场为零（补上的位置、电荷由前面的和反推），全部电荷加倍、全部退到 2 倍远看电场是否仍为零，逐一拿走一个看电场是否离开零。',
    p3: '四个点电荷放在 (±0.1, ±0.1)，逐个算电场按矢量相加；和 4√2 kq/a² 核对。',
    p4: '用龙格-库塔法积分电子在板间的运动（水平匀速，竖直加速度 eE/m），积到水平走完 5.0 cm，读竖直位移；和 ½(eE/m)(L/v)² 核对。',
  },
  compute() {
    // p1（以 cm 为单位的距离 d，电荷由第一次读数定）
    const second = (d: number): number => {
      const q1 = (90 * (d / 100) ** 2) / K_EXACT;
      return norm(fieldAt([{ q: q1, r: [0, 0, 0] }], [0, 0, (d + 10) / 100]));
    };
    const p1 = agree(bisect((d) => second(d) - 40, 1, 500), 10 / (Math.sqrt(90 / 40) - 1), 'p1', 1e-10);

    // p2（P 点在原点；真空，k 取精确值）
    const O: V3 = [0, 0, 0];
    const pairSame: Charge[] = [
      { q: 1e-9, r: [-0.01, 0, 0] },
      { q: 1e-9, r: [0.01, 0, 0] },
    ];
    check(norm(fieldAt(pairSame, O)) < 1e-9, 'p2 A、B：反例里原点的电场为零');
    const A2 = pairSame.reduce((s, c) => s + c.q, 0) === 0;
    const B2 = pairSame.every((c) => norm(c.r) >= 1);
    let C2 = true;
    let D2 = true;
    let E2 = false;
    let seed = 20261224;
    const rnd = (): number => {
      seed = (seed * 48271) % 2147483647;
      return seed / 2147483647;
    };
    for (let trial = 0; trial < 200; trial++) {
      const cs: Charge[] = Array.from({ length: 5 }, () => ({
        q: (rnd() < 0.5 ? -1 : 1) * (0.5 + 3 * rnd()) * 1e-9,
        r: [0.3 + rnd(), 0.3 + rnd(), 0.3 + rnd()].map((x) => (rnd() < 0.5 ? -x : x)) as V3,
      }));
      const E0 = fieldAt(cs, O);
      // 补一个正电荷，放在 E0 所指的那一侧、离原点 1 m：它在原点的电场和 E0 相反，大小取成一样
      cs.push({ q: norm(E0) / K_EXACT, r: scale(1 / norm(E0), E0) });
      const size = cs.reduce((s, c) => s + norm(fieldAt([c], O)), 0);
      check(norm(fieldAt(cs, O)) < 1e-12 * size, 'p2：配出来的电荷在原点的电场为零');
      if (norm(fieldAt(cs.map((c) => ({ q: 2 * c.q, r: c.r })), O)) > 1e-11 * size) C2 = false;
      if (norm(fieldAt(cs.map((c) => ({ q: c.q, r: scale(2, c.r) })), O)) > 1e-11 * size) D2 = false;
      if (cs.some((_, i) => norm(fieldAt(cs.filter((__, j) => j !== i), O)) < 1e-6 * size)) E2 = true;
    }
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3（上面两个 +2.0 nC，下面两个 −2.0 nC，边长 0.20 m）
    const h = 0.1;
    const q = 2.0e-9;
    const E3 = fieldAt(
      [
        { q, r: [-h, h, 0] },
        { q, r: [h, h, 0] },
        { q: -q, r: [-h, -h, 0] },
        { q: -q, r: [h, -h, 0] },
      ],
      [0, 0, 0],
      K8988,
    );
    const p3 = agree(norm(E3), (4 * Math.SQRT2 * K8988 * q) / (0.2 * 0.2), 'p3', 1e-12);

    // p4
    const v0 = 2.0e7;
    const E = 1.0e4;
    const L = 0.05;
    const acc = (E_CHARGE * E) / M_E;
    const f: Derivative = (_t, y, out) => {
      out[0] = y[2];
      out[1] = y[3];
      out[2] = 0;
      out[3] = acc;
    };
    const rk = new RK4(4);
    const y = new Float64Array([0, 0, v0, 0]);
    const dt = L / v0 / 2000;
    let t = 0;
    while (y[0] < L - 1e-15) {
      rk.step(f, t, y, Math.min(dt, (L - y[0]) / v0));
      t += dt;
    }
    const p4 = agree(y[1], 0.5 * acc * (L / v0) ** 2, 'p4', 1e-9);
    check(Math.abs(K_EXACT - 8.988e9) / 8.988e9 < 1e-4, '常量');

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
