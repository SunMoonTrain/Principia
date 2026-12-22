// 独立验算 physics.thermal-physics.debye-model 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.debye-model.ts
// 德拜热容不套讲解里的 x^4e^x/(e^x−1)^2：一个振子的热容由逐级求和的能量涨落算，再对球里均匀分布的波矢求平均。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const near = (a: number, b: number, tol: number): boolean => Math.abs(a / b - 1) < tol;

/** 一个振子的热容除以 k_B：份数的方差乘 x²，x = ħω/k_BT。份数很多（x 很小）时逐级求和太慢，取经典值 1−x²/12。 */
function oscillator(x: number): number {
  if (x < 0.02) return 1 - (x * x) / 12;
  let [z, a, b] = [0, 0, 0];
  for (let n = 0; n * x < 45; n++) {
    const f = Math.exp(-n * x);
    z += f;
    a += n * f;
    b += n * n * f;
  }
  // x 很大时只剩第 0、1 级，仍要把第 1 级算进来
  if (x >= 45) return x * x * Math.exp(-x);
  return x * x * (b / z - (a / z) ** 2);
}

/** 占 3Nk_B 的几分之几，t = T/θ_D。模式在球里均匀：第 u 分位的频率是 u^(1/3)。换成对频率的中点和。 */
function share(t: number, steps = 4000): number {
  // 高于 45 k_BT 的模式热容小于 1e-16，不用算
  const top = Math.min(1, 45 * t);
  let s = 0;
  for (let i = 0; i < steps; i++) {
    const lo = (top * i) / steps;
    const hi = (top * (i + 1)) / steps;
    s += (hi ** 3 - lo ** 3) * oscillator((lo + hi) / 2 / t);
  }
  return s;
}

/** 低温系数：share(t)/t³ 在很低的温度下的值，乘 3R 就是 T³ 定律前面的常数。 */
const lowCoefficient = share(0.004) / 0.004 ** 3;

const HBAR = 1.054571817e-34;
const KB = 1.380649e-23;
const R = 8.314462618;

/** 由声速和数密度算德拜温度：三支分别数，数到每个原子 3 个为止。 */
function debyeTemperature(vl: number, vt: number, n: number): number {
  const count = (w: number): number => (w ** 3 / (6 * Math.PI ** 2)) * (1 / vl ** 3 + 2 / vt ** 3);
  let [lo, hi] = [1e11, 1e16];
  for (let i = 0; i < 200; i++) {
    const mid = Math.sqrt(lo * hi);
    if (count(mid) < 3 * n) lo = mid;
    else hi = mid;
  }
  return (HBAR * lo) / KB;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.debye-model',
  notes: {
    p1: '用逐级求和的德拜热容在很低的温度取系数，再按每立方厘米比；另用 8.0 K 的完整积分算一遍，看 T³ 定律差多少。',
    p2:
      'A：T/θ = 0.1 时算总的占比，再看最低频的模式自己占几成。B：由声速、数密度算 θ，质量不进来。C：体积、原子数一起减半，θ 不变。' +
      'D：横波取 1、纵波取 2，在 T/θ = 0.01 到 0.1 之间分支算热容，看横波那一份。E：室温的热容偏 1%，倒推 θ 偏多少。',
    p3: '不用题给的 1944，先用逐级求和的系数算一遍核对，再按题给的 1944 填；第二问二分温度，不套八分之一。升温另按热容随温度变积分，看常数近似差多少。',
    p4: '照题面的表线性插值；另用完整的德拜热容直接解 θ，看插值差多少。第二问用没有舍入的 θ。',
  },
  compute() {
    check(near(3 * R * lowCoefficient, 1944, 1e-3), `T³ 定律的常数 ${3 * R * lowCoefficient}`);

    // p1
    const perVolume = (T: number, theta: number, vm: number): number => (lowCoefficient * (T / theta) ** 3) / vm;
    const p1 = perVolume(8, 105, 18.3) / perVolume(8, 343, 7.11);
    const p1full = share(8 / 105) / 18.3 / (share(8 / 343) / 7.11);
    check(near(p1full, p1, 0.01), `8 K 时完整积分的比值 ${p1full} 与 ${p1}`);

    // p2
    const optA = share(0.1) < 0.1 && oscillator(0.001 / 0.1) < 0.1;
    // 声速、数密度都一样，质量不同：θ 的算法里没有质量
    const optB = debyeTemperature(4000, 2000, 5e28) < debyeTemperature(4000, 2000, 5e28);
    // 切成两半：V、N 都减半，数密度不变
    const [V, N] = [1e-6, 5e22];
    const optC = near(debyeTemperature(4000, 2000, N / 2 / (V / 2)), debyeTemperature(4000, 2000, N / V), 1e-12);
    // 截断取同一个频率，每一支的个数和 1/v³ 成正比，热容按频率算，支间的比例与温度无关；再试各支各自截断在 N 个
    const longitudinal = 1 / 8 / (1 / 8 + 2);
    const separate = [0.01, 0.03, 0.05].map((t) => {
      // 以共同截断的 θ 为 1，各支数到 N 个：θ_i 和 v_i 成正比
      const [tl, tt] = [2, 1];
      const mean = (3 / (1 / 8 + 2)) ** (1 / 3);
      const cl = share((t * mean) / tl);
      const ct = 2 * share((t * mean) / tt);
      return ct / (cl + ct);
    });
    const optD = 1 - longitudinal > 0.9 && separate.every((s) => s > 0.9);
    // 室温热容量准到 1%，θ 倒推出的范围
    const measured = share(298 / 105);
    const inverse = (c: number): number => {
      if (c >= 1) return 0;
      let [lo, hi] = [1, 2000];
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2;
        if (share(298 / mid, 800) > c) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const optE = near(inverse(measured * 1.01), 105, 0.02) && near(inverse(measured * 0.99), 105, 0.02);
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const heatCapacity = (T: number): number => (250 / 72.6) * 1944 * (T / 374) ** 3;
    const E = 1.6e-15;
    const rise = (E / heatCapacity(0.02)) * 1e6;
    let [lo, hi] = [1e-3, 0.02];
    for (let i = 0; i < 100; i++) {
      const mid = (lo + hi) / 2;
      if ((E / heatCapacity(mid)) * 1e6 > 12.5) lo = mid;
      else hi = mid;
    }
    const start = lo * 1e3;
    // 热容随 T³ 变时的准确升温：a/4 (T'^4 − T^4) = E
    const exact = (T: number): number => {
      const a = heatCapacity(1);
      return T * (Math.expm1(Math.log1p((4 * E) / (a * T ** 4)) / 4)) * 1e6;
    };
    check(near(exact(0.02), rise, 1e-3), `20 mK 处热容当作不变 ${exact(0.02)} 与 ${rise}`);
    check(near(exact(lo), 12.5, 3e-3), `10 mK 处热容当作不变 ${exact(lo)}`);

    // p4
    const target = 6.1 / 24.94;
    const table: [number, number][] = [
      [0.13, 0.1524],
      [0.15, 0.213],
      [0.17, 0.2761],
      [0.19, 0.3385],
    ];
    for (const [t, c] of table) check(Math.abs(share(t) - c) < 6e-5, `表里 ${t} 处 ${c}，算得 ${share(t)}`);
    const k = table.findIndex(([, c]) => c > target);
    const [[t0, c0], [t1, c1]] = [table[k - 1]!, table[k]!];
    const theta = 298 / (t0 + ((target - c0) / (c1 - c0)) * (t1 - t0));
    let [a, b] = [1000, 3000];
    for (let i = 0; i < 50; i++) {
      const mid = (a + b) / 2;
      if (share(298 / mid) > target) a = mid;
      else b = mid;
    }
    check(near(theta, a, 2e-3), `插值 ${theta} 与直接解 ${a}`);
    const ratio = (2230 / theta) ** 3;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [rise, start] },
      p4: { type: 'tuple', value: [theta / 1000, ratio] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute(), null, 1));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
