// 独立验算 physics.optics.single-slit-diffraction 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（暗纹 a sinθ = mλ、小角度时中央亮纹张的角 2λ/a、I = I₀(sinβ/β)²）；
// 二是不用这些式子：把缝分成 4000 段，各段的次波直接相加（振幅关于缝中心对称，是实数、过暗纹时变号），
// 在 sinθ 上二分出暗纹（和小角度的公式差约 θ² 量级，容差相应放宽，返回公式的值）。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.single-slit-diffraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, deg, phasorIntensity, slitRelIntensity, symmetricSum } from './physics.optics._op.ts';

const N = 4000;
/** 宽 a 的缝在 sinθ = s 方向上的振幅（相对值，带号）。 */
const amp = (a: number, lambda: number, s: number) => symmetricSum(N, (2 * Math.PI * (a / N) * s) / lambda) / N;
/** 第 m 条暗纹的 sinθ（在相邻两个暗纹之间二分）。 */
const darkS = (a: number, lambda: number, m: number) => bisect((s) => amp(a, lambda, s), ((m - 0.5) * lambda) / a, ((m + 0.5) * lambda) / a);
/** 中央亮纹张的角（弧度），由二分出的第一条暗纹直接换成角度，不用小角度近似。 */
const fullAngle = (a: number, lambda: number) => 2 * Math.asin(darkS(a, lambda, 1));

export const verification: Verification = {
  lesson: 'physics.optics.single-slit-diffraction',
  notes: {
    p1: 'a = 2λ/θ，θ = 0.52° 换成弧度；和次波相加核对：对缝宽二分，使次波直接相加得到的两侧第一条暗纹正好张 0.52°（不用小角度近似，差约 10⁻⁵）。',
    p2: '波长取 10.7 cm（2800 MHz），由上下 0.85°、左右 3.2° 二分出天线的高和宽，和 a = 2λ/θ 核对，再逐条试（次波直接相加）：A 100 千米外，上下两条边线的高度差约 1.48 千米（错）；B 高加倍，上下的角变成 0.425°（对）；C 宽减半，左右的角变成 6.4°，更宽（错）；D 只留上半截的次波相加，两侧第一个暗处仍关于原方向对称，上下的角变成 1.70°（错）；E 高约 14.4 m、宽约 3.8 m，比 3.76，竖着长（对；手册的角多半按半功率量，两个角量法相同，比值不受影响）。',
    p3: 'a = 2λL/(18.0 mm/2)；和次波相加核对：第二条暗纹在屏上 9.0 mm 处，按精确几何 sinθ = sin(arctan(9.0/1200))，再由二分出的第二条暗纹位置反推缝宽（差约 3×10⁻⁵，返回公式的值）。',
    p4: '100·(1/2)²·(sinβ/β)²，β = π/2，即 100/π²；和次波相加核对：整条缝分成 4000 段，在第一条暗纹方向上全部相加得 0，只加前 2000 段，模平方除以正前方全缝的，乘 100。',
  },
  compute() {
    // p1（mm）
    const lam1 = 550e-9;
    const target = 0.52 * deg;
    const formula1 = ((2 * lam1) / target) * 1000;
    const a1 = bisect((a) => fullAngle(a, lam1) - target, 0.05e-3, 0.3e-3);
    agree(a1 * 1000, formula1, 'p1 缝宽（不用小角度近似）', 1e-4);
    const p1 = formula1;

    // p2
    const lam2 = 2.998e8 / 2800e6;
    const sizeFor = (ang: number) => bisect((a) => fullAngle(a, lam2) - ang, 1, 40);
    const high = sizeFor(0.85 * deg);
    const wide = sizeFor(3.2 * deg);
    // 另一套算法：小角度的式子 a = 2λ/θ
    agree(high, (2 * lam2) / (0.85 * deg), 'p2 天线的高（和小角度的式子比）', 1e-3);
    agree(wide, (2 * lam2) / (3.2 * deg), 'p2 天线的宽（和小角度的式子比）', 1e-3);
    const cover = 2 * 100e3 * Math.tan((0.85 / 2) * deg);
    check(Math.abs(cover - 1484) < 2, 'A：100 千米外罩住约 1.48 千米');
    const optA = cover < 200;
    const optB = Math.abs(fullAngle(2 * high, lam2) / (0.85 * deg) - 0.5) < 1e-3;
    const narrower = fullAngle(wide / 2, lam2) / deg;
    check(Math.abs(narrower - 6.4) < 0.01, 'C：宽减半，左右张 6.4°');
    const optC = narrower < 3.2;
    // D：只留上半截（离中点 0 到 high/2）的次波直接相加，在上下两侧各二分出光强的第一个暗处
    const upperHalf = (s: number) =>
      phasorIntensity(Array.from({ length: N }, (_, j): [number, number] => [1 / N, (2 * Math.PI * ((j + 0.5) / N) * (high / 2) * s) / lam2]));
    const sEdge = lam2 / (high / 2);
    const minNear = (s0: number) => argmax((s) => -upperHalf(s), s0 - 0.3 * sEdge, s0 + 0.3 * sEdge);
    const up = Math.asin(minNear(sEdge)) / deg;
    const down = Math.asin(minNear(-sEdge)) / deg;
    check(upperHalf(Math.sin(up * deg)) < 1e-9 && upperHalf(Math.sin(down * deg)) < 1e-9, 'D：两侧都是暗处');
    check(Math.abs(up + down) < 1e-3, 'D：波束仍朝原来的方向');
    check(Math.abs(up - down - 1.7) < 0.01, 'D：遮住下半截，上下张 1.70°');
    const optD = up - down < 0.85;
    check(Math.abs(high / wide - 3.76) < 0.01, 'E：高宽之比 3.76');
    const optE = high > wide && Math.abs(high / wide - 4) < 0.5;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（mm）
    const lam3 = 600e-9;
    const L3 = 1.2;
    const formula3 = ((2 * lam3 * L3) / (18.0e-3 / 2)) * 1000;
    const sTarget = Math.sin(Math.atan(9.0e-3 / L3));
    // 第二条暗纹的 sinθ 正比于 1/a：用 a = 1 mm 二分出的位置换算
    const s2ref = darkS(1e-3, lam3, 2);
    const aExact = ((s2ref * 1e-3) / sTarget) * 1000;
    agree(aExact, formula3, 'p3 缝宽（精确几何）', 1e-4);
    const p3 = formula3;

    // p4
    const formula4 = 100 * (1 / 2) ** 2 * (Math.sin(Math.PI / 2) / (Math.PI / 2)) ** 2;
    const a4 = 1e-4;
    const lam4 = 500e-9;
    const sDark = lam4 / a4;
    const pieces = (n: number, s: number): [number, number][] =>
      Array.from({ length: n }, (_, j) => [1 / N, (2 * Math.PI * ((j + 0.5) * a4) * s) / (N * lam4)]);
    check(phasorIntensity(pieces(N, sDark)) < 1e-20, 'p4 全缝时那里是暗纹');
    check(Math.abs(phasorIntensity(pieces(N, 0)) - 1) < 1e-9, 'p4 全缝时正前方是 1');
    const p4 = agree(100 * phasorIntensity(pieces(N / 2, sDark)), formula4, 'p4 遮掉一半以后的读数', 1e-6);
    agree(100 * 0.25 * slitRelIntensity(a4 / 2, lam4, sDark, N), formula4, 'p4 按半条缝自己的衍射算', 1e-6);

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
