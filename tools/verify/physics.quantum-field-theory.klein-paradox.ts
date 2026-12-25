// 独立验算 physics.quantum-field-theory.klein-paradox 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：第 1 题的指数由坡上的 κ 直接数值积分、二分坡宽，再拿波动方程的数值解核指数；
// 第 3、4 题直接积分 φ″ = −[(E − V)² − m²c⁴]φ，墙是一道极陡的光滑坡，墙里留哪一支按波包往哪边走来定。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.klein-paradox.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/** 色散 (E − V)² = q² + 1（ħ = m = c = 1）在 q 处的群速度，用差分求，取 E − V 和给的 sign 同号的那一支。 */
function groupVelocity(q: number, sign: number): number {
  const branch = (x: number) => sign * Math.sqrt(x * x + 1);
  return (branch(q + 1e-5) - branch(q - 1e-5)) / 2e-5;
}

/**
 * 没有自旋的粒子碰上从 0 升到 V0 的墙，势能的形状是 V0·shape(x)，坡在 [−X, X] 里。ħ = m = c = 1。
 * 右边远处写死往右走的波，倒着积分到左边，分出射来的和弹回的。返回弹回与射来的流之比、走进墙里的流与射来的流之比。
 */
function scatter(E: number, V0: number, shape: (x: number) => number, X: number, n: number): { R: number; T: number } {
  const k = Math.sqrt(E * E - 1);
  const inside = (E - V0) ** 2 - 1;
  const size = Math.sqrt(Math.abs(inside));
  // 右边 e^{iqx}：两个候选 ±size 里留群速度往右的；没有波时留往里变小的
  const q = inside > 0 ? [size, -size].find((c) => groupVelocity(c, Math.sign(E - V0)) > 0)! : 0;
  const c = (x: number) => 1 - (E - V0 * shape(x)) ** 2;
  let y = [1, 0];
  let d = inside > 0 ? [0, q] : [-size, 0];
  const h = -(2 * X) / n;
  for (let i = 0; i < n; i++) {
    const x = X + i * h;
    const [c0, c1, c2] = [c(x), c(x + h / 2), c(x + h)];
    const next: number[] = [];
    const slope: number[] = [];
    for (let p = 0; p < 2; p++) {
      const [u, v] = [y[p]!, d[p]!];
      const [k1, l1] = [v, c0 * u];
      const [k2, l2] = [v + (h / 2) * l1, c1 * (u + (h / 2) * k1)];
      const [k3, l3] = [v + (h / 2) * l2, c1 * (u + (h / 2) * k2)];
      const [k4, l4] = [v + h * l3, c2 * (u + h * k3)];
      next.push(u + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4));
      slope.push(v + (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4));
    }
    y = next;
    d = slope;
  }
  // φ = A e^{ikx} + B e^{−ikx}，|A|、|B| 和在哪里取无关
  const A2 = ((y[0]! + d[1]! / k) ** 2 + (y[1]! - d[0]! / k) ** 2) / 4;
  const B2 = ((y[0]! - d[1]! / k) ** 2 + (y[1]! + d[0]! / k) ** 2) / 4;
  return { R: B2 / A2, T: q / k / A2 };
}

const ramp = (width: number) => (x: number) => Math.min(1, Math.max(0, x / width + 0.5));

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.klein-paradox',
  notes: {
    p1: '坡上的 κ 数值积分、二分坡宽，得 6.646 pm；再直接解波动方程，走进墙里的流是射来的 10⁻⁶ 上下，坡宽加倍就再小六个数量级（坡脚的折角只改系数）。常见的错：指数漏了 2 得 13.3，用康普顿波长（多一个 2π）得 41.8，都在容差以外。',
    p2: '直接用题面的数相除，得 0.00730 和 107。常见的错：用康普顿波长得 0.0459、671，倒过来除得 137、0.00937，都在容差以外。',
    p3: '扫墙高，直接解波动方程，R = 1 的那一段两头二分，得 38.952 和 39.974，照题面填 39.0 和 40.0，都在容差 0.06 以内。常见的错：两份静能都加在上面得 39.5、40.5，电子的能量漏了静能得 38.4、39.5，都在容差以外。',
    p4: '墙是一道宽 0.0004 的坡，直接解波动方程，墙里留哪一支由差分求出的群速度定。R = 4 有两个墙高 3.155 和 7.292，再加高时 R 变大的是前一个；7.29 在容差以外。',
  },
  compute() {
    const hc = 197.3; // MeV·fm
    const me = 0.511; // MeV

    // ---------- p1 ----------
    const [V0, E] = [2.0, 1.0];
    const exponent = (L: number) => {
      const n = 20000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const u = E - (V0 * (i + 0.5)) / n;
        s += Math.sqrt(Math.max(0, me * me - u * u)) / hc;
      }
      return (2 * s * L) / n;
    };
    const L = bisectN((x) => exponent(x) - Math.log(1e6), 1, 1e6);
    // 长度以 ħ/mc、能量以 mc² 为单位，直接解方程；只核指数，系数差几倍不管
    const width = L / (hc / me);
    const flow = Math.abs(scatter(E / me, V0 / me, ramp(width), width / 2, 40000).T);
    check(flow > 1e-7 && flow < 1e-5, `p1：解波动方程得到的流 ${flow} 和 10⁻⁶ 同一量级`);
    const flow2 = Math.abs(scatter(E / me, V0 / me, ramp(2 * width), width, 80000).T);
    check(Math.abs(Math.log10(flow2 / flow) + 6) < 0.3, 'p1：坡宽加倍，流再小六个数量级');

    // ---------- p2 ----------
    const p2 = [hc / me / (0.0529 * 1e6), hc / 2.2 / 0.84];

    // ---------- p3 ----------
    const energy = Math.hypot(hc / 5.0, me) / me; // 以 mc² 为单位
    const steep = 1e-5; // 坡宽，以 ħ/mc 为单位；这里的 k 约 77
    const blocked = (V: number) => (Math.abs(scatter(energy, V, ramp(steep), steep / 2, 200).R - 1) < 1e-9 ? 1 : -1);
    check(blocked(energy) === 1 && blocked(energy - 3) === -1 && blocked(energy + 3) === -1, 'p3：正中间全部弹回，两边都有波进墙');
    const p3 = [bisectN((V) => blocked(V), energy - 3, energy) * me, bisectN((V) => blocked(V), energy + 3, energy) * me];

    // ---------- p4 ----------
    const R = (V: number) => scatter(2, V, ramp(4e-4), 2e-4, 400).R;
    // k = q（V = 4）处 R 冲到无穷大：左边 R 随墙高上升，右边下降
    const low = bisectN((V) => R(V) - 4, 3.0001, 3.9);
    const high = bisectN((V) => R(V) - 4, 4.1, 40);
    agree(R(high), 4, 'p4：另一个墙高也弹回 400 个', 1e-3);
    check(R(low + 0.01) > R(low) && R(high + 0.01) < R(high), 'p4：再加高一点，只有矮的那一个弹回得更多');

    return {
      p1: { type: 'number', value: L / 1000 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: low },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
