// 独立验算 physics.quantum-mechanics.time-evolution 的 p1–p4（简单题、中等题）。
// 不用「平均值的变化率等于对易子的平均」「埃伦费斯特定理」「位力定理」这些现成的式子，尽量让状态自己按薛定谔方程走，再看平均怎样变：
// p1 两个定态各乘自己的相位因子，把 ⟨Q⟩ 写成时刻的函数，对时刻求差商；
// p2 A、C、D：2 到 5 维随机取有重复能量的 Ĥ，和它对易的 Q̂、R̂ 由随机的厄米算符反复减去不对易的一份得来，让随机的状态走一段，看平均变不变；
//    B、E：在网格上用克兰克-尼科尔森法让一宽一窄两个高斯波包走一段，比较两者的 ⟨x⟩；E 的势能是 −kx²，k 取三个正数；
// p3 在网格上直接加出 |ψ|² 乘 V 的差商，另让波包走一小步，由 ⟨p⟩ 的差商核一遍；
// p4 把定态拉宽到 λ 倍，动能、x²、x⁴ 各按 λ 的幂变，定态的能量在 λ = 1 处不增不减，由此定出动能；
//    另用铷 87 的质量在网格上解出这个阱的基态，核对题面给的两个平均。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.time-evolution.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type M = C[][];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const conj = (a: C): C => [a[0], -a[1]];
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const act = (m: M, v: C[]): C[] => m.map((row) => row.reduce<C>((s, x, j) => add(s, mul(x, v[j]!)), [0, 0]));
const mm = (a: M, b: M): M =>
  a.map((row) => b[0]!.map((_, j) => row.reduce<C>((s, x, k) => add(s, mul(x, b[k]![j]!)), [0, 0])));
const comm = (a: M, b: M): M => {
  const ab = mm(a, b);
  const ba = mm(b, a);
  return ab.map((r, i) => r.map((x, j) => sub(x, ba[i]![j]!)));
};
const size = (m: M): number => Math.sqrt(m.reduce((s, r) => s + inner(r, r)[0], 0));
const unit = (u: C[]): C[] => {
  const n = Math.sqrt(inner(u, u)[0]);
  return u.map((x) => [x[0] / n, x[1] / n]);
};
const mean = (m: M, v: C[]): number => inner(v, act(m, v))[0];

let seed = 20261223;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (): number => 2 * uniform() - 1;
const hermitian = (n: number): M => {
  const m: M = Array.from({ length: n }, () => Array.from({ length: n }, () => [0, 0] as C));
  for (let i = 0; i < n; i++)
    for (let j = i; j < n; j++) {
      const z: C = [rnd(), i === j ? 0 : rnd()];
      m[i]![j] = z;
      m[j]![i] = conj(z);
    }
  return m;
};
/** 随机的厄米算符里和 A 对易的那一份：反复 X ← X − η[A,[A,X]]。 */
function commutant(A: M, X: M): M {
  const eta = 1 / size(A) ** 2;
  let x = X;
  for (let k = 0; k < 6000; k++) {
    const dd = comm(A, comm(A, x));
    x = x.map((r, i) => r.map((z, j) => sub(z, [eta * dd[i]![j]![0], eta * dd[i]![j]![1]])));
    if (size(dd) < 1e-12) break;
  }
  return x;
}

/** 网格上的波包（ħ = m = 1）。克兰克-尼科尔森法走 steps 步，返回每一步的 ⟨x⟩ 和 ⟨p⟩。 */
function run(V: (x: number) => number, x0: number, s: number, half: number, n: number, dt: number, steps: number) {
  const h = (2 * half) / n;
  const xs = Array.from({ length: n - 1 }, (_, i) => -half + (i + 1) * h);
  let psi: C[] = unit(xs.map((x) => [Math.exp(-((x - x0) ** 2) / (4 * s * s)), 0] as C));
  const off = -1 / (2 * h * h);
  const H = (u: C[]): C[] =>
    u.map((z, i) => {
      const d = 1 / (h * h) + V(xs[i]!);
      const l = i > 0 ? u[i - 1]! : ([0, 0] as C);
      const r = i < u.length - 1 ? u[i + 1]! : ([0, 0] as C);
      return [d * z[0] + off * (l[0] + r[0]), d * z[1] + off * (l[1] + r[1])] as C;
    });
  const X: number[] = [];
  const P: number[] = [];
  const record = (): void => {
    X.push(psi.reduce((t, z, i) => t + xs[i]! * (z[0] ** 2 + z[1] ** 2), 0));
    let p = 0;
    for (let i = 1; i < psi.length - 1; i++) p += mul(conj(psi[i]!), sub(psi[i + 1]!, psi[i - 1]!))[1] / (2 * h);
    P.push(p);
  };
  record();
  for (let k = 0; k < steps; k++) {
    const hp = H(psi);
    const rhs = psi.map((z, i) => add(z, mul([0, -dt / 2], hp[i]!)));
    // 解 (1 + i dt H/2) u = rhs，三对角追赶
    const o: C = [0, (dt / 2) * off];
    const cp: C[] = [];
    const dp: C[] = [];
    for (let i = 0; i < rhs.length; i++) {
      let den: C = [1, (dt / 2) * (1 / (h * h) + V(xs[i]!))];
      let num = rhs[i]!;
      if (i > 0) {
        den = sub(den, mul(o, cp[i - 1]!));
        num = sub(num, mul(o, dp[i - 1]!));
      }
      cp.push(div(o, den));
      dp.push(div(num, den));
    }
    const u: C[] = Array.from({ length: rhs.length }, () => [0, 0] as C);
    for (let i = rhs.length - 1; i >= 0; i--) u[i] = i === rhs.length - 1 ? dp[i]! : sub(dp[i]!, mul(cp[i]!, u[i + 1]!));
    psi = u;
    record();
  }
  return { X, P };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.time-evolution',
  notes: {
    p1: '两个分量各乘相位因子以后，⟨Q⟩ 对时刻的差商是 −2.917×10⁹ s⁻¹，取三位 −2.92 判对。正负号反、漏掉交叉项的 2、忘了除以 25、把 i 当成 1（得 0）都判错。',
    p2: '2 到 5 维各 60 组，Ĥ 的能量有重复：和 Ĥ 对易的 Q̂、R̂ 彼此可以不对易（A 错）；Q̂R̂+R̂Q̂ 的平均走一段不变（C 对）；能量不等的两个定态之间 Q̂ 的内积是 0（D 对）。网格上一宽一窄两个波包：x⁴ 的势能里 ⟨x⟩ 很快分开（B 错）；势能 −kx² 里，k 取 0.2、0.5、1 时 ⟨x⟩ 始终一样，只差到网格误差（E 对）。',
    p3: '网格上加出来的比值 2.0215，让波包走一小步由 ⟨p⟩ 的差商得到的一致。取 2.02 判对。只算到 σ² 一项的 1.90、把四次方的平均当成 σ⁴ 的 1.94、填成 1 的都判错。',
    p4: '定态拉宽到 λ 倍，能量在 λ = 1 处不增不减，得动能 1.100、势能 0.869，合起来 1.969。铷 87 的基态在网格上算出的两个平均和题面一致到三位。只填势能、动能当成等于势能（1.74）、动能忘了除以 2（3.07）、四次方那一项的系数当成 1（1.74）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const hbar = 6.582e-16; // eV·s
    const Q1: M = [[[2, 0], [1, 0]], [[1, 0], [-1, 0]]];
    const at = (t: number): number => {
      const w = (2.0e-6 / hbar) * t; // ket1 的能量比 ket2 高 2.00 μeV，ket2 的能量取成 0
      const v: C[] = [mul([Math.cos(w), -Math.sin(w)], [0.6, 0]), [0, 0.8]];
      return mean(Q1, v);
    };
    const step = 1e-13;
    const slope = (d: number): number => (at(d) - at(-d)) / (2 * d);
    const p1 = (4 * slope(step) - slope(2 * step)) / 3 / 1e9;
    const ok1 = (x: number): boolean => Math.abs(x - p1) <= 5e-3 * Math.abs(p1);
    check(ok1(-2.92), 'p1：填 −2.92 判对');
    check(![-p1, p1 / 2, p1 * 25, 0, p1 / 0.96].some(ok1), 'p1：常见的错答案判错');

    // ---------- p2 ----------
    let [a, b, c, d, e] = [true, true, true, true, true];
    for (let n = 2; n <= 5; n++)
      for (let trial = 0; trial < 60; trial++) {
        // 能量：前两个相等的机会一半
        const E = Array.from({ length: n }, (_, k) => k + 0.4 * uniform());
        if (trial % 2) E[1] = E[0]!;
        const H: M = E.map((x, i) => E.map((_, j) => [i === j ? x : 0, 0] as C));
        const Q = commutant(H, hermitian(n));
        const R = commutant(H, hermitian(n));
        check(size(comm(H, Q)) < 1e-8 && size(comm(H, R)) < 1e-8, 'p2：Q、R 都和 H 对易');
        if (size(comm(Q, R)) > 1e-3) a = false;
        const QR = mm(Q, R);
        const S = QR.map((r, i) => r.map((x, j) => add(x, mm(R, Q)[i]![j]!)));
        const v0 = unit(Array.from({ length: n }, () => [rnd(), rnd()] as C));
        for (const t of [0.7, 2.9]) {
          const v = v0.map((z, k) => mul([Math.cos(E[k]! * t), -Math.sin(E[k]! * t)], z));
          if (Math.abs(mean(S, v) - mean(S, v0)) > 1e-7) c = false;
          check(Math.abs(mean(Q, v) - mean(Q, v0)) < 1e-7, 'p2：Q 是守恒量');
        }
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n; j++) if (Math.abs(E[i]! - E[j]!) > 1e-6 && Math.hypot(...Q[i]![j]!) > 1e-7) d = false;
      }
    const apart = (V: (x: number) => number, half: number): number => {
      const wide = run(V, 1, 0.8, half, 1200, 0.004, 250);
      const thin = run(V, 1, 0.4, half, 1200, 0.004, 250);
      return Math.max(...wide.X.map((x, i) => Math.abs(x - thin.X[i]!)));
    };
    check(apart((x) => 0.2 * x ** 4, 7) > 0.1, 'p2：x⁴ 里两个平均位置明显分开');
    b = false;
    for (const k of [0.2, 0.5, 1]) if (apart((x) => -k * x * x, 14) > 3e-3) e = false;

    // ---------- p3 ----------
    const [x0, s0] = [2.0, 0.6];
    const h = s0 / 400;
    let top = 0;
    let all = 0;
    for (let i = -4800; i <= 4800; i++) {
      const x = x0 + i * h;
      const w = Math.exp(-((x - x0) ** 2) / (2 * s0 * s0));
      top += (w * ((x + 1e-4) ** 6 - (x - 1e-4) ** 6)) / 2e-4;
      all += w;
    }
    const centre = ((x0 + 1e-4) ** 6 - (x0 - 1e-4) ** 6) / 2e-4;
    const p3 = top / all / centre;
    const kick = run((x) => 0.05 * x ** 6, x0, s0, 6, 3000, 1e-4, 1);
    check(Math.abs(-(kick.P[1]! - kick.P[0]!) / 1e-4 / (0.3 * x0 ** 5) / p3 - 1) < 2e-3, 'p3：由 ⟨p⟩ 的差商得到的倍数一致');
    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 5e-3 * p3;
    const r = (s0 / x0) ** 2;
    check(ok3(2.02) && ![1 + 10 * r, 1 + 10 * r + 5 * r * r, 1, 1 / p3, 1 + 15 * r + 45 * r * r + 15 * r ** 3].some(ok3), 'p3：填 2.02 判对，常见的错答案判错');

    // ---------- p4 ----------
    const [al, be, x2, x4] = [1.0, 0.2, 0.638, 1.155];
    // E(λ) = T/λ² + α⟨x²⟩λ² + β⟨x⁴⟩λ⁴。二分出让 E 在 λ = 1 处差商为 0 的 T
    const dE = (T: number): number => {
      const f = (l: number): number => T / l ** 2 + al * x2 * l ** 2 + be * x4 * l ** 4;
      const g = (q: number): number => (f(1 + q) - f(1 - q)) / (2 * q);
      return (4 * g(1e-3) - g(2e-3)) / 3;
    };
    let [lo, hi] = [0, 10];
    for (let k = 0; k < 80; k++) {
      const m = (lo + hi) / 2;
      if (dE(m) > 0) lo = m;
      else hi = m;
    }
    const pot = al * x2 + be * x4;
    const p4 = lo + pot;
    // 铷 87 的基态：ħ²/2m 除以玻尔兹曼常量，单位 nK·μm²
    const kin = (1.054571817e-34 ** 2 / (2 * 86.90918 * 1.66053907e-27) / 1.380649e-23) * 1e21;
    const N = 1600;
    const L = 5;
    const g = (2 * L) / N;
    const xs = Array.from({ length: N - 1 }, (_, i) => -L + (i + 1) * g);
    const diag = xs.map((x) => (2 * kin) / g ** 2 + al * x * x + be * x ** 4);
    const o = -kin / g ** 2;
    let u = xs.map((x) => Math.exp(-x * x));
    let E0 = 0;
    for (let it = 0; it < 60; it++) {
      const cp: number[] = [];
      const dp: number[] = [];
      u.forEach((z, i) => {
        const den = diag[i]! - (i ? o * cp[i - 1]! : 0);
        cp.push(o / den);
        dp.push((z - (i ? o * dp[i - 1]! : 0)) / den);
      });
      const w = [...u];
      for (let i = w.length - 1; i >= 0; i--) w[i] = dp[i]! - (i < w.length - 1 ? cp[i]! * w[i + 1]! : 0);
      E0 = u.reduce((s, z) => s + z * z, 0) / u.reduce((s, z, i) => s + z * w[i]!, 0);
      const len = Math.sqrt(w.reduce((s, z) => s + z * z, 0));
      u = w.map((z) => z / len);
    }
    const m2 = u.reduce((s, z, i) => s + z * z * xs[i]! ** 2, 0);
    const m4 = u.reduce((s, z, i) => s + z * z * xs[i]! ** 4, 0);
    check(Math.abs(m2 - x2) < 1.5e-3 && Math.abs(m4 - x4) < 3e-3 && Math.abs(E0 - p4) < 4e-3, `p4：铷 87 基态的数和题面一致（${m2}, ${m4}, ${E0}）`);
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 5e-3 * p4;
    check(ok4(1.97) && ![pot, 2 * pot, pot + 2 * lo, pot + al * x2 + be * x4, lo].some(ok4), 'p4：填 1.97 判对，常见的错答案判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
