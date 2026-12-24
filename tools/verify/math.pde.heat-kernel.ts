// 独立验算 math.pde.heat-kernel 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.heat-kernel.ts
// 热核照本领域的记号：K(x, t) = e^{−x²/(4Dt)} / √(4πDt)，解 u(x, t) = ∫ K(x − y, t) φ(y) dy（y 积遍整条直线）。
// 卷积一律直接按定义数值积分（分段高斯-勒让德，每段 20 个节点；初温的间断点放进分段点），
// 积分范围截到 |x − y| ≤ 14√(4Dt)（热核在那里小于 e^{−196}），不用讲解里的误差函数公式；公式只当对照。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendre, gaussLegendreRule } from './math.analysis._numeric.ts';

type F1 = (x: number) => number;

const RULE = gaussLegendreRule(20);

/** 热核 K(x, t)。 */
const K = (x: number, t: number, D: number): number => Math.exp(-(x * x) / (4 * D * t)) / Math.sqrt(4 * Math.PI * D * t);

/** [lo, hi] 按段宽不超过 h 分段，再并上 breaks，排好序去重。 */
function panels(lo: number, hi: number, h: number, breaks: number[] = []): number[] {
  const n = Math.max(1, Math.ceil((hi - lo) / h));
  const pts = Array.from({ length: n + 1 }, (_, k) => lo + ((hi - lo) * k) / n);
  for (const b of breaks) if (b > lo && b < hi) pts.push(b);
  return [...new Set(pts)].sort((p, q) => p - q);
}

function integrate(f: F1, lo: number, hi: number, breaks: number[] = [], h = 0.05): number {
  return gaussLegendre(f, panels(lo, hi, h, breaks), RULE);
}

/**
 * 按定义算 u(x, t) = ∫ K(x − y, t) φ(y) dy：y 取 [x − R, x + R]，R = 14√(4Dt)，
 * 再和 φ 不为零的范围 [lo, hi] 取交；breaksOf 给出这一段里 φ 的间断点。段宽取 √(4Dt)/8。
 */
function heatSolution(phi: F1, x: number, t: number, D: number, opts: { lo?: number; hi?: number; breaksOf?: (a: number, b: number) => number[] } = {}): number {
  const w = Math.sqrt(4 * D * t);
  const a = Math.max(x - 14 * w, opts.lo ?? -Infinity);
  const b = Math.min(x + 14 * w, opts.hi ?? Infinity);
  if (!(a < b)) return 0;
  const breaks = opts.breaksOf ? opts.breaksOf(a, b) : [];
  return integrate((y) => K(x - y, t, D) * phi(y), a, b, breaks, w / 8);
}

/** 二分法求单调函数 g 在 [lo, hi] 里等于 level 的点，要求 g(lo) − level 和 g(hi) − level 异号。 */
function solveLevel(g: F1, level: number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  const sa = Math.sign(g(a) - level);
  if (sa === Math.sign(g(b) - level)) throw new Error(`[${lo}, ${hi}] 两端同号`);
  for (let k = 0; k < 200; k++) {
    const m = (a + b) / 2;
    if (Math.sign(g(m) - level) === sa) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 区间 [a, b] 里 k·period + offset 形式的点（周期函数的间断点）。 */
function periodicBreaks(a: number, b: number, period: number, offset = 0): number[] {
  const out: number[] = [];
  for (let k = Math.ceil((a - offset) / period); k * period + offset <= b; k++) out.push(k * period + offset);
  return out;
}

export const verification: Verification = {
  lesson: 'math.pde.heat-kernel',
  notes: {
    p1:
      '单位取英尺、年、华氏度。初温 x > 0 处 +7000、x < 0 处 −7000，D = 400，按定义数值积分 u(100, t)（和误差函数公式无关），' +
      '接触面处的梯度取 u(100, t)/100，二分求它等于 1/50 的 t，换成百万年；另核对 u(0, t) = 0，并和 t = (7000·50)²/(400π) 对照到相对误差 10⁻⁶。' +
      '再用显式差分解 x > 0 的半无界问题（端点保持 0，初温 7000，深 4×10⁶ 英尺分 800 格），推进到这个时刻，地面处的梯度和 1/50 相差不到 1%。',
    p2:
      'u 一律按定义数值积分 ∫K(x − y, t)φ(y)dy。' +
      'A：φ 取周期 2π 的方波加 0.3cos x（有跳跃），D = 0.7，t = 0.05、0.5、3，x 取 −2.3、0.4、1.9，u(x + 2π, t) 与 u(x, t) 相差都小于 10⁻¹²，对。' +
      'B（复核第 1 轮换的验法）：φ 取 1_(0,1)（x₀ = 0，左右极限的平均 1/2）和「0.3 处从 0 跳到 1 的阶跃加 e^{−(y−1)²}」（x₀ = 0.3，平均 1/2 + e^{−0.49}），' +
      'D = 1，t = 0.01、0.1、1、10，u(x₀, t) 和平均比：1_(0,1) 在后三个时刻差 0.0127、0.240、0.412（t = 0.01 时只差 8×10⁻¹³），' +
      '另一个四个时刻差 5×10⁻⁴、0.017、0.207、0.458；有相差超过 10⁻⁶ 的，不是对每个 t 都相等，错；' +
      '对照：对称的阶跃 u(x₀, t) 恒为 1/2（相差小于 10⁻⁹），检查认得出相等。' +
      'C：φ 取 [−1, 1] 上的 1 − |y|、y² 和 1 三种，D = 1，t 从 10⁻⁴ 到 10² 按等比取 121 个时刻算 u(0, t)：1 − |y| 和 1 的一直下降，' +
      'y² 的先升后降（t = 10⁻⁴ 时约 2×10⁻⁴，最高约 0.214，在 t ≈ 0.28 附近），不是一直下降，错；另用 y² 的小 t 展开 u(0, t) ≈ 2Dt 核对头一个时刻。' +
      'D：φ 取阶跃、arctan x、截在 [−3, 3] 里的 floor x 三个单调不减的函数，D = 1，t = 0.01、0.1、1，' +
      '在 [−6, 6] 上每隔 0.05 取点，相邻两点的 u 都不减（差不小于 −10⁻¹²）；另取不单调的 φ = 1_[0,1] 核对这个检查能查出减少，对。' +
      'E：φ 取 1_[0,2] 和 e^{−|x|}，D = 1，t = 0.1、1、5，对 x 在 [−60, 60] 上积分 u，都等于 ∫φ（2 和 2），相差小于 10⁻⁸，对。所以选 A、D、E。',
    p3:
      'D = 1，按定义数值积分 u(0, t) = ∫K(−y, t)e^{−y²}dy，二分求 u(0, t) = 1/2 的 t（初值 u(0, 0) = 1）；' +
      '对照：e^{−x²} 是 4Dt₀ = 1 的热核乘 √π，u(0, t) = 1/√(1 + 4t)，t = 3/4。',
    p4:
      'D = 1，u(0, 1) = ∫_0^2 K(−y, 1)dy 按定义数值积分；题面给了 erf 1 ≈ 0.842701，答案按它写成 0.842701/2' +
      '（换元 y = 2s 得 (1/√π)∫_0^1 e^{−s²}ds = (1/2)erf 1），和数值积分相差小于 10⁻⁶。',
  },
  compute() {
    // ---- p1 ----
    const D1 = 400; // 平方英尺每年
    const u1 = (x: number, t: number): number =>
      heatSolution((y) => (y > 0 ? 7000 : -7000), x, t, D1, { breaksOf: (a, b) => [0].filter((p) => p > a && p < b) });
    const years = solveLevel((t) => u1(100, t) / 100, 1 / 50, 1e6, 1e10);
    if (Math.abs(u1(0, years)) > 1e-6) throw new Error('p1：接触面的温度应当一直是 0');
    const p1 = years / 1e6;
    const p1Formula = (7000 * 50) ** 2 / (400 * Math.PI) / 1e6;
    if (Math.abs(p1 - p1Formula) > 1e-6 * p1Formula) throw new Error(`p1：数值 ${p1} 和公式 ${p1Formula} 对不上`);
    {
      const N = 800;
      const h = 4e6 / N;
      const steps = Math.ceil((D1 * years) / (0.25 * h * h));
      const r = (D1 * years) / steps / (h * h);
      let v: number[] = Array.from({ length: N + 1 }, (_, j) => (j === 0 ? 0 : 7000));
      for (let s = 0; s < steps; s++) v = v.map((c, j) => (j === 0 ? 0 : j === N ? 7000 : c + r * (v[j + 1] - 2 * c + v[j - 1])));
      const slope = (4 * v[1] - v[2]) / (2 * h);
      if (Math.abs(slope * 50 - 1) > 0.01) throw new Error(`p1：差分算出的地面梯度 ${slope} 不是 1/50`);
    }

    // ---- p2 ----
    const truth: boolean[] = [];
    // A：周期初温
    {
      const D = 0.7;
      const square = (y: number): number => {
        const r = ((y % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        return r < Math.PI ? 1 : -1;
      };
      const phi = (y: number): number => square(y) + 0.3 * Math.cos(y);
      const opts = { breaksOf: (a: number, b: number) => periodicBreaks(a, b, Math.PI) };
      let maxDiff = 0;
      for (const t of [0.05, 0.5, 3])
        for (const x of [-2.3, 0.4, 1.9]) {
          const d = Math.abs(heatSolution(phi, x + 2 * Math.PI, t, D, opts) - heatSolution(phi, x, t, D, opts));
          maxDiff = Math.max(maxDiff, d);
        }
      truth.push(maxDiff < 1e-12);
    }
    // B：初温在 x₀ 处跳跃时，对每个 t > 0，u(x₀, t) 都等于 φ 在 x₀ 处左、右极限的平均吗
    // （复核第 1 轮换的验法：修订把 B 从「u 在 x₀ 处也有跳跃」换成了这个说法）
    {
      const D = 1;
      const ts = [0.01, 0.1, 1, 10];
      const cases: { phi: F1; x0: number; avg: number; lo?: number; hi?: number; breaks: number[] }[] = [
        // 1_(0,1)，x₀ = 0：左极限 0、右极限 1，平均 1/2
        { phi: (y) => (y > 0 && y < 1 ? 1 : 0), x0: 0, avg: 0.5, lo: 0, hi: 1, breaks: [0, 1] },
        // 0.3 处从 0 跳到 1 的阶跃，再加一个不对称的光滑鼓包 e^{−(y−1)²}：平均 1/2 + e^{−0.49}
        { phi: (y) => (y > 0.3 ? 1 : 0) + Math.exp(-((y - 1) ** 2)), x0: 0.3, avg: 0.5 + Math.exp(-0.49), breaks: [0.3] },
      ];
      let alwaysAverage = true;
      for (const c of cases)
        for (const t of ts) {
          const u = heatSolution(c.phi, c.x0, t, D, { lo: c.lo, hi: c.hi, breaksOf: (a, b) => c.breaks.filter((p) => p > a && p < b) });
          if (Math.abs(u - c.avg) > 1e-6) alwaysAverage = false;
        }
      // 对照：对称的阶跃，u(x₀, t) 恒为 1/2，检查要认得出「相等」
      for (const t of ts) {
        const u = heatSolution((y) => (y > 0.3 ? 1 : 0), 0.3, t, D, { breaksOf: (a, b) => [0.3].filter((p) => p > a && p < b) });
        if (Math.abs(u - 0.5) > 1e-9) throw new Error(`B：对称阶跃在 t = ${t} 时 u(x₀, t) = ${u}，不是 1/2`);
      }
      // 对照：1_(0,1) 在 t = 0.1 时 u(0, t) = erf(1/√0.4)/2 ≈ 0.4873
      const u01 = heatSolution(cases[0].phi, 0, 0.1, D, { lo: 0, hi: 1, breaksOf: (a, b) => [0, 1].filter((p) => p > a && p < b) });
      if (Math.abs(u01 - 0.48733) > 1e-4) throw new Error(`B：1_(0,1) 在 t = 0.1 时 u(0, t) = ${u01}，和 0.4873 对不上`);
      truth.push(alwaysAverage);
    }
    // C：初温只在 [−1, 1] 上不为零（不小于零）时，正中间的温度是不是一直下降
    {
      const D = 1;
      const ts = Array.from({ length: 121 }, (_, k) => 10 ** (-4 + k / 20));
      const middle = (phi: F1): number[] =>
        ts.map((t) => heatSolution(phi, 0, t, D, { lo: -1, hi: 1, breaksOf: (a, b) => [0].filter((p) => p > a && p < b) }));
      const falling = (us: number[]): boolean => us.every((v, i) => i === 0 || v - us[i - 1] < 1e-12);
      const square = middle((y) => y * y);
      // 小 t 时 ∫K(−y, t)y²dy ≈ 2Dt
      if (Math.abs(square[0] / (2 * D * ts[0]) - 1) > 1e-6) throw new Error(`C：φ = y² 时 u(0, 10⁻⁴) = ${square[0]}，不是约 2Dt`);
      if (!falling(middle((y) => 1 - Math.abs(y))) || !falling(middle(() => 1))) throw new Error('C：1 − |y| 和 1 的正中间应当一直下降');
      truth.push(falling(square));
    }
    // D：单调不减的初温
    {
      const D = 1;
      const xs = Array.from({ length: 241 }, (_, k) => -6 + 0.05 * k);
      const monotoneOn = (phi: F1, breaksOf: (a: number, b: number) => number[], lo?: number, hi?: number): boolean => {
        for (const t of [0.01, 0.1, 1]) {
          const us = xs.map((x) => heatSolution(phi, x, t, D, { breaksOf, lo, hi }));
          for (let k = 1; k < us.length; k++) if (us[k] - us[k - 1] < -1e-12) return false;
        }
        return true;
      };
      const step: [F1, (a: number, b: number) => number[]] = [(y) => (y > 0 ? 1 : 0), (a, b) => [0].filter((p) => p > a && p < b)];
      const arctan: [F1, (a: number, b: number) => number[]] = [Math.atan, () => []];
      const stairs: [F1, (a: number, b: number) => number[]] = [
        (y) => Math.min(3, Math.max(-3, Math.floor(y))),
        (a, b) => [-2, -1, 0, 1, 2, 3].filter((p) => p > a && p < b),
      ];
      const allMonotone = [step, arctan, stairs].every(([phi, br]) => monotoneOn(phi, br));
      // 检查本身能查出减少：不单调的初温 1_[0,1]
      const boxDetected = !monotoneOn((y) => (y >= 0 && y <= 1 ? 1 : 0), (a, b) => [0, 1].filter((p) => p > a && p < b), 0, 1);
      if (!boxDetected) throw new Error('D：单调性检查没查出 1_[0,1] 的解会减少');
      truth.push(allMonotone);
    }
    // E：总热量不变
    {
      const D = 1;
      const cases: { phi: F1; lo?: number; hi?: number; breaksOf: (a: number, b: number) => number[]; total: number }[] = [
        { phi: (y) => (y >= 0 && y <= 2 ? 1 : 0), lo: 0, hi: 2, breaksOf: (a, b) => [0, 2].filter((p) => p > a && p < b), total: 2 },
        { phi: (y) => Math.exp(-Math.abs(y)), breaksOf: (a, b) => [0].filter((p) => p > a && p < b), total: 2 },
      ];
      let conserved = true;
      for (const c of cases)
        for (const t of [0.1, 1, 5]) {
          const totalU = integrate((x) => heatSolution(c.phi, x, t, D, c), -60, 60, [0, 2], 0.25);
          if (Math.abs(totalU - c.total) > 1e-8) conserved = false;
        }
      truth.push(conserved);
    }
    const p2 = truth.map((v, i) => (v ? i + 1 : 0)).filter((i) => i > 0);

    // ---- p3 ----
    const u3 = (t: number): number => heatSolution((y) => Math.exp(-y * y), 0, t, 1);
    const p3 = solveLevel(u3, 0.5, 0.01, 10);
    if (Math.abs(p3 - 0.75) > 1e-9) throw new Error(`p3：数值 ${p3} 和对照 3/4 对不上`);

    // ---- p4 ----
    const numeric4 = heatSolution((y) => (y > 0 && y < 2 ? 1 : 0), 0, 1, 1, { lo: 0, hi: 2 });
    const p4 = 0.842701 / 2;
    if (Math.abs(numeric4 - p4) > 1e-6) throw new Error(`p4：数值积分 ${numeric4} 和 erf 1/2 = ${p4} 对不上`);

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
