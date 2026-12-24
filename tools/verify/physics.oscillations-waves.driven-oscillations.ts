// 独立验算 physics.oscillations-waves.driven-oscillations 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的稳态复振幅 (F0/m)/(ω0² − ω² + iγω)、Q = ω0/γ；二是不用这些式子，直接对运动方程做数值计算：
// 稳态用「打靶」求——积分一个驱动周期，周期解满足 y(T) = y(0)，一周期的映射是仿射的，解一个 2×2 方程组即得；
// 相位差、峰宽都从打靶的结果量出；衰减由积分自由振动、量极大值得到。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.driven-oscillations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, maxima, oscillator, periodOf, rk4, solveLinear, wrapAngle } from './physics.oscillations-waves._ow.ts';

/** 打靶求稳态：x ≈ A cos(ωt + φ)。 */
function shoot(m: number, b: number, k: number, F0: number, omega: number): { A: number; phi: number } {
  const T = (2 * Math.PI) / omega;
  const T0 = (2 * Math.PI) / Math.sqrt(k / m);
  const steps = Math.ceil(Math.max(4000, (4000 * T) / T0));
  const f = oscillator(m, b, k, (t) => F0 * Math.cos(omega * t));
  const c = rk4(f, [0, 0], 0, T, steps);
  const e1 = rk4(f, [1, 0], 0, T, steps);
  const e2 = rk4(f, [0, 1], 0, T, steps);
  // y(T) = Φ y(0) + c，Φ 的两列是 e1 − c、e2 − c；周期解 (I − Φ) y = c
  const [x0, v0] = solveLinear(
    [
      [1 - (e1[0] - c[0]), -(e2[0] - c[0])],
      [-(e1[1] - c[1]), 1 - (e2[1] - c[1])],
    ],
    c,
  );
  return { A: Math.hypot(x0, v0 / omega), phi: Math.atan2(-v0 / omega, x0) };
}

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.driven-oscillations',
  notes: {
    p1: '六个人的体重是 60F0，钟在最远处的回复力是 kA = QF0，所以 Q ≥ 60；和取 m = k = F0 = 1，改变阻尼、打靶求稳态振幅，二分出 kA 正好等于 60F0 时的 Q 核对。',
    p2: '取 m = 1，固有频率 49、50、51 Hz，Q = 200，驱动 50 Hz，打靶求稳态：A 从静止积分 30 s 后量 49 Hz、51 Hz 两片的周期，都是 1/50 s（错）；B 49 Hz 和 51 Hz 两片的相位差 166°（对）；C 50 Hz 那片的位移落后 π/2，最远时驱动力为零（错）；D 驱动 50.25 Hz，50 Hz、50.5 Hz 两片的振幅是各自对准时的 0.446、0.452，和 1/√5 比（错）；E Q 由 200 变为 2000，自由振动的衰减时间变为 10 倍（对）。另核对 Q = 2000 时落在两片中间只剩约 1/20。',
    p3: '以静态位移为单位，ω = 5ω0 时振幅 1/√(24² + 0.05²)，ω = ω0 时是 100，相除得 2400.005；和打靶求两种稳态振幅再相除核对。',
    p4: '振幅 e^{−γt/2}，2.0 s 降为 1/e，γ = 1.0 s⁻¹，Q = 2π × 440/1.0；和取 b/m = 1 积分自由振动、由相隔 100 个周期的两个极大值之比量出 1/e 时间（2.0 s）核对。',
  },
  compute() {
    // p1
    const Qmin = bisect((Q) => shoot(1, 1 / Q, 1, 1, 1).A - 6 * 10, 5, 500);
    const p1 = agree(Qmin, 6 * 10, 'p1 品质因数', 1e-7);

    // p2
    const Q2 = 200;
    const w50 = 2 * Math.PI * 50;
    const reed = (f0: number, F0 = 1, Q = Q2, w = w50) => shoot(1, (2 * Math.PI * f0) / Q, (2 * Math.PI * f0) ** 2, F0, w);
    const steadyFreq = (f0: number) => {
      const wr = 2 * Math.PI * f0;
      const f = oscillator(1, wr / Q2, wr * wr, (t) => Math.cos(w50 * t));
      return 1 / periodOf(f, rk4(f, [0, 0], 0, 30, 30 * 50 * 400), 0, 1 / 50 / 400, 5, 30);
    };
    const [n49, n51] = [steadyFreq(49), steadyFreq(51)];
    check(Math.abs(n49 / 50 - 1) < 1e-6 && Math.abs(n51 / 50 - 1) < 1e-6, 'p2 A 稳态的频率是驱动频率');
    const optA = Math.abs(n51 - n49 - 2) < 0.1;
    const dPhase = Math.abs(wrapAngle(reed(49).phi - reed(51).phi));
    const optB = dPhase > (160 * Math.PI) / 180;
    check(Math.abs((-reed(49).phi * 180) / Math.PI - 173) < 0.5 && Math.abs((-reed(51).phi * 180) / Math.PI - 7) < 0.5, 'p2 B 两片各落后 173°、7°');
    const optC = Math.abs(Math.cos(reed(50).phi)) > 0.99; // 位移最大时驱动力是 F0 cos φ
    check(Math.abs(reed(50).phi + Math.PI / 2) < 1e-6, 'p2 C 落后 π/2');
    // 机器 50.25 Hz 时，固有频率 f0 的一片的振幅和它对准时之比
    const rel = (f0: number, Q = Q2) => reed(f0, 1, Q, 2 * Math.PI * 50.25).A / reed(f0, 1, Q, 2 * Math.PI * f0).A;
    check([50, 50.5].every((f0) => Math.abs(rel(f0) - 1 / Math.sqrt(5)) < 0.006), 'p2 D 约 0.45，和 1/√5 比');
    check([47, 48, 49, 49.5, 51, 52, 53].every((f0) => rel(f0) < 0.2), 'p2 D 别的片都弱得多');
    check(Math.abs(rel(50, 2000) - 1 / 20) < 1e-3, 'p2 D Q = 2000 时只剩约 1/20');
    const optD = Math.max(rel(50), rel(50.5)) < 0.1;
    const decay = (Q: number) => {
      const mx = maxima(oscillator(1, w50 / Q, w50 * w50), [1, 0], 0, 1, 1 / 50 / 400, 41);
      return -(mx[40].t - mx[0].t) / Math.log(mx[40].value / mx[0].value);
    };
    const optE = Math.abs(decay(2000) / decay(200) - 10) < 1e-3;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    check([1, 1000].every((Q) => Math.abs(24 * shoot(1, 1 / Q, 1, 1, 5).A - 1) < 0.03), 'p3 1/24 几乎和 Q 无关');
    const slow = shoot(1, 1 / 100, 1, 1, 1).A;
    const fast = shoot(1, 1 / 100, 1, 1, 5).A;
    const p3 = agree(slow / fast, 100 * Math.hypot(1 - 25, 5 / 100), 'p3 振幅之比', 1e-7);

    // p4
    const w0 = 2 * Math.PI * 440;
    const gam = 2 / 2.0;
    const Td = (2 * Math.PI) / Math.sqrt(w0 * w0 - (gam * gam) / 4);
    const mx = maxima(oscillator(1, gam, w0 * w0), [1, 0], 0, 1, Td / 1000, 101);
    const tau = -(mx[100].t - mx[0].t) / Math.log(mx[100].value / mx[0].value);
    check(Math.abs(tau - 2.0) < 1e-8, 'p4 b/m = 1 时振幅 2.0 s 降为 1/e');
    const p4 = agree(w0 / (2 / tau), w0 / gam, 'p4 品质因数', 1e-8);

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
