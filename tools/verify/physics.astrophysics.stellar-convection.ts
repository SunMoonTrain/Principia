// 独立验算 physics.astrophysics.stellar-convection 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子：
// 云底由一团气一小步一小步往上托，凉到露点为止；反着问的一半，把云底的水珠一步步往下带，沿路回暖；
// 山顶的冷空气一米一米往下搬，另拿一段真的大气逐米做功走一遍对照；
// 太阳里的洞由表面往里一层层加温度，光再由普朗克曲线下的面积相比；
// 米粒把日面切成许多小块，亮度用二分法配到正好少掉那一截。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-convection.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree } from './physics.newtonian-mechanics._nm.ts';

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
    p1: '第（1）问气团一码一码往上托，凉到露点为止。第（2）问从 2000 米的云底一米一米往下走，气温、露点各自回暖，走到地面，气温得 30 度时露点是几度。常见错法：（1）不管露点也在降，得 1317；忘了换成米，得 1800。（2）只用 9.8，得 10.4；把 1.8 加上去，得 6.8，都分得开。',
    p2: '气团和四周各自一米一米走。另用真的气体常数搭一段大气，把气团从 4800 米逐米做功搬到山脚，得约 32 度，和题里取每千米 9.8 度的 31 度差一度，因为 9.8 是取整过的、又不计气团和四周的温差。常见错法：搬下来也按 6.5 算，得 15；从 15 度起往上加，得 62，都分得开。',
    p3: '由表面往里，一段一段加每一段该热的度数，不用积好的式子；光由普朗克曲线下的面积相比，不用四次方。常见错法：按离表面的深浅直接写成一次式，得 5.08 万、5870，也判对，差在百分之四以内；漏掉五分之二，得 12.8 万、23.8 万；把半径比拿反，得负数。',
    p4: '日面切成十万小块逐块加，升的亮度用二分法配到平均正好每秒 293 米朝我们来。用取整过的 1.5 算得 1.207，也判对。常见错法：降的气也用每秒 1.8 千米，得 1.8、1.29；拿 340 当少掉的一截，得 1.23，照题面写成两位也是 1.2，分不开，不要紧；答升的是降的几倍，得 1.43，这两样分得开。',
  },

  compute() {
    // ---------- p1 ----------
    const espy = cloudBase(86, 68, 1.25 / 100, 0.25 / 100, 1) * 0.9144;
    // 在云底两者相等；往下走到地面，各自回暖多少，反推地面的差
    let warmAir = 0;
    let warmDew = 0;
    for (let z = 2000; z > 0; z--) {
      warmAir += 9.8 / 1000;
      warmDew += 1.8 / 1000;
    }
    const cloud = 30 - warmAir;
    const dewPoint = cloud + warmDew;

    // ---------- p2 ----------
    const top = 4800;
    let around = 15;
    for (let z = 0; z < top; z++) around -= 6.5 / 1000;
    let parcel = around;
    for (let z = top; z > 0; z--) parcel += 9.8 / 1000;
    const real = atmosphere(0.0065, top);
    agree(carry(real, top, 0) - 273.15, parcel, 'p2：逐米做功搬下山', 0.06);

    // ---------- p3 ----------
    // 每往里一段，热 (2/5)·(Gm̄M/kR)·R·dr/r²，取段中点
    const R = 6.96e5;
    const steps = 64_000;
    const dr = 6400 / steps;
    let bottom = 0;
    for (let i = 0; i < steps; i++) {
      const r = R - (i + 0.5) * dr;
      bottom += (0.4 * 1.38e7 * R * dr) / (r * r);
    }
    /** 黑体每平方米发的光，差一个两边相同的倍数：对频率加 ν³/(e^{hν/kT}−1)。 */
    const glow = (T: number): number => {
      const h = 4.799243e-11; // h/k，开·秒
      const dv = 2e11;
      const last = (40 * T) / h;
      let sum = 0;
      for (let v = dv / 2; v < last; v += dv) sum += (v ** 3 / Math.expm1((h * v) / T)) * dv;
      return sum;
    };

    // ---------- p4 ----------
    const patches = 100_000;
    const up = 0.45 * patches;
    const down = patches - up;
    let mass = 0; // 一样密，升的每秒过去多少，降的也得多少
    for (let i = 0; i < up; i++) mass += 1.8;
    const sink = mass / down;
    const toward = (b: number): number => {
      const dim = (patches - up * b) / down;
      let light = 0;
      let shift = 0;
      for (let i = 0; i < patches; i++) {
        const lamp = i < up ? b : dim;
        light += lamp;
        shift += lamp * (i < up ? 1.8 : -sink);
      }
      return shift / light;
    };
    let lo = 1;
    let hi = 2;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (toward(mid) < 0.633 - 0.34) lo = mid;
      else hi = mid;
    }

    return {
      p1: { type: 'tuple', value: [espy, dewPoint] },
      p2: { type: 'tuple', value: [around, parcel] },
      p3: { type: 'tuple', value: [bottom, glow(bottom) / glow(5800)] },
      p4: { type: 'tuple', value: [sink, (lo + hi) / 2] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
