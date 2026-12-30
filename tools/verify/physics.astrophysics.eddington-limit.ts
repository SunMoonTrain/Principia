// 独立验算 physics.astrophysics.eddington-limit 的 p1–p4（简单题、中等题）。
// 不套讲解的 κ = 0.2(1+X) 和「极限正比于质量除以 κ」的现成式子：
// 极限由一千克气体里有多少自由电子、每个电子每秒截住多少光的动量、这一千克受多大的引力，直接配平；
// 光的动量由二十年里送出的能量除以光速得；
// 两块石头的表面和体积、星团里每颗分到的地方，都由一片片薄片加出来。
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
    p2: '每样东西每千克每秒发几焦，和每千克的极限 7.39 瓦比。灯泡 2000、人 13、小石头 10.2，超过；参宿七 1.1、大石头 0.34，没有超过。照题面的 1.47×10³¹ 瓦，离门槛最近的是小石头，是 1.38 倍；换成纯氦的不透明度（极限 12.6 瓦每千克）小石头就不超过了，所以题面写明用讲解的 κ。另求出同样的石头正好在门槛上时直径 14 厘米',
    p3: '极限另由电子数配平核过（κ 取太阳外层的氢占 0.7 上下）；第（2）问把二十年的光一年一年加，每加一年记下还差几把，得要推多少把。常见错法：倒过来得 0.0010；只算一年得 19000；拿 2E/v 当光的动量得约 1，都分得开',
    p4: '第（1）问由反比得 2604；第（2）问用薄片加出球的体积，平分成三十个等体积的小方块，照题面的 206265 换算（这个数另用米核过）；第（3）问由小方块的边长（秒差距）倒着算每立方秒差距几颗。常见错法：把球当成边长一样的立方体得 6600；半径当直径得 10700；第（3）问忘了除以 0.1 得 57000，都分得开',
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
    const perKilo = (d: number) => {
      // 一圈圈薄片加出圆球的表面和体积（米）
      let [area, volume] = [0, 0];
      const n = 2000;
      for (let i = 0; i < n; i++) {
        const angle = ((i + 0.5) * Math.PI) / n;
        const ring = (d / 2) * Math.sin(angle);
        const arc = ((d / 2) * Math.PI) / n;
        area += 2 * Math.PI * ring * arc;
        volume += Math.PI * ring * ring * arc * Math.sin(angle);
      }
      return (area * 460) / (volume * 2700);
    };
    const own = [
      (12e4 * SUN.power) / (21 * SUN.mass),
      perKilo(0.1),
      60 / 0.03,
      (1.6 * 490) / 60,
      perKilo(3),
    ];
    check(own.every((x) => Math.abs(x / limit - 1) > 0.3), `p2：没有贴着极限的，得 ${own.map((x) => (x / limit).toPrecision(3))}`);

    let [small, big] = [0.01, 3];
    for (let i = 0; i < 40; i++) {
      const d = (small + big) / 2;
      if (perKilo(d) > limit) small = d;
      else big = d;
    }
    agree(small, 0.14, 'p2：分界约 14 厘米', 0.02);

    // ---------- p3 ----------
    const twenty = 20 * 3.156e7;
    const light = 2.5e7 * 3.828e26 * twenty;
    const thrown = 15 * 1.989e30;
    const kinetic = 0.5 * thrown * 6.5e5 ** 2;
    agree(light, 6e42, 'p3：光能约 6×10⁴²', 0.06);
    agree(kinetic, 6e42, 'p3：动能约 6×10⁴²', 0.06);
    const times = 2.5e7 / (120 * 3.84e4);
    // 每一年的光推一把，交出多少动量；二十年的光各推一把，凑得到要的几分之几
    let given = 0;
    for (let year = 0; year < 20; year++) given += (2.5e7 * 3.828e26 * 3.156e7) / 2.998e8;
    const push = (thrown * 6.5e5) / given;

    // 解答里的「原来约有两倍」「约六百把」：看见的光是推完剩下的，一把一把推，推一把就扣掉交给气体的动能
    let energy = light + kinetic;
    agree(energy / light, 2, 'p3：光原来是看见的两倍上下', 0.03);
    let [speed, pushes] = [0, 0];
    while (speed < 6.5e5) {
      const faster = speed + energy / 2.998e8 / thrown;
      energy -= (thrown * (faster ** 2 - speed ** 2)) / 2;
      speed = faster;
      pushes += 1;
    }
    agree(pushes, 600, 'p3：连交出去的能量也算，约六百把', 0.03);

    // ---------- p4 ----------
    const least = 1e8 / 3.84e4;
    const parsec = 3.0857e16;
    const AU = 1.495978707e11;
    agree(parsec / AU, 206265, 'p4：1 秒差距合多少个日地距离', 1e-4);
    // 按薄片加出球的体积，再平分成三十个小方块
    let volume = 0;
    const slices = 20_000;
    for (let i = 0; i < slices; i++) {
      const z = -0.5 + (i + 0.5) / slices;
      volume += (Math.PI * (0.25 - z * z)) / slices;
    }
    const sidePc = 0.1 * (volume / 30) ** (1 / 3);
    const side = sidePc * 206265;
    const crowd = 1 / sidePc ** 3 / 0.1;

    check(digits(times, 2) === 5.4 && digits(push, 2) === 960, 'p3：取整');
    check(digits(least, 2) === 2600 && digits(side, 2) === 5400 && digits(crowd, 2) === 570000, 'p4：取整');
    // 拿第（2）问取整后的 5400 往下算第（3）问，也要判对（容差 2.5%）
    const chained = digits((206265 / 5400) ** 3 / 0.1, 2);
    check(chained === 560000 && Math.abs(chained / crowd - 1) < 0.025, `p4：由 5400 往下算得 ${chained}`);

    return {
      p1: { type: 'number', value: hydrogen },
      p2: { type: 'choice', value: chosen(own.map((x) => x > limit)) },
      p3: { type: 'tuple', value: [times, push] },
      p4: { type: 'tuple', value: [least, side, crowd] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
