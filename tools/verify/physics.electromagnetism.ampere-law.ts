// 独立验算 physics.electromagnetism.ampere-law 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里用安培环路定理得到的式子（螺线管 μ₀nI、穿过回路的净电流、圆柱里 μ₀I_enc/(2πs)）；
// 二是不用安培环路定理，直接叠加：
//   - 螺线管：把一段 ±10⁶ 倍半径长的螺线管看成许多圆线圈，每个线圈在轴上的磁场用毕奥-萨伐尔定律数值积分，再沿轴积分；
//   - 漏电保护器：火线、零线是环里两根不在轴上的长直导线，沿环一圈数值积分 B·dl；
//   - 压瘪的铜管：管壁分成许多根细长导线，由平行导线之间的力数值积分出每一根受的向里的力；
//   - 同轴电缆：横截面上每一小块电流都是一根长直导线，磁场 μ₀ dI/(2π) · ẑ × (P − r′)/|P − r′|²，
//     以场点为中心按方向积分（沿方向 u 的射线在载流区域里的长度 L(u)，B = −(μ₀J/2π)∫L(u) ẑ × u du）。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.ampere-law.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { MU0, agree, check, chosen, integrate, ringB } from './physics.electromagnetism._es.ts';

/**
 * 圆心在原点、半径 R 的圆面上均匀分布、沿 +z 的电流（面密度 J）在平面上 P 处的磁场 (Bx, By)：
 * B = −(μ₀J/2π)∫ L(α) ẑ × u(α) dα，ẑ × u = (−sinα, cosα)。P 在圆外时只在切线夹住的角度里有贡献，用 α = αc + Δ sin φ 换元去掉端点的根号。
 */
function diskB(R: number, J: number, P: [number, number]): [number, number] {
  const r = Math.hypot(P[0], P[1]);
  const L = (al: number) => {
    const ux = Math.cos(al);
    const uy = Math.sin(al);
    const pu = P[0] * ux + P[1] * uy;
    const disc = pu * pu - r * r + R * R;
    if (disc <= 0) return 0;
    const hi = -pu + Math.sqrt(disc);
    const lo = -pu - Math.sqrt(disc);
    return Math.max(0, hi) - Math.max(0, lo);
  };
  const k = (-MU0 * J) / (2 * Math.PI);
  if (r < R) {
    const bx = integrate((al) => L(al) * -Math.sin(al), 0, 2 * Math.PI, 256, 16);
    const by = integrate((al) => L(al) * Math.cos(al), 0, 2 * Math.PI, 256, 16);
    return [k * bx, k * by];
  }
  const ac = Math.atan2(-P[1], -P[0]);
  const D = Math.asin(R / r);
  const al = (ph: number) => ac + D * Math.sin(ph);
  const w = (ph: number) => D * Math.cos(ph);
  const bx = integrate((ph) => L(al(ph)) * -Math.sin(al(ph)) * w(ph), -Math.PI / 2, Math.PI / 2, 256, 16);
  const by = integrate((ph) => L(al(ph)) * Math.cos(al(ph)) * w(ph), -Math.PI / 2, Math.PI / 2, 256, 16);
  return [k * bx, k * by];
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.ampere-law',
  notes: {
    p1: 'nI 之比：各自接电池 2n·I，首尾相接 2n·I/2，首尾相接配两节串联电池 2n·I；和叠加核对：半径 1 cm、长 ±10⁶ 倍半径的螺线管，每个圆线圈在轴上中点的磁场由毕奥-萨伐尔定律数值积分得出，沿轴（z = R sinh u 换元）乘 n dz 积分，单根和三种接法各算一遍再相除。',
    p2: '火线减零线的净电流超过 30 mA 就跳；和数值核对：火线、零线放在环里两个偏心的位置，沿环一圈数值积分两根长直导线的 B·dl，除以 μ₀ 得同一个净电流。',
    p3: 'I = 2πR√(2p/μ₀)；和叠加核对：管壁的电流分成许多根细长导线，用平行导线之间的引力 μ₀I₁I₂/(2πd) 数值积分出一根细丝受的向里的力，除以它占的宽度得压强，由 p 正比于 I² 反推电流。',
    p4: 'μ₀I_enc/(2πs)，I_enc = I − I(s² − b²)/(c² − b²)；和叠加核对：内导体当成半径 1 mm 的均匀圆柱，外导体是半径 5 mm 的圆面减去 4 mm 的圆面（电流反向），都按方向数值积分。',
  },
  compute() {
    // p1
    const Rs = 0.01;
    const U = Math.asinh(1e6);
    const perAmpTurn = integrate((u) => ringB(Rs, 1, [0, 0, Rs * Math.sinh(u)], 16, 8)[2] * Rs * Math.cosh(u), -U, U, 128, 16);
    agree(perAmpTurn, MU0, 'p1：每米一匝、1 A 的螺线管');
    const emf = 1.5;
    const Rwire = 0.4;
    const turns = 1000; // 每米匝数
    const layer = (I: number) => perAmpTurn * turns * I;
    const Bone = layer(emf / Rwire);
    const Bpar = layer(emf / Rwire) + layer(emf / Rwire);
    const Bser = layer(emf / (2 * Rwire)) + layer(emf / (2 * Rwire));
    const Btwo = layer((2 * emf) / (2 * Rwire)) + layer((2 * emf) / (2 * Rwire));
    const p1 = [agree(Bpar / Bone, 2, 'p1 各自接'), agree(Bser / Bone, 1, 'p1 首尾相接'), agree(Btwo / Bone, 2, 'p1 两节电池')];

    // p2：环半径 1 cm，火线在 (3, 2) mm，零线在 (−2, −4) mm
    const linked = (live: number, neutral: number) => {
      const a = 0.01;
      const wire = (I: number, x0: number, y0: number, t: number) => {
        const x = a * Math.cos(t) - x0;
        const y = a * Math.sin(t) - y0;
        const k = (MU0 * I) / (2 * Math.PI * (x * x + y * y));
        return k * (y * Math.sin(t) + x * Math.cos(t)) * a;
      };
      return integrate((t) => wire(live, 0.003, 0.002, t) - wire(neutral, -0.002, -0.004, t), 0, 2 * Math.PI, 64, 16) / MU0;
    };
    const cases: [number, number][] = [
      [25, 25],
      [2 + 3, 3], // 洗衣机自己用 3 A，另有 2 A 从接地线走
      [0.1, 0.1],
      [300, 300],
      [0.05, 0],
    ];
    const p2 = chosen(
      cases.map(([live, neutral]) => {
        const net = linked(live, neutral);
        check(Math.abs(net - (live - neutral)) < 1e-9 * Math.max(1, live), 'p2：积分等于净电流');
        return Math.abs(net) > 0.03;
      }),
    );

    // p3：半径 Rt 的薄圆筒；角相差 φ 的两根细丝相距 d = 2Rt sin(φ/2)，引力向里的分量是 F sin(φ/2)
    const Rt = 9.0e-3;
    const pressure = 2.8e6;
    const Itest = 1e5;
    const perWidth = Itest / (2 * Math.PI * Rt);
    const inward = integrate(
      (ph) => {
        const d = 2 * Rt * Math.sin(ph / 2);
        return ((MU0 * perWidth * (perWidth * Rt)) / (2 * Math.PI * d)) * Math.sin(ph / 2);
      },
      0,
      2 * Math.PI,
      32,
      8,
    );
    const p3 = agree((Itest * Math.sqrt(pressure / inward)) / 1e3, (2 * Math.PI * Rt * Math.sqrt((2 * pressure) / MU0)) / 1e3, 'p3');

    // p4
    const I4 = 5.0;
    const b = 4.0e-3;
    const c = 5.0e-3;
    const s = 4.5e-3;
    const Jout = -I4 / (Math.PI * (c * c - b * b));
    const inner = diskB(1.0e-3, I4 / (Math.PI * 1e-6), [s, 0]);
    const outerBig = diskB(c, Jout, [s, 0]);
    const outerHole = diskB(b, Jout, [s, 0]);
    const B4: [number, number] = [inner[0] + outerBig[0] - outerHole[0], inner[1] + outerBig[1] - outerHole[1]];
    const Ienc = I4 - (I4 * (s * s - b * b)) / (c * c - b * b);
    const p4 = agree(Math.hypot(...B4) * 1e3, ((MU0 * Ienc) / (2 * Math.PI * s)) * 1e3, 'p4', 1e-8);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
