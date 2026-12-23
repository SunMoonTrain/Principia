// 独立验算 physics.quantum-mechanics.momentum-space 的 p1–p4（简单题、中等题）。
// 不用讲解里的结论（例题算出的 φ、飞行时间的定理）当已知，都从位置的波函数出发：
// p1 把题给的波函数直接做数值傅里叶变换，再对动量积分；
// p2 逐条在具体的状态上找反例，动量空间的波函数都用数值积分算，定态用格点上的本征矢量再加时间推进；
// p3 从 1s 的位置波函数出发，只对 z 做变换，再对横向的位置积分，得到 p_z 的分布（不用题面指去的三维 φ，也不用题给的积分）；
// p4 用传播子把两团直接推进到 40 ms，量相邻两条暗纹的间隔，再二分两团的距离。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.momentum-space.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Fn = (x: number) => C;

/** (2π)^{-1/2} ∫_lo^hi f(x) e^{∓ikx} dx，辛普森法（端点有跳跃的函数把端点取在跳跃处）。sign = −1 是正变换。 */
function ft(f: Fn, k: number, lo: number, hi: number, n = 2000, sign = -1): C {
  const h = (hi - lo) / n;
  let re = 0;
  let im = 0;
  for (let i = 0; i <= n; i++) {
    const x = lo + i * h;
    const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
    const [a, b] = f(x);
    const c = Math.cos(k * x);
    const s = sign * Math.sin(k * x);
    re += w * (a * c - b * s);
    im += w * (a * s + b * c);
  }
  const g = h / 3 / Math.sqrt(2 * Math.PI);
  return [re * g, im * g];
}
const abs2 = (z: C) => z[0] ** 2 + z[1] ** 2;

/** 实函数的辛普森积分 */
function simpson(f: (x: number) => number, lo: number, hi: number, n: number): number {
  const h = (hi - lo) / n;
  let s = 0;
  for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * f(lo + i * h);
  return (s * h) / 3;
}

/** 格点上 −½d²/dx² + V 的一个本征态，用 Crank–Nicolson 推进时间 T，比较前后的动量分布。返回最大差别。 */
function stationaryDrift(V: (x: number) => number, shift: number, mix: boolean): number {
  const L = 7;
  const n = 700;
  const h = (2 * L) / n;
  const xs = Array.from({ length: n - 1 }, (_, i) => -L + (i + 1) * h);
  const off = -0.5 / (h * h);
  const diag = xs.map((x) => 1 / (h * h) + V(x));
  const solve = (shift: number, rhs: number[]) => {
    const c: number[] = [];
    const d: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      const m = diag[i] - shift - (i ? off * c[i - 1] : 0);
      c[i] = off / m;
      d[i] = (rhs[i] - (i ? off * d[i - 1] : 0)) / m;
    }
    for (let i = n - 3; i >= 0; i--) d[i] -= c[i] * d[i + 1];
    return d;
  };
  const eigen = (near: number, seed: (x: number) => number) => {
    let v = xs.map(seed);
    for (let it = 0; it < 60; it++) {
      v = solve(near, v);
      const nn = Math.sqrt(h * v.reduce((a, b) => a + b * b, 0));
      v = v.map((y) => y / nn);
    }
    return v;
  };
  const v0 = eigen(shift, (x) => Math.exp(-x * x));
  const v1 = eigen(shift + 3, (x) => Math.exp(-((x - 0.7) ** 2)));
  const re0 = mix ? v0.map((y, i) => (y + v1[i]) / Math.SQRT2) : v0;
  if (mix) check(Math.abs(h * v0.reduce((a, y, i) => a + y * v1[i], 0)) < 1e-6, 'p2 E：两个本征态不同');
  let re = re0.slice();
  let im = xs.map(() => 0);
  // (1 + iHδ/2)ψ' = (1 − iHδ/2)ψ
  const dt = 0.005;
  for (let step = 0; step < 220; step++) {
    const H = (u: number[]) => u.map((y, i) => diag[i] * y + off * ((u[i - 1] ?? 0) + (u[i + 1] ?? 0)));
    const hr = H(re);
    const hi = H(im);
    const rr = re.map((y, i) => y + (dt / 2) * hi[i]);
    const ri = im.map((y, i) => y - (dt / 2) * hr[i]);
    const cr: number[] = [];
    const ci: number[] = [];
    const dr: number[] = [];
    const di: number[] = [];
    const o = (dt / 2) * off; // 非对角元 i·o
    for (let i = 0; i < n - 1; i++) {
      let mr = 1;
      let mi = (dt / 2) * diag[i];
      let br = rr[i];
      let bi = ri[i];
      if (i) {
        mr += o * ci[i - 1];
        mi -= o * cr[i - 1];
        br += o * di[i - 1];
        bi -= o * dr[i - 1];
      }
      const q = mr * mr + mi * mi;
      cr[i] = (o * mi) / q;
      ci[i] = (o * mr) / q;
      dr[i] = (br * mr + bi * mi) / q;
      di[i] = (bi * mr - br * mi) / q;
    }
    for (let i = n - 3; i >= 0; i--) {
      dr[i] -= cr[i] * dr[i + 1] - ci[i] * di[i + 1];
      di[i] -= cr[i] * di[i + 1] + ci[i] * dr[i + 1];
    }
    re = dr;
    im = di;
  }
  let worst = 0;
  for (let k = -8; k <= 8; k += 0.25) {
    const amp = (a: number[], b: number[]) => {
      let x = 0;
      let y = 0;
      xs.forEach((q, i) => {
        const c = Math.cos(k * q);
        const s = -Math.sin(k * q);
        x += a[i] * c - b[i] * s;
        y += a[i] * s + b[i] * c;
      });
      return ((x * x + y * y) * h * h) / (2 * Math.PI);
    };
    worst = Math.max(worst, Math.abs(amp(re, im) - amp(re0, xs.map(() => 0))));
  }
  return worst;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.momentum-space',
  notes: {
    p1: '数值傅里叶变换，取三组 κ、k₀ 都得 0.7048。常见错答：把相差不超过 2ħκ 当成总宽 2ħκ 得 0.500，只算一侧得 0.352，都在容差以外。',
    p2: 'A 在两对动量范围不重叠的状态上算位置空间的内积；B 用奇函数（φ(0) = 0）；C 用很宽的波包；D 用一段里的半个正弦波，把动量限在很窄的一段里再变回位置；E 在两个势里取本征态，用 Crank–Nicolson 推进，动量分布不变，两个本征态的叠加就会变（对照）。',
    p3: '只对 z 变换，再对横向的位置积分，得 0.07559。常见错答：只算一侧 0.0378，算成动量的大小（三个方向合起来）超过 ħ/a 得 0.288，没有用 1 去减得 0.924，都在容差以外。',
    p4: '传播子直接推进，取三种相位差，间隔都一样，得 46.28。常见错答：用 ħ 代 h 得 7.37，把间隔当成半个周期得 92.6 或 23.1，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const leak = (kap: number, k0: number) => {
      const psi: Fn = (x) => [Math.sqrt(2 * kap) * Math.exp(kap * x) * Math.cos(k0 * x), Math.sqrt(2 * kap) * Math.exp(kap * x) * Math.sin(k0 * x)];
      return simpson((k) => abs2(ft(psi, k, -30 / kap, 0, 6000)), k0 - 2 * kap, k0 + 2 * kap, 80);
    };
    const p1 = leak(1, 0);
    agree(leak(1, 5), p1, 'p1：和 k₀ 无关', 1e-5);
    agree(leak(0.4, 2), p1, 'p1：和 κ 无关', 1e-5);

    // ---------- p2（ħ = 1）----------
    // A：动量空间里取两个不重叠的鼓包，数值变回位置，算内积
    const bump = (lo: number, hi: number, chirp: number): Fn => (p) => {
      if (p <= lo || p >= hi) return [0, 0];
      const g = ((p - lo) * (hi - p)) ** 2;
      return [g * Math.cos(chirp * p), g * Math.sin(chirp * p)];
    };
    const inner = (f: Fn, fr: readonly [number, number], g: Fn, gr: readonly [number, number]) => {
      let re = 0;
      let im = 0;
      let nf = 0;
      let ng = 0;
      for (let x = -80; x <= 80; x += 0.1) {
        const a = ft(f, x, fr[0], fr[1], 300, 1);
        const b = ft(g, x, gr[0], gr[1], 300, 1);
        re += a[0] * b[0] + a[1] * b[1];
        im += a[0] * b[1] - a[1] * b[0];
        nf += abs2(a);
        ng += abs2(b);
      }
      return Math.hypot(re, im) / Math.sqrt(nf * ng);
    };
    const optA = inner(bump(0, 2, 0.5), [0, 2], bump(2, 5, -1), [2, 5]) < 1e-4 && inner(bump(-3, -1, 2), [-3, -1], bump(1, 2, 0), [1, 2]) < 1e-4;
    check(inner(bump(0, 2, 0.5), [0, 2], bump(1, 3, 0.5), [1, 3]) > 0.05, 'p2 A：范围重叠的一对，内积不是 0（对照）');
    // B：奇函数在 p = 0 处 φ = 0，可是包含 0 的一小段里概率大于 0
    const odd: Fn = (x) => [(2 / Math.PI) ** 0.25 * 2 * x * Math.exp(-x * x), 0];
    check(abs2(ft(odd, 0, -8, 8)) < 1e-20, 'p2 B：φ(0) = 0');
    const optB = simpson((k) => abs2(ft(odd, k, -8, 8)), -0.01, 0.01, 10) <= 1e-12;
    // C：很宽的波包，|φ|² 很高
    const wide: Fn = (x) => [(2 * Math.PI * 100) ** -0.25 * Math.exp((-x * x) / 400), 0];
    agree(simpson((x) => abs2(wide(x)), -120, 120, 2000), 1, 'p2 C：已归一化', 1e-9);
    const optC = abs2(ft(wide, 0, -120, 120)) <= 1;
    // D：[0, 1] 里的半个正弦波，动量留在宽 0.1 的一段里，再看位置
    const box: Fn = (x) => [Math.SQRT2 * Math.sin(Math.PI * x), 0];
    const after = (x: number) => abs2(ft((p) => ft(box, p, 0, 1, 40), x, -0.05, 0.05, 8, 1));
    const inside = simpson(after, 0, 1, 20) / simpson(after, -600, 600, 6000);
    const optD = inside > 0.999;
    // E：定态
    const quartic = (x: number) => 0.5 * x ** 4 - 2 * x * x + 0.6 * x;
    const well = (x: number) => (Math.abs(x) < 1 ? -9 : 0) + 0.05 * x * x;
    const optE = stationaryDrift(quartic, -3.5, false) < 1e-6 && stationaryDrift(well, -9, false) < 1e-6;
    check(stationaryDrift(quartic, -3.5, true) > 1e-3, 'p2 E：两个能量的叠加，动量分布会变（对照）');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（a = ħ = 1）----------
    // P(k_z) = ∫ 2πρ dρ |(2π)^{-1/2}∫ e^{-√(ρ²+z²)}/√π · cos(k z) dz|²，令 ρ = u²、z = w²，在原点附近取得密
    const amp = (rho: number, k: number) =>
      (2 / Math.sqrt(2 * Math.PI)) * simpson((w) => (Math.exp(-Math.hypot(rho, w * w)) / Math.sqrt(Math.PI)) * Math.cos(k * w * w) * 2 * w, 0, 5, 700);
    const density = (k: number) => simpson((u) => 2 * Math.PI * u * u * amp(u * u, k) ** 2 * 2 * u, 0, 3.8, 400);
    const p3 = 1 - 2 * simpson(density, 0, 1, 40);

    // ---------- p4（µm）----------
    const hbar = 6.626e-34 / (2 * Math.PI);
    const D = ((hbar * 40.0e-3) / 3.818e-26) * 1e12; // ħt/m，µm²
    const s = 0.3; // 每一团的宽度，µm
    const spacing = (d: number, phase: number) => {
      const blob = (x: number, c: number) => {
        // ∫ e^{-(y-c)²/4s²} e^{i(x-y)²/2D} dy
        let re = 0;
        let im = 0;
        for (let j = -60; j <= 60; j++) {
          const y = c + (j / 60) * 8 * s;
          const g = Math.exp(-((y - c) ** 2) / (4 * s * s));
          const a = (x - y) ** 2 / (2 * D);
          re += g * Math.cos(a);
          im += g * Math.sin(a);
        }
        return [re, im] as const;
      };
      const I = (x: number) => {
        const a = blob(x, -d / 2);
        const b = blob(x, d / 2);
        const c = Math.cos(phase);
        const q = Math.sin(phase);
        return (a[0] + b[0] * c - b[1] * q) ** 2 + (a[1] + b[0] * q + b[1] * c) ** 2;
      };
      // 找离中间最近的两条暗纹，再用三点抛物线定位置
      const dark: number[] = [];
      const h = 0.05;
      for (let x = -40; x <= 40; x += h) {
        const [l, m, r] = [I(x - h), I(x), I(x + h)];
        if (m < l && m <= r) dark.push(x + (h * (l - r)) / (2 * (l - 2 * m + r)));
      }
      dark.sort((a, b) => Math.abs(a) - Math.abs(b));
      return Math.abs(dark[0] - dark[1]);
    };
    const p4 = bisect((d) => spacing(d, 0) - 15.0, 30, 70);
    agree(spacing(p4, 1.3), 15.0, 'p4：换一个相位差，间隔不变', 1e-4);
    agree(spacing(p4, 3), 15.0, 'p4：换一个相位差，间隔不变', 1e-4);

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
