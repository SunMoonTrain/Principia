// 独立验算 physics.astrophysics.stellar-convection 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子：
// 云底由一团气一小步一小步往上托，凉到露点为止；
// 山顶为什么冷，拿一段照实际斜率搭出来的大气，把气团从山顶往下、从山脚往上真的走一遍，逐句对选项；
// 黑子的坑由外面的气压一层层往下加，加到等于磁场的压强为止；
// 米粒的蓝移由日面上许多小块逐块取速度、亮度再加起来。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-convection.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 一团气每步升 step，自己凉 dry·step、露点降 dew·step，走到两者相等。返回走了多高。 */
function cloudBase(air: number, point: number, dry: number, dew: number, step: number): number {
  let height = 0;
  let gap = air - point;
  while (gap > 0) {
    const next = gap - (dry - dew) * step;
    if (next <= 0) return height + (step * gap) / (gap - next);
    gap = next;
    height += step;
  }
  return height;
}

/** 大气：地面 288 开、101325 帕，每米凉 lapse 度，逐米积分压强。返回各整米处的压强、温度。 */
function atmosphere(lapse: number, top: number): { p: number[]; T: number[] } {
  const p = [101_325];
  const T = [288];
  for (let z = 0; z < top; z++) {
    T.push(288 - lapse * (z + 1));
    p.push(p[z] * Math.exp((-0.028964 * 9.81) / (8.314 * (288 - lapse * (z + 0.5)))));
  }
  return { p, T };
}

/** 不换热的气团从一处走到另一处，逐米做功改温度。返回到了那里的温度。 */
function carry(air: { p: number[]; T: number[] }, from: number, to: number): number {
  const cv = (5 / 2) * (8.314 / 0.028964);
  const R = 8.314 / 0.028964;
  let T = air.T[from];
  const dir = Math.sign(to - from);
  for (let z = from; z !== to; z += dir) {
    // 内能的变化等于外界做的功：c_v dT = −p dV，V = RT/p，用中点压强
    const p1 = air.p[z];
    const p2 = air.p[z + dir];
    const mid = (p1 + p2) / 2;
    // c_v(T2−T1) = −mid·R(T2/p2 − T1/p1)
    T = (T * (cv + (mid * R) / p1)) / (cv + (mid * R) / p2);
  }
  return T;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-convection',
  notes: {
    p1: '气团一码一码、一米一米往上托，凉到露点为止。常见错法：不管露点也在降，得 1317、1020；两个数相加，得 1097、862；忘了换成米得 1800，都分得开。',
    p2: '照每千米凉 6.5 度搭 4000 米大气，气团逐米做功走一遍：从山顶沉下来，走到半路和到底都比四周热；从山脚升上去，一点热不漏也比山顶还冷。A 的反例是里外一样热的大气：高处同样稀，一点不冷。E 用平均斜率：没有雪的同高度自由大气一样冷。',
    p3: '外面的气压逐米往下加，加到等于磁场的压强为止。常见错法：按十倍变算得 66；忘了 2，得 6.0、250，都分得开。用取整后的 3.0 算得 153.8，也舍到 150。',
    p4: '日面切成许多小块逐块加。常见错法：降的气也用每秒 1.8 千米，得 144；不看亮暗，得 0；都分得开；暗处取 1/1.2 而不由平均反推，得 297，只差百分之一，舍到 300 会判对，不要紧。第（2）问加错方向得 928。',
  },

  compute() {
    // ---------- p1 ----------
    const espy = cloudBase(86, 68, 1.25 / 100, 0.25 / 100, 1) * 0.9144;
    const today = cloudBase(30, 20, 9.8 / 1000, 1.8 / 1000, 1);

    // ---------- p2 ----------
    const top = 4000;
    const real = atmosphere(0.0065, top);
    const even = atmosphere(0, top);
    const sinkHalf = carry(real, top, top / 2) - real.T[top / 2];
    const sinkFoot = carry(real, top, 0) - real.T[0];
    const rise = carry(real, 0, top) - real.T[top];
    agree((288 - carry(real, 0, 1000)) / 1000, 0.0098, 'p2：干空气自己每千米凉 9.8 度', 0.03);
    const claims = [
      even.p[top] / even.T[top] < 0.7 * (even.p[0] / even.T[0]) && even.T[top] < even.T[0], // A：稀了就冷？里外一样热的大气是反例
      rise < 0 && sinkHalf > 0 && sinkFoot > 0, // B
      rise > 0, // C：要是不漏热，到山顶就该比四周热？
      sinkHalf < 0, // D：山顶的冷空气往下掉，得一直比四周冷
      real.T[top] > real.T[0] - 1, // E：没有雪的自由大气，同样高处和山脚一样热？
    ];

    // ---------- p3 ----------
    const magnetic = 0.3 ** 2 / (2 * 1.257e-6);
    let outside = 1.2e4;
    let depth = 0;
    while (outside < magnetic) {
      // 往下一米，压强多出的一份按这一米中间的压强算
      const next = (outside * (1 + 0.5 / 140_000)) / (1 - 0.5 / 140_000);
      depth += next < magnetic ? 1 : (magnetic - outside) / (next - outside);
      outside = next;
    }

    // ---------- p4 ----------
    const patches = 100_000;
    const up = 0.45 * patches;
    let mass = 0; // 一样密，升的每秒过去多少，降的也得多少
    let bright = 0;
    let shift = 0;
    for (let i = 0; i < up; i++) {
      mass += 1800;
      bright += 1.2;
      shift += 1.2 * 1800;
    }
    const down = patches - up;
    const sink = mass / down;
    const dim = (patches - bright) / down;
    for (let i = 0; i < down; i++) {
      bright += dim;
      shift -= dim * sink;
    }
    const toward = shift / bright;

    return {
      p1: { type: 'tuple', value: [espy, today] },
      p2: { type: 'choice', value: chosen(claims) },
      p3: { type: 'tuple', value: [magnetic / 1.2e4, depth / 1000] },
      p4: { type: 'tuple', value: [toward, 633 - toward] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
