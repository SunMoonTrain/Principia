// 独立验算 physics.quantum-mechanics.wkb-approximation 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：指数、相位都由势能曲线直接做数值积分，转折点用二分找；
// 第 2 题的判断拿薛定谔方程的数值解来对（穿过缓垒的 T、x⁴ 谷的能级和波函数、球形阱的能级、
// 阱加宽以后漏得多快）。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.wkb-approximation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** ∫ g(x) dx，两头像 √ 那样收到 0（或像 1/√ 那样发散）也行：令 x = 中点 + 半宽·sin θ，取中点法。 */
function arc(g: (x: number) => number, a: number, b: number, n = 4000): number {
  const [c, h] = [(a + b) / 2, (b - a) / 2];
  let s = 0;
  for (let i = 0; i < n; i++) {
    const t = -Math.PI / 2 + ((i + 0.5) * Math.PI) / n;
    s += g(c + h * Math.sin(t)) * h * Math.cos(t);
  }
  return (s * Math.PI) / n;
}

/** ψ″ = c(x)ψ，从 (y0, d0) 出发，四阶龙格-库塔走到 b。 */
function shoot(c: (x: number) => number, a: number, b: number, y0: number, d0: number, n: number) {
  const h = (b - a) / n;
  let [y, d] = [y0, d0];
  let nodes = 0;
  for (let i = 0; i < n; i++) {
    const x = a + i * h;
    const [c0, c1, c2] = [c(x), c(x + h / 2), c(x + h)];
    const k1 = d;
    const l1 = c0 * y;
    const k2 = d + (h / 2) * l1;
    const l2 = c1 * (y + (h / 2) * k1);
    const k3 = d + (h / 2) * l2;
    const l3 = c1 * (y + (h / 2) * k2);
    const k4 = d + h * l3;
    const l4 = c2 * (y + h * k3);
    const next = y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    d += (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4);
    if (next * y < 0) nodes++;
    y = next;
  }
  return { y, d, nodes };
}

/** 一道光滑的垒（两边的势能是 0），取 ħ = 1：右边远处写死 e^{ikx}，倒着传回左边，得准确的 T。 */
function transmission(V: (x: number) => number, m: number, E: number, L: number): number {
  const k = Math.sqrt(2 * m * E);
  const c = (x: number) => 2 * m * (V(-x) - E); // 换成 −x，好从左往右走
  const re = shoot(c, -L, L, 1, 0, 20000);
  const im = shoot(c, -L, L, 0, -k, 20000);
  // ψ = A + B，ψ′（对 x）= ik(A − B)，对 −x 求的导数差一个负号
  const A2 = ((re.y - im.d / k) ** 2 + (im.y + re.d / k) ** 2) / 4;
  return 1 / A2;
}

/** 右半边 x > 0 的能级，ħ = m = 1。parity：'even'、'odd' 是对称的谷里的偶、奇函数。 */
function level(V: (x: number) => number, n: number, lo: number, hi: number, X: number): number {
  const even = n % 2 === 0;
  const f = (E: number) => {
    const s = shoot((x) => 2 * (V(x) - E), 0, X, even ? 1 : 0, even ? 0 : 1, 6000);
    return s.nodes > (n - (even ? 0 : 1)) / 2 ? 1 : -1;
  };
  return bisectN(f, lo, hi, 50);
}

/**
 * 关在 x = 0 的墙和一道垒之间的粒子漏得多快，ħ = m = 1，垒外远处势能是 0。
 * 墙上 ψ = 0，走到远处 X，取出往左走的那一列波的振幅 B(E)。只有出去的波，就是 B = 0，它的根是 E − iΓ/2。
 * 根离实轴极近，在实的能量上用割线外推，寿命是 1/Γ。
 */
function leak(V: (x: number) => number, guess: number, X: number): { E: number; life: number } {
  const n = Math.round(X * 150);
  const B = (E: number): [number, number] => {
    const k = Math.sqrt(2 * E);
    const s = shoot((x) => 2 * (V(x) - E), 0, X, 0, 1, n);
    const [c, q, u, v] = [Math.cos(k * X), Math.sin(k * X), s.y, s.d / k];
    return [u * c - v * q, u * q + v * c]; // (ψ + iψ′/k)·e^{ikX}
  };
  // 先粗扫出 |B| 最小的地方，再迭代
  let E = guess;
  let best = Infinity;
  for (let i = 0; i <= 400; i++) {
    const e = guess + (i / 200 - 1) * 0.05;
    const size = Math.hypot(...B(e));
    if (size < best) [best, E] = [size, e];
  }
  let half = 0;
  for (let i = 0; i < 12; i++) {
    const h = 1e-6;
    const [b, p, m] = [B(E), B(E + h), B(E - h)];
    const [dr, di] = [(p[0] - m[0]) / (2 * h), (p[1] - m[1]) / (2 * h)];
    const size = dr * dr + di * di;
    E -= (b[0] * dr + b[1] * di) / size;
    half = Math.abs((b[1] * dr - b[0] * di) / size);
  }
  return { E, life: 1 / (2 * half) };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.wkb-approximation',
  notes: {
    p1: '数值积分 ∫√(2m(V − E))dx 得 2γ = 10.134（质子）、14.332（氘核）。常见的错：指数漏了 2 得 630 和 8.2，指数按质量而不是按根号变得 2.5×10⁴，都在容差以外。',
    p2: 'A 拿高斯形、双曲正割平方形两道缓垒积分薛定谔方程，T = 10⁻⁶ 的换成 4 倍质量后 log₁₀T 都在 −12 附近（对）；B x⁴ 谷 n = 20，WKB 的 ψ 在转折点附近冲到无穷大（错）；C 同一个谷，准确的级差和经典频率差不到 0.1%（对）；D 球心 u = 0 也是硬墙，准确的 kR = (n + 1)π（错）；E 平底阱加高斯形的缓垒，解出往左的波消失的复能量 E − iΓ/2，阱加宽 8 个半波长，能量不变，来回一趟的时间和寿命都变为约 2.03 倍（错）。',
    p3: '数值积分相位、二分能级，得 863.3；和 V₀、r₀、μ 的取法无关（试了三组）。常见的错：用 n + ½ 得 825，用 n + 1 得 892，题目当成问相邻两级得 300，都在容差以外。',
    p4: '两点定直线，得 −0.799。把 Q 本身当横轴得 −0.52，用 log₁₀Q 得 −0.71，都在容差以外。',
  },
  compute() {
    // ---------- p1：长度取 1/√(m_p) 的单位无关紧要，能量用 eV，ħ = 1，ω = 0.124 ----------
    const w = 0.124;
    const twoGamma = (m: number) => {
      const U = (x: number) => 0.2 - 0.5 * w * w * x * x; // V − E（质子的质量当 1）
      const end = bisectN(U, 0, 100);
      return 2 * arc((x) => Math.sqrt(Math.max(0, 2 * m * U(x))), -end, end);
    };
    const [gp, gd] = [twoGamma(1), twoGamma(2)];
    const p1 = [Math.exp(-gp) * 1e5, Math.exp(gd - gp)];

    // ---------- p2 ----------
    const shapes: [(x: number) => number, number][] = [
      [(x) => Math.exp(-x * x), 5],
      [(x) => 1 / Math.cosh(x) ** 2, 12],
    ];
    const optA = shapes.every(([V, L]) => {
      const m = bisectN((q) => Math.log10(transmission(V, q, 0.5, L)) + 6, 5, 400, 40);
      const lg = Math.log10(transmission(V, 4 * m, 0.5, L));
      return Math.abs(lg + 12) < 0.3;
    });
    const V4 = (x: number) => x ** 4;
    const n = 20;
    const [e19, e20] = [level(V4, n - 1, 20, 200, 6), level(V4, n, 20, 200, 6)] as [number, number];
    const a = e20 ** 0.25;
    // 在转折点上准确的 ψ 是有限的；WKB 的 1/√p 比中央的大多少倍
    const blow = Math.sqrt(Math.sqrt(e20 / (e20 - V4(a * (1 - 1e-12)))));
    const optB = blow < 10;
    const period = (E: number) => 2 * arc((x) => 1 / Math.sqrt(2 * (E - V4(x))), -(E ** 0.25), E ** 0.25);
    const optC = Math.abs(((e20 - e19) / (2 * Math.PI)) * period((e19 + e20) / 2) - 1) < 1e-2;
    // 球形阱 l = 0：u″ = −k²u，u(0) = 0（球心处 R 有限），数出 u(1) = 0 的 k
    const ks = [0, 1, 2].map((j) => bisectN((k) => (shoot(() => -k * k, 0, 1, 0, 1, 2000).nodes > j ? 1 : -1), 0.5, 20, 45));
    const optD = ks.every((k, j) => Math.abs(k / Math.PI - (j + 0.75)) < 1e-3);
    // 平底阱（x = 0 是无限高的墙）加一道高斯形的缓垒，垒顶在 c。阱加宽整数个半波长，共振的能量不变。
    const bump = (c: number) => (x: number) => 1.6 * Math.exp(-(((x - c) / 4) ** 2));
    const narrow = leak(bump(26), 0.5, 26 + 28);
    const k = Math.sqrt(2 * narrow.E);
    const lap = (E: number, c: number) => {
      const end = bisectN((x) => bump(c)(x) - E, 0, c);
      return 2 * arc((x) => 1 / Math.sqrt(2 * (E - bump(c)(x))), 0, end, 20000);
    };
    // 来回一趟的时间要加倍：多出来的平底宽 L，多花 2L/k
    const L = (Math.round((lap(narrow.E, 26) * k * k) / (2 * Math.PI)) * Math.PI) / k;
    const wide = leak(bump(26 + L), narrow.E, 26 + L + 28);
    const [lapRatio, lifeRatio] = [lap(wide.E, 26 + L) / lap(narrow.E, 26), wide.life / narrow.life];
    check(Math.abs(wide.E - narrow.E) < 1e-3 && Math.abs(lapRatio - 2) < 0.05, 'p2 E：能量不变，来回一趟的时间约加倍');
    // 顺带核对 τ ≈ τ₀/T，T 由单独一道垒的数值解给出
    check(Math.abs((narrow.life * transmission(bump(0), 1, narrow.E, 28)) / lap(narrow.E, 26) - 1) < 0.05, 'p2 E：寿命约是来回一趟的时间除以 T');
    const optE = Math.abs(lifeRatio - 1) < 0.1;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const answers = [
      [1, 1, 1],
      [0.7, 2, 5],
      [2, 0.3, 0.4],
    ].map(([V0, r0, mu]) => {
      const V = (r: number) => V0! * Math.log(r / r0!);
      const phase = (E: number) => {
        const end = bisectN((r) => V(r) - E, 1e-12, r0! * Math.exp(E / V0! + 1));
        return arc((r) => Math.sqrt(Math.max(0, 2 * mu! * (E - V(r)))), 0, end, 20000) / Math.PI;
      };
      const [e0, e1, e2] = [0, 1, 2].map((j) => bisectN((E) => phase(E) - (j + 0.75), -4 * V0!, 6 * V0!)) as [number, number, number];
      return ((e2 - e0) / (e1 - e0)) * 563;
    });
    answers.forEach((x) => agree(x, answers[0]!, 'p3：和常数的取法无关', 1e-5));

    // ---------- p4 ----------
    const [x1, y1, x2, y2] = [6.115 ** -0.5, Math.log10(186), 7.833 ** -0.5, Math.log10(1.635e-4)];
    const t = (6.906 ** -0.5 - x1) / (x2 - x1);
    const p4 = y1 + t * (y2 - y1);
    check(p4 < y1 && p4 > y2, 'p4：在两点之间');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: answers[0]! },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
