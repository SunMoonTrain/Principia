// 独立验算 physics.nuclear-particle-physics.particle-showers 的 p1–p4（简单题、中等题）。
//   p1 题面已经丢掉荧光；把剩下两种说法（电子刹车放光、切伦科夫光）对五件事各自的预言列成表，挑出刹车说不通、切伦科夫光说得通的那一件；
//      A 的「角度随折射率变大」用惠更斯小波叠加重算水和苯的角，不套 cos θ = 1/(βn)；
//   p2 不用对数：从 1 吉电子伏起，一层一层翻倍地加能量，每翻一倍多用一层铅，走完多出的 12 厘米；再用对数核对；
//   p3 （1）从到地面的一群倒着加回去；（2）一颗电子从天顶一层层往下走，每层能量减半，走到临界能量，再由头顶上的空气二分找海拔；
//   p4 在 0 到 60 千米上逐格找落点最远的高度，再用黄金分割细化，另算 25 千米处的落点；另用精确的 arccos(1/n)、折线几何核对取整不变。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.particle-showers.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 粒子在 x 轴上从 0 走到 span（波长作 1，真空中），沿路各点放出小波；求远处哪个方向上叠得最亮（弧度）。 */
function brightest(beta: number, n: number, span: number): number {
  const points = 4000;
  let best = 0;
  let angle = NaN;
  for (let th = 0.001; th < Math.PI; th += 0.0005) {
    let re = 0;
    let im = 0;
    for (let k = 0; k < points; k++) {
      const x = (span * k) / points;
      const phase = 2 * Math.PI * (x / beta - n * x * Math.cos(th));
      re += Math.cos(phase);
      im += Math.sin(phase);
    }
    const bright = Math.hypot(re, im);
    if (bright > best) {
      best = bright;
      angle = th;
    }
  }
  return angle;
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.particle-showers',
  notes: {
    p1: '刹车、切伦科夫光两种说法各自预言五件事，要「刹车说不通」；水和苯的角由小波叠加的最亮方向得出（水约 41.5°，苯约 48.6°）',
    p2: '每翻一倍多用一层，走完 12 厘米数翻了几倍；对数核对',
    p3: '倒推总能量，除以当时所知最高的 10^10 电子伏；一颗电子每层减半走到临界能量，再二分找头顶空气相等的海拔',
    p4: '逐格加黄金分割找最远的落点，再代 25 千米；换成精确的角再算一遍，取整不变',
  },
  compute() {
    // ---------- p1 ----------
    // 每一件事，对每种说法：true = 说得通（或说法管不着），false = 说不通。
    const water = brightest(0.999, 1.337, 120);
    const benzene = brightest(0.999, 1.513, 120);
    agree(water, Math.acos(1 / (0.999 * 1.337)), 'p1：水里最亮的方向', 0.01);
    check(benzene > water + 0.08, 'p1：苯里的角明显更大');
    const facts = [
      // A 换液体，角度跟着变：刹车的光贴着电子去向，去向由电子的快慢定，液体换了不该变
      { braking: false, cherenkov: benzene > water },
      // B 各种纯净液体都发光：哪种液体里都有核，也都有折射率
      { braking: true, cherenkov: true },
      // C 磁场改偏振：说明光跟着电子走
      { braking: true, cherenkov: true },
      // D 换快电子：放光的本来就是电子
      { braking: true, cherenkov: true },
      // E 蒸馏三遍一样亮：两种说法都不靠脏东西
      { braking: true, cherenkov: true },
    ];
    const p1 = chosen(facts.map((f) => !f.braking && f.cherenkov));

    // ---------- p2 ----------
    const tiny = 1e-5; // 每一格能量乘 2^tiny，多用 tiny 层
    let thick = 0;
    let steps = 0;
    while (thick < 12) {
      thick += 0.56 * Math.LN2 * tiny;
      steps++;
    }
    const tens = (steps * tiny) * Math.log10(2);
    agree(tens, 12 / 0.56 / Math.LN10, 'p2：两条路一致', 1e-4);

    // ---------- p3 ----------
    const landed = 1e6 * 88e6;
    const first = landed / (1 - 0.9);
    const times = first / 1e10 / 1e4;
    agree(times, (1e6 * 88e6) / 0.1 / 1e14, 'p3：几万倍', 1e-9);
    let energy = first;
    let depth = 0;
    const slice = 1e-4;
    while (energy > 88e6) {
      energy /= 2 ** slice;
      depth += 37 * Math.LN2 * slice;
    }
    const above = (h: number): number => 1030 * Math.exp(-h / 8);
    const height = bisect((h) => above(h) - depth, 0, 20);
    agree(height, 8 * Math.log(1030 / (37 * Math.log(1e7))), 'p3：两条路一致', 1e-3);
    check(height > 3.46, 'p3：最热闹的地方在山口（3460 米）上面');
    check(above(3.46) > depth, 'p3：山口头顶的空气比峰深');

    // ---------- p4 ----------
    const index = (h: number): number => 1 + 2.9e-4 * Math.exp(-h / 8);
    const land = (h: number): number => 1000 * h * Math.sqrt(2 * (index(h) - 1));
    const exact = (h: number): number => 1000 * h * Math.tan(Math.acos(1 / index(h)));
    const farthest = (f: (h: number) => number): number => {
      let top = 0;
      for (let h = 0; h <= 60; h += 0.01) if (f(h) > f(top)) top = h;
      let [a, b] = [top - 0.02, top + 0.02];
      while (b - a > 1e-9) {
        const c = b - (b - a) * 0.618;
        const d = a + (b - a) * 0.618;
        if (f(c) > f(d)) b = d;
        else a = c;
      }
      return (a + b) / 2;
    };
    const high = farthest(land);
    const highExact = farthest(exact);
    agree(high, 16, 'p4：求导得 16', 1e-5);
    check(Math.round(highExact) === 16 && Math.round(exact(highExact)) === Math.round(land(high)), 'p4：不用小角近似，取整不变');

    check(Math.round(exact(25)) === Math.round(land(25)), 'p4：25 千米处，不用小角近似，取整不变');
    agree(land(25), 1000 * Math.sqrt(5.8e-4) * 25 * Math.exp(-25 / 16), 'p4：25 千米处两条路一致', 1e-6);

    if (process.argv.includes('--show')) console.log({ p1, water: (water * 180) / Math.PI, benzene: (benzene * 180) / Math.PI, tens, first, depth, height, high, r: land(high), r25: land(25), times, rExact: exact(highExact) });
    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: 12 / 0.56 / Math.LN10 },
      p3: { type: 'tuple', value: [times, 8 * Math.log(1030 / (37 * Math.log(1e7)))] },
      p4: { type: 'tuple', value: [16, land(16), land(25)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
