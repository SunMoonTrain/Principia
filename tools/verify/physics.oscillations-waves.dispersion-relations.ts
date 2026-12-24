// 独立验算 physics.oscillations-waves.dispersion-relations 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的色散关系 ω = 2√(T/(ma))|sin(ka/2)|、ω² = v²k² + ω_c²；二是不用这些式子，对每个小球列牛顿第二定律
// 直接算：一圈小球以某个波数的余弦形状放开、RK4 量周期（ringModeOmega），或者把弹性基底上的弦分成小段、
// 斯图姆序列求两端固定时的最低频率并外推到连续极限，再二分弦长。色散造成的先后直接算到达的时刻。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.dispersion-relations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, ringModeOmega, sturmCount } from './physics.oscillations-waves._ow.ts';

/** 弹性基底上两端固定、长 L 的弦，分 n 段，最低角频率（斯图姆序列）；每个小球另受 −κa·y。 */
function foundationLowest(n: number, T: number, mu: number, kappa: number, L: number): number {
  const a = L / n;
  const ks = T / a;
  const m = mu * a;
  const d = Array.from({ length: n - 1 }, () => (2 * ks + kappa * a) / m);
  const e = Array.from({ length: n - 2 }, () => -ks / m);
  return Math.sqrt(bisect((x) => sturmCount(d, e, x) - 0.5, 0, (4 * ks + kappa * a) / m));
}
/** 连续极限：n = 100、200、400 两次理查森外推。 */
function foundationLowestContinuum(T: number, mu: number, kappa: number, L: number): number {
  const w = [100, 200, 400].map((n) => foundationLowest(n, T, mu, kappa, L));
  const r = [(4 * w[1] - w[0]) / 3, (4 * w[2] - w[1]) / 3];
  return (16 * r[1] - r[0]) / 15;
}

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.dispersion-relations',
  notes: {
    p1: 'a = v/(πf)；和二分间距核对：20 个小球连成一圈、长波波速取 2.0×10⁷ m/s，以 ka = π 的形状放开、RK4 量周期，使频率正好是 3.4 kHz。',
    p2: '两种颜色的光同时断、同时亮，各走 40 分钟左右，直接比到达的先后：最后剩下的是慢的蓝光（A 错），最先出现的是快的红光（B 对）；路程减半，带颜色的时间减半（C 错）；ω² = c²k² + αk⁴ 时在两个 k 处算 ω/k，也用差分算 dω/dk，都是 k 大的快（D 错）；快 1% 时带颜色 24 秒左右（E 对）。',
    p3: 't = 0.50/(√2.5 − 1)；和取定 β、路程以后，用差分算 dk/dω 得到每个频率到达的时刻，二分路程使两音相差 0.50 s，再读 5.0 kHz 的到达时刻核对；另换一个 β，结果不变。',
    p4: 'ω = 2ω_c 时 k = √3 ω_c/v，λ = 2π/k；和二分弦长 L：把弹性基底上两端固定的弦分成小段、斯图姆序列求最低频率（外推到连续极限）等于 2ω_c，这时 λ = 2L。',
  },
  compute() {
    // p1（km）：线密度 μ 取 1、张力取 v²，间距 a 时每个小球的质量是 μa，长波波速不随 a 变
    const v1 = 2e7;
    const fTop = (a: number) => ringModeOmega(20, v1 * v1, a, a, 10) / (2 * Math.PI);
    const a1 = bisect((a) => fTop(a) - 3400, 500, 6000);
    const p1 = agree(a1 / 1000, v1 / (Math.PI * 3400) / 1000, 'p1 最大间距', 1e-8);
    // 解答里提到的：照 λ = v/f、每个波长两只来装，上限只有约 2.16 kHz
    check(Math.abs(fTop(v1 / 3400 / 2) - 2164.5) < 0.1, 'p1 隔 2.94 km 时的最高频率');

    // p2：卫星在 0 时刻断光，或在 0 时刻开始发光；路程以光分计，蓝光速度取 1
    const arrive = (L: number, speed: number) => (L * 60) / speed; // 秒
    const red = 1.01;
    const blue = 1;
    const lastSeen = arrive(40, red) > arrive(40, blue) ? '红' : '蓝';
    const firstSeen = arrive(40, red) < arrive(40, blue) ? '红' : '蓝';
    const coloured = (L: number) => Math.abs(arrive(L, red) - arrive(L, blue));
    const om2 = (k: number) => Math.sqrt(k * k + 0.3 * k ** 4);
    const [kRed, kBlue] = [1, 1.6];
    const vg = (k: number) => (om2(k + 1e-5) - om2(k - 1e-5)) / 2e-5;
    const redFaster = om2(kRed) / kRed > om2(kBlue) / kBlue;
    check(redFaster === vg(kRed) > vg(kBlue), 'p2 D 相速度、群速度的快慢次序一样');
    const p2 = chosen([lastSeen === '红', firstSeen === '红', coloured(35) > coloured(45), redFaster, coloured(40) > 20 && coloured(40) < 30]);

    // p3（s）
    const arrivalOf5k = (beta: number) => {
      const kOf = (w: number) => Math.sqrt(w / beta);
      const slow = (f: number) => {
        const w = 2 * Math.PI * f;
        return (kOf(w * (1 + 1e-5)) - kOf(w * (1 - 1e-5))) / (2e-5 * w); // dk/dω
      };
      const w5 = 2 * Math.PI * 5000;
      check(Math.abs(slow(5000) / (kOf(w5) / w5) - 0.5) < 1e-9, 'p3 用的时间是照相速度算的一半');
      const L = bisect((x) => x * (slow(2000) - slow(5000)) - 0.5, 0, 1e12);
      return L * slow(5000);
    };
    check(Math.abs(arrivalOf5k(3) - arrivalOf5k(800)) < 1e-6, 'p3 和 β 无关');
    const p3 = agree(arrivalOf5k(50), 0.5 / (Math.sqrt(2.5) - 1), 'p3 离闪电的时间', 1e-7);

    // p4（m）
    const mu4 = 0.01;
    const T4 = 4;
    const kap = 40;
    const v4 = Math.sqrt(T4 / mu4);
    const wc4 = Math.sqrt(kap / mu4);
    const L = bisect((LL) => foundationLowestContinuum(T4, mu4, kap, LL) - 2 * wc4, 0.1, 5);
    const p4 = agree(2 * L, (2 * Math.PI) / ((Math.sqrt(3) * wc4) / v4), 'p4 波长', 1e-9);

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
