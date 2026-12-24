// 独立验算 physics.special-relativity.four-force 的 p1–p4（简单题、中等题）。
// 运动不用双曲运动的解析解：用四阶龙格-库塔法直接积分 dp/dt = F（p = γ_u m u，由 p 反解 u），
// 需要固有时就同时积分 dτ = dt/γ_u；走一段路的题积分到走过题给的距离为止。都和讲解里的公式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.four-force.ts

import { fileURLToPath } from 'node:url';
import { RK4, type Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.special-relativity._relativity.ts';

/** c = 1、m = 1 时由动量求速度。 */
const uOf = (p: number): number => p / Math.sqrt(1 + p * p);

/** 状态 [t, x, p, τ]，自变量取「力的作用时间」s，力 F 不变：dt/ds = 1，dx/ds = u，dp/ds = F，dτ/ds = 1/γ。 */
const motion =
  (F: number): Derivative =>
  (_s, y, out) => {
    const u = uOf(y[2]);
    out[0] = 1;
    out[1] = u;
    out[2] = F;
    out[3] = Math.sqrt(1 - u * u);
  };

/** 从静止出发积分到 stop(状态) 由负变正，最后一步按线性插值收尾；返回那一刻的状态。 */
function integrateUntil(F: number, stop: (y: Float64Array) => number, h = 1e-4, maxSteps = 5e7): Float64Array {
  const rk = new RK4(4);
  const y = new Float64Array([0, 0, 0, 0]);
  const prev = new Float64Array(4);
  for (let i = 0; i < maxSteps; i++) {
    prev.set(y);
    rk.step(motion(F), y[0], y, h);
    if (stop(y) >= 0) {
      const a = stop(prev);
      const b = stop(y);
      const w = a / (a - b);
      return prev.map((v, k) => v + w * (y[k] - v));
    }
  }
  throw new Error('积分没有到达终止条件');
}

export const verification: Verification = {
  lesson: 'physics.special-relativity.four-force',
  notes: {
    p1: '取 c = m = F = 1（长度单位是 mc²/F），用龙格-库塔法积分 dx/dt = u、dp/dt = F，走完 3000 m，读 ct − x，再换成厘米；另用 p = Ft、E = mc² + Fx 得 ct − x = (pc − K)/F；都和 mc²/F 核对（相差约 10⁻⁵）。',
    p2: '取 c = m = F = 1，积分到地面的第 1、2、3、4 格，和题面的表逐个核对，也和 t、t/√(1+t²)、√(1+t²) − 1、arsinh t 核对。A：任选单位，快度都配不上甲；B：积分到电子的钟读 3，地面才走 10 格多；C：丙相邻两行的差查到 2000 行都不到 1；D：动能、路程都配得上丙；E：积分出的固有时就是丁。',
    p3: '取 c = α = 1 积分到 u = 0.9，读积分出的固有时，再换成年；和 (c/α)·artanh 0.9 核对。',
    p4: '以 c/α 为时间单位、c²/α 为长度单位，用龙格-库塔法按船上的钟积分 dx/dτ = γ_u u、dp/dτ = γ_u F，到走完一半路程为止，读固有时，乘 2 再加 30；和双曲运动公式反解出的 acosh 核对。',
  },
  compute() {
    // p1（长度单位 mc²/F，m）
    const unit = 0.511 / (20000 / 3000);
    const s1 = integrateUntil(1, (y) => y[1] - 3000 / unit, 1e-2);
    const numeric = (s1[0] - s1[1]) * unit;
    const viaEnergy = (Math.sqrt(20000 ** 2 + 2 * 20000 * 0.511) - 20000) / (20000 / 3000);
    agree(numeric, viaEnergy, 'p1：积分和 (pc − K)/F', 1e-6);
    const p1 = agree(numeric * 100, unit * 100, 'p1', 2e-5);

    // p2（c = m = F = 1，地面的一格是 1）：题面的四列，按行列出
    const table = [
      [1, 0.71, 0.41, 0.88],
      [2, 0.89, 1.24, 1.44],
      [3, 0.95, 2.16, 1.82],
      [4, 0.97, 3.12, 2.09],
    ];
    const rows = table.map((_, i) => integrateUntil(1, (y) => y[0] - (i + 1)));
    type Look = (y: Float64Array) => number;
    const kinetic: Look = (y) => 1 / Math.sqrt(1 - uOf(y[2]) ** 2) - 1;
    const rapidity: Look = (y) => Math.atanh(uOf(y[2]));
    /** 第 col 列和某个量处处成正比（单位可以任取），误差不超过两位小数的舍入。 */
    const fits = (col: number, look: Look): boolean => {
      const v = rows.map(look);
      const lo = Math.max(...table.map((r, i) => (r[col] - 0.0051) / v[i]));
      const hi = Math.min(...table.map((r, i) => (r[col] + 0.0051) / v[i]));
      return lo <= hi;
    };
    check(fits(0, (y) => y[2]) && fits(1, (y) => uOf(y[2])) && fits(3, rapidity), 'p2：甲是动量，乙是速率，丁是快度');
    rows.forEach((y, i) => {
      const t = i + 1;
      const g = Math.sqrt(1 + t * t);
      [t, t / g, g - 1, Math.asinh(t)].forEach((v, k) => check(Math.abs(v - table[i][k]) < 0.0051, `p2：第 ${t} 行第 ${k + 1} 列`));
      agree(y[1], g - 1, 'p2：路程', 1e-8);
      agree(y[3], Math.asinh(t), 'p2：电子的钟', 1e-8);
    });
    // B：丁到 3 时地面走了多少格（有限就说明到得了）；C：丙相邻两行的差，记到 2000 行也不到 1
    const reach = integrateUntil(1, (y) => y[3] - 3);
    check(Math.abs(reach[0] - Math.sinh(3)) < 1e-5 && reach[0] > 10 && reach[0] < 11, 'p2 B：第 11 行超过 3');
    let maxStep = 0;
    for (let t = 1; t <= 2000; t++) maxStep = Math.max(maxStep, Math.sqrt(1 + (t + 1) ** 2) - Math.sqrt(1 + t * t));
    const p2 = chosen([
      fits(0, rapidity),
      !(reach[0] < Infinity),
      maxStep > 1,
      fits(2, kinetic) && fits(2, (y) => y[1]),
      rows.every((y, i) => Math.abs(y[3] - table[i][3]) < 0.0051),
    ]);

    // p3
    const c = 2.99792458e8;
    const year = 365.25 * 86400;
    const s3 = integrateUntil(1, (y) => uOf(y[2]) - 0.9);
    const p3 = agree((s3[3] * (c / 10)) / year, ((c / 10) * Math.atanh(0.9)) / year, 'p3', 1e-8);

    // p4（时间单位 c/α，长度单位 c²/α；1 光年 = c × 1 年）
    const yr = 3.156e7;
    const T0 = 3.0e8 / 9.8 / yr;
    const half = 1.25e6 / T0;
    const tauHalf = (() => {
      const rk = new RK4(2);
      const y = new Float64Array([0, 0]); // x、p
      const f: Derivative = (_t, st, out) => {
        out[0] = st[1];
        out[1] = Math.sqrt(1 + st[1] * st[1]);
      };
      const h = 1e-4;
      let tau = 0;
      for (let i = 0; i < 1e6; i++) {
        const before = y[0];
        rk.step(f, tau, y, h);
        // x 增长得很快，最后一步按对数插值
        if (y[0] >= half) return tau + (h * Math.log(half / before)) / Math.log(y[0] / before);
        tau += h;
      }
      throw new Error('p4 积分没走到一半路程');
    })();
    const p4 = agree(30 + 2 * T0 * tauHalf, 30 + 2 * T0 * Math.acosh(1 + half), 'p4', 1e-8);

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
