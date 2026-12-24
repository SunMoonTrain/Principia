// 独立验算 physics.electromagnetism.em-waves 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（λ = c/f、ω = ck、B = (1/c) k̂ × E）；
// 二是不用这些式子：p1 跟着波峰走，数值求出波速，再反过来找以 c 走的波长，并和赫兹书里的数核对；
// p2 由法拉第定律 ∂B/∂t = −∇×E（数值求旋度）得磁场的方向，再投影到磁棒上；
// p3 由法拉第定律 ∂B_x/∂t = ∂E_y/∂z（数值求导），对时间数值积分一个周期得 B_x(t)，减去平均值；p4 扫传播方向 n̂，由 cB = n̂ × E 直接找出读数相符的那一个。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.em-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { type V3, agree, bisect, check, chosen, cross, dot, integrate, norm, scale } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

export const verification: Verification = {
  lesson: 'physics.electromagnetism.em-waves',
  notes: {
    p1: '改对的周期 T = 2.8×10⁻⁸/√2，波速 9.0/T ≈ 1.515c；该有的 λ = cT ≈ 5.94 m，量长了约 3.06 m；另用数值办法跟着波峰走求波速，再用二分法找让波速等于 c 的 λ；并和赫兹书里的数核对：半波长 2.8 × 75/47 ≈ 4.5 m，9.0/(2.8×10⁻⁸) ≈ 3.2×10⁸ m/s。',
    p2: '台在正北，波往南传，E 竖直，B = (1/c) n̂ × E 沿东西；五种摆法里 |B·磁棒| 依次是 1、0.707、0.707、0、0，几乎收不到的是 D、E；磁场方向另由 E 的数值旋度得出。',
    p3: 'B_x = −(E₀/c)cos(kz − ωt)，t = 0、z = λ/8 处 −(E₀/c)cos(π/4)；和法拉第定律核对：∂B_x/∂t = ∂E_y/∂z（中心差分），从 t = 0 到一个周期数值积分出 B_x(t) 加常数，常数由一个周期的平均为零定出。',
    p4: 'E·B = 0 与 |E| = c|B| 联立，解出两组，用 E × B 的 x 分量挑一组；和数值核对：在前半球 n̂ₓ > 0 上由 n̂·E = 0 与 c(Bx, By) = (n̂ × E)ₓ,ᵧ 逐层缩小范围扫出 n̂ 和 E_z，再算 B_z。',
  },
  compute() {
    // p1
    const lamHertz = 9.0;
    const THertz = 2.8e-8;
    const Ttrue = THertz / Math.SQRT2;
    // 一是 v = λ/T、λ = cT；二是跟着波峰走：波形 cos(kx − ωt)，隔一小段时间用二分法找波峰（导数的零点）的位置
    const crest = (k: number, w: number, t: number) => bisect((x) => Math.sin(k * x - w * t), (w * t - 1) / k, (w * t + 1) / k);
    const speed = (lam: number, T: number) => {
      const k1 = (2 * Math.PI) / lam;
      const w1 = (2 * Math.PI) / T;
      return (crest(k1, w1, 0.2 * T) - crest(k1, w1, 0.1 * T)) / (0.1 * T);
    };
    const p1a = agree(speed(lamHertz, Ttrue) / C_GIVEN, (lamHertz * Math.SQRT2) / THertz / C_GIVEN, 'p1 改正后的波速', 1e-7);
    // 该有的波长：找出让波峰正好以 c 走的那个 λ
    const lamTrue = bisect((lam) => speed(lam, Ttrue) - C_GIVEN, 1, 20);
    const p1b = agree(lamHertz - lamTrue, lamHertz - (C_GIVEN * THertz) / Math.SQRT2, 'p1 量长了多少', 1e-6);
    // 和史料核对：赫兹报告的每秒 32 万千米；导线上的半波长 2.8 m，空气和导线里的波长之比 75 : 47
    check(Math.abs(lamHertz / THertz / 3.2e8 - 1) < 1e-2, 'p1 赫兹的波速');
    check(Math.abs((2 * 2.8 * 75) / 47 / lamHertz - 1) < 1e-2, 'p1 和赫兹量的半波长相符');
    // 题面要两位有效数字，填 1.5、3.1 要判对
    check(Math.abs(1.5 / p1a - 1) < 2e-2 && Math.abs(3.1 / p1b - 1) < 2e-2, 'p1 容差');

    // p2：x 朝东，y 朝北，z 朝上；波往 −y 传
    const n2: V3 = [0, -1, 0];
    const B2 = cross(n2, [0, 0, 1]);
    // 法拉第定律：E_z = cos(k·r − ωt)，k = 1、c = 1；∂B/∂t = −∇×E = (−∂E_z/∂y, ∂E_z/∂x, 0)
    const Ez2 = (p: V3) => Math.cos(dot(n2, p));
    const at: V3 = [0.3, 0.7, -0.2];
    const h2 = 1e-6;
    const dB: V3 = [
      -(Ez2([at[0], at[1] + h2, at[2]]) - Ez2([at[0], at[1] - h2, at[2]])) / (2 * h2),
      (Ez2([at[0] + h2, at[1], at[2]]) - Ez2([at[0] - h2, at[1], at[2]])) / (2 * h2),
      0,
    ];
    check(norm(cross(dB, B2)) < 1e-8 && norm(dB) > 0.1, 'p2 磁场的方向');
    const q = Math.SQRT1_2;
    const rods: V3[] = [[1, 0, 0], [q, q, 0], [q, 0, q], [0, 0, 1], [0, 1, 0]];
    const signal = rods.map((r) => Math.abs(dot(r, scale(1 / norm(dB), dB))));
    check(signal.slice(0, 3).every((v) => v > 0.7), 'p2 A、B、C 收得到');
    const p2 = chosen(signal.map((v) => v < 1e-6));

    // p3
    const E0 = 6.0;
    const lam = 1.0; // 波长任取，结果和它无关
    const k = (2 * Math.PI) / lam;
    const w = k * C_GIVEN;
    const T = (2 * Math.PI) / w;
    const z3 = lam / 8;
    const Ey = (z: number, t: number) => E0 * Math.cos(k * z - w * t);
    const dEydz = (t: number) => (Ey(z3 + 1e-7, t) - Ey(z3 - 1e-7, t)) / 2e-7;
    // B_x(t) = ∫₀ᵗ ∂E_y/∂z dt′ + c₀；一个周期的平均为零定出 c₀
    const G = (t: number) => integrate(dEydz, 0, t, 8, 16);
    const mean = integrate(G, 0, T, 8, 16) / T;
    const Bx0 = G(0) - mean;
    const p3 = agree(Bx0 * 1e9, (-(E0 / C_GIVEN) * Math.cos(Math.PI / 4)) * 1e9, 'p3', 1e-6);

    // p4：一是联立 E·B = 0、|E| = c|B|，设 e = E_z、b = cB_z（单位 V/m）
    const E4 = [0.6, 0.6];
    const cB4 = [2.0e-9 * C_GIVEN, -1.0e-9 * C_GIVEN];
    const P = -(E4[0] * cB4[0] + E4[1] * cB4[1]); // eb
    const Q = E4[0] ** 2 + E4[1] ** 2 - cB4[0] ** 2 - cB4[1] ** 2; // b² − e²
    const b2 = (Q + Math.sqrt(Q * Q + 4 * P * P)) / 2;
    const roots = [Math.sqrt(b2), -Math.sqrt(b2)]
      .map((b) => ({ e: P / b, b }))
      .filter(({ e, b }) => E4[1] * b - e * cB4[1] > 0);
    check(roots.length === 1, 'p4 只剩一组');
    // 二是扫传播方向 n̂（n_x > 0）：n̂·E = 0 定 E_z，再看 n̂ × E 的 x、y 分量和读数差多少，逐步缩小范围
    let best = { th: Math.PI / 2, ph: 0, err: Infinity, e: 0, b: 0 };
    let span = Math.PI / 2;
    let centre = { th: Math.PI / 2, ph: 0 };
    for (let round = 0; round < 60; round++) {
      for (let i = -40; i <= 40; i++) {
        for (let j = -40; j <= 40; j++) {
          const th = centre.th + (span * i) / 40;
          const ph = centre.ph + (span * j) / 40;
          const n: V3 = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
          if (n[0] <= 0 || Math.abs(n[2]) < 1e-9) continue;
          const e = -(n[0] * E4[0] + n[1] * E4[1]) / n[2];
          const cB = cross(n, [E4[0], E4[1], e]);
          const err = Math.hypot(cB[0] - cB4[0], cB[1] - cB4[1]);
          if (err < best.err) best = { th, ph, err, e, b: cB[2] };
        }
      }
      centre = { th: best.th, ph: best.ph };
      span *= 0.6;
    }
    check(best.err < 1e-9, 'p4 扫方向找到了解');
    const E4z = agree(best.e, roots[0].e, 'p4 E_z', 1e-7);
    const B4z = agree((best.b / C_GIVEN) * 1e9, (roots[0].b / C_GIVEN) * 1e9, 'p4 B_z', 1e-7);

    return {
      p1: { type: 'tuple', value: [p1a, p1b] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [E4z, B4z] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
