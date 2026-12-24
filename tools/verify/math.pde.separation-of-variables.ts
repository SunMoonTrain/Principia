// 独立验算 math.pde.separation-of-variables 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.separation-of-variables.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { d1, d2, simpson } from './math.ode._numeric.ts';

/**
 * 杆 [0, π] 上 u_t = u_xx 的显式差分（N 段，dt ≤ 0.4h²），推进到 tEnd。
 * left、right 为 'neumann' 时用虚格点 u_{-1} = u_1（u_x = 0）；为数时是那一端保持的温度（t > 0 起）。
 */
function heatFD(phi: (x: number) => number, left: 'neumann' | number, right: 'neumann' | number, tEnd: number, N: number): (x: number) => number {
  const L = Math.PI;
  const h = L / N;
  const steps = Math.ceil(tEnd / (0.4 * h * h));
  const dt = tEnd / steps;
  const r = dt / (h * h);
  let u = Array.from({ length: N + 1 }, (_, j) => phi(j * h));
  for (let s = 0; s < steps; s++) {
    const next = u.slice();
    for (let j = 0; j <= N; j++) {
      if (j === 0 && left !== 'neumann') continue;
      if (j === N && right !== 'neumann') continue;
      const um = j === 0 ? u[1] : u[j - 1];
      const up = j === N ? u[N - 1] : u[j + 1];
      next[j] = u[j] + r * (up - 2 * u[j] + um);
    }
    if (left !== 'neumann') next[0] = left;
    if (right !== 'neumann') next[N] = right;
    u = next;
  }
  return (x: number): number => {
    const j = Math.min(N - 1, Math.floor(x / h));
    const w = x / h - j;
    return (1 - w) * u[j] + w * u[j + 1];
  };
}

export const verification: Verification = {
  lesson: 'math.pde.separation-of-variables',
  notes: {
    p1:
      '甲和五根杆的初温，正弦系数都用辛普森公式（4000 段）数值算到 n = 20，热量 Q(t) = Σ b_n e^{−n²t} ∫₀^π sin nx dx。' +
      '先查五根开始时处处 ≥ 0、热量都比甲多；再在 t ∈ [0, 0.4] 上每隔 0.001 看它减甲是否变负，t 更大时看 (Q − Q甲)e^t 的极限的正负（极限是零时各项都不小于零，不会变负）。' +
      '另用显式差分（200 段，两端 0）直接推进六根杆、梯形公式求热量，在 t = 0.1、0.13、0.145、0.2、0.4 上看谁比甲少，判出的选项和级数一致；A、E 反超的时刻二分得 0.1373。',
    p2:
      '对每个选项分别取 L = 1、L = 2.7：五点差分求 X″，在 [0.1L, 0.9L] 的 9 个点上检查 −X″/X 是同一个常数 λ（X 为常数 1 时 X″ = 0，λ = 0），' +
      '再查 X(0) = 0、X′(L) = 0（差分步长 1e−4）且 X 不恒为零。A：X′(L) = −π/L ≠ 0；B、D：X(0) = 1 ≠ 0；C、E：都满足。',
    p3:
      '余弦级数：a_n = (2/π)∫₀^π x cos nx dx 用辛普森公式（4000 段）数值算到 n = 60，u(0, 1) = a₀/2 + Σ a_n e^{−n²}。' +
      '另用显式差分（400 段，两端虚格点 u_{−1} = u₁）从 u = x 推进到 t = 1，读 x = 0 处的值，两者相差 < 10⁻⁴。',
    p4:
      '先求稳态：u″ = 0、u(0) = 0、u(π) = π 得 u = x；v = u − x 满足两端为 0、v(x, 0) = −x，' +
      '正弦系数 b_n = (2/π)∫₀^π (−x) sin nx dx 用辛普森公式数值算到 n = 60，u(π/2, 1) = π/2 + Σ b_n e^{−n²} sin(nπ/2)。' +
      '另用显式差分（400 段，左端 0、右端 π，内部初值 0）推进到 t = 1，读 x = π/2 处的值，两者相差 < 10⁻⁴。',
  },
  compute() {
    // ---- p1 ----
    const jia = (x: number): number => 100 * Math.sin(x);
    const rods: ((x: number) => number)[] = [
      (x) => 90 * Math.sin(x) + 90 * Math.sin(3 * x),
      (x) => 100 * Math.sin(x) + 30 * Math.sin(3 * x),
      (x) => 110 * Math.sin(x) - 10 * Math.sin(3 * x),
      (x) => 100 * Math.sin(x) + 60 * Math.sin(5 * x),
      (x) => 99 * Math.sin(x) + 9 * Math.sin(3 * x),
    ];
    /** 热量按 e^{−n²t} 分项的系数 c_n = b_n ∫₀^π sin nx dx，n = 1…20。 */
    const heatTerms = (phi: (x: number) => number): number[] =>
      Array.from({ length: 20 }, (_, i) => {
        const n = i + 1;
        const bn = (2 / Math.PI) * simpson((x) => phi(x) * Math.sin(n * x), 0, Math.PI, 4000);
        return bn * simpson((x) => Math.sin(n * x), 0, Math.PI, 4000);
      });
    /** 差分推进到 t 时刻，梯形公式求热量。 */
    const heatByFD = (phi: (x: number) => number, t: number): number => {
      const u = heatFD(phi, 0, 0, t, 200);
      let s = 0;
      for (let j = 1; j < 200; j++) s += u((j * Math.PI) / 200);
      return (s * Math.PI) / 200;
    };
    const cJia = heatTerms(jia);
    const fdTimes = [0.1, 0.13, 0.145, 0.2, 0.4];
    const fdJia = fdTimes.map((t) => heatByFD(jia, t));
    const p1: number[] = [];
    rods.forEach((phi, idx) => {
      for (let j = 0; j <= 2000; j++) if (phi((j * Math.PI) / 2000) < -1e-9) throw new Error(`p1：第 ${idx + 1} 根开始时有低于 0 度的地方`);
      const diff = heatTerms(phi).map((c, i) => c - cJia[i]);
      const gap = (t: number): number => diff.reduce((s, c, i) => s + c * Math.exp(-((i + 1) ** 2) * t), 0);
      if (!(gap(0) > 1)) throw new Error(`p1：第 ${idx + 1} 根开始时的热量应当比甲多`);
      let below = false;
      for (let i = 0; i <= 400; i++) if (gap(i / 1000) < -1e-6) below = true;
      if (Math.abs(diff[0]) < 1e-6) {
        if (diff.some((c) => c < -1e-6)) throw new Error(`p1：第 ${idx + 1} 根要另外判`);
      } else if (diff[0] < 0 !== below) throw new Error(`p1：第 ${idx + 1} 根，很久以后的正负和 t ≤ 0.4 时判的不同`);
      const belowFD = fdTimes.map((t, i) => heatByFD(phi, t) - fdJia[i] < -1e-6);
      if (belowFD.some(Boolean) !== below) throw new Error(`p1：第 ${idx + 1} 根，差分和级数判的不同`);
      if (below) {
        let lo = 0;
        let hi = 0.4;
        for (let i = 0; i < 60; i++) {
          const m = (lo + hi) / 2;
          if (gap(m) > 0) lo = m;
          else hi = m;
        }
        if (Math.abs(lo - 0.1373) > 1e-4) throw new Error(`p1：第 ${idx + 1} 根反超的时刻 ${lo} 和解答写的 0.137 对不上`);
        if (belowFD.join() !== 'false,false,true,true,true') throw new Error(`p1：第 ${idx + 1} 根，差分给出的反超时刻不在 0.13 和 0.145 之间`);
        p1.push(idx + 1);
      }
    });

    // ---- p2 ----
    const options: ((x: number, L: number) => number)[] = [
      (x, L) => Math.sin((Math.PI * x) / L),
      (x, L) => Math.cos((Math.PI * x) / (2 * L)),
      (x, L) => Math.sin((Math.PI * x) / (2 * L)),
      () => 1,
      (x, L) => Math.sin((3 * Math.PI * x) / (2 * L)),
    ];
    const p2: number[] = [];
    options.forEach((X, idx) => {
      let ok = true;
      for (const L of [1, 2.7]) {
        const f = (x: number): number => X(x, L);
        // 常数 λ：在 X 不太小的点上 −X″/X 相同
        const xs = Array.from({ length: 9 }, (_, k) => L * (0.1 + 0.1 * k));
        const lams = xs.filter((x) => Math.abs(f(x)) > 0.05).map((x) => -d2(f, x, 1e-3) / f(x));
        const lamSpread = Math.max(...lams) - Math.min(...lams);
        const residual = Math.max(...xs.map((x) => Math.abs(d2(f, x, 1e-3) + lams[0] * f(x))));
        const nonzero = xs.some((x) => Math.abs(f(x)) > 1e-3);
        const bc0 = Math.abs(f(0)) < 1e-9;
        const bcL = Math.abs(d1(f, L, 1e-4)) < 1e-6;
        if (!(lamSpread < 1e-4 && residual < 1e-4 && nonzero && bc0 && bcL)) ok = false;
      }
      if (ok) p2.push(idx + 1);
    });

    // ---- p3 ----
    const N3 = 60;
    let p3 = 0;
    for (let n = 0; n <= N3; n++) {
      const an = (2 / Math.PI) * simpson((x) => x * Math.cos(n * x), 0, Math.PI, 4000);
      p3 += (n === 0 ? an / 2 : an) * Math.exp(-n * n * 1) * Math.cos(n * 0);
    }
    const fd3 = heatFD((x) => x, 'neumann', 'neumann', 1, 400)(0);
    if (Math.abs(fd3 - p3) > 1e-4) throw new Error(`p3：差分 ${fd3} 和级数 ${p3} 对不上`);

    // ---- p4 ----
    const steady = (x: number): number => x; // u'' = 0，u(0) = 0，u(π) = π
    if (Math.abs(steady(0)) > 0 || Math.abs(steady(Math.PI) - Math.PI) > 0) throw new Error('p4：稳态不满足边界条件');
    let p4 = steady(Math.PI / 2);
    for (let n = 1; n <= 60; n++) {
      const bn = (2 / Math.PI) * simpson((x) => (0 - steady(x)) * Math.sin(n * x), 0, Math.PI, 4000);
      p4 += bn * Math.exp(-n * n * 1) * Math.sin((n * Math.PI) / 2);
    }
    const fd4 = heatFD(() => 0, 0, Math.PI, 1, 400)(Math.PI / 2);
    if (Math.abs(fd4 - p4) > 1e-4) throw new Error(`p4：差分 ${fd4} 和级数 ${p4} 对不上`);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
