// 独立验算 physics.electromagnetism.magnetic-intensity 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（长螺线管 H = nI、B = μ₀(1 + χ_m)H、界面上 tanθ 之比等于磁导率之比、带缝铁环的磁路）；
// 二是不用这些式子：由 B = μ₀(H + M)、M = χ_m H 二分出 H；界面条件用矢量分量直接算；带缝铁环对 B 二分，满足 ∮H·dl = NI。
// 磁环内存一题把整张网模拟一遍。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.magnetic-intensity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { MU0, agree, bisect, check } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.magnetic-intensity',
  notes: {
    p1: 'χ = 1/k − 1，k = 1 − 0.0029；和按尺寸直接算核对：取一只具体的螺线管，由 B = μ₀(H + χH) 算冷、热两次的磁通量，对 χ 二分到两次相等。',
    p2: 'πsH_c < I < 2πsH_c；和整张 32×32 的网核对：每只环里的 H 由细直导线的场沿平均圆周取平均（导线放偏一点），超过矫顽力就翻，对 I 二分出「选中的翻」和「别的也翻」两个门槛。',
    p3: 'tanθ_空气 = tanθ_铁/μ_r；和矢量分量核对：铁里取 B 和法线成 80°，B 的法向分量连续、H 的切向分量连续，算出空气里的 B 再求夹角。',
    p4: 'B = μ₀NI/((2πR − g)/μ_r + g)；和对 B 二分核对：铁里 H = B/(μ₀μ_r)、缝里 H = B/μ₀，要求 H 沿环一圈的积分等于 NI。',
  },
  compute() {
    // p1
    const k1 = 1 - 0.0029;
    const flux = (len: number, r: number, chi: number) => {
      const h = (1000 * 0.5) / len;
      return MU0 * (h + chi * h) * Math.PI * r * r;
    };
    const chi1 = bisect((c) => flux(0.4 * k1, 0.01 * k1, c) / flux(0.4, 0.01, 0) - 1, 0, 1);
    const p1 = agree(chi1 * 1e3, (1 / k1 - 1) * 1e3, 'p1', 1e-7);

    // p2：整张网，存着随便一串 0 和 1，在第 5 行、第 17 列上通电流 I，数一数哪些环翻了
    const Hc = 120;
    const s2 = 0.8e-3;
    // 中心两根细线在平均圆周上的 H：毕奥-萨伐尔的切向分量沿圆周取平均（线稍稍偏心也一样）
    const ringH = (currents: number[]) => {
      const n = 720;
      let sum = 0;
      for (let k = 0; k < n; k++) {
        const a = (2 * Math.PI * k) / n;
        currents.forEach((I, j) => {
          const x = s2 * Math.cos(a) - (j === 0 ? 0.2e-3 : -0.2e-3);
          const y = s2 * Math.sin(a);
          sum += ((I / (2 * Math.PI)) * (x * Math.cos(a) + y * Math.sin(a))) / (x * x + y * y) / n;
        });
      }
      return sum;
    };
    const flips = (I: number) => {
      const both = ringH([I, I]) > Hc;
      const one = ringH([I]) > Hc;
      let target = false;
      let others = 0;
      for (let r = 0; r < 32; r++)
        for (let c = 0; c < 32; c++) {
          const bit = r === 5 && c === 17 ? 0 : (r * 7 + c * 5) % 3 === 0 ? 1 : 0;
          const lines = (r === 5 ? 1 : 0) + (c === 17 ? 1 : 0);
          const pushed = lines === 2 ? both : lines === 1 ? one : false;
          if (bit === 0 && pushed) {
            if (r === 5 && c === 17) target = true;
            else others++;
          }
        }
      return { target, others };
    };
    const lo2 = bisect((I) => (flips(I).target ? 1 : -1), 0, 2);
    const hi2 = bisect((I) => (flips(I).others > 0 ? 1 : -1), 0, 2);
    const p2 = [agree(lo2, Math.PI * s2 * Hc, 'p2 下限', 1e-6), agree(hi2, 2 * Math.PI * s2 * Hc, 'p2 上限', 1e-6)];
    const mid = flips(0.45);
    check(mid.target && mid.others === 0, 'p2 中间的电流只翻一只');

    // p3
    const mur = 1000;
    const th = (80 * Math.PI) / 180;
    const Bfe = 1.0;
    const Bn = Bfe * Math.cos(th);
    const Ht = (Bfe * Math.sin(th)) / (MU0 * mur);
    const Bair_t = MU0 * Ht;
    const angAir = (Math.atan2(Bair_t, Bn) * 180) / Math.PI;
    const p3 = agree(angAir, (Math.atan(Math.tan(th) / mur) * 180) / Math.PI, 'p3', 1e-12);

    // p4
    const N4 = 500;
    const I4 = 1.0;
    const R = 0.1;
    const g = 2.0e-3;
    const mu4 = 2000;
    const Bgap = bisect((b) => (b / (MU0 * mu4)) * (2 * Math.PI * R - g) + (b / MU0) * g - N4 * I4, 0, 10);
    const p4 = agree(Bgap, (MU0 * N4 * I4) / ((2 * Math.PI * R - g) / mu4 + g), 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
