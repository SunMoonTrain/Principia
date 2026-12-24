// 独立验算 physics.oscillations-waves.nonlinear-oscillators 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的近似式 ω ≈ ω0 + 3εA²/(8ω0)、周期和 A^{1−n/2} 成正比；二是不用这些式子，由势能直接求精确周期
// T = 4∫_0^A dx/√(2(U(A) − U(x))/m)（换元后高斯积分，periodFromPotential），或者用 RK4 积分运动方程量周期。
// 第 1 题题目指定用近似式：另用精确周期反解 ω0、ε，核对和近似式的结果只差 ε² 的高阶小量，远小于题面要的 0.1 Hz。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.nonlinear-oscillators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, periodFromPotential, periodOf } from './physics.oscillations-waves._ow.ts';

const duffingU = (w0: number, eps: number) => (x: number) => 0.5 * w0 * w0 * x * x + 0.25 * eps * x ** 4;
const omegaExact = (w0: number, eps: number, A: number) => (2 * Math.PI) / periodFromPotential(duffingU(w0, eps), A);

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.nonlinear-oscillators',
  notes: {
    p1: '近似式：111.2 = f0 + e，110.0 = f0 + e/4，消去 e 得 f0 = (4×110.0 − 111.2)/3 = 109.6；另用精确周期（势能积分）对 ε、f0 两层二分，使振幅 1 和 1/2 时的频率正好是 111.2、110.0，f0 和近似式差不到 0.01 Hz。',
    p2: '每样取两个挪开的距离，比精确的来回时间：A 势能 k(√(a²+y²) − a)²，从很小到很大四个振幅周期一直变短（对）；B 匀加速下落 2√(2h/g) 变长（错）；C 碗里的小物块 s″ = −g sin(s/R)，RK4 量周期变长（错）；D 空当加弹簧的势能，RK4 量周期变短，并和 2·空当/速率 + 弹簧振子周期核对（对）；E U 形管 L x″ = −2g x，RK4 量周期不变（错）。',
    p3: '时间和 h^{1/n − 1/2} 成正比，由 16^{1/n − 1/2} = 0.74/1.48 解出 n = 4；另对 n 二分，用势能 s^n 的积分直接算从 h = 1、16 滑到底的时间，使两者之比是 1/2。并核对数据真做得出：b = 0.16 m⁻³ 时，从 1 cm、16 cm 滑到底正好约 1.48 s、0.74 s，坡处处不比竖直陡（dy/ds ≤ 0.64）。',
    p4: '恒力 F0 下由静止走 A 用时 √(2Am/F0)，周期是 4 倍；和势能积分、RK4 积分（力 −F0 sgn x）三种算法核对。',
  },
  compute() {
    // p1（Hz）
    const f1 = 111.2;
    const f2 = 110.0;
    const approx = (4 * f2 - f1) / 3;
    // 以 2π 为单位量角频率：ω0 = f0，振幅取 1 和 1/2，先对 ε 二分使 A = 1 时是 111.2，再对 f0 二分使 A = 1/2 时是 110.0
    const fEx = (f0: number, eps: number, A: number) => omegaExact(f0, eps, A);
    const epsFor = (f0: number) => bisect((e) => fEx(f0, e, 1) - f1, 0, 4000);
    const f0Exact = bisect((f0) => fEx(f0, epsFor(f0), 0.5) - f2, 108, 109.99);
    check(Math.abs(f0Exact - approx) < 0.01, 'p1 精确周期反解的 f0 和近似式只差高阶小量');
    const p1 = agree(f0Exact, approx, 'p1 轻拨时的频率', 1e-4);

    // p2
    const g = 9.8;
    const shorter = (T: (d: number) => number, ds: number[]) => ds.every((d, i) => i === 0 || T(d) < T(ds[i - 1]) * (1 - 1e-6));
    const optA = shorter((A) => periodFromPotential((y) => (Math.sqrt(1 + y * y) - 1) ** 2, A), [0.05, 0.5, 2, 8]);
    const optB = shorter((h) => 2 * Math.sqrt((2 * h) / g), [0.1, 0.2, 0.4]);
    const bowl = (_t: number, s: number[]) => [s[1], -g * Math.sin(s[0])]; // 碗半径 1，s 是弧长
    const optC = shorter((A) => periodOf(bowl, [A, 0], 0, 1e-3, 4), [0.3, 0.8, 1.4]);
    const G = 1; // 空当从 −1 到 1，弹簧 k = 4、车 m = 1
    const cart = (_t: number, s: number[]) => [s[1], s[0] > G ? -4 * (s[0] - G) : s[0] < -G ? -4 * (s[0] + G) : 0];
    const cartT = (d: number) => periodOf(cart, [G + d, 0], 0, 1e-4, 2);
    for (const d of [0.2, 0.6]) check(Math.abs(cartT(d) - ((4 * G) / (2 * d) + Math.PI)) < 1e-3, 'p2 D 周期 = 过空当的时间 + 弹簧振子的周期');
    const optD = shorter(cartT, [0.2, 0.4, 0.8]);
    const tube = (_t: number, s: number[]) => [s[1], (-2 * g * s[0]) / 1.5]; // 水柱总长 1.5
    const tubeT = [0.05, 0.1, 0.2].map((A) => periodOf(tube, [A, 0], 0, 1e-3, 4));
    check(Math.abs(tubeT[2] / tubeT[0] - 1) < 1e-9, 'p2 E 周期不变');
    const optE = shorter((A) => periodOf(tube, [A, 0], 0, 1e-3, 4), [0.05, 0.1, 0.2]);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const fall = (n: number, b: number, h: number) => periodFromPotential((s) => g * b * Math.abs(s) ** n, (h / b) ** (1 / n), 1, 256) / 4;
    const nNum = bisect((n) => fall(n, 1, 16) / fall(n, 1, 1) - 0.74 / 1.48, 1.5, 8);
    const p3 = agree(nNum, 1 / (0.5 + Math.log(0.74 / 1.48) / Math.log(16)), 'p3 指数', 1e-6);
    check(Math.abs(fall(4, 0.16, 0.01) - 1.48) < 0.005 && Math.abs(fall(4, 0.16, 0.16) - 0.74) < 0.005, 'p3 题给的时间做得出来');
    check(4 * 0.16 * 1 ** 3 <= 1, 'p3 坡没有比竖直还陡');

    // p4（s）
    const m = 0.1;
    const F0 = 0.5;
    const A4 = 0.2;
    const Tint = periodFromPotential((x) => F0 * Math.abs(x), A4, m);
    const Tode = periodOf((_t, s) => [s[1], (-F0 * Math.sign(s[0])) / m], [A4, 0], 0, 1e-6, 4);
    check(Math.abs(Tode - Tint) < 1e-5 * Tint, 'p4 RK4 和势能积分一致');
    const p4 = agree(Tint, 4 * Math.sqrt((2 * A4 * m) / F0), 'p4 周期', 1e-10);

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
