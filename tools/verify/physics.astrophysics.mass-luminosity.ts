// 独立验算 physics.astrophysics.mass-luminosity 的 p1–p4（简单题、中等题）。
// 不套讲解的「光度正比于质量几次方」「寿命正比于 M/L」现成式子：
// 寿命由一颗星烧掉的千克数、每千克放出的焦耳数和每秒送出的焦耳数算；
// 老式星、太阳式的星由一颗单层的星从大缩小、逐步走到产热等于漏热为止，看亮度和烧完的时间；
// 太阳的旧亮度由一颗分层的星逐层积分压强、温度、漏出的光；
// 食双星由两个圆面真的叠起来，解出叠多深、表面亮几倍，再加各自的光。
// 单独运行：npx tsx tools/verify/physics.astrophysics.mass-luminosity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const YEAR = 3.15576e7;
const LIGHT = 2.99792458e8;
const SUN = { mass: 1.98841e30, power: 3.828e26 };

/** 一颗星送光送多久（年）：kg 千克的氢，每千克放出 energy 焦，每秒送出 watt 焦。 */
function shining(kg: number, energy: number, watt: number): number {
  return (kg * energy) / watt / YEAR;
}

/** 一层的星：半径 r、温度 1/r（质量、常数取 1），漏光正比于 r·T⁴/(κρ)，烧氢正比于 ρ·T^n。从大处缩起，每秒少掉的能量让它缩小，走到烧的等于漏的。返回那时的亮度和中心温度。 */
function settle(kappa: (rho: number, T: number) => number, n: number): { L: number; T: number } {
  let r = 20;
  for (let i = 0; i < 1_000_000; i++) {
    const T = 1 / r;
    const rho = 1 / r ** 3;
    const leak = (r * T ** 4) / (kappa(rho, T) * rho);
    const burn = rho * T ** n;
    if (Math.abs(burn / leak - 1) < 1e-9) return { L: leak, T };
    // 总能量是 −1/(2r)，所以 dr/dt = −2r²(漏 − 烧)；一步最多缩百分之一上下，n 大时走得更细
    r -= (2 * r * r * (leak - burn)) / (2 * r * Math.max(leak, burn) * 10 * (n + 10));
  }
  throw new Error('没有静下来');
}

/** 分层的星：密度照 1−x² 堆（半径 1、质量 1、G=1），逐层积分压强，由粒子数得温度，再算各层漏出的光。κ = ρT^{-3.5}。返回中间半径处的光度。 */
function layered(particles: number, layers = 20_000): number {
  const d = 1 / layers;
  const shape = (x: number): number => (15 / (8 * Math.PI)) * (1 - x * x);
  const inside: number[] = [0];
  for (let i = 0; i < layers; i++) inside.push(inside[i] + 4 * Math.PI * ((i + 0.5) * d) ** 2 * shape((i + 0.5) * d) * d);
  const P: number[] = new Array<number>(layers + 1).fill(0);
  for (let i = layers - 1; i >= 1; i--) {
    const x = (i + 0.5) * d;
    P[i] = P[i + 1] + ((shape(x) * (inside[i] + inside[i + 1])) / 2 / (x * x)) * d;
  }
  const at = (i: number): number => P[i] / (shape(i * d) * particles);
  const i = layers / 2;
  const x = i * d;
  const T = at(i);
  const slope = (at(i + 1) - at(i - 1)) / (2 * d);
  const kappa = shape(x) * T ** -3.5;
  return (-4 * Math.PI * x * x * T ** 3 * slope) / (kappa * shape(x));
}

/** 两个圆面（半径 1 和 big）圆心相距 gap 时叠住的面积，按横条加。 */
function overlap(big: number, gap: number, strips = 20_000): number {
  let area = 0;
  for (let i = 0; i < strips; i++) {
    const y = -1 + (2 * (i + 0.5)) / strips;
    const a = Math.sqrt(1 - y * y);
    const b = Math.sqrt(big * big - y * y);
    area += Math.max(0, Math.min(a, gap + b) - Math.max(-a, gap - b)) * (2 / strips);
  }
  return area;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.mass-luminosity',
  notes: {
    p1: '第（1）问由太阳百亿年送出的焦耳数反推烧掉几千克，再照质量放大；第（2）问由氢占 0.71、每千克放 0.0071c² 直接算，太阳得 740 亿年上下。第（1）问恰好是 175，取整数。常见错法：答成 21 倍寿命、只除以 12 万（得 8.3、62），都分得开',
    p2: '先照题面算出 195 亿年。一层的星从二十倍大缩起，走到烧的等于漏的；不透明度乘 0.1、0.3、0.6，常数的和克拉默斯的两种，烧法 n=4、16，共十二组。每个选项拆成两半：说的事是不是真的，是不是把岁数往小里推，两半都成立才算对。存的热够亮多久由太阳的引力能粗算',
    p3: '逐层积分压强、由粒子数得温度，算中间半径处漏的光，两颗只差粒子数。常见错法：只算 T⁴（得 88）、忘 κ 跟着变、比反了（126），都分得开；第（2）问接着用（1）的比值，由四次方二分反解。忘开四次方得 228，开方得 256，比反了得 305，都分得开；用取整后的 79% 算，填 271 或 272 都判对，照抄结冰点 273 判错',
    p4: '两个圆面真的叠起来：先由浅的、深的两次解出叠住的面积和表面亮几倍，再合起来核剩下的光；第（3）问直接用叠住的面积除以亮星的圆面。常见错法：（1）用剩下的光比 0.95/0.30 得 3.2；（2）忘了面积得 6.7，只乘 1.27 得 8.3，答两颗之比得 12（和 10 差两成）；（3）直接答 70，都分得开',
  },

  compute() {
    // ---------- p1 ----------
    const rigel = { mass: 21 * SUN.mass, power: 120_000 * SUN.power };
    const perKg = 0.0071 * LIGHT ** 2;
    const burnt = (1e10 * YEAR * SUN.power) / perKg / SUN.mass; // 太阳百亿年烧掉全身的几成
    check(burnt > 0.07 && burnt < 0.12, `p1：太阳百亿年烧掉一成上下，得 ${burnt}`);
    const first = shining(burnt * rigel.mass, perKg, rigel.power) / 1e4;
    const sunAll = shining(0.71 * SUN.mass, perKg, SUN.power);
    agree(sunAll, 7.4e10, 'p1：太阳烧光全身的氢约 740 亿年', 0.02);
    const second = (shining(0.71 * rigel.mass, perKg, rigel.power) / 1e4) * (7.4e10 / sunAll);

    // ---------- p2 ----------
    const naive = 1e10 / 0.8 ** 3; // 照太阳比
    agree(naive, 1.95e10, 'p2：照太阳比约 195 亿岁', 0.005);
    // 每千克氢放的热：四个氢原子并成一个氦原子，少掉的质量和这团气里有多少重元素无关
    const perHydrogen = 1 - 4.002602 / (4 * 1.007825);
    agree(perHydrogen, 0.0071, 'p2：少掉千分之七', 0.01);
    // 成形时存的热最多和引力能同一量级，照太阳算够亮多少年
    const stored = (6.674e-11 * SUN.mass ** 2) / 6.957e8 / SUN.power / YEAR;
    check(stored > 0 && stored < 0.01 * naive, `p2：存的热只够 ${stored} 年`);
    const old = { brighter: true, cooler: false, longer: false };
    for (const thin of [0.1, 0.3, 0.6]) {
      for (const n of [4, 16]) {
        for (const law of [(): number => 1, (rho: number, T: number): number => rho * T ** -3.5]) {
          const sun = settle(law, n);
          const star = settle((rho, T) => thin * law(rho, T), n);
          if (!(star.L > sun.L * 1.05)) old.brighter = false;
          if (star.T < sun.T) old.cooler = true;
          if (1 / star.L > 1 / sun.L) old.longer = true; // 同样多的燃料，烧完的时间
        }
      }
    }
    // [说的事是真的, 把岁数往小里推]
    const claims: [boolean, boolean][] = [
      [false, true], // 每千克氢放的热和重元素无关（上面核了千分之七只由氢、氦的质量定）
      [old.cooler, false], // 烧得慢，活得久
      [old.longer, false], // 更经用，活得久
      [stored > 0, stored < 0], // 真有这一段，添上只会更老
      [old.brighter, !old.longer],
    ];
    const verdict = claims.map(([fact, younger]) => fact && younger);

    // ---------- p3 ----------
    const grains = (X: number, Y: number): number => 2 * X + 0.75 * Y + 0.5 * (1 - X - Y);
    const then = layered(grains(0.71, 0.27));
    const now = layered(grains(0.67, 0.31));
    const young = (100 * then) / now;
    let [cold, warm] = [200, 288];
    for (let i = 0; i < 60; i++) {
      const mid = (cold + warm) / 2;
      if ((mid / 288) ** 4 < then / now) cold = mid;
      else warm = mid;
    }
    check(warm < 273, `p3：粗估也在冰点以下，得 ${warm}`);
    // 解答里的两个数：细算的光度，刚生下来七成；三十八亿年前照 Gough 1981 的近似式
    agree((263 / 288) ** 4, 0.7, 'p3：七成对 263 开', 0.01);
    agree((268 / 288) ** 4, 1 / (1 + 0.4 * (3.8 / 4.57)), 'p3：三十八亿年前对 268 开', 0.01);
    // 粗法按时间匀着推到三十八亿年前：氢已经烧掉 4% 的 0.77/4.57
    const burned = 0.04 * (0.77 / 4.57);
    const rock = layered(grains(0.71 - burned, 0.27 + burned));
    agree(288 * (rock / now) ** 0.25, 274, 'p3：粗法推到三十八亿年前约 274 开', 0.0018);
    check(Math.abs(273 - warm) > 3e-3 * warm, 'p3：照抄结冰点 273 判错');

    // ---------- p4 ----------
    const big = 1.27;
    // 两圆面积 π 和 big²π，表面亮度 s 和 1；叠住 A。平时 πs + big²π = 1（归一），深：A·s = 0.70，浅：A = 0.05。
    const bright = 0.7 / 0.05;
    const total = Math.PI * bright + Math.PI * big * big;
    let [near, far] = [0, 1 + big];
    for (let i = 0; i < 60; i++) {
      const mid = (near + far) / 2;
      if ((overlap(big, mid) * bright) / total > 0.7) near = mid;
      else far = mid;
    }
    const A = overlap(big, near);
    check(near > big - 1, 'p4：没有全挡住');
    agree(1 - A / total, 0.95, 'p4：浅的一次', 1e-4);
    const share = (100 * Math.PI * big * big) / total;

    const covered = (100 * A) / Math.PI;

    return {
      p1: { type: 'tuple', value: [first, second] },
      p2: { type: 'choice', value: chosen(verdict) },
      p3: { type: 'tuple', value: [young, warm] },
      p4: { type: 'tuple', value: [bright, share, covered] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
