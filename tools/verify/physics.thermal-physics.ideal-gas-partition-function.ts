// 独立验算 physics.thermal-physics.ideal-gas-partition-function 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.ideal-gas-partition-function.ts
// 不直接代热波长的公式：一条线上的配分函数由驻波的能量逐项加出来，热波长、熵、化学势都由它和 ln N! 再求。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const h = 6.626e-34;
const kB = 1.381e-23;
const R = 8.314;

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 一条长 L 的线：各个驻波的玻尔兹曼因子直接加。 */
function lineSum(m: number, T: number, L: number): number {
  const a = (h * h) / (8 * m * L * L * kB * T);
  let s = 0;
  for (let n = 1; a * n * n < 45; n++) s += Math.exp(-a * n * n);
  return s;
}

/** 热波长：L 取得够大，加出来的和每个方向少 1/2，补回去再除。 */
function wavelength(m: number, T: number): number {
  const guess = h / Math.sqrt(3 * m * kB * T);
  const L = 2000 * guess;
  return L / (lineSum(m, T, L) + 0.5);
}

/** ln N!：小的逐项加，大的用带修正项的斯特林公式。 */
function lnFactorial(N: number): number {
  if (N < 200) {
    let s = 0;
    for (let k = 2; k <= N; k++) s += Math.log(k);
    return s;
  }
  return N * Math.log(N) - N + 0.5 * Math.log(2 * Math.PI * N) + 1 / (12 * N);
}

/** ln Z = N ln Z1 − ln N!，内部只有一个状态。 */
const lnZ = (N: number, V: number, T: number, m: number): number =>
  N * (Math.log(V) - 3 * Math.log(wavelength(m, T))) - lnFactorial(N);

/** 每个原子的熵，以 kB 为单位：S = ∂(kB T ln Z)/∂T，用中心差分。 */
function entropyPerAtom(v: number, T: number, m: number): number {
  const N = 1e9;
  const d = 1e-3 * T;
  return ((T + d) * lnZ(N, N * v, T + d, m) - (T - d) * lnZ(N, N * v, T - d, m)) / (2 * d * N);
}

/** 化学势，以 kB T 为单位：多放一个原子，−ln Z 多出多少。 */
const muOverKT = (N: number, V: number, T: number, m: number): number =>
  -(lnZ(N + 1, V, T, m) - lnZ(N, V, T, m));

function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const sign = Math.sign(f(lo));
  check(sign !== Math.sign(f(hi)), '二分法两端异号');
  for (let i = 0; i < 100; i++) {
    const m = Math.sqrt(lo * hi);
    if (Math.sign(f(m)) === sign) lo = m;
    else hi = m;
  }
  return Math.sqrt(lo * hi);
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.ideal-gas-partition-function',
  notes: {
    p1: '盒长取两千个波长，驻波的玻尔兹曼因子逐项加，和再补 1/2，盒长除以它。',
    p2:
      '检验的气体：氦、氩、氪，温度 100、300、1000 K，每个原子的体积 1e-26、4e-26、1e-24 立方米；' +
      'A、B、C 由逐项加出的热波长比，D 由 ln Z 对 T 差分求熵，E 由多放一个原子时 ln Z 的改变求化学势（N 从 10000 减到 5000）。',
    p3: '气体每摩尔的熵由 ln Z 对 T 差分，令它等于液态汞的熵加 汽化热/T，对压强二分。',
    p4: '密度除以质量得数密度，对 T 二分，使数密度乘热波长的立方等于 1。',
  },
  compute() {
    // p1
    const p1 = wavelength(1.443e-25, 1e-7) * 1e9;

    // p2
    const masses = [6.65e-27, 6.63e-26, 1.392e-25];
    const temps = [100, 300, 1000];
    const vols = [1e-26, 4e-26, 1e-24];
    const every = (f: (m: number, T: number, v: number) => boolean): boolean =>
      masses.every((m) => temps.every((T) => vols.every((v) => f(m, T, v))));
    const near = (x: number, y: number): boolean => Math.abs(x / y - 1) < 1e-3;
    const cells = (m: number, T: number, v: number): number => v / wavelength(m, T) ** 3;
    const optA = every((m, T, v) => near(cells(m, T / 2, v), cells(m, T, v) / 2));
    const optB = every((m, T) => near(wavelength(m, 4 * T), wavelength(m, T) / 2));
    // C：同一温度，两个不同长度的盒子各自求热波长
    const inBox = (m: number, T: number, L: number): number => L / (lineSum(m, T, L) + 0.5);
    const optC = every((m, T) => {
      const L = 3000 * wavelength(m, T);
      return inBox(m, T, L * Math.cbrt(2)) > inBox(m, T, L) * (1 + 1e-6);
    });
    const optD = temps.every((T) =>
      vols.every((v) => masses.every((m, i) => i === 0 || entropyPerAtom(v, T, m) > entropyPerAtom(v, T, masses[i - 1]))),
    );
    const optE = every((m, T, v) => muOverKT(5000, 1e4 * v, T, m) < muOverKT(1e4, 1e4 * v, T, m));
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const T3 = 298.15;
    const mHg = 3.331e-25;
    const target = (75.9 + 61.4e3 / T3) / R;
    const p3 = bisect((p) => entropyPerAtom((kB * T3) / p, T3, mHg) - target, 1e-6, 1e5);

    // p4
    const degenerate = (rho: number, m: number): number =>
      bisect((T) => (rho / m) * wavelength(m, T) ** 3 - 1, 1e-3, 1e3);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [degenerate(145, 6.65e-27), degenerate(1.4e3, 6.63e-26)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
