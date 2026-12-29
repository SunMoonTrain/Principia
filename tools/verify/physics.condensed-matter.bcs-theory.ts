// 独立验算 physics.condensed-matter.bcs-theory 的 p1–p4（简单题、中等题）。
// 不套讲解的弱吸引公式，各题另走一条路：
// p1 对每一组「各偏 0、±0.004 K」逐一算指数，挑离得最远的；
// p2 超导体的一格当成 2×2 矩阵求最低的状态，普通金属的一格按来回搬动的平衡走到稳定；题面用的 3.53 由积分方程二分核一遍；
// p3 隧穿电流照态密度数值积分，从电流曲线上找它从 0 升起来的电压；
// p4 先由 Tc 反解吸引的强弱，再由能隙方程解 Δ，两项能量各自对 ε 逐格相加。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.bcs-theory.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check } from './physics.newtonian-mechanics._nm.ts';

const kB = 8.617e-2; // meV/K

/** 0 到 b 的积分，格子在 0 附近按 s 的尺度加密（x = s·sinh t）。 */
function integrate(f: (x: number) => number, b: number, s: number): number {
  const top = Math.asinh(b / s);
  const n = 4000;
  const h = top / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) * h;
    sum += f(s * Math.sinh(t)) * s * Math.cosh(t) * h;
  }
  return sum;
}

/** 给定吸引的强弱 g = N(0)V 和德拜能量 w，解绝对零度的 Δ。 */
function gapOf(g: number, w: number): number {
  const lg = bisect((u) => g * integrate((x) => 1 / Math.hypot(x, Math.exp(u)), w, Math.exp(u)) - 1, Math.log(w) - 40, Math.log(w) + 3);
  return Math.exp(lg);
}

/** 同一个方程在 Δ 趋于 0 时成立的温度，返回 kB·Tc。 */
function criticalOf(g: number, w: number): number {
  const lg = bisect((u) => g * integrate((x) => Math.tanh(x / (2 * Math.exp(u))) / x, w, Math.exp(u)) - 1, Math.log(w) - 40, Math.log(w) + 3);
  return Math.exp(lg);
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.bcs-theory',
  notes: {
    p1: '第 1、6 份得 0.457；照二分之一次方，第 3、4 份只该差 1.04 毫开；四个温度偏法逐一试，第 3、4 份的指数最多偏 3.87。当成和质量成反比算出的 2.1 毫开、只让一头偏的 1.9 都判错。',
    p2: '题面的八个数逐个重算都对。ε = 4Δ 处，甲（超导体）0.0149，乙（普通金属）0.00086。甲乙认反、照甲的尾巴每步减半估的 0.013、照乙的尾巴估的都判错。',
    p3: '从占据数的奇偶数出：光子最少拆出 2 个，隧穿最少添 1 个。从积分出来的电流曲线上找：铅对普通铝 1.35 mV 起，铅对超导铝 1.53 mV 起，铝对铝 0.359 mV 起。以为铝也付 2Δ 得 1.71、两个 Δ 相减得 1.17、铝对铝只付一份得 0.18 都判错。',
    p4: 'Tc = 1.18 K、德拜温度 428 K 反解出 N(0)V = 0.166；自己的那一项多了 11.0 份，吸引那一项省了 12.0 份。',
  },
  compute() {
    // ---------- p1 ----------
    const M = [198.0, 199.7, 200.6, 200.7, 202.0, 203.4];
    const T = [4.177, 4.161, 4.156, 4.15, 4.143, 4.126];
    const alpha = (i: number, j: number, a = 0, b = 0): number => -Math.log((T[j]! + b) / (T[i]! + a)) / Math.log(M[j]! / M[i]!);
    const worst = (i: number, j: number): number => {
      let w = 0;
      for (const a of [-0.004, 0, 0.004]) for (const b of [-0.004, 0, 0.004]) w = Math.max(w, Math.abs(alpha(i, j, a, b) - alpha(i, j)));
      return w;
    };
    // 指数取 1/2 时，由第 3 份的温度二分出第 4 份该是多少
    const t4 = bisect((x) => x * x * M[3]! - T[2]! * T[2]! * M[2]!, 4, 4.3);
    const p1 = [alpha(0, 5), 1000 * (T[2]! - t4), worst(2, 3)];
    check(Math.abs(alpha(2, 3) - 2.9) < 0.01, 'p1：第 3、4 份算出 2.9');

    const near = (x: number, a: number, rel: number): boolean => Math.abs(x - a) <= rel * Math.abs(a);
    check([0.46, 1.0, 3.9].every((x, i) => near(x, p1[i]!, 4e-2)), 'p1：照两位有效数字填，判对');
    check(!near(0.5, p1[0]!, 4e-2) && !near(2.1, p1[1]!, 4e-2) && !near(6, p1[1]!, 4e-2) && !near(1.9, p1[2]!, 4e-2) && !near(6.8, p1[2]!, 4e-2), 'p1：常见的错答案判错');
    check(worst(0, 5) < 0.075 && alpha(0, 5) + worst(0, 5) > 0.5, 'p1：第 1、6 份的误差范围里有 1/2');

    // ---------- p2 ----------
    const w = 30; // meV，德拜能量，量级对就行
    const weakG = 0.12;
    check(Math.abs((2 * gapOf(weakG, w)) / criticalOf(weakG, w) - 3.53) < 5e-3, 'p2：两倍的能隙是 3.53 倍 kB·Tc');
    /** 一格「空」「有」两个状态，能量 0 和 2x，互相搬的矩阵元 −1（以 Δ 为单位）；反复乘矩阵求最低的状态，返回「有」的机会。 */
    const paired = (x: number): number => {
      let a = 1;
      let b = 1;
      const top = 2 * x + 2;
      for (let i = 0; i < 4000; i++) {
        const na = top * a + b;
        const nb = (top - 2 * x) * b + a;
        const r = Math.hypot(na, nb);
        a = na / r;
        b = nb / r;
      }
      return b * b;
    };
    /** 没有成对的状态：坐上的速率正比于空着的机会乘 e^(−x/T)，离开的速率正比于坐着的机会，走到稳定。 */
    const heated = (x: number): number => {
      const up = Math.exp((-x * 3.53) / 2);
      let f = 0.5;
      for (let i = 0; i < 4000; i++) f += 0.3 * (up * (1 - f) - f);
      return f;
    };
    [[0.5, 0.276, 0.293], [1, 0.146, 0.146], [2, 0.053, 0.028], [3, 0.026, 0.005]].forEach(([x, a, b]) => {
      check(Math.abs(paired(x!) - a!) < 6e-4 && Math.abs(heated(x!) - b!) < 6e-4, `p2：题面 ε = ${x}Δ 一列对`);
    });
    const p2 = [paired(4), heated(4)];
    check([0.015, 0.00086].every((x, i) => Math.abs(x - p2[i]!) <= 1e-2 * p2[i]!), 'p2：照两位有效数字填，判对');
    check(![0.013, 0.016, 0.00086].some((x) => Math.abs(x - p2[0]!) <= 1e-2 * p2[0]!) && ![0.015, 0.001, 0.0009].some((x) => Math.abs(x - p2[1]!) <= 1e-2 * p2[1]!), 'p2：认反、照趋势估的判错');

    // ---------- p3 ----------
    const lead = 1.35;
    const dos = (x: number, d: number): number => (Math.abs(x) > d ? Math.abs(x) / Math.sqrt(x * x - d * d) : 0);
    /** 绝对零度的电流：左边占着的（−x）到右边空着的（V−x）。 */
    const flow = (V: number, left: number, right: number): number => {
      const n = 4000;
      let s = 0;
      for (let i = 0; i < n; i++) {
        const x = (V * (i + 0.5)) / n;
        s += (dos(x, left) * dos(V - x, right) * V) / n;
      }
      return s;
    };
    const onset = (left: number, right: number): number => {
      let V = 0;
      while (flow(V, left, right) === 0) V += 0.001;
      return V;
    };
    const first = onset(0, lead);
    check(Math.abs(first - 1.35) < 0.003, 'p3：铝普通时，电流在 Δ/e 处升起来');
    const alu = 0.359 / 2;
    check(Math.abs(3.53 * kB * 1.18 - 0.359) < 5e-4, 'p3：拆开铝的一对要 0.359 meV');
    const second = onset(alu, lead);
    check(Math.abs(second - lead - alu) < 3e-3, 'p3：铝也超导以后，在两个 Δ 之和处升起来');
    const third = onset(alu, alu);
    check(Math.abs(third - 2 * alu) < 3e-3, 'p3：两边都是铝时，在 2Δ 处升起来');
    // 落单的个数和铅里电子数的奇偶相同：从全部成对（偶数）出发，光子不添电子、至少拆一对，隧穿添一个电子
    const fewest = (added: number): number => [1, 2, 3, 4].find((n) => n % 2 === added % 2)!;
    const p3 = [fewest(0), fewest(1), lead + alu, 2 * alu];

    check([2, 1, 1.53, 0.359].every((x, i) => near(x, p3[i]!, 3e-3)), 'p3：照题面的位数填，判对');
    check(![1.35, 1.71, 1.17, 3.06].some((x) => near(x, p3[2]!, 3e-3)) && ![0.18, 0.718].some((x) => near(x, p3[3]!, 3e-3)), 'p3：常见的错答案判错');

    // ---------- p4 ----------
    const debye = kB * 428;
    const strength = bisect((x) => criticalOf(x, debye) - kB * 1.18, 0.1, 0.4);
    const d = gapOf(strength, debye);
    const E1 = (x: number): number => Math.hypot(x, d);
    // 每格两个电子；费米能量上下对称，所以各算一半再乘 2。没有成对时下面全满、上面全空
    const own = 2 * integrate((x) => 2 * x * 0.5 * (1 - x / E1(x)), debye, d);
    const pull = -strength * (2 * integrate((x) => d / (2 * E1(x)), debye, d)) ** 2;
    const saved = -(own + pull);
    check(saved > 0 && Math.abs(saved / (d * d / 2) - 1) < 2e-2, 'p4：净省下的能量约是 Δ²/2');
    // 题面说吸引算弱的：吸引很弱时读出 kB·Tc = c·w·e^(-1/g) 里的常数 c，得出弱吸引极限下的份数，再和上面逐格加出来的比
    const weak = 0.08;
    const c = (criticalOf(weak, debye) / debye) * Math.exp(1 / weak);
    const p4 = 2 * Math.log((c * 428) / 1.18) - 1;
    check(Math.abs(own / saved - p4) < 1e-3, 'p4：逐格相加和弱吸引的极限一致');
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 0.35;
    check(ok4(11) && ![12, -11, 5, 6, 1].some(ok4), 'p4：填 11 判对，漏减 1、正负号反、漏乘 2 都判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
