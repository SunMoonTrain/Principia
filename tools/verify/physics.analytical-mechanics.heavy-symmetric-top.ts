// 独立验算 physics.analytical-mechanics.heavy-symmetric-top 的 p1–p4（简单题、中等题）。
// 不用欧拉角和有效势，直接按角动量定理积分：对称陀螺的惯性张量是 I₁(1 − nnᵀ) + I₃nnᵀ（n 是对称轴方向），
// 所以 ω × n = (L × n)/I₁，状态取 [n, L]，ṅ = (L × n)/I₁，L̇ = 重力矩 l n × (−Mg ẑ) = Mgl ẑ × n；
// 竖直转动的稳定性、松手以后往哪边走、掉到最低处的兜圈角速度，都从这组方程里读出，再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.heavy-symmetric-top.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, derivative, integrateTo, integrateUntil, type Vec } from './physics.analytical-mechanics._mech.ts';
import { cross } from './physics.analytical-mechanics._rigid.ts';

const g = 9.8;
const z = [0, 0, 1];

/** 尖端固定的对称陀螺，状态 [n, L]。 */
function top(I1: number, Mgl: number): Derivative {
  return (_t, y, out) => {
    const n = [y[0], y[1], y[2]];
    const nd = cross([y[3], y[4], y[5]], n);
    const Ld = cross(z, n);
    for (let i = 0; i < 3; i++) {
      out[i] = nd[i] / I1;
      out[3 + i] = Mgl * Ld[i];
    }
  };
}

/** 对称轴在 xz 平面里、倾角 θ，对称轴的方位角以 Ω 变化、倾角以 θ̇ 变化，绕对称轴的角速度分量是 ω₃。 */
function topState(I1: number, I3: number, theta: number, Omega: number, thetaDot: number, w3: number): Vec {
  const n = [Math.sin(theta), 0, Math.cos(theta)];
  const nd = cross(z, n).map((x, i) => Omega * x + thetaDot * [Math.cos(theta), 0, -Math.sin(theta)][i]);
  const wPerp = cross(n, nd); // 单位矢量 n 的 ṅ = ω × n 只定出 ω 垂直于 n 的部分
  return [...n, ...wPerp.map((x, i) => I1 * x + I3 * w3 * n[i])];
}

/** 对称轴的竖直分量的二阶导数 n̈_z：沿 ẏ 对 ṅ_z 求方向导数（ṅ 对状态是二次的，数值求导没有截断误差）。 */
function tiltAcceleration(f: Derivative, y: Vec): number {
  const yd = new Float64Array(6);
  f(0, Float64Array.from(y), yd);
  const out = new Float64Array(6);
  return derivative((s) => {
    f(0, Float64Array.from(y.map((yi, i) => yi + s * yd[i])), out);
    return out[2];
  }, 0);
}

/** 竖直转动稳不稳：对称轴偏离竖直 10⁻⁹、只绕对称轴转，积分 300 s，看倾角会不会超过 10⁻³。 */
function unstable(I1: number, I3: number, Mgl: number, w3: number): boolean {
  const f = top(I1, Mgl);
  let y: Float64Array = Float64Array.from(topState(I1, I3, 1e-9, 0, 0, w3));
  for (let s = 0; s < 300; s++) {
    y = integrateTo(f, Array.from(y), s, s + 1, 2e-3);
    if (Math.hypot(y[0], y[1]) > 1e-3) return true;
  }
  return false;
}

/** low 时为真、high 时为假的条件，二分出分界，相对分辨率 10⁻⁵。 */
function threshold(pred: (x: number) => boolean, low: number, high: number): number {
  let [a, b] = [low, high];
  if (!pred(a) || pred(b)) throw new Error('二分的两端不对');
  while (Math.abs(b - a) > 1e-5 * Math.abs(b)) {
    const mid = (a + b) / 2;
    if (pred(mid)) a = mid;
    else b = mid;
  }
  return (a + b) / 2;
}

/** 从倾角 θ₀ 静止松手（只有自转 ω₃），对称轴第一次沉到最低时绕竖直线的角速度。 */
function lowestRate(I1: number, I3: number, Mgl: number, theta0: number, w3: number): number {
  const f = top(I1, Mgl);
  const nd = (y: ArrayLike<number>): Vec => cross([y[3], y[4], y[5]], [y[0], y[1], y[2]]).map((x) => x / I1);
  // 松手那一刻 ṅ_z = 0，integrateUntil 会等它离开 0 以后再算变号
  const end = integrateUntil(f, topState(I1, I3, theta0, 0, 0, w3), 0, 1e-4, 10, (t, y) => (t === 0 ? 0 : nd(y)[2]));
  if (!end) throw new Error('p4 没有沉到最低');
  const [y, v] = [end.y, nd(end.y)];
  if (y[2] >= Math.cos(theta0)) throw new Error('p4 找到的不是最低处');
  return (y[0] * v[1] - y[1] * v[0]) / (y[0] ** 2 + y[1] ** 2);
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.heavy-symmetric-top',
  notes: {
    p1: 'M = 1、h = 0.18、r = 0.0035，按 [n, L] 的方程积分，对 ω₃ 二分出竖直转动稳定和不稳定的分界，换成每秒圈数；和 4√(gh³/6)/r²/(2π) 核对。',
    p2: '例 1 的陀螺，倾角 30°、θ̇ = 0，φ̇ 取五个值：看 n̈_z 的正负，再积分 0.5 ms 看对称轴的端点升了还是降了；和两个匀速进动的根之间的区间核对。',
    p3: '取 I₁ = 4×10⁻⁴、I₃ = 10⁻⁴ 的旋转体，力矩 k sinθ。膛线 14 英寸和答案那个长度各对应一个 ω₃，分别按 [n, L] 的方程二分出刚好失稳的 k；两个临界 k 之比应当是空气密度之比 288/219。',
    p4: '另取三组倾角和 I₁，从静止松手积分到第一次沉到最低，量那一刻绕竖直线的角速度，对 ω₃ 二分使它等于 7；三组给出同一个 ω₃，再和 2Mgl/(I₃Ω) 核对。',
  },
  compute() {
    // p1：铅笔，h = 0.18、r = 0.0035，质量取 1
    const [h, r] = [0.18, 0.0035];
    const crit1 = threshold((w) => unstable(h ** 2 / 3, r ** 2 / 2, (g * h) / 2, w), 2e4, 5e4);
    const p1 = agree(crit1, (4 * Math.sqrt((g * h ** 3) / 6)) / r ** 2, 'p1 铅笔立住的转速', 1e-4) / (2 * Math.PI);

    // p2：例 1 的陀螺，n̈_z > 0 就是往上抬
    const [I1, I3, Mgl] = [1e-3, 2e-4, 0.5 * g * 0.04];
    const f2 = top(I1, Mgl);
    const roots = [-1, 1].map(
      (sg) => (0.06 + sg * Math.sqrt(0.06 ** 2 - 4 * I1 * Mgl * Math.cos(Math.PI / 6))) / (2 * I1 * Math.cos(Math.PI / 6)),
    );
    const p2 = chosen(
      [-5, 2, 10, 50, 100].map((rate) => {
        const y0 = topState(I1, I3, Math.PI / 6, rate, 0, 300);
        const up = tiltAcceleration(f2, y0) > 0;
        const later = integrateTo(f2, y0, 0, 5e-4, 1e-6);
        if (later[2] > y0[2] !== up) throw new Error('p2 加速度和短时间积分不一致');
        if ((rate > roots[0] && rate < roots[1]) !== up) throw new Error('p2 和两个根之间的区间不一致');
        return up;
      }),
    );

    // p3：膛线 d 英寸一圈，ω₃ ∝ 1/d；临界的 k ∝ 空气密度 ∝ 1/T 时一样稳
    const d3 = 14 * Math.sqrt(219 / 288);
    const spin = (d: number): number => (80 * 14) / d;
    const critical = (d: number): number => threshold((k) => unstable(4e-4, 1e-4, k, spin(d)), 0.12, 0.02);
    agree(critical(d3) / critical(14), 288 / 219, 'p3 两个临界力矩之比', 1e-4);
    const p3 = d3;

    // p4：M = 0.12、l = 0.035、I₃ = 6×10⁻⁵，最低处的角速度是 7
    const [I3p4, Mgl4] = [6e-5, 0.12 * g * 0.035];
    const exact4 = (2 * Mgl4) / (I3p4 * 7);
    for (const [theta0, I1p4] of [
      [0.5, 2e-4],
      [1.0, 3e-4],
      [1.4, 2.5e-4],
    ]) {
      agree(bisect((w) => lowestRate(I1p4, I3p4, Mgl4, theta0, w) - 7, 120, 400), exact4, 'p4 自转');
    }
    const p4 = exact4;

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
