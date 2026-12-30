// 独立验算 physics.nuclear-particle-physics.stopping-power 的 p1–p4（简单题、中等题）。
//   p1 由「每份电荷 150 MeV/c」逐个粒子算快慢、动量、动能，浓淡用贝特公式（空气、水各算一遍）认人，再逐条判；
//   p2 从 1 份电荷起一份一份往上加，头一个过门槛的就是；另用 14 兆电子伏的整条贝特公式核对「最省」的 2；
//   p3 把 K^1.8 的射程反过来，一小步一小步走完 15 厘米，记下每段丢的能量；再用整条幂律核对；
//   p4 能量一格一格乘 1.01，快慢乘 2.2，数到一百万倍；再用对数核对。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.stopping-power.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4 } from './physics.newtonian-mechanics._nm.ts';

const ELECTRON = 0.511;

interface Track {
  name: string;
  mass: number;
  charge: number;
}

const tracks: Track[] = [
  { name: '电子', mass: ELECTRON, charge: 1 },
  { name: 'π 介子', mass: 140, charge: 1 },
  { name: '质子', mass: 938, charge: 1 },
  { name: 'α', mass: 3727, charge: 2 },
];

/** 贝特公式去掉只看介质的前因子；bg = 动量 / 质量，mean 是平均激发能（兆电子伏）。 */
function bethe(bg: number, charge: number, mean: number): number {
  const beta2 = (bg * bg) / (1 + bg * bg);
  return (charge ** 2 / beta2) * (Math.log((2 * ELECTRON * bg * bg) / mean) - beta2);
}

/** 只带一份电荷的粒子最淡能淡到多少：在 bg 上逐点找最小。 */
function faintest(mean: number): number {
  let least = Infinity;
  for (let bg = 1; bg < 20; bg += 0.001) least = Math.min(least, bethe(bg, 1, mean));
  return least;
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.stopping-power',
  notes: {
    p1: '四个粒子各算动量、快慢、动能和浓淡（空气 85.7、水 75 电子伏各一遍），五个选项各改写成一句能算的话',
    p2: '一份一份加电荷，头一个过门槛的',
    p3: '由射程反推沿途的能量，逐小步走完 15 厘米，各段能量相除；先核对 6 倍对得上、16 倍对不上',
    p4: '能量一格一格乘 1.01 数到一百万倍，半径每格乘 1.01 的 1.5 次方；不足一格的按比例补',
  },
  compute() {
    // ---------- p1 ----------
    const seen = [1.4, 1.4, 19, 230];
    const rows = tracks.map((t) => {
      const p = 150 * t.charge;
      const energy = Math.hypot(p, t.mass);
      return { ...t, p, beta: p / energy, kinetic: energy - t.mass };
    });
    for (const mean of [85.7e-6, 75e-6]) {
      const least = faintest(mean);
      rows.forEach((r, k) => {
        // 电子一项用重粒子的式子只当粗看：密度效应、电子自己的式子都会让它再低一点
        agree(bethe(r.p / r.mass, r.charge, mean) / least, seen[k], `p1：${r.name}的浓淡`, k === 0 ? 0.5 : 0.05);
      });
    }
    const [electron, pion, proton, alpha] = rows;
    const A = rows.every((r) => r.p === electron.p);
    const B = alpha.p === 2 * electron.p && alpha.p === 2 * pion.p && alpha.p === 2 * proton.p;
    const C = Math.abs(electron.beta - pion.beta) < 0.1;
    const D = Math.abs(alpha.kinetic / proton.kinetic - 1) < 0.03;
    const E = new Set(seen).size === seen.length; // 只看浓淡，四条要各不相同才认得全

    // ---------- p2 ----------
    let z = 1;
    while (z * z * 2 < 37 * 1e-3 * 1e4) z++; // 每微米 37 千电子伏 = 每厘米 370 兆电子伏
    agree(0.3071 * (10 / 18.015) * 0.5 * faintest(75e-6) * 2, 2, 'p2：最省的质子在水里每厘米约 2 兆电子伏', 0.03);

    // ---------- p3 ----------
    const N = 300000;
    const step = 15 / N;
    /** 剩余射程 r 处的能量（射程 15 厘米时为 1），由 R(K) 二分反推。 */
    const left = (r: number): number => bisect((k) => k ** 1.8 - r / 15, 0, 1.0001);
    const skin = (left(15) - left(15 - 100 * step)) / (100 * step);
    const last = (cm: number): number => left(cm) / cm / skin;
    agree(last(1), 6, 'p3：最后 1 厘米的 6 倍对得上', 0.01);
    check(Math.abs(last(0.5) / 16 - 1) > 0.4, 'p3：最后半厘米的 16 倍对不上');
    // 另一条路：dK/dx = −1/(1.8 K^0.8)·(1/15)，从入口往里走到剩 0.5 厘米
    const walked = rk4((_x, [k]) => [-1 / (15 * 1.8 * k ** 0.8)], [1], 0, 14.5, 20000)[0];
    agree(walked / 0.5 / (1 / (15 * 1.8)), last(0.5), 'p3：两条路一致', 1e-3);

    // ---------- p4 ----------
    let rate = 1;
    let radius = 12;
    while (rate * 2.2 <= 1e6) {
      rate *= 2.2;
      radius *= 1.01 ** 1.5;
    }
    const rest = bisect((s) => rate * 2.2 ** s - 1e6, 0, 1);
    radius *= 1.01 ** (1.5 * rest);
    agree(radius, 12 * Math.exp((1.5 * Math.log(1.01) * Math.log(1e6)) / Math.log(2.2)), 'p4：两条路一致', 1e-9);
    if (process.argv.includes('--show')) console.log({ rows, z, skin, one: last(1), half: last(0.5), exact: 1.8 * 30 ** (4 / 9), radius });

    return {
      p1: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p2: { type: 'number', value: z },
      p3: { type: 'number', value: walked * 15 * 1.8 * 2 },
      p4: { type: 'number', value: radius },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
