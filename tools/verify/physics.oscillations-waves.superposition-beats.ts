// 独立验算 physics.oscillations-waves.superposition-beats 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的拍频 |f1 − f2|、合振幅在 |A1 − A2| 和 A1 + A2 之间、φ 每变 2π 图形重复一次；
// 二是直接把两个旋转矢量加起来：数合矢量长度的极小值，找相邻两次最长的时刻，或者对候选频率采样光点的轨迹、
// 数它和开口朝上的抛物线重合几次。椭圆的选择题用 x ẏ − y ẋ 的符号判转向、用 ⟨xy⟩ 和二阶矩矩阵的本征值判轴向和扁的程度。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.superposition-beats.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.oscillations-waves._ow.ts';

/** x = A cos θ、y = B cos(θ + φ) 一周上的二阶矩：返回 ⟨xy⟩ 和短轴与长轴之比。 */
function ellipseShape(A: number, B: number, phi: number): { xy: number; ratio: number } {
  const n = 3600;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const th = (2 * Math.PI * i) / n;
    const x = A * Math.cos(th);
    const y = B * Math.cos(th + phi);
    sxx += x * x;
    sxy += x * y;
    syy += y * y;
  }
  const tr = (sxx + syy) / n;
  const det = (sxx * syy - sxy * sxy) / (n * n);
  const disc = Math.sqrt(Math.max((tr * tr) / 4 - det, 0));
  return { xy: sxy / n, ratio: Math.sqrt(Math.max(tr / 2 - disc, 0) / (tr / 2 + disc)) };
}

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.superposition-beats',
  notes: {
    p1: 'f/25 = 4，f = 100；和对 25 Hz 到 400 Hz 每隔 1 Hz 的候选 f，叠加频率 f 和 0.96f 的两个旋转矢量，数 1 s 里合矢量长度的极小值核对：4 次而且到 1 s 时正好回到最响的，只有 100 Hz。',
    p2: '取 A = 1、B = 2：A φ = π/2 时 x ẏ − y ẋ = −ABω < 0，顺时针（错）；B φ = 0 时 y/x 恒为 2，x = 0 时 y = 0（对）；C φ = π/4 时 ⟨xy⟩ ≠ 0，轴是斜的（错）；D φ 取一周上 720 个值，x² + y² 都不是常数（对）；E φ 由 0 到 π/2，短轴与长轴之比由 0 单调增到 1/2，越来越圆（错）。',
    p3: '(L + S)/(L − S) = 45/25，L/S = 3.5；拍的周期 1/(1/12 − 1/12.42) h = 14.786 天。和直接叠加两个余弦、找相邻两次包络最大的时刻、量最大和最小的涨落之比是 45 : 25 核对。',
    p4: '|Δf| = 1/4 Hz，锉过以后频率升高而 |Δf| 不变，由 869.75 变为 870.25；和对候选频率逐个画图形、算它和 y = 2x² − 1 的均方差，数 40 s 里均方差降到零附近几次核对（869.75 和 870.25 都是 10 次，别的候选都不是每 4.0 s 一次），两个数里小的在锉前、大的在锉后。另核对这两个频率画出的图形每一刻都相同。',
  },
  compute() {
    // p1
    const dipsIn1s = (f: number) => {
      // 包络 = 两个旋转矢量之和的长度，在 [0, 1) 上取样数极小值
      const N = 4000;
      const env = (i: number) => Math.hypot(Math.cos((2 * Math.PI * f * i) / N) + Math.cos((2 * Math.PI * 0.96 * f * i) / N), Math.sin((2 * Math.PI * f * i) / N) + Math.sin((2 * Math.PI * 0.96 * f * i) / N));
      let c = 0;
      for (let i = 0; i < N; i++) if (env(i) < env(i - 1) && env(i) <= env(i + 1) && env(i) < 0.1) c++;
      return { c, end: env(N) };
    };
    const fits = Array.from({ length: 376 }, (_, i) => 25 + i).filter((f) => {
      const r = dipsIn1s(f);
      return r.c === 4 && Math.abs(r.end - 2) < 1e-9; // 1 s 正好 4 次：到 1 s 又回到最响
    });
    check(fits.length === 1, 'p1 只有一个候选频率符合');
    const p1 = agree(fits[0], 4 * 25, 'p1 高的频率', 0);

    // p2
    const A = 1;
    const B = 2;
    const w = 1;
    const t0 = 0.3;
    const xs = (t: number) => A * Math.cos(w * t);
    const ys = (t: number) => B * Math.cos(w * t + Math.PI / 2);
    const h = 1e-6;
    const Lz = xs(t0) * (ys(t0 + h) - ys(t0 - h)) / (2 * h) - ys(t0) * (xs(t0 + h) - xs(t0 - h)) / (2 * h);
    const optA = Lz > 0;
    const optB = [0.2, 0.9, 2.1, 4.0].every((t) => Math.abs(B * Math.cos(t) - (B / A) * A * Math.cos(t)) < 1e-15) && Math.abs(B * Math.cos(Math.PI / 2)) < 1e-15;
    const optC = Math.abs(ellipseShape(A, B, Math.PI / 4).xy) < 1e-12;
    const optD = Array.from({ length: 720 }, (_, i) => (2 * Math.PI * i) / 720).every((phi) => {
      const r2 = Array.from({ length: 360 }, (_, j) => (2 * Math.PI * j) / 360).map((th) => (A * Math.cos(th)) ** 2 + (B * Math.cos(th + phi)) ** 2);
      return Math.max(...r2) - Math.min(...r2) > 1e-6;
    });
    const ratios = [0, 1, 2, 3, 4].map((i) => ellipseShape(A, B, (i * Math.PI) / 8).ratio);
    check(ratios.every((r, i) => i === 0 || r > ratios[i - 1]) && Math.abs(ratios[4] - A / B) < 1e-9, 'p2 E 越来越圆，到 π/2 时短长轴之比是 A/B');
    const optE = ratios.every((r, i) => i === 0 || r < ratios[i - 1]);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（倍数，天数）
    const L = (45 + 25) / 2;
    const S = (45 - 25) / 2;
    const tide = (t: number) => Math.hypot(L * Math.cos((2 * Math.PI * t) / 12.42) + S * Math.cos((2 * Math.PI * t) / 12), L * Math.sin((2 * Math.PI * t) / 12.42) + S * Math.sin((2 * Math.PI * t) / 12));
    const slope = (t: number) => (tide(t + 1e-3) - tide(t - 1e-3)) / 2e-3;
    const neap = bisect(slope, 100, 250);
    const spring = bisect(slope, 270, 430);
    check(Math.abs(tide(spring) / tide(neap) - 45 / 25) < 1e-6, 'p3 大潮和小潮之比');
    const p3: number[] = [agree(L / S, (9 + 5) / (9 - 5), 'p3 倍数', 1e-12), agree(spring / 24, 1 / (1 / 12 - 1 / 12.42) / 24, 'p3 天数', 1e-6)];

    // p4（Hz）
    const ups = (fy: number) => {
      // 每 0.01 s 看一次：在标准音叉的一个周期里，y 和 2x² − 1 的差的平方和，数它降到极小、接近零的次数
      const err = (t0: number) => {
        let e = 0;
        for (let j = 0; j < 40; j++) {
          const t = t0 + j / 40 / 435;
          e += (Math.cos(2 * Math.PI * fy * t) - (2 * Math.cos(2 * Math.PI * 435 * t) ** 2 - 1)) ** 2;
        }
        return e / 40;
      };
      let c = 0;
      for (let i = 200; i < 4200; i++) {
        const e = err(i / 100);
        if (e < 0.01 && e < err((i - 1) / 100) && e <= err((i + 1) / 100)) c++;
      }
      return c; // 2 s 到 42 s
    };
    const cands = Array.from({ length: 41 }, (_, i) => 869.5 + i * 0.025).filter((f) => ups(f) === 10 && ups(f + 0.0125) !== ups(f - 0.0125));
    check(cands.length === 2, 'p4 每 4.0 s 出现一次的候选只有两个');
    const p4 = [agree(cands[0], 2 * 435 - 1 / 4, 'p4 锉前', 1e-9), agree(cands[1], 2 * 435 + 1 / 4, 'p4 锉后', 1e-9)];
    // Δf 变号，相位差由 φ 变成 −φ：两条轨迹 (cos θ, cos(2θ ± φ)) 上的点集相同，图形看不出偏高还是偏低
    const pts = (phi: number) => Array.from({ length: 360 }, (_, j) => (2 * Math.PI * j) / 360).map((th) => [Math.cos(th), Math.cos(2 * th + phi)]);
    const same = [0.4, 1.3, 2.6].every((phi) => pts(phi).every(([x, y]) => pts(-phi).some(([u, v]) => Math.hypot(x - u, y - v) < 1e-9)));
    check(same, 'p4 偏高、偏低的图形相同');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
