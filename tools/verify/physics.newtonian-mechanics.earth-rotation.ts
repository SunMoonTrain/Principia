// 独立验算 physics.newtonian-mechanics.earth-rotation 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的结论（傅科摆以 ω|sin λ| 转、水平运动受的科里奥利力 2mωv′|sin λ|）；
// 二是不用这些结论：傅科摆在地面参考系里积分摆球的水平运动，科里奥利力用完整的 ω（竖直、水平两个分量）按分量算叉积，
// 量出摆动平面转动的快慢，再解出转得和题面一样快的纬度；列车的科里奥利力按东、北、上三个分量算叉积；
// 炮弹的偏移在地面参考系里一步步积分。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.earth-rotation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, cross, deg, rk4Step, scale, type V3 } from './physics.newtonian-mechanics._nm.ts';

const DAY = 86164;
const OMEGA = (2 * Math.PI) / DAY;

/** 地面参考系（东、北、上）里纬度 λ 处的角速度矢量。 */
const omegaAt = (latDeg: number, w = OMEGA): V3 => [0, w * Math.cos(latDeg * deg), w * Math.sin(latDeg * deg)];

/**
 * 傅科摆：摆球在水平面里的小振动（周期 16 s，回复力指向平衡位置），加上科里奥利力 −2ω × v′ 的水平分量
 * （ω 取完整的矢量）。从 (1, 0) 由静止释放，积分 hours 小时，记下每次离平衡位置最远时位置的方向；
 * 方向角加倍后展开（摆动平面转半圈就和原来重合），用最小二乘求出转动的角速度（rad/s，逆时针为正）。
 */
function foucaultRate(latDeg: number, hours: number): number {
  const W = omegaAt(latDeg);
  const O2 = ((2 * Math.PI) / 16) ** 2;
  const rhs = (_t: number, s: number[]): number[] => {
    const c = cross(W, [s[2], s[3], 0]);
    return [s[2], s[3], -O2 * s[0] - 2 * c[0], -O2 * s[1] - 2 * c[1]];
  };
  const h = 0.02;
  let s = [1, 0, 0, 0];
  let t = 0;
  const ts: number[] = [];
  const as: number[] = [];
  let prev = 0;
  while (t < hours * 3600) {
    const n = rk4Step(rhs, t, s, h);
    const rv = n[0] * n[2] + n[1] * n[3];
    if (prev > 0 && rv <= 0) {
      let lo = 0;
      let hi = h;
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2;
        const m = rk4Step(rhs, t, s, mid);
        if (m[0] * m[2] + m[1] * m[3] > 0) lo = mid;
        else hi = mid;
      }
      const m = rk4Step(rhs, t, s, (lo + hi) / 2);
      ts.push(t + (lo + hi) / 2);
      as.push(2 * Math.atan2(m[1], m[0]));
    }
    s = n;
    t += h;
    prev = rv;
  }
  for (let i = 1; i < as.length; i++) {
    while (as[i] - as[i - 1] > Math.PI) as[i] -= 2 * Math.PI;
    while (as[i] - as[i - 1] < -Math.PI) as[i] += 2 * Math.PI;
  }
  const n = ts.length;
  const mt = ts.reduce((a, b) => a + b, 0) / n;
  const ma = as.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (ts[i] - mt) * (as[i] - ma);
    sxx += (ts[i] - mt) ** 2;
  }
  return sxy / sxx / 2;
}

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.earth-rotation',
  notes: {
    p1: 'sin λ = 11.9°/h ÷ (360°/86164 s)；和积分核对：地面参考系里积分摆球 1 小时，科里奥利力用完整的 ω 按分量算，量出摆动平面转动的角速度，用割线法解出每小时顺时针转 11.9° 的纬度。',
    p2: '逐条用例子算 −2ω × v′ 的东、北分量：A 北纬 45° 向东流，水平分量不是零（错）；B 北纬 10°、45°、80° 朝 8 个方向流，水面垂直于重力和科里奥利力的合力，量右岸比左岸高多少，都是正的（对）；C 在惯性系里算向东流的水，绕地轴的圆周运动每千克多要的向心力，去掉 v′²/r，乘 sin λ，和叉积的水平分量一致，都是 ωv′ sin λ 的 2 倍（错）；D 赤道上向北流，三个分量都是零（对）；E 水面垂直于重力和科里奥利力的合力，质量取 1 和 2，斜的角度一样（错）。',
    p3: '2mωv sin40°；和分量核对：列车朝东、朝北、朝东北行驶时，在东、北、上坐标里算 −2mω × v′，水平分量的大小都一样。',
    p4: 'ωv′t² sin λ，v′ = 370 m ÷ 2 s；和积分核对：在东、北两个方向积分 −2ω × v′（只留水平运动，2 s），量出向东的位移。',
  },
  compute() {
    // p1（度）：割线法解 rate(λ) = −11.9°/h
    const target = (-11.9 * deg) / 3600;
    let l0 = 40;
    let l1 = 60;
    let f0 = foucaultRate(l0, 1) - target;
    let f1 = foucaultRate(l1, 1) - target;
    for (let i = 0; i < 8 && Math.abs(f1) > 1e-15 && f1 !== f0; i++) {
      const l2 = l1 - (f1 * (l1 - l0)) / (f1 - f0);
      l0 = l1;
      f0 = f1;
      l1 = l2;
      f1 = foucaultRate(l1, 1) - target;
    }
    const p1 = agree(l1, Math.asin((11.9 * DAY) / (360 * 3600)) / deg, 'p1 都柏林的纬度', 1e-6);

    // p2：−2ω × v′ 的（东、北、上）分量，流速取 1 m/s
    const cor = (latDeg: number, dir: V3): V3 => scale(-2, cross(omegaAt(latDeg), dir));
    const N: V3 = [0, 1, 0];
    const E: V3 = [1, 0, 0];
    const small = 1e-12;
    const optA = Math.hypot(cor(45, E)[0], cor(45, E)[1]) < small;
    // B：水面上沿右边方向走一步，高度的变化使位移垂直于合力（重力 + 科里奥利力）
    const riseToRight = (latDeg: number, th: number) => {
      const c = cor(latDeg, [Math.cos(th), Math.sin(th), 0]);
      const F: V3 = [c[0], c[1], c[2] - 9.8];
      return -(F[0] * Math.sin(th) - F[1] * Math.cos(th)) / F[2];
    };
    const optB = [10, 45, 80].every((lat) => Array.from({ length: 8 }, (_v, k) => riseToRight(lat, (k * Math.PI) / 4)).every((x) => x > small));
    // C：惯性系里绕地轴的圆周运动，流速取 1 m/s，离地轴 r
    const lat = 45;
    const r = 6.37e6 * Math.cos(lat * deg);
    const extra = ((OMEGA * r + 1) ** 2 / r - OMEGA ** 2 * r - 1 / r) * Math.sin(lat * deg);
    const south = agree(-cor(lat, E)[1], extra, 'p2 C 每千克水被推向南岸的力', 1e-6);
    const optC = Math.abs(south / (OMEGA * Math.sin(lat * deg)) - 1) < 1e-3;
    const optD = Math.hypot(...cor(0, N)) < small;
    // E：合力（重力 + 科里奥利力）和竖直方向的夹角，就是水面横着斜的角度
    const tilt = (m: number) => {
      const c = cor(45, N);
      return Math.atan2(m * Math.hypot(c[0], c[1]), m * 9.8 - m * c[2]);
    };
    const optE = Math.abs(tilt(2) / tilt(1) - 2) < 1e-3;
    check(Math.abs(tilt(2) - tilt(1)) < 1e-18, 'p2 E 水面斜的角度和水量无关');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（N）
    const m3 = 4.0e5;
    const v3 = 300 / 3.6;
    const W3 = omegaAt(40, 7.29e-5);
    const horiz = (dir: V3) => {
      const F = scale(-2 * m3, cross(W3, scale(v3, dir)));
      return Math.hypot(F[0], F[1]);
    };
    const h1 = horiz([1, 0, 0]);
    check(Math.abs(horiz([0, 1, 0]) - h1) < 1e-9 * h1 && Math.abs(horiz([Math.SQRT1_2, Math.SQRT1_2, 0]) - h1) < 1e-9 * h1, 'p3 朝向不影响水平分量');
    const p3 = agree(h1, 2 * m3 * 7.29e-5 * v3 * Math.sin(40 * deg), 'p3 列车受的科里奥利力的水平分量', 1e-12);

    // p4（cm）：只留水平运动，出发时朝正北
    const v4 = 370 / 2;
    const W4 = omegaAt(44.5, 7.29e-5);
    let s4 = [0, 0, 0, v4];
    const n4 = 2000;
    for (let i = 0; i < n4; i++) {
      s4 = rk4Step(
        (_t: number, s: number[]) => {
          const c = cross(W4, [s[2], s[3], 0]);
          return [s[2], s[3], -2 * c[0], -2 * c[1]];
        },
        0,
        s4,
        2 / n4,
      );
    }
    const p4 = agree(s4[0] * 100, 7.29e-5 * v4 * 4 * Math.sin(44.5 * deg) * 100, 'p4 炮弹向东偏', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
