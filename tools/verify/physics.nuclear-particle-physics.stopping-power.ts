// 独立验算 physics.nuclear-particle-physics.stopping-power 的 p1–p4（简单题、中等题）。
//   p1 由「每份电荷 150（选项 E 是 75）MeV/c」逐个粒子算快慢、动量、动能，浓淡用贝特公式（空气、水各算一遍）认人，再逐条判；
//   p2 让碳核从光速起一点点慢下来，头一次过门槛的速度就是；再用平方根核对，另用整条贝特公式算出解答里的 0.35；
//   p3 把 K^1.8 的射程反过来，一小步一小步走完 15 厘米，记下每段丢的能量；第二个数由二分法找；再用整条幂律核对；
//   p4 能量一点点加，圈一到 12.5 微米就停，数快慢乘了多少；再用对数核对。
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
    p1: '四个粒子各算动量、快慢、动能和浓淡（空气 85.7、水 75 电子伏各一遍），五个选项各改写成一句能算的话；选项 E 换成 75 再算一遍浓淡，两两至少差到一倍半',
    p2: '碳核的速度从 1 往下一格一格降，头一次过门槛的；平方根核对',
    p3: '由射程反推沿途的能量，逐小步走完 15 厘米，各段能量相除；先核对 6 倍对得上、16 倍对不上，再二分找真有 16 倍的那一段',
    p4: '能量一点点加到圈长到 12.5 微米，快慢跟着连乘；对数核对',
  },
  compute() {
    // ---------- p1 ----------
    const seen = [1.4, 1.4, 19, 230];
    const rows = tracks.map((t) => {
      const p = 150 * t.charge;
      const energy = Math.hypot(p, t.mass);
      return { ...t, p, beta: p / energy, kinetic: energy - t.mass };
    });
    let told = true;
    for (const mean of [85.7e-6, 75e-6]) {
      const least = faintest(mean);
      rows.forEach((r, k) => {
        // 电子一项用重粒子的式子只当粗看：密度效应、电子自己的式子都会让它再低一点
        agree(bethe(r.p / r.mass, r.charge, mean) / least, seen[k], `p1：${r.name}的浓淡`, k === 0 ? 0.5 : 0.05);
      });
      const half = rows.map((r) => bethe(r.p / 2 / r.mass, r.charge, mean) / least);
      agree(half[1], 3, 'p1：动量减半后 π 介子约 3', 0.03);
      half.sort((a, b) => a - b);
      told &&= half.every((h, k) => k === 0 || h / half[k - 1] > 1.5);
    }
    const [electron, pion, proton, alpha] = rows;
    const A = rows.every((r) => r.p === electron.p);
    const B = alpha.p === 2 * electron.p && alpha.p === 2 * pion.p && alpha.p === 2 * proton.p;
    const C = Math.abs(electron.beta - pion.beta) < 0.1;
    const D = Math.abs(alpha.kinetic / proton.kinetic - 1) < 0.03;
    const E = told;

    // ---------- p2 ----------
    const threshold = 37 * 1e-3 * 1e4; // 每微米 37 千电子伏 = 每厘米 370 兆电子伏
    const seenAt = [6, 8, 14, 26].filter((z) => z * z * 2 >= threshold);
    check(seenAt.join() === '14,26', 'p2：和最省的质子一样快时，看得见的是硅和铁');
    let speed = 1;
    while ((36 * 2) / speed ** 2 < threshold) speed -= 1e-8;
    agree(speed, 1 / Math.sqrt(threshold / 72), 'p2：两条路一致', 1e-6);
    const perCm = 0.3071 * (10 / 18.015);
    agree(perCm * faintest(75e-6), 2, 'p2：最省的质子在水里每厘米约 2 兆电子伏', 0.03);
    const full = bisect((bg) => perCm * bethe(bg, 6, 75e-6) - threshold, 0.1, 2);
    agree(full / Math.hypot(1, full), 0.35, 'p2：把对数算进去约 0.35', 0.01);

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
    const exactSkin = 1 / (15 * 1.8);
    const mm = 10 * bisect((cm) => left(cm) / cm / exactSkin - 16, 0.01, 0.5);
    agree(mm, 150 / (16 / 1.8) ** 2.25, 'p3：真有 16 倍的一段', 1e-6);

    // ---------- p4 ----------
    const tiny = 1e-5; // 每一格是「乘 1.01」的十万分之一
    let steps = 0;
    let radius = 12;
    while (radius < 12.5) {
      radius *= 1.01 ** (1.5 * tiny);
      steps++;
    }
    const counted = 2.2 ** (steps * tiny);
    const faster = Math.exp((Math.log(2.2) * Math.log(12.5 / 12)) / (1.5 * Math.log(1.01)));
    agree(counted, faster, 'p4：两条路一致', 1e-4);
    const ring = (times: number): number => 12 * 1.01 ** ((1.5 * Math.log(times)) / Math.log(2.2));
    agree(ring(1e6), 15.6, 'p4：快一百万倍的圈', 2e-3);
    check(ring(9) > 12.5 && ring(14) < 12.62, 'p4：快 9 到 14 倍的圈在 12.5 到 12.6 微米');
    if (process.argv.includes('--show')) console.log({ rows, speed, half: last(0.5), mm, counted, faster, r9: ring(9), r14: ring(14) });

    return {
      p1: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p2: { type: 'number', value: 1 / Math.sqrt(threshold / 72) },
      p3: { type: 'tuple', value: [walked * 15 * 1.8 * 2, mm] },
      p4: { type: 'number', value: faster },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
