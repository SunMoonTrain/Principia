// 独立验算 physics.oscillations-waves.standing-waves 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 f_n = nv/(2ℓ)、λ_n = 2ℓ/n；二是不用这些式子，把两端固定的弦分成小段、对每个小球列牛顿第二定律，
// 用斯图姆序列求第 n 个简正频率并外推到连续极限（stringOmega），或者在整数里搜索相邻的两个固有频率的阶数。
// 选择题一面用整数枚举两根弦共有的频率，一面解受迫的离散弦的稳态，逐条核对。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.standing-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, cabs, cdiv, check, chosen, cmul, csub, stringOmega, type Cx } from './physics.oscillations-waves._ow.ts';

/** 波速为 v、长 L、两端固定的弦的第 n 个固有频率（Hz），由小球链的数值本征值外推。 */
const fn = (v: number, L: number, n: number) => stringOmega(v * v, 1, L, n) / (2 * Math.PI);

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.standing-waves',
  notes: {
    p1: '频率、线长不变时 nv 不变，张力和 1/n² 成正比，900 × 4/9 = 400 克；和数值本征值核对：先由张力 900、第 2 个固有频率定出牙刷的频率，再二分张力，使第 3 个固有频率等于它。',
    p2: '另一根弦上跟着振动的谐波，用整数枚举：拨的弦基频 F、响 F、2F、3F……，纸人骑的弦固有频率 mf，两者相等的 m 才振动。纸人处的振幅取 |sin(mπx/ℓ)|，全为零就不跳。第二套：带阻尼的受迫弦，把响声的前 12 次成分作为各处相位不同的驱动力加在离散弦上，直接解复线性方程组，比较纸人处和整根弦上最大的稳态振幅（共振时约差 1 对 1e-3 以下）。',
    p3: '相邻两个固有频率之差就是基频 70 Hz；和在 n = 1…100 里搜索 420/n = 490/(n + 1) 的整数 n 核对。',
    p4: '分成 4 段是 n = 4，λ = 2ℓ/4，v = λf；和二分波速：数值求出的第 4 个固有频率等于 120 Hz。',
  },
  compute() {
    // p1（克）：张力以「克」为单位，线密度、线长随便取
    const brush = stringOmega(900, 1, 1, 2);
    const p1 = Math.round(agree(bisect((T) => stringOmega(T, 1, 1, 3) - brush, 100, 2000), (900 * 4) / 9, 'p1 米袋', 1e-8));

    // p2：低音弦基频 1，高音弦基频 2。jumps(F, f, x)：拨基频 F 的弦，骑在基频 f 的弦上 x 处（弦长 1）的纸人跳不跳
    const jumpsByModes = (F: number, f: number, x: number) => {
      const ms: number[] = [];
      for (let q = 1; q <= 60; q++) if (Number.isInteger((q * F) / f)) ms.push((q * F) / f);
      return ms.some((m) => Math.abs(Math.sin(m * Math.PI * x)) > 1e-9);
    };
    // 第二套：离散弦（N 格）受各次成分驱动的稳态。阻尼很小，(K − ω² − iγω)y = F(x)，三对角复方程组用追赶法解。
    const steady = (f: number, omega: number, N = 240): number[] => {
      const v = 2 * f;
      const c2 = (v * N) ** 2;
      const g = 2e-4 * omega;
      // 离散弦的固有频率比 mπv 略低，驱动频率按同一条离散弦的色散换算，避免失谐
      const wd = 2 * v * N * Math.sin(omega / (2 * v * N));
      const dRe = 2 * c2 - wd * wd;
      const dIm = -g * wd;
      const force = (j: number) => 1 + 0.7 * (j / N) + 0.4 * (j / N) ** 2; // 左右不对称的一般驱动
      const cp: Cx[] = [];
      const dp: Cx[] = [];
      for (let j = 1; j < N; j++) {
        const prevC: Cx = j === 1 ? [0, 0] : cp[j - 2];
        const prevD: Cx = j === 1 ? [0, 0] : dp[j - 2];
        const den: Cx = [dRe + c2 * prevC[0], dIm + c2 * prevC[1]];
        cp.push(cdiv([-c2, 0], den));
        dp.push(cdiv([force(j) + c2 * prevD[0], c2 * prevD[1]], den));
      }
      const y: Cx[] = Array.from({ length: N + 1 }, () => [0, 0] as Cx);
      for (let j = N - 1; j >= 1; j--) y[j] = csub(dp[j - 1], cmul(cp[j - 1], y[j + 1]));
      return y.map(cabs);
    };
    const jumpsByForcing = (F: number, f: number, x: number) => {
      const N = 240;
      let at = 0;
      let top = 0;
      for (let q = 1; q <= 12; q++) {
        const amp = steady(f, 2 * Math.PI * q * F, N);
        at = Math.max(at, amp[Math.round(x * N)]);
        top = Math.max(top, ...amp);
      }
      check(at / top > 0.3 || at / top < 0.02, `p2 F = ${F}、f = ${f}、x = ${x}：跳不跳分得清（${at / top}）`);
      return at / top > 0.3;
    };
    const jumps = (F: number, f: number, x: number) => {
      const a = jumpsByModes(F, f, x);
      check(a === jumpsByForcing(F, f, x), `p2 F = ${F}、f = ${f}、x = ${x} 两套一致`);
      return a;
    };
    const p2 = chosen([jumps(2, 1, 1 / 2), jumps(1, 2, 1 / 2), !jumps(2, 1, 1 / 4), !jumps(1, 1, 1 / 2), jumps(3, 1, 1 / 2) && !jumps(3, 1, 1 / 3)]);

    // p3（Hz）
    const ns = Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => Math.abs(420 / n - 490 / (n + 1)) < 1e-9);
    check(ns.length === 1, 'p3 只有一个整数阶数');
    const p3 = agree(420 / ns[0], 490 - 420, 'p3 基频', 1e-12);

    // p4（m/s）
    const vSim = bisect((v) => fn(v, 1.2, 4) - 120, 10, 500);
    const p4 = agree(vSim, ((2 * 1.2) / 4) * 120, 'p4 波速', 1e-9);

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
