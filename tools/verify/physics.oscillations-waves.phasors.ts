// 独立验算 physics.oscillations-waves.phasors 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的复振幅（x = Re(X̃e^{iωt})）相加、相减；二是不用复数，把实际的 x(t) 在整数个周期上投影到
// cos ωt、sin ωt，量出振幅和初相（fitSinusoid）。选择题在具体的振动上逐条核对。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.phasors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, cabs, cadd, check, chosen, cpolar, csub, fitSinusoid, type Cx } from './physics.oscillations-waves._ow.ts';

const w = 2;
/** 用拟合出的振幅、初相写成复振幅。 */
const phasorOf = (g: (t: number) => number, omega = w): Cx => {
  const { A, phi } = fitSinusoid(g, omega, 0, 4);
  return cpolar(A, phi);
};

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.phasors',
  notes: {
    p1: '5 sin ωt = 5 cos(ωt − π/2)，复振幅 5e^{−iπ/2} = −5i，即 (0, −5)；和把 5 sin 2t 投影到 cos、sin 量出振幅、初相核对。',
    p2: '噪声 cos ωt，耳机 −cos ω(t − τ)，τ = 0.10 ms，合振幅 2|sin(ωτ/2)| 大于 1 才算更响：100 Hz 0.063、2500 Hz 1.41、4000 Hz 1.90、800 Hz 0.50、1500 Hz 0.91；和把实际的两列波相加、投影出振幅核对。',
    p3: '晚 6 小时，周期 12 h 的两路抵消，周期 24 h 的是 0.60|1 − i| = 0.60√2；和把四项实际相加，在 24 h 上取最大、最小值之差的一半核对，另用投影核 12 h 的分量为零。',
    p4: '6e^{iπ/3} − 4 = −1 + 3√3 i，模 √28；和把 x − x1 投影到 cos、sin 拟合出振幅核对，另用余弦定理 6² + 4² − 2·6·4·cos 60° 核一次。',
  },
  compute() {
    // p1
    const z1 = phasorOf((t) => 5 * Math.sin(w * t));
    check(Math.abs(z1[0]) < 1e-12, 'p1 实部为零');
    const p1: number[] = [0, agree(z1[1], cpolar(5, -Math.PI / 2)[1], 'p1 虚部', 1e-12)];

    // p2
    const tau = 1e-4;
    const left = [100, 2500, 4000, 800, 1500].map((f) => {
      const om = 2 * Math.PI * f;
      const measured = cabs(phasorOf((t) => Math.cos(om * t) - Math.cos(om * (t - tau)), om));
      return agree(measured, cabs(csub([1, 0], cpolar(1, -om * tau))), `p2 ${f} Hz 的合振幅`, 1e-9);
    });
    const p2 = chosen(left.map((a) => a > 1));

    // p3（m）
    const oneWay = (t: number) => Math.cos((2 * Math.PI * t) / 12 + 0.4) + 0.6 * Math.cos((2 * Math.PI * t) / 24 + 1.1);
    const port = (t: number) => oneWay(t) + oneWay(t - 6);
    check(cabs(phasorOf(port, (2 * Math.PI) / 12)) < 1e-12, 'p3 一天两次的分量抵消');
    const levels = Array.from({ length: 240001 }, (_, i) => port(i * 1e-4));
    const hi = levels.reduce((a, b) => Math.max(a, b));
    const lo = levels.reduce((a, b) => Math.min(a, b));
    const p3 = agree((hi - lo) / 2, cabs(cadd([0.6, 0], cpolar(0.6, -Math.PI / 2))), 'p3 港口水面的振幅', 1e-8);

    // p4（cm）
    const A4 = cabs(csub(cpolar(6, Math.PI / 3), [4, 0]));
    check(Math.abs(A4 * A4 - (6 * 6 + 4 * 4 - 2 * 6 * 4 * Math.cos(Math.PI / 3))) < 1e-12, 'p4 余弦定理');
    const p4 = agree(cabs(phasorOf((t) => 6 * Math.cos(w * t + Math.PI / 3) - 4 * Math.cos(w * t))), A4, 'p4 x2 的振幅', 1e-10);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
