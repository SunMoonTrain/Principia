// 独立验算 physics.optics.michelson-interferometer 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（光程差 2d cosθ、中心每变一个圆环反射镜移 λ/2、钠双线可见度的周期 λ²/(2Δλ)）；
// 二是不用这些式子：两路光的电场直接相加（复数）。p1 让热的那一臂慢慢伸长，跟踪干涉项的相位、展开后数转了几圈；
// p2 给每个选项一组具体的数，甲臂长、乙臂长各试一遍，直接在倾角上找同一级亮环，看它往里还是往外；
// p3 把两条谱线的干涉项相加取包络，数出一轮有多少条，再用有宽度的谱线（许多条线相加）看可见度第一次降到零时光程差多大；
// p4 在倾角上扫描两路光相加的光强，数出中心以外的第 5 个亮环，再黄金分割。
// 单独运行：npx tsx tools/verify/physics.optics.michelson-interferometer.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, deg } from './physics.optics._op.ts';

/** 两路等强的光，光程差 opd、波长 lambda 时，相加后的光强 |1 + e^{−i2π·opd/λ}|²/4。 */
const twoBeam = (opd: number, lambda: number) => {
  const ph = (2 * Math.PI * opd) / lambda;
  return ((1 + Math.cos(ph)) ** 2 + Math.sin(ph) ** 2) / 4;
};
/** 干涉项（两条线时取有符号的包络，零点处变号，便于二分）：Re(e^{i2π·opd/λ₁} + e^{i2π·opd/λ₂}) 乘回中间相位。 */
const signedEnvelope = (opd: number, l1: number, l2: number) => {
  const a = (2 * Math.PI * opd) / l1;
  const b = (2 * Math.PI * opd) / l2;
  const mid = (a + b) / 2;
  // e^{ia} + e^{ib} = e^{i·mid}·2cos((a − b)/2)：取 (e^{ia} + e^{ib})·e^{−i·mid} 的实部
  return Math.cos(a - mid) + Math.cos(b - mid);
};

export const verification: Verification = {
  lesson: 'physics.optics.michelson-interferometer',
  notes: {
    p1: '2·1.7×10⁶·1.9×10⁻⁵·0.01/0.1；和两路光相加核对：一臂从 1.7×10⁶ 个波长伸长到升温 0.01 ℃ 的长度，另一臂不变，跟踪干涉项的相位、展开后数转过几圈，再除以 0.1。',
    p2: '甲长、乙长两种情形各试一遍（1 m 和 0.999 m，589.3 nm），由光程差里装的波长数变多还是变少判断圆环往哪边走，两种情形不一样才算说得出来；和直接找亮环核对：变化前后各二分出同一级亮环的倾角。A 焐热 0.05 ℃；B 折射率加 10⁻⁶；C 降温 2 ℃（连空气变密一起算）；D 波长变短 10⁻⁵；E 扫描光强数圆环，两种情形一样多。',
    p3: '49150·λ/2 和 λ/49150；和直接相加核对：取相差 λ/983 的两条线，包络相邻两个零点之间数得约 983 条；取宽为 λ/49150、各处一样强的一条谱线，分成 2000 条细线相加，二分出可见度第一次降到零的光程差，它的一半就是空气层厚。',
    p4: '中心级次 2d/λ = 1600，第 5 个亮环 2d cosθ = 1595λ；和直接相加核对：在倾角上扫描两路光的光强，数中心以外的第 5 个极大，再黄金分割。',
  },
  compute() {
    // p1：长度以波长为单位
    const arm = 1.7e6;
    const grow = arm * 1.9e-5 * 0.01;
    const formula1 = (2 * grow) / 0.1;
    let turns = 0;
    let prev = NaN;
    for (let j = 0; j <= 2000; j++) {
      const hot = arm + (grow * j) / 2000;
      // 两路的电场 e^{−i2π·2·臂长}：干涉项的相位由 E₁E₂* 求出（先取小数部分，免得丢精度）
      const p1h = 2 * Math.PI * ((2 * hot) % 1);
      const p1c = 2 * Math.PI * ((2 * arm) % 1);
      const re = Math.cos(p1h) * Math.cos(p1c) + Math.sin(p1h) * Math.sin(p1c);
      const im = Math.sin(p1h) * Math.cos(p1c) - Math.cos(p1h) * Math.sin(p1c);
      const ph = Math.atan2(im, re);
      if (j > 0) turns += Math.atan2(Math.sin(ph - prev), Math.cos(ph - prev)) / (2 * Math.PI);
      prev = ph;
    }
    const p1 = agree(turns / 0.1, formula1, 'p1 几倍', 1e-6);

    // p2：甲臂 x、乙臂 y（m），两臂周围空气的折射率 nx、ny，波长 lam
    interface Arms { x: number; y: number; nx: number; ny: number; lam: number }
    const nAir = 1.00029;
    const opd = (s: Arms) => Math.abs(2 * s.nx * s.x - 2 * s.ny * s.y);
    const longX: Arms = { x: 1, y: 0.999, nx: nAir, ny: nAir, lam: 589.3e-9 };
    const longY: Arms = { ...longX, x: longX.y, y: longX.x };
    const brass = 1.9e-5;
    const acts: ((s: Arms) => Arms)[] = [
      (s) => ({ ...s, x: s.x * (1 + brass * 0.05) }),
      (s) => ({ ...s, nx: s.nx + 1e-6 }),
      // 降温 2 ℃：两臂按同一比例缩短，空气变密，n − 1 约增大 2×10⁻⁶
      (s) => ({ ...s, x: s.x * (1 - brass * 2), y: s.y * (1 - brass * 2), nx: s.nx + 2e-6, ny: s.ny + 2e-6 }),
      (s) => ({ ...s, lam: s.lam * (1 - 1e-5) }),
    ];
    // 式子：光程差里装的波长数变多（往外冒）还是变少（往里缩）
    const byOrder = (s: Arms, act: (s: Arms) => Arms) => {
      const t = act(s);
      return Math.sign(opd(t) / t.lam - opd(s) / s.lam);
    };
    // 直接找：盯住往外约第 20 圈的同一级亮环，变化前后各二分出倾角
    const byRing = (s: Arms, act: (s: Arms) => Arms) => {
      const m = Math.floor(opd(s) / s.lam) - 20;
      const theta = (u: Arms) => bisect((t) => opd(u) * Math.cos(t) - m * u.lam, 0, 0.5);
      return Math.sign(theta(act(s)) - theta(s));
    };
    // 数圆环：视场取到 0.05 rad，扫描光强数极大
    const countRings = (s: Arms) => {
      let c = 0;
      const h = 2e-5;
      const I = (t: number) => twoBeam(opd(s) * Math.cos(t), s.lam);
      for (let t = h; t < 0.05; t += h) if (I(t) > I(t - h) && I(t) >= I(t + h)) c++;
      return c;
    };
    const tells = (move: typeof byOrder) => acts.map((act) => move(longX, act) !== move(longY, act));
    const formula2 = [...tells(byOrder), false];
    const direct2 = [...tells(byRing), countRings(longX) !== countRings(longY)];
    check(formula2.every((v, i) => v === direct2[i]), 'p2 两种办法一致');
    check(byRing(longX, acts[2]) < 0 && byRing(longX, acts[3]) > 0, 'p2 C 总往里缩，D 总往外冒');
    const p2 = chosen(direct2);

    // p3：波长 589.3 nm
    const lam3 = 589.3;
    const N3 = 983 * 50;
    const thick = (N3 * lam3 * 1e-6) / 2;
    const width = lam3 / N3;
    const l1 = lam3 - lam3 / 983 / 2;
    const l2 = lam3 + lam3 / 983 / 2;
    const zeros: number[] = [];
    for (let k = 0; zeros.length < 2; k++) {
      const a = k * 20 * lam3;
      const b = a + 20 * lam3;
      const env = (o: number) => signedEnvelope(o, l1, l2);
      if (env(a) * env(b) < 0) zeros.push(bisect(env, a, b));
    }
    agree((zeros[1] - zeros[0]) / lam3, 983, 'p3 一轮的条数', 1e-5);
    // 一条宽为 width 的谱线（按 1/λ 均匀取 2000 条细线），干涉项之和在中间相位上的实部，第一次过零
    const M = 2000;
    const packet = (o: number) => {
      let s = 0;
      for (let j = 0; j < M; j++) s += Math.cos(2 * Math.PI * o * (width / lam3 ** 2) * ((j + 0.5) / M - 0.5));
      return s / M;
    };
    check(packet(0.5 * N3 * lam3) > 0.6, 'p3 只到一半的光程差时条纹还清楚');
    const first = bisect(packet, 0.5 * N3 * lam3, 1.5 * N3 * lam3);
    agree((first * 1e-6) / 2, thick, 'p3 空气层厚', 1e-6);

    // p4（度）
    const d4 = 0.4e-3;
    const lam4 = 500e-9;
    const m0 = (2 * d4) / lam4;
    check(Math.abs(m0 - Math.round(m0)) < 1e-9, 'p4 中心是亮点');
    const formula4 = Math.acos((Math.round(m0) - 5) / m0) / deg;
    const I4 = (th: number) => twoBeam(2 * d4 * Math.cos(th), lam4);
    let count = 0;
    let found = NaN;
    const step = 1e-5;
    for (let th = step; th < 0.2; th += step) {
      if (I4(th) > I4(th - step) && I4(th) >= I4(th + step)) {
        count++;
        if (count === 5) {
          found = argmax(I4, th - step, th + step);
          break;
        }
      }
    }
    const p4 = agree(found / deg, formula4, 'p4 第 5 个亮环的倾角', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [thick, width] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
