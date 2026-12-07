// 独立验算 math.pde.energy-method 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 波动方程一律不用能量恒等式：令 p = u_t − c u_x、q = u_t + c u_x（p 沿 x − ct 不变，q 沿 x + ct 不变），
// 顺着特征线往回追、在两端按端点条件反射，得到任意 (x, t) 处 u_t、u_x 的精确值，再数值积分求 E；
// 另用显式中心差分（波动方程）、克兰克-尼科尔森格式（热方程）直接解初边值问题对照。
// 单独运行：npx tsx tools/verify/math.pde.energy-method.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { simpson } from './math.ode._numeric.ts';

type F1 = (x: number) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

/** 端点反射系数：左端 p = left·q，右端 q = right·p。固定端 u_t = 0 → −1；自由端 u_x = 0 → +1；c²u_x = −b u_t → (c − b)/(c + b)。 */
interface StringSetup {
  c: number;
  L: number;
  dphi: F1;
  psi: F1;
  left: number;
  right: number;
}

/** 顺着特征线往回追，返回 (x, t) 处的 p = u_t − c u_x、q = u_t + c u_x。 */
function traceP(s: StringSetup, x: number, t: number): number {
  let factor = 1;
  let kind: 'p' | 'q' = 'p';
  let pos = x;
  let time = t;
  for (let guard = 0; guard < 100_000; guard++) {
    if (kind === 'p') {
      const back = pos / s.c;
      if (time <= back) {
        const x0 = pos - s.c * time;
        return factor * (s.psi(x0) - s.c * s.dphi(x0));
      }
      time -= back;
      pos = 0;
      factor *= s.left;
      kind = 'q';
    } else {
      const back = (s.L - pos) / s.c;
      if (time <= back) {
        const x0 = pos + s.c * time;
        return factor * (s.psi(x0) + s.c * s.dphi(x0));
      }
      time -= back;
      pos = s.L;
      factor *= s.right;
      kind = 'p';
    }
  }
  throw new Error('反射次数太多');
}
function traceQ(s: StringSetup, x: number, t: number): number {
  const back = (s.L - x) / s.c;
  if (t <= back) {
    const x0 = x + s.c * t;
    return s.psi(x0) + s.c * s.dphi(x0);
  }
  return s.right * traceP(s, s.L, t - back);
}
const uT = (s: StringSetup, x: number, t: number): number => (traceP(s, x, t) + traceQ(s, x, t)) / 2;
const uX = (s: StringSetup, x: number, t: number): number => (traceQ(s, x, t) - traceP(s, x, t)) / (2 * s.c);

/** E(t) = ½∫₀^L (u_t² + c²u_x²) dx，辛普森公式，在特征线从角点走到的地方分段。 */
function energy(s: StringSetup, t: number, n = 400): number {
  const period = (2 * s.L) / s.c;
  const tt = ((t % period) + period) % period;
  const cuts = new Set<number>([0, s.L]);
  for (const c0 of [s.c * tt, s.L - s.c * tt, 2 * s.L - s.c * tt, s.c * tt - s.L]) if (c0 > 1e-9 && c0 < s.L - 1e-9) cuts.add(c0);
  const pts = [...cuts].sort((a, b) => a - b);
  let sum = 0;
  for (let i = 0; i + 1 < pts.length; i++) sum += simpson((x) => 0.5 * (uT(s, x, t) ** 2 + s.c ** 2 * uX(s, x, t) ** 2), pts[i], pts[i + 1], n);
  return sum;
}

/** 显式中心差分解 u_tt = c²u_xx，两端 u = 0，推进到 T，返回 T 时刻用差商算的 E（二阶精度）。 */
function energyFD(c: number, L: number, phi: F1, psi: F1, N: number, T: number): number {
  const dx = L / N;
  const steps = Math.ceil(T / ((0.5 * dx) / c) - 1e-9);
  const dt = T / steps;
  const r2 = ((c * dt) / dx) ** 2;
  const xs = Array.from({ length: N + 1 }, (_, j) => j * dx);
  const lap = (u: number[], j: number): number => u[j + 1] - 2 * u[j] + u[j - 1];
  let prev = xs.map((x, j) => (j === 0 || j === N ? 0 : phi(x)));
  let cur = prev.map((u, j) => (j === 0 || j === N ? 0 : u + dt * psi(xs[j]) + 0.5 * r2 * lap(prev, j)));
  let older = prev;
  for (let n = 1; n <= steps; n++) {
    const next = cur.map((u, j) => (j === 0 || j === N ? 0 : 2 * u - prev[j] + r2 * lap(cur, j)));
    older = prev;
    prev = cur;
    cur = next;
  }
  // 现在 prev 是 T 时刻，older、cur 是前后各一步
  let e = 0;
  for (let j = 0; j < N; j++) {
    const ux = (prev[j + 1] - prev[j]) / dx;
    const vt = (k: number): number => (cur[k] - older[k]) / (2 * dt);
    e += 0.5 * dx * ((vt(j) ** 2 + vt(j + 1) ** 2) / 2 + c * c * ux * ux);
  }
  return e;
}

/** 克兰克-尼科尔森解 w_t = D w_xx + s·w，两端 w = 0，每一步把 (t, w) 交给 onStep。 */
function heatCN(D: number, s: number, L: number, w0: F1, N: number, T: number, steps: number, onStep?: (t: number, w: number[]) => void): number[] {
  const dx = L / N;
  const dt = T / steps;
  const r = (D * dt) / (dx * dx);
  let w = Array.from({ length: N + 1 }, (_, j) => (j === 0 || j === N ? 0 : w0(j * dx)));
  onStep?.(0, w);
  for (let n = 0; n < steps; n++) {
    // (1 + r − s dt/2) w_j − r/2 (w_{j−1} + w_{j+1}) = (1 − r + s dt/2) w_j + r/2 (…)
    const diag = 1 + r - (s * dt) / 2;
    const off = -r / 2;
    const rhs = w.map((v, j) => (j === 0 || j === N ? 0 : (1 - r + (s * dt) / 2) * v + (r / 2) * (w[j - 1] + w[j + 1])));
    const cp = new Array<number>(N + 1).fill(0);
    const dp = new Array<number>(N + 1).fill(0);
    for (let j = 1; j < N; j++) {
      const m = diag - off * cp[j - 1];
      cp[j] = off / m;
      dp[j] = (rhs[j] - off * dp[j - 1]) / m;
    }
    const next = new Array<number>(N + 1).fill(0);
    for (let j = N - 1; j >= 1; j--) next[j] = dp[j] - cp[j] * next[j + 1];
    w = next;
    onStep?.((n + 1) * dt, w);
  }
  return w;
}
const trap2 = (w: number[], L: number): number => {
  const dx = L / (w.length - 1);
  let s = 0;
  for (let j = 0; j + 1 < w.length; j++) s += (dx * (w[j] ** 2 + w[j + 1] ** 2)) / 2;
  return s;
};

export const verification: Verification = {
  lesson: 'math.pde.energy-method',
  notes: {
    p1:
      'c = 2、L = π。三种算法：t = 7 时沿特征线往回追出 u_t、u_x 的精确值（两端固定，反射系数 −1），辛普森公式算 E(7)；' +
      '显式中心差分（1000 段，Courant 数 0.5）推进到 t = 7，用差商算 E，相差不到 10⁻⁴；直接由初值算 ½∫(ψ² + c²φ′²)dx。前一种与后一种相差不到 10⁻⁹。' +
      '另核对满足题面的光滑解确实存在：u = sin x cos 2t + ¾ sin 2x sin 4t 的初值、两端、方程都对。',
    p2:
      'A：两端自由（反射系数 +1），(c, L) 取 (1, 1)、(2, 3)、(0.7, π)，初值取 φ′ = sin³(πx/L)、ψ = 1 + cos(πx/L)，和 φ′ = sin(πx/L)、ψ = cos(2πx/L) − 0.3，' +
      't 取 11 个时刻，E 相对 E(0) 的变化都不到 10⁻⁹（整根弦匀速平移也算在内），对。' +
      'B：反例 D = 1、L = 2π，w = e^{3t/4} sin(x/2) 满足方程和两端的条件，∫w² 从 π 增到 πe^{3/2}（t = 1）；克兰克-尼科尔森也解出增大，错。' +
      'C：反例 c = 1、L = π，u = (1 − cos t) sin x 满足方程、两端为 0，E(0) = 0，E(π/2) > 0；错。' +
      'D：D 取 0.01、1、5，L 取 0.5、π、20，初值取 sin(πx/L)、x(L − x)、一个不对称的尖峰，克兰克-尼科尔森 200 步，∫w² 每一步都不增（容差 10⁻¹⁴），对。' +
      'E：L = π、c = 1，u₁ = sin x cos t、u₂ = 2 sin x cos t，u₁ − u₂ 的能量是 π/4，E₁ − E₂ = −3π/4，错。',
    p3:
      '不用能量恒等式：左端反射系数 −1，右端 c²u_x = −0.4u_t 给出反射系数 (c − 0.4)/(c + 0.4)。取 (c, L) = (1, 1)、(0.4, 2)、(3, 0.8)，' +
      '初值 φ = x³(L − x)³、ψ = k x²(L − x)²（两端的各阶相容条件都满足，u 的二阶偏导数连续），幅度调到 E(0) = 10，' +
      '辛普森公式算 ∫₀^{t} u_t(L)² dt，二分求它等于 3 的 t₁，再由特征线法直接积分 E(t₁)；三组都在 10⁻⁷ 以内等于同一个数。',
    p4:
      '由 w(x, 0) = 3 sin x + 4 sin 2x 的正弦系数（辛普森公式）和 e^{−n²t} 写出 w(x, t)，t = ½ ln 2 时辛普森公式算 ½∫w² dx；' +
      '另用克兰克-尼科尔森（800 段、2000 步）直接解初边值问题，相差不到 10⁻⁴。',
  },
  compute() {
    // ---- p1 ----
    const s1: StringSetup = { c: 2, L: Math.PI, dphi: Math.cos, psi: (x) => 3 * Math.sin(2 * x), left: -1, right: -1 };
    const p1 = energy(s1, 7);
    const p1Initial = simpson((x) => 0.5 * (9 * Math.sin(2 * x) ** 2 + 4 * Math.cos(x) ** 2), 0, Math.PI, 4000);
    check(Math.abs(p1 - p1Initial) < 1e-9, `p1 特征线 ${p1} 和初值 ${p1Initial}`);
    const p1FD = energyFD(2, Math.PI, Math.sin, (x) => 3 * Math.sin(2 * x), 1000, 7);
    check(Math.abs(p1FD - p1) < 1e-4 * p1, `p1 差分 ${p1FD} 和特征线 ${p1}`);
    {
      const u = (x: number, t: number): number => Math.sin(x) * Math.cos(2 * t) + 0.75 * Math.sin(2 * x) * Math.sin(4 * t);
      const h = 1e-3;
      for (const x of [0.3, 1.1, 2.4])
        for (const t of [0, 0.7, 6.9]) {
          const utt = (u(x, t + h) - 2 * u(x, t) + u(x, t - h)) / h ** 2;
          const uxx = (u(x + h, t) - 2 * u(x, t) + u(x - h, t)) / h ** 2;
          check(Math.abs(utt - 4 * uxx) < 1e-3, 'p1 例子满足方程');
          check(Math.abs((u(x, h) - u(x, -h)) / (2 * h) - 3 * Math.sin(2 * x)) < 1e-4 && Math.abs(u(x, 0) - Math.sin(x)) < 1e-12, 'p1 例子的初值');
          // 特征线法和这个显式解的 u_t、u_x 一致
          check(Math.abs(uT(s1, x, t) - (u(x, t + h) - u(x, t - h)) / (2 * h)) < 1e-4, 'p1 u_t');
          check(Math.abs(uX(s1, x, t) - (u(x + h, t) - u(x - h, t)) / (2 * h)) < 1e-4, 'p1 u_x');
        }
    }

    // ---- p2 ----
    const truth: boolean[] = [];
    // A 两端自由
    truth[0] = (
      [
        [1, 1],
        [2, 3],
        [0.7, Math.PI],
      ] as [number, number][]
    ).every(([c, L]) => {
      const data: { dphi: F1; psi: F1 }[] = [
        { dphi: (x) => Math.sin((Math.PI * x) / L) ** 3, psi: (x) => 1 + Math.cos((Math.PI * x) / L) },
        { dphi: (x) => Math.sin((Math.PI * x) / L), psi: (x) => Math.cos((2 * Math.PI * x) / L) - 0.3 },
      ];
      return data.every(({ dphi, psi }) => {
        const s: StringSetup = { c, L, dphi, psi, left: 1, right: 1 };
        const e0 = energy(s, 0);
        // 端点条件核对：u_x = 0
        check(Math.abs(uX(s, 0, 0.37)) < 1e-12 && Math.abs(uX(s, L, 0.37)) < 1e-12, 'p2 A 的端点条件');
        return Array.from({ length: 11 }, (_, k) => (k * 0.37 * L) / c).every((t) => Math.abs(energy(s, t) - e0) < 1e-9 * e0);
      });
    });
    // B 反例
    {
      const L = 2 * Math.PI;
      const w = (x: number, t: number): number => Math.exp(0.75 * t) * Math.sin(x / 2);
      const h = 1e-3;
      for (const x of [0.5, 2, 5])
        for (const t of [0.2, 1]) {
          const wt = (w(x, t + h) - w(x, t - h)) / (2 * h);
          const wxx = (w(x + h, t) - 2 * w(x, t) + w(x - h, t)) / h ** 2;
          check(Math.abs(wt - wxx - w(x, t)) < 1e-4, 'p2 B 反例满足方程');
        }
      check(Math.abs(w(0, 1)) < 1e-12 && Math.abs(w(L, 1)) < 1e-12, 'p2 B 反例的端点');
      const J = (t: number): number => simpson((x) => w(x, t) ** 2, 0, L, 2000);
      const cn = heatCN(1, 1, L, (x) => Math.sin(x / 2), 400, 1, 400);
      check(Math.abs(trap2(cn, L) - J(1)) < 1e-3 * J(1), 'p2 B 差分');
      truth[1] = !(J(1) > J(0) * (1 + 1e-9));
    }
    // C 反例
    {
      const u = (x: number, t: number): number => (1 - Math.cos(t)) * Math.sin(x);
      const h = 1e-3;
      for (const x of [0.5, 2])
        for (const t of [0.2, 1]) {
          const utt = (u(x, t + h) - 2 * u(x, t) + u(x, t - h)) / h ** 2;
          const uxx = (u(x + h, t) - 2 * u(x, t) + u(x - h, t)) / h ** 2;
          check(Math.abs(utt - uxx - Math.sin(x)) < 1e-4, 'p2 C 反例满足方程');
        }
      const E = (t: number): number => simpson((x) => 0.5 * ((Math.sin(t) * Math.sin(x)) ** 2 + ((1 - Math.cos(t)) * Math.cos(x)) ** 2), 0, Math.PI, 2000);
      truth[2] = !(Math.abs(E(0)) < 1e-12 && E(Math.PI / 2) > 0.1);
    }
    // D
    truth[3] = [0.01, 1, 5].every((D) =>
      [0.5, Math.PI, 20].every((L) => {
        const inits: F1[] = [(x) => Math.sin((Math.PI * x) / L), (x) => x * (L - x), (x) => Math.exp(-(((x - 0.3 * L) / (0.08 * L)) ** 2)) * x * (L - x)];
        return inits.every((w0) => {
          let last = Number.POSITIVE_INFINITY;
          let ok = true;
          heatCN(D, -1, L, w0, 200, 2, 200, (_t, w) => {
            const v = trap2(w, L);
            if (v > last * (1 + 1e-14)) ok = false;
            last = v;
          });
          return ok;
        });
      }),
    );
    // E 反例：二次的量不是可加的
    {
      const e = (a: number, t: number): number =>
        simpson((x) => 0.5 * a * a * ((Math.sin(x) * Math.sin(t)) ** 2 + (Math.cos(x) * Math.cos(t)) ** 2), 0, Math.PI, 2000);
      truth[4] = Math.abs(e(1 - 2, 0.4) - (e(1, 0.4) - e(2, 0.4))) < 1e-9;
    }
    const p2 = truth.map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    const b = 0.4;
    const results: number[] = [];
    for (const [c, L, k] of [
      [1, 1, 5],
      [0.4, 2, -1],
      [3, 0.8, 8],
    ] as [number, number, number][]) {
      const dphiRaw: F1 = (x) => 3 * x ** 2 * (L - x) ** 2 * (L - 2 * x);
      const psiRaw: F1 = (x) => k * x ** 2 * (L - x) ** 2;
      const raw: StringSetup = { c, L, dphi: dphiRaw, psi: psiRaw, left: -1, right: (c - b) / (c + b) };
      const scale = Math.sqrt(10 / energy(raw, 0));
      const s: StringSetup = { ...raw, dphi: (x) => scale * dphiRaw(x), psi: (x) => scale * psiRaw(x) };
      check(Math.abs(energy(s, 0) - 10) < 1e-9, 'p3 E(0) = 10');
      // 端点条件：左端 u_t = 0，右端 c²u_x = −0.4u_t
      for (const t of [0.1, 0.9, 2.3]) {
        check(Math.abs(uT(s, 0, t)) < 1e-9, 'p3 左端');
        check(Math.abs(c * c * uX(s, L, t) + b * uT(s, L, t)) < 1e-9, 'p3 右端');
      }
      // ∫₀^T u_t(L)²dt：按 L/c 的整数倍分段（特征线从角点到右端的时刻），每段辛普森
      const seg = L / c;
      const g: F1 = (t) => uT(s, L, t) ** 2;
      const accum = (T: number): number => {
        let sum = 0;
        for (let a = 0; a < T; a += seg) sum += simpson(g, a, Math.min(a + seg, T), 400);
        return sum;
      };
      let lo = 0;
      let hi = seg;
      let n = 0;
      while (accum(hi) < 3 && n < 200) {
        hi += seg;
        n++;
      }
      check(accum(hi) >= 3, 'p3 耗散得够多');
      for (let it = 0; it < 60; it++) {
        const m = (lo + hi) / 2;
        if (accum(m) < 3) lo = m;
        else hi = m;
      }
      const t1 = (lo + hi) / 2;
      results.push(energy(s, t1, 800));
    }
    for (const r of results) check(Math.abs(r - results[0]) < 1e-7, `p3 三组 ${results.join('，')} 一致`);
    const p3 = results[0];

    // ---- p4 ----
    const w0: F1 = (x) => 3 * Math.sin(x) + 4 * Math.sin(2 * x);
    const bn = Array.from({ length: 8 }, (_, i) => (2 / Math.PI) * simpson((x) => w0(x) * Math.sin((i + 1) * x), 0, Math.PI, 4000));
    const T4 = 0.5 * Math.log(2);
    const w4 = (x: number, t: number): number => bn.reduce((sum, a, i) => sum + a * Math.exp(-((i + 1) ** 2) * t) * Math.sin((i + 1) * x), 0);
    const p4 = 0.5 * simpson((x) => w4(x, T4) ** 2, 0, Math.PI, 4000);
    const cn4 = heatCN(1, 0, Math.PI, w0, 800, T4, 2000);
    check(Math.abs(0.5 * trap2(cn4, Math.PI) - p4) < 1e-4 * p4, `p4 差分 ${0.5 * trap2(cn4, Math.PI)} 和级数 ${p4}`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
