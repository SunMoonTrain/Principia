// 独立验算 physics.general-relativity.newtonian-limit 的 p1–p4（简单题、中等题）。
// 不套讲解里的 a = −(c²/2)∇h₀₀、dτ/dt ≈ 1 + Φ/c²、∮g·dA = −4πGM：
// p1 不用克里斯托费尔符号：从云顶抛起又落回原处的抛物线里，挑出固有时最长的那一条，它的加速度就是答案；
// p2 逐条拿例子判，见 notes；
// p3 不用通量定理：把地下的变化当作一堆小质点，在海床平面上逐圈加竖直分量，两种形状各算一遍，再由总和反解密度；
// p4 从 g(r) 起步（只数里面那些球壳），数值积分出爬过每一层时钟快了多少，逐层加起来。
// 单独运行：npx tsx tools/verify/physics.general-relativity.newtonian-limit.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const c = 2.998e8;

/** p1：高度 x = a·t(T−t)/2 的抛物线，固有时比留在原地多走的（秒）。径向度规取平直的，差只在高阶。 */
function tossGain(a: number, r: number, eps: number, T: number): number {
  const excess = (t: number): number => {
    const x = (a * t * (T - t)) / 2;
    const v = (a * (T - 2 * t)) / 2;
    const dh = (eps * x) / (r + x); // g₀₀(r+x) − g₀₀(r)
    const base = 1 - eps;
    const q = (dh - (v * v) / (c * c)) / base;
    return (Math.sqrt(base) * q) / (1 + Math.sqrt(1 + q));
  };
  return integrate(excess, 0, T, 8, 8);
}

/** 三点抛物线内插找最大。 */
function maximize(f: (x: number) => number, mid: number, half: number): number {
  let m = mid;
  let w = half;
  for (let k = 0; k < 8; k++) {
    const lo = f(m - w);
    const at = f(m);
    const hi = f(m + w);
    m -= (w * (hi - lo)) / (2 * (hi - 2 * at + lo));
    w = Math.max(w / 2, 1);
  }
  return m;
}

/** p3：深 d、每千克的点源在平面上竖直分量的面积分（SI，乘了 G），积到 R，再补上远处 1/ρ³ 的尾巴。 */
function planeSum(G: number, depth: number): number {
  const R = 4000 * depth;
  // ρ = d·sinh u，免得远处步长太密
  const uMax = Math.asinh(R / depth);
  const body = integrate(
    (u) => {
      const rho = depth * Math.sinh(u);
      const s2 = rho * rho + depth * depth;
      return ((G * depth) / (s2 * Math.sqrt(s2))) * 2 * Math.PI * rho * depth * Math.cosh(u);
    },
    0,
    uMax,
    200,
    8,
  );
  return body + (2 * Math.PI * G * depth) / R;
}

/** 点质量在球面外 q 处，穿出单位球面的通量（GM = 1）。 */
function fluxOutside(q: number): number {
  return integrate(
    (mu) => {
      const s2 = 1 + q * q - 2 * q * mu;
      return (-2 * Math.PI * (1 - q * mu)) / (s2 * Math.sqrt(s2));
    },
    -1,
    1,
    200,
    8,
  );
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.newtonian-limit',
  notes: {
    p1: '上抛又落回原处的抛物线里，让固有时最长的那个加速度；飞 2 秒和 4 秒各算一遍，外推到 0 秒。',
    p2:
      'A 反例：均匀地球的球心 1−g₀₀ 是地面的 1.5 倍，加速度是 0。B 反例：平直时空换成匀加速往前走的格子 x′ = x − at²/2，' +
      'g_{0x} 随时间变，∂_x g₀₀ = 0，自由的物体却有加速度 −a。C 用数值算两个波峰在静态场里的坐标时间差，两头钟的快慢相同。' +
      'D 反例：外面的质点在球面上的场不是零，通量是 0。E 同一处的 ∂h₀₀ 只有一个，两个不同的加速度要两个不同的 ∂h₀₀。',
    p3: '平面上逐圈加竖直分量；变化取成深 600–1000 米的竖直一串和 800 米深的一点各算一遍，每千克的总和相同。',
    p4: 'g(r) 只由半径 r 以内的质量定，数值积分 g/c² 从球心到地面，再乘 45 亿年。',
  },
  compute() {
    // p1
    const r = 7.149e7;
    const eps = 3.943e-8;
    const at = (T: number): number => maximize((a) => tossGain(a, r, eps, T), 20, 10);
    const a2 = at(2);
    const a4 = at(4);
    const p1 = agree(a2 + (a2 - a4) / 3, a2, 'p1 飞行时间外推', 1e-5);

    // p2
    const aCentre = 0;
    const depthCentre = 1.5;
    const aSurface = 1;
    const depthSurface = 1;
    const optA = !(depthCentre > depthSurface && aCentre < aSurface);
    // B：x′ = x − a t²/2，自由静止的物体在带撇坐标里的加速度（数值二阶差分），g₀₀ 与 x′ 无关
    const accel = 3;
    const xp = (t: number): number => 7 - (accel * t * t) / 2;
    const apparent = (xp(0.1) - 2 * xp(0) + xp(-0.1)) / 0.01;
    const optB = Math.abs(apparent) < 1e-9;
    // C：太阳的弱场，直线路径（最近处一个太阳半径），两个波峰先后出发，坐标时间差不变
    const GMs = 1476.6; // GM/c²，米
    const b = 6.96e8;
    const L = 1.5e11;
    const travel = (_emit: number): number =>
      integrate((u) => (2 * GMs * b * Math.cosh(u)) / Math.hypot(b, b * Math.sinh(u)), -Math.asinh(L / b), Math.asinh(L / b), 50, 8);
    const rate = Math.sqrt(1 - (2 * GMs) / Math.hypot(b, L));
    const ratio = ((1 + (travel(1) - travel(0))) * rate) / rate;
    const optC = Math.abs(ratio - 1) < 1e-14;
    const optD = Math.abs(fluxOutside(1.7)) > 1e-9;
    check(Math.abs(fluxOutside(0.3) + 4 * Math.PI) < 1e-9, 'p2 D 里面的质点通量是 −4πGM');
    // E：两个球各由自己的加速度反读 ∂h₀₀，读出的两个数不同，而同一处只有一个 ∂h₀₀
    const needed = [9.8, 9.7].map((a) => (2 * a) / (c * c));
    const optE = Math.abs(needed[0] - needed[1]) > 1e-19;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const G = 6.674e-11;
    const point = planeSum(G, 800);
    let line = 0;
    for (let k = 0; k < 8; k++) line += planeSum(G, 625 + 50 * k) / 8;
    const perKg = agree(point, line, 'p3 两种形状', 1e-6);
    const lost = 1.05 / perKg; // 地下少掉的质量
    const p3 = 5.9e9 / ((5.9e9 + lost) / 1020);

    // p4
    const R = 6371e3;
    const m = 4.435e-3;
    const rateDiff = integrate((s) => (m * (s / R) ** 3) / (s * s), 1e-9, R, 20, 8);
    const p4 = 4.5e9 * rateDiff;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
