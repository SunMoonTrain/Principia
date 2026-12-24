// 独立验算 physics.electromagnetism.images-uniqueness 的 p1–p4（简单题、中等题）。
// 两套算法：一是镜像电荷的公式；二是把平面上的感应电荷分成一圈圈圆环、对它们给点电荷的力积分，对力沿路径积分求功，
// 以及把点电荷的电势在球面上按勒让德多项式展开、逐项加出接地导体球上感应电荷对点电荷的力（不用镜像）。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.images-uniqueness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, E_CHARGE, K8988, K_EXACT, agree, bisect, fieldAt, integrate } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.images-uniqueness',
  notes: {
    p1: '镜像：ke²/(2d)² = mg 解出 d；和把平面上的感应电荷分成圆环、对电子的拉力积分，再二分出拉力等于重量的 d 核对。',
    p2: '圆片上的感应电荷是 e(1 − d/√(a² + d²))，d = a 时 1 − 1/√2，d → 0 时 1，两者之差是第二笔；电子落上圆片后总电荷为零，第三笔是 0。和不用 σ 的公式核对：紧贴平面处两个点电荷（电子和镜像）的电场逐点相加、乘 ε₀，在圆片上数值积分，d → 0 用外推。',
    p3: '把 q 从 d 移到无穷远，外力做功 ∫_d^∞ kq²/(2z)² dz = kq²/(4d)；和对 z = d/t 换元后的数值积分核对。',
    p4: '镜像电荷 −qR/a 在 R²/a 处，F = kq·(qR/a)/(a − R²/a)²；和不用镜像的算法核对：q 的电势在球面上按勒让德多项式展开，接地后感应电荷在球外的电势是 −kqΣR^{2l+1}P_l/(a^{l+1}r^{l+1})，对 r 求导得 q 处的电场，逐项加到 l = 200。',
  },
  compute() {
    const q = 2.0e-9;
    const d = 0.01;

    // p1
    const e = 1.602e-19;
    const weight = 9.109e-31 * 9.8;
    const ringForce = (h: number) =>
      integrate(
        (u) => {
          const s = h * Math.sinh(u);
          const ds = h * Math.cosh(u);
          const sigma = (e * h) / (2 * Math.PI * (s * s + h * h) ** 1.5);
          // 圆环 2πs ds 上的正电荷对电子的拉力沿法线的分量
          return (K8988 * e * sigma * 2 * Math.PI * s * ds * h) / (s * s + h * h) ** 1.5;
        },
        0,
        40,
        200,
        16,
      );
    const dRing = bisect((h) => ringForce(h) / weight - 1, 0.01, 100);
    const p1 = agree(dRing, (e / 2) * Math.sqrt(K8988 / weight), 'p1', 1e-8);

    // p2：换元 s = h sinh u，h 很小时也积得准
    const a2 = 0.01;
    const onDisc = (h: number) =>
      integrate(
        (u) => {
          const s = h * Math.sinh(u);
          const Ez = fieldAt(
            [
              { q: -E_CHARGE, r: [0, 0, h] },
              { q: E_CHARGE, r: [0, 0, -h] },
            ],
            [s, 0, 0],
            K_EXACT,
          )[2];
          return (EPS0 * Ez * 2 * Math.PI * s * h * Math.cosh(u)) / E_CHARGE;
        },
        0,
        Math.asinh(a2 / h),
        64,
        16,
      );
    const far = onDisc(a2);
    const touch = 2 * onDisc(0.5e-5) - onDisc(1e-5); // d → 0 的外推
    // 落上以后圆片连同电子的总电荷（以 e 为单位）是 −1 + touch，接地的圆片外面没有别的电荷，应为零，差多少就再流多少
    const after = Math.abs(1 - touch) < 1e-8 ? 0 : 1 - touch;
    const p2 = [agree(far, 1 - 1 / Math.sqrt(2), 'p2 第一笔', 1e-9), agree(touch - far, 1 / Math.sqrt(2), 'p2 第二笔', 1e-8), after];

    // p3：z = d/t，dz = −d/t² dt
    const work = integrate((t) => ((K8988 * q * q) / (2 * (d / t)) ** 2) * (d / (t * t)), 0, 1, 64, 16);
    const p3 = agree(work, (K8988 * q * q) / (4 * d), 'p3', 1e-12);

    // p4
    const R = 0.1;
    const a = 0.3;
    const q4 = 1.0e-9;
    let series = 0;
    for (let l = 0; l <= 200; l++) series += ((l + 1) * R ** (2 * l + 1)) / a ** (2 * l + 3);
    const legendreForce = K8988 * q4 * q4 * series;
    const b = (R * R) / a;
    const image = (K8988 * q4 * ((q4 * R) / a)) / (a - b) ** 2;
    const p4 = agree(legendreForce, image, 'p4', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
