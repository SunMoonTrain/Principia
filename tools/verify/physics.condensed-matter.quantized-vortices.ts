// 独立验算 physics.condensed-matter.quantized-vortices 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：丝上的环量由一条拐弯的涡旋线直接积分出流速、再绕圈加起来；地球的环量沿着真的圈一小段一小段加；
// 涡旋环由两条已知的式子连芯子的半径一起数值求解；薄膜一点一点加热，直到越过转变线。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.quantized-vortices.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];

const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** 半无限直线（从原点出发，沿单位矢量 u 伸到无穷远，环量是 1、方向沿 u）在 r 处造成的流速。 */
function halfLine(u: Vec, r: Vec): Vec {
  const along = dot(r, u);
  const len = Math.sqrt(dot(r, r));
  const c = cross(u, r);
  const d2 = dot(c, c);
  const k = (1 + along / len) / (4 * Math.PI * d2);
  return [c[0] * k, c[1] * k, c[2] * k];
}

/** 涡旋从下面沿着丝（z 轴）上来，在 z = 0 离开丝，横着走到远处的壁上。在高度 z 绕丝画一个半径 a 的圈，返回环量（以一份为单位）。 */
function aroundWire(a: number, z: number, n = 20_000): number {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * (i + 0.5)) / n;
    const r: Vec = [a * Math.cos(t), a * Math.sin(t), z];
    const up = halfLine([0, 0, -1], r); // 沿丝往上来的半条 = 往下伸的半条反号
    const out = halfLine([1, 0, 0], r);
    const v: Vec = [out[0] - up[0], out[1] - up[1], out[2] - up[2]];
    sum += (-Math.sin(t) * v[0] + Math.cos(t) * v[1]) * a * ((2 * Math.PI) / n);
  }
  return sum;
}

/** 跟着地球转的方圈，边长 side，圈面的法线 normal 朝上或朝北，沿圈把 (Ω × r)·dl 加起来。 */
function earthLoop(side: number, normal: 'up' | 'north'): number {
  const omega = 7.292e-5;
  const lat = (38 * Math.PI) / 180;
  // 当地的坐标：x 朝东，y 朝北，z 朝上
  const spin: Vec = [0, omega * Math.cos(lat), omega * Math.sin(lat)];
  const h = side / 2;
  // 面对法线，逆时针走
  const corners: Vec[] =
    normal === 'up'
      ? [[-h, -h, 0], [h, -h, 0], [h, h, 0], [-h, h, 0]]
      : [[-h, 0, -h], [-h, 0, h], [h, 0, h], [h, 0, -h]];
  let sum = 0;
  corners.forEach((p, i) => {
    const q = corners[(i + 1) % 4];
    const mid: Vec = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
    // Ω × r 沿直边线性变，取中点就精确；地心到圈心的一份绕一圈正好抵消，不写进去
    sum += dot(cross(spin, mid), [q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
  });
  return sum;
}

const RHO = 145;
const EV = 1.602e-19;

/** 芯子跟着整块转的涡旋环：能量、速率。 */
const ringE = (kappa: number, R: number, a: number) => 0.5 * RHO * kappa ** 2 * R * (Math.log((8 * R) / a) - 7 / 4);
const ringV = (kappa: number, R: number, a: number) => (kappa / (4 * Math.PI * R)) * (Math.log((8 * R) / a) - 1 / 4);

/** 一片膜从冷慢慢加热，每步看超流部分还托不托得住那条线，返回散掉的温度和那时剩下的比例。 */
function warmUp(sigma0: number): { T: number; left: number } {
  const step = 1e-6;
  for (let i = 1; ; i++) {
    const T = i * step;
    const left = 1 - (T / 2) ** 3;
    if (sigma0 * left <= 3.49e-8 * T) return { T, left };
  }
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.quantized-vortices',
  notes: {
    p1: '一条涡旋沿丝上来、在半路离开丝：由线积分出流速，在不同高度、不同半径绕丝加一圈，只得 1 或 0；整根丝的平均是缠着的那段的比例',
    p2: '在当地的坐标里写出 Ω × r，沿圈的四条边加起来，反求面积；竖起来的圈照样加一遍',
    p3: '先由甲环的两个读数连同 a 一起数值求出 κ、R，再求收下 40 eV 的环有多大、多快，查题面给的两个 Λ 接得上',
    p4: '一点一点加热，直到剩下的超流部分低于转变线',
  },

  compute() {
    // ---------- p1 ----------
    const small = aroundWire(0.1, -200);
    const large = aroundWire(1, -200);
    agree(small, 1, 'p1：缠着的一段，小圈', 1e-6);
    agree(large, 1, 'p1：缠着的一段，大圈', 1e-6);
    const heights = [-3, -1, -0.3, -0.1, 0.1, 0.3, 1, 3].map((z) => aroundWire(0.05, z));
    // 每一处的圈只有 1 或 0；离开的地方以下是 1，以上是 0
    const whole = heights.every((c, i) => Math.abs(c - (i < 4 ? 1 : 0)) < 1e-4);
    check(whole, 'p1：每个圈的环量都是整数份');
    const A = Math.abs(large / small - 0.1) < 0.05;
    const B = Math.abs(small - 1) < 1e-4; // 丝占着芯子的位置，液体里没有芯子，绕一圈照样是一份
    const C = !whole;
    // 离开丝的地方由顶上移到六成高：平均由 1 连续变到 0.6，取定的一处（七成高）只见过 1 和 0
    const seen = new Set<number>();
    let average = 1;
    for (let k = 0; k <= 40; k++) {
      average = 1 - k / 100;
      if (Math.abs(average - 0.7) > 1e-9) seen.add(Math.round(aroundWire(0.001, 0.7 - average) * 1e4) / 1e4);
    }
    agree(average, 0.6, 'p1：平均停在 0.6', 1e-9);
    const D = [...seen].every((c) => Math.abs(c) < 1e-3 || Math.abs(c - 1) < 1e-3) && seen.size >= 2;
    const h = 6.62607015e-34;
    const E = h / (2 * 5.00823e-27) < h / 6.64648e-27;
    const p1 = chosen([A, B, C, D, E]);

    // ---------- p2 ----------
    const quantum = 9.97e-8;
    const side = bisectN((s) => earthLoop(s, 'up') - quantum, 1e-4, 1);
    const area = side ** 2 * 1e4;
    const upright = earthLoop(side, 'north') / quantum;
    check(upright > 1, 'p2：竖起来反而多');

    // ---------- p3 ----------
    // 甲的 Λ = 9.76 就是 a = 8R·e^{−9.76}；κ 试着取，R 由能量定，再拿速率去对
    const radiusOf = (kappa: number, energy: number, a: (R: number) => number) =>
      bisectN((R) => ringE(kappa, R, a(R)) - energy * EV, 1e-9, 1e-3);
    const coreA = (R: number) => 8 * R * Math.exp(-9.76);
    const speedA = (k: number) => {
      const R = radiusOf(k, 10, coreA);
      return ringV(k, R, coreA(R));
    };
    const kappa = bisectN((k) => speedA(k) - 0.272, 5e-8, 2e-7);
    const RA = radiusOf(kappa, 10, coreA);
    const a = coreA(RA);
    const RB = radiusOf(kappa, 40, () => a);
    agree(Math.log((8 * RB) / a), 11.0, 'p3：乙的 Λ 和题面一致', 1e-3);
    check(a > 1.2e-10 && a < 1.35e-10, 'p3：芯子约一个原子粗');
    const coreB = (R: number) => 8 * R * Math.exp(-11);
    const RB2 = radiusOf(kappa, 40, coreB);
    const ratio = ringV(kappa, RB2, coreB(RB2)) / ringV(kappa, RA, a);
    agree(ratio, ringV(kappa, RB, a) / 0.272, 'p3：不用题面的 Λ、连 a 一起算，比值一样', 2e-3);

    // ---------- p4 ----------
    const thick = warmUp(6e-8);
    const thin = warmUp(3e-8);
    check(thin.left > thick.left, 'p4：薄的一片剩得多');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [area, upright] },
      p3: { type: 'tuple', value: [ratio, kappa * 1e8] },
      p4: { type: 'tuple', value: [thick.T, thick.left * 100, thin.left * 100] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
