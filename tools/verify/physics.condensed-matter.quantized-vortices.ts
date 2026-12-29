// 独立验算 physics.condensed-matter.quantized-vortices 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：丝上的环量由一条拐弯的涡旋线直接积分出流速、再绕圈加起来；地球的环量沿着真的圈一小段一小段加；
// 涡旋环由能量、速率两条已知的式子直接数值求解，不先消去半径；薄膜的直线由常量算出，原子一个个摆上去数。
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

/** 跟着地球转的方圈，边长 side，在北纬 lat 度。圈平放（azimuth 不给），或竖着、圈面的法线朝北偏东 azimuth 弧度。沿圈把 (Ω × r)·dl 加起来。 */
function earthLoop(side: number, latDeg: number, azimuth?: number): number {
  const omega = 7.292e-5;
  const lat = (latDeg * Math.PI) / 180;
  // 当地的坐标：x 朝东，y 朝北，z 朝上
  const spin: Vec = [0, omega * Math.cos(lat), omega * Math.sin(lat)];
  const h = side / 2;
  // 圈面里的两个方向 p、q，p × q 是法线
  const p: Vec = azimuth === undefined ? [1, 0, 0] : [-Math.cos(azimuth), Math.sin(azimuth), 0];
  const q: Vec = azimuth === undefined ? [0, 1, 0] : [0, 0, 1];
  const at = (a: number, b: number): Vec => [a * p[0] + b * q[0], a * p[1] + b * q[1], a * p[2] + b * q[2]];
  const corners = [at(-h, -h), at(h, -h), at(h, h), at(-h, h)];
  let sum = 0;
  corners.forEach((c, i) => {
    const d = corners[(i + 1) % 4];
    const mid: Vec = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2, (c[2] + d[2]) / 2];
    // Ω × r 沿直边线性变，取中点就精确；地心到圈心的一份绕一圈正好抵消，不写进去
    sum += dot(cross(spin, mid), [d[0] - c[0], d[1] - c[1], d[2] - c[2]]);
  });
  return sum;
}

const RHO = 145;
const EV = 1.602e-19;

/** 芯子跟着整块转的涡旋环：能量、速率。 */
const ringE = (kappa: number, R: number, a: number) => 0.5 * RHO * kappa ** 2 * R * (Math.log((8 * R) / a) - 7 / 4);
const ringV = (kappa: number, R: number, a: number) => (kappa / (4 * Math.PI * R)) * (Math.log((8 * R) / a) - 1 / 4);

export const verification: Verification = {
  lesson: 'physics.condensed-matter.quantized-vortices',
  notes: {
    p1: '一条涡旋沿丝上来、在半路离开丝：由线积分出流速，在不同高度、不同半径绕丝加一圈，只得 1 或 0；整根丝的平均是缠着的那段的比例；离开的地方挪一挪，看平均变不变',
    p2: '在当地的坐标里写出 Ω × r，沿圈的四条边加起来，反求面积；竖着的圈转遍各个方向取最大，再试纬度',
    p3: '（1）取定 Λ，试 κ，R 由能量定，再拿速率去对；（2）试 a，R 由能量定，再拿速率去对',
    p4: '直线的斜率由玻尔兹曼常量和一份环量算；原子数由面密度算，在一块方膜上一格一个摆开，量间距',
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
    const A = !whole;
    /** 丝长 1，涡旋在高度 leave 处离开丝，沿丝取许多个圈求平均。leave 是 Infinity 表示缠满整根。 */
    const reading = (leave: number, wire = 0.001): number => {
      let s = 0;
      for (let k = 0; k < 50; k++) s += leave === Infinity ? 1 : aroundWire(wire, (k + 0.5) / 50 - leave, 2000);
      return s / 50;
    };
    agree(reading(0.6), 0.6, 'p1：缠住六成，平均是 0.6', 2e-3);
    const B = Math.abs(reading(0.6) - 0.6) < 2e-3;
    // 丝粗十倍，缠着的一段每个圈仍是一份
    const C = Math.abs(aroundWire(1, -200) - aroundWire(0.1, -200)) > 0.01;
    // 离开的地方挪一挪，中间的读数就变；缠满整根的没有离开的地方，读数不变
    const D = [0.4, 0.5, 0.7].every((x) => Math.abs(reading(x) - 0.6) > 0.05) && reading(Infinity) === 1;
    const E = Math.abs(aroundWire(0.001, 0.05 - 0.6) - 1) < 1e-3 && Math.abs(aroundWire(0.001, 0.95 - 0.6)) < 1e-3;
    const p1 = chosen([A, B, C, D, E]);

    // ---------- p2 ----------
    const quantum = 9.97e-8;
    const side = bisectN((s) => earthLoop(s, 38) - quantum, 1e-4, 1);
    const area = side ** 2 * 1e4;
    // 竖着的圈转一整圈，差得最多时和平放之比；试纬度，直到比值是 0.50
    const most = (lat: number): number => {
      let best = 0;
      for (let k = 0; k < 720; k++) best = Math.max(best, Math.abs(earthLoop(0.03, lat, (k * Math.PI) / 360)));
      return best;
    };
    const latitude = bisectN((lat) => most(lat) / earthLoop(0.03, lat) - 0.5, 1, 89);
    agree(latitude, (Math.atan(2) * 180) / Math.PI, 'p2：转遍各个方向和反正切一致', 1e-6);

    // ---------- p3 ----------
    const radiusOf = (kappa: number, energy: number, a: (R: number) => number, lo = 1e-9) =>
      bisectN((R) => ringE(kappa, R, a(R)) - energy * EV, lo, 1e-3, 100);
    const guess = (lambda: number): number => {
      const core = (R: number) => 8 * R * Math.exp(-lambda);
      return bisectN((k) => {
        const R = radiusOf(k, 10, core);
        return ringV(k, R, core(R)) - 0.272;
      }, 5e-8, 4e-7);
    };
    const thickCore = guess(9);
    const thinCore = guess(11);
    check([thickCore, thinCore].every((k) => k < 1.2 * quantum), 'p3：两次都离两份很远');
    const speedWith = (a: number, energy: number) => {
      const R = radiusOf(quantum, energy, () => a, 5 * a);
      return ringV(quantum, R, a);
    };
    const core = bisectN((a) => speedWith(a, 10) - 0.272, 1e-11, 1e-9);
    const radius = radiusOf(quantum, 10, () => core, 5 * core);
    agree(speedWith(core, 40), 0.0888, 'p3：同一个芯子，40 eV 的一只和题面一致', 1e-3);

    // ---------- p4 ----------
    const slope = (8 * Math.PI * 1.380649e-23) / quantum ** 2;
    const records = [[0.3, 1.05], [0.8, 2.05], [1.3, 5.6], [1.9, 6.7]];
    const wrong = records.flatMap(([T, s], i) => (s * 1e-8 < slope * T ? [i + 1] : []));
    check(wrong.length === 1, 'p4：只有一份在直线下面');
    // 边长 1 微米的方膜上有多少个原子，一行摆多少个
    const atoms = (1.05e-8 * 1e-12) / 6.646e-27;
    let row = 0;
    while ((row + 1) ** 2 <= atoms) row++;
    const spacing = 1e4 / (row + (atoms - row ** 2) / (2 * row + 1));

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [area, latitude] },
      p3: { type: 'tuple', value: [thickCore * 1e8, thinCore * 1e8, radius * 1e6, core * 1e10] },
      p4: { type: 'tuple', value: [wrong[0], spacing] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
