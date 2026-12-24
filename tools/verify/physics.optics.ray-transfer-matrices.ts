// 独立验算 physics.optics.ray-transfer-matrices 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的矩阵（(y, θ) 约定：自由传播 [[1, d], [0, 1]]、薄透镜 [[1, 0], [−1/f, 1]]、平面折射 [[1, 0], [0, n/n']]，
// 系统矩阵按光经过的先后从右往左乘）；
// 二是不用矩阵：p1 用焦平面作图（平行于入射光线、穿过透镜中心的光线和真实光线在焦平面上相交）；
// p3 一步步追平行光线，量它在第二块透镜后多远和光轴相交；p4 对平板的两个平面用向量形式的折射定律精确追光线，外推到近轴，量出射高度的增量和入射角之比。
// 选择题用具体矩阵逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.ray-transfer-matrices.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, crossAhead, dirOf, paraxialLimit, refractAt, throughLens, travel } from './physics.optics._op.ts';

type M2 = [number, number, number, number]; // [A, B, C, D]
const mul = (m: M2, k: M2): M2 => [m[0] * k[0] + m[1] * k[2], m[0] * k[1] + m[1] * k[3], m[2] * k[0] + m[3] * k[2], m[2] * k[1] + m[3] * k[3]];
/** 按光经过的先后给出各元件的矩阵：后经过的乘在左边。 */
const system = (...ms: M2[]): M2 => ms.reduce((acc, m) => mul(m, acc));
const T = (d: number): M2 => [1, d, 0, 1];
const Lf = (f: number): M2 => [1, 0, -1 / f, 1];
const plane = (n: number, n2: number): M2 => [1, 0, 0, n / n2];
const apply = (m: M2, y: number, th: number): [number, number] => [m[0] * y + m[1] * th, m[2] * y + m[3] * th];

export const verification: Verification = {
  lesson: 'physics.optics.ray-transfer-matrices',
  notes: {
    p1: "(y, θ) = (2.0, 0.010) 乘 [[1, 100], [0, 1]] 再乘 [[1, 0], [−1/50, 1]]；和焦平面作图核对：和入射光线平行、穿过透镜中心的光线到焦平面时高 50 × 0.010 = 0.5 mm，真实光线在透镜处高 3.0 mm，射出后也指向这一点，θ' = (0.5 − 3.0)/50。",
    p2: '由照片反推：f = 2.7 mm/0.0090 = 300 mm；二分前后两块的焦距，使追出来的平行光线在第二块后 10 cm 相交、斜入射的平行光像高 2.7 mm，得 f₁ = 15、f₂ = −10 cm。A 等效焦距 30 不是 20（错）；B 只剩前一块，像高 1.35 mm，更小（错）；C f₂ < 0（对）；D 调头以后追光线，像高仍是 2.7 mm（对）；E 调头以后会聚在 60 cm 处（错）。',
    p3: '系统矩阵的 −A/C：左右方向 L(−2)T(0.5)L(2)，上下方向 L(2)T(0.5)L(−2)；和一步步追光线核对：平行光线穿过第一块、走 0.5 m、穿过第二块，量它在后面多远和光轴相交；再用逐个成像核对。',
    p4: '[[1, 0], [0, 1.50]]·[[1, 3.0], [0, 1]]·[[1, 0], [0, 1/1.50]] = [[1, 2.0], [0, 1]]；和精确追光线核对：从空气以倾角 u 射到平板前表面，用向量形式的折射定律在两个平面上各折射一次，出射高度的增量除以 tan u，取 u = 10⁻³、5×10⁻⁴ 外推到 u → 0。',
  },
  compute() {
    // p1
    const [, th1] = apply(system(T(100), Lf(50)), 2.0, 0.01);
    const yLens = 2.0 + 100 * 0.01;
    const p1 = agree((50 * 0.01 - yLens) / 50, th1, 'p1 射出的角度', 1e-12);

    // p2（长度用 cm）
    // 先不用矩阵式子：给定 f₁，由「平行光线在第二块后 10 cm 相交」定 f₂，再二分 f₁ 使像高是 0.27 cm
    const trace = (fa: number, fb: number, y: number, th: number) => throughLens(travel(throughLens({ y, th }, fa), 10), fb);
    const f2Of = (fa: number) => {
      const r = travel(throughLens({ y: 1, th: 0 }, fa), 10);
      return r.y / (r.th + r.y / 10); // 穿过第二块后角度应为 −y/10
    };
    const focusAt = (fa: number, fb: number) => crossAhead(trace(fa, fb, 1, 0));
    const imageH = (fa: number, fb: number) => Math.abs(travel(trace(fa, fb, 0, 0.009), focusAt(fa, fb)).y);
    const fa = bisect((x) => imageH(x, f2Of(x)) - 0.27, 11, 19);
    const fb = f2Of(fa);
    check(Math.abs(fa - 15) < 1e-6 && Math.abs(fb + 10) < 1e-6, 'p2 反推出 f₁ = 15、f₂ = −10');
    const ph = system(Lf(fa), T(10), Lf(fb));
    const fEff = agree(-1 / ph[2], 0.27 / 0.009, 'p2 等效焦距', 1e-6);
    const optA = Math.abs(fEff - 20) < 0.1;
    const optB = fa * 0.009 > 0.27;
    const optC = fb < 0;
    const optD = Math.abs(imageH(fb, fa) - 0.27) < 1e-6;
    check(Math.abs(focusAt(fb, fa) - 60) < 1e-4, 'E：调头以后在 60 cm 处');
    const optE = Math.abs(focusAt(fb, fa) - 10) < 0.1;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（长度用 m）
    const pair = (f1: number, f2: number) => {
      const d = 0.5;
      const m = system(Lf(f1), T(d), Lf(f2));
      const traced = crossAhead(throughLens(travel(throughLens({ y: 1, th: 0 }, f1), d), f2));
      const seq = 1 / (1 / f2 - 1 / (d - f1)); // 逐个成像：第一个像在第一块后 f1 处
      return agree(agree(traced, -m[0] / m[2], 'p3 追光线', 1e-12), seq, 'p3 逐个成像', 1e-12);
    };
    const p3 = [pair(2, -2), pair(-2, 2)];

    // p4
    const M = system(plane(1, 1.5), T(3), plane(1.5, 1));
    check(M[0] === 1 && M[3] === 1 && M[2] === 0, 'p4 矩阵是 [[1, B], [0, 1]]');
    const Lexact = paraxialLimit((u) => {
      const r1 = refractAt({ p: [-1, 0], d: dirOf(u) }, 0, Infinity, 1, 1.5)!;
      const r2 = refractAt(r1, 3, Infinity, 1.5, 1)!;
      return (r2.p[1] - r1.p[1]) / Math.tan(u);
    }, 1e-3);
    const p4 = agree(Lexact, M[1], 'p4 等效的自由传播距离', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
