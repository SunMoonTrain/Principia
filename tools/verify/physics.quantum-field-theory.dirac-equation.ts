// 独立验算 physics.quantum-field-theory.dirac-equation 的 p1–p4（简单题、中等题）。
// 第 1 题按每一步能量守恒倒推；第 2 题在匀强磁场里把 (σ·Π)² 写成大矩阵，由翻自旋要的能量读出磁矩，不直接写 g = 2；
// 第 3 题把 R、L 的方程按时间积分，不用正弦余弦的现成解；第 4 题的概率密度由径向方程数值积分、归一得到。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.dirac-equation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/**
 * 静质量 1、电荷大小 1 的粒子在 B = 1 的磁场里（ħ = c = 1），翻自旋改变的能量除以 2B，就是磁矩。
 * [Π₊, Π₋] 的次序由升降算符的截断矩阵乘出来：Π₋ = √2·a，Π₊ = √2·a†。返回以 eħ/2m 为单位的磁矩。
 */
function diracMoment(size = 12): number {
  const lower: number[][] = Array.from({ length: size }, (_, i) =>
    Array.from({ length: size }, (_, j) => (j === i + 1 ? Math.sqrt(2 * j) : 0)),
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

/** i dR/dt = L，i dL/dt = R（mc²/ħ = 1，动量为 0），从 R = 1、L = 0 出发，返回 |R|² − |L|² 第一次到 −1 的时刻和途中走得最远的位置。 */
function trembling(): { flipTime: number; farthest: number } {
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
  let before = 1; // |R|²
  for (let i = 1; i <= 60000; i++) {
    y = step(y, h);
    farthest = Math.max(farthest, Math.abs(y[4]!));
    const r = y[0]! ** 2 + y[1]! ** 2;
    if (!flipTime && r > before) flipTime = (i - 1) * h; // |R|² 降到底，刚开始回升
    before = r;
  }
  return { flipTime, farthest };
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
    p1: '每秒 1.5×10⁻⁴ 个，平均 1.852 小时，填 1.9；先由抓静止的原子电子放 1504 keV 定出核自己少掉的能量 993 keV，再问海里多深的电子还抓得动，得动能最多 482 keV。常见的错：只减一份静能得 993，把十万分之一当成万分之一得 0.19，都在容差以外。截掉尾数填 1.8 时，差的正好是 2.8%，容差要取得比 0.028 小。',
    p2: '匀强磁场里翻自旋的能量由矩阵乘出来，读出磁矩是 1 个 eħ/2m；五种粒子依次是 0.784、1836、8.877、0.789、0.710 个核磁子，和量到的差 32%、0.1%、0.2%、68%、9%，只有 B、C 不到 1%。',
    p3: '把 R、L 的方程按时间积分，|R|² 第一次降到底在 1.5708 个 ħ/mc²，走得最远 0.5 个 ħ/mc，得 2.02、193。常见的错：走一整圈的时间 4.05，最远处当成 ħ/mc 得 386，或 (π/2)·386 = 607，都在容差以外。',
    p4: '1s 在质子处的密度由径向方程数值解归一，得 0.3183/a³，a = 137.0×386.2 fm；寿命 6.2×10⁻¹¹ s，转 41 万圈。常见的错：密度漏了 π 得 2.0，圈数的「万」漏掉得 4.1×10⁵，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const perSecond = 15 * 1e-5;
    const hours = 1 / perSecond / 3600;
    // 抓来的电子带能量 e（静止时 511），核自己要付 cost；放出 e − cost
    const cost = 511 - 1504;
    const released = (e: number) => e - cost;
    const deepest = bisectN(released, -5000, -511); // 海里最深的、还抓得动的电子
    const p1 = [hours, -deepest - 511];

    // ---------- p2 ----------
    const g = diracMoment();
    agree(g, 1, 'p2：狄拉克粒子的磁矩（以 eħ/2m 为单位）', 1e-12);
    const particles: [number, number][] = [
      [1197, 1.16],
      [0.511, 1838],
      [105.7, 8.891],
      [1189, 2.46],
      [1322, 0.651],
    ];
    const p2 = particles.flatMap(([mass, moment], i) => (Math.abs((g * 938.3) / mass / moment - 1) < 0.01 ? [i + 1] : []));

    // ---------- p3 ----------
    const { flipTime, farthest } = trembling();
    agree(flipTime, Math.PI / 2, 'p3：第一次全部朝左', 2e-4);
    const p3 = [bisectN((t) => Math.cos(t), 1, 2) * 1.288, farthest * 386.2];

    // ---------- p4 ----------
    const alpha = 1 / 137.0;
    const density = densityAtProton();
    agree(density, 1 / Math.PI, 'p4：1s 在质子处的密度', 2e-4);
    // 长度以 ħ/mc 为单位，时间以 ħ/mc² 为单位，a = 1/α
    const rate = Math.PI * alpha ** 2 * (alpha ** 3 / Math.PI);
    check(Math.abs(Math.PI * alpha ** 5 * density / rate - 1) < 2e-4, 'p4：数值密度和 1/πa³ 给出同一个机会');
    const life = 1.288e-21 / rate;
    const p4 = [life / 1e-11, life / 1.52e-16 / 1e4];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
