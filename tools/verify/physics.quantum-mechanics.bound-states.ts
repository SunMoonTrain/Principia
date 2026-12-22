// 独立验算 physics.quantum-mechanics.bound-states 的 p1–p4（简单题、中等题）。
// 不套「ψ、ψ′ 连续就列两个方程」「V = E + (ħ²/2m)ψ″/ψ」这两条现成的办法，一律对 ψ″ = (V − E)ψ/K（K = ħ²/2m）数值积分：
// p1 从左边远处带着 3e^{2x} 一步步积过跳跃点，再由右边两处的值拟合出 cos4x、sin4x 的系数；
// p2 造几个具体的势（方的、不对称的、三角的、带墙的、双阱），打靶求能级，逐条找反例；
// p3 每一段里调 E − V，使积出来的 |ψ|² 相邻两个峰正好隔 12.0 nm、16.0 nm，再从接头的零点往两边积，比两边的峰高；
// p4 用差分求 ψ″/ψ 得 V − E，扫出最低处。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.bound-states.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Potential = (x: number) => number;
type Point = { x: number; y: number; v: number };

/** 从 x0 积到 x1（可以往左），四阶龙格-库塔法；V 的跳跃点要落在格点上。每一步取这一步里面的 V，不取端点上的。 */
function integrate(V: Potential, E: number, K: number, x0: number, x1: number, y0: number, v0: number, steps: number): Point[] {
  const h = (x1 - x0) / steps;
  let [y, v] = [y0, v0];
  const path: Point[] = [{ x: x0, y, v }];
  const inside = 1e-9 * h;
  for (let i = 0; i < steps; i++) {
    const x = x0 + i * h;
    const [a, b, c] = [x + inside, x + h / 2, x + h - inside].map((s) => (V(s) - E) / K) as [number, number, number];
    const [y1, v1] = [v, a * y];
    const [y2, v2] = [v + (h / 2) * v1, b * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, b * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, c * (y + h * y3)];
    y += (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v += (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    path.push({ x: x + h, y, v });
  }
  return path;
}

const last = (p: Point[]) => p[p.length - 1]!;

/** 两头从远处收住的解在中间接缝处的朗斯基行列式（按两边的大小除过），为 0 就是能级。 */
function mismatch(V: Potential, E: number, K: number, L: number, wallAtZero = false): number {
  const n = 2400;
  const far = (x: number) => Math.sqrt(Math.max(V(x) - E, 1e-12) / K);
  const left = wallAtZero ? last(integrate(V, E, K, 0, L / 8, 0, 1, n / 4)) : last(integrate(V, E, K, -L, 0, 1e-12, 1e-12 * far(-L), n));
  const right = wallAtZero
    ? last(integrate(V, E, K, L, L / 8, 1e-12, -1e-12 * far(L), n))
    : last(integrate(V, E, K, L, 0, 1e-12, -1e-12 * far(L), n));
  return (left.y * right.v - left.v * right.y) / Math.hypot(left.y, left.v) / Math.hypot(right.y, right.v);
}

/** 在 [lo, hi] 里扫出全部能级。 */
function levels(V: Potential, K: number, L: number, lo: number, hi: number, wallAtZero = false): number[] {
  const f = (E: number) => mismatch(V, E, K, L, wallAtZero);
  const found: number[] = [];
  const N = 240;
  let prev = f(lo);
  for (let i = 1; i <= N; i++) {
    const E = lo + ((hi - lo) * i) / N;
    const now = f(E);
    if (prev * now < 0) {
      let [a, b] = [E - (hi - lo) / N, E];
      for (let j = 0; j < 40; j++) {
        const m = (a + b) / 2;
        if (f(a) * f(m) <= 0) b = m;
        else a = m;
      }
      found.push((a + b) / 2);
    }
    prev = now;
  }
  return found;
}

/** 一段常数势里，|ψ|² 相邻两个峰的距离（从零点出发积）。 */
function peakGap(excess: number, K: number): number {
  const p = integrate(() => 0, excess, K, 0, 80, 0, 1, 8000);
  const peaks: number[] = [];
  for (let i = 1; i < p.length; i++) {
    const [s, t] = [p[i - 1]!, p[i]!];
    if (s.v * t.v < 0) peaks.push(s.x + ((t.x - s.x) * s.v) / (s.v - t.v)); // ψ′ 过零处 |ψ|² 最大
  }
  return peaks[1]! - peaks[0]!;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.bound-states',
  notes: {
    p1: '从 x = −3 积过跳跃点，拟合得 3.000、1.500。C 常见的错：漏掉除以 4 得 6，把 e^{2x} 的导数当成 1 得 0.75，都在容差以外。',
    p2: 'A 三个势（方的、不对称两台阶的、三角的）的能级都落在 (−5, 0) 里，−5 以下没有，E = 0 和 E > 0 时阱外不衰减（对）；B 半边是墙的三角阱、方阱，墙上 ψ 的左右斜率差不趋于 0，|ψ|² 的趋于 0（对）；C 同样这些能级都低于阱外的 V（错）；D 不对称双阱最低两级不相等，每一级从左积和从右积的解成比例（错）；E 跳跃点两侧 |ψ|² 的斜率相等（错）。',
    p3: '调到峰距 12.0、16.0 nm，得势能差 49.78 meV、峰高比 1.778，填 49.8、1.78。把峰距当成整个波长得 199，把两段的高低弄反得 −49.8，比值不平方得 1.33，倒过来得 0.5625，都在容差以外。',
    p4: '差分求 V − E，最低在 |x| = b，E − V_min = 0.3048 eV，填 0.305。只拿 x = 0 处的 V 比得 0，忘了因子 2 得 0.152，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    // K = 1，E = 0：左边 V = 4，右边 V = −16
    const V1: Potential = (x) => (x < 0 ? 4 : -16);
    const start = 3 * Math.exp(-6);
    const at0 = last(integrate(V1, 0, 1, -3, 0, start, 2 * start, 3000));
    const right = integrate(V1, 0, 1, 0, 1, at0.y, at0.v, 1000);
    const [s, t] = [right[300]!, right[800]!];
    const det = Math.cos(4 * s.x) * Math.sin(4 * t.x) - Math.sin(4 * s.x) * Math.cos(4 * t.x);
    const p1: [number, number] = [
      (s.y * Math.sin(4 * t.x) - t.y * Math.sin(4 * s.x)) / det,
      (Math.cos(4 * s.x) * t.y - Math.cos(4 * t.x) * s.y) / det,
    ];

    // ---------- p2（eV、nm）----------
    const K2 = 0.0381;
    const wells: Potential[] = [
      (x) => (Math.abs(x) < 0.5 ? -5 : 0),
      (x) => (x > -0.5 && x < 0 ? -5 : x >= 0 && x < 0.4 ? -2 : 0),
      (x) => (Math.abs(x) < 0.6 ? -5 * (1 - Math.abs(x) / 0.6) : 0),
    ];
    const found = wells.map((V) => levels(V, K2, 2, -8, -0.02));
    check(found.every((e) => e.length > 0), 'p2：三个势都有束缚态');
    // E ≥ 0 时阱外 V = 0：从阱边往外积，|ψ|² 在 [L, 2L] 里的积分不比 [0, L] 里小，收不住
    const spreads = [0, 0.3, 2].every((E) =>
      ([[1, 0], [0, 1], [1, -1]] as const).every(([y, v]) => {
        const p = integrate(() => 0, E, K2, 0, 80, y, v, 8000).map((q) => q.y * q.y);
        const sum = (a: number, b: number) => p.slice(a, b).reduce((u, w) => u + w, 0);
        return sum(4000, 8000) > 0.9 * sum(0, 4000);
      }),
    );
    const optA = found.flat().every((E) => E > -5 && E < 0) && spreads;
    const optC = found.flat().every((E) => E > 0); // 阱外 V = 0，E 要高于每一处

    // B：x = 0 是墙
    const walled: Potential[] = [(x) => 3 * x, (x) => (x < 0.5 ? -5 : 0)];
    const optB = walled.every((V, i) => {
      const E = levels(V, K2, 4, i === 0 ? 0.1 : -4.9, i === 0 ? 3 : -0.1, true)[0]!;
      const slope = (power: 1 | 2) => [1e-2, 1e-3, 1e-4].map((d) => last(integrate(V, E, K2, 0, d, 0, 1, 50)).y ** power / d);
      const [psi, density] = [slope(1), slope(2)];
      return psi.every((q) => q > 0.5) && density[2]! < 1e-3 && density[2]! < density[1]! && density[1]! < density[0]!;
    });

    // D：不对称双阱
    const double: Potential = (x) => (x > -0.8 && x < -0.2 ? -5 : x > 0.2 && x < 0.8 ? -4.9 : 0);
    const pair = levels(double, K2, 2.4, -4.99, -0.02);
    check(pair.length >= 2, 'p2 D：双阱至少两级');
    const optD = !(pair[1]! - pair[0]! > 1e-4 && pair.every((E) => Math.abs(mismatch(double, E, K2, 2.4)) < 1e-6));

    // E：方阱右沿 x = 0.5 处 |ψ|² 两侧的斜率
    const E0 = found[0]![0]!;
    const path = last(integrate(wells[0]!, E0, K2, -2, 0.5, 1e-9, 1e-9 * Math.sqrt(-E0 / K2), 5000));
    const [y0, v0] = [1, path.v / path.y];
    const d = 1e-5;
    const inner = last(integrate(wells[0]!, E0, K2, 0.5, 0.5 - d, y0, v0, 20)).y;
    const outer = last(integrate(wells[0]!, E0, K2, 0.5, 0.5 + d, y0, v0, 20)).y;
    const optE = Math.abs((outer ** 2 - 1) / d - (1 - inner ** 2) / d) > 1e-2 * Math.abs(v0);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（eV、nm）----------
    const K3 = 1.66;
    const excess = (gap: number) => {
      let [lo, hi] = [0.01, 1];
      for (let i = 0; i < 45; i++) {
        const m = (lo + hi) / 2;
        if (peakGap(m, K3) > gap) lo = m;
        else hi = m;
      }
      return (lo + hi) / 2;
    };
    const [eL, eR] = [excess(12), excess(16)];
    const step: Potential = (x) => (x < 0 ? -eL : -eR);
    const top = (to: number) => Math.max(...integrate(step, 0, K3, 0, to, 0, 1, 8000).map((q) => q.y * q.y));
    const p3: [number, number] = [1000 * (eL - eR), top(40) / top(-40)];

    // ---------- p4（eV、nm）----------
    const K4 = 0.0381;
    const b = 0.5;
    const psi = (x: number) => Math.exp(-(x ** 4) / (4 * b ** 4));
    const D = 1e-3;
    const VminusE = (x: number) =>
      (K4 * (16 * (psi(x + D) + psi(x - D)) - (psi(x + 2 * D) + psi(x - 2 * D)) - 30 * psi(x))) / (12 * D * D * psi(x));
    let low = 0;
    for (let x = -1; x <= 1; x += 1e-4) low = Math.min(low, VminusE(x));
    agree(low, VminusE(b), 'p4：最低处在 |x| = b', 1e-6);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: -low },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
