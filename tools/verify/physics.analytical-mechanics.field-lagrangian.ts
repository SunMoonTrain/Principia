// 独立验算 physics.analytical-mechanics.field-lagrangian 的 p1–p4（简单题、中等题）。
// 两种算法：一是把试探的场 y(x, t) 代进场的欧拉-拉格朗日方程的左边，所有偏导数（对 ℒ 的各个变量、对 x、对 t）
// 都数值地求；二是回到小球链：N 个小球、间距 a，按离散的拉格朗日量直接写出每个小球的运动方程积分，
// 读出脉冲的速度、最低模的周期。两者先互相核对，再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.field-lagrangian.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, derivative, integrateTo, integrateUntil, random, solve } from './physics.analytical-mechanics._mech.ts';

type Density = (y: number, yt: number, yx: number, t: number) => number;
type Field = (x: number, t: number) => number;

/** 场 y 在 (x, t) 处代进 ∂ℒ/∂y − ∂_t(∂ℒ/∂y_t) − ∂_x(∂ℒ/∂y_x)；hx、ht 是对 x、t 数值求导的步长。 */
function residual(L: Density, y: Field, x: number, t: number, hx: number, ht: number): number {
  const vars = (xx: number, tt: number): number[] => [
    y(xx, tt),
    derivative((s) => y(xx, tt + s), 0, ht),
    derivative((s) => y(xx + s, tt), 0, hx),
  ];
  const dL =
    (k: number) =>
    (xx: number, tt: number): number => {
      const v = vars(xx, tt);
      const at = (s: number): number[] => v.map((vi, i) => (i === k ? vi + s : vi));
      return derivative((s) => {
        const [a, b, c] = at(s);
        return L(a, b, c, tt);
      }, 0);
    };
  return dL(0)(x, t) - derivative((s) => dL(1)(x, t + s), 0, ht) - derivative((s) => dL(2)(x + s, t), 0, hx);
}

/** 两端固定的小球链：N 个质量 m 的小球、间距 a、张力 T，另有每单位长度 −κy 的恢复力。状态 [y₁…y_N, ẏ₁…ẏ_N]。 */
function chain(N: number, a: number, mu: number, T: number, kappa: number): Derivative {
  const m = mu * a;
  return (_t, y, out) => {
    for (let j = 0; j < N; j++) {
      const left = j > 0 ? y[j - 1] : 0;
      const right = j < N - 1 ? y[j + 1] : 0;
      out[j] = y[N + j];
      out[N + j] = ((T / a) * (left - 2 * y[j] + right) - kappa * a * y[j]) / m;
    }
  };
}

const GAUSS = [
  [-Math.sqrt(3 / 5), 5 / 9],
  [0, 8 / 9],
  [Math.sqrt(3 / 5), 5 / 9],
];

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.field-lagrangian',
  notes: {
    p1: '取 Λ = 1.7。一是把 q = f(x − ct) 代进场的欧拉-拉格朗日方程，二分出让左边为零的 c（两种形状、两个点，结果一样）；二是把 ℒ 看成 μ = 4Λ/c_W²、T = 2Λ 的弦，换成小球链，从静止的高斯形隆起出发，量向右那一半的峰的速度（相对偏差小于 10⁻⁴）。和 c_W/√2 核对。和光速的差由两种算法各自的波速算。',
    p2: '取 μ = 2、T = 3、κ = 1.5、β = 0.7、u = 0.4、α = 0.3。一是对任意的场 y，比较方程左边在 (x, t) 处的值和倒放的场 y(x, −t) 在 (x, −t) 处的值，处处相等才说明倒放不改方程；二是对每根弦各取一个真的解（代回去左边为零），看它倒放以后左边还是不是零。',
    p3: '取一根 f₁ = 100 Hz 的弦（T = 400、μ = 0.01、ℓ = 1）。一是把 sin(πx)cos ωt（ω = 2π·125）代进带基底的方程，二分出 κ，再把 sin(2πx)cos ωt 代进去二分出 ω；二是同一个 κ 的 400 个小球的链，从第 1、第 2 个模的形状出发积分，由相邻两次过零读出周期，前者应是 125 Hz。和 √(200² + 125² − 100²) 核对。',
    p4: '一是 ½μy_t² + ½Ty_x² 里的导数都对 y = f(x − vt) 数值地求，分段用高斯-勒让德公式积分（μ 取 0.01 和 0.04，结果一样）；二是把弦换成很密的小球链，直接算绳段的势能再乘 2。两种办法各得两个脉冲的能量之比，再和 π²/8 核对。最省的形状：一是峰放在每个格点上，解离散的最小化方程组，得到最省的一侧，再挑峰的位置；二是随机取 2000 个形状（峰的位置、两侧的升降都随机），没有一个比三角形省。',
  },
  compute() {
    // p1：基尔霍夫的电线，c_W = 43.945（万千米每秒），Λ 任取
    const cW = 43.945;
    const Lam = 1.7;
    const wire: Density = (_q, qt, qx) => ((2 * Lam) / cW ** 2) * qt * qt - Lam * qx * qx;
    const pulses: ((u: number) => number)[] = [(u) => Math.exp(-u * u / 0.04), (u) => 1 / (1 + 30 * u * u)];
    const speeds = pulses.flatMap((f) =>
      [0.05, -0.12].map((x) => bisect((c) => residual(wire, (xx, tt) => f(xx - c * tt), x, 0, 1e-3, 3e-5), 15, 60)),
    );
    const cField = speeds.reduce((a, b) => agree(a, b, 'p1 不同脉冲、不同点'));
    const N1 = 3001;
    const a1 = 3 / (N1 + 1);
    const xs = Array.from({ length: N1 }, (_, j) => -1.5 + (j + 1) * a1);
    const start = [...xs.map((x) => Math.exp(-x * x / 0.01)), ...xs.map(() => 0)];
    const peak = (y: Float64Array): number => {
      let j = 0;
      for (let i = 0; i < N1; i++) if (xs[i] > 0 && (j === 0 || y[i] > y[j])) j = i;
      const [l, c, r] = [y[j - 1], y[j], y[j + 1]];
      return xs[j] + (a1 * (l - r)) / (2 * (l - 2 * c + r));
    };
    const f1 = chain(N1, a1, (4 * Lam) / cW ** 2, 2 * Lam, 0);
    const early = integrateTo(f1, start, 0, 0.0128, 6.4e-6);
    const late = integrateTo(f1, Array.from(early), 0.0128, 0.0256, 6.4e-6);
    const cChain = (peak(late) - peak(early)) / 0.0128;
    agree(cChain, cField, 'p1 两种算法', 1e-4);
    const speed1 = agree(cField, cW / Math.SQRT2, 'p1 信号速度');
    const gap = (v: number): number => ((31.5 - v) / 31.5) * 100;
    if (Math.abs(gap(cChain) - gap(speed1)) > 0.02) throw new Error('p1 和光速的差，两种算法不一致');
    const p1 = [speed1, gap(speed1)];

    // p2：倒放
    const [m2, T2, k2, b2, u2, al] = [2, 3, 1.5, 0.7, 0.4, 0.3];
    const densities: Density[] = [
      (y, yt, yx) => 0.5 * m2 * yt * yt - 0.5 * T2 * yx * yx - 0.5 * k2 * y * y,
      (_y, yt, yx) => 0.5 * m2 * yt * yt + 0.5 * T2 * yx * yx,
      (_y, yt, yx) => 0.5 * m2 * (yt + u2 * yx) ** 2 - 0.5 * T2 * yx * yx,
      (y, yt, yx) => 0.5 * m2 * yt * yt - 0.5 * T2 * yx * yx + b2 * y * yt,
      (_y, yt, yx, t) => 0.5 * m2 * yt * yt - 0.5 * T2 * (1 + al * t) * yx * yx,
    ];
    const reversed = (y: Field): Field => (x, t) => y(x, -t);
    const points = [
      [0.3, 0.2],
      [-0.7, 0.9],
      [1.1, -0.4],
    ];
    const fields: Field[] = [
      (x, t) => Math.sin(1.3 * x + 0.7 * t) + 0.5 * Math.cos(0.4 * x - 2.1 * t),
      (x, t) => Math.exp(0.3 * x) * Math.sin(t) + x * x * t,
    ];
    const byForm = densities.map((L) =>
      fields.some((y) =>
        points.some(([x, t]) => Math.abs(residual(L, y, x, t, 1e-3, 1e-3) - residual(L, reversed(y), x, -t, 1e-3, 1e-3)) > 1e-4),
      ),
    );
    const v2 = Math.sqrt(T2 / m2);
    // E：y = sin x·a(t)，a″ = −(T/μ)(1 + αt)a，a 用幂级数
    const coef = [1, 0.5];
    for (let n = 0; n < 40; n++) coef.push((-(T2 / m2) * (coef[n] + al * (n > 0 ? coef[n - 1] : 0))) / ((n + 2) * (n + 1)));
    const solutions: Field[] = [
      (x, t) => Math.cos(x - Math.sqrt((T2 + k2) / m2) * t),
      (x, t) => Math.sin(x) * Math.exp(v2 * t),
      (x, t) => Math.cos(x - (u2 + v2) * t),
      (x, t) => Math.cos(x - v2 * t),
      (x, t) => Math.sin(x) * coef.reduceRight((s, c) => s * t + c, 0),
    ];
    const bySolution = densities.map((L, i) => {
      const size = (y: Field): number => Math.max(...points.map(([x, t]) => Math.abs(residual(L, y, x, t, 1e-3, 1e-3))));
      if (size(solutions[i]) > 1e-5) throw new Error('p2 取的不是解');
      return size(reversed(solutions[i])) > 1e-3;
    });
    if (byForm.some((b, i) => b !== bySolution[i])) throw new Error('p2 两种办法不一致');
    const p2 = chosen(byForm);

    // p3：没有海绵时 f₁ = 100 Hz
    const [T, mu] = [400, 0.01];
    const bedded =
      (kappa: number): Density =>
      (y, yt, yx) =>
        0.5 * mu * yt * yt - 0.5 * T * yx * yx - 0.5 * kappa * y * y;
    const mode =
      (n: number, f: number): Field =>
      (x, t) =>
        Math.sin(n * Math.PI * x) * Math.cos(2 * Math.PI * f * t);
    const kappa = bisect((k) => residual(bedded(k), mode(1, 125), 0.3, 0, 1e-3, 1e-5), 0, 1e5);
    const f2Field = bisect((f) => residual(bedded(kappa), mode(2, f), 0.3, 0, 1e-3, 1e-5), 150, 300);
    if (Math.abs(residual(bedded(kappa), mode(2, f2Field), 0.12, 0.0123, 1e-3, 1e-5)) > 1e-2) throw new Error('p3 分离变量的解不成立');
    const N3 = 400;
    const a3 = 1 / (N3 + 1);
    const f3 = chain(N3, a3, mu, T, kappa);
    const chainFrequency = (n: number): number => {
      const shape = Array.from({ length: N3 }, (_, j) => Math.sin(n * Math.PI * (j + 1) * a3));
      const probe = (_t: number, y: Float64Array): number => y[80];
      const first = integrateUntil(f3, [...shape, ...shape.map(() => 0)], 0, 5e-6, 1, probe)!;
      const away = integrateTo(f3, Array.from(first.y), first.t, first.t + 1e-4, 5e-6);
      const second = integrateUntil(f3, Array.from(away), first.t + 1e-4, 5e-6, 1, probe)!;
      return 1 / (2 * (second.t - first.t));
    };
    agree(chainFrequency(1), 125, 'p3 链的第 1 个模', 1e-4);
    const p3 = agree(agree(chainFrequency(2), f2Field, 'p3 两种算法', 1e-4), Math.sqrt(200 ** 2 + 125 ** 2 - 100 ** 2), 'p3 第 2 个频率');

    // p4：T、A、w 任取
    const [T4, A, w] = [100, 0.01, 0.1];
    const shapes = [
      (u: number): number => (Math.abs(u) < w ? A * (1 - Math.abs(u) / w) : 0),
      (u: number): number => (Math.abs(u) < w ? (A / 2) * (1 + Math.cos((Math.PI * u) / w)) : 0),
    ];
    const ratios = [0.01, 0.04].map((m4) => {
      const v = Math.sqrt(T4 / m4);
      const [e1, e2] = shapes.map((f) => {
        const density = (x: number): number => {
          const yt = derivative((s) => f(x - v * s), 0, 1e-7);
          const yx = derivative((s) => f(x + s), 0, 1e-6);
          return 0.5 * m4 * yt * yt + 0.5 * T4 * yx * yx;
        };
        const h = w / 50;
        return Array.from({ length: 100 }, (_, i) => -w + (i + 0.5) * h).reduce(
          (sum, mid) => sum + GAUSS.reduce((s, [g, wt]) => s + ((wt * h) / 2) * density(mid + (g * h) / 2), 0),
          0,
        );
      });
      return e2 / e1;
    });
    const n4 = 20000;
    const a4 = (2 * w) / n4;
    const [s1, s2] = shapes.map((f) =>
      Array.from({ length: n4 }, (_, j) => (T4 / a4) * (f(-w + (j + 1) * a4) - f(-w + j * a4)) ** 2).reduce((x, y) => x + y, 0),
    );
    const ratio4 = agree(
      agree(ratios.reduce((a, b) => agree(a, b, 'p4 不同 μ', 1e-6)), s2 / s1, 'p4 两种算法', 1e-6),
      Math.PI ** 2 / 8,
      'p4 能量之比',
      1e-6,
    );

    // p4 第二个数：高 1、宽 2 的绳分成 n 段，两脚为 0，峰在第 k 个格点。能量是 Σ(增量)²/h，三角形的是 2。
    const n = 40;
    const h4 = 2 / n;
    const energy = (y: number[]): number => y.slice(1).reduce((s, yi, i) => s + (yi - y[i]) ** 2 / h4, 0);
    const best = Array.from({ length: n - 1 }, (_, i) => i + 1).map((k) => {
      const fixed = (j: number): number | null => (j === 0 || j === n ? 0 : j === k ? 1 : null);
      const A4 = Array.from({ length: n + 1 }, (_, r) =>
        Array.from({ length: n + 1 }, (_, c) => (fixed(r) !== null ? Number(r === c) : r === c ? 2 : Math.abs(r - c) === 1 ? -1 : 0)),
      );
      return energy(solve(A4, Array.from({ length: n + 1 }, (_, r) => fixed(r) ?? 0))!);
    });
    const triangle = energy(Array.from({ length: n + 1 }, (_, j) => 1 - Math.abs(j * h4 - 1)));
    const least = Math.min(...best) / triangle;
    const rnd = random(1006);
    const side = (m: number, amount: number): number[] => {
      const steps = Array.from({ length: m }, () => rnd() * 1.4 - 0.2);
      const shift = (amount - steps.reduce((a, b) => a + b, 0)) / m;
      return steps.map((s) => s + shift);
    };
    for (let i = 0; i < 2000; i++) {
      const k = 1 + Math.floor(rnd() * (n - 1));
      const y = [0];
      for (const s of [...side(k, 1), ...side(n - k, -1)]) y.push(y[y.length - 1] + s);
      if (energy(y) < triangle * (1 - 1e-9)) throw new Error('p4 找到比三角形更省的形状');
    }
    const p4 = [ratio4, agree(least, 1, 'p4 最省的形状')];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
