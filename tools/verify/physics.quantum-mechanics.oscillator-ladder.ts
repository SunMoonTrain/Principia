// 独立验算 physics.quantum-mechanics.oscillator-ladder 的 p1–p4（简单题、中等题）。
// 不用 E_n = (n + ½)ħω、ψ₀ 的钟形式子和升降系数：把 −ψ″/(2m) + V ψ = Eψ（ħ = 1）写成差分方程，
// 由三对角矩阵的变号数二分出能级，再用反迭代求出格点上的波函数，一切从数值解里读。
// p1 由光子能量差得一份能量，零点能占一份的几分之几，由数值解的能级读出；
// p2 在格点上用差分做 x、d/dx 的组合，逐条找反例；
// p3 同一条势能曲线放两种质量，由数值解求最低能级之比；
// p4 由数值解的最低能级找经典转折点，再把 |ψ|² 在外面积分。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.oscillator-ladder.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type State = { E: number; psi: number[] };

/** 在 [−L, L] 上取 N 个内点（两端为 0），求质量 mass 的粒子在势 V 里最低的 count 个能级和归一化的波函数。 */
function solve(V: (x: number) => number, mass: number, L: number, N: number, count: number): { h: number; x: number[]; states: State[] } {
  const h = (2 * L) / (N + 1);
  const x = Array.from({ length: N }, (_, i) => -L + (i + 1) * h);
  const off = -1 / (2 * mass * h * h);
  const diag = x.map((s) => 1 / (mass * h * h) + V(s));
  // 低于 E 的能级个数，等于消元时负的主元个数
  const below = (E: number) => {
    let [d, n] = [1, 0];
    for (let i = 0; i < N; i++) {
      d = diag[i]! - E - (i === 0 ? 0 : (off * off) / d);
      if (d < 0) n++;
    }
    return n;
  };
  const states: State[] = [];
  for (let k = 0; k < count; k++) {
    let [lo, hi] = [0, 1];
    while (below(hi) <= k) hi *= 2;
    for (let i = 0; i < 70; i++) {
      const m = (lo + hi) / 2;
      if (below(m) > k) hi = m;
      else lo = m;
    }
    const E = (lo + hi) / 2;
    // 反迭代：(H − E − 一点点) y = 旧的 y
    let psi: number[] = x.map((s) => Math.exp(-s * s / L) * (1 + 0.3 * s));
    for (let t = 0; t < 4; t++) {
      const c: number[] = new Array(N);
      const y: number[] = new Array(N);
      let d = diag[0]! - E - 1e-9;
      c[0] = off / d;
      y[0] = psi[0]! / d;
      for (let i = 1; i < N; i++) {
        d = diag[i]! - E - 1e-9 - off * c[i - 1]!;
        c[i] = off / d;
        y[i] = (psi[i]! - off * y[i - 1]!) / d;
      }
      for (let i = N - 2; i >= 0; i--) y[i] = y[i]! - c[i]! * y[i + 1]!;
      const norm = Math.sqrt(h * y.reduce((a, b) => a + b * b, 0));
      psi = y.map((b) => b / norm);
    }
    states.push({ E, psi });
  }
  return { h, x, states };
}

const dot = (h: number, a: number[], b: number[]) => h * a.reduce((s, u, i) => s + u * b[i]!, 0);

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.oscillator-ladder',
  notes: {
    p1: '光子能量差 0.28900 eV，数值解里 E₀ 是能级间隔的一半，得 0.14450，保留三位有效数字填 0.145。0.144、0.1445 也判对；两个光子能量先各取三位，2.33 − 2.04 = 0.29，减半仍是 0.145。忘了减半得 0.289，乘 3/2 得 0.434，多除一次 2 得 0.0723，只填两位的 0.14、0.15，都在容差以外。',
    p2: 'm、ω 取 (1, 1) 和 (1.7, 0.6)，n = 0–5。A 降算符作用在基态上，模的平方积分约 0，得到的不是状态（错）；B 先降后升、先升后降都成比例，倍数差 1（对）；C 升一次以后模的平方积分是 1、2、3……，只有 n = 0 时已归一化（错）；D ω 加倍，标准差变为 0.707 倍（错）；E ⟨x⟩ 都是 0（对）。',
    p3: '同一条抛物线，质量加倍，数值解的最低能级之比 0.70711；4.478 + 0.270 − 0.19092 = 4.55708，填 4.557。常见错：零点能减半得 4.613，零点能不变得 4.478，乘 √2 得 4.366，忘了把 0.270 加回去得 4.287，都在容差以外。',
    p4: '数值解的最低能级定转折点，外面的 |ψ|² 积分得 0.1573；用题给的 Φ(1.414) 得 0.1574，都填 0.157。当成 1σ 以外得 0.317，只算一边得 0.0787，都在容差以外。',
  },
  compute() {
    // ---------- p2（p1、p3、p4 也借用这里的数值解）----------
    const cases = ([[1, 1], [1.7, 0.6]] as const).map(([m, w]) => {
      const size = 1 / Math.sqrt(m * w);
      const s = solve((x) => 0.5 * m * w * w * x * x, m, 8 * size, 6000, 7);
      return { m, w, ...s };
    });
    const step = (c: (typeof cases)[number], f: number[], sign: 1 | -1) =>
      f.map((v, i) => (c.m * c.w * c.x[i]! * v + sign * (((f[i + 1] ?? 0) - (f[i - 1] ?? 0)) / (2 * c.h))) / Math.sqrt(2 * c.m * c.w));
    const TOL = 1e-3;
    const ladder = cases.map((c) =>
      c.states.slice(0, 6).map(({ psi }) => {
        const down = step(c, psi, 1);
        const up = step(c, psi, -1);
        const du = step(c, down, -1);
        const ud = step(c, up, 1);
        const [p, q] = [dot(c.h, psi, du), dot(c.h, psi, ud)];
        const rest = (g: number[], k: number) => Math.sqrt(dot(c.h, g.map((v, i) => v - k * psi[i]!), g.map((v, i) => v - k * psi[i]!)));
        return {
          downNorm: dot(c.h, down, down),
          upNorm: dot(c.h, up, up),
          proportional: rest(du, p) < TOL * 10 && rest(ud, q) < TOL * 10,
          gap: q - p,
          mean: c.h * psi.reduce((s, v, i) => s + v * v * c.x[i]!, 0),
        };
      }),
    );
    const all = ladder.flat();
    const optA = ladder.every((l) => l[0]!.downNorm > 0.5); // 得到的要是能归一化的状态才算对
    const optB = all.every((r) => r.proportional && Math.abs(r.gap - 1) < TOL);
    const optC = all.every((r) => Math.abs(r.upNorm - 1) < TOL);
    check(ladder.every((l) => Math.abs(l[0]!.upNorm - 1) < TOL), 'p2 C：n = 0 时升一次恰好归一化，要靠 n ≥ 1 找反例');
    const spread = (w: number) => {
      const s = solve((x) => 0.5 * w * w * x * x, 1, 8, 4000, 1);
      return Math.sqrt(s.h * s.states[0]!.psi.reduce((a, v, i) => a + v * v * s.x[i]! ** 2, 0));
    };
    const ratioD = spread(2) / spread(1);
    const optD = Math.abs(ratioD - 0.5) < TOL;
    const optE = all.every((r) => Math.abs(r.mean) < 1e-6);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // 最低一级占间隔的几分之几
    const E = cases[0]!.states.map((s) => s.E);
    const gaps = E.slice(1).map((e, i) => e - E[i]!);
    check(gaps.every((g) => Math.abs(g / gaps[0]! - 1) < 1e-4), '能级等间隔');
    const fraction = E[0]! / gaps[0]!;
    agree(fraction, 0.5, '最低一级是间隔的一半', 1e-5);

    // ---------- p1 ----------
    const quantum = 1240 / 532.0 - 1240 / 607.3;
    // 差分使 fraction 和 0.5 差约 1e-6，取到小数点后四位再用，免得碰到比对的 1e-6
    const p1 = (quantum * Math.round(fraction * 1e4)) / 1e4;

    // ---------- p3 ----------
    const lowest = (mass: number) => {
      // 两种步长外推，消去差分的 h² 误差
      const at = (N: number) => solve((x) => 0.5 * x * x, mass, 8, N, 1).states[0]!.E;
      return (4 * at(3999) - at(1999)) / 3;
    };
    const ratio = lowest(2) / lowest(1);
    const p3 = 4.478 + 0.27 - 0.27 * ratio;

    // ---------- p4 ----------
    const outside = (N: number) => {
      const s = solve((x) => 0.5 * x * x, 1, 8, N, 1);
      const { E: e, psi } = s.states[0]!;
      const turn = Math.sqrt(2 * e); // V = E 处
      // 从转折点往外，用格点上 |ψ|² 的三次插值积分
      const rho = (x: number) => {
        const u = (x + 8) / s.h - 1;
        const i = Math.floor(u);
        const f = u - i;
        const [a, b, c, d] = [-1, 0, 1, 2].map((k) => (psi[i + k] ?? 0) ** 2) as [number, number, number, number];
        return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
      };
      const n = 8000;
      const w = (7.9 - turn) / n;
      let sum = 0;
      for (let i = 0; i <= n; i++) sum += rho(turn + i * w) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2);
      return 2 * (sum * w) / 3;
    };
    const p4 = (4 * outside(7999) - outside(3999)) / 3;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
