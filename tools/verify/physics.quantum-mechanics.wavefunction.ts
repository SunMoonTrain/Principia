// 独立验算 physics.quantum-mechanics.wavefunction 的 p1–p4（简单题、中等题）。
// 波函数一律当成一对实数（实部、虚部）直接算，不用讲解里的干涉项公式和积分的原函数：
// p1 用辛普森法算 ∫|φ|²dx，再二分出使总概率为 1 的 C；p2 拿具体的波函数在具体的区间上数值积分，逐条核对；
// p3 在两路的振幅上二分（先由「最亮加最暗」定平方和，再让扫出来的最亮、最暗对上），最后拿整数枚举核对解唯一；
// p4 用辛普森法算两个积分之比，再按密度抽样模拟核对。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.wavefunction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Wave = (x: number) => C;

const abs2 = ([re, im]: C) => re * re + im * im;
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const expi = (t: number): C => [Math.cos(t), Math.sin(t)];
const real = (t: number): C => [t, 0];

/** 辛普森法，n 取偶数。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 4000): number {
  const step = (b - a) / n;
  let sum = f(a) + f(b);
  for (let i = 1; i < n; i++) sum += (i % 2 === 1 ? 4 : 2) * f(a + i * step);
  return (sum * step) / 3;
}

/** 落在 [a, b] 里的概率：先把 psi 在 [-R, R] 上归一化，再积分。 */
const R = 40;
const total = (psi: Wave) => simpson((x) => abs2(psi(x)), -R, R, 16000);
const probability = (psi: Wave, a: number, b: number) => simpson((x) => abs2(psi(x)), a, b) / total(psi);

/** 可以重复的伪随机数（mulberry32）。 */
function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.wavefunction',
  notes: {
    p1: '把 ψ 当成实部 C、虚部 Cx/b，辛普森法算 0 到 3 nm 上的总概率，在 C 上二分到总概率为 1，得 0.500 nm^{-1/2}。漏掉虚部得 0.577，把 (1 + ix/b)² 直接积分再取模得 0.527 左右，都在容差以外。',
    p2: '用的例子是三个归一化的波函数：以 0 为中心的高斯函数、以 1 为中心的高斯函数、高斯函数乘 e^{0.7ix}，在三个区间上数值积分。A 归一化后 2ψ 的概率不变（错）；B 乘 e^{ikx}，k 取 0.3、2、-5，概率都不变（对）；C 两个高斯函数之和乘 1/√2，总积分是 1 + e^{-1/4} = 1.78，不是 1，ψ₂ = ψ₁ 时是 2，只在 ψ₁*ψ₂ 的积分实部恰好是 0 时才是 1（错）；D 取几个不为零的复数，|1+1|² 和 |1+i|² 之比都是 2（对）；E 高斯函数和它乘 e^{0.7ix}，|ψ|² 处处相同，|∫ψ₁*ψ₂dx| 却只有 0.885，不是相差一个常数相位（错）。',
    p3: '两路的振幅 u > v ≥ 0：在相对相位上扫出最亮、最暗；u² + v² = (324 + 4)/2 = 164，在 v 上二分让最亮等于 324，得 u² = 100、v² = 64；再枚举 u²、v² 为 1–400 的整数，只有这一组让最亮 324、最暗 4。',
    p4: '令 u = x/b，辛普森法算 (1 - u²)² 在 [-1/2, 1/2] 和 [-1, 1] 上的积分之比，得 203/256 = 0.79297；再按这个密度抽 40 万个点核对（相差在 0.003 以内）。常见错答：均匀分布 0.5，忘记平方 0.6875，把密度当成 ψ 再平方一次约 0.90，都在容差以外。',
  },
  compute() {
    // ---------- p1（nm^{-1/2}）----------
    const b1 = 3;
    const probTotal = (c: number) => simpson((x) => abs2([c, (c * x) / b1]), 0, b1);
    const p1 = bisect((c) => probTotal(c) - 1, 0, 5);

    // ---------- p2 ----------
    const g0: Wave = (x) => real(Math.PI ** -0.25 * Math.exp(-(x * x) / 2));
    const g1: Wave = (x) => real(Math.PI ** -0.25 * Math.exp(-((x - 1) ** 2) / 2));
    const twist = (psi: Wave, k: number): Wave => (x) => mul(psi(x), expi(k * x));
    const gk = twist(g0, 0.7);
    for (const psi of [g0, g1, gk]) agree(total(psi), 1, 'p2 的例子是归一化的', 1e-10);
    const intervals: readonly (readonly [number, number])[] = [[-1, 0.3], [0, 2], [0.5, 0.9]];
    const samePositions = (u: Wave, v: Wave) => intervals.every(([a, b]) => Math.abs(probability(u, a, b) - probability(v, a, b)) < 1e-10);
    // A：2ψ 描述的粒子，概率变成 4 倍？（概率按归一化以后的波函数算）
    const optA = intervals.every(([a, b]) => Math.abs(probability((x) => mul(real(2), g0(x)), a, b) / probability(g0, a, b) - 4) < 1e-6);
    // B：乘 e^{ikx}，落在任何区间里的概率都不变？
    const optB = [0.3, 2, -5].every((k) => [g0, g1, gk].every((psi) => samePositions(psi, twist(psi, k))));
    // C：两个归一化的波函数之和乘 1/√2，仍归一化？
    const halfSum = (u: Wave, v: Wave): Wave => (x) => mul(real(Math.SQRT1_2), add(u(x), v(x)));
    const sumTotal = total(halfSum(g0, g1));
    check(Math.abs(sumTotal - 1 - Math.exp(-0.25)) < 1e-9, 'C：总积分是 1 + e^{-1/4}');
    agree(total(halfSum(g0, g0)), 2, 'C：ψ₂ = ψ₁ 时总积分是 2', 1e-10);
    const optC = Math.abs(sumTotal - 1) < 1e-6;
    // D：ψ₁ = ψ₂ ≠ 0 时，|ψ₁+ψ₂|² 是 |ψ₁+iψ₂|² 的 2 倍？
    const values: readonly C[] = [[1, 0], [0.3, -2], [-1.5, 0.4]];
    const optD = values.every((z) => Math.abs(abs2(add(z, z)) / abs2(add(z, mul([0, 1], z))) - 2) < 1e-12);
    // E：|ψ₁|² = |ψ₂|² 处处成立，就是同一个状态？同一个状态要求 ψ₂ = e^{iα}ψ₁，这时 |∫ψ₁*ψ₂dx| = 1；
    // （不能拿「各加上同一个函数以后概率不同」来判：乘常数相位再相加，条纹也会挪）
    check(samePositions(g0, gk), 'E：两者的位置概率一样');
    const overlap = (u: Wave, v: Wave) => {
      const part = (i: 0 | 1) => simpson((x) => mul([u(x)[0], -u(x)[1]], v(x))[i], -R, R, 16000);
      return Math.hypot(part(0), part(1));
    };
    agree(overlap(g0, (x) => mul(expi(1.1), g0(x))), 1, 'E：乘常数相位时重叠的模是 1', 1e-10);
    check(Math.abs(overlap(g0, gk) - Math.exp(-0.49 / 4)) < 1e-9, 'E：乘 e^{0.7ix} 时重叠的模约 0.885');
    const optE = Math.abs(overlap(g0, gk) - 1) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const extremes = (u: number, v: number): [number, number] => {
      let hi = -Infinity;
      let lo = Infinity;
      for (let i = 0; i < 3600; i++) {
        const w = abs2(add([u, 0], mul([v, 0], expi((2 * Math.PI * i) / 3600))));
        hi = Math.max(hi, w);
        lo = Math.min(lo, w);
      }
      return [hi, lo];
    };
    const sumSquares = (324 + 4) / 2; // 干涉项在最亮、最暗处一正一负，大小相同
    const v3 = bisect((v) => extremes(Math.sqrt(sumSquares - v * v), v)[0] - 324, 0, Math.sqrt(sumSquares / 2));
    const u3 = Math.sqrt(sumSquares - v3 * v3);
    agree(extremes(u3, v3)[1], 4, 'p3 最暗处', 1e-6);
    let solutions = 0;
    for (let i = 1; i <= 400; i++) {
      for (let j = 1; j <= i; j++) {
        // 二者的最亮、最暗：(√i ± √j)²
        if (Math.abs((Math.sqrt(i) + Math.sqrt(j)) ** 2 - 324) < 1e-6 && Math.abs((Math.sqrt(i) - Math.sqrt(j)) ** 2 - 4) < 1e-6) solutions++;
      }
    }
    check(solutions === 1, 'p3 整数解只有一组');
    const p3: [number, number] = [Math.round(u3 * u3), Math.round(v3 * v3)];
    check(Math.abs(u3 * u3 - p3[0]) < 1e-6 && Math.abs(v3 * v3 - p3[1]) < 1e-6, 'p3 二分出来的就是整数');

    // ---------- p4 ----------
    const density = (u: number) => (1 - u * u) ** 2;
    const p4 = simpson(density, -0.5, 0.5) / simpson(density, -1, 1);
    const next = random(20261222);
    let inside = 0;
    let middle = 0;
    while (inside < 400000) {
      const u = 2 * next() - 1;
      if (next() >= density(u)) continue;
      inside++;
      if (Math.abs(u) <= 0.5) middle++;
    }
    check(Math.abs(middle / inside - p4) < 0.003, 'p4 抽样模拟');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
