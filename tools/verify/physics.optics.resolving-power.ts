// 独立验算 physics.optics.resolving-power 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（最小分辨角 θ_min = 1.22λ/D、显微镜 d_min = 0.61λ/(n sin u)）；
// 二是不用 1.22 这个系数：把圆孔分成垂直于观察方向的细条，细条长 2√(R² − x²)，次波直接积分得到夫琅禾费振幅，
// 二分出第一个暗环（得到的系数是 1.2197），再按瑞利判据换算；它和 1.22 差万分之三，题目要三位有效数字，按 5×10⁻⁴ 的相对误差核对，
// 和标准答案比对的是讲解约定的 1.22。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.resolving-power.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.optics._op.ts';
import { integrate } from './physics.electromagnetism._es.ts';

/** 直径 D 的圆孔在 sinθ = s 方向上的夫琅禾费振幅（相对于正前方）：细条长度加权的次波积分。 */
function airyAmp(D: number, lambda: number, s: number): number {
  const R = D / 2;
  const k = (2 * Math.PI) / lambda;
  const f = (x: number) => 2 * Math.sqrt(Math.max(0, R * R - x * x));
  return integrate((x) => f(x) * Math.cos(k * x * s), -R, R, 200, 16) / integrate(f, -R, R, 200, 16);
}
/** 第一个暗环的 sinθ（二分）。 */
const firstDark = (D: number, lambda: number) => bisect((s) => airyAmp(D, lambda, s), (1.0 * lambda) / D, (1.4 * lambda) / D);
/** 只露出 εD/2 < |r| < D/2 这一圈时，sinθ = s 方向上的振幅（相对于整个圆孔的正前方）。大圆减小圆。 */
const ringAmp = (D: number, eps: number, lambda: number, s: number) =>
  airyAmp(D, lambda, s) - eps * eps * airyAmp(eps * D, lambda, s);

export const verification: Verification = {
  lesson: 'physics.optics.resolving-power',
  notes: {
    p1: 'D = 1.22λL/d（L = 382 km，d = 10 cm）；和细条积分核对：对口径二分，使第一个暗环的 sinθ₁ 等于 d/L，差万分之三。',
    p2: '逐条用细条积分（D = 1，λ = 1）：A 口径减半，第一个暗环的角度加倍（对）；B 分别遮掉中间 0.2、0.5、0.74 倍直径，第一个暗环的系数由 1.2197 变成 1.167、1.001、0.877（对）；C 口径减半，中心的振幅剩 1/4，光强剩 1/16（错）；D 亮度乘 100，暗环的位置不变（错）；E 宽 40 个单位的均匀圆面，把各点的艾里斑光强加起来（一维截面），口径减半，光强降到一半处的宽度几乎不变（错）。',
    p3: '距离 = 1.20 m/(1.22λ/D)；和细条积分核对：1.20 m/sinθ₁。',
    p4: '两种办法：0.61λ/NA = 196 nm，2256/k 不小于它的最大 k；细条积分得第一个暗环的系数，从 k = 1 起逐组比较，到第一个分不开的为止。换成一半波长的系数 0.5 会得 14 组，解答里说了只是估算。',
  },
  compute() {
    // 系数本身
    const coef = firstDark(1, 1) / 1;
    check(Math.abs(coef - 1.21967) < 1e-4, '第一个暗环的系数 1.2197');

    // p1（m）
    const L1 = 382e3;
    const d1 = 0.1;
    const lam1 = 550e-9;
    const formula1 = (1.22 * lam1 * L1) / d1;
    // 镜子越大，第一个暗环越小；二分出暗环正好等于两点张角的口径
    const D1 = bisect((D) => firstDark(D, lam1) - Math.sin(Math.atan(d1 / L1)), 1, 6);
    const p1 = agree(D1, formula1, 'p1 镜子的直径', 5e-4);

    // p2
    const th1 = firstDark(1, 1);
    const optA = firstDark(0.5, 1) > th1;
    // B：遮住中间，第一个暗环往里缩
    const ringDark = (eps: number) => {
      let s = 0.3;
      while (ringAmp(1, eps, 1, s) > 0) s += 0.001;
      return bisect((x) => ringAmp(1, eps, 1, x), s - 0.001, s);
    };
    const optB = [0.2, 0.5, 0.74].every((e) => ringDark(e) < th1);
    check(Math.abs(ringDark(0.5) - 1.0) < 0.005, 'B：遮掉一半直径，系数约 1.00');
    // C：中心处各处同相，振幅是露出部分的面积
    const area = (D: number) => integrate((x) => 2 * Math.sqrt(Math.max(0, (D * D) / 4 - x * x)), -D / 2, D / 2, 200, 16);
    const ratioC = (area(0.5) / area(1)) ** 2;
    check(Math.abs(ratioC - 1 / 16) < 1e-6, 'C：光强变成 1/16');
    const optC = Math.abs(ratioC - 0.25) < 0.01;
    // D：亮度乘 100，暗环位置不变
    const bright = bisect((s) => 10 * airyAmp(1, 1, s), 1.0, 1.4);
    const optD = bright > th1 + 1e-9;
    // E：40 个单位宽的面光源（各点不相干），看半高处的宽度
    const halfWidth = (D: number) => {
      const I = (x: number) => integrate((u) => airyAmp(D, 1, x - u) ** 2, -20, 20, 40, 8);
      const top = I(0);
      return bisect((x) => I(x) - top / 2, 10, 30);
    };
    const wide = halfWidth(0.5) / halfWidth(1);
    check(Math.abs(wide - 1) < 0.02, 'E：木星的圆面几乎不变');
    const optE = wide > 1.5;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（km）
    const lam3 = 550e-9;
    const D3 = 5e-3;
    const formula3 = 1.2 / ((1.22 * lam3) / D3) / 1e3;
    const p3 = agree(1.2 / firstDark(D3, lam3) / 1e3, formula3, 'p3 能分辨的最远距离', 5e-4);

    // p4（第几组）
    const NA = 1.4;
    const lam4 = 450;
    const formula4 = Math.floor(2256 / ((0.61 * lam4) / NA));
    let k = 1;
    while (2256 / (k + 1) >= ((th1 / 2) * lam4) / NA) k++;
    const p4 = agree(k, formula4, 'p4 最多看得清第几组', 1e-12);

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
