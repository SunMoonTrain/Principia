// 独立验算 physics.astrophysics.stellar-evolution 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子：
// 烟圈一年一年往外飞，每年从地球看它张开的角，数到多出 1 角秒为止；再一直飞到看不见为止；
// 五群红巨星由年龄二分找出正要离开的那种质量，再看那么重的一团氦缩紧时先烧着还是先给电子托住；
// 天狼星 B 的质量由寿命二分倒着找；它那圈烟在天上多宽，由两条视线的夹角算；
// 参宿四的半径由普朗克曲线下的面积配平光度，凉到几度由二分配平 550 纳米的光，再照每年凉几度一年一年数。
// 单独运行：npx tsx tools/verify/physics.astrophysics.stellar-evolution.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const YEAR = 3.156e7;

/** 照题面的位数取整。 */
function digits(x: number, n: number): number {
  return Number(x.toPrecision(n));
}

/** f 在 [low, high] 上单调增，找 f = 0 的点。 */
function root(f: (x: number) => number, low: number, high: number): number {
  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2;
    if (f(mid) < 0) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}

/** 烧氢的寿命（年），质量以太阳为单位。 */
const life = (m: number): number => 1e10 / (m * m * Math.sqrt(m));

/**
 * 一团纯氦（m 个太阳重）由热撑着慢慢缩紧，中心最热能到多少开。
 * 中心的压强配平引力：P = 0.4·G·M^(2/3)·ρ^(4/3)（指数 1.5 到 3 的多方球，系数在 0.48 到 0.36 之间，取中间的 0.4）；
 * 压强由氦核、电子的热压强加上电子的简并压给，两份电子压强按平方和开方相接。逐个密度解出温度，取最高的。
 */
function hottest(m: number): number {
  const G = 6.6743e-11;
  const kB = 1.380649e-23;
  const mu = 1.6605e-27;
  const kg = m * 1.989e30;
  let top = 0;
  for (let s = 5; s < 11; s += 0.01) {
    const rho = 10 ** s;
    const need = 0.4 * G * kg ** (2 / 3) * rho ** (4 / 3);
    const cold = 1.0036e7 * (rho / 2) ** (5 / 3); // 非相对论的简并压（每个电子配两个核子），ρ 用千克每立方米
    const press = (T: number) => {
      const ions = (rho * kB * T) / (4 * mu);
      const electrons = (rho * kB * T) / (2 * mu);
      return ions + Math.hypot(electrons, cold);
    };
    if (press(0) >= need) continue;
    top = Math.max(top, root((T) => press(T) - need, 0, 1e10));
  }
  return top;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.stellar-evolution',
  notes: {
    p1: '烟圈一年一年往外飞，每年用三角算它在天上的角半径，数到多出 1 角秒，再数到半径 0.5 秒差距。常见错法：把 1 角秒当直径，得 140；把 0.5 秒差距当直径，得 1.2 万年，都分得开。',
    p2: '由年龄倒着找正要离开的质量：100、40、6 亿年各是 1.0、1.4、3.1 个太阳重。刚爬上去时核有多重照一条给模型配的式子（一成到一成半），另算纯氦的一团缩紧时中心最热能到几度：到不了一亿开的先给电子托住，要等壳层把它添到同一个重量（约半个太阳）才点着，于是一样亮；到得了的直接点着，核轻，暗。只有 C 到得了。D 丢的是外壳，E 接气以后是 1.2 个太阳重，都还在界线以下。寿命改用给模型配的式子，C 约 2.5 个太阳重，仍在文献的界线（两个出头）以上，不换边。',
    p3: '由寿命二分倒着找质量；烟圈的宽由两条视线的夹角（余弦定理）算。常见错法：拿 2.3 亿年当 B 烧氢的时间，得 4.5；拿 1.2 亿年，得 5.9，容差 0.05 分得开；把半径当宽，得 0.62；弧度没有换成度，得 0.022。',
    p4: '半径由普朗克曲线下的面积配平光度（不用四次方），再乘出每秒几米；第（2）问二分配平 550 纳米的光；第（3）问一年一年往下凉，数到那个温度。用取整后的 3200、3190 往下算，得 820、840，都该判对。常见错法：把整个光度当成只剩 1/2.8 用四次方，得 2800；拿 760 当差，得 8.0；半径和温度成反比而不是平方反比，得 1.9，都分得开。',
  },

  compute() {
    // ---------- p1 ----------
    const kpc = 1200 * 3.086e16;
    const perYear = 2e4 * YEAR;
    const arcsec = (r: number) => Math.atan2(r, kpc) * 206265;
    const start = 0.05 * 3.086e16; // 1782 年已经有这么大；从多大算起都一样
    let wait = 0;
    while (arcsec(start + (wait + 1) * perYear) - arcsec(start) < 1) wait += 1;
    const before = arcsec(start + wait * perYear) - arcsec(start);
    const after = arcsec(start + (wait + 1) * perYear) - arcsec(start);
    wait += (1 - before) / (after - before);
    check(1782 + wait > 2026 + 30 && 1782 + wait < 2026 + 50, 'p1：到今天还差约四十年');
    let far = 0;
    let years = 0;
    const edge = 0.5 * 3.086e16;
    while (far + perYear < edge) {
      far += perYear;
      years += 1;
    }
    years += (edge - far) / perYear;

    // ---------- p2 ----------
    const leaving = (age: number) => root((m) => age - life(m), 0.3, 30);
    const groups = [leaving(1e10), leaving(4e9), leaving(6e8), leaving(1e10), 0.9 + 0.3];
    agree(groups[2], 3.09, 'p2：六亿年的星团，走到头的约三个太阳重', 0.01);
    // 另用赫尔利等 2000 年给模型配的寿命（百万年，成分照太阳）核一遍
    const model = (m: number) => (1593.89 + 2706.708 * m ** 4 + 146.6131 * m ** 5.5 + m ** 7) / (0.0414196 * m * m + 0.3426349 * m ** 7);
    const byModel = [1e4, 4e3, 6e2].map((age) => root((m) => age - model(m), 0.3, 30));
    check(byModel[0] < 1.8 && byModel[1] < 1.8 && byModel[2] > 2.4, `p2：换成模型的寿命，得 ${byModel.map((m) => m.toPrecision(3))}`);
    // 离开时核有多重：赫尔利等 2000 年给模型配的式子，9.20925e-5·M^5.402216 开四次方
    const core = (m: number) => (9.20925e-5 * m ** 5.402216) ** 0.25;
    const direct = (m: number) => hottest(core(m)) > 1e8;
    check(!direct(1) && !direct(1.4) && direct(3.09), 'p2：只有 C 的核能直接点着氦');
    // 界线落在哪里：文献说两个太阳重出头。这里的球是粗的，落在两个半上下，六亿年那一群离它还远
    const border = root((m) => hottest(core(m)) - 1e8, 0.5, 8);
    check(border > 1.5 && border < 3, `p2：分界约在 ${border.toPrecision(3)}`);

    // ---------- p3 ----------
    const burning = 2.3e8 - 1.2e8;
    const born = root((m) => burning - life(m), 0.5, 50);
    const lost = (100 * (born - 1.02)) / born; // 解答里的 83%
    // 烟圈左右两边各一个点，两条视线的夹角（余弦定理），不用「大小除以距离」
    const ring = 1400 * YEAR * 2e4;
    const sirius = 2.64 * 3.086e16;
    const sight = Math.hypot(ring, sirius);
    const width = (Math.acos((2 * sight * sight - (2 * ring) ** 2) / (2 * sight * sight)) * 180) / Math.PI;
    check(life(2.06) > 2.3e8, 'p3：A 还在烧氢，和年龄不矛盾');
    check(born < 8, 'p3：B 没有重到要炸的地步');

    // ---------- p4 ----------
    const planck = (T: number) => {
      // 每平方米各种波长加起来，只差一个公共的倍数
      let sum = 0;
      for (let x = 0.0005; x < 60; x += 0.001) {
        const nu = x * 4000; // 以开为单位的频率
        if (nu / T < 700) sum += nu ** 3 / Math.expm1(nu / T);
      }
      return sum;
    };
    const once = 760 * Math.sqrt(planck(3650) / planck(4800));
    const speed = ((760 - once) * 6.957e8) / (2100 * YEAR);
    const green = (T: number) => 1 / Math.expm1(26160 / T);
    const cooled = root((T) => green(T) - green(3650) / 2.8, 1000, 3650);
    // 一年一年往下凉，数到那么凉为止
    const step = (4800 - 3650) / 2100;
    let cooling = 0;
    while (3650 - (cooling + 1) * step > cooled) cooling += 1;
    cooling += (3650 - cooling * step - cooled) / step;
    // 题面的 b：hc/(λk)
    agree((6.62607015e-34 * 2.99792458e8) / (550e-9 * 1.380649e-23), 26160, 'p4：题面的 b', 1e-3);

    check(digits(wait, 2) === 280 && digits(years / 1e4, 2) === 2.4, 'p1：取整');
    check(digits(born, 2) === 6.1 && digits(lost, 2) === 83 && digits(width, 2) === 1.2, 'p3：取整');
    check(digits(speed, 2) === 3.4 && digits(cooled, 2) === 3200 && digits(cooling, 2) === 840, 'p4：取整');

    return {
      p1: { type: 'tuple', value: [wait, years / 1e4] },
      p2: { type: 'choice', value: chosen(groups.map(direct)) },
      p3: { type: 'tuple', value: [born, width] },
      p4: { type: 'tuple', value: [speed, cooled, cooling] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
