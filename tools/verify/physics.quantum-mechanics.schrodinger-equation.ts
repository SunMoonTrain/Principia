// 独立验算 physics.quantum-mechanics.schrodinger-equation 的 p1–p4（简单题、中等题）。
// 不用讲解里的概率流公式、两列波的结论、例 2 的能量公式：
// p1 把实部、虚部分开，由 u、w 的差分算 (ħ/m)(u w' − w u')；再让一小段波函数照方程走一小步，从区间里概率的增减反推流；
// p2 取谐振势（取 ħ = m = ω = 1）里几个精确解，用差分检查方程，逐条找反例；
// p3 把相位按时间一小步一小步累加，在脉冲的最大值上二分；
// p4 在每个 x 上用差分算「局部能量」(−(ħ²/2m)ψ''+Vψ)/ψ，再用打靶法独立解出最低两个能级。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.schrodinger-equation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Wave = (x: number, t: number) => C;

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

// ---------- 谐振势 V = x²/2（ħ = m = ω = 1）里的精确解 ----------
const V = (x: number) => (x * x) / 2;
const phi0 = (x: number) => Math.PI ** -0.25 * Math.exp(-(x * x) / 2);
const phi1 = (x: number) => Math.SQRT2 * x * phi0(x);
const phi2 = (x: number) => ((2 * x * x - 1) / Math.SQRT2) * phi0(x);
const state = (c: readonly C[]): Wave => (x, t) =>
  [phi0, phi1, phi2].reduce<C>((sum, phi, n) => add(sum, mul(mul(c[n], expi(-(n + 0.5) * t)), [phi(x), 0])), [0, 0]);

const H = 1e-3;
const ddx = (psi: Wave, x: number, t: number): C => scale(1 / (2 * H), add(psi(x + H, t), scale(-1, psi(x - H, t))));
const ddt = (psi: Wave, x: number, t: number): C => scale(1 / (2 * H), add(psi(x, t + H), scale(-1, psi(x, t - H))));
const d2x = (psi: Wave, x: number, t: number): C =>
  scale(1 / (H * H), add(add(psi(x + H, t), psi(x - H, t)), scale(-2, psi(x, t))));
/** 方程两边之差的模，在一批点上取最大。 */
function residual(psi: Wave): number {
  let worst = 0;
  for (const t of [-1.3, 0, 0.4, 2.1]) {
    for (let x = -3; x <= 3; x += 0.37) {
      const left = mul([0, 1], ddt(psi, x, t));
      const right = add(scale(-0.5, d2x(psi, x, t)), scale(V(x), psi(x, t)));
      worst = Math.max(worst, Math.sqrt(abs2(add(left, scale(-1, right)))));
    }
  }
  return worst;
}
const flow = (psi: Wave, x: number, t: number) => mul(conj(psi(x, t)), ddx(psi, x, t))[1];
const inside = (psi: Wave, a: number, b: number, t: number) => simpson((x) => abs2(psi(x, t)), a, b);

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.schrodinger-equation',
  notes: {
    p1: '把 ψ 分成实部 u、虚部 w，差分算 (ħ/m)(u w′ − w u′)，得 1.737；再让 V = 0 的 ψ 按 ∂ψ/∂t = (iħ/2m)ψ″ 变，用一段平滑延拓的波函数核对「左边区间概率的减少率」等于同一个数。漏掉系数的模的平方得 6.95，用实部 2 得 0.579，用 |2+6i| 得 1.83，只用振幅 0.5 不平方得 3.47，都在容差以外。',
    p2: '谐振势里取三个最低态的叠加当例子。A 用两个解在 t = 0 差一个因子 i，查以后各时刻仍差 i（对）；B ψ* 代进方程，残差超过 0.1（错）；C 乘 e^{iκx}，概率密度不变，j 处处增加 κ|ψ|²（对）；D 取 t = 0 时是实函数的叠加，那一刻 j 处处是 0，过一会儿区间里的概率变了（错，这个例子在整条直线上、满足全部条件）；解答里的自由高斯波包另验一遍：满足方程，有限时间里有同一个 g 管住，t = 0 时各处的流是 0 而概率密度不是 0，以后中间一段的概率越来越小；E φ(x,t) = ψ*(x,−t) 的残差是 0（对）。',
    p3: '把 V(t) 分成小段累加相位 eVΔt/ħ，两筒相位差等于 2π×0.30 时二分出最大值 1.2408 μV。忘记三角形的二分之一（当成一直是最大值）得 0.620，把 ħ 当 h 用（漏 2π）得 0.197，都在容差以外。',
    p4: '用差分算局部能量，在许多 x 上都一样，说明题给的两个波函数确实是解；再用打靶法从 x = 0 起独立解出最低两个能级，和局部能量相符。差 / h = 119.6 GHz。把 E₂ 当成 E₁/2 得 79.7，只用 E₂ 或只用 E₁ 得 39.9、159.5，都在容差以外。',
  },
  compute() {
    // ---------- p1（以 1e14 s⁻¹ 为单位）----------
    const hbarOverM = 1.158e-4; // m²/s
    const nm = 1e-9;
    const c1: C = [0.3, 0.4];
    const wave1 = (x: number): C => mul(c1, add([1, 0], scale(x, [2, 6]))); // x 用 nm，ψ 用 nm^{-1/2}
    const h1 = 1e-6;
    const [u0, w0] = wave1(0);
    const du = (wave1(h1)[0] - wave1(-h1)[0]) / (2 * h1);
    const dw = (wave1(h1)[1] - wave1(-h1)[1]) / (2 * h1);
    const p1 = (hbarOverM * (u0 * dw - w0 * du)) / (nm * nm) / 1e14;
    // 核对：ψ = c·exp((2+6i)x − 3x²) 在 0 附近一阶项相同，左边 (−∞,0] 里概率的减少率应等于流
    const smooth = (x: number): C => mul(c1, scale(Math.exp(2 * x - 3 * x * x), expi(6 * x)));
    const h2 = 1e-4;
    const rate = simpson((x) => {
      const second = scale(1 / (h2 * h2), add(add(smooth(x + h2), smooth(x - h2)), scale(-2, smooth(x))));
      const dpsi = mul([0, 0.5], second); // (iħ/2m)ψ″，ħ/m 先取 1
      return 2 * (smooth(x)[0] * dpsi[0] + smooth(x)[1] * dpsi[1]);
    }, -6, 0, 6000);
    agree((-rate * hbarOverM) / (nm * nm) / 1e14, p1, 'p1：左边区间概率的减少率等于流', 1e-4);

    // ---------- p2 ----------
    const psi = state([[0.6, 0.1], [0.3, -0.5], [0.2, 0.4]]);
    check(residual(psi) < 1e-4, 'p2：例子满足方程');
    agree(inside(psi, -10, 10, 0), inside(psi, -10, 10, 1.7), 'p2：总概率不变', 1e-9);
    const psiI = state([mul([0, 1], [0.6, 0.1]), mul([0, 1], [0.3, -0.5]), mul([0, 1], [0.2, 0.4])]);
    const times = [0.3, 1.1, 4.7];
    const xs = [-2.2, -0.6, 0.35, 1.4];
    const optA = times.every((t) => xs.every((x) => Math.sqrt(abs2(add(psiI(x, t), scale(-1, mul([0, 1], psi(x, t)))))) < 1e-12));
    const optB = residual((x, t) => conj(psi(x, t))) < 1e-4;
    check(residual((x, t) => conj(psi(x, t))) > 0.1, 'p2 B：ψ* 不满足原方程');
    const kappa = 0.8;
    const boosted: Wave = (x, t) => mul(expi(kappa * x), psi(x, t));
    const optC = times.every((t) => xs.every((x) =>
      Math.abs(abs2(boosted(x, t)) - abs2(psi(x, t))) < 1e-12
      && Math.abs(flow(boosted, x, t) - flow(psi, x, t) - kappa * abs2(psi(x, t))) < 1e-5));
    const realAtZero = state([[Math.SQRT1_2, 0], [Math.SQRT1_2, 0], [0, 0]]);
    check(xs.every((x) => Math.abs(flow(realAtZero, x, 0)) < 1e-9), 'p2 D：t = 0 时流处处是 0');
    const before = inside(realAtZero, 0, 1, 0);
    const after = inside(realAtZero, 0, 1, 1);
    const optD = Math.abs(after - before) < 1e-6;
    // 解答里 D 的反例：V = 0，ψ = (1+iτ)^{-1/2} exp(−x²/[2(1+iτ)])（ħ = m = d = 1，τ = t）
    const gauss: Wave = (x, t) => {
      const mod2 = 1 + t * t;
      const inv: C = [1 / mod2, -t / mod2]; // 1/(1+it)
      const expo = scale((-x * x) / 2, inv);
      return scale(mod2 ** -0.25 * Math.exp(expo[0]), expi(expo[1] - Math.atan(t) / 2));
    };
    for (const t of [-0.7, 0, 0.5, 2]) {
      for (let x = -3; x <= 3; x += 0.37) {
        const gap = add(mul([0, 1], ddt(gauss, x, t)), scale(0.5, d2x(gauss, x, t)));
        check(Math.sqrt(abs2(gap)) < 1e-4, 'p2 D：高斯波包满足自由粒子的方程');
      }
      agree(inside(gauss, -40, 40, t), Math.sqrt(Math.PI), 'p2 D：高斯波包的总概率不变', 1e-9);
      // 有限时间 |t| ≤ 2 里，|ψ| 和 |∂ψ/∂x| 都不超过 (1+|x|)exp(−x²/10)，它在远处趋于 0
      for (let x = -12; x <= 12; x += 0.5) {
        const g = (1 + Math.abs(x)) * Math.exp((-x * x) / 10) * (1 + 1e-6) + 1e-9;
        check(Math.sqrt(abs2(gauss(x, t))) <= g && Math.sqrt(abs2(ddx(gauss, x, t))) <= g, 'p2 D：有同一个 g 管住');
      }
    }
    for (const x of [-2, -1, 0.5, 1, 2]) {
      check(Math.abs(flow(gauss, x, 0)) < 1e-9 && abs2(gauss(x, 0)) > 0.01, 'p2 D：t = 0 时流是 0，概率密度不是 0');
      agree(flow(gauss, x, 1.5), (abs2(gauss(x, 1.5)) * x * 1.5) / (1 + 1.5 ** 2), 'p2 D：以后流向两边', 1e-4);
    }
    const middle = [0, 0.5, 1, 2].map((t) => inside(gauss, -1, 1, t));
    check(middle.every((p, i) => i === 0 || p < middle[i - 1] - 0.01), 'p2 D：中间一段的概率越来越小');
    const optE = residual((x, t) => conj(psi(x, -t))) < 1e-4;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（μV）----------
    const hbar = 6.626e-34 / (2 * Math.PI);
    const charge = 1.602e-19;
    const tau = 2.0e-9;
    const phase = (peak: number) => {
      const n = 20000;
      const dt = tau / n;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const s = (i + 0.5) / n;
        sum += ((charge * peak * (s < 0.5 ? 2 * s : 2 - 2 * s)) / hbar) * dt;
      }
      return sum;
    };
    const p3 = bisect((v) => phase(v * 1e-6) / (2 * Math.PI) - 0.3, 0, 10);

    // ---------- p4（GHz）----------
    const A = 0.0381; // ħ²/2m，eV·nm²
    const b = 7.6;
    const V4 = (x: number) => (-2 * A) / (b * x);
    const ground = (x: number) => x * Math.exp(-x / b);
    const second = (x: number) => x * (1 - x / (2 * b)) * Math.exp(-x / (2 * b));
    const local = (f: (x: number) => number, x: number) => {
      const h = 1e-3;
      return (-A * (f(x + h) + f(x - h) - 2 * f(x))) / (h * h) / f(x) + V4(x);
    };
    const e1 = local(ground, 3);
    const e2 = local(second, 3);
    for (const x of [1, 5, 9, 22, 40]) {
      agree(local(ground, x), e1, 'p4 最低态的局部能量处处相同', 1e-4);
      agree(local(second, x), e2, 'p4 第二个态的局部能量处处相同', 1e-4);
    }
    // 打靶：u'' = (V − E)u/A，从 0 出发，看远处的符号
    const shoot = (E: number) => {
      const step = 0.01;
      let u = 0;
      let du4 = 1;
      let x = 0;
      const acc = (at: number, y: number) => (at < 1e-12 ? -2 / b : ((V4(at) - E) * y) / A);
      for (let i = 0; i < 16000 && Math.abs(u) < 1e6; i++) {
        const k1 = acc(x, u);
        const k2 = acc(x + step / 2, u + (step / 2) * du4);
        const k3 = acc(x + step / 2, u + (step / 2) * du4 + ((step * step) / 4) * k1);
        const k4 = acc(x + step, u + step * du4 + ((step * step) / 2) * k2);
        u += step * du4 + ((step * step) / 6) * (k1 + k2 + k3);
        du4 += (step / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        x += step;
      }
      return u;
    };
    agree(bisect(shoot, -7.5e-4, -5e-4), e1, 'p4 打靶法的最低能级', 1e-3);
    agree(bisect(shoot, -2.2e-4, -1.2e-4), e2, 'p4 打靶法的第二能级', 1e-3);
    const p4 = (e2 - e1) / 4.136e-15 / 1e9;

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
