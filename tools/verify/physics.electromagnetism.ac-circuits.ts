// 独立验算 physics.electromagnetism.ac-circuits 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的复阻抗（容抗 1/(ωC)、共振 ω₀ = 1/√(LC)、|Z| 和相位、理想变压器）；
// 二是不用复阻抗：电容器的电流对电压数值求导；振荡频率由龙格-库塔法积分 LC 电路、量四分之一周期得到；
// 串联 RLC 用龙格-库塔法积分到稳态，把电流投影到 cos、sin 上读振幅和相位；变压器按功率守恒算。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.ac-circuits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, rk4, rk4Until } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.ac-circuits',
  notes: {
    p1: '由 I = q/T = ωcdV 反解长度 d；和数值核对：对 d 二分，每一步取电压 √2 V sin ωt，电流 cd·dV/dt 用中心差分、一个周期里求方均根，再一秒一秒地积电荷，要求 10 秒积够 0.28 mC。',
    p2: 'f ∝ 1/√C，ΔC = C((f₀/f)² − 1)；和不用这个比例的办法核对：由 f₀、C 定出 L，对 ΔC 二分，每一步把 L q̈ = −q/C 用龙格-库塔法积分，由 q 过零的时刻量出频率。',
    p3: '|Z| = √(R² + (ωL − 1/(ωC))²)，相位 arctan((ωL − 1/(ωC))/R)；和龙格-库塔法积分 L dI/dt = ℰ(t) − RI − q/C 到 60 个衰减时间以后、把一个整周期里的 I(t) 投影到 cos ωt、sin ωt 上读振幅和落后的相位核对。',
    p4: 'N₂ = N₁V₂/V₁，I₁ = P/V₁；和 I₂ = P/V₂、I₁ = I₂N₂/N₁ 核对。',
  },
  compute() {
    // p1
    const w1 = 2 * Math.PI * 50;
    const V1rms = 220;
    const volt = (t: number) => Math.SQRT2 * V1rms * Math.sin(w1 * t);
    const T1 = (2 * Math.PI) / w1;
    const charge = (d: number) => {
      const C1 = 50e-12 * d;
      const n1 = 2000;
      let sq = 0;
      for (let k = 0; k < n1; k++) {
        const t = (k / n1) * T1;
        sq += ((C1 * (volt(t + 1e-7) - volt(t - 1e-7))) / 2e-7) ** 2 / n1;
      }
      let q = 0;
      for (let sec = 0; sec < 10; sec++) q += Math.sqrt(sq);
      return q;
    };
    const p1 = agree(
      bisect((d) => charge(d) * 1e3 - 0.28, 0, 100),
      0.28e-3 / 10 / (w1 * 50e-12 * V1rms),
      'p1',
      1e-6,
    );
    // 解答里说的：灯两端并 0.1 μF，电势差不到 1 V
    check((V1rms * 50e-12 * p1) / (50e-12 * p1 + 1e-7) < 1, 'p1 并联电容器以后');

    // p2：时间以微秒、电容以 pF 为单位；L 由 f₀ = 0.26 MHz、100 pF 定出
    const L2 = 1 / ((2 * Math.PI * 0.26) ** 2 * 100);
    const freq = (C: number) => {
      const quarter = rk4Until((_t, y) => [y[1], -y[0] / (L2 * C)], [1, 0], 0, 1e-3, 1e6, (_t, y) => -y[0]).t;
      return 1 / (4 * quarter);
    };
    const dC = bisect((d) => 0.26 - freq(100 + d) - 0.00044, 0, 5);
    const p2 = agree(dC, 100 * ((260 / 259.56) ** 2 - 1), 'p2', 1e-5);

    // p3
    const R3 = 30;
    const L3 = 0.1;
    const C3 = 25e-6;
    const w3 = 1000;
    const E0 = 10;
    const rhs = (t: number, y: number[]) => [y[1], (E0 * Math.cos(w3 * t) - R3 * y[1] - y[0] / C3) / L3];
    const T3 = (2 * Math.PI) / w3;
    const tDecay = (2 * L3) / R3;
    const nPer = Math.ceil((60 * tDecay) / T3);
    const t0 = nPer * T3;
    const stepsPer = 4000;
    let y = rk4(rhs, [0, 0], 0, t0, nPer * stepsPer);
    let a = 0;
    let b = 0;
    const h = T3 / stepsPer;
    for (let k = 0; k < stepsPer; k++) {
      const t = t0 + k * h;
      // 梯形：在区间左端取值（周期函数，左端求和即梯形）
      a += y[1] * Math.cos(w3 * t) * h;
      b += y[1] * Math.sin(w3 * t) * h;
      y = rk4(rhs, y, t, t + h, 1);
    }
    a *= 2 / T3;
    b *= 2 / T3;
    // I = a cos ωt + b sin ωt = I₀ cos(ωt − δ)，δ 是电流落后于电动势的相位
    const I0 = Math.hypot(a, b);
    const lag = (Math.atan2(b, a) * 180) / Math.PI;
    const X = w3 * L3 - 1 / (w3 * C3);
    const amp3 = agree(I0, E0 / Math.hypot(R3, X), 'p3 振幅', 1e-7);
    const ph3 = agree(lag, (Math.atan2(X, R3) * 180) / Math.PI, 'p3 相位', 1e-7);

    // p4
    const V1 = 220;
    const V2 = 12;
    const N1 = 1100;
    const P = 24;
    const N2 = (N1 * V2) / V1;
    const I2 = P / V2;
    const I1 = agree((I2 * N2) / N1, P / V1, 'p4 原线圈电流', 1e-12);

    // p5（难题，只核对数）：火花的一下之后电流的振幅是 S/L，和 C 无关；例 2 的电路
    for (const C of [100e-12, 60e-12]) {
      const L = 0.25e-3;
      const w0 = 1 / Math.sqrt(L * C);
      const dur = 0.01 / w0;
      const steps = 200;
      const kick = rk4((_t, s) => [s[1], (1 / dur - 10 * s[1] - s[0] / C) / L], [0, 0], 0, dur, steps);
      check(Math.abs(kick[1] * L - 1) < 1e-3, 'p5 火花之后的电流');
      check(Math.abs(kick[0]) * w0 * L < 0.01, 'p5 火花之后的电荷');
    }
    const side = (R: number) => {
      const X = 2 * Math.PI * 1.003e6 * 0.25e-3 - ((2 * Math.PI * 1e6) ** 2 * 0.25e-3) / (2 * Math.PI * 1.003e6);
      return R / Math.hypot(R, X);
    };
    check(Math.abs(side(10) - 0.73) < 0.005 && Math.abs(side(1) - 0.11) < 0.005, 'p5 3 kHz 的声音');
    // 直接积分：电动势 (1 + m cos Ωt) cos ω₀t，读出电流每一周的峰值，看起伏的比例是 m 的几成（时间用微秒，电流 mA 级单位任意）
    for (const [R, want] of [[10, 0.73], [1, 0.11]]) {
      const L = 250; // μH
      const w0 = 2 * Math.PI; // rad/μs
      const C = 1 / (w0 * w0 * L);
      const O = w0 * 3e-3;
      const m = 0.5;
      const f = (t: number, s: number[]) => [s[1], ((1 + m * Math.cos(O * t)) * Math.cos(w0 * t) - R * s[1] - s[0] / C) / L];
      const t0 = Math.ceil((12 * 2 * L) / R);
      let s = rk4(f, [0, 0], 0, t0, t0 * 60);
      let hi = 0;
      let lo = Infinity;
      for (let n = 0; n < 334; n++) {
        let peak = 0;
        for (let k = 0; k < 60; k++) {
          const t = t0 + n + k / 60;
          s = rk4(f, s, t, t + 1 / 60, 1);
          peak = Math.max(peak, Math.abs(s[1]));
        }
        hi = Math.max(hi, peak);
        lo = Math.min(lo, peak);
      }
      check(Math.abs((hi - lo) / (hi + lo) / m - want) < 0.006, `p5 起伏的比例 R = ${R}`);
    }

    // p7（思考题，只核对数）
    const w7 = 2 * Math.PI * 67;
    check(Math.abs(1 / (3 * w7 * w7 * 2e-6) - 0.94) < 0.005, 'p7 需要的自感');
    check(Math.abs(1 / (1 - w7 * w7 * 3e-3 * 2e-6) - 1.0011) < 1e-4, 'p7 单靠电缆');
    check(Math.abs(100 * Math.PI * 20e-6 * 1e5 - 630) < 5, 'p7 充电电流');

    // p8（思考题，只核对数）：矿石的 V² 里频率 Ω 的分量是 m
    {
      const m = 0.4;
      const n = 200000;
      let comp = 0;
      let lin = 0;
      for (let k = 0; k < n; k++) {
        const u = (2 * Math.PI * k) / n;
        const v = (1 + m * Math.cos(u)) * Math.cos(300 * u);
        comp += (2 / n) * v * v * Math.cos(u);
        lin += (2 / n) * v * Math.cos(u);
      }
      check(Math.abs(comp - m) < 1e-9 && Math.abs(lin) < 1e-9, 'p8 声音的分量');
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: [amp3, ph3] },
      p4: { type: 'tuple', value: [N2, I1] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
