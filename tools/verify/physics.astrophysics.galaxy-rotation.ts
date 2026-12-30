// 独立验算 physics.astrophysics.galaxy-rotation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.galaxy-rotation.ts
// 不套讲解的式子：自行换成米和秒从头算；选择题拿一层一层铺出来的星系逐条找反例；
// 星系团由两两速度之差求弥散，由均匀球一层一层积出来的引力势能称重；改引力的速度弥散由各层受的力积出来。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, deg } from './physics.newtonian-mechanics._nm.ts';

const G = 6.674e-11;
const M_SUN = 1.989e30;
const PC = 3.086e16;
const YEAR = 3.156e7;

/** 把一个球切成 n 层，密度的分布是 rho（自变量是 r，最外取 1）；返回每一层的半径、这一层的质量、连同里面各层的质量。 */
function layers(rho: (r: number) => number, n = 4000): { r: number; dm: number; inside: number }[] {
  let inside = 0;
  return Array.from({ length: n }, (_, i) => {
    const r = (i + 0.5) / n;
    const dm = (rho(r) * 4 * Math.PI * (((i + 1) / n) ** 3 - (i / n) ** 3)) / 3;
    inside += dm;
    return { r, dm, inside: inside - dm / 2 };
  });
}

/** 圆轨道的速率：二分到引力正好等于转弯要的加速度为止（引力常数取 1，只给选择题用）。 */
const circular = (mass: number, r: number): number => bisectN((v) => (v * v) / r - mass / (r * r), 0, 1e3, 200);

export const verification: Verification = {
  lesson: 'physics.astrophysics.galaxy-rotation',
  notes: {
    p1: '（1）把距离换成米，乘上一年挪的角，除以一年的秒数，再除以光速。（2）转速由谱线求：按视线方向摆一个斜 18 度的盘，二分转速到两头的视线速度差 124；再二分距离，使 0.022 角秒合这个转速；（3）二分角度。常见错法：漏乘 4.74 得 0.47，忘了折半得 3800、13，拿余弦当正弦得 625、2.1，都分得开',
    p2: 'A 拿正对着我们的转盘算视线速度，全是零；B 铺一个密度照 r 的 −2.5 次方往外减的球，速率正好照 −1/4 次方降，质量一路涨；C 铺一个均匀的球，里面各走各的圆轨道，速率照样和半径成正比；D 两个质光比不同、质量铺法一样的星系，曲线逐点相同，由曲线二分出的质量也逐点相同；E 照圆轨道二分质量再比',
    p3: '（1）弥散由两两之差的平方和求（不先求平均），质量由均匀球各层的引力势能和 2K+U=0 求；（2）把张角和收到的光固定，距离换掉以后重算半径、光度，再称一遍；（3）恒星之外再加 9.4 份气。拿取整后的 58 接着算得 5.6，拿没取整的算得 5.5，容差要两个都收',
    p4: '（1）用天文单位的 G（4.30e-3 秒差距·(千米每秒)²/太阳质量）再算一遍；（2）张角、能流、谱线宽度固定，换掉距离重算半径和光度；（3）孤立一团各处的加速度取 sqrt(G M(r) a0)/r，2K 等于各层受力乘半径之和，三种密度分布算出同一个弥散。常见错法：4 写成 3 得 1.0，恒星和称出的都照一次方变得 1.3，都照平方变也得 1.3，忘了 4/81 得 42，分得开',
  },

  compute() {
    // ---------- p1 ----------
    const speed = (pc: number): number => (pc * PC * Math.tan((0.022 / 3600) * deg)) / YEAR / 1000;
    const times = agree(speed(6.4e6) / 3.0e5, (6.4e6 * 0.022 * 4.74) / 3.0e5, 'p1：换成米和秒，和 4.74 一致', 1e-3);
    // 盘的法线在 y、z 平面里和视线（z 轴）成 18 度；长轴是 x 轴，两头的速度在盘面里、垂直于长轴
    const normal = [0, Math.sin(18 * deg), Math.cos(18 * deg)];
    const along = [0, normal[2], -normal[1]]; // 法线叉乘长轴
    const spin = agree(bisectN((v) => Math.abs(v * along[2] - -v * along[2]) - 124, 1, 1e4, 200), 124 / (2 * Math.sin(18 * deg)), 'p1：摆一个斜盘求转速', 1e-9);
    const near = agree(bisectN((d) => speed(d) - spin, 1, 1e7, 200), spin / (4.74 * 0.022), 'p1（2）', 1e-3);
    const crawl = (mu: number): number => (6.4e6 * PC * Math.tan((mu / 1e6 / 3600) * deg)) / YEAR / 1000;
    const real = agree(bisectN((mu) => crawl(mu) - spin, 0.01, 1e4, 200), spin / (4.74 * 6.4), 'p1（3）', 1e-3);

    // ---------- p2 ----------
    // A：盘面正对着我们，视线是 z 轴，速度都在 x、y 平面里
    const faceOn = Array.from({ length: 36 }, (_, k) => k * 10 * deg).map((a) => [-Math.sin(a), Math.cos(a), 0]);
    const a = !faceOn.every((v) => v[2] === 0 && Math.hypot(...v) > 0.99);
    // B：密度照 −2.5 次方铺，里面的质量就照 0.5 次方涨，转速正好照 −1/4 次方降
    const steep = layers((r) => r ** -2.5, 40000);
    const outer = steep.filter((s) => s.r > 0.1);
    const speedAt = (s: { r: number; inside: number }): number => circular(s.inside, s.r) * s.r ** 0.25;
    agree(speedAt(outer[0]) / speedAt(outer[outer.length - 1]), 1, 'p2：转速真的照 −1/4 次方降', 0.02);
    const falls = outer.every((s, i) => i === 0 || circular(s.inside, s.r) < circular(outer[i - 1].inside, outer[i - 1].r));
    const b = !(falls && outer[outer.length - 1].inside > 1.5 * outer[0].inside);
    // C：均匀的球，每一层各走各的圆轨道，没有谁拴着谁
    const even = layers(() => 1).filter((s) => s.r > 0.05);
    const slope = even.map((s) => circular(s.inside, s.r) / s.r);
    const c = Math.max(...slope) / Math.min(...slope) < 1.001;
    // D：两个星系，质量铺法一样，光差十倍；由各自的曲线逐点称重
    const massFor = (v: number, r: number): number => bisectN((m) => (G * m) / (r * r) - (v * v) / r, 1e35, 1e45, 300);
    const bright = layers((r) => 1 / (0.01 + r * r), 200).map((q) => ({ ...q, light: q.dm / 2 }));
    const faint = bright.map((q) => ({ ...q, light: q.light / 10 }));
    const curve = (g: typeof bright): number[] => g.map((q) => circular(q.inside, q.r));
    const [cb, cf] = [curve(bright), curve(faint)];
    const weighed = (c: number[], g: typeof bright): number[] => c.map((v, i) => v * v * g[i].r);
    const [mb, mf] = [weighed(cb, bright), weighed(cf, faint)];
    const d = cb.every((v, i) => v === cf[i]) && mb.every((m, i) => Math.abs(m / mf[i] - 1) < 1e-9 && Math.abs(m / bright[i].inside - 1) < 1e-6);
    // E：甲 1 万秒差距、每秒 300 千米，乙 3 万秒差距、每秒 200 千米
    const e = massFor(3e5, 1e4 * PC) > massFor(2e5, 3e4 * PC);

    // ---------- p3 ----------
    const v = [8500, 7900, 7600, 7000, 6000, 6700, 6600, 5100].map((x) => x * 1000);
    let pairs = 0;
    v.forEach((x, i) => v.slice(i + 1).forEach((y) => { pairs += (x - y) ** 2; }));
    const sigma2 = pairs / v.length ** 2;
    const ball = layers(() => 1);
    const all = ball.reduce((s, q) => s + q.dm, 0);
    const depth = ball.reduce((s, q) => s + (q.inside * q.dm) / q.r, 0) / all ** 2; // 以 GM²/R 为单位
    const weigh = (radius: number): number => (3 * sigma2 * radius) / (depth * G) / M_SUN;
    const radius = 9.46e21;
    const lights = 800e9;
    const first = agree(weigh(radius) / lights, (5 * sigma2 * radius) / G / M_SUN / lights, 'p3：照层积的和 5σ²R/G', 1e-5);
    // 平均退行速度不变，距离 = 速度 / 哈勃常数；张角和收到的光固定
    const mean = v.reduce((s, x) => s + x, 0) / v.length / 1000;
    const [far0, far1] = [mean / 558, mean / 70];
    const angle = radius / far0;
    const flux = lights / (4 * Math.PI * far0 ** 2);
    const stars = 4 * Math.PI * far1 ** 2 * flux;
    const second = weigh(angle * far1) / stars;
    const third = weigh(angle * far1) / (stars + 9.4 * stars);
    check(second < first && third < second, 'p3：一路变小');

    // ---------- p4 ----------
    const dyn = agree((4 * 8.5 ** 2 * 2000) / 4.3009e-3 / 1e8, (4 * 8500 ** 2 * 2000 * PC) / G / M_SUN / 1e8, 'p4：两套单位', 1e-3);
    const ratio = dyn; // 球里的恒星正好是 1.0e8 个太阳
    const [here, there] = [20e6 * PC, 13e6 * PC];
    const angleR = (2000 * PC) / here;
    const fluxS = 1.0e8 / (4 * Math.PI * here ** 2);
    const moved = agree((4 * 8500 ** 2 * angleR * there) / G / M_SUN / (4 * Math.PI * there ** 2 * fluxS), ratio / 0.65, 'p4：换距离', 1e-3);
    const a0 = 1.2e-10;
    const mass = 2.0e8 * M_SUN;
    const spread = (rho: (r: number) => number): number => {
      const s = layers(rho);
      const m = s.reduce((x, q) => x + q.dm, 0);
      // 2K = 各层质量 × 加速度 × 半径 之和，加速度取 sqrt(G M(r) a0) / r；三个方向平分
      const twoK = s.reduce((x, q) => x + (q.dm / m) * Math.sqrt(G * mass * (q.inside / m) * a0), 0);
      return Math.sqrt(twoK / 3) / 1000;
    };
    const guess = spread(() => 1);
    agree(spread((r) => r ** -2), guess, 'p4：换一种分布，弥散一样', 1e-3);
    agree(spread((r) => Math.exp(-6 * r)), guess, 'p4：再换一种', 1e-3);
    const mond = agree(guess, ((4 / 81) * G * mass * a0) ** 0.25 / 1000, 'p4：和 4/81 一致', 1e-3);

    if (process.argv.includes('--show')) console.log({ a, b, c, d, e, lo: Math.min(...slope), hi: Math.max(...slope) });
    if (process.argv.includes('--show')) console.log({ times, near, real, moved, sigma: Math.sqrt(sigma2), depth, first, second, third, dyn, mond });

    return {
      p1: { type: 'tuple', value: [(6.4e6 * 0.022 * 4.74) / 3.0e5, spin / (4.74 * 0.022), spin / (4.74 * 6.4)] },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'tuple', value: [(5 * sigma2 * radius) / G / M_SUN / lights, ((5 * sigma2 * radius) / G / M_SUN / lights) * (70 / 558), (((5 * sigma2 * radius) / G / M_SUN / lights) * (70 / 558)) / 10.4] },
      p4: { type: 'tuple', value: [(4 * 8500 ** 2 * 2000 * PC) / G / M_SUN / 1e8, (4 * 8500 ** 2 * 2000 * PC) / G / M_SUN / 1e8 / 0.65, ((4 / 81) * G * mass * a0) ** 0.25 / 1000] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
