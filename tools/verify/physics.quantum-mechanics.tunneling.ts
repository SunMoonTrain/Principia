// 独立验算 physics.quantum-mechanics.tunneling 的 p1–p4（简单题、中等题）。
// 不套方势垒的 T 公式、厚垒近似的系数和共振的条件：
// 从右边远处写死的 e^{ikx} 出发，用复数的 (ψ, ψ′) 传过中间一段，再在左边拆成来、去两列，由概率流得 R、T。
// 厚垒的近似取「T 的指数渐近」：垒加厚两次，由 ln T 的差定斜率，再由垒很厚时的 T 倒推系数。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.tunneling.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const K = 0.0381; // ħ²/2mₑ，eV·nm²

/** 高 v、宽 a 的一段（v 可负），两边势能 0，质量处处一样。K = ħ²/2m。 */
function scatter(E: number, v: number, a: number, hb = K) {
  const k = Math.sqrt(E / hb);
  const c = (v - E) / hb; // ψ″ = cψ
  const s = Math.sqrt(Math.abs(c));
  // 右边缘 ψ = 1、ψ′ = ik，往左传 a；实部、虚部分开（方程是实的）
  let [p, q] = [1, a]; // cos/cosh(sa)，sin/sinh(sa)/s
  if (s * a > 1e-9) [p, q] = c > 0 ? [Math.cosh(s * a), Math.sinh(s * a) / s] : [Math.cos(s * a), Math.sin(s * a) / s];
  const y = [p, -q * k]; // ψ(0) = p·1 − q·ik
  const d = [-c * q, p * k]; // ψ′(0) = −cq + p·ik
  // ψ = A + B，ψ′ = ik(A − B)
  const over = [d[1]! / k, -d[0]! / k];
  const A2 = ((y[0]! + over[0]!) ** 2 + (y[1]! + over[1]!) ** 2) / 4;
  const B2 = ((y[0]! - over[0]!) ** 2 + (y[1]! - over[1]!) ** 2) / 4;
  const T = 1 / A2;
  const R = B2 / A2;
  agree(R + T, 1, 'R + T = 1', 1e-9);
  return { R, T };
}

function bisect(f: (x: number) => number, a: number, b: number): number {
  const sign = Math.sign(f(a));
  check(sign * f(b) < 0, '两端异号');
  for (let i = 0; i < 100; i++) {
    const m = (a + b) / 2;
    if (Math.sign(f(m)) === sign) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 垒很厚时 ln T = 常数 − slope·a。 */
function thick(E: number, v: number, a1: number, a2: number) {
  const [l1, l2] = [a1, a2].map((a) => Math.log(scatter(E, v, a).T)) as [number, number];
  const slope = (l1 - l2) / (a2 - a1);
  return { slope, front: Math.exp(l1 + slope * a1) };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.tunneling',
  notes: {
    p1: '由很厚的垒倒推指数和系数，近似值 2.740；准确的 T 是 2.736，四舍五入后一样。常见的错：指数漏了 2 得 102.6，漏掉系数得 0.714，都在容差以外。',
    p2: 'A 二十组随机的能量分布，透射的平均能量都高（对）；B 三种 E/V₀ 都约 2.2×10⁴（对）；C 宽度扫 0 到 60 个半波长，R 最大 0.0204（对）；D 质子的 T 是电子的 10⁻¹⁸⁰ 以下（错）；E R = 1 − T，几乎全部弹回（错）。',
    p3: '从 0 往上扫 T 的极大，第一个 T = 1 在 3.537 eV。常见的错：忘了减阱深得 1.50 或 13.5，取成 n = 2 得负数，都在容差以外。',
    p4: '由厚垒的 ln T 对宽度的斜率反求垒顶，4.610 eV；再由指数相同得 0.660 nm。常见的错：指数漏了 2 得 18.4，把两处的比弄反得 0.545，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const far = thick(3, 5, 1.6, 1.9);
    const p1 = far.front * Math.exp(-far.slope * 0.5) * 1e3;
    agree(p1, scatter(3, 5, 0.5).T * 1e3, 'p1：近似和准确', 5e-3);

    // ---------- p2 ----------
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const optA = Array.from({ length: 20 }).every(() => {
      const w = 0.2 + 4 * rnd(); // κ₀a
      const es = Array.from({ length: 5 }, () => 0.01 + 0.98 * rnd());
      const ts = es.map((e) => scatter(e, 1, w, 1).T);
      const mean = es.reduce((x, e) => x + e, 0) / es.length;
      const out = es.reduce((x, e, i) => x + e * ts[i]!, 0) / ts.reduce((x, t) => x + t, 0);
      return out > mean;
    });
    const optB = [0.1, 0.5, 0.9].every((e) => {
      const a = 10 / Math.sqrt(1 - e);
      const ratio = scatter(e, 1, a / 2, 1).T / scatter(e, 1, a, 1).T;
      return Math.abs(ratio - 2.2e4) < 0.05e4;
    });
    let maxR = 0;
    for (let i = 0; i <= 60000; i++) maxR = Math.max(maxR, scatter(4, 1, (i / 1000) * (Math.PI / Math.sqrt(3)), 1).R);
    const optC = maxR < 0.03;
    const optD = [0.1, 0.5, 0.9].some((e) => {
      const a = 5 / Math.sqrt(1 - e);
      return Math.abs((scatter(e, 1, a, 1 / 1836).T / scatter(e, 1, a, 1).T) * 1836 - 1) < 0.5;
    });
    const w6 = bisect((a) => scatter(0.5, 1, a, 1).T - 1e-6, 1, 30);
    const optE = scatter(0.5, 1, w6, 1).R < 0.5; // 弹回的不到一半才谈得上「大多停在垒里」
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const T3 = (E: number) => scatter(E, -10, 0.5).T;
    const h = 1e-3;
    let p3 = NaN;
    for (let E = 2 * h; E < 40; E += h) {
      if (!(T3(E) > T3(E - h) && T3(E) >= T3(E + h))) continue;
      const top = bisect((x) => T3(x + 1e-5) - T3(x - 1e-5), E - h, E + h);
      if (T3(top) < 1 - 1e-8) continue;
      p3 = top;
      break;
    }

    // ---------- p4 ----------
    // 电子的能量取 5 eV（只影响系数），垒顶高出 phi
    const slope = (phi: number) => thick(5, 5 + phi, 1.5, 2).slope;
    const phi1 = bisect((x) => slope(x) - 22, 1, 20);
    const phi2 = bisect((x) => slope(x) - 20, 1, 20);
    const gap = bisect((a) => slope(phi2) * a - slope(phi1) * 0.6, 0.1, 2);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [phi1, gap] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
