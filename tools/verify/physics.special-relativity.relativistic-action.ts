// 独立验算 physics.special-relativity.relativistic-action 的 p1–p4（简单题、中等题）。
// 拉格朗日量另由作用量的定义算：L dt = −mc² dτ，dτ/dt 取光钟读数比（clockRate）；动量用数值求导 ∂L/∂u，
// 能量用 E = up − L。都和闭式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.relativistic-action.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate } from './physics.special-relativity._relativity.ts';

/** c = m = 1：L(u) = −dτ/dt，dτ/dt 由光钟给出。 */
const L = (u: number): number => -clockRate(u, 1);
/** 中心差分再做一次理查森外推。 */
const dL = (u: number): number => {
  const d = (h: number): number => (L(u + h) - L(u - h)) / (2 * h);
  return (4 * d(5e-4) - d(1e-3)) / 3;
};

export const verification: Verification = {
  lesson: 'physics.special-relativity.relativistic-action',
  notes: {
    p1: '对一串越来越接近 c 的速率，各对飞行时间 T 二分，使两艘船的作用量相等（L 由光钟给出）：T 随速率递减，总大于 2，趋于 2；和 10(1 − √(1 − 0.6²)) 核对。另核对解答里的 5 年、2.33 年、3.6 年。',
    p2: 'A：数值求导，u = 0.01 时去掉根号的动量是原来的 2 倍（反例）；B：动量随速度严格递增，动量不变则速度不变；C：同一段世界线在静止系和 0.6c 的惯性系里各算一次（历时由光钟定），不相等；D：恒力一直推，由动量反解速度，超过 c（反例）；E：u = 0 时 u∂L̃/∂u − L̃ = 1（反例）。',
    p3: '两种拉格朗日量都用数值求导得动量，量到的 u 和 p/e 不变，e/m 之比就是两个动量之比的倒数；和 1.767(1 − 0.687²)^(1/6) 核对。',
    p4: '在 S 里逐个数波峰：对波峰速度 V 二分，使一段时间里经过电子的波峰数等于光钟走的下数；和 E/p（数值求导的 ∂L/∂u、up − L）、c²/u 核对。',
  },
  compute() {
    // p1
    const flying = (u: number): number => bisect((t) => L(u) * t + L(0) * (10 - t) - L(0.6) * 10, 0, 10.5);
    const speeds = [0.61, 0.7, 0.8, 0.9, 0.99, 0.999, 1 - 1e-6, 1 - 1e-9, 1 - 1e-12];
    const times = speeds.map(flying);
    check(times.every((t, i) => t > 2 && (i === 0 || t < times[i - 1])), 'p1：T 递减，总大于 2');
    check(Math.abs(flying(0.8) - 5) < 1e-6 && Math.abs(flying(0.99) - 2.33) < 0.005, 'p1 解答：5 年、2.33 年');
    check(Math.abs((10 * 0.6 ** 2) / 1 - 3.6) < 1e-9, 'p1 解答：牛顿 3.6 年');
    const p1 = agree(times[times.length - 1], 10 * (1 - Math.sqrt(1 - 0.6 ** 2)), 'p1', 1e-5);

    // p2：去掉根号的 L̃ = −(1 − u²)
    const Lt = (u: number): number => -(1 - u * u);
    const dLt = (u: number): number => (Lt(u + 1e-4) - Lt(u - 1e-4)) / 2e-4;
    const A2 = Math.abs(dLt(0.01) / dL(0.01) - 1) < 0.1;
    const us = Array.from({ length: 99 }, (_, i) => (i + 1) / 100);
    const B2 = us.slice(1).every((u, i) => dLt(u) > dLt(us[i]));
    // 固有时为 1 的一段：静止系历时 1；另一个惯性系里历时 1 ÷ 光钟读数比
    const C2 = Math.abs(Lt(0) * 1 - Lt(0.6) / clockRate(0.6, 1)) > 1e-6;
    check(Math.abs(L(0) - L(0.6) / clockRate(0.6, 1)) < 1e-9, 'p2 C：带根号的两次相等');
    const uAfter = bisect((u) => dLt(u) - 5, 0, 10); // 恒力推到动量为 5mc
    const D2 = uAfter < 1;
    const E2 = Math.abs(0 * dLt(0) - Lt(0)) < 1e-9;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const LB = (u: number): number => -0.75 * Math.cbrt((1 - u * u) ** 2);
    const dLB = (u: number): number => {
      const d = (h: number): number => (LB(u + h) - LB(u - h)) / (2 * h);
      return (4 * d(5e-4) - d(1e-3)) / 3;
    };
    const own = (em: number, u: number): number => em * (dLB(u) / dL(u));
    check(Math.abs(own(1.752, 0.3173) - 1.721) < 0.0005, 'p3 解答：慢的那一批 1.721');
    const p3 = agree(own(1.767, 0.687), 1.767 * (1 - 0.687 ** 2) ** (1 / 6), 'p3', 1e-7);

    // p4：ν₀ = 1。波在 (t, x) 的相位（以周为单位）是 ν(t − x/V)，电子在 x = ut。
    // 题面说波峰从后面赶过电子，所以 V > u，二分从 0.7 开始。电子赶过波峰的那个根 V = 0.6/1.64 ≈ 0.366 不合题面。
    const u4 = 0.6;
    const nu = u4 * dL(u4) - L(u4); // E/h
    const T = 1000;
    const V = bisect((w) => nu * (T - (u4 * T) / w) - T * clockRate(u4, 1), 0.7, 50);
    agree(V, nu / dL(u4), 'p4：E/p', 1e-7);
    const p4 = agree(V, 1 / u4, 'p4：c²/u', 1e-7);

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
