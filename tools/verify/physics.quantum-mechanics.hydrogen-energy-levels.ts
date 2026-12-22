// 独立验算 physics.quantum-mechanics.hydrogen-energy-levels 的 p1–p4（简单题、中等题）。
// 不用讲解里的能级公式、简并度公式和递推式：径向方程直接用 RK4 从原点附近往外积，
// 数 u 的零点定能级（打靶法）。长度以 a_μ 为单位，能量以 2|E₁| 为单位（ħ = μ = ke² = 1）。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.hydrogen-energy-levels.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Potential = (r: number) => number;

/** −Z/r */
const coulomb = (Z: number): Potential => (r) => -Z / r;

/**
 * u″ = [l(l+1)/r² + 2V − 2E]u 从 r = h 积到 R，返回 u 的零点。
 * 起点只取随 r^{l+1} 趋于 0 的那一支；Z 是 r = 0 处 −Z/r 的系数（没有就写 0），用来把起点的下两项补上。
 */
function zeros(V: Potential, l: number, E: number, R: number, steps: number, Z = 0): number[] {
  const h = R / steps;
  const q = (r: number) => (l * (l + 1)) / (r * r) + 2 * V(r) - 2 * E;
  // u = r^{l+1}(1 + b₁r + b₂r²)，代进方程比两次系数
  const b1 = (-2 * Z) / (2 * l + 2);
  const b2 = (-2 * Z * b1 - 2 * E) / (2 * (2 * l + 3));
  let y = h * (1 + b1 * h + b2 * h * h);
  let v = l + 1 + (l + 2) * b1 * h + (l + 3) * b2 * h * h;
  const out: number[] = [];
  for (let i = 1; i < steps; i++) {
    const r = i * h;
    const [qa, qb, qc] = [q(r), q(r + h / 2), q(r + h)];
    const [y1, v1] = [v, qa * y];
    const [y2, v2] = [v + (h / 2) * v1, qb * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, qb * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, qc * (y + h * y3)];
    const next = y + (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    const slope = v + (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    if (next * y < 0) out.push(r + h * hermiteRoot(y, v * h, next, slope * h));
    [y, v] = [next, slope];
    if (Math.abs(y) > 1e100) [y, v] = [y * 1e-100, v * 1e-100]; // 只看符号，防溢出
  }
  return out;
}

/** 一格里（s 从 0 到 1）用两端的值和斜率插三次多项式，二分找零点。 */
function hermiteRoot(a: number, da: number, b: number, db: number): number {
  const f = (s: number) => a * (1 + 2 * s) * (1 - s) ** 2 + da * s * (1 - s) ** 2 + b * s * s * (3 - 2 * s) + db * s * s * (s - 1);
  let [lo, hi] = [0, 1];
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) * a > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 取定 l，节点数是 k 的束缚态能量：E 抬过它，R 以内的零点从 k 个变成 k + 1 个。 */
function level(V: Potential, l: number, k: number, R: number, steps: number, from: number, to: number, Z = 0): number {
  let [lo, hi] = [from, to];
  for (let i = 0; i < 45; i++) {
    const mid = (lo + hi) / 2;
    if (zeros(V, l, mid, R, steps, Z).length <= k) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 照题面的位数四舍五入。 */
const sig = (x: number, n: number): number => Number(x.toPrecision(n));

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.hydrogen-energy-levels',
  notes: {
    p1: '打靶：l 从 0 到 56 逐个数，能量在 −1/5000 上下各 1% 之间有几级。l = 0 到 49 各一级，l ≥ 50 一级也没有，最大的 l 是 49，m 有 99 种，各 l 的 2l + 1 加起来是 2500。常见错：98、100、2450（漏一个 l）、5000（把自旋算上）都不等。',
    p2: 'A 打靶：能量 −1/50 处 l = 4 有一级、l = 5 没有（对）；B 5d 的零点是 2 个（错）；C 2s、2p 能量相同，组合在 (r, θ) 网格上的值排成的矩阵秩是 2，拆不成一个 r 的函数乘一个角度的函数（对）；D Z = 2 时 2s、2p 能量相同（对）；E 换成 r²/2 和 −8e^{−r²/4}，n_r + l = 1 的两级能量不同（错）。',
    p3: '打靶：E = −1/32、l = 1，u 的两个零点直接插值读出。和 x² − 20x + 80 = 0 的根一致。常见错：用成 4s（l = 0）的节点、长度写成 ρ（除以 4 或 2）都判错。',
    p4: '打靶求出最低两级之差是最低一级的 3/4，乘上约化质量的 206.77/207.77，一半给一个光子。常见错：不改质量 243.0、一个光子 122.1、约化质量乘反 241.8 都判错。',
  },
  compute() {
    const H = coulomb(1);

    // ---------- p1 ----------
    const E50 = -1 / 5000;
    const perL = Array.from({ length: 57 }, (_, l) => {
      const count = (E: number) => zeros(H, l, E, 9000, 90000, 1).length;
      return count(E50 * 0.99) - count(E50 * 1.01);
    });
    check(perL.every((c) => c === 0 || c === 1), 'p1：每个 l 至多一级');
    const allowed = perL.flatMap((c, l) => (c === 1 ? [l] : []));
    const lMax = Math.max(...allowed);
    let mCount = 0;
    for (let m = -lMax; m <= lMax; m++) mCount++;
    const states = allowed.reduce((s, l) => s + 2 * l + 1, 0);
    // 确实同在 E50：挑三个 l 二分出能量
    for (const l of [0, 20, 49]) {
      agree(level(H, l, 49 - l, 9000, 90000, E50 * 1.02, E50 * 0.98, 1), E50, `p1：l = ${l} 的能量`, 1e-4);
    }

    // ---------- p2 ----------
    const inWindow = (l: number, n: number) =>
      zeros(H, l, (-1 / (2 * n * n)) * 0.98, 40 * n, 8000 * n, 1).length - zeros(H, l, (-1 / (2 * n * n)) * 1.02, 40 * n, 8000 * n, 1).length;
    const A = inWindow(4, 5) === 1 && inWindow(5, 5) === 0;
    const nodes5d = zeros(H, 2, (-1 / 50) * 1.0001, 120, 60000, 1).length;
    const B = nodes5d === 4;
    const E2s = level(H, 0, 1, 40, 40000, -0.2, -0.08, 1);
    const E2p = level(H, 1, 0, 40, 40000, -0.2, -0.08, 1);
    // 组合：f(r) + g(r)cosθ，f、g 是满足径向方程的 2s、2p（代进方程差分核一遍），2×2 子式不为 0 就拆不开
    const f = (r: number) => (1 - r / 2) * Math.exp(-r / 2);
    const g = (r: number) => r * Math.exp(-r / 2);
    for (const [R, l] of [[f, 0], [g, 1]] as const) {
      for (const r of [0.7, 1.9, 5.3]) {
        const d = 1e-3;
        const w = (x: number) => x * R(x);
        const second = (w(r + d) - 2 * w(r) + w(r - d)) / (d * d);
        agree(second, ((l * (l + 1)) / (r * r) - 2 / r + 1 / 4) * w(r), 'p2：C 用的 2s、2p 满足方程', 1e-5);
      }
    }
    const psi = (r: number, th: number) => f(r) + (g(r) / 2) * Math.cos(th);
    const minor = psi(1, 0.4) * psi(3, 2) - psi(1, 2) * psi(3, 0.4);
    const C = Math.abs(E2s - E2p) < 1e-6 && Math.abs(minor) > 1e-3;
    const he = coulomb(2);
    const D = Math.abs(level(he, 0, 1, 20, 40000, -0.8, -0.3, 2) - level(he, 1, 0, 20, 40000, -0.8, -0.3, 2)) < 1e-5;
    const osc: Potential = (r) => (r * r) / 2;
    const gauss: Potential = (r) => -8 * Math.exp((-r * r) / 4);
    const E = ([[osc, 0, 8], [gauss, -8, 0]] as const).every(([V, lo, hi]) =>
      Math.abs(level(V, 0, 1, 9, 9000, lo, hi) - level(V, 1, 0, 9, 9000, lo, hi)) < 1e-3);
    const p2 = chosen([A, B, C, D, E]);

    // ---------- p3 ----------
    const p3 = zeros(H, 1, -1 / 32, 25, 50000, 1);
    check(p3.length === 2, 'p3：两个节点');
    const right = (x: number, a: number, rel: number, abs = 1e-9) => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
    // 照题面填 5.53、14.5：默认容差过不了的话题里要自己写
    check(right(sig(p3[0]!, 3), p3[0]!, 5e-3) && right(sig(p3[1]!, 3), p3[1]!, 5e-3), 'p3：照题面位数填，5e-3 以内');
    const p3s = zeros(H, 0, -1 / 32 * 1.0000001, 40, 40000, 1);
    check(p3s.every((x) => p3.every((y) => !right(x, y, 1e-2))), 'p3：用成 4s 的节点判错');

    // ---------- p4 ----------
    const E1 = level(H, 0, 0, 30, 60000, -0.6, -0.4, 1);
    const E2 = level(H, 0, 1, 50, 100000, -0.15, -0.11, 1);
    const gap = (E2 - E1) / -E1;
    const reduced = 206.77 / (206.77 + 1); // μ / m_e
    const lambda = (scale: number, photons: number) => ((2.998e8 * photons) / (3.28984e15 * scale * gap)) * 1e9;
    const p4 = lambda(reduced, 2);
    check(right(sig(p4, 4), p4, 5e-4), 'p4：照题面位数填');
    for (const wrong of [lambda(1, 2), lambda(reduced, 1), lambda(1 / reduced, 2)]) check(!right(sig(wrong, 4), p4, 2e-3), 'p4：常见错答判错');

    return {
      p1: { type: 'tuple', value: [mCount, states] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
