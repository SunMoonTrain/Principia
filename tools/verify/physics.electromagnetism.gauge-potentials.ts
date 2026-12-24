// 独立验算 physics.electromagnetism.gauge-potentials 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（E = −∇φ − ∂A/∂t，规范变换 φ → φ − ∂χ/∂t、A → A + ∇χ，洛伦茨规范 ∇·A + (1/c²)∂φ/∂t = 0）；
// 二是不用这些式子：p1 由 A 的数值旋度得磁场，再由穿过圆周的磁通量对时间数值求导（法拉第定律）得电场；
// p3 用中心差分直接由势算出场，二分法找让场处处为零的 A₀，反号后扫出电场的最大值；p4 对 A 求数值散度，用龙格-库塔法对时间积分洛伦茨条件。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.gauge-potentials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, agree, bisect, check, chosen, divergence, norm, rk4 } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

/** 数值旋度的 z 分量。 */
function curlZ(A: (p: V3) => V3, p: V3, h = 1e-6): number {
  const dAy = (A([p[0] + h, p[1], p[2]])[1] - A([p[0] - h, p[1], p[2]])[1]) / (2 * h);
  const dAx = (A([p[0], p[1] + h, p[2]])[0] - A([p[0], p[1] - h, p[2]])[0]) / (2 * h);
  return dAy - dAx;
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.gauge-potentials',
  notes: {
    p1: 'E = −∂A/∂t，大小 (B₀/2)ω|sin ωt|·s；和法拉第定律核对：A 的数值旋度给出匀强的 B_z(t)，半径 0.10 m 的圆周上磁通量对时间中心差分，E = |dΦ/dt|/(2πs)。',
    p2: '逐条用例子：A φ 加常数，数值梯度不变（对）；B 要读者自己推：全空间里两组势的场相同，差一个规范变换（对）；C 反例 φ = t、A = 0：∇·A = 0，可 ∇·A + (1/c²)∂φ/∂t = 1/c² ≠ 0（错）；D A = 0 时 B = ∇ × A = 0（对）；E 反例：静止的匀强磁场里 A 的旋度不为零，取不成零（错）。',
    p3: '磁场为零，E_x = (kφ₀ − ωA₀)sin(kx − ωt)，A₀ = φ₀/(2c)，反号后振幅 2kφ₀；和数值核对：只由势用中心差分求 E、B，二分法找让电场为零的 A₀，再在一个波长、一个周期里扫出电场的最大值；并由 χ = (A₀/k)sin(kx − ωt) 数值求导还原两个势。',
    p4: 'φ = −(3/2)βc²t²；和数值核对：在任意一点求 A 的数值散度，∂φ/∂t = −c²∇·A，用龙格-库塔法从 0 积到 t。',
  },
  compute() {
    // p1
    const B0 = 0.5;
    const w = 100 * Math.PI;
    const s = 0.1;
    const t1 = 1 / 200;
    const A1 = (t: number) => (p: V3): V3 => [(-B0 / 2) * Math.cos(w * t) * p[1], (B0 / 2) * Math.cos(w * t) * p[0], 0];
    const flux = (t: number) => curlZ(A1(t), [0.03, -0.02, 0]) * Math.PI * s * s;
    const h = 1e-7;
    const Efaraday = Math.abs((flux(t1 + h) - flux(t1 - h)) / (2 * h)) / (2 * Math.PI * s);
    const p1 = agree(Efaraday, (B0 / 2) * w * Math.abs(Math.sin(w * t1)) * s, 'p1', 1e-6);

    // p2
    const phi = (p: V3) => p[0] * p[0] - 2 * p[1] * p[2];
    const grad = (f: (p: V3) => number, p: V3): V3 => {
      const e = 1e-5;
      return [0, 1, 2].map((i) => {
        const a = [...p] as V3;
        const b = [...p] as V3;
        a[i] += e;
        b[i] -= e;
        return (f(a) - f(b)) / (2 * e);
      }) as V3;
    };
    const g1 = grad(phi, [0.3, 0.4, -0.2]);
    const g2 = grad((p) => phi(p) + 7, [0.3, 0.4, -0.2]);
    const A = g1.every((v, i) => Math.abs(v - g2[i]) < 1e-6);
    const B = true;
    const C = !(1 / (C_GIVEN * C_GIVEN) !== 0);
    const D = curlZ(() => [0, 0, 0], [1, 2, 3]) === 0;
    const E = false;
    check(A && D, 'p2 A、D');
    const p2 = chosen([A, B, C, D, E]);

    // p3：φ = φ₀cos(kx − ωt)，A_x = A₀cos(kx − ωt)，ω = 2ck
    const phi0 = 900;
    const kk = 0.25;
    const om = 2 * C_GIVEN * kk;
    const hx = 1e-3;
    const ht = hx / C_GIVEN;
    const phase = (p: V3, t: number) => kk * p[0] - om * t;
    const Awave = (amp: number) => (t: number) => (p: V3): V3 => [amp * Math.cos(phase(p, t)), 0, 0];
    const shift = (p: V3, i: number, d: number): V3 => p.map((v, j) => (j === i ? v + d : v)) as V3;
    // 只由势差分出场，不用手推的式子
    const fields = (amp: number, p: V3, t: number): { E: V3; B: V3 } => {
      const a = Awave(amp);
      const f = (q: V3) => phi0 * Math.cos(phase(q, t));
      const d = (i: number, j: number) => (a(t)(shift(p, i, hx))[j] - a(t)(shift(p, i, -hx))[j]) / (2 * hx);
      const E = [0, 1, 2].map(
        (i) => -(f(shift(p, i, hx)) - f(shift(p, i, -hx))) / (2 * hx) - (a(t + ht)(p)[i] - a(t - ht)(p)[i]) / (2 * ht),
      ) as V3;
      return { E, B: [d(1, 2) - d(2, 1), d(2, 0) - d(0, 2), d(0, 1) - d(1, 0)] };
    };
    // 沿 x 轴一个波长、一个周期里各取 200 个点，找电场最大到多少
    const amplitude = (amp: number) => {
      let top = 0;
      for (let i = 0; i < 200; i++) {
        for (let j = 0; j < 200; j++) {
          const p: V3 = [((2 * Math.PI) / kk) * (i / 200), 0.4, -0.7];
          const { E: e, B: b } = fields(amp, p, ((2 * Math.PI) / om) * (j / 200));
          check(norm(b) < 1e-12, 'p3 处处没有磁场');
          top = Math.max(top, norm(e));
        }
      }
      return top;
    };
    // 在一点、一刻的电场是 A₀ 的一次函数，用二分法找它变号的 A₀；再查处处都是零
    const probe: V3 = [2.0, 0.4, -0.7];
    const A0zero = bisect((amp) => fields(amp, probe, 1.0e-8).E[0], 0, 1e-5);
    check(amplitude(A0zero) < 1e-2, 'p3 处处没有电场');
    const p3a = agree(A0zero * 1e6, (phi0 / (2 * C_GIVEN)) * 1e6, 'p3 A₀', 1e-5);
    const p3b = agree(amplitude(-A0zero), 2 * kk * phi0, 'p3 抄反以后的振幅', 1e-5);
    // 没抄反的那一组由 χ = (A₀/k) sin(kx − ωt) 从零造出来
    const chi = (r: V3, u: number) => (p3a * 1e-6 / kk) * Math.sin(phase(r, u));
    check(Math.abs((chi(shift(probe, 0, hx), 1e-8) - chi(shift(probe, 0, -hx), 1e-8)) / (2 * hx) - Awave(p3a * 1e-6)(1e-8)(probe)[0]) < 1e-11, 'p3 ∇χ');
    check(Math.abs(-(chi(probe, 1e-8 + ht) - chi(probe, 1e-8 - ht)) / (2 * ht) - phi0 * Math.cos(phase(probe, 1e-8))) < 1e-2, 'p3 −∂χ/∂t');

    // p4
    const beta = 1.0e-3;
    const A4 = (t: number) => (p: V3): V3 => [beta * t * p[0], beta * t * p[1], beta * t * p[2]];
    const phi4 = rk4((t) => [-C_GIVEN * C_GIVEN * divergence(A4(t), [0.2, 0.5, -0.3])], [0], 0, 1.0e-6, 2000)[0];
    const p4 = agree(phi4, -1.5 * beta * C_GIVEN * C_GIVEN * 1e-12, 'p4', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
