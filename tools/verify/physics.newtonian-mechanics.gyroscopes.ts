// 独立验算 physics.newtonian-mechanics.gyroscopes 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 φ̇ = Mgl/(I₃ω₃)；二是在陀螺仪近似下直接用 RK4 积分 d(I₃ω₃e₃)/dt = Mgl·e_z × e₃，
// 看对称轴的水平投影转一整圈用多久（p4 再对 ω₃ 二分，使这个时间等于 5.0 s）。
// p3 是反过来由进动求力矩，另一套算法把转子切成质点，逐个求加速度再加力矩。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.gyroscopes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, cross, rk4Until, type V3 } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const EZ: V3 = [0, 0, 1];

/** 陀螺仪近似：L = I₃ω₃e₃，dL/dt = Mgl·e_z × e₃。返回对称轴的水平投影转一整圈（φ 增加 2π，ω₃ < 0 时减少 2π）的时间。 */
/** 状态 [e₃x, e₃y, e₃z, φ]：de₃/dt = (Mgl/(I₃ω₃)) e_z × e₃，φ 是对称轴水平投影的方位角。spin = I₃ω₃（带正负）。 */
const rhsFor = (Mgl: number, spin: number) => (_t: number, s: number[]): number[] => {
  const e: V3 = [s[0], s[1], s[2]];
  const de = cross(EZ, e).map((c) => (Mgl / spin) * c) as V3;
  const rho2 = e[0] * e[0] + e[1] * e[1];
  const dphi = (e[0] * de[1] - e[1] * de[0]) / rho2;
  return [de[0], de[1], de[2], dphi];
};
const start = (theta0: number) => [Math.sin(theta0), 0, Math.cos(theta0), 0];

function precessionPeriod(Mgl: number, spin: number, theta0 = Math.PI / 6): number {
  const sign = Math.sign(spin);
  const rate = Mgl / Math.abs(spin);
  const h = (2 * Math.PI) / rate / 4000;
  const rhs = rhsFor(Mgl, spin);
  const y0 = start(theta0);
  const res = rk4Until(rhs, y0, 0, h, 1e7, (_t, s) => sign * s[3] - 2 * Math.PI);
  return res.t;
}

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.gyroscopes',
  notes: {
    p1: 'l = R²ω₃Ω/(2g)；和取两个不同的质量、对 l 二分，使 RK4 积分出的进动周期等于 86164 s 核对（两个质量得同一个 l）。',
    p2: '逐条用例子（I₃ = 2e-4、M = 0.15、l = 0.04、ω₃ = 300；选项顺序照批次 21 修订后的，原来的 B、A、C、E、D）：A 匀速进动时质心的高度 l·cosθ 不变，重力的功率 Mg·v_z 一直为零（错）；B ω₃ 变号后积分出的 φ 反向转（对）；C 密度加倍，M、I₃ 都加倍，φ̇ 不变（对）；D 月球 g = 1.62，φ̇ 是地球上的 1.62/9.8（对）；E 质量加倍、I₃ 不变，φ̇ 变成 2 倍而不是一半（错）。',
    p3: 'F = IωΩ/d；和把转子切成 720 个质点核对：机身在惯性系里绕竖直轴以 Ω 转，质点又绕机身的纵轴转，数值求两次导数得到每个质点的加速度，加出 Σ r × ma，再求尾翼处竖直的力（连同正负）。',
    p4: 'ω₃ = Mgl·T/(2πI₃)；和对 ω₃ 二分、使 RK4 积分出的进动周期等于 5.0 s 核对。',
  },
  compute() {
    // p1（μm）
    const Omega = (2 * Math.PI) / 86164;
    const R1 = 0.05;
    const w1 = 2 * Math.PI * 150;
    const lFor = (M: number) => bisect((x) => precessionPeriod(M * g * x * 1e-6, 0.5 * M * R1 * R1 * w1) - 86164, 1, 100);
    const l1 = lFor(0.3);
    check(Math.abs(lFor(1.7) / l1 - 1) < 1e-9, 'p1 结果和转子的质量无关');
    const p1 = agree(l1, ((R1 * R1 * w1 * Omega) / (2 * g)) * 1e6, 'p1 质心偏离支点的距离', 1e-6);

    // p2
    const I3 = 2e-4;
    const M = 0.15;
    const l = 0.04;
    const w3 = 300;
    const phiDot = (spin: number) => rhsFor(M * g * l, spin)(0, start(Math.PI / 6))[3];
    check(Math.abs(precessionPeriod(M * g * l, -I3 * w3) - precessionPeriod(M * g * l, I3 * w3)) < 1e-9, 'p2 A 反向时转一圈的时间不变');
    const optA = phiDot(I3 * w3) > 0 && phiDot(-I3 * w3) < 0;
    // B：对称轴绕竖直线转，质心 (l sinθ cos φ, l sinθ sin φ, l cosθ)，v_z = 0
    const vz = (phiDot: number) => 0 * phiDot; // z = l cosθ 不随 φ 变
    const optB = Math.abs(M * g * vz(1.3)) > 0;
    const rate = (MM: number, II: number, gg = g) => (MM * gg * l) / (II * w3);
    const optC = Math.abs(rate(2 * M, 2 * I3) - rate(M, I3)) < 1e-15;
    const optD = Math.abs(rate(2 * M, I3) - 0.5 * rate(M, I3)) < 1e-15;
    check(Math.abs(rate(2 * M, I3) / rate(M, I3) - 2) < 1e-12, 'p2 D 质量加倍，进动角速度变成 2 倍');
    const optE = rate(M, I3, 1.62) < rate(M, I3);
    // 变量名是修订前的字母；修订后的顺序是原来的 B、A、C、E、D
    const p2 = chosen([optB, optA, optC, optE, optD]);

    // p3（N）：x 向前、y 向左、z 向上；从座舱往前看顺时针 = 绕 +x 的右手方向；向左转 = 绕 +z 的右手方向
    const Ic = 15;
    const wc = (2 * Math.PI * 1250) / 60;
    const Oc = 0.5;
    const N3 = 720;
    const rc = 0.3;
    const mc = Ic / (rc * rc) / N3; // 质量都放在半径 rc 的圆环上，绕纵轴的转动惯量是 Ic
    const at = (k: number, t: number): V3 => {
      const b = (2 * Math.PI * k) / N3 + wc * t;
      const [X, Y, Z] = [1.0, rc * Math.cos(b), rc * Math.sin(b)]; // 发动机在质心前面 1 m
      const c = Math.cos(Oc * t);
      const s = Math.sin(Oc * t);
      return [X * c - Y * s, X * s + Y * c, Z];
    };
    let ty = 0;
    const h3 = 1e-5;
    for (let k = 0; k < N3; k++) {
      const [a, b, c] = [at(k, -h3), at(k, 0), at(k, h3)];
      const acc = [0, 1, 2].map((i) => (a[i] - 2 * b[i] + c[i]) / (h3 * h3)) as V3;
      ty += mc * cross(b, acc)[1];
    }
    // 尾翼在 (−4, 0, 0)，受力 (0, 0, F)，力矩的 y 分量是 4F
    check(Math.abs(cross([-4, 0, 0], [0, 0, 1])[1] - 4) < 1e-12, 'p3 尾翼向上的力，力矩指向左边');
    const p3 = agree(ty / 4, (Ic * wc * Oc) / 4, 'p3 尾翼受的力', 1e-4);

    // p4（rad/s）
    const I3d = 1.2e-4;
    const Mgld = 0.1 * g * 0.03;
    const wNum = bisect((w) => precessionPeriod(Mgld, I3d * w) - 5.0, 50, 1000);
    const p4 = agree(wNum, (Mgld * 5.0) / (2 * Math.PI * I3d), 'p4 自转角速度', 1e-9);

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
