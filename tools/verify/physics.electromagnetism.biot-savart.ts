// 独立验算 physics.electromagnetism.biot-savart 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式（长直导线 μ₀I/(2πs)、圆弧 μ₀Il/(4πR²)、有限长直导线的 sinα 公式）；
// 二是不用这些式子：毕奥-萨伐尔定律沿导线直接数值积分（_es.ts 的 curveB、polylineB）。
// 无限长导线取 ±10⁶ 倍距离、按 z = s·sinh u 换元积分，截断误差约 10⁻¹²。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.biot-savart.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, MU0, add, agree, check, chosen, curveB, norm, polylineB } from './physics.electromagnetism._es.ts';

/** z 轴上的长直导线（电流沿 +z）在 p 处的磁场：z = s₀ sinh u 换元后数值积分，导线长 ±10⁶ s₀。 */
function longWireB(I: number, p: V3, s0: number): V3 {
  const U = Math.asinh(1e6);
  return curveB(
    (u) => [0, 0, s0 * Math.sinh(u)],
    (u) => [0, 0, s0 * Math.cosh(u)],
    -U,
    U,
    I,
    p,
    128,
    16,
  );
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.biot-savart',
  notes: {
    p1: 'I = 2πsB/μ₀；和数值核对：沿 ±10⁶ 倍距离长的导线数值积分出 1 A 的磁场，查它和导线、和到导线的垂线都垂直，再由它和地磁场水平分量合成后偏转 45° 反推电流。',
    p2: '弧长 l、电流 I′ 的弧给出 μ₀I′l/(4πR²)，并联时 I₁l₁ = I₂l₂，两份相消；和数值核对：Q 取七个位置，两段弧按电阻分流，加上两根径向长引线，沿导线数值积分，圆心的磁场都是零（和单独一段弧相比小于 10⁻¹²）。五个选项照这些数判。',
    p3: 'tan(i/2)，i = 45°；和数值核对：两条臂各取 10⁶ 倍距离长，沿臂数值积分，除以直导线的数值积分；另核对 i = 90° 时比值是 1、解答里的 0.8284。',
    p4: '四条边各 μ₀I/(4π·a/2)·(sin45° + sin45°)；和沿正方形四条边数值积分核对。',
  },
  compute() {
    // p1：导线沿 z 轴（当作南北方向），磁针在离它 1.9 cm 处
    const s1 = 0.019;
    const Bh = 17e-6;
    const b1 = longWireB(1, [s1, 0, 0], s1);
    check(Math.abs(b1[2]) < 1e-18 && Math.abs(b1[0]) < 1e-18, 'p1：电流的磁场和导线、和到导线的垂线都垂直');
    const p1 = agree((Math.tan(Math.PI / 4) * Bh) / norm(b1), (Bh * 2 * Math.PI * s1) / MU0, 'p1', 1e-9);

    // p2：环半径 1，P 在角 0，Q 在角 q；总电流 1
    const center: V3 = [0, 0, 0];
    const arc = (to: number, I: number) =>
      curveB(
        (t) => [Math.cos(t), Math.sin(t), 0],
        (t) => [-Math.sin(t), Math.cos(t), 0],
        0,
        to,
        I,
        center,
      );
    const atCenter = (q: number) => {
      const l1 = q; // 逆时针那段
      const l2 = 2 * Math.PI - q;
      const I1 = l2 / (l1 + l2);
      const I2 = l1 / (l1 + l2);
      const u: V3 = [Math.cos(q), Math.sin(q), 0];
      const leadIn = curveB((t) => [100 - t, 0, 0], () => [-1, 0, 0], 0, 99, 1, center);
      const leadOut = curveB((t) => [t * u[0], t * u[1], 0], () => u, 1, 100, 1, center);
      const one = arc(q, I1);
      const both = add(one, add(arc(q - 2 * Math.PI, I2), add(leadIn, leadOut)));
      agree(norm(one), (MU0 * I1 * l1) / (4 * Math.PI), 'p2 一段弧');
      return norm(both) / norm(one);
    };
    const zero = (q: number) => atCenter(q) < 1e-12;
    const quarter = Math.PI / 2;
    const p2 = chosen([
      !zero(0.1) && atCenter(0.1) > atCenter(1),
      !zero(quarter),
      !zero(Math.PI),
      zero(Math.PI) && !zero(1),
      [0.1, 0.5, 1, quarter, 2.5, Math.PI, 5].every(zero),
    ]);

    // p3：磁针在原点，M 在 (1, 0, 0)，两臂在 xy 平面里、和 +x 方向成 ±i
    const bent = (i: number) => {
      const U = Math.asinh(1e6);
      const arm = (sgn: number) => {
        const d: V3 = [Math.cos(i), sgn * Math.sin(i), 0];
        return curveB(
          (u) => [1 + d[0] * Math.sinh(u), d[1] * Math.sinh(u), 0],
          (u) => [d[0] * Math.cosh(u), d[1] * Math.cosh(u), 0],
          0,
          U,
          sgn,
          center,
          128,
          16,
        );
      };
      return norm(add(arm(1), arm(-1)));
    };
    const straight = norm(longWireB(1, [1, 0, 0], 1));
    agree(bent(Math.PI / 2) / straight, 1, 'p3：i = 90° 是直导线', 1e-9);
    const p3 = agree(bent(Math.PI / 4) / straight, Math.tan(Math.PI / 8), 'p3', 1e-8);
    check(Math.abs(2 * p3 - 0.8284) < 5e-5, 'p3 解答里的 0.8284');
    const gaps = Array.from({ length: 91 }, (_, k) => k / 90 - Math.tan((k * Math.PI) / 360));
    const widest = Math.max(...gaps);
    check(Math.abs(widest - 0.09) < 0.005 && Math.abs(gaps.indexOf(widest) - 55) <= 1, 'p3 解答：两种说法在 55° 附近差得最多，约 0.09');

    // p4
    const a = 0.1;
    const h = a / 2;
    const sq: V3[] = [
      [-h, -h, 0],
      [h, -h, 0],
      [h, h, 0],
      [-h, h, 0],
    ];
    const B4 = norm(polylineB(sq, 2.0, [0, 0, 0]));
    const side = ((MU0 * 2.0) / (4 * Math.PI * h)) * 2 * Math.sin(Math.PI / 4);
    const p4 = agree(B4 * 1e6, 4 * side * 1e6, 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
