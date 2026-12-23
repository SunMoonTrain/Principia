// 独立验算 physics.general-relativity.spacetime-metric 的 p1–p4（简单题、中等题）。
// 不用讲解里转台的度规和 4AΩ/c² 的式子，全部退回惯性系：
// p1 的钟用光钟（_relativity.ts 的 slowClockLag：在惯性系里追光一个来回）；p3 让光在惯性系里一段一段去追
// 随地球转动的四个墙角（三维，长方形放在北纬 41.77° 的水平面上），两个方向的用时相减；p4 把钟一只一只放在转动的赤道上，
// 逐只模拟发光、反射、收回，照题面的规矩定出每只钟该拨多少，绕一圈加起来。
// 两件事的时间差只占总用时的 10⁻⁷ 到 10⁻¹⁰，双精度直接相减丢位，所以把 Ω 放大再按比例缩回（差对 Ω 是一次的，
// 放大两种倍数，结果一致才算数）。选择题用三组具体的 F、H 逐条核。
// 单独运行：npx tsx tools/verify/physics.general-relativity.spacetime-metric.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';
import { slowClockLag } from './physics.special-relativity._relativity.ts';

type V3 = [number, number, number];

const c = 2.998e8;
const Omega = 7.292e-5;

/** q0 绕 z 轴转过角 a 以后减去 q0（cos a − 1 写成 −2 sin²(a/2)，不在相近的大数之间相减）。 */
const turnDelta = (q0: V3, a: number): V3 => {
  const k = -2 * Math.sin(a / 2) ** 2;
  const s = Math.sin(a);
  return [k * q0[0] - s * q0[1], s * q0[0] + k * q0[1], 0];
};

/**
 * 光离开随台转动的点 p，去追随台转动的点 q，用多久追上（不动点迭代）。d = q − p 是同一时刻两点的位移。
 * 惯性系的坐标轴取成和台在发光那一刻对齐，所以和从哪一刻发光无关。
 */
function chase(d: V3, q: V3, w: number): number {
  let dt = 0;
  for (let k = 0; k < 60; k++) {
    const m = turnDelta(q, w * dt);
    dt = Math.hypot(d[0] + m[0], d[1] + m[1], d[2] + m[2]) / c;
  }
  return dt;
}

/** p3：北纬 lat 处水平放的长方形（东西长 L、南北宽 W），反向两束光的时间差（取绝对值），角速度 w。 */
function rectangleDelay(lat: number, L: number, W: number, w: number, R = 6.371e6): number {
  const s = Math.sin(lat);
  const k = Math.cos(lat);
  // 当地向东 e、向北 n 的位移（所在经线在 y = 0 面内）
  const shift = (e: number, n: number): V3 => [-n * s, e, n * k];
  const flat: [number, number][] = [[-L / 2, -W / 2], [L / 2, -W / 2], [L / 2, W / 2], [-L / 2, W / 2]];
  const round = (loop: [number, number][]): number =>
    loop.reduce((sum, p, i) => {
      const q = loop[(i + 1) % loop.length];
      const h = shift(q[0], q[1]);
      return sum + chase(shift(q[0] - p[0], q[1] - p[1]), [R * k + h[0], h[1], R * s + h[2]], w);
    }, 0);
  return Math.abs(round(flat) - round([...flat].reverse()));
}

/** p4：赤道上 n 只钟，逐只向东对，绕一圈以后「该读的」减「实际的」（固有时，秒）。 */
function closureGap(n: number, R: number, w: number): number {
  const rate = 1 - slowClockLag(w * R, c); // 钟的读数对惯性系时间的比，各只相同
  const west: V3 = [R, 0, 0];
  const d = turnDelta(west, (2 * Math.PI) / n);
  const east: V3 = [west[0] + d[0], west[1] + d[1], 0];
  const go = chase(d, east, w); // 邻居发光（t = 0）到东边这只钟
  const back = chase([-d[0], -d[1], 0], west, w); // 反射回邻居
  // 各只钟若都直接照惯性系的 t 走（乘 rate），反射时东边的钟读 rate·go；照题面的规矩该读邻居两个读数的正中间
  const should = (rate * (go + back)) / 2;
  // 每一对的情形相同（转动对称），绕一圈每一站的差累加
  return n * (should - rate * go);
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.spacetime-metric',
  notes: {
    p1: '两只钟相对惯性系做圆周运动，速率 2π·1000·r；慢多少用光钟追光（slowClockLag）算，两只相减。取相对内钟、相对外钟两种分母，差在 10⁻²⁴，不影响。',
    p2: '取三组满足题面的 F、H：F 为过两点的直线或指数，H = 1 + b/r、常数 1.01、(1 + b/r)²。A 内钟读数用数值积分 ∫√F dt = 8 s（错）；B 球面上大圆的长度用折线数值加（对）；C ∫√H dr > 10 km（错）；D √0.81/√0.64 = 9/8（对）；E 换 t̄ = 2t 后由 dt = dt̄/2 重写线元，g₀₀ 变 1/4，读数不变（对）。',
    p3: '三维追光：长方形的四个墙角随地球转，光在惯性系里走直线去追下一个墙角，两个方向各绕一圈相减，乘 c/λ。Ω 放大 30、100 倍各算一次再除回去。',
    p4: '赤道上 720、2880 只钟，相邻两只之间光走弦，照题面的规矩逐只对。绕一圈该读的减实际的，换成纳秒，外推到无穷多只；Ω 放大 10 倍算再除回去，和不放大的一致。',
  },
  compute() {
    // p1（10⁻¹²）
    const w1 = 2 * Math.PI * 1000;
    const inner = slowClockLag(w1 * 0.04, c);
    const outer = slowClockLag(w1 * 0.1, c);
    const p1 = agree((outer - inner) / (1 - inner), (outer - inner) / (1 - outer), 'p1 两种分母', 1e-9) * 1e12;

    // p2：r 以 km 计
    const Fs: ((r: number) => number)[] = [
      (r) => 0.64 + (0.17 * (r - 10)) / 10,
      (r) => 0.64 * Math.pow(0.81 / 0.64, (r - 10) / 10),
      (r) => 0.98 - 3.4 / r,
    ];
    const Hs: ((r: number) => number)[] = [(r) => 1 + 1 / r, () => 1.01, (r) => (1 + 2 / r) ** 2];
    const verdicts = Fs.map((F, i) => {
      const H = Hs[i];
      agree(F(10), 0.64, 'p2 F(10)', 1e-12);
      agree(F(20), 0.81, 'p2 F(20)', 1e-12);
      const reading = (r: number, T: number, g00: (r: number) => number): number => integrate(() => Math.sqrt(g00(r)), 0, T, 8, 4);
      const n = 200000;
      const circle = n * 2 * 20 * Math.sin(Math.PI / n);
      const radial = integrate((r) => Math.sqrt(H(r)), 10, 20, 64, 8);
      const Fbar = (r: number): number => F(r) / 4;
      return [
        Math.abs(reading(10, 10, F) - 10) < 1e-9,
        Math.abs(circle - 40 * Math.PI) < 1e-6,
        Math.abs(radial - 10) < 1e-9,
        Math.abs(reading(20, 10, F) / reading(10, 10, F) - 9 / 8) < 1e-9,
        Math.abs(reading(20, 20, Fbar) - reading(20, 10, F)) < 1e-9,
      ];
    });
    check(verdicts.every((v) => v.join() === verdicts[0].join()), 'p2 三组 F、H 的判断一致');
    const p2 = chosen(verdicts[0]);

    // p3（条）
    const lat = (41.77 * Math.PI) / 180;
    const fringes = (k: number): number => (rectangleDelay(lat, 612.6, 339.2, Omega * k) / k) * (c / 570e-9);
    const p3 = agree(fringes(30), fringes(100), 'p3 放大 30 倍与 100 倍', 3e-7);

    // p4（ns）
    const R = 6.378e6;
    const gap = (n: number, k: number): number => (closureGap(n, R, Omega * k) / k) * 1e9;
    const g1 = gap(720, 10);
    const g2 = gap(2880, 10);
    agree(g1, g2, 'p4 720 只与 2880 只', 1e-4);
    agree(gap(720, 1), g1, 'p4 不放大与放大 10 倍', 1e-6);
    const p4 = g2 + (g2 - g1) / 15;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: Math.abs(p4) },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
