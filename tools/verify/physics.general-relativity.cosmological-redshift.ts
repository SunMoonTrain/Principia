// 独立验算 physics.general-relativity.cosmological-redshift 的 p1–p4（简单题、中等题）。
// 不套「1+z = 1/a」「p ∝ 1/a」这两条现成的结论：
// p1、p2 把相继两个波峰当两束光，由 ∫dt/a 逐个追到收到的时刻，间隔之比就是波长之比；
// p3 在 k = 0 的宇宙里数值算光走过的共动距离，扫描「大小固定的东西张多大的角」的最小值；
// p4 数值积分有质量粒子的测地线方程（u^t、u^χ 两个分量），由 u^t 读出速度。
// 单独运行：npx tsx tools/verify/physics.general-relativity.cosmological-redshift.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen } from './physics.newtonian-mechanics._nm.ts';

type Scale = (t: number) => number;

/** 辛普森积分。 */
function integrate(f: (x: number) => number, lo: number, hi: number, n = 2000): number {
  const h = (hi - lo) / n;
  let sum = f(lo) + f(hi);
  for (let i = 1; i < n; i++) sum += f(lo + i * h) * (i % 2 ? 4 : 2);
  return (sum * h) / 3;
}

/** f 在 [lo, hi] 上递增，二分求 f = target 的点。 */
function solve(f: (x: number) => number, target: number, lo: number, hi: number): number {
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * 两个波峰先后在 te、te + d 出发，走同样的共动距离，第一个在 to 到。
 * 第二个迟到多少：∫_{to}^{to+x} dt/a = ∫_{te}^{te+d} dt/a。返回 x/d。
 */
function stretch(a: Scale, te: number, to: number, d = 1e-6): number {
  const inv = (t: number): number => 1 / a(t);
  const target = integrate(inv, te, te + d, 20);
  const x = solve((s) => integrate(inv, to, to + s, 20), target, 0, 1e5 * d);
  return x / d;
}

/** 有质量的粒子（c = 1）在 a = t^{2/3}（今天 t = 1）里沿径向的测地线：返回 1+z 降到 target 时的 u^t。 */
function energyAt(p0: number, from: number, target: number): number {
  const hubble = (a: number): number => (2 / 3) * a ** -1.5;
  const start = -Math.log(from);
  const end = -Math.log(target);
  const n = 20000;
  const h = (end - start) / n;
  // du^t/dτ = −a·ȧ·(u^χ)²，du^χ/dτ = −2H·u^t·u^χ，dτ = d(ln a)/(H·u^t)
  const rhs = (la: number, [ut, ux]: number[]): number[] => {
    const a = Math.exp(la);
    const H = hubble(a);
    return [(-a * a * H * ux * ux) / (H * ut), -2 * ux];
  };
  let y = [Math.sqrt(1 + p0 * p0), p0 * from];
  for (let i = 0; i < n; i++) {
    const la = start + i * h;
    const add = (k: number[], s: number): number[] => y.map((v, j) => v + s * k[j]);
    const k1 = rhs(la, y);
    const k2 = rhs(la + h / 2, add(k1, h / 2));
    const k3 = rhs(la + h / 2, add(k2, h / 2));
    const k4 = rhs(la + h, add(k3, h));
    y = y.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  // 归一化 (u^t)² − a²(u^χ)² = 1 应当一路保持；u^t 太接近 1，用 a·u^χ 算更准
  const local = Math.exp(end) * y[1];
  agree(y[0], Math.sqrt(1 + local * local), 'p4 归一化', 1e-9);
  return y[0] - 1 > 1e-3 ? y[0] : Math.sqrt(1 + local * local);
}

const speed = (ut: number): number => Math.sqrt((ut - 1) * (ut + 1)) / ut;

export const verification: Verification = {
  lesson: 'physics.general-relativity.cosmological-redshift',
  notes: {
    p1: 'a = t^{2/3}、e^{0.7(t−1)} 两种宇宙各追两个波峰，反解出「0.1216 微米到这里正好是 1.7 微米」的发光时刻，读那时的 a；两种膨胀给同一个 z。',
    p2: 'A、C、D、E 用两个波峰的间隔算，a 取 t^{2/3}、e^{0.7(t−1)}、sinh^{2/3} 三种。B 用 a = t^{2/3} 与 a = t²（都从 1/3 涨到 1，收到的时刻都取 1）：红移一样、路上的时间不一样。E 由共动距离相等反解对方收我们的光时它是何时发的。',
    p3: '光的共动距离数值积分，张角 ∝ 1/(aχ)，先每 0.001 扫 z 到 50，再在最小处附近用三分法；极小点只定到约 1e-7。',
    p4: '数值积分测地线方程，步长减半结果到 1e-9 不变。（2）与非相对论式 pc²/(mc²) 差 0.006%，不影响三位有效数字。',
  },
  compute() {
    const now = 1;
    const sinhNorm = Math.sinh(1.2) ** (2 / 3);
    const universes: Scale[] = [(t) => t ** (2 / 3), (t) => Math.exp(0.7 * (t - 1)), (t) => Math.sinh(1.2 * t) ** (2 / 3) / sinhNorm];

    // p1：e^{0.7(t−1)} 的发光时刻可以是负的，不碍事
    const factors = universes.slice(0, 2).map((a, i) => {
      const lo = i === 0 ? 1e-3 : -20;
      const te = solve((t) => -stretch(a, t, now, 1e-8), -1.7 / 0.1216, lo, now);
      return 1 / a(te) - 1;
    });
    agree(factors[0], factors[1], 'p1 两种宇宙', 1e-5);
    agree(factors[0], 1.7 / 0.1216 - 1, 'p1 和直接相除', 1e-5);

    // p2
    // 指数膨胀没有起点，发光时刻可以是负的
    const earliest = (a: Scale): number => (a === universes[1] ? -20 : 1e-3);
    const when = (a: Scale, z: number): number => solve((t) => -stretch(a, t, now), -(1 + z), earliest(a), now);
    const A = universes.every((a) => Math.abs(a(when(a, 2)) / a(when(a, 1)) - 0.5) < 1e-3);
    const slowFast: Scale[] = [(t) => t ** (2 / 3), (t) => t ** 2];
    const starts = slowFast.map((a) => solve(a, 1 / 3, 1e-6, now));
    const reds = slowFast.map((a, i) => stretch(a, starts[i], now));
    const B = Math.abs(reds[0] - reds[1]) < 1e-3 && Math.abs(starts[0] - starts[1]) > 0.1;
    const C = universes.every((a) => Math.abs(10 * stretch(a, when(a, 1.5), now) - 25) < 1e-2);
    const D = universes.every((a) => {
      const s = stretch(a, when(a, 3), now);
      return Math.abs(0.6 * s - 0.4 * s - 0.2) < 1e-2;
    });
    const E = universes.every((a) => {
      const inv = (t: number): number => 1 / a(t);
      const chi = integrate(inv, when(a, 1), now);
      const sent = solve((t) => -integrate(inv, t, now), -chi, earliest(a), now);
      return Math.abs(stretch(a, sent, now) - 2) < 1e-3;
    });

    // p3
    const a = universes[0];
    const angle = (z: number): number => {
      const te = (1 + z) ** -1.5;
      // 令 t = s³，免得 t 很小时被积函数太陡
      const chi = integrate((s) => (3 * s * s) / a(s ** 3), Math.cbrt(te), 1, 400);
      return 1 / (a(te) * chi);
    };
    let best = 0.01;
    for (let z = 0.01; z < 50; z += 0.001) if (angle(z) < angle(best)) best = z;
    let lo = best - 0.01;
    let hi = best + 0.01;
    for (let i = 0; i < 60; i++) {
      const m1 = lo + (hi - lo) / 3;
      const m2 = hi - (hi - lo) / 3;
      if (angle(m1) < angle(m2)) hi = m2;
      else lo = m1;
    }

    // p4（能量以 mc² 为单位，速度以 c 为单位）
    const p0 = 0.58 / 0.05;
    const onePlusZ = Math.exp(solve((l) => speed(energyAt(p0, 1090, Math.exp(l))), 0.6, 0, Math.log(1000)));
    const today = 2.998e5 * speed(energyAt(p0, 1090, 1));

    return {
      p1: { type: 'number', value: 1.7 / 0.1216 - 1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'number', value: (lo + hi) / 2 },
      p4: { type: 'tuple', value: [onePlusZ, today] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
