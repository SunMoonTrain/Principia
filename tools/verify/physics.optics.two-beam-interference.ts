// 独立验算 physics.optics.two-beam-interference 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（光程差每变 λ 相位差变 2π、条纹间距 Δy = λL/d、I = I₁ + I₂ + 2√(I₁I₂)cosδ）；
// 二是不用这些式子：p1 让艇 1 m 1 m 往前开，每个位置算出两路波的相位差，和出发时的比，把指针回到原处的位置全找出来；
// p3 不把纸片的边当细缝，直接按菲涅耳积分算窄条后面的光强，在影子里数极小值；
// p4 把两束光的振幅、相位直接相加，在 δ 上扫出最亮、最暗。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.two-beam-interference.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, phasorIntensity } from './physics.optics._op.ts';

/** 宽 d 的不透光窄条，平行光照射，后面 L 处、离中央 x 处的光强（不加遮挡时为 1）：无遮挡的波减去窄条那一段的菲涅耳积分。 */
function stripIntensity(x: number, d: number, L: number, lambda: number, N = 4000): number {
  let re = 0;
  let im = 0;
  const h = d / N;
  for (let j = 0; j < N; j++) {
    const s = -d / 2 + (j + 0.5) * h;
    const ph = (Math.PI * (x - s) ** 2) / (lambda * L) - Math.PI / 4;
    re += Math.cos(ph) * h;
    im += Math.sin(ph) * h;
  }
  const k = 1 / Math.sqrt(lambda * L);
  return (1 - k * re) ** 2 + (k * im) ** 2;
}

export const verification: Verification = {
  lesson: 'physics.optics.two-beam-interference',
  notes: {
    p1: '艇走 x，光程差变 2x = kλ，x = 440k m，落在 1200–1380 m 里的只有 k = 3；和逐个位置试核对：两座电台相距 100 km，艇从 45 km 处出发，在 1200–1380 m 里每 1 m 算一次两路波的相位差，和出发时差 2π 整数倍的只有一处。',
    p2: '振幅直接相加，每条缝单独的光强取 25（振幅 5）：A 相位差 π/2，|5 + 5i|² = 50（对）；B 在 0–2π 里均匀取 200 个相对相位平均，得 50（对）；C 只剩一束，25（错）；D 路程差仍为零（按精确几何，间距 0.5、1.0 mm 都是 0），100（错）；E 振幅 5 和 2.5 同相，56.25（错）。',
    p3: '间距 λL/d ≈ 0.194 mm，暗纹在 (m + 1/2) 个间距处，数落在半宽 0.425 mm 以内的，两侧各 2 条；和菲涅耳积分核对：窄条后面 0.30 m，在影子里扫 1700 点，数光强的极小值，也是 4 个（在 ±0.093、±0.273 mm），正中央是极大值。',
    p4: '振幅之比 2:1，(2 + 1)²/(2 − 1)²；和直接相加核对：两束光振幅 2、1，相位差 δ 在 0–2π 里扫 2000 点，最亮除以最暗。',
  },
  compute() {
    // p1（m）
    const inRange = [1, 2, 3, 4, 5].map((k) => (k * 880) / 2).filter((x) => x >= 1200 && x <= 1380);
    check(inRange.length === 1, 'p1：范围里只有一个 440 m 的整数倍');
    const base = 100e3;
    const start = 45e3;
    /** 两路波的相位差，以圈为单位。 */
    const turns = (x: number) => (x - (base - x)) / 880;
    const back: number[] = [];
    for (let s = 1200; s <= 1380; s++) {
      const moved = turns(start + s) - turns(start);
      if (Math.abs(moved - Math.round(moved)) < 1e-9) back.push(s);
    }
    check(back.length === 1, 'p1：范围里指针只回到原处一次');
    const p1 = agree(back[0], inRange[0], 'p1 艇走的路（逐个位置试）', 1e-9);

    // p2
    const is50 = (I: number) => Math.abs(I - 50) < 1e-9;
    check(Math.abs(phasorIntensity([[5, 0], [5, 0]]) - 100) < 1e-9, 'p2：原来是 100');
    const iA = phasorIntensity([[5, 0], [5, Math.PI / 2]]);
    let iB = 0;
    for (let k = 0; k < 200; k++) iB += phasorIntensity([[5, 0], [5, (2 * Math.PI * k) / 200]]) / 200;
    const iC = phasorIntensity([[5, 0]]);
    const centre = (d: number) => Math.hypot(2, d / 2) - Math.hypot(2, -d / 2);
    const iD = phasorIntensity([[5, 0], [5, (2 * Math.PI * centre(1.0e-3)) / 550e-9]]);
    const iE = phasorIntensity([[5, 0], [2.5, 0]]);
    check(Math.abs(iC - 25) < 1e-9 && Math.abs(iD - 100) < 1e-9 && Math.abs(iE - 56.25) < 1e-9, 'p2：C 25、D 100、E 56.25');
    const p2 = chosen([is50(iA), is50(iB), is50(iC), is50(iD), is50(iE)]);

    // p3（条）
    const d3 = 0.85e-3;
    const L3 = 0.3;
    const lam3 = 550e-9;
    const gap = (lam3 * L3) / d3;
    let formula3 = 0;
    for (let m = 0; (m + 0.5) * gap < d3 / 2; m++) formula3 += 2;
    const xs = Array.from({ length: 1701 }, (_, k) => -d3 / 2 + (d3 * k) / 1700);
    const Is = xs.map((x) => stripIntensity(x, d3, L3, lam3));
    const minima = xs.filter((_, k) => k > 0 && k < 1700 && Is[k] < Is[k - 1] && Is[k] < Is[k + 1]);
    check(Is[850] > Is[849] && Is[850] > Is[851], 'p3：影子正中央是极大值');
    check(Math.abs(minima[2] - 0.093e-3) < 2e-6 && Math.abs(minima[3] - 0.273e-3) < 2e-6, 'p3：极小在 0.093、0.273 mm');
    const p3 = agree(minima.length, formula3, 'p3 暗纹条数（菲涅耳积分）', 1e-12);

    // p4
    const formula4 = (2 + 1) ** 2 / (2 - 1) ** 2;
    let hi = -Infinity;
    let lo = Infinity;
    for (let k = 0; k < 2000; k++) {
      const I = phasorIntensity([[2, 0], [1, (2 * Math.PI * k) / 2000]]);
      hi = Math.max(hi, I);
      lo = Math.min(lo, I);
    }
    const p4 = agree(hi / lo, formula4, 'p4 最亮比最暗', 1e-9);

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
