// 独立验算 physics.special-relativity.time-dilation 的 p1–p4（简单题、中等题）。
// 运动的钟走多快不用 γ 的式子：在 S 里追光钟里的光一个来回（_relativity.ts 的 clockRate，二分法），
// 再和 γ = 1/√(1 − β²) 核对。低速（p4）时 1 − rate 太小，按 β = 0.01、0.02 两处的光钟外推（slowClockLag）。
// 单独运行：npx tsx tools/verify/physics.special-relativity.time-dilation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate, gamma, radar, restPoint, slowClockLag } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.time-dilation',
  notes: {
    p1: '把速率写成 c(1 − δ)，对 δ 二分，使光钟在 S 里走一下的时间（追光的往返时间，用 (1 − β²) = δ(2 − δ) 避免舍入）是静止时的 365 倍，再乘 c；和 c(1 − √(1 − 1/365²)) 核对。先在 0.8c 处核对这条往返时间和 clockRate 一致。',
    p2: 'A：再造一只沿运动方向放置的光钟（镜距在 S 里按雷达法量出），追光算出的周期和横放的光钟相同，所以不是「光钟特有」；B：飞船世界线上两个事件，钟的读数差等于 √(Δt² − Δx²/c²)；C：从 S′ 看 S 的钟（S 以 −v 运动）读数比同样是 √(1 − β²)；D：β 从 0 扫到 0.999，γ 都不小于 1；E：0.6c 时地面时间/钟的读数 = 1.25。',
    p3: '地面时间 9000 m ÷ 0.995c，乘以光钟算出的读数比；和 ÷γ 核对。',
    p4: '取几个不同的路程 D，两种速率下少走的时间 =（D/v）×（1 − 读数比），读数比由光钟在 β = 0.01、0.02 外推；两者之比和路程无关，和速率之比 900/300 核对。',
  },
  compute() {
    // p1（c = 1）：横放的光钟，镜距 1，速率 1 − δ。单程用时 T 满足 T² − (βT)² = 1，即 T²·δ(2 − δ) = 1，对 T 二分
    const oneWay = (delta: number): number => bisect((T) => T * T * delta * (2 - delta) - 1, 0, 1e6);
    agree(1 / oneWay(0.2), clockRate(0.8, 1), 'p1：0.8c 处两种光钟算法');
    const delta1 = bisect((d) => oneWay(d) - 365, 1e-9, 0.5);
    const p1 = agree(delta1 * 3.0e5, 3.0e5 * (1 - Math.sqrt(1 - 1 / 365 ** 2)), 'p1', 1e-8);
    // 解答里的对撞机：质子能量 6.8 TeV、静能 0.938272 GeV
    const gLHC = 6800 / 0.938272;
    check(Math.abs(3e8 / (2 * gLHC * gLHC) - 3) < 0.2 && Math.abs(gLHC / 365 - 20) < 0.3, 'p1 解答：慢约 3 m/s，一天约二十年');

    // p2
    const v = 0.6;
    // A：沿运动方向放的光钟，静止时镜距 1：在 S 里的镜距按雷达法量（S 里同一时刻两镜的位置）
    const len = restPoint(v, 1, 1).x;
    const go = len / (1 - v);
    const back = len / (1 + v);
    const longPeriod = go + back;
    const transversePeriod = 2 / clockRate(v, 1);
    const A2 = Math.abs(longPeriod - transversePeriod) > 1e-9;
    // B：飞船（以 v 运动）上的两个事件 (0, 0)、(5, 5v)
    const shipReading = clockRate(v, 1) * 5;
    const B2 = Math.abs(shipReading - Math.sqrt(25 - (5 * v) ** 2)) < 1e-12;
    // C：S 的原点的钟，在 S′ 里看（S 相对 S′ 以 −v 运动）
    const C2 = Math.abs(clockRate(-v, 1) - clockRate(v, 1)) < 1e-15 && Math.abs(radar(-v, 1, { t: 1, x: -v }).t - clockRate(v, 1)) < 1e-12;
    const D2 = !Array.from({ length: 1000 }, (_, i) => i * 0.000999).every((b) => gamma(b) >= 1);
    const E2 = Math.abs(1 / clockRate(0.6, 1) - 1.25) < 1e-12;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const c = 3e8;
    const ground = 9000 / (0.995 * c);
    const p3 = agree(ground * clockRate(0.995, 1) * 1e6, (ground / gamma(0.995)) * 1e6, 'p3');

    // p4
    const plane = 900 / 3.6;
    const train = 300 / 3.6;
    const lag = (D: number, v: number): number => (D / v) * slowClockLag(v, c);
    const ratios = [1e5, 2e6, 1e7].map((D) => lag(D, plane) / lag(D, train));
    const p4 = ratios.map((r) => agree(r, plane / train, 'p4', 1e-8))[0];
    check(Math.abs(lag(2e6, plane) * 1e9 - 2.8) < 0.05 && Math.abs(lag(2e6, train) * 1e9 - 0.93) < 0.005, 'p4 解答：2000 千米时的两个数');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
