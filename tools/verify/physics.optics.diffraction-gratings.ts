// 独立验算 physics.optics.diffraction-gratings 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（光栅方程 d sinθ = mλ、缺级、色分辨本领 R = mN）；
// 二是不用这些式子：把 N 条缝（每条缝再分成许多段）发出的次波直接相加，
// p1 固定方向、在波长上做黄金分割找最亮的那种光；p2 把各级台阶的回声按迟到的时间直接相加，扫频率；
// p3 把缝宽从窄到宽扫一遍，用次波算出哪几级看不到、第一级多亮，挑出合得上的；
// p4 对两块光栅的全部缝直接相加，二分出最高一级主极大旁边的第一个零点，按瑞利判据换成能分开的波长差。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.diffraction-gratings.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, deg, phasorIntensity, slitRelIntensity, symmetricSum } from './physics.optics._op.ts';

/** N 条缝（缝距 d）的阵列因子：振幅带号、除以 N。 */
const arrayAmp = (N: number, d: number, lambda: number, s: number) => symmetricSum(N, (2 * Math.PI * d * s) / lambda) / N;

/** 第 m 级主极大旁边（sinθ 增大一侧）的第一个零点。 */
function firstZeroAfter(N: number, d: number, lambda: number, m: number): number {
  const s0 = (m * lambda) / d;
  const w = lambda / (N * d);
  return bisect((s) => arrayAmp(N, d, lambda, s), s0 + 0.5 * w, s0 + 1.5 * w);
}

/** 石阶的回声：steps 级、踏面深 w、声速 v，频率 f 的声音弹回来的相对强度（各级依次迟到 2w/v，直接相加）。 */
const stairs = (steps: number, w: number, v: number, f: number) =>
  phasorIntensity(Array.from({ length: steps }, (_, j): [number, number] => [1 / steps, 2 * Math.PI * f * ((2 * w * j) / v)]));
/** 从低往高扫，第一个（不算 0 频率附近）加强到几乎全同相的频率。 */
function pitch(steps: number, w: number, v: number): number {
  let f = v / (2 * w * steps); // 先越过 0 频率旁边的那个峰
  while (stairs(steps, w, v, f) < 0.9) f += 0.05;
  return argmax((x) => stairs(steps, w, v, x), f, f + v / (4 * w * steps));
}
/** 峰的宽度：从峰顶往高频走到第一个很暗处。 */
function peakWidth(steps: number, w: number, v: number): number {
  const f0 = pitch(steps, w, v);
  let f = f0;
  while (stairs(steps, w, v, f) > 1e-4) f += 0.01;
  return f - f0;
}

export const verification: Verification = {
  lesson: 'physics.optics.diffraction-gratings',
  notes: {
    p1: 'λ = d sinθ，θ = 7′45″，d = 25.4 mm/106 得 540.2 nm，d = 25.4 mm/190 得 301.4 nm（紫外线，看不见）；和次波相加核对：55 根头发之间的缝，固定在 7′45″ 方向，在 400 到 700 nm 里找最亮的波长；190 根的那一块在这个范围里第一级的峰落不进来。',
    p2: '各级台阶的回声按迟到时间 2w/v 直接相加、扫频率：w = 0.46 m、v = 340 m/s、45 级时最低的加强频率 370 Hz；A 踏面加倍变 185 Hz（错）；B 声速 320 m/s 变 348 Hz（错）；C 5 级时仍是 370 Hz，峰从 8 Hz 宽变成 74 Hz（对）；D 波长 0.92 m（约 370 Hz）处相对强度是 1，和扫出来的音高相同（对）；只算单程的话这里会近乎全暗；E 迟到的时间和声源无关，挑出来的频率不变（错）。',
    p3: '4a/d 是 1、2、3 之一，2 会让第 ±2 级也缺，由第一级与零级之比 0.09 定出 a = 3d/4；和次波相加核对：a/d 从 0.01 到 0.99 每隔 0.0025 扫一遍，每条缝分 2000 段直接相加，挑出「1 到 6 级里只有第 4 级光强为零」的，只有 0.25 和 0.75，第一级之比是 0.811、0.090。',
    p4: '两块各算 m = floor(d/λ)、N、R = mN：1200 条/mm 是 1×60000，100 条/mm 是 16×5000，大的是 80000，Δλ = 600 nm/80000；和次波相加核对：两块的全部缝各自直接相加，二分出最高一级旁边的第一个零点 s₁，按瑞利判据 λ′ = d·s₁/m，Δλ = λ′ − λ，取小的。',
  },
  compute() {
    // p1（nm）
    const th1 = (7 + 45 / 60) / 60 * deg;
    const dOf = (perInch: number) => 25.4e-3 / perInch;
    const formula1 = dOf(106) * Math.sin(th1) * 1e9;
    const other = dOf(190) * Math.sin(th1) * 1e9;
    check(other < 380 && Math.abs(other - 301.4) < 0.1, 'p1 每英寸 190 根时是 301 nm，看不见');
    check(formula1 > 400 && formula1 < 700, 'p1 每英寸 106 根时在可见光里');
    const lamBest = argmax((l) => arrayAmp(55, dOf(106), l * 1e-9, Math.sin(th1)) ** 2, 500, 580);
    const p1 = agree(lamBest, formula1, 'p1 波长', 1e-6);

    // p2
    const w = 0.46;
    const v = 340;
    const f45 = pitch(45, w, v);
    check(Math.abs(f45 - 369.6) < 0.1, 'p2 45 级时约 370 Hz');
    const optA = pitch(45, 2 * w, v) > f45;
    const optB = pitch(45, w, 320) > f45;
    const f5 = pitch(5, w, v);
    const w45 = peakWidth(45, w, v);
    const w5 = peakWidth(5, w, v);
    check(Math.abs(w5 / w45 - 9) < 0.5, 'C：峰宽到 9 倍');
    const optC = Math.abs(f5 / f45 - 1) < 1e-4 && w5 > w45;
    const fD = v / (2 * w); // 波长 2w
    const optD = stairs(45, w, v, fD) > 1 - 1e-9;
    check(Math.abs(f45 / fD - 1) < 1e-4, 'D：就是听到的那个音');
    check(stairs(45, w / 2, v, fD) < 1e-3, 'D：只算单程（路程差 w）会以为近乎抵消');
    const optE = false; // 迟到的时间 2w/v 和声源无关
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（μm）
    const d3 = 1e-3 / 300;
    const lam3 = 500e-9;
    check(Math.floor(d3 / lam3) === 6, 'p3 最高第 6 级');
    const hits: { r: number; first: number }[] = [];
    for (let k = 4; k <= 396; k++) {
      const r = k / 400;
      const I = [1, 2, 3, 4, 5, 6].map((m) => slitRelIntensity(r * d3, lam3, (m * lam3) / d3, 2000));
      if (I.every((x, j) => (j === 3 ? x < 1e-12 : x > 1e-6))) hits.push({ r, first: I[0] });
    }
    check(hits.length === 2 && hits[0].r === 0.25 && hits[1].r === 0.75, 'p3 只有 1/4、3/4 两种');
    check(Math.abs(hits[0].first - 0.8106) < 1e-3 && Math.abs(hits[1].first - 0.0901) < 1e-3, 'p3 第一级 81%、9.0%');
    const match = hits.filter((h) => Math.abs(h.first - 0.09) < 0.005);
    check(match.length === 1, 'p3 合得上的只有一种');
    const p3 = agree(match[0].r * d3 * 1e6, (3 / 4) * (1000 / 300), 'p3 缝宽', 1e-9);

    // p4（pm）
    const lam4 = 600e-9;
    const best = [1200, 100].map((perMm) => {
      const d = 1e-3 / perMm;
      const N = 50 * perMm;
      const m = Math.floor(d / lam4);
      const formula = (lam4 / (m * N)) * 1e12;
      return agree(((d * firstZeroAfter(N, d, lam4, m)) / m - lam4) * 1e12, formula, `p4 每毫米 ${perMm} 条`, 1e-5);
    });
    check(Math.abs(best[0] - 10) < 1e-3 && Math.abs(best[1] - 7.5) < 1e-3, 'p4 10.0、7.50 pm，稀的分得更细');
    const p4 = agree(Math.min(...best), 7.5, 'p4 能分开的最小波长差', 1e-5);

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
