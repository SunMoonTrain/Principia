// 独立验算 physics.special-relativity.field-tensor 的 p1–p4（简单题、中等题）。
// 两套算法（见 physics.special-relativity._em.ts）：一是 F′ = ΛFΛᵀ，F 由洛伦兹力反解；
// 二是 S′ 里的试探电荷（雷达法变换四维速度和四维力）。
// 单独运行：npx tsx tools/verify/physics.special-relativity.field-tensor.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, gamma } from './physics.special-relativity._relativity.ts';
import {
  apply,
  boostDir,
  dot3,
  fieldsByTensor,
  fieldsByTestCharges,
  norm3,
  type V3,
} from './physics.special-relativity._em.ts';

const C = 299792458;

/** 两种算法求 S′（沿 x 轴以 β 运动）里的场，互相核对后返回。 */
function fieldsPrimed(E: V3, B: V3, beta: number, c: number, what: string): { E: V3; B: V3 } {
  const a = fieldsByTensor(E, B, beta, c);
  const b = fieldsByTestCharges(E, B, beta, c);
  const scaleE = Math.max(norm3(a.E), c * norm3(a.B), 1e-300);
  for (let i = 0; i < 3; i++) {
    check(Math.abs(a.E[i] - b.E[i]) <= 1e-9 * scaleE, `${what}：E′ 两种算法一致`);
    check(Math.abs(a.B[i] - b.B[i]) * c <= 1e-9 * scaleE, `${what}：B′ 两种算法一致`);
  }
  return a;
}

export const verification: Verification = {
  lesson: 'physics.special-relativity.field-tensor',
  notes: {
    p1: '国际单位制。速度 3.6×10⁵ m/s：对磁场二分，使 S′ 里静止的试探电荷每库仑受的力等于 10⁶ V/m；和 F′ = ΛFΛᵀ 读出的电场、E/(γv) 核对。',
    p2: '以 kV/m 为单位，磁场乘过 c。空间站的场是 (5, 0)。先在各个方向、各种速度的推进下算 E′、cB′（两种算法），核对 E′² − c²B′² 都是 25、E′ 不小于 5、两者垂直；再对每份报告，在 0° 到 90° 的 19 个方向上二分速度使 E′ 等于报的数，看 cB′ 对不对得上。对得上的只有 (13, 12) 和 (5, 0)。',
    p3: '对 β 二分使 E′_y = 0（两种算法核对场），读出 B′_z；和不变量 √(B² − E²/c²) 核对。',
    p4: '给定半径 r，由动量（四维动量用雷达法变换得到）定出磁场 B = p/(er)，再用试探电荷的办法算离子感到的电场，对 r 二分使它等于上限；和 (γ² − 1)mc²/(eE) 核对。',
  },
  compute() {
    // p1
    const beta1 = 3.6e5 / C;
    const stark = 1.0e4 / 0.01;
    const B1 = bisect((B) => norm3(fieldsByTestCharges([0, 0, 0], [0, 0, B], beta1, C).E) - stark, 0.1, 20);
    agree(norm3(fieldsByTensor([0, 0, 0], [0, 0, B1], beta1, C).E), stark, 'p1 两种算法', 1e-6);
    const p1 = agree(B1, stark / (gamma(beta1) * 3.6e5), 'p1', 1e-6);

    // p2（c = 1）
    const E0: V3 = [5, 0, 0];
    const none: V3 = [0, 0, 0];
    const dirAt = (deg: number): V3 => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180), 0];
    const degs = Array.from({ length: 19 }, (_, i) => 5 * i);
    for (const d of degs) {
      for (const b of [0.1, 0.5, 0.9, 0.99]) {
        const f = fieldsByTensor(E0, none, b, 1, dirAt(d));
        // 第二种算法只会沿 x 轴推进：把场转过 −d 度
        const g = fieldsByTestCharges([5 * dirAt(d)[0], -5 * dirAt(d)[1], 0], none, b, 1);
        check(Math.abs(norm3(f.E) - norm3(g.E)) < 1e-6 && Math.abs(norm3(f.B) - norm3(g.B)) < 1e-6, 'p2 两种算法');
        check(Math.abs(norm3(f.E) ** 2 - norm3(f.B) ** 2 - 25) < 1e-8, 'p2：不变量是 25');
        check(norm3(f.E) > 5 - 1e-9 && Math.abs(dot3(f.E, f.B)) < 1e-9, 'p2：电场不会变小，两者垂直');
      }
    }
    const possible = (e: number, b: number): boolean =>
      degs.some((d) => {
        const at = (x: number) => fieldsByTensor(E0, none, x, 1, dirAt(d));
        const E = (x: number): number => norm3(at(x).E) - e;
        const top = 0.999999;
        if (Math.abs(E(0.5)) < 1e-9) return Math.abs(norm3(at(0.5).B) - b) < 1e-6;
        if (E(0) * E(top) > 0) return false;
        return Math.abs(norm3(at(bisect(E, 0, top)).B) - b) < 1e-6;
      });
    const p2 = chosen([possible(5, 0), possible(13, 12), possible(4, 3), possible(7, 2), possible(0, 5)]);

    // p3
    const E3: V3 = [0, 1.0e6, 0];
    const B3: V3 = [0, 0, 0.01];
    const beta3 = bisect((b) => fieldsByTestCharges(E3, B3, b, C).E[1], 0, 0.9);
    const f3 = fieldsPrimed(E3, B3, beta3, C, 'p3');
    check(Math.abs(f3.E[1]) < 1e-6 * 1e6, 'p3：E′ 为零');
    const p3 = agree(norm3(f3.B), Math.sqrt(0.01 ** 2 - (1.0e6 / C) ** 2), 'p3', 1e-9);

    // p4：mc² 以电子伏计，p/e = (pc/e)/c
    const mc2 = 939.3e6;
    const limit = 2.0e8;
    const g4 = 1 + 500 / 939.3;
    const beta4 = Math.sqrt(1 - 1 / (g4 * g4));
    const P = apply(boostDir(-beta4), [mc2, 0, 0, 0]);
    check(Math.abs(P[0] - mc2 - 500e6) < 1, 'p4：动能是 500 MeV');
    const felt = (r: number): number => norm3(fieldsByTestCharges([0, 0, 0], [0, 0, P[1] / C / r], beta4, C).E);
    const p4 = agree(bisect((r) => felt(r) - limit, 1, 50), ((g4 * g4 - 1) * mc2) / limit, 'p4', 1e-6);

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
