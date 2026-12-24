// 独立验算 physics.oscillations-waves.wave-energy 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 P̄ = ½Zω²A²、行波的能量密度 T y_x²、一个波长里的能量 = 平均能量密度 × λ；二是不用这些式子，
// 直接由定义算：手上的横向力乘速度在一个周期上数值求时间平均，能量密度 ½μy_t² + ½Ty_x² 在一个波长上数值积分，
// 或者把两根弦分成小段做数值模拟，脉冲射到连接处以后分别数两边的能量（pulseAtJunction）。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.wave-energy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate, pulseAtJunction, stringSim, timeAverage } from './physics.oscillations-waves._ow.ts';

/** 向右的简谐波 y = A cos(ωt − kx)，k = ω/v；数值偏导数。 */
function wave(T: number, mu: number, f: number, A: number) {
  const v = Math.sqrt(T / mu);
  const w = 2 * Math.PI * f;
  const k = w / v;
  const y = (x: number, t: number) => A * Math.cos(w * t - k * x);
  const h = 1e-7;
  const yx = (x: number, t: number) => (y(x + h, t) - y(x - h, t)) / (2 * h);
  const yt = (x: number, t: number) => (y(x, t + h) - y(x, t - h)) / (2 * h);
  const j = (x: number, t: number) => -T * yx(x, t) * yt(x, t);
  const u = (x: number, t: number) => 0.5 * mu * yt(x, t) ** 2 + 0.5 * T * yx(x, t) ** 2;
  return { v, w, k, y, yx, yt, j, u, lam: (2 * Math.PI) / k, period: 1 / f };
}

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.wave-energy',
  notes: {
    p1: '抓正中间送出两列波，功率是 2 × ½Zω²A²；一列波要同样的功率，Z 是 2 倍，μ 是 4 倍。和手上的力乘速度核对：手处两侧的斜率用单侧差分，力是 −T 乘斜率的跳跃，乘 y_t 在一个周期上求平均，再二分线密度。',
    p2: '数值模拟（stringSim）：弦长 1，两个高斯鼓包从 0.35、0.65 处相向而行，推到完全重叠的 t = 0.15，数动能、势能、各节点的速度和中点的能流；一上一下、两个都朝上各跑一次。A 一上一下时中点的速度几乎为零，不是最大（错）；B 两个都朝上时是 2E 不是 4E（错）；C 那一步各点速度几乎为零（对）；D 两种情形中点的能流都远小于 E × 波速 ÷ 鼓包宽（错）；E 一上一下时的动能和都朝上时的势能都约是 2E（对）。',
    p3: '总能量和 h²/L 成正比，弹回的占 1/4，过去的占 3/4，由此 L = 0.8 米；和数值模拟核对：由反射系数 −1/2 得 μ₂ = 9μ₁，把脉冲送过去，量两边的高度、能量和长短（y² 加权的标准差）。',
    p4: '一个波长里的能量 = ½μω²A² × λ；和在一个波长上数值积分 ½μy_t² + ½Ty_x²（任取一个时刻）核对。',
  },
  compute() {
    // p1（倍数）
    // 手在 x = 0。抓一头：手对绳的横向力是 −T y_x(0+)。抓正中间：两边对称地跑开，y = A cos(ωt − k|x|)，力是 −T[y_x(0+) − y_x(0−)]。
    const hand = (mu: number, sides: 1 | 2) => {
      const w = wave(30, mu, 2, 0.2);
      const y = (x: number, t: number) => w.y(Math.abs(x), t);
      const h = 1e-6;
      const slopeR = (t: number) => (-3 * y(0, t) + 4 * y(h, t) - y(2 * h, t)) / (2 * h);
      const slopeL = (t: number) => (3 * y(0, t) - 4 * y(-h, t) + y(-2 * h, t)) / (2 * h);
      return timeAverage((t) => -30 * (slopeR(t) - (sides === 2 ? slopeL(t) : 0)) * w.yt(0, t), w.period);
    };
    const barP = (mu: number) => 0.5 * Math.sqrt(30 * mu) * (4 * Math.PI) ** 2 * 0.2 ** 2;
    const p1 = [
      Math.round(agree(hand(0.8, 2) / hand(0.8, 1), (2 * barP(0.8)) / barP(0.8), 'p1 抓正中间', 1e-5)),
      Math.round(agree(bisect((s) => hand(0.8 * s, 1) - hand(0.8, 2), 1, 20), 2 ** 2, 'p1 换重绳', 1e-5)),
    ];

    // p2：f(x − vt) + σf(x + vt)，v = 1；x = 0.35、0.65 处出发，0.15 以后完全重叠
    const bump = (u: number) => Math.exp(-((u / 0.03) ** 2));
    const dBump = (u: number) => ((-2 * u) / 0.03 ** 2) * bump(u);
    const meet = (sigma: number) => {
      const n = 4000;
      const sim = stringSim({ L: 1, n, T: 1, mu: () => 1, y0: (x) => bump(x - 0.35) + sigma * bump(x - 0.65), v0: (x) => -dBump(x - 0.35) + sigma * dBump(x - 0.65) });
      const energies = () => {
        let ke = 0;
        let pe = 0;
        for (let j = 0; j <= n; j++) ke += (0.5 * sim.v[j] ** 2) / n;
        for (let j = 0; j < n; j++) pe += 0.5 * (sim.y[j + 1] - sim.y[j]) ** 2 * n;
        return { ke, pe };
      };
      const e0 = energies();
      const total = e0.ke + e0.pe; // 两个鼓包各带 total/2
      const steps = Math.ceil(0.15 / sim.dtMax);
      for (let i = 0; i < steps; i++) sim.step(0.15 / steps);
      const e = energies();
      const mid = n / 2;
      const flux = -((sim.y[mid + 1] - sim.y[mid - 1]) * n) / 2 * sim.v[mid];
      return { ...e, E: total / 2, vMax: Math.max(...Array.from(sim.v, Math.abs)), vMid: Math.abs(sim.v[mid]), flux: Math.abs(flux), height: Math.max(...Array.from(sim.y, Math.abs)) };
    };
    const flows = (m: { flux: number; E: number }) => m.flux > (0.01 * m.E * 1) / 0.06; // 和 E × 波速 ÷ 鼓包宽 比
    const opp = meet(-1);
    const same = meet(1);
    check(opp.height < 0.01 && Math.abs(same.height - 2) < 0.01, 'p2 照片：一上一下时是直的，都朝上时两倍高');
    const near = (a: number, b: number) => Math.abs(a / b - 1) < 0.01;
    const p2 = chosen([
      opp.vMid > 0.99 * opp.vMax,
      near(same.ke + same.pe, 4 * same.E),
      same.vMax < 0.01 * opp.vMax,
      flows(opp) && flows(same),
      near(opp.ke, same.pe) && near(opp.ke, 2 * opp.E),
    ]);

    // p3（%，m）：总能量 ∝ h²/L
    const share = 1 - 6 ** 2 / 2.4 / (12 ** 2 / 2.4);
    const len = 6 ** 2 / (share * (12 ** 2 / 2.4));
    // 不用能量：由反射系数 −6/12 求阻抗之比、线密度之比，把脉冲真的送过去，数能量、量长短
    const z3 = bisect((z) => (1 - z) / (1 + z) + 6 / 12, 1, 100);
    const s3 = pulseAtJunction({ mu1: 1, mu2: z3 * z3, n: 12000, s: 0.06 });
    agree(s3.left, -0.5, 'p3 弹回的高度', 5e-3);
    agree(s3.right, 0.5, 'p3 过去的高度', 5e-3);
    // 鼓包的长短用 y² 加权的标准差来量
    const spread = (from: number, to: number) => {
      let [m0, m1, m2] = [0, 0, 0];
      s3.sim.x.forEach((x, j) => {
        if (x <= from || x >= to) return;
        const w = s3.sim.y[j] ** 2;
        m0 += w;
        m1 += w * x;
        m2 += w * x * x;
      });
      return Math.sqrt(m2 / m0 - (m1 / m0) ** 2);
    };
    const p3 = [
      agree((100 * s3.eRight) / (s3.eLeft + s3.eRight), 100 * share, 'p3 过去的能量', 5e-3),
      agree((2.4 * spread(1, 2)) / spread(0, 1), len, 'p3 过去的长度', 5e-3),
    ];

    // p4（mJ）
    const w4 = wave(50, 0.005, 200, 0.001);
    const E = integrate((x) => w4.u(x, 0.00071), 0, w4.lam, 64);
    const p4 = agree(E * 1000, 0.5 * 0.005 * w4.w ** 2 * 0.001 ** 2 * w4.lam * 1000, 'p4 一个波长里的能量', 1e-6);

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
