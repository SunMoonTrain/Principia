// 独立验算 physics.general-relativity.gravitational-waves 的 p1–p4（简单题、中等题）。
// 不套讲解的 h₊L/2、cos2φ：起点只有平面波的线元 ds² = c²dt² − (1+h₊)dx² − 2h×dxdy − (1−h₊)dy² − dz²。
// 静止的粒子坐标不动，由数值差分的 Γ^μ_{00} = 0 核；长度沿直线对线元积分；
// p1 直接量两条边的尺长；p2 每个选项用几组粒子逐个试；p3 由两台的读数反解 h₊、h×，再扫一遍取向；
// p4 用到达时间反求速度，对源的距离和晚发出的时间整片扫描。
// 单独运行：npx tsx tools/verify/physics.general-relativity.gravitational-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
/** 两种偏振的应变，自变量是 ct − z */
interface Wave { plus: (u: number) => number; cross: (u: number) => number }

const N = [0, 1, 2, 3];

function metric(w: Wave, x: V): M {
  const u = x[0] - x[3];
  const [p, c] = [w.plus(u), w.cross(u)];
  return [[1, 0, 0, 0], [0, -1 - p, -c, 0], [0, -c, -1 + p, 0], [0, 0, 0, -1]];
}

/** 坐标不动的粒子受到的 Γ_{μ00} = ∂_0 g_{μ0} − ½∂_μ g_{00}（指标已降下） */
function push(w: Wave, x: V): V {
  const e = 1e-4;
  const d = (i: number, a: number, b: number) => {
    const [p, m] = [x.slice(), x.slice()];
    p[i] += e;
    m[i] -= e;
    return (metric(w, p)[a][b] - metric(w, m)[a][b]) / (2 * e);
  };
  return N.map((m) => d(0, m, 0) - d(m, 0, 0) / 2);
}

/** 同一 t，a、b 两点之间的尺长减去没有波时的长度（直线，辛普森；用 expm1 免得相减丢位数） */
function stretch(w: Wave, t: number, a: V, b: V, n = 40): number {
  const d = a.map((v, i) => b[i] - v);
  const L0 = Math.hypot(...d);
  const f = (s: number) => {
    const g = metric(w, [t, ...a.map((v, i) => v + s * d[i])]);
    let extra = 0;
    // 只加 g + η 的部分，h 小到 10⁻²⁰ 也不丢
    const u = t - (a[2] + s * d[2]);
    const [p, c] = [w.plus(u), w.cross(u)];
    extra += p * d[0] * d[0] + 2 * c * d[0] * d[1] - p * d[1] * d[1];
    check(Math.abs(-N.slice(1).reduce((q, i) => q + N.slice(1).reduce((r, j) => r + g[i][j] * d[i - 1] * d[j - 1], 0), 0) - L0 ** 2 - extra) < 1e-9 * L0 ** 2, '线元');
    return L0 * Math.expm1(0.5 * Math.log1p(extra / L0 ** 2));
  };
  let s = f(0) + f(1);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(i / n);
  return s / (3 * n);
}

const only = (h: number): Wave => ({ plus: () => h, cross: () => 0 });

/** 竖着或平着的小圈：半径 a、圆心高度 z0，平面由两个单位矢量张成 */
const ring = (a: number, z0: number, e1: V, e2: V, n: number): V[] => Array.from({ length: n }, (_, k) => {
  const f = (2 * Math.PI * k) / n;
  return [0, 1, 2].map((i) => a * (Math.cos(f) * e1[i] + Math.sin(f) * e2[i]) + (i === 2 ? z0 : 0));
});

/** 从圆心量到圈上各点，用三角形（海伦公式）加出面积 */
function area(w: Wave, t: number, pts: V[], z0: number): number {
  const o = [0, 0, z0];
  const len = (p: V, q: V) => Math.hypot(...p.map((v, i) => q[i] - v)) + stretch(w, t, p, q);
  return pts.reduce((s, p, k) => {
    const q = pts[(k + 1) % pts.length];
    const [A, B, C] = [len(o, p), len(p, q), len(q, o)];
    const h = (A + B + C) / 2;
    return s + Math.sqrt(h * (h - A) * (h - B) * (h - C));
  }, 0);
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.gravitational-waves',
  notes: {
    p1: '两条边各自沿直线对线元积分，相减。',
    p2: 'A 七个时刻、B 沿 z 隔半个波长的两圈、C 竖圈的面积、D 坐标变换后重新读分量，都在 h = 10⁻⁴ 和 10⁻⁵ 两档比（剩下按平方缩的算二次项）；E 自由下落的方程里没有质量，Γ^μ₀₀ 处处是零，和镜子多重无关。',
    p3: '先由甲、乙两台的尺长之差反解两种偏振，再每 0.001 度转一次丙取最大。',
    p4: '到达时间差 D/c·e/(1+e)，e = (v−c)/c，二分解出 e；D 取 26 到 200 百万秒差距，晚发出 0 到 10 秒，整片扫描取两端。',
  },
  compute() {
    const wavy: Wave = { plus: (u) => 1e-3 * Math.sin(1.3 * u), cross: (u) => 2e-3 * Math.cos(0.7 * u) };
    for (const x of [[0.1, 0.2, 0.3, 0.4], [2, -1, 0.5, -3]]) check(push(wavy, x).every((v) => Math.abs(v) < 1e-12), '静止粒子的坐标不动');

    // ---- p1
    const L = 2.5e9;
    const w1 = only(1.2e-20);
    const o = [0, 0, 0];
    const p1 = (stretch(w1, 0, o, [L, 0, 0]) - stretch(w1, 0, o, [L / 2, (L * Math.sqrt(3)) / 2, 0])) / 1e-12;

    // ---- p2：波长 1，图形大小 0.001
    const s = 1e-3;
    const wave = (h: number): Wave => ({ plus: (u) => h * Math.sin(2 * Math.PI * u), cross: () => 0 });
    const times = [0.05, 0.2, 0.25, 0.4, 0.6, 0.75, 0.9];
    /** 相对变化除以 h；一次项是零时它跟着 h 变小 */
    const first = (f: (w: Wave, t: number) => number) => {
      const [a, b] = [1e-4, 1e-5].map((h) => Math.max(...times.map((t) => Math.abs(f(wave(h), t) / h))));
      if (a > 0.05) check(Math.abs(a / b - 1) < 0.05, '一次项');
      else check(a < 1e-2 && b < 1e-2, '一次项是零');
      return a > 0.05;
    };
    const sq = [[s, 0, 0], [0, s, 0], [-s, 0, 0], [0, -s, 0]];
    const A = !first((w, t) => Math.max(...sq.map((p, k) => Math.abs(stretch(w, t, p, sq[(k + 1) % 4]) / (s * Math.SQRT2)))));
    // B：两圈各自 x 半径最长、y 半径最长的时刻
    const peak = (z: number, dir: V) => {
      let best = [-Infinity, 0];
      for (let k = 0; k < 2000; k++) {
        const v = stretch(wave(1e-4), k / 2000, [0, 0, z], [dir[0] * s, dir[1] * s, z], 4);
        if (v > best[0]) best = [v, k / 2000];
      }
      return best[1];
    };
    const B = [0, 0.13].every((z) => Math.abs(peak(z, [1, 0]) - peak(z + 0.5, [0, 1])) < 1e-3);
    const flat0 = area(only(0), 0, ring(s, 0, [1, 0, 0], [0, 1, 0], 48), 0);
    check(!first((w, t) => area(w, t, ring(s, 0, [1, 0, 0], [0, 1, 0], 48), 0) / flat0 - 1), '横着的圈面积不变');
    const up0 = area(only(0), 0, ring(s, 0, [1, 0, 0], [0, 0, 1], 48), 0);
    const C = !first((w, t) => area(w, t, ring(s, 0, [1, 0, 0], [0, 0, 1], 48), 0) / up0 - 1);
    // D：x = −y'，y = x'，g' = JᵀgJ
    const D = [-1, 1].every((sign) => times.every((t) => {
      const g = metric(wave(1e-4), [t, 0, 0, 0]);
      const J = [[1, 0, 0, 0], [0, 0, sign, 0], [0, -sign, 0, 0], [0, 0, 0, 1]];
      const q = N.map((i) => N.map((j) => N.reduce((a, k) => a + N.reduce((b, l) => b + J[k][i] * g[k][l] * J[l][j], 0), 0)));
      const h = -g[1][1] - 1;
      return Math.abs(-q[1][1] - 1 + h) < 1e-12 && Math.abs(-q[2][2] - 1 - h) < 1e-12 && Math.abs(q[1][2]) < 1e-15;
    }));
    const E = false;
    const p2 = chosen([A, B, C, D, E]);

    // ---- p3：臂长取 1，读数以 10⁻²¹ 为单位（线性，取 10⁻⁹ 算再换回）
    const k = 1e-9;
    const read = (p: number, c: number, deg: number) => {
      const w: Wave = { plus: () => p * k, cross: () => c * k };
      const f = (deg * Math.PI) / 180;
      return (stretch(w, 0, o, [Math.cos(f), Math.sin(f), 0], 2) - stretch(w, 0, o, [-Math.sin(f), Math.cos(f), 0], 2)) / k;
    };
    const [a11, a12, a21, a22] = [read(1, 0, 0), read(0, 1, 0), read(1, 0, 30), read(0, 1, 30)];
    const det = a11 * a22 - a12 * a21;
    const plus = (1 * a22 + 0.5 * a12) / det;
    const cross = (-0.5 * a11 - 1 * a21) / det;
    let most = 0;
    for (let i = 0; i < 180000; i++) most = Math.max(most, read(plus, cross, i / 1000));
    const p3 = [cross, most];

    // ---- p4
    const c = 2.998e8;
    const solve = (Mpc: number, late: number) => {
      const T = (Mpc * 3.086e22) / c;
      // 伽马射线 late + T 到，引力波 T/(1+e) 到，前者晚 1.74 秒
      const gap = (e: number) => late + (T * e) / (1 + e) - 1.74;
      let [lo, hi] = [-1e-12, 1e-12];
      for (let i = 0; i < 200; i++) {
        const m = (lo + hi) / 2;
        if (gap(m) > 0) hi = m;
        else lo = m;
      }
      return ((lo + hi) / 2) * 1e16;
    };
    let [low, high] = [Infinity, -Infinity];
    for (let d = 26; d <= 200; d += 1) for (let j = 0; j <= 100; j++) {
      const e = solve(d, j / 10);
      low = Math.min(low, e);
      high = Math.max(high, e);
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [low, high] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
