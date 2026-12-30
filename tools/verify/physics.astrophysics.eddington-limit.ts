// 独立验算 physics.astrophysics.eddington-limit 的 p1–p4（简单题、中等题）。
// 不套讲解的 κ = 0.2(1+X) 和「极限正比于质量除以 κ」的现成式子：
// 极限由一千克气体里有多少自由电子、每个电子每秒截住多少光的动量、这一千克受多大的引力，直接配平；
// 光的动量由二十年里送出的能量除以光速得；星团里每颗分到的地方由一片片薄片加出球的体积再平分。
// 单独运行：npx tsx tools/verify/physics.astrophysics.eddington-limit.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const G = 6.6743e-11;
const LIGHT = 2.99792458e8;
const PROTON = 1.6726e-27;
const THOMSON = 6.6524587e-29;
const SUN = { mass: 1.989e30, power: 3.828e26 };

/** 质量 kg 的物体，外面的气氢占质量 X、其余是氦，全部电离：光正好托住气体时的光度（瓦）。 */
function holding(kg: number, X: number): number {
  const electrons = X / PROTON + ((1 - X) / (4 * PROTON)) * 2; // 每千克气体的自由电子数
  const r = 1e10; // 取哪里都一样
  const pull = (G * kg) / r ** 2; // 每千克受的引力
  let [low, high] = [0, 1e45];
  for (let i = 0; i < 200; i++) {
    const L = (low + high) / 2;
    const push = (L / (4 * Math.PI * r * r) / LIGHT) * THOMSON * electrons;
    if (push < pull) low = L;
    else high = L;
  }
  return low;
}

/** 照题面的位数取整。 */
function digits(x: number, n: number): number {
  return Number(x.toPrecision(n));
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.eddington-limit',
  notes: {
    p1: '数每千克气体的自由电子，配平光推和引力，二分求氢占几成时纯氦的极限是混合外层的 1.7 倍，得 0.70。常见错法：把 1.7 倒过来用得负数；忘了氦也有电子，得 1.7 倍无解；答成 1−X 得 0.30，都分得开',
    p2: '每样东西每千克每秒发几焦，和每千克的极限 7.39 瓦比。灯泡 2000、人 13，超过；参宿七 1.1、石头 0.34、木星 4×10⁻¹⁰，没有超过。换成纯氢或纯氦的不透明度（极限 6.3 到 12.6 瓦每千克），五项的判法都不变，不过人的 13.07 离纯氦的极限很近',
    p3: '极限另由电子数配平核过（κ 取太阳外层的氢占 0.7 上下）；第（2）问按二十年里送出的能量除以光速得光的动量。常见错法：动量比倒过来得 0.0010；忘了二十年、只算一年得 19000；只用一半的光，都分得开',
    p4: '第（1）问由反比得 2604；第（2）问先由弧度算亮点宽多少个日地距离，再用薄片加出球的体积，平分成三十个等体积的小方块。常见错法：把球当成边长一样的立方体得 16000；半径当直径得 26000；答成亮点宽 49600，都分得开',
  },

  compute() {
    const perSun = holding(SUN.mass, 0.7);
    agree(perSun, 1.47e31, '题面的 1.47e31 瓦', 0.01);
    agree(perSun / SUN.power, 3.84e4, '题面的 3.84 万倍', 0.01);

    // ---------- p1 ----------
    let [dry, wet] = [0, 1];
    for (let i = 0; i < 80; i++) {
      const X = (dry + wet) / 2;
      if (holding(1.4 * SUN.mass, 0) / holding(1.4 * SUN.mass, X) < 1.7) dry = X;
      else wet = X;
    }
    const hydrogen = Math.round(dry * 1e6) / 1e6;
    agree(hydrogen, 0.7, 'p1', 1e-5);

    // ---------- p2 ----------
    const limit = 1.47e31 / SUN.mass; // 每千克几瓦
    const stone = { area: 4 * Math.PI * 1.5 ** 2, kg: (4 / 3) * Math.PI * 1.5 ** 3 * 2700 };
    const own = [
      (12e4 * SUN.power) / (21 * SUN.mass),
      8e17 / 1.9e27,
      60 / 0.03,
      (1.6 * 490) / 60,
      (stone.area * 460) / stone.kg,
    ];
    check(own.every((x) => Math.abs(x / limit - 1) > 0.5), `p2：没有贴着极限的，得 ${own.map((x) => (x / limit).toPrecision(3))}`);

    // ---------- p3 ----------
    const twenty = 20 * 3.156e7;
    const light = 2.5e7 * 3.828e26 * twenty;
    const thrown = 15 * 1.989e30;
    const kinetic = 0.5 * thrown * 6.5e5 ** 2;
    agree(light, 6e42, 'p3：光能约 6×10⁴²', 0.06);
    agree(kinetic, 6e42, 'p3：动能约 6×10⁴²', 0.06);
    const times = 2.5e7 / (120 * 3.84e4);
    const push = (thrown * 6.5e5) / (light / 2.998e8);

    // ---------- p4 ----------
    const least = 1e8 / 3.84e4;
    // 1 角秒的弧度数乘距离，再除以日地距离
    const parsec = 3.0857e16;
    const AU = 1.495978707e11;
    const wide = ((Math.PI / 648000) * 49.6e3 * parsec) / AU;
    agree(wide, 49600, 'p4：亮点宽 49600 个日地距离', 1e-4);
    // 按薄片加出球的体积，再平分成三十个小方块
    let volume = 0;
    const slices = 20_000;
    for (let i = 0; i < slices; i++) {
      const z = -0.5 + (i + 0.5) / slices;
      volume += (Math.PI * (0.25 - z * z)) / slices;
    }
    const side = 49600 * (volume / 30) ** (1 / 3);

    check(digits(times, 2) === 5.4 && digits(push, 2) === 960, 'p3：取整');
    check(digits(least, 2) === 2600 && digits(side, 2) === 13000, 'p4：取整');

    return {
      p1: { type: 'number', value: hydrogen },
      p2: { type: 'choice', value: chosen(own.map((x) => x > limit)) },
      p3: { type: 'tuple', value: [times, push] },
      p4: { type: 'tuple', value: [least, side] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
