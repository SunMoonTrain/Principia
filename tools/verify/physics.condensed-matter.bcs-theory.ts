// 独立验算 physics.condensed-matter.bcs-theory 的 p1–p4（简单题、中等题）。
// 不套讲解的弱吸引公式，各题另走一条路：
// p1 对每一组「各偏 0、±0.004 K」逐一算指数，挑离得最远的；
// p2 能隙、转变温度都由积分方程二分解出来，不用 sinh、1.134 这些现成的结果；电流、一对的大小、占据数逐个数值算；
// p3 隧穿电流照态密度数值积分，从电流曲线上找它从 0 升起来的电压；
// p4 先由 Tc 反解吸引的强弱，再由能隙方程解 Δ，两项能量各自对 ε 逐格相加。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.bcs-theory.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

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

/** 一对电子的大小（方均根），以 ħv/(1 meV) 为单位。 */
function pairSize(gap: number, w: number): number {
  const F = (x: number): number => 1 / (2 * Math.hypot(x, gap));
  const h = gap * 1e-4;
  const top = integrate((x) => ((F(x + h) - F(x - h)) / (2 * h)) ** 2, w, gap);
  return Math.sqrt(top / integrate((x) => F(x) ** 2, w, gap));
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.bcs-theory',
  notes: {
    p1: '第 1、6 份得 0.457，最多偏 0.072；第 3、4 份得 2.90，最多偏 3.87。只让一头偏的 0.036、1.9 都判错；拿 3.9 减 2.9 的 1.0 也判错。',
    p2: 'N(0)V 由 0.30 到 0.15，Tc 变成原来的约 1/28；全体电子的动量一起挪，电流正比于全部电子数；M 变大，Δ 变小，一对变大；落单的只能两个两个出现，至少 2Δ；绝对零度的占据和 Tc 时没有成对的占据处处相差不到 0.03。',
    p3: '从积分出来的电流曲线上找：铝普通时 1.35 mV 起，铝超导以后 1.52 mV 起。以为拆一对只要 1.35、倍数 2.18、1.35 不动、两个 Δ 相减得 1.18 都判错。',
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
    const p1 = [alpha(0, 5), worst(0, 5), worst(2, 3)];
    check(Math.abs(alpha(2, 3) - 2.9) < 0.01, 'p1：第 3、4 份算出 2.9');

    const near = (x: number, a: number, rel: number): boolean => Math.abs(x - a) <= rel * Math.abs(a);
    check([0.46, 0.072, 3.9].every((x, i) => near(x, p1[i]!, 1.6e-2)), 'p1：照两位有效数字填，判对');
    check(!near(0.036, p1[1]!, 1.6e-2) && !near(1.9, p1[2]!, 1.6e-2) && !near(0.07, p1[1]!, 1.6e-2), 'p1：只让一头偏的判错');

    // ---------- p2 ----------
    const w = 30; // meV，德拜能量，量级对就行
    const A = criticalOf(0.15, w) / criticalOf(0.3, w) < 1 / 20;
    // 每一对的总动量都挪到 ħq：电流 ∝ Σ v_k²(k + q/2)。在动量空间的格子里数，以 kF 为单位
    const q = 0.01;
    let current = 0;
    let count = 0;
    const N = 60;
    for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) for (let l = -N; l < N; l++) {
      const k = [i, j, l].map((n) => ((n + 0.5) * 1.6) / N);
      const e = k[0]! ** 2 + k[1]! ** 2 + k[2]! ** 2 - 1;
      const v2 = 0.5 * (1 - e / Math.hypot(e, 0.02));
      current += v2 * (k[0]! + q / 2);
      count += v2;
    }
    const share = current / (count * (q / 2)); // 占全部电子的几分之几
    check(Math.abs(share - 1) < 1e-6, 'p2：带电流的是全部电子');
    const B = share < 1e-3;
    const size = (m: number): number => pairSize(gapOf(0.3, w / Math.sqrt(m)), w / Math.sqrt(m));
    const C = size(1.03) > size(1);
    // 从全部成对出发，多出来的落单电子总是偶数个，每个至少 Δ
    const D = [2, 4].some((n) => n <= 1.5);
    // 占据数：绝对零度成对的，和没有成对、温度是 Tc 的
    const g = 0.2;
    const gap = gapOf(g, w);
    const t = criticalOf(g, w);
    let far = 0;
    for (let x = -20; x <= 20; x += 0.01) {
      const paired = 0.5 * (1 - (x * t) / Math.hypot(x * t, gap));
      far = Math.max(far, Math.abs(paired - 1 / (Math.exp(x) + 1)));
    }
    check(far < 0.03, 'p2：两种占据处处相差不到 0.03');
    const E = far < 0.05;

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
    const second = onset(0.17, lead);
    check(Math.abs(second - 1.52) < 0.003, 'p3：铝也超导以后，在两个 Δ 之和处升起来');
    const p3 = [2 * lead, (2 * lead) / (kB * 7.19), lead + 0.17];

    check([2.7, 4.36, 1.52].every((x, i) => near(x, p3[i]!, 3e-3)), 'p3：照三位有效数字填，判对');
    check(!near(1.35, p3[0]!, 3e-3) && !near(2.18, p3[1]!, 3e-3) && !near(1.35, p3[2]!, 3e-3) && !near(1.18, p3[2]!, 3e-3) && !near(3.04, p3[2]!, 3e-3), 'p3：常见的错答案判错');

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
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
