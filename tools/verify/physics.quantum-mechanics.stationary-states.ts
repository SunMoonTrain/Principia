// 独立验算 physics.quantum-mechanics.stationary-states 的 p1–p4（简单题、中等题）。
// 波函数当成一对实数（实部、虚部），导数用差分，积分用辛普森法，不用讲解里 Σ|cₙ|²Eₙ、|E₂−E₁|/h 这两条现成的式子：
// p1 造一个能级差等于光子能量的谐振势，让两个定态的叠加随时间变，在一处记下 |Ψ|² 相邻两个峰隔多久；
// p2 取 ħ = m = 1，拿谐振势和无限深势阱里的精确解逐条找反例；
// p3 造一个最低两个能级正好是 1.00、2.50 eV 的谐振势，差分算 ĤΨ、Ĥ²Ψ，再积分；
// p4 一小步一小步地算竖直上抛，同时累加两个能级多出的相位。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.stationary-states.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Fn = (x: number) => C;

const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const scale = (s: number, a: C): C => [s * a[0], s * a[1]];
const conj = (a: C): C => [a[0], -a[1]];
const abs2 = (a: C) => a[0] * a[0] + a[1] * a[1];
const expi = (t: number): C => [Math.cos(t), Math.sin(t)];

function simpson(f: (x: number) => number, a: number, b: number, n = 2000): number {
  const step = (b - a) / n;
  let sum = f(a) + f(b);
  for (let i = 1; i < n; i++) sum += (i % 2 === 1 ? 4 : 2) * f(a + i * step);
  return (sum * step) / 3;
}

// 谐振势的最低两个状态（长度以 √(ħ/mω) 为单位）
const phi0 = (x: number) => Math.PI ** -0.25 * Math.exp((-x * x) / 2);
const phi1 = (x: number) => Math.SQRT2 * x * phi0(x);

/** Ĥ = −½ d²/dx² + V（ħ = m = 1），四阶差分。 */
const D = 0.01;
const hamiltonian =
  (V: (x: number) => number) =>
  (f: Fn): Fn =>
  (x) => {
    const near = scale(16, add(f(x + D), f(x - D)));
    const far = scale(-1, add(f(x + 2 * D), f(x - 2 * D)));
    const second = scale(1 / (12 * D * D), add(add(near, far), scale(-30, f(x))));
    return add(scale(-0.5, second), scale(V(x), f(x)));
  };

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.stationary-states',
  notes: {
    p1: '让 |Ψ|² 真的随时间变，量相邻两个峰的间隔，得 1.966 fs。把 ħ 当 h（少除 2π）得 12.35，多除得 0.313，当成半个来回得 0.983，都在容差以外。',
    p2: 'A 谐振势、无限深势阱、不同的系数里，过 h/|E₁−E₂| 后只差一个常数相位（对）；B 叠加代进方程，取两能级的平均能量，两边不等（错）；C 两个实定态以实系数叠加，t = 0 时 ∂|Ψ|²/∂t 处处是 0，过后密度却变了（错）；D 整个势能抬高 0.7，原来的状态仍满足方程，密度随时间的变化逐点相同（对）；E 势阱最低两个定态正交，x = 0.3a 处两者都不是 0（错）。',
    p3: '谐振势 ħω = 1.5 eV、谷底 0.25 eV，差分算 ⟨H⟩、⟨H²⟩，得 1.960、0.720。漏掉平方（按 3/5、4/5 加权再除以 7/5）得 1.857、0.742；σ 填成方差得 0.518；平均能量取两能级的中点得 1.75，都在容差以外。',
    p4: '一步一步算上抛，来回共 0.5714 s，多转 0.2763 圈。只算上升得 0.138，把 h 当 ħ（或答成弧度）得 1.74，把 0.40 m 当成来回的总路程得 0.195，都在容差以外。',
  },
  compute() {
    // ---------- p1（fs）----------
    const h = 6.62607015e-34;
    const hbar = h / (2 * Math.PI);
    const photon = (h * 2.998e8) / 589.3e-9; // 能级差（J）
    const E1 = 0.37 * photon; // 能量的零点随便取
    const E2 = E1 + photon;
    const density = (t: number) => {
      const x = 0.8;
      const s = add(scale(0.6 * phi0(x), expi((-E1 * t) / hbar)), mul(expi(0.9), scale(0.8 * phi1(x), expi((-E2 * t) / hbar))));
      return abs2(s);
    };
    const peaks: number[] = [];
    const dt = 1e-19;
    for (let t = dt; peaks.length < 5; t += dt) {
      const [l, m, r] = [density(t - dt), density(t), density(t + dt)];
      if (m > l && m >= r) peaks.push(t + (0.5 * dt * (l - r)) / (l - 2 * m + r));
    }
    const p1 = (peaks[4]! - peaks[0]!) / 4 / 1e-15;

    // ---------- p2 ----------
    const harmonic = (x: number) => (x * x) / 2;
    const well = (n: number) => (x: number) => (x > 0 && x < 1 ? Math.SQRT2 * Math.sin(n * Math.PI * x) : 0);
    const systems = [
      { f: phi0, g: phi1, e: 0.5, E: 1.5, xs: [-1.6, -0.4, 0.3, 1.2] },
      { f: well(1), g: well(2), e: Math.PI ** 2 / 2, E: 2 * Math.PI ** 2, xs: [0.1, 0.3, 0.55, 0.8] },
      { f: well(3), g: well(2), e: (9 * Math.PI ** 2) / 2, E: 2 * Math.PI ** 2, xs: [0.1, 0.3, 0.55, 0.8] },
    ];
    const coefficients: [C, C][] = [
      [[0.6, 0], [0.8, 0]],
      [[0.6, 0], [0, 0.8]],
      [[0.28, 0], [-0.5, 0.82]],
    ];
    const mix = (s: (typeof systems)[number], [c, d]: [C, C], t: number, x: number, shift = 0): C =>
      add(mul(scale(s.f(x), c), expi(-(s.e + shift) * t)), mul(scale(s.g(x), d), expi(-(s.E + shift) * t)));

    // A：各处的 Ψ(T)/Ψ(0) 是同一个模为 1 的数
    const optA = systems.every((s) =>
      coefficients.every((c) => {
        const T = (2 * Math.PI) / Math.abs(s.E - s.e);
        const ratio = s.xs.map((x) => {
          const start = mix(s, c, 0, x);
          return scale(1 / abs2(start), mul(mix(s, c, T, x), conj(start)));
        });
        return ratio.every((r) => Math.abs(abs2(r) - 1) < 1e-9 && Math.sqrt(abs2(add(r, scale(-1, ratio[0]!)))) < 1e-9);
      }),
    );

    // B：谐振势里 (φ₀+φ₁)/√2，能量取 1
    const H = hamiltonian(harmonic);
    const half: Fn = (x) => [(phi0(x) + phi1(x)) / Math.SQRT2, 0];
    const xs = [-1.6, -0.4, 0.3, 1.2];
    check(xs.every((x) => Math.abs(H((y) => [phi0(y), 0])(x)[0] - 0.5 * phi0(x)) < 1e-6), 'p2 B：φ₀ 自己满足方程');
    const optB = xs.every((x) => Math.abs(H(half)(x)[0] - half(x)[0]) < 1e-4);

    // C：t = 0 时密度的变化率处处是 0，是不是就不再变
    const sys = systems[0]!;
    const equal: [C, C] = [[Math.SQRT1_2, 0], [Math.SQRT1_2, 0]];
    const rho = (t: number, x: number) => abs2(mix(sys, equal, t, x));
    check(xs.every((x) => Math.abs(rho(1e-4, x) - rho(-1e-4, x)) / 2e-4 < 1e-9), 'p2 C：t = 0 时变化率处处是 0');
    const optC = xs.every((x) => Math.abs(rho(1, x) - rho(0, x)) < 1e-6);

    // D：V 抬高 V0
    const V0 = 0.7;
    const lifted = hamiltonian((x) => harmonic(x) + V0);
    const still = xs.every(
      (x) =>
        Math.abs(lifted((y) => [phi0(y), 0])(x)[0] - (0.5 + V0) * phi0(x)) < 1e-6 &&
        Math.abs(lifted((y) => [phi1(y), 0])(x)[0] - (1.5 + V0) * phi1(x)) < 1e-6,
    );
    const optD =
      still &&
      systems.every((s) =>
        [0.2, 0.9, 2.3].every((t) =>
          s.xs.every((x) => Math.abs(abs2(mix(s, coefficients[2]!, t, x)) - abs2(mix(s, coefficients[2]!, t, x, V0))) < 1e-9),
        ),
      );

    // E：势阱的 ψ₁、ψ₂
    check(Math.abs(simpson((x) => well(1)(x) * well(2)(x), 0, 1)) < 1e-9, 'p2 E：两者正交');
    const optE = !(Math.abs(well(1)(0.3)) > 0.1 && Math.abs(well(2)(0.3)) > 0.1);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（eV）----------
    // ħω = 1.5 eV；以 ħω 为能量单位，谷底抬高 0.25/1.5
    const unit = 1.5;
    const H3 = hamiltonian((x) => harmonic(x) + 0.25 / unit);
    const psi: Fn = (x) => [0.6 * phi0(x), 0.8 * phi1(x)];
    agree(simpson((x) => abs2(psi(x)), -9, 9), 1, 'p3：题给的 Ψ 已经归一化', 1e-9);
    const mean = (op: Fn) => simpson((x) => mul(conj(psi(x)), op(x))[0], -9, 9);
    const m1 = unit * mean(H3(psi));
    const m2 = unit * unit * mean(H3(H3(psi)));
    for (const [f, e] of [[phi0, 1], [phi1, 2.5]] as const) {
      agree(unit * simpson((x) => f(x) * H3((y) => [f(y), 0])(x)[0], -9, 9), e, 'p3：这个势的能级是题给的数', 1e-6);
    }
    const p3: [number, number] = [m1, Math.sqrt(m2 - m1 * m1)];

    // ---------- p4（圈）----------
    const g = 9.8;
    const extra = 2.0e-15 / 4.136e-15; // 每秒多转的圈数
    const step = 1e-6;
    let v = Math.sqrt(2 * g * 0.4);
    let z = 0;
    let turns = 0;
    let top = 0;
    for (;;) {
      const next = z + v * step - (g * step * step) / 2;
      if (next < 0) {
        turns += (extra * step * z) / (z - next);
        break;
      }
      z = next;
      v -= g * step;
      top = Math.max(top, z);
      turns += extra * step;
    }
    agree(top, 0.4, 'p4：最高处比腔高 0.40 m', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: turns },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
