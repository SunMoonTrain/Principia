// 独立验算 physics.quantum-mechanics.momentum-operator 的 p1–p4（简单题、中等题）。
// 波函数一律当成一对实数（实部、虚部），导数用差分，积分用辛普森法，不用讲解里的 ∫|ψ′|² 公式和原函数：
// p1 直接按概率密度积分，再按这个密度抽样模拟；
// p2 取 ħ = m = 1，拿谐振势里的精确解、不同宽度的高斯函数和几个试探函数逐条找反例；
// p3 取一个铺开几十微米的高斯函数当 φ，真的叠加出 ψ，算 ∫ψ*(−iħψ′)dx，不丢干涉项；
// p4 用 −(ħ²/2m)∫ψψ″dx 算（两端 ψ = 0，端点的尖角没有贡献），再用动量分布 ∫p²|ψ̃(p)|²dp 核对。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.momentum-operator.ts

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

function simpson(f: (x: number) => number, a: number, b: number, n = 4000): number {
  const step = (b - a) / n;
  let sum = f(a) + f(b);
  for (let i = 1; i < n; i++) sum += (i % 2 === 1 ? 4 : 2) * f(a + i * step);
  return (sum * step) / 3;
}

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

// ---------- ħ = 1 的算符，差分实现 ----------
const H = 1e-3;
const X = (f: Fn): Fn => (x) => scale(x, f(x));
const P = (f: Fn): Fn => (x) => mul([0, -1], scale(1 / (2 * H), add(f(x + H), scale(-1, f(x - H)))));
const sum = (...fs: Fn[]): Fn => (x) => fs.reduce<C>((acc, f) => add(acc, f(x)), [0, 0]);
const times = (s: number, f: Fn): Fn => (x) => scale(s, f(x));
const K = (f: Fn): Fn => times(0.5, P(P(f)));
/** ∫ψ* (Âψ) dx */
function mean(op: (f: Fn) => Fn, psi: Fn, R = 12): C {
  const g = op(psi);
  const at = (x: number) => mul(conj(psi(x)), g(x));
  return [simpson((x) => at(x)[0], -R, R), simpson((x) => at(x)[1], -R, R)];
}
const gauss = (s: number, k: number): Fn => (x) =>
  scale((Math.PI * s * s) ** -0.25 * Math.exp((-x * x) / (2 * s * s)), expi(k * x));

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.momentum-operator',
  notes: {
    p1: '实部、虚部分开算 |ψ|²，辛普森法得总概率 1、⟨x⟩ = 2.5 nm；再按这个密度抽 40 万个点核对。常见错答：概率最大处 2a/3 = 2.67，正中 2.0，忘记平方（按 x²(a−x) 加权）得 2.4，都在容差以外。',
    p2: 'A 取谐振势里第 0、第 2 个态的叠加：⟨p⟩ 一直是 0，中间一段的概率却在变（错）；B 取三个实函数乘复常数，⟨p⟩ 都是 0（对）；C 两个宽度不同的高斯函数乘同一个 e^{ikx}，⟨p⟩ 相同、⟨K⟩ 不同（错）；D 在几个试探函数上两边相差 −iħβf（错）；E 在同样的试探函数上两边相同（对）。',
    p3: '取 φ 为 |φ| 宽 10、20、40 μm 的高斯函数，真的叠加出 ψ，丢掉的干涉项小到看不出；差分算 ∫ψ*(−iħψ′)dx 再除以 m，得 3.531 mm/s。把 2ħk 当成 ħk 得 1.77，漏乘 0.30 得 11.8，把 0.30 平方得 1.06，用 0.70 得 8.24，都在容差以外。',
    p4: '用 −∫ψψ″dx 算得 17.44 pK，用动量分布 ∫p²|ψ̃|²dp 核对（在 |p| 有限处截断，差 1% 以内）。漏掉二分之一得 34.9，忘记归一化、把 2b 当 b 得 69.8 或 4.36，折合温度多除一个二分之一得 34.9，都在容差以外。',
  },
  compute() {
    // ---------- p1（nm）----------
    const a = 4;
    const q = 5;
    const psi1: Fn = (x) => scale(Math.sqrt(105 / a ** 7) * x * x * (a - x), expi(q * x));
    agree(simpson((x) => abs2(psi1(x)), 0, a), 1, 'p1：题给的 ψ 已经归一化', 1e-9);
    const p1 = simpson((x) => x * abs2(psi1(x)), 0, a);
    const rnd = random(30);
    const top = abs2(psi1((2 * a) / 3)) * 1.0001;
    let count = 0;
    let total = 0;
    while (count < 400000) {
      const x = a * rnd();
      if (top * rnd() < abs2(psi1(x))) {
        count += 1;
        total += x;
      }
    }
    check(Math.abs(total / count - p1) < 0.005, 'p1：抽样的平均值相符');

    // ---------- p2 ----------
    const phi0 = (x: number) => Math.PI ** -0.25 * Math.exp((-x * x) / 2);
    const phi2 = (x: number) => ((2 * x * x - 1) / Math.SQRT2) * phi0(x);
    const breathe = (t: number): Fn => (x) =>
      scale(Math.SQRT1_2, add(scale(phi0(x), expi(-0.5 * t)), scale(phi2(x), expi(-2.5 * t))));
    const inside = (psi: Fn) => simpson((x) => abs2(psi(x)), -0.7, 0.7);
    for (const t of [0, 0.3, 0.9, 1.4, 2.2]) check(Math.abs(mean(P, breathe(t))[0]) < 1e-9, 'p2 A：⟨p⟩ 一直是 0');
    const optA = [0.3, 0.9, 1.4].every((t) => Math.abs(inside(breathe(t)) - inside(breathe(0))) < 1e-3);

    const c: C = [0.6, -0.8];
    const reals: ((x: number) => number)[] = [
      phi0,
      (x) => (1 + x + 0.3 * x ** 3) * Math.exp(-((x - 1) ** 2) / 2),
      (x) => Math.sin(3 * x + 1) * Math.exp((-x * x) / 3),
    ];
    const optB = reals.every((g) => {
      const v = mean(P, (x) => scale(g(x), c));
      return Math.hypot(v[0], v[1]) < 1e-9;
    });

    const narrow = gauss(0.7, 2);
    const wide = gauss(1.5, 2);
    agree(mean(P, narrow)[0], mean(P, wide)[0], 'p2 C：两个状态的 ⟨p⟩ 相同', 1e-5);
    const optC = Math.abs(mean(K, narrow)[0] - mean(K, wide)[0]) < 1e-3;

    const beta = 0.9;
    const trials: Fn[] = [gauss(1, 0.4), (x) => [x ** 3 - x, Math.sin(2 * x)], (x) => scale(Math.exp(x / 2), expi(x * x))];
    const xs = [-1.3, -0.2, 0.45, 1.7];
    const same = (f: Fn, g: Fn, tol: number) => xs.every((x) => Math.sqrt(abs2(add(f(x), scale(-1, g(x))))) < tol);
    const B = (f: Fn) => sum(P(f), times(beta, X(f)));
    const right = (f: Fn) => sum(P(P(f)), times(2 * beta, X(P(f))), times(beta * beta, X(X(f))));
    const optD = trials.every((f) => same(B(B(f)), right(f), 1e-3));
    for (const f of trials) {
      check(same(B(B(f)), sum(right(f), (x) => mul([0, -beta], f(x))), 1e-3), 'p2 D：两边差 −iħβf');
    }
    const optE = trials.every((f) => same(P(K(f)), K(P(f)), 1e-6));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（mm/s）----------
    const h = 6.626e-34;
    const mass = 1.443e-25;
    const k3 = (2 * Math.PI) / 780.2e-9;
    const speed = (width: number) => {
      const env = (x: number) => (Math.PI * width * width) ** -0.25 * Math.exp((-x * x) / (2 * width * width));
      const psi: Fn = (x) => scale(env(x), add([Math.sqrt(0.7), 0], scale(Math.sqrt(0.3), mul(expi(1.1), expi(2 * k3 * x)))));
      const d = 1e-11;
      const L = 6 * width;
      const n = 2 * Math.ceil(L / 8e-9);
      const norm = simpson((x) => abs2(psi(x)), -L, L, n);
      agree(norm, 1, 'p3：干涉项的积分可以当作 0，ψ 归一化', 1e-6);
      // Re ψ*(−iħψ′) = ħ Im ψ*ψ′
      const flow = simpson((x) => {
        const dpsi = scale(1 / (2 * d), add(psi(x + d), scale(-1, psi(x - d))));
        return mul(conj(psi(x)), dpsi)[1];
      }, -L, L, n);
      return ((h / (2 * Math.PI)) * flow) / mass / 1e-3;
    };
    const p3 = speed(20e-6);
    agree(speed(10e-6), p3, 'p3：和 φ 铺开多宽无关', 1e-5);
    agree(speed(40e-6), p3, 'p3：和 φ 铺开多宽无关', 1e-5);

    // ---------- p4（pK）----------
    const hbar = 1.0546e-34;
    const kB = 1.381e-23;
    const b = 20e-6;
    const g4 = (u: number) => 1 - u * u; // u = x/b
    const n4 = simpson((u) => g4(u) ** 2, -1, 1);
    const dd = (u: number) => (g4(u + H) + g4(u - H) - 2 * g4(u)) / (H * H);
    const curve = -simpson((u) => g4(u) * dd(u), -1, 1) / n4; // −∫ψψ″，以 1/b² 为单位
    const p4 = ((hbar * hbar) / (2 * mass * b * b)) * curve / kB / 1e-12;
    // 动量分布：ψ̃(κ) = ∫g cos(κu)du，∫κ²ψ̃²/∫ψ̃²
    const ft = (kappa: number) => simpson((u) => g4(u) * Math.cos(kappa * u), -1, 1, 800);
    const top4 = simpson((kappa) => kappa * kappa * ft(kappa) ** 2, 0, 200, 4000);
    const bottom4 = simpson((kappa) => ft(kappa) ** 2, 0, 200, 4000);
    agree(top4 / bottom4, curve, 'p4：用动量分布算的 ⟨p²⟩ 相符', 1e-2);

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
