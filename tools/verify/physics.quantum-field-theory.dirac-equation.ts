// 独立验算 physics.quantum-field-theory.dirac-equation 的 p1–p4（简单题、中等题）。
// 第 1 题按每一步能量守恒倒推；第 2 题在匀强磁场里把 (σ·Π)² 写成大矩阵，电荷取 0 时看翻自旋要不要能量，中子的一份由两个自旋 ½ 拼成的总自旋朝上的状态求平均、二分反解；
// 第 3 题把 R、L 的方程按时间积分，不用正弦余弦的现成解；第 4 题的概率密度由径向方程数值积分、归一得到，剩一个的时刻用一次次减半去数。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.dirac-equation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/**
 * 静质量 1、电荷大小 charge 的粒子在 B = 1 的磁场里（ħ = c = 1），翻自旋改变的能量除以 2B，就是磁矩。
 * [Π₊, Π₋] 的次序由升降算符的截断矩阵乘出来：Π₋ = √(2·charge)·a，Π₊ 是它的转置。返回以 eħ/2m 为单位的磁矩。
 */
function diracMoment(charge: number, size = 12): number {
  const lower: number[][] = Array.from({ length: size }, (_, i) =>
    Array.from({ length: size }, (_, j) => (j === i + 1 ? Math.sqrt(2 * charge * j) : 0)),
  );
  const raise = lower.map((_, i) => lower.map((row) => row[i]!));
  const times = (a: number[][], b: number[][]) =>
    a.map((row) => b[0]!.map((_, j) => row.reduce((s, x, k) => s + x * b[k]![j]!, 0)));
  // σ·Π 的两个非对角块相乘，得两种自旋各自的 (σ·Π)²；取同一个轨道状态，比两种自旋的能量
  const up = times(lower, raise);
  const down = times(raise, lower);
  const level = 3;
  const flip = (up[level]![level]! - down[level]![level]!) / 2; // 除以 2m
  return flip / 2 / 0.5; // 磁矩 = 翻自旋的能量 / 2B，再除以 e/2m = 1/2
}

/** i dR/dt = L，i dL/dt = R（mc²/ħ = 1，动量为 0），从 R = 1、L = 0 出发，返回 |R|² − |L|² 第一次到 −1 的时刻、那一刻的位置和途中走得最远的位置。 */
function trembling(): { flipTime: number; farthest: number; whereAtFlip: number } {
  // y = [Re R, Im R, Re L, Im L, x]
  const slope = (y: number[]) => [y[3]!, -y[2]!, y[1]!, -y[0]!, y[0]! ** 2 + y[1]! ** 2 - y[2]! ** 2 - y[3]! ** 2];
  const step = (y: number[], h: number) => {
    const at = (k: number[], s: number) => y.map((v, i) => v + s * k[i]!);
    const k1 = slope(y);
    const k2 = slope(at(k1, h / 2));
    const k3 = slope(at(k2, h / 2));
    const k4 = slope(at(k3, h));
    return y.map((v, i) => v + (h / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!));
  };
  const h = 1e-4;
  let y = [1, 0, 0, 0, 0];
  let farthest = 0;
  let flipTime = 0;
  let whereAtFlip = NaN;
  let before = 1; // |R|²
  for (let i = 1; i <= 60000; i++) {
    y = step(y, h);
    farthest = Math.max(farthest, Math.abs(y[4]!));
    const r = y[0]! ** 2 + y[1]! ** 2;
    if (!flipTime && r > before) {
      flipTime = (i - 1) * h; // |R|² 降到底，刚开始回升
      whereAtFlip = y[4]!;
    }
    before = r;
  }
  return { flipTime, farthest, whereAtFlip };
}

/** 氢原子 1s 在质子处的概率密度，以 1/a³ 为单位：径向方程 u″ = (−2/r − 2E)u 打靶找能级，再数值归一。 */
function densityAtProton(): number {
  const R = 18;
  const n = 36000;
  const h = R / n;
  const shoot = (E: number) => {
    const c = (r: number) => -2 / r - 2 * E;
    let r = 1e-6;
    let [u, v] = [r - r * r, 1 - 2 * r];
    let norm = 0;
    for (let i = 0; i < n; i++) {
      const old = u;
      const [k1, l1] = [v, c(r) * u];
      const [k2, l2] = [v + (h / 2) * l1, c(r + h / 2) * (u + (h / 2) * k1)];
      const [k3, l3] = [v + (h / 2) * l2, c(r + h / 2) * (u + (h / 2) * k2)];
      const [k4, l4] = [v + h * l3, c(r + h) * (u + h * k3)];
      u += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      v += (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4);
      r += h;
      norm += (h / 2) * (old * old + u * u);
    }
    return { end: u, norm };
  };
  const E = bisectN((x) => shoot(x).end, -0.6, -0.4, 50);
  agree(E, -0.5, 'p4：打靶得到的 1s 能级', 1e-3);
  // u 在原点的斜率取 1，所以 ψ(0)² = 1/(4π∫u²)
  return 1 / (4 * Math.PI * shoot(E).norm);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.dirac-equation',
  notes: {
    p1: '每秒 1.5×10⁻⁴ 个，平均 6667 秒，填 6700；先由抓静止的原子电子放 1504 keV 定出核自己少掉的能量 993 keV，再问海里多深的电子还抓得动，得动能最多 482 keV。常见的错：只减一份静能得 993，把十万分之一当成万分之一得 667，截掉尾数填 6600，照小时填 1.9，都在容差以外。',
    p2: '电荷取 0 时翻自旋不要能量，磁矩是 0；两份磁矩在总自旋朝上的状态里相加凑到 0.857，反解出中子的一份 −1.936，填 −1.94。常见的错：漏了负号、背今天直接量到的 −1.913、填 1 个核磁子，都在容差以外。',
    p3: '把 R、L 的方程按时间积分，|R|² 第一次降到底在 1.5708 个 ħ/mc²，那一刻的位置是 0，途中走得最远 0.5 个 ħ/mc，得 2.02、0、193。常见的错：走一整圈的时间 4.05，全部朝左时当成最远，最远处当成 ħ/mc 得 386，都在容差以外。',
    p4: '1s 在质子处的密度由径向方程数值解归一，得 0.3183/a³，a = 137.0×386.2 fm；寿命 6.2×10⁻¹¹ s；10⁸⁰ 个减半 265 次多一点，合 184.2 个平均寿命，填 180。常见的错：密度漏了 π 得 2.0，对数取成以 10 为底得 80，以 2 为底得 266，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const perSecond = 15 * 1e-5;
    // 平均等多久：不取倒数，二分找平均正好放出一个的那段时间
    const wait = bisectN((t) => perSecond * t - 1, 0, 1e6);
    // 抓来的电子带能量 e（静止时 511），核自己要付 cost；放出 e − cost
    const cost = 511 - 1504;
    const released = (e: number) => e - cost;
    const deepest = bisectN(released, -5000, -511); // 海里最深的、还抓得动的电子
    const p1 = [wait, -deepest - 511];

    // ---------- p2 ----------
    agree(diracMoment(1), 1, 'p2：电荷 1 的狄拉克粒子的磁矩（以 eħ/2m 为单位）', 1e-12);
    const neutral = diracMoment(0);
    // 两个自旋 ½，朝上朝上的状态：μ_p σ_z⊗1 + μ_n 1⊗σ_z 求平均，凑到氘核的 0.857
    const upUp = [1, 0, 0, 0];
    const total = (muN: number) =>
      upUp.reduce((s, c, i) => s + c * c * (2.793 * (i < 2 ? 1 : -1) + muN * (i % 2 === 0 ? 1 : -1)), 0);
    const p2 = [neutral, bisectN((x) => total(x) - 0.857, -10, 10)];

    // ---------- p3 ----------
    const { flipTime, farthest, whereAtFlip } = trembling();
    agree(flipTime, Math.PI / 2, 'p3：第一次全部朝左', 2e-4);
    agree(whereAtFlip + 1, 1, 'p3：全部朝左时的位置', 1e-3);
    const p3 = [bisectN((t) => Math.cos(t), 1, 2) * 1.288, 0, farthest * 386.2];

    // ---------- p4 ----------
    const alpha = 1 / 137.0;
    const density = densityAtProton();
    agree(density, 1 / Math.PI, 'p4：1s 在质子处的密度', 2e-4);
    // 长度以 ħ/mc 为单位，时间以 ħ/mc² 为单位，a = 1/α
    const rate = Math.PI * alpha ** 2 * (alpha ** 3 / Math.PI);
    check(Math.abs(Math.PI * alpha ** 5 * density / rate - 1) < 2e-4, 'p4：数值密度和 1/πa³ 给出同一个机会');
    const life = 1.288e-21 / rate;
    // 10⁸⁰ 个减半减到不足一个：先数整次的减半，剩下的不足一次再二分
    const survive = Math.exp(-1 / 1000) ** 1000; // 过一个寿命剩下的比例，由每一小步剩 e^(-1/1000) 连乘
    let left = 1e80;
    let halvings = 0;
    while (left >= 2) {
      left /= 2;
      halvings++;
    }
    const halfLife = bisectN((x) => survive ** x - 0.5, 0, 5);
    const rest = bisectN((x) => left * survive ** x - 1, 0, 5);
    const p4 = [life / 1e-11, halvings * halfLife + rest]; // 第二个数以平均寿命为单位

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
