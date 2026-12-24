// 独立验算 physics.electromagnetism.waveguides 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（截止频率 f_mn = (c/2)√((m/a)² + (n/b)²)，k² = (ω² − ω_c²)/c²，v_g = c√(1 − (f_c/f)²)）；
// 二是不用这些式子：横电模的 B_z 在截面上满足 ∂²B/∂x² + k_x²B = 0、管壁处法向导数为零，
// 用龙格-库塔法从一壁积到另一壁（打靶法），对 k_x 二分出满足边界条件的值，k_y 同样求，截止频率 f = c√(k_x² + k_y²)/(2π)；
// 色散关系由 ω² = c²(k² + k_c²) 对 ω 二分，群速度用 dω/dk 的中心差分。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.waveguides.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4 } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

/** 打靶：B'' = −k²B，B(0) = 1、B'(0) = 0，积到 x = L 时的 B'(L)。 */
const slopeAtEnd = (k: number, L: number) => rk4((_x, y) => [y[1], -k * k * y[0]], [1, 0], 0, L, 400)[1];

/** 边长 L 方向上第 m 个（m ≥ 1）满足两壁法向导数为零的波数：在 (m − ½)π/L 到 (m + ½)π/L 之间二分。 */
const shootK = (m: number, L: number) => (m === 0 ? 0 : bisect((k) => slopeAtEnd(k, L), ((m - 0.5) * Math.PI) / L, ((m + 0.5) * Math.PI) / L));

/** 横电模 (m, n) 的截止频率（打靶法）。 */
const cutoffShoot = (m: number, n: number, a: number, b: number) => (C_GIVEN * Math.hypot(shootK(m, a), shootK(n, b))) / (2 * Math.PI);

/** 讲解的式子。 */
const cutoff = (m: number, n: number, a: number, b: number) => (C_GIVEN / 2) * Math.hypot(m / a, n / b);

/** 由色散关系 ω² = c²(k² + k_c²) 对 ω 二分。 */
const omegaOf = (k: number, kc: number) => bisect((w) => w * w - C_GIVEN * C_GIVEN * (k * k + kc * kc), 0, 10 * C_GIVEN * (k + kc));

export const verification: Verification = {
  lesson: 'physics.electromagnetism.waveguides',
  notes: {
    p1: '窄边 = 10.0 cm − c/(2f)；和打靶法核对：周长固定，对窄边二分，使宽边方向的最低截止频率（B″ + k²B = 0、两壁 B′ = 0）等于 2.45 GHz；另查 5.0 cm 见方时传不过去。',
    p2: '逐条用例子（a = 2.0 cm，打靶法求截止频率）：A 20 GHz 时 TE₂₀ 的 dω/dk 比 TE₁₀ 的小（错）；B 0.05 倍截止频率时，场减到 1/10 要走 0.73a（对）；C 1.25 倍和 2.5 倍截止频率的管内波长之比约 3.06（错）；D TE₁₀ 3 GHz、TE₀₁ 4 GHz 的管子，TE₁₁ 是 5 GHz（错）；E 1.01 倍截止频率时 dω/dk = 0.140c（对）。',
    p3: 'λ_g = 6.0 cm，f = c√(1/λ_g² + 1/(2a)²)，v_g = c√(1 − (f_c/f)²)；和数值核对：k_c 用打靶法求，ω 由色散关系对 ω 二分，v_g 取 dω/dk 的中心差分。',
    p4: '第二低的截止频率 min(c/a, c/(2b))；和打靶法核对：(m, n) 取到 3，逐个求截止频率排序，取第二小的。',
  },
  compute() {
    // p1
    const f1 = 2.45e9;
    const lowest = (b: number) => Math.min(cutoffShoot(1, 0, 0.1 - b, b), cutoffShoot(0, 1, 0.1 - b, b));
    check(lowest(0.05) > f1, 'p1 压扁以前传不过去');
    const p1 = agree(bisect((b) => lowest(b) - f1, 0.01, 0.05) * 100, 10 - (100 * C_GIVEN) / (2 * f1), 'p1', 1e-9);
    check([0.03, 0.01, 0.001].every((b) => cutoff(1, 0, 0.1 - b, b) < f1), 'p1 再压扁也通');

    // p2
    const aa = 0.02;
    const kOf = (f: number, kc: number) => Math.sqrt(((2 * Math.PI * f) / C_GIVEN) ** 2 - kc * kc);
    const vgOf = (f: number, kc: number) => {
      const k = kOf(f, kc);
      const dk = k * 1e-6;
      return (omegaOf(k + dk, kc) - omegaOf(k - dk, kc)) / (2 * dk);
    };
    const kc10 = shootK(1, aa);
    const kc20 = shootK(2, aa);
    const fc = (C_GIVEN * kc10) / (2 * Math.PI);
    const A = vgOf(20e9, kc20) > vgOf(20e9, kc10);
    // 截止以下：E'' = κ²E 的衰减解，积到振幅剩 1/10
    const kappa = Math.sqrt(kc10 * kc10 - ((2 * Math.PI * 0.05 * fc) / C_GIVEN) ** 2);
    const reach = bisect((z) => rk4((_z, y) => [-kappa * y[0]], [1], 0, z, 400)[0] - 0.1, 0, 0.1);
    check(Math.abs(reach / aa - 0.733) < 0.005, 'p2 B 的距离');
    const B = reach < aa;
    const ratio = kOf(2.5 * fc, kc10) / kOf(1.25 * fc, kc10);
    check(Math.abs(ratio - 3.055) < 0.01, 'p2 C 的倍数');
    const C = Math.abs(ratio - 2) < 0.05;
    const [aD, bD] = [C_GIVEN / 6e9, C_GIVEN / 8e9];
    check(Math.abs(cutoffShoot(1, 0, aD, bD) - 3e9) < 1e3 && Math.abs(cutoffShoot(0, 1, aD, bD) - 4e9) < 1e3, 'p2 D 的管子');
    const f11 = cutoffShoot(1, 1, aD, bD);
    check(Math.abs(f11 - 5e9) < 1e3, 'p2 D 的数');
    const D = Math.abs(f11 - 7e9) < 1e8;
    const E = Math.abs(vgOf(1.01 * fc, kc10) / C_GIVEN - 1 / 7) < 0.004;
    check(!A && B && !C && !D && E, 'p2');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const a3 = 0.02;
    const lg = 2 * 0.03;
    const k3 = (2 * Math.PI) / lg;
    const kc3 = shootK(1, a3);
    const w3 = omegaOf(k3, kc3);
    const dk = k3 * 1e-6;
    const vg3 = (omegaOf(k3 + dk, kc3) - omegaOf(k3 - dk, kc3)) / (2 * dk);
    const fExact = C_GIVEN * Math.sqrt(1 / (lg * lg) + 1 / (4 * a3 * a3));
    const f3 = agree(w3 / (2 * Math.PI) / 1e9, fExact / 1e9, 'p3 频率', 1e-9);
    const v3 = agree(vg3 / 1e8, (C_GIVEN * Math.sqrt(1 - (C_GIVEN / (2 * a3) / fExact) ** 2)) / 1e8, 'p3 群速度', 1e-7);

    // p4
    const a4 = 0.024;
    const b4 = 0.015;
    const list: number[] = [];
    for (let m = 0; m <= 3; m++) for (let n = 0; n <= 3; n++) if (m + n > 0) list.push(cutoffShoot(m, n, a4, b4));
    list.sort((x, y) => x - y);
    check(Math.abs(list[0] - cutoff(1, 0, a4, b4)) < 1e-6 * list[0], 'p4 最低的是 TE₁₀');
    const p4 = agree(list[1] / 1e9, Math.min(C_GIVEN / a4, C_GIVEN / (2 * b4)) / 1e9, 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [f3, v3] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
