// 独立验算 physics.thermal-physics.blackbody-radiation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.blackbody-radiation.ts
// 每个振子的平均份数把一级一级的玻尔兹曼因子加起来算，不套 1/(e^x−1)；峰直接在谱上找最高处，不套位移定律的 2.821、4.965。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 平均几份能量，x = hν/k_BT，从最低一级算起。加到因子小于 1e-18 为止；x 很大时至少加到第 3 级。 */
function quanta(x: number): number {
  let [num, den] = [0, 1];
  for (let n = 1; n <= 3 || n * x < 42; n++) {
    const f = Math.exp(-n * x);
    num += n * f;
    den += f;
  }
  return num / den;
}

/** 按频率算的谱，略去和 ν、T 都无关的因子；theta = h/k_B。模式数按 ν² 走，一份能量按 ν 走。 */
const perNu = (nu: number, T: number, theta: number): number => nu ** 3 * quanta((theta * nu) / T);

/** 按波长算的谱：同一小段光，用两个靠近的波长对应的频率差换算宽度。两个波长各偏百分之一，和逐点求导只差一个常数因子，不影响峰和比值。 */
function perLambda(lam: number, T: number, theta: number, c: number): number {
  const d = lam * 0.01;
  const width = c / (lam - d) - c / (lam + d);
  return (perNu(c / lam, T, theta) * width) / (2 * d);
}

/** 单峰函数的最高处：左右各挪万分之一，比两边谁高，二分。比直接比函数值准，峰顶太平。 */
function argmax(f: (s: number) => number, lo: number, hi: number): number {
  let [a, b] = [Math.log(lo), Math.log(hi)];
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if (f(Math.exp(m + 1e-4)) > f(Math.exp(m - 1e-4))) a = m;
    else b = m;
  }
  return Math.exp((a + b) / 2);
}

const C = 2.99792458e8;

export const verification: Verification = {
  lesson: 'physics.thermal-physics.blackbody-radiation',
  notes: {
    p1: '波长固定，模式数、一份能量都不变，只比平均份数，逐级求和；小孔漏出的光和腔里的谱成正比。',
    p2:
      '检验的温度 300、1000、3000、6000 K。A：直接找峰，比两倍温度下的峰高；C：每个频率（h nu/k_BT 从 0.01 到 30）看 u 随温度增不增；' +
      'D：找瑞利-金斯偏差满一成的频率，看随温度变窄还是变宽；E：取定频率，比两倍温度下的 u，看是不是都不超过 2 倍。' +
      'B 是论证：平衡态的 u 和材料无关，小孔占内壁极小，漏出的光只由 u 定。',
    p3: '每份能量远大于 k_BT 时平均份数取 e^(-x)，对温度二分，使两处按波长算的谱之比为 30.0；再用完整的谱解一遍看近似差多少。',
    p4: '按频率画、按波长画各自在谱上找最高处，先对温度二分使频率峰落在 160.2 GHz。',
  },
  compute() {
    const b = 1.4388e-2;
    const theta = b / C;

    // p1
    const at = (T: number): number => perNu(C / 650e-9, T, theta);
    const p1 = at(1200) / at(1000);

    // p2
    const Ts = [300, 1000, 3000, 6000];
    const peakNu = (T: number): number => argmax((nu) => perNu(nu, T, theta), (0.3 * T) / theta, (15 * T) / theta);
    const near = (x: number, y: number, tol = 0.01): boolean => Math.abs(x / y - 1) < tol;
    const optA = Ts.every((T) => near(perNu(peakNu(2 * T), 2 * T, theta) / perNu(peakNu(T), T, theta), 2));
    const optB = true;
    const optC = Ts.every((T) =>
      [0.01, 0.1, 1, 2.8, 5, 10, 30].every((x) => perNu((x * T) / theta, 1.05 * T, theta) > perNu((x * T) / theta, T, theta)),
    );
    // 瑞利-金斯：每个模式 k_BT，也就是 T/(theta nu) 份
    const range = (T: number): number => {
      let [lo, hi] = [(1e-3 * T) / theta, (10 * T) / theta];
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2;
        if ((quanta((theta * mid) / T) * theta * mid) / T > 0.9) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const optD = Ts.every((T) => range(1.5 * T) < range(T));
    const optE = Ts.every((T) =>
      [0.01, 1, 10].every((x) => perNu((x * T) / theta, 2 * T, theta) <= 2 * perNu((x * T) / theta, T, theta)),
    );
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const solve = (ratio: (T: number) => number): number => {
      // 温度越高，红光相对蓝光越少，比值随温度下降
      let [lo, hi] = [500, 6000];
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2;
        if (ratio(mid) > 30) lo = mid;
        else hi = mid;
      }
      return lo / 1000;
    };
    const approx = (l: number, T: number): number => (Math.exp(-b / (l * T)) / l ** 5) * 1e-30;
    const p3 = solve((T) => approx(650e-9, T) / approx(450e-9, T));
    const p3full = solve((T) => perLambda(650e-9, T, theta, C) / perLambda(450e-9, T, theta, C));
    check(near(p3full, p3, 1e-3), `近似和完整的谱得到的温度一致：${p3full} 与 ${p3}`);

    // p4
    const th = 4.7992e-11;
    const nuPeak = (T: number): number => argmax((nu) => perNu(nu, T, th), (0.3 * T) / th, (15 * T) / th);
    let [lo, hi] = [0.5, 20];
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (nuPeak(mid) < 160.2e9) lo = mid;
      else hi = mid;
    }
    const T4 = (lo + hi) / 2;
    const lam4 = argmax((l) => perLambda(l, T4, th, C), (th * C) / (20 * T4), (th * C) / (0.5 * T4)) * 1e3;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [T4, lam4] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(verification.compute());
  process.exitCode = runVerification(verification) ? 0 : 1;
}
