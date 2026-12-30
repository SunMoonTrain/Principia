// 独立验算 physics.astrophysics.gamma-ray-bursts 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解的式子：时间差由源到两颗卫星的路程直接相减；数目由空间里一层一层数出来，几种亮度的源混在一起；
// 球壳上的平均把方向的余弦逐点加起来，再对半径二分；仙女座那层壳的最近距离在壳上逐点找；
// 逃不逃得出来，由一个个光子的个数往回数，再对距离二分。
// 单独运行：npx tsx tools/verify/physics.astrophysics.gamma-ray-bursts.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const deg = Math.PI / 180;

/** 单调函数 f 在 [lo, hi] 里取到 target 的地方（可以递增，也可以递减）。 */
function solve(f: (x: number) => number, target: number, lo: number, hi: number): number {
  const rising = f(hi) > f(lo);
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < target === rising) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 源在 (x, y)、两颗卫星在 (±a, 0)，两条路程之差（分子有理化，免得两个大数相减）。 */
function pathGap(x: number, y: number, a: number): number {
  return (4 * a * x) / (Math.hypot(x + a, y) + Math.hypot(x - a, y));
}

/** 几种亮度的源，每种在单位体积里的个数和各自的亮度（任意单位）。 */
const mixture: [number, number][] = [
  [1, 1],
  [0.3, 20],
  [0.02, 400],
];

/**
 * 观察者在厚 2h 的平板正中，源在板里均匀撒开，板往四边无限伸展。
 * 返回比 s 亮的源的个数，和这些源的 sin²（银纬）的平均值（各方向一样多时是 1/3）。h 取 Infinity 就是四面八方都均匀。
 */
function slab(s: number, h: number): { count: number; lat: number } {
  let count = 0;
  let lat = 0;
  const n = 20_000;
  for (const [density, power] of mixture) {
    const far = Math.sqrt(power / (4 * Math.PI * s));
    const dr = far / n;
    for (let i = 0; i < n; i++) {
      const r = (i + 0.5) * dr;
      // 这一层球面留在板里的部分：|sin 银纬| < m
      const m = Math.min(1, h / r);
      const here = density * 4 * Math.PI * r * r * dr * m;
      count += here;
      lat += (here * m * m) / 3;
    }
  }
  return { count, lat: lat / count };
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.gamma-ray-bursts',
  notes: {
    p1: '把源放在 10^16 千米外，两条路程直接相减。方向取 75 度，时间差 0.207 秒；对方向二分到时间差正好 0.50 秒，得 51.3°。填 0.21 和 51 判对。余弦错写成正弦得 0.77，误填余角得 39，都判错。',
    p2: '观察者放在平板正中，三种亮度混在一起，一层一层数。只看到板面以内时数目和预计的一样；看穿以后数目变成预计的几分之一，sin²（银纬）的平均从 1/3 往下掉。五个选项里只有 A。',
    p3: '第一问：球壳上按 cos 均匀取十万层，把每一处看出去的 cosθ 直接加起来平均，对 R 二分到 0.053，得 106.9。第二问：在仙女座那层壳上逐点找离我们最近的，对 R 二分到它正好等于自己这层壳的远近，得 385。填 110 和 390 判对，107 和 385 也判对。漏掉 2/3 得 160，忘了取一半得 770，都判错。',
    p4: '由光学深度 7×10^12 和尖宽 10 毫秒，倒推每平方米收到几个光子；源搬到 D 处，把这些光子收回半径 3000 千米的球面，数每平方米几个，乘截面，对 D 二分到 1。得 3.78×10^19 米、3995 光年，填 3.8 和 4000 判对。当成和 D 的一次方成正比，会得 1.4×10^13 米，判错。',
  },
  compute() {
    // p1
    const c = 3.0e5;
    const a = 1.2e5;
    const away = 1e16;
    const gap = (angle: number): number => pathGap(away * Math.cos(angle), away * Math.sin(angle), a) / c;
    const fromSun = gap(75 * deg);
    const angle = solve(gap, 0.5, 0, Math.PI / 2) / deg;
    agree(gap(0), 0.8, 'p1 最大的时间差', 1e-9);
    check(fromSun.toFixed(2) === '0.21', `p1 太阳来的差 ${fromSun}`);
    check(angle.toFixed(0) === '51', `p1 角度 ${angle}`);

    // p2
    const h = 1;
    // 三种源里最亮的一种也还没有看到板面
    const bright = 400 / (4 * Math.PI) / 0.8 ** 2;
    const near = slab(bright, h);
    agree(near.count, slab(bright, Infinity).count, 'p2 看不穿时和预计的一样', 1e-9);
    agree(near.lat, 1 / 3, 'p2 看不穿时各方向一样多', 1e-9);
    const claims: [boolean, number][] = [
      [true, -1],
      [true, 0],
      [true, 1],
      [false, -1],
      [false, 0],
    ];
    const verdicts = [30, 1e3, 1e5].map((k) => {
      const seen = slab(bright / k, h);
      const line = near.count * k ** 1.5;
      const ratio = seen.count / line;
      const crowded = seen.lat < 0.3;
      const side = Math.abs(ratio - 1) < 0.02 ? 0 : Math.sign(ratio - 1);
      return claims.map(([band, s]) => band === crowded && s === side);
    });
    check(verdicts.every((v) => v.join() === verdicts[0].join()), 'p2 三种灵敏度的结论一样');
    const p2 = chosen(verdicts[0]);

    // p3
    const sun = 8.5;
    const lean = (R: number): number => {
      const n = 100_000;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const mu = (2 * i + 1) / n - 1;
        // 以太阳为原点，银河系中心在 +z 方向 sun 处
        const z = sun + R * mu;
        sum += z / Math.hypot(z, R * Math.sqrt(1 - mu * mu));
      }
      return sum / n;
    };
    const inner = solve(lean, 0.053, 10, 1000);
    check(inner.toPrecision(2) === '1.1e+2', `p3 下限 ${inner}`);
    // 仙女座在 +x 方向 770 处，它的壳半径也是 R；壳上离我们最近的一点有多远
    const nearest = (R: number): number => {
      let least = Infinity;
      for (let i = 0; i <= 2000; i++) {
        const t = (Math.PI * i) / 2000;
        least = Math.min(least, Math.hypot(770 + R * Math.cos(t), R * Math.sin(t)));
      }
      return least;
    };
    const outer = solve((R) => nearest(R) - R, 0, 10, 760);
    check(Math.abs(outer - 385) < 0.01, `p3 上限 ${outer}`);

    // p4
    const size = 3.0e8 * 0.01;
    const sigma = 1e-29;
    const here = 1e26;
    // 我们每平方米收到的光子数，由那里的光学深度倒推
    const got = ((7e12 / sigma) * 4 * Math.PI * size ** 2) / (4 * Math.PI * here ** 2);
    check(Math.abs(got / 624 - 1) < 0.03, `p4 每平方米 ${got} 个光子，和例 1 的 620 个对得上`);
    const depth = (logD: number): number => {
      const D = Math.exp(logD);
      const all = got * 4 * Math.PI * D ** 2;
      return Math.log((all / (4 * Math.PI * size ** 2)) * sigma);
    };
    const far = Math.exp(solve(depth, 0, Math.log(1e10), Math.log(1e26)));
    const years = far / 9.46e15;
    check((far / 1e19).toPrecision(2) === '3.8', `p4 最远 ${far} 米`);
    check(years.toPrecision(2) === '4.0e+3', `p4 ${years} 光年`);

    return {
      p1: { type: 'tuple', value: [fromSun, angle] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [inner, outer] },
      p4: { type: 'tuple', value: [far / 1e19, years] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
