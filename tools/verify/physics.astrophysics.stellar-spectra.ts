// 独立验算 physics.astrophysics.stellar-spectra 的 p1–p4（简单题、中等题）。
// 不套讲解的「光度等于半径平方乘温度四次方」「两种粒子个数之比」现成式子：光度由普朗克谱数值积分得到，再二分半径；
// 电离平衡由各种粒子的平动态数目加电荷守恒之外给定的电子压强逐级算；氦的份额用逐态相加的配分函数，二分温度；
// 看得见的星由蒙特卡罗撒点计数，再和体积之比对。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-spectra.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const h = 6.62607015e-34;
const c = 299792458;
const kB = 1.380649e-23;
const eV = 1.602176634e-19;
const me = 9.1093837e-31;

/** 黑体表面每平方米每秒放出的能量：普朗克谱对频率积分（令 x = hν/kT，分段积到 x = 60）。 */
const planckFlux = (T: number): number => {
  const f = (x: number) => (x < 1e-9 ? 0 : x ** 3 / Math.expm1(x));
  const area = integrate(f, 0, 8) + integrate(f, 8, 25) + integrate(f, 25, 60);
  return ((2 * Math.PI * (kB * T) ** 4) / (h ** 3 * c ** 2)) * area;
};

/** 半径（以太阳半径为单位）使表面放出的总能量是太阳的 L 倍。 */
const radiusOf = (L: number, T: number, Tsun: number): number =>
  Math.exp(bisectN((u) => Math.exp(2 * u) * planckFlux(T) - L * planckFlux(Tsun), -20, 20, 100));

type Levels = [number, number][];
const z = (levels: Levels, T: number, k = kB / eV): number => levels.reduce((s, [E, g]) => s + g * Math.exp(-E / (k * T)), 0);

/** 钙的最低几组能级（电子伏，状态数）；NIST 能级表里同一多重态并成一个平均值。 */
const CaI: Levels = [[0, 1], [1.89, 9], [2.52, 15], [2.71, 5], [2.93, 3], [3.91, 3], [4.13, 1], [4.44, 21], [4.53, 9]];
const CaII: Levels = [[0, 2], [1.697, 10], [3.142, 6], [6.47, 2], [7.05, 10]];
const CaIII: Levels = [[0, 1]];

/** 电子压强 Pe、温度 T 下，处在最低能级上的一次电离钙占全部钙的几成。 */
function groundCaPlus(T: number, Pe: number): number {
  const ne = Pe / (kB * T);
  const perElectron = (2 * ((2 * Math.PI * me * kB * T) / h ** 2) ** 1.5) / ne;
  const boltz = (E: number) => Math.exp((-E * eV) / (kB * T));
  const w0 = z(CaI, T);
  const w1 = z(CaII, T) * perElectron * boltz(6.11);
  const w2 = z(CaIII, T) * perElectron ** 2 * boltz(6.11 + 11.87);
  return 2 * ((perElectron * boltz(6.11)) / (w0 + w1 + w2));
}

/** 确定的伪随机数，结果可重复。 */
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** 在边长 2R 的立方体里均匀撒点，数落在能流够亮的范围里的占几成，换成体积。 */
function visibleVolume(L: number, faintest: number, box: number, n = 400_000): number {
  const rnd = lcg(20261230);
  let hit = 0;
  for (let i = 0; i < n; i++) {
    const [x, y, w] = [0, 0, 0].map(() => box * (2 * rnd() - 1));
    if (L / (x * x + y * y + w * w) >= faintest) hit++;
  }
  return (hit / n) * (2 * box) ** 3;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-spectra',
  notes: {
    p1: '黑体表面放出的能量由普朗克谱积分，二分半径使总光度是太阳的 0.0135 倍。（1）3100 开；（2）17200 开，再乘 109。常见错法：温度的倍数忘了平方得 0.22、4.2，忘给光度开方得 0.047、0.17，把温度之比倒过来得 0.034、112，都分得开',
    p2: '钙的三种状态（中性、丢一个、丢两个）逐级按平衡算，各取最低几组能级；每个选项改一样，看处在最低能级上的一次电离钙变成原来的几倍，线粗按吸收者个数的平方根算（上面那层气的总量照题意不变）。A、B 不碰恒星，份额不变。电子压强没给，取 0.15、0.5、1.5、5、15 帕各算一遍，结论一样：只有 E 使线细掉一半以上',
    p3: '（1）基态 1 种、激发能级 9 种状态，逐态加起来归一，取倒数；（2）二分温度使占比为 5.0e-9。常见错法：漏掉 9 得 16.3 和 12700 上下，分得开；把占比当成和基态之比，差在 1e-8 量级',
    p4: '（1）能流和 17 秒差距处的太阳一样，二分距离；（2）两种星各在自己的立方体里撒 40 万点数落在看得见的范围里的，换成体积相除，再和逐壳积分的精确值对。常见错法：按平方得 1.2e10、按光度之比得 1.1e5、把倍数的开方当答案 332，都分得开',
  },

  compute() {
    // ---------- p1 ----------
    const L = 0.0135;
    const red = radiusOf(L, 3100, 5772);
    const white = 109 * radiusOf(L, 17200, 5772);
    agree(planckFlux(5772) / 5.670374419e-8 / 5772 ** 4, 1, 'p1：普朗克谱积分等于斯特藩-玻尔兹曼', 1e-6);

    // ---------- p2 ----------
    const ratios = [0.15, 0.5, 1.5, 5, 15].map((Pe) => {
      const now = groundCaPlus(5772, Pe);
      return [1, 1, groundCaPlus(5772, 10 * Pe) / now, groundCaPlus(5000, Pe) / now, groundCaPlus(12000, Pe) / now];
    });
    if (process.argv.includes('--show')) console.log(ratios);
    const thinner = [0, 1, 2, 3, 4].map((i) => {
      const verdicts = ratios.map((r) => Math.sqrt(r[i]) < 0.5);
      check(verdicts.every((v) => v === verdicts[0]), `p2：第 ${i + 1} 项的结论不靠电子压强取多少`);
      return verdicts[0];
    });

    // ---------- p3 ----------
    const k = 8.617e-5;
    const helium: Levels = [[0, 1], ...Array.from({ length: 9 }, (): [number, number] => [20.96, 1])];
    const small = (T: number): number => (z(helium, T, k) - 1) / z(helium, T, k);
    const oneIn = 1 / ((9 * Math.exp(-20.96 / (k * 5800))) / z(helium, 5800, k)) / 1e17;
    const hot = bisectN((T) => small(T) - 5.0e-9, 5000, 30000, 100);
    check(small(hot * 1.01) > small(hot), 'p3：温度越高占比越大，二分的方向对');

    // ---------- p4 ----------
    const faintest = 1 / 17 ** 2;
    const reach = (Lum: number): number => Math.exp(bisectN((u) => Lum / Math.exp(2 * u) - faintest, -10, 12, 100));
    const near = reach(1e-3);
    const far = reach(110);
    const shells = (R: number): number => integrate((r) => 4 * Math.PI * r * r, 0, R);
    const times = shells(far) / shells(near) / 1e7;
    agree(visibleVolume(110, faintest, 1.1 * far) / visibleVolume(1e-3, faintest, 1.1 * near) / 1e7, times, 'p4：撒点计数', 1e-2);

    return {
      p1: { type: 'tuple', value: [red, white] },
      p2: { type: 'choice', value: chosen(thinner) },
      p3: { type: 'tuple', value: [oneIn, hot] },
      p4: { type: 'tuple', value: [near, times] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
