// 独立验算 physics.electromagnetism.magnetic-dipole 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的偶极子磁场（轴上 (μ₀/4π)2m/r³、中垂面 (μ₀/4π)m/r³、一般方向 √(1 + 3cos²θ) 倍）和磁矩 m = IA；
// 二是不用这些式子：把偶极子换成半径很小（10⁻⁴ 倍距离）、IπR² = m 的圆线圈，用毕奥-萨伐尔定律沿线圈数值积分；
// p1 的一对磁极另按两个磁极的磁场直接相加；折过的线圈按 m = (I/2)∮ r × dl 沿折线数值积分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.magnetic-dipole.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, agree, check, chosen, loopMoment, norm, ringB } from './physics.electromagnetism._es.ts';

/** 磁矩 m（沿 +z）的小圆线圈在 p 处的磁场：半径取 |p| 的 10⁻⁴ 倍。 */
function smallLoopB(m: number, p: V3): V3 {
  const R = 1e-4 * norm(p);
  return ringB(R, m / (Math.PI * R * R), p, 16, 16);
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.magnetic-dipole',
  notes: {
    p1: '一对磁极，力和距离的 n 次方成反比时，轴上是中垂面上的 n 倍，n = 3 得 11′1″ 的三分之一；和两个相距 2 mm 的磁极在 3.0 m 处的磁场直接相加核对。n = 2 时的两倍另和小圆线圈（毕奥-萨伐尔定律数值积分）、高斯自己的表 11′0.7″ 和 5′33.7″ 比。',
    p2: '方向角 θ + atan2(sin θ, 2cos θ) 走一圈增加 4π；和小圆线圈的磁场在一圈 720 个点上数值积分、把方向的改变累加核对，两种都是 +2 圈。',
    p3: '赤道上的值乘 √(1 + 3cos²30°)；和小圆线圈在离轴 30°、同一距离处与赤道面上的磁场之比（数值积分）核对。',
    p4: 'IA/√2：两半各是 IA/2、方向互相垂直；和沿折过以后的 6 段折线数值积分 (I/2)∮ r × dl 核对。',
  },
  compute() {
    // p1
    // 磁铁沿 x 放一对磁极 ±1，相距 d，一个磁极的磁场是 r̂/rⁿ；求 p 处的合磁场
    const d = 2e-3;
    const poles = (n: number, p: V3): V3 => {
      const one = (x: number, q: number): V3 => {
        const s: V3 = [p[0] - x, p[1], p[2]];
        const k = q / norm(s) ** (n + 1);
        return [k * s[0], k * s[1], k * s[2]];
      };
      const a = one(d / 2, 1);
      const b = one(-d / 2, -1);
      return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
    };
    const ratio = (n: number) => norm(poles(n, [3.0, 0, 0])) / norm(poles(n, [0, 3.0, 0]));
    const east = 11 + 1 / 60;
    const p1 = agree(east / ratio(3), east / 3, 'p1', 1e-6);
    // 平方反比时的两倍：一对磁极和小圆线圈一样；高斯的表 3.0 m 处 11′0.7″ 和 5′33.7″ 也约是两倍，不是三倍
    agree(ratio(2), norm(smallLoopB(1, [0, 0, 3.0])) / norm(smallLoopB(1, [3.0, 0, 0])), 'p1 平方反比', 1e-6);
    check(Math.abs((11 * 60 + 0.7) / (5 * 60 + 33.7) - 2) < 0.03, 'p1 高斯的表约是两倍');

    // p2：线圈的轴沿 z，指南针在 xz 平面里走；从 z 轴向 x 轴量 θ
    const turns = (dir: (th: number) => number) => {
      let total = 0;
      const n = 720;
      for (let i = 0; i < n; i++) {
        let d = dir(((i + 1) * 2 * Math.PI) / n) - dir((i * 2 * Math.PI) / n);
        d -= 2 * Math.PI * Math.round(d / (2 * Math.PI));
        total += d;
      }
      return total / (2 * Math.PI);
    };
    const formula = turns((th) => th + Math.atan2(Math.sin(th), 2 * Math.cos(th)));
    const loops = turns((th) => {
      const b = smallLoopB(1, [Math.sin(th), 0, Math.cos(th)]);
      return Math.atan2(b[0], b[2]);
    });
    agree(loops, formula, 'p2', 1e-9);
    // 选项的圈数，逆时针为正；A「来回摆」是 0
    const p2 = chosen([0, -1, 1, 2, 3].map((k) => Math.abs(loops - k) < 1e-6));

    // p3
    const th = Math.PI / 6;
    const Bpol = norm(smallLoopB(1, [Math.sin(th), 0, Math.cos(th)]));
    const Beq = norm(smallLoopB(1, [1, 0, 0]));
    const p3 = agree(3.0e-5 * (Bpol / Beq) * 1e6, 3.0e-5 * Math.sqrt(1 + 3 * Math.cos(th) ** 2) * 1e6, 'p3', 1e-6);

    // p4：正方形 (0,0)、(a,0)、(a,a)、(0,a)，沿 x = a/2 折，右半边转到平面 x = a/2 里
    const a = 0.1;
    const I = 2.0;
    const folded: V3[] = [
      [0, 0, 0],
      [a / 2, 0, 0],
      [a / 2, 0, a / 2],
      [a / 2, a, a / 2],
      [a / 2, a, 0],
      [0, a, 0],
    ];
    const flat: V3[] = [
      [0, 0, 0],
      [a, 0, 0],
      [a, a, 0],
      [0, a, 0],
    ];
    agree(norm(loopMoment(flat, I)), I * a * a, 'p4 折之前', 1e-12);
    const p4 = agree(norm(loopMoment(folded, I)), (I * a * a) / Math.SQRT2, 'p4', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
