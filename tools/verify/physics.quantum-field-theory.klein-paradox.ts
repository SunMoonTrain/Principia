// 独立验算 physics.quantum-field-theory.klein-paradox 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：第 1 题的指数由坡上的 κ 直接数值积分，再拿波动方程的数值解核机会；第 2 题再由波数反推一遍；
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

/** 从 0 升到 1 的坡，全宽 2X，中间一段是匀的，两头各用长 s 的一段慢慢弯进去（斜率按 1 − cos 起落），没有折角。 */
const roundedRamp = (X: number, s: number) => (x: number) => {
  const y = x + X;
  const total = 2 * X - s; // 斜率取 1 时升高的总量
  const bend = (u: number) => s * ((u * u) / 2 + (Math.cos(2 * Math.PI * u) - 1) / (4 * Math.PI * Math.PI));
  if (y <= 0) return 0;
  if (y >= 2 * X) return 1;
  if (y < s) return bend(y / s) / total;
  if (y > 2 * X - s) return 1 - bend((2 * X - y) / s) / total;
  return (y - s / 2) / total;
};

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.klein-paradox',
  notes: {
    p1: '每走 h/mc 升高一份（两份）mc²，对过不去的那段路上的 κ 数值积分，得指数 19.739、9.870，机会 2.675×10⁻⁹、5.172×10⁻⁵；再直接解波动方程，走进墙里的流和射来的之比同这两个数差不到千分之一（坡的两头弯进去，没有折角）。写成 a×10⁻ⁿ，n 由算出来的机会定，照题面填 2.68、9、5.17、5。常见的错：路长当成 ħ/mc 得 4.32×10⁻²，指数漏了 2 时（1）得 5.17×10⁻⁵，都在容差以外。',
    p2: '直接用题面的数相除，再由「动量等于 ħ/活动范围时，pc 是 mc² 的几倍」核一遍，得 106.8 和 0.6214，照题面填 107 和 0.621。常见的错：用康普顿波长得 671、3.90，倒过来除得 0.00937、1.61，都在容差以外。',
    p3: '扫墙高，直接解波动方程，R = 1 的那一段两头二分，得 38.952 和 39.974，照题面填 39.0 和 40.0，都在容差 0.06 以内。常见的错：两份静能都加在上面得 39.5、40.5，电子的能量漏了静能得 38.4、39.5，都在容差以外。',
    p4: '墙是一道宽 0.0004 的坡，直接解波动方程，墙里留哪一支由差分求出的群速度定。R = 4 有两个墙高 3.155 和 7.292，再加高时 R 变大的是前一个；7.29 在容差以外。',
  },
  compute() {
    const hc = 197.3; // MeV·fm
    const me = 0.511; // MeV

    // ---------- p1 ----------
    // ħ = m = c = 1：长度以 ħ/mc 为单位，h/mc 是 2π；每走 2π 势能升高 rise 份 mc²
    const chance = (rise: number) => {
      const force = rise / (2 * Math.PI);
      const n = 200000;
      const d = 2 / force; // 过不去的那段路
      let s = 0;
      for (let i = 0; i < n; i++) s += Math.sqrt(Math.max(0, 1 - (1 - (force * d * (i + 0.5)) / n) ** 2));
      const wkb = Math.exp((-2 * s * d) / n);
      // 直接解波动方程：中间一段匀强，升 6 份；两头弯进去，免得折角掺进反射。能量在正中间
      const bend = 10; // 每头弯进去的长度
      const X = 3 / force + bend;
      const V0 = force * (2 * X - bend);
      const flow = Math.abs(scatter(V0 / 2, V0, roundedRamp(X, bend), X, 400000).T);
      check(Math.abs(flow / wkb - 1) < 1e-3, `p1：解波动方程得到的机会 ${flow} 和 ${wkb} 相合`);
      return wkb;
    };
    // 写成 a×10⁻ⁿ，1 ≤ a < 10；n 由算出来的机会自己定
    const scientific = (p: number) => {
      const n = Math.ceil(-Math.log10(p));
      return [p * 10 ** n, n];
    };
    const p1 = [...scientific(chance(1)), ...scientific(chance(2))];

    // ---------- p2 ----------
    const p2 = [hc / 2.2 / 0.84, hc / 1270 / 0.25];
    // 关在 a 里，pc = ħc/a；它是 mc² 的几倍，应当就是这个比值
    agree(p2[0]!, 197.3 / 0.84 / 2.2, 'p2：u 夸克的 pc 与 mc² 之比', 1e-12);
    agree(p2[1]!, 197.3 / 0.25 / 1270, 'p2：粲夸克的 pc 与 mc² 之比', 1e-12);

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
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: low },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
