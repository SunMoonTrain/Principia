// 独立验算 physics.optics.lasers 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（纵模间隔 c/(2L)、阈值增益 g_th = ln(1/(R₁R₂))/(2L)）；
// 二是不用这些式子：p1 把谐振腔当法布里-珀罗腔，各次往返的光直接相加（multiBeamT），扫出一串透射峰，两两相减看有几种差；
// p3 一小段一小段地追光在腔里来回（每段按 dI = gI·dz 放大，到镜面乘反射率），二分出光强不变的反射率，再一趟趟数到 10¹⁰ 倍；
// p4 把宽 1.50 GHz 的窗口在纵模的梳子上滑动，数窗口里最多装得下几个纵模。
// 选择题用具体例子逐条核对（逐段放大、玻尔兹曼分布、逐趟追光）。
// 单独运行：npx tsx tools/verify/physics.optics.lasers.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, multiBeamT, rk4 } from './physics.optics._op.ts';

const C = 3.0e8;

/** 光强 I0 在增益系数 g 的介质里走 L（分 n 小段，每段 dI = gI·dz，用 RK4）。 */
const amplify = (I0: number, g: number, L: number) => rk4((_z, y) => [g * y[0]], [I0], 0, L, 200)[0];
/** 在腔里来回 trips 趟以后的光强（介质和腔一样长）。 */
function afterTrips(g: number, L: number, R1: number, R2: number, trips: number): number {
  let I = 1;
  for (let k = 0; k < trips; k++) {
    I = amplify(I, g, L) * R2;
    I = amplify(I, g, L) * R1;
  }
  return I;
}
/** 光强 I 再走一趟来回，介质长 1，两面镜子反射率都是 R。 */
const afterTripsFrom = (I: number, g: number, R: number) => amplify(amplify(I, g, 1) * R, g, 1) * R;

export const verification: Verification = {
  lesson: 'physics.optics.lasers',
  notes: {
    p1: '两种差 → 3 个相邻的模，L = c/(2·150 MHz)；和多光束相加核对：腔长 1.00 m、反射率 0.9 的腔，扫出一串透射峰，取 2、3、4 个相邻的峰两两相减，只有 3 个的给出 150、300 MHz 两种差。',
    p2: '逐条用例子：A 走 10 倍长的路，用 RK4 逐段放大得 2.59 倍（对）；B 200 K 热平衡时增益为负，两面镜子反射率取 0.9999，逐趟追光仍越来越弱（错）；C 两级一样多时，吸收和受激辐射每秒的次数都不是零，净变化是零（错）；D 取几组 N₁、N₂，N₂ 多一成，增益都多出不止一成（错）；E 200 K 热平衡时 N₂/N₁ = 7×10⁻⁴，光强减小（对）。',
    p3: 'R = 1/1.015，N = ln10¹⁰/(2 ln(1.015·0.989))，时间 N·2L/c；和逐段追光核对：二分出往返 100 趟后光强不变的反射率，再从 1 个光子起一趟趟数，在对数上插值到 10¹⁰，每趟加上走 2 m 的时间。',
    p4: '最多 ⌊Δν/(c/2L)⌋ + 1 个；和滑动窗口核对：纵模间隔 312.5 MHz 的梳子上，把宽 1.50 GHz 的窗口在一个间隔内滑 1000 个位置，数窗口里的纵模，取最多的。',
  },
  compute() {
    const spacing = (L: number) => C / (2 * L);

    // p1：腔长 1.00 m 时扫出四个相邻的透射峰，取前 n 个两两相减，看有几种差
    const L1 = C / (2 * 150e6);
    const T = (nu: number) => multiBeamT(0.9, (2 * Math.PI * nu * 2 * 1.0) / C);
    const peaks: number[] = [];
    const step = 1e6;
    for (let nu = 1.01e9; nu < 2e9 && peaks.length < 4; nu += step) {
      if (T(nu) > T(nu - step) && T(nu) >= T(nu + step) && T(nu) > 0.5) peaks.push(argmax(T, nu - step, nu + step));
    }
    check(peaks.length === 4, 'p1 找到四个峰');
    const beats = (n: number) => {
      const s = new Set<number>();
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s.add(Math.round((peaks[j] - peaks[i]) / 1e6));
      return [...s].sort((a, b) => a - b).join(',');
    };
    const counts = [2, 3, 4].filter((n) => beats(n) === '150,300');
    check(counts.length === 1, 'p1 只有一种个数对得上');
    const p1 = [counts[0], agree(L1, 1.0, 'p1 腔长', 1e-9)];

    // p2：增益系数取 κ(N₂ − N₁)
    const ten = amplify(1, Math.log(1.1), 10);
    check(Math.abs(ten - 1.1 ** 10) < 1e-6, 'A：2.59 倍');
    const optA = ten > 2;
    const boltz = Math.exp((-6.626e-34 * 2.998e8) / 10e-6 / (1.381e-23 * 200));
    check(boltz > 6e-4 && boltz < 9e-4, 'B、E：200 K 时 N₂/N₁ 约 7×10⁻⁴');
    const night = 0.1 * (boltz - 1);
    const optB = afterTrips(night, 1, 0.9999, 0.9999, 20) > 1;
    const [absorbed, emitted] = [0.3 * 1, 0.3 * 1]; // κN₁I、κN₂I，两级各 1 份
    check(Math.abs(amplify(1, emitted - absorbed, 1) - 1) < 1e-12, 'C：不强不弱');
    const optC = absorbed === 0 && emitted === 0;
    const optD = [[10, 12], [5, 100], [99, 100]].every(([a, b]) => Math.abs((1.1 * b - a) / (b - a) - 1.1) < 1e-9);
    check(Math.abs((1.1 * 12 - 10) / (12 - 10) - 1.6) < 1e-9, 'D：12 份和 10 份，多出六成');
    const optE = amplify(1, night, 1) < 1;
    const maxModes = (width: number, sp: number) => {
      let best = 0;
      for (let k = 0; k < 1000; k++) {
        const start = (sp * k) / 1000;
        let n = 0;
        for (let m = 0; m * sp <= start + width + sp; m++) if (m * sp >= start && m * sp <= start + width) n++;
        best = Math.max(best, n);
      }
      return best;
    };
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：放电管一趟放大 1.015 倍
    const g3 = Math.log(1.015);
    const R3 = bisect((R) => Math.log(afterTrips(g3, 1, R, R, 100)), 0.9, 1);
    const minR = agree(100 * R3, 100 / 1.015, 'p3 反射率', 1e-7);
    let I = 1;
    let trips = 0;
    let before = 1;
    while (I < 1e10) {
      before = I;
      I = afterTripsFrom(I, g3, 0.989);
      trips++;
    }
    const counted = trips - 1 + Math.log(1e10 / before) / Math.log(I / before);
    const p3 = [minR, agree((counted * 2 * 1.0 * 1e6) / C, ((Math.log(1e10) / (2 * Math.log(1.015 * 0.989))) * 2e6) / C, 'p3 微秒', 1e-6)];

    // p7（1）（2）里写出的数（思考题不判，只核对）
    check(Math.abs(spacing(0.1) - 1.5e9) < 1, 'p7：10 cm 时间隔 1.5 GHz');
    const nu7 = C / 633e-9;
    const m7 = Math.round(nu7 / spacing(0.08));
    const grown = 0.08 + 633e-9 / 2;
    check(Math.abs((m7 + 1) * spacing(grown) - m7 * spacing(0.08)) < 1e-2 * spacing(0.08), 'p7：伸长半个波长，下一个模补到原位');
    check(Math.abs(633e-9 / 2 / (3.3e-6 * 0.08) - 1.2) < 0.01, 'p7：每 1.2 度一次');

    // p4
    const L4 = 0.48;
    const formula4 = Math.floor(1.5e9 / spacing(L4)) + 1;
    const p4 = agree(maxModes(1.5e9, spacing(L4)), formula4, 'p4 最多几个纵模', 0);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
