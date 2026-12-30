// 独立验算 physics.astrophysics.stellar-spectra 的 p1–p4（简单题、中等题）。
// 不套讲解的「光度等于半径平方乘温度四次方」「两种粒子个数之比」现成式子：光度由普朗克谱数值积分得到，再二分半径；
// 电离平衡由各种粒子的平动态数目加电荷守恒之外给定的电子压强逐级算；氦的份额用逐态相加的配分函数，二分温度；
// 挡光由光一小段一小段穿过去逐步积分；看得见的星由蒙特卡罗撒点计数，再和体积之比对。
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

/** 电子压强 Pe、温度 T 下，钙没有丢、丢一个、丢两个电子的各占几成。 */
function calcium(T: number, Pe: number): [number, number, number] {
  const ne = Pe / (kB * T);
  const perElectron = (2 * ((2 * Math.PI * me * kB * T) / h ** 2) ** 1.5) / ne;
  const boltz = (E: number) => Math.exp((-E * eV) / (kB * T));
  const w0 = z(CaI, T);
  const w1 = z(CaII, T) * perElectron * boltz(6.11);
  const w2 = z(CaIII, T) * perElectron ** 2 * boltz(6.11 + 11.87);
  const all = w0 + w1 + w2;
  return [w0 / all, w1 / all, w2 / all];
}

/** 由最低能级往上跳、吸收波长 nm（纳米）的光，是哪一种钙办得到的：0 是完整的，1 是丢了一个电子的。 */
function whoAbsorbs(nm: number): number[] {
  const E = (h * c) / (nm * 1e-9) / eV;
  return [CaI, CaII].flatMap((levels, i) => (levels.some(([e]) => e > 0 && Math.abs(e - E) < 0.03) ? [i] : []));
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
    p2: '两条线各属于哪一种钙，由波长换成能量去对能级表：422.7 纳米只合完整的钙，393.4 纳米只合丢了一个电子的钙，所以 B、C 错。钙的三种状态逐级按平衡算，各取最低几组能级；太阳 5772 开、白的星 12000 开，电子的压强取 0.15 到 15 帕五个值，结论一样：太阳上丢一个的占九成七以上，白的星上丢两个的占九成九以上。钙一样多，K 线的吸收者也少到百分之二以下，所以 A 的「只是因为钙少」错，D 方向反了',
    p3: '九个状态逐个加出够格的占几成，光一小段一小段穿过气体，逐步积分；第（2）问二分温度，使剩下的光是 0.9。常见错法：漏掉 9 得 1.0 和 8660，分得开；把 e^{-τ} 当成 1-τ 得 8020，照题面的位数一样，算对',
    p4: '（1）能流和 17 秒差距处的太阳一样，二分距离；（2）0.54 小于 1.3，一颗也没有；（3）两种星各在自己的立方体里撒 40 万点，数落在看得见的范围里的，换成体积相除，再和逐壳积分的精确值对。分步舍入得 3580 到 3700，都判对。常见错法：按光度之比得 11 万倍（填 11）、按平方得 1.2e6，都分得开',
  },

  compute() {
    // ---------- p1 ----------
    const L = 0.0135;
    const red = radiusOf(L, 3100, 5772);
    const white = 109 * radiusOf(L, 17200, 5772);
    agree(planckFlux(5772) / 5.670374419e-8 / 5772 ** 4, 1, 'p1：普朗克谱积分等于斯特藩-玻尔兹曼', 1e-6);

    // ---------- p2 ----------
    check(whoAbsorbs(422.67).join() === '0' && whoAbsorbs(393.37).join() === '1', 'p2：蓝线属于完整的钙，K 线属于丢了一个电子的钙');
    const most = (parts: number[]): number => parts.indexOf(Math.max(...parts));
    const verdicts = [0.15, 0.5, 1.5, 5, 15].map((Pe) => {
      const sun = calcium(5772, Pe);
      const white = calcium(12000, Pe);
      if (process.argv.includes('--show')) console.log(Pe, sun, white);
      const sameCalciumThinner = white[1] / sun[1] < 0.02; // 钙一样多，吸收者也少得多
      return [
        !sameCalciumThinner,
        whoAbsorbs(393.37).length === 0,
        whoAbsorbs(422.67)[0] === whoAbsorbs(393.37)[0],
        most(sun) === 1 && most(white) === 0,
        most(sun) === 1 && most(white) === 2,
      ];
    });
    check(verdicts.every((v) => v.join() === verdicts[0].join()), 'p2：结论不靠电子压强取多少');

    // ---------- p3 ----------
    const k = 8.617e-5;
    const helium: Levels = [[0, 1], ...Array.from({ length: 9 }, (): [number, number] => [20.96, 1])];
    const able = (T: number): number => helium.slice(1).reduce((s, [E, g]) => s + g * Math.exp(-E / (k * T)), 0) / z(helium, T, k);
    const lost = (T: number): number => {
      // 走过整层气体的一小段 dx，剩下的光里又被挡掉 tau·dx：dD/dx = tau(1 - D)，四阶龙格-库塔走 200 步
      const tau = 1.5e27 * able(T) * 1.1e-16;
      const rate = (D: number): number => tau * (1 - D);
      const dx = 1 / 200;
      let D = 0;
      for (let i = 0; i < 200; i++) {
        const a = rate(D);
        const b = rate(D + (a * dx) / 2);
        const e = rate(D + (b * dx) / 2);
        D += (dx / 6) * (a + 2 * b + 2 * e + rate(D + e * dx));
      }
      return D;
    };
    const blocked = 1e7 * lost(5800);
    const hot = bisectN((T) => lost(T) - 0.1, 5000, 10000, 100);
    check(lost(hot * 1.01) > lost(hot), 'p3：温度越高挡得越多，二分的方向对');

    // ---------- p4 ----------
    const faintest = 1 / 17 ** 2;
    const reach = (Lum: number): number => Math.exp(bisectN((u) => Lum / Math.exp(2 * u) - faintest, -10, 12, 100));
    const near = reach(1e-3);
    const far = reach(110);
    const shells = (R: number): number => integrate((r) => 4 * Math.PI * r * r, 0, R);
    const times = shells(far) / shells(near) / 1e4;
    const seen = near < 1.3 ? 0 : NaN;
    agree(visibleVolume(110, faintest, 1.1 * far) / visibleVolume(1e-3, faintest, 1.1 * near) / 1e4, times, 'p4：撒点计数', 1e-2);

    return {
      p1: { type: 'tuple', value: [red, white] },
      p2: { type: 'choice', value: chosen(verdicts[0]) },
      p3: { type: 'tuple', value: [blocked, hot] },
      p4: { type: 'tuple', value: [near, seen, times] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
