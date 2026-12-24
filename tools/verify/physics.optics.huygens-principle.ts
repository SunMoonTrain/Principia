// 独立验算 physics.optics.huygens-principle 的 p1–p4（简单题、中等题），另核 p5、p7 里的数。
// 两套算法：一是讲解里的式子（sinθ₁/sinθ₂ = v₁/v₂、次波半径 = 速度 × 时间、浪速正比于水深的平方根）；
// 二是不用这些式子：p1 给两只耳朵定坐标，由很远的点声源直接算到达的时刻；p3 把海底切成许多台阶，每一级上走一遍惠更斯作图
// （一头还在上一级走，另一头的次波已经在下一级里），一直走到夹角等于题给的值；
// p4 把「折射率」取成 1/v，用向量形式的折射定律在入射角上二分出透射波消失的边界；
// 选择题按坐标画出两边的波阵面，逐条量。
// 单独运行：npx tsx tools/verify/physics.optics.huygens-principle.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, deg, dirOf, refract } from './physics.optics._op.ts';

/** 惠更斯作图走一级：波阵面和界面成 th，一头在 v1 里走 1 个单位时间到界面，另一头的次波半径是 v2，从 B′ 作切线，量新的夹角。 */
function huygensStep(th: number, v1: number, v2: number): number {
  const AB = v1 / Math.sin(th); // A 在原点，B′ 在 (AB, 0)
  // 切点 A′ 在次波圆上，和 B′ 的连线垂直于半径
  const phi = Math.acos(v2 / AB); // A′ 的方向和界面的夹角
  const ax = v2 * Math.cos(phi);
  const ay = v2 * Math.sin(phi);
  return Math.atan2(ay, AB - ax);
}

export const verification: Verification = {
  lesson: 'physics.optics.huygens-principle',
  notes: {
    p1: 'sinθ′ = (343/1480) sin60°；和坐标核对：两耳在 (±0.1, 0) m，船在 10⁶ m 外、偏右 60°，算两条路的长短差，除以 1480 得时间差，再在空气里找一个同样远的声源，二分到时间差相同。',
    p2: '空气里间距 1，折射率 1.33。A 用坐标写出反射的波阵面，量相邻两道的间距，是 1（没有画错）；B 作图得到的水里的角和空气里的不同，水面上有折角（没有画错）；C 算出空气里第 k 道和水里第 k 道碰到水面的地方，同一时刻处处重合，错开半格就错（画错）；D 空气里 60°、间距打 3/4 时，作图给出 40.5°（折射率取 1.33 是 40.6°），不是 45°，沿水面的间隔 1.155 和 1.061 也对不上（画错）；E 入射角取 10° 到 80°，沿水面的间隔都大于 1（没有画错）。',
    p3: '9.0 (sin14°/sin35°)²；和逐级作图核对：水深从 9.0 m 起每一级减少万分之一，每级走一遍惠更斯作图，走到夹角降到 14° 时读水深。',
    p4: 'sinθ = 343/1480；和向量形式的折射定律核对：把两种介质的「折射率」取成 1/v，在入射角上二分出折射波消失的角。',
  },
  compute() {
    // p1
    const formula1 = Math.asin((343 * Math.sin(60 * deg)) / 1480) / deg;
    const R = 1e6;
    const delay = (ang: number, v: number) => {
      const s = [R * Math.sin(ang), R * Math.cos(ang)];
      const left = Math.hypot(s[0] + 0.1, s[1]);
      const right = Math.hypot(s[0] - 0.1, s[1]);
      return (0.4 * s[0]) / (left + right) / v; // left − right = (left² − right²)/(left + right)，免得大数相减
    };
    const heard = bisect((a) => delay(a, 343) - delay(60 * deg, 1480), 0, 80 * deg) / deg;
    const p1 = agree(heard, formula1, 'p1 觉得的方向', 1e-9);

    // p2
    const i = 50 * deg;
    const t = huygensStep(i, 1, 1 / 1.33);
    // 波长在空气里取 1，时刻也用周期量。第 k 道入射波阵面在时刻 T 满足 x sin i − y cos i = T − k，反射的满足 x sin i + y cos i = T − k，
    // 水里的满足 x sin t − y cos t = (T − k)/1.33。
    // A：反射的第 k 道和第 k+1 道的间距（取一道上的一点，量到另一道的距离）
    const reflected = (x: number, k: number) => (3 - k - x * Math.sin(i)) / Math.cos(i); // T = 3 时第 k 道上横坐标 x 处的 y
    const gapR = Math.abs(0.4 * Math.sin(i) + reflected(0.4, 0) * Math.cos(i) - (3 - 1));
    const optA = Math.abs(gapR - 1) > 1e-9;
    // B：同一道波阵面在水面两边的方向不同，有折角
    const optB = !(Math.abs(t - i) > 1e-3);
    // C：同一时刻，两边第 k 道碰到水面的横坐标；错开的格数应当是 0，题里画的是 0.5
    const footAir = (T: number, k: number) => (T - k) / Math.sin(i);
    const footWater = (T: number, k: number) => (T - k) / 1.33 / Math.sin(t);
    let slip = 0;
    for (let T = 0; T < 5; T += 0.37) for (let k = -3; k < 4; k++) slip = Math.max(slip, Math.abs(footWater(T, k) - footAir(T, k)) * Math.sin(i));
    check(slip < 1e-9, 'p2 两边处处接得上');
    const optC = Math.abs(0.5 - slip) > 1e-6;
    // D：空气里 60°、水里间距 3/4，水里的角该是多少；再比沿水面的间隔
    const right = huygensStep(60 * deg, 1, 0.75) / deg;
    check(Math.abs(right - 40.5) < 0.05 && Math.abs(huygensStep(60 * deg, 1, 1 / 1.33) / deg - 40.6) < 0.05, 'p2 D 水里的角约 41°');
    const optD = Math.abs(right - 45) > 1 && Math.abs(1 / Math.sin(60 * deg) - 0.75 / Math.sin(45 * deg)) > 0.05;
    const optE = ![10, 30, 50, 80].every((a) => 1 / Math.sin(a * deg) > 1);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const formula3 = 9 * (Math.sin(14 * deg) / Math.sin(35 * deg)) ** 2;
    let h = 9;
    let th = 35 * deg;
    while (true) {
      const h2 = h * (1 - 1e-4);
      const th2 = huygensStep(th, Math.sqrt(h), Math.sqrt(h2));
      if (th2 < 14 * deg) {
        h += ((h2 - h) * (th - 14 * deg)) / (th - th2);
        break;
      }
      h = h2;
      th = th2;
    }
    const p3 = agree(h, formula3, 'p3 水深', 1e-7);

    // p4
    const formula4 = Math.asin(343 / 1480) / deg;
    const n1 = 1 / 343;
    const n2 = 1 / 1480;
    const crit = bisect((x) => (refract(dirOf(Math.PI / 2 - x), [0, 1], n1, n2) ? -1 : 1), 1 * deg, 89 * deg);
    const p4 = agree(crit / deg, formula4, 'p4 临界角', 1e-9);
    check(Math.abs(p4 - 13.4) < 0.01, 'p4 约 13.4°');

    // p5：镜面 y = 0，波速取 1，凸起的顶端在 (s, h)。次波伸出反射波阵面的长度
    for (const [deg1, hh] of [
      [45, 0.02],
      [88, 0.02],
      [30, 0],
    ]) {
      const a = deg1 * deg;
      const s = 3;
      const T = 10 * Math.sin(a); // 反射波阵面过 (10, 0)
      const hit = s * Math.sin(a) - hh * Math.cos(a); // 顶端被照到的时刻
      const dist = Math.abs(s * Math.sin(a) + hh * Math.cos(a) - T);
      check(Math.abs(T - hit - dist - 2 * hh * Math.cos(a)) < 1e-12, 'p5 次波伸出 2h cosθ₁（h = 0 时相切）');
    }
    check(Math.abs((2 * 2 * Math.cos(45 * deg)) / 0.5 - 5.66) < 0.01 && Math.abs(2 * 2 * Math.cos(88 * deg) - 0.14) < 0.001, 'p5（4）的两个数');

    // p7
    const air = 6 / 3e8;
    const late = air * 1.33 - air;
    check(Math.abs(late * 3e8 - 1.98) < 1e-6, 'p7 晚到的时间相当于空气里约 2.0 m');
    const early = air - air / 1.33;
    check(Math.abs(late - 6.6e-9) < 1e-12 && Math.abs(early - 4.96e-9) < 1e-11, 'p7 早晚的时间');
    check(Math.abs(2 * 2 * Math.PI * 800 * late * 3 - 1.99e-4) < 1e-6, 'p7 两个光斑错开约 0.20 mm');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
