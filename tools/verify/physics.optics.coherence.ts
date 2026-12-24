// 独立验算 physics.optics.coherence 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（相干宽度 w = λ/θ_s、相干长度 l_c = λ²/Δλ、可见度 V = (I_max − I_min)/(I_max + I_min)）；
// 二是不用这些式子：p1 把波源分成许多互不相干的点，各点在天线和倒影之间产生的条纹直接相加，在波源张的角上二分出条纹消失的位置；
// p3 把均匀光谱按波数分成许多份，各份的条纹相加，在窗子的距离上（光走来回）二分出条纹消失的位置；p4 把两束光的振幅直接相加、在相位差上扫。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.coherence.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, phasorIntensity } from './physics.optics._op.ts';

/**
 * 宽 b 的均匀光源（N 个点，互不相干）离双缝 L，双缝间距 d：屏中央附近条纹的「带号的可见度」，
 * 即各点条纹相位的余弦平均（光源对称，正弦部分抵消）；它变号的地方条纹消失。
 */
function sourceVisibility(b: number, L: number, d: number, lambda: number, N = 2000): number {
  let s = 0;
  for (let j = 0; j < N; j++) {
    const x = -b / 2 + (b * (j + 0.5)) / N;
    s += Math.cos((2 * Math.PI * d * x) / (lambda * L));
  }
  return s / N;
}

/** 波数在 [σ1, σ2] 里均匀分布的光，光程差 Δ 时条纹的带号可见度。 */
function spectrumVisibility(sigma1: number, sigma2: number, delta: number, N = 4000): number {
  const mid = (sigma1 + sigma2) / 2;
  let s = 0;
  for (let j = 0; j < N; j++) {
    const sg = sigma1 + ((sigma2 - sigma1) * (j + 0.5)) / N;
    s += Math.cos(2 * Math.PI * (sg - mid) * delta);
  }
  return s / N;
}

const visibilityOf = (a1: number, a2: number) => {
  let hi = -Infinity;
  let lo = Infinity;
  for (let k = 0; k < 2000; k++) {
    const I = phasorIntensity([[a1, 0], [a2, (2 * Math.PI * k) / 2000]]);
    hi = Math.max(hi, I);
    lo = Math.min(lo, I);
  }
  return (hi - lo) / (hi + lo);
};

export const verification: Verification = {
  lesson: 'physics.optics.coherence',
  notes: {
    p1: 'θ = λ/(2h) = 1.5/170 rad，换成度；和直接相加核对：把波源分成 2000 个互不相干的点，用距离 1、宽等于张角的光源代替，间距 170 m，在张角上二分出带号可见度变号的位置。并核对整个太阳（在这种电波里张 0.67°）发电波时条纹很淡：当成一条，可见度约 0.2；当成圆盘，不到 0.07，圆盘的条纹在约 0.617° 处消失，也比 0.67° 小。',
    p2: '直接相加：白光 400–700 nm 均匀分 60 份，光源缝分成许多点，算屏上中央的光强和旁边最暗处的光强，得中央条纹的可见度。原来约 0.21；A 光强都乘 10，不变（错）；B 540–560 nm，约 0.23，几乎不变（错）；C 光源缝 0.20 mm，约 0.67（对）；D 距离 2.0 m，约 0.67（对）；E 屏距加倍，屏上的坐标也加倍，可见度不变（错）。',
    p3: 'λ²/Δλ 再除以 2；和直接相加核对：光谱按波数在 [1/(λ+Δλ/2), 1/(λ−Δλ/2)] 里均匀分成 4000 份，光程差取窗子距离的 2 倍，在距离上二分出带号可见度变号的位置（和公式只差 (Δλ/2λ)² 量级）。',
    p4: '2√(I₁I₂)/(I₁ + I₂)；和直接相加核对：振幅 3、1，相位差扫一周 2000 点，(最亮 − 最暗)/(最亮 + 最暗)。',
  },
  compute() {
    // p1（度）
    const toDeg = 180 / Math.PI;
    const formula1 = (1.5 / (2 * 85)) * toDeg;
    const angle = bisect((th) => sourceVisibility(th, 1, 170, 1.5), 2e-3, 1.4e-2) * toDeg;
    const p1 = agree(angle, formula1, 'p1 波源张的角', 1e-9);
    check(Math.abs(sourceVisibility(0.67 / toDeg, 1, 170, 1.5)) < 0.21, 'p1：整个太阳发电波时条纹很淡（当成一条）');
    /** 均匀圆盘：每一横条的亮度正比于弦长。 */
    const discVisibility = (th: number, N = 4000) => {
      let s = 0;
      let w = 0;
      for (let j = 0; j < N; j++) {
        const t = (2 * (j + 0.5)) / N - 1;
        const chord = Math.sqrt(1 - t * t);
        s += chord * Math.cos((Math.PI * 170 * th * t) / 1.5);
        w += chord;
      }
      return s / w;
    };
    check(Math.abs(discVisibility(0.67 / toDeg)) < 0.07, 'p1：整个太阳发电波时条纹很淡（圆盘）');
    check(Math.abs(bisect(discVisibility, 6e-3, 1.4e-2) * toDeg - 0.617) < 0.001, 'p1：圆盘的条纹在 0.617° 处消失');

    // p2：屏上 y 处的光强，直接把各波长、光源缝各点的条纹加起来
    const screen = (y: number, b: number, D: number, L: number, l1: number, l2: number, bright = 1) => {
      let total = 0;
      for (let i = 0; i < 60; i++) {
        const l = l1 + ((l2 - l1) * (i + 0.5)) / 60;
        for (let j = 0; j < 60; j++) {
          const x = -b / 2 + (b * (j + 0.5)) / 60;
          total += 1 + Math.cos((2 * Math.PI * 1.1e-3 * (x / D + y / L)) / l);
        }
      }
      return (bright * total) / 3600;
    };
    const centreV = (b: number, D: number, L: number, l1: number, l2: number, bright = 1) => {
      const top = screen(0, b, D, L, l1, l2, bright);
      let low = top;
      for (let k = 1; k <= 100; k++) low = Math.min(low, screen(((k / 100) * 550e-9 * L) / 1.1e-3, b, D, L, l1, l2, bright));
      return (top - low) / (top + low);
    };
    const V0 = centreV(0.4e-3, 1, 1.5, 400e-9, 700e-9);
    const Vs = [
      centreV(0.4e-3, 1, 1.5, 400e-9, 700e-9, 10),
      centreV(0.4e-3, 1, 1.5, 540e-9, 560e-9),
      centreV(0.2e-3, 1, 1.5, 400e-9, 700e-9),
      centreV(0.4e-3, 2, 1.5, 400e-9, 700e-9),
      centreV(0.4e-3, 1, 3.0, 400e-9, 700e-9),
    ];
    check(Math.abs(V0 - 0.21) < 0.01 && Math.abs(Vs[1] - 0.23) < 0.01 && Math.abs(Vs[2] - 0.67) < 0.01 && Math.abs(Vs[3] - 0.67) < 0.01, 'p2：0.21、0.23、0.67、0.67');
    const p2 = chosen(Vs.map((v) => v > 2 * V0));

    // p3（m）
    const l3 = 632.8e-9;
    const dl3 = 2.0e-15;
    const formula3 = (l3 * l3) / dl3 / 2;
    const s1 = 1 / (l3 + dl3 / 2);
    const s2 = 1 / (l3 - dl3 / 2);
    const far = bisect((x) => spectrumVisibility(s1, s2, 2 * x), 0.25 / (s2 - s1), 0.75 / (s2 - s1));
    const p3 = agree(far, formula3, 'p3 窗子最远的距离', 1e-6);

    // p4
    const formula4 = (2 * Math.sqrt(9 * 1)) / (9 + 1);
    const p4 = agree(visibilityOf(3, 1), formula4, 'p4 可见度', 1e-9);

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
