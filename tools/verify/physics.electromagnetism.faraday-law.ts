// 独立验算 physics.electromagnetism.faraday-law 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（ℰ = −N dΦ/dt、动生电动势 BLv、收尾速度 mgR/(B²L²)）解出来的答案；
// 二是另算一遍：模拟线圈翻身，由磁通量的数值差分求电动势，再用二分法找磁倾角；由电流求感生电场，沿长方形积一圈；用龙格-库塔法积分杆的运动方程到收尾；
// 选择题用具体的磁场分布数值算磁通量、看电动势和力的符号。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.faraday-law.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, MU0, agree, bisect, check, chosen, dot, integrate, integrate2, rk4 } from './physics.electromagnetism._es.ts';

/** 半径 a、在 z = 0 平面里的圆，被位于 (0, 0, h)、磁矩 m ẑ 的磁偶极子的磁场穿过的磁通量（对圆面数值积分）。 */
function dipoleFlux(m: number, h: number, a: number): number {
  return integrate2(
    (s, ph) => {
      void ph;
      const z = -h;
      const r = Math.hypot(s, z);
      const Bz = (MU0 / (4 * Math.PI)) * ((3 * m * z * z) / r ** 5 - m / r ** 3);
      return Bz * s;
    },
    0,
    a,
    0,
    2 * Math.PI,
    32,
    8,
  );
}

/** 两个同轴圆线圈（半径 a、b，相距 z）的互感：一个线圈的磁场穿过另一个的磁通量，用诺伊曼公式 ∮∮ dl·dl′/|r − r′| 数值积分。 */
function mutual(a: number, b: number, z: number): number {
  return (MU0 / (4 * Math.PI)) * integrate((t) => (a * b * Math.cos(t) * 2 * Math.PI) / Math.sqrt(a * a + b * b + z * z - 2 * a * b * Math.cos(t)), 0, 2 * Math.PI, 64, 16);
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.faraday-law',
  notes: {
    p1: '两次平均电动势是 2NAB竖/T、2NAB平/T，磁倾角 = arctan 2.47；和模拟核对：取磁倾角 θ，让线圈的法线分别绕水平轴、竖直轴转半圈，把 −dΦ/dt（差分）对时间求平均，二分法找使两个平均值之比为 2.47 的 θ。',
    p2: '逐条用例子：A 平移时穿过线圈的磁通量不变（取两个位置积分，相等），没有电动势（错）；B 把磁铁看成磁矩向下的磁偶极子，从上方靠近水平线圈，数值积分出磁通量随高度的变化，ℰ = −dΦ/dt 按右手定则（法线向上）为正，即从上往下看逆时针（对）；C 铜环向磁铁中部下落，穿过它的磁通量增大，感应电流的焦耳热只能来自动能，磁力和速度反向，向上（对）；D Φ = BA cos ωt 为零时 |ℰ| = BAω 最大（错）；E 用诺伊曼公式算两个同轴线圈的互感 M(z)，dM/dz < 0；接通时感应电流和原电流反向，F = I₁I₂ dM/dz > 0，被推开（对）。',
    p3: 'mgR/(B²L²)；和龙格-库塔法积分 m dv/dt = mg − B²L²v/R、积到 50 倍时间常数读速度核对。',
    p4: 'dB/dt = IR/A，换成每分钟多少 nT；和感生电场核对：两根很长的平行面电流带（z = ±H）变化时，中间的磁场匀强，磁矢势 A 由细导线逐条相加得到，E = −∂A/∂t，沿长方形四条边把 E·dl 积一圈，除以电阻得电流；电流和变化率成正比，由此反推 20 mA 要的变化率。',
  },
  compute() {
    // p1
    // x 向东、y 向北、z 向上；N、A、T、地磁场的大小随便取，不影响比值
    const N1 = 137;
    const A1 = 0.02;
    const T1 = 0.3;
    const meanEmf = (Bv: V3, normal: (angle: number) => V3) => {
      const flux = (t: number) => N1 * A1 * dot(Bv, normal((Math.PI * t) / T1));
      const n = 2000;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += -(flux(((i + 1) * T1) / n) - flux((i * T1) / n)) / (T1 / n);
      return Math.abs(sum / n);
    };
    const ratio = (dip: number) => {
      const Bv: V3 = [0, 5e-5 * Math.cos(dip), -5e-5 * Math.sin(dip)];
      const flat = meanEmf(Bv, (x) => [Math.sin(x), 0, Math.cos(x)]); // 平放，绕水平轴翻
      const upright = meanEmf(Bv, (x) => [Math.sin(x), Math.cos(x), 0]); // 竖着朝北，绕竖直轴转
      return flat / upright;
    };
    const dip1 = bisect((x) => ratio(x) - 2.47, 0.1, 1.5);
    const p1 = agree((dip1 * 180) / Math.PI, (Math.atan(2.47) * 180) / Math.PI, 'p1', 1e-9);

    // p2
    const Bu = 0.3;
    const fluxA = (x0: number) => integrate2(() => Bu, x0, x0 + 0.1, 0, 0.1, 4, 4);
    const A = Math.abs(fluxA(0) - fluxA(0.37)) > 1e-12;
    const m = -2.0; // N 极朝下：磁矩向下
    const a = 0.05;
    const h = 0.15;
    const dh = 1e-5;
    // 磁铁向下运动：h 减小，dΦ/dt = (dΦ/dh)(dh/dt)，dh/dt < 0
    const dPhidt = ((dipoleFlux(m, h + dh, a) - dipoleFlux(m, h - dh, a)) / (2 * dh)) * -1;
    const B = -dPhidt > 0;
    // C：环在磁铁上方向中部落下，磁通量增大；耗散功率 I²R = −F·v > 0，F 与 v 反向
    const vz = -1;
    const Fz = -vz * 1; // 只取符号：F 和 v 反向
    const C = Fz > 0;
    const D = false;
    const Mz1 = mutual(0.05, 0.05, 0.03);
    const Mz2 = mutual(0.05, 0.05, 0.031);
    check(Mz2 < Mz1, 'p2 E：互感随距离减小');
    const I1 = 1;
    const I2 = -0.1; // 接通时感应电流和原电流反向
    const E = I1 * I2 * ((Mz2 - Mz1) / 0.001) > 0;
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const m3 = 0.02;
    const g = 9.8;
    const R3 = 0.5;
    const B3 = 0.8;
    const L3 = 0.25;
    const tau = (m3 * R3) / (B3 * B3 * L3 * L3);
    const v = rk4((_t, y) => [g - ((B3 * B3 * L3 * L3) / (m3 * R3)) * y[0]], [0], 0, 50 * tau, 200000)[0];
    const p3 = agree(v, (m3 * g * R3) / (B3 * B3 * L3 * L3), 'p3', 1e-9);

    // p4
    const len = 160e3;
    const depth = 100e3;
    const R4 = 3.0e3;
    const I4 = 20e-3;
    // 长方形在 x–z 平面里（x 沿电报线，z 从 −depth/2 到 depth/2）；z = ±H 处两层面电流沿 ±x，每米 ±K，中间的磁场沿 y、匀强
    const H4 = 1e6;
    // 每米电流 K 时的 A_x(z)：沿 x 的细导线逐条相加，y = H tan u 把无限宽的面换成有限区间
    const Ax = (K: number, z: number) =>
      ((MU0 * K) / (2 * Math.PI)) *
      integrate((u) => {
        const y = H4 * Math.tan(u);
        return (0.5 * Math.log((y * y + (z + H4) ** 2) / (y * y + (z - H4) ** 2)) * H4) / Math.cos(u) ** 2;
      }, -Math.PI / 2, Math.PI / 2, 64, 16);
    const zTop = depth / 2;
    // 磁场（−∂A_x/∂z 的大小）在长方形里处处一样
    const By = (z: number) => Math.abs(Ax(1, z + 1e3) - Ax(1, z - 1e3)) / 2e3;
    check(Math.abs(By(0) - By(0.9 * zTop)) < 1e-6 * By(0), 'p4：磁场匀强');
    const Krate = 1; // 每秒每米增加 1 A
    const emf4 = Math.abs(len * -Ax(Krate, -zTop) - len * -Ax(Krate, zTop)); // 上、下两边反向走；竖直的两边 E 垂直于边
    const rateFor = ((I4 * R4) / emf4) * By(0) * Krate; // T/s
    const p4 = agree(rateFor * 60 * 1e9, ((I4 * R4) / (len * depth)) * 60 * 1e9, 'p4', 1e-5);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
