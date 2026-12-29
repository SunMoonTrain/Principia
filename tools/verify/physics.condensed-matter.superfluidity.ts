// 独立验算 physics.condensed-matter.superfluidity 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：漏光的时间一小步一小步漏；临界速度直接在动量的格子上找「放得出激发」的最小速度；
// 扭动的周期由转动方程积分出来；泵的热和功由熵、化学势的账逐步加起来。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.superfluidity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 速度 V 的重物放不放得出激发：有没有一个 p > 0 使 ε(p) ≤ Vp。在 p 的格子上查，返回放得出的最小 V 和那时的 p。 */
function slowest(eps: (p: number) => number, pMax: number, n = 200_000): { v: number; p: number } {
  let v = Infinity;
  let at = 0;
  for (let i = 1; i <= n; i++) {
    const p = (pMax * i) / n;
    const ratio = eps(p) / p;
    if (ratio < v) {
      v = ratio;
      at = p;
    }
  }
  return { v, p: at };
}

/** 扭摆 I·θ″ = −Kθ 从最大角放手，积分到第一次过平衡位置，乘 4 得周期。 */
function swing(inertia: number, K: number): number {
  const dt = 1e-3;
  let theta = 1;
  let w = 0;
  let t = 0;
  for (;;) {
    const half = w - (K / inertia) * theta * (dt / 2);
    const next = theta + half * dt;
    if (next <= 0) return 4 * (t + (dt * theta) / (theta - next));
    theta = next;
    w = half - (K / inertia) * theta * (dt / 2);
    t += dt;
  }
}

/** 间距 2a 的两片板一起来回扭，黏液体被带动的比例（同相的一份）。φ = tanh(ka)/(ka)，k = (1 + i)/δ，沿厚度逐点加。 */
function dragged(a: number, delta: number): number {
  // 速度的分布 cosh(kz)/cosh(ka)，取实部后对厚度平均
  const x = a / delta;
  const den = Math.cosh(x) ** 2 * Math.cos(x) ** 2 + Math.sinh(x) ** 2 * Math.sin(x) ** 2;
  const f = (z: number) => {
    const y = z / delta;
    const re = Math.cosh(y) * Math.cos(y);
    const im = Math.sinh(y) * Math.sin(y);
    return (re * Math.cosh(x) * Math.cos(x) + im * Math.sinh(x) * Math.sin(x)) / den;
  };
  return integrate(f, 0, a, 20, 16) / a;
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.superfluidity',
  notes: {
    p1: '速度由「每秒的体积 ÷ 膜的截面」算；漏光的时间让膜沿葫芦的内壁一圈一圈走，每圈有自己的上限，取走得动的最大流量，再一小步一小步漏',
    p2: '五项各拿一个具体的谱或一杯液体算：漏走不带熵的一份、旋子的参数随压强变、平的谱、抬高了的抛物线、费米海',
    p3: '由扭摆的运动方程积分出周期，反求转动惯量；（2）再把转动惯量放回运动方程积分一次。解答里的厚度另用两片板之间液体的速度分布查一遍',
    p4: '每千克不带熵的液体到出口要补足 T·s 的热；压强差由两边化学势相等逐步积分；效率另由卡诺的功减去 1.60 开的液体带走、没有用完的一份算',
  },

  compute() {
    // ---------- p1 ----------
    const flux = 7.5e-5; // cm³/s，每厘米杯沿
    const speed = flux / 30e-7;
    // 葫芦由脖子以下爬到杯口再翻出去：各圈的周长先收到 2.1，再放到 6.3
    const rings = Array.from({ length: 401 }, (_, i) => {
      const x = i / 400;
      return x < 0.4 ? 12 - (12 - 2.1) * (x / 0.4) : 2.1 + (6.3 - 2.1) * ((x - 0.4) / 0.6);
    });
    // 同一股流量走过每一圈，速度 = 流量 ÷（周长 × 膜厚），哪一圈也不许超过上限；慢慢加大流量，直到有一圈超了
    const ok = (q: number) => rings.every((c) => q / (c * 30e-7) <= speed);
    let q = 0;
    while (ok(q + 1e-8)) q += 1e-8;
    /** 外面低 head 厘米：没有阻力，低多少只管多快加速到上限，不进流量 */
    const drain = (head: number): number => {
      check(head > 0, 'p1：外面要更低才会漏');
      let left = 10;
      let seconds = 0;
      while (left > 0) {
        left -= q;
        seconds += 1;
      }
      return seconds / 3600;
    };
    const hours = 10 / (flux * 2.1) / 3600;
    agree(drain(1), hours, 'p1：一秒一秒漏和直接相除一样', 1e-3);
    agree(drain(11), hours, 'p1：提高 10 厘米以后也一样', 1e-3);
    check(Math.abs(10 / (flux * 6.3) / 3600 / hours - 1) > 0.5, 'p1：拿杯口去算差得远');

    // ---------- p2 ----------
    // A：杯里的熵不变，质量减少。每千克的熵随温度上升（1.40 K 时 132，1.60 K 时 284），反求温度
    const power = Math.log(284 / 132) / Math.log(1.6 / 1.4);
    const s = (T: number) => 284 * (T / 1.6) ** power;
    const after = bisectN((T) => s(T) * 0.9 - s(1.6), 1, 2.1);
    const A = after > 1.6;
    // B：声速和旋子一起进比较。旋子（能量除以 k_B，动量除以 ħ）：常压约 8.6 开、1.93/Å；加压后能量低、动量大
    const hb = 1.0546e-34;
    const kB = 1.3807e-23;
    const m4 = 6.6465e-27;
    const roton = (gap: number, q0: number, sound: number) => {
      const p0 = q0 * 1e10 * hb;
      const eps = (p: number) => Math.min(sound * p, kB * gap + (p - p0) ** 2 / (2 * 0.16 * m4));
      return slowest(eps, 1.6 * p0).v;
    };
    const low = roton(8.62, 1.925, 238);
    const high = roton(7.5, 2.03, 350);
    const B = high > low;
    // C：ε(p) = Δ 对一切 p 都成立的谱满足条件，p 的范围放大 100 倍，最小速度就小到百分之一
    const flat = (pMax: number) => slowest(() => 1, pMax).v;
    agree(flat(100) * 100, flat(1), 'p2C：平的谱没有正的下限', 1e-9);
    const C = flat(1e6) < 1e-5;
    // D：ε = Δ + p²/2μ（取 Δ = μ = 1）。在格子上找最小的 ε/p，和 √(2Δ/μ) 比；最小处在中间，不在 p = 0
    const lifted = slowest((p) => 1 + (p * p) / 2, 10);
    agree(lifted.v, Math.SQRT2, 'p2D：抬高了的抛物线，最小的比值是 √(2Δ/μ)', 1e-6);
    check(lifted.p > 1 && lifted.p < 2, 'p2D：比值最小处在 √(2μΔ)');
    const D = lifted.v < 1e-6;
    // E：把费米面上一个粒子从 −p_F 挪到 +p_F 外一点点，动量约 2p_F，能量要多小有多小
    const pair = (d: number) => ((1 + d) ** 2 / 2 - 1 / 2) / (2 + d);
    const E = pair(1e-9) < 1e-8;
    const p2 = chosen([A, B, C, D, E]);

    // ---------- p3 ----------
    const K = 1;
    const inertia = (T: number) => bisectN((I) => swing(I, K) - T, 1, 40, 40);
    const [empty, full, cold] = [20.0, 25.0, 22.2].map(inertia);
    const fraction = (cold - empty) / (full - empty);
    agree(fraction, (22.2 ** 2 - 400) / 225, 'p3：周期的平方和转动惯量成正比', 1e-3);
    const share = (22.2 ** 2 - 20 ** 2) / (25 ** 2 - 20 ** 2);
    const delta = Math.sqrt((1.3e-6 * 22.2) / (Math.PI * share * 145)) * 1e3;
    // （2）1.0 开时普通部分只剩 0.7%：转动惯量放回运动方程，积分出周期
    const longer = Math.sqrt(400 + 0.007 * 225) - 20;
    agree(swing(empty + 0.007 * (full - empty), K) - swing(empty, K), longer, 'p3（2）：周期长多少', 5e-3);
    agree(delta, 0.39, 'p3：解答里的厚度', 0.01);
    check(dragged(0.105, delta) > 0.99, 'p3：0.21 毫米的缝里，普通部分几乎全被带动');
    check(dragged(1.05, delta) < 0.5, 'p3：片子隔开十倍就带不动');

    // ---------- p4 ----------
    const kgPerSecond = (800 * 0.145) / 3600;
    // 出口收到的液体不带熵，流出去的每千克带 284 J/K；差额由电热丝在 1.60 K 补
    const heater = kgPerSecond * 284 * 1.6;
    // 两边化学势相等：dP = ρ s dT，熵取两头的平均值
    const steps = 1000;
    let pressure = 0;
    for (let i = 0; i < steps; i++) pressure += 145 * ((132 + 284) / 2) * (0.2 / steps);
    const work = pressure * (0.8 / 3600);
    const percent = (100 * work) / heater;
    // 卡诺的功，减去 1.60 开的液体冷回 1.40 开本来还能做的功 ∫(T − 1.40) ds（熵随温度按直线走）
    let unused = 0;
    for (let i = 0; i < steps; i++) unused += (((i + 0.5) / steps) * 0.2 * (284 - 132)) / steps;
    agree(percent, (100 * (284 * 1.6 * (0.2 / 1.6) - unused)) / (284 * 1.6), 'p4：和卡诺差的一份，正是带走没有用完的热', 1e-6);
    agree(unused, 15.2, 'p4：每千克没有用完的功', 1e-6);
    agree(heater - work, 13.3, 'p4：两头压强相等时的瓦数', 1e-3);
    check(kgPerSecond * 230 < heater * 0.52, 'p4：照平常加热配的 7.4 瓦只有一半');

    return {
      p1: { type: 'tuple', value: [speed, hours, hours] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [share * 100, longer] },
      p4: { type: 'tuple', value: [heater, percent] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
