// 独立验算 physics.continuum-mechanics.frozen-flux 的 p1–p4（简单题、中等题）。
// 不引讲解的公式：皮带真的画成一条闭合的折线，照题面翻、叠，数它朝同一头穿过合成那一股的截面几次；
// 彗尾：一根根磁场线画成一串气体小块，让风带着走，中间的慢、两边的快，再沿飞船的路把磁场从小块的间隔里读出来；
// 地核：不用讲解给的时间，从磁场散开的方程自己找最慢的那一种，另让一个真的分布一步步散，看它最后按多快变弱；
// 磁层的边：磁场的推力用「把一片磁场压薄一点要做多少功」和「壳上电流受的力」两种办法算，边用逐步逼近找。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.frozen-flux.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];

const MU0 = 4e-7 * Math.PI;

/** 拉长一倍以后的皮带：两个半径 1 的小圈在原点相接。crossed 为真是 8 字，为假是从中间捏拢。箭头顺着点的次序。 */
function belt(crossed: boolean): Vec[] {
  const n = 720;
  const right = Array.from({ length: n }, (_, i): Vec => {
    const t = Math.PI + (2 * Math.PI * (i + 0.5)) / n;
    return [1 + Math.cos(t), Math.sin(t), 0];
  });
  const left = Array.from({ length: n }, (_, i): Vec => {
    // 从原点出发走左边的圈：8 字是笔直穿过去，走成顺时针；捏拢的是在原点折回，仍旧逆时针
    const t = ((crossed ? -1 : 1) * (2 * Math.PI * (i + 0.5))) / n;
    return [-1 + Math.cos(t), Math.sin(t), 0];
  });
  return [...right, ...left];
}

/** 左边的小圈绕两圈相接处的直线翻过来，叠到右边的上头；数朝同一头穿过合成那一股某个截面的净次数。 */
function strandsAfterFold(crossed: boolean): number {
  const folded = belt(crossed).map(([x, y, z]): Vec => (x < 0 ? [-x, y, 0.05 - z] : [x, y, z]));
  // 截面取半平面 y = 0、x > 1（圈的最外边），朝 +y 穿过算 +1
  const count = (level: number): number => {
    let net = 0;
    for (let i = 0; i < folded.length; i++) {
      const a = folded[i];
      const b = folded[(i + 1) % folded.length];
      if (a[0] < 1.05 || b[0] < 1.05) continue;
      if (a[1] < level && b[1] >= level) net++;
      if (a[1] >= level && b[1] < level) net--;
    }
    return net;
  };
  check(count(0) === count(0.4) && count(0) === count(-0.4), '皮带：换个截面数出来一样');
  return count(0);
}

function zeldovich(): number[] {
  // 长 1、粗 1 的一圈。拉长一倍、体积不变，截面减半；两股并起来又是长 1、粗 1
  const flux = strandsAfterFold(true);
  check(flux === 2, '皮带：8 字叠起来两股同向');
  let field = 1e-24;
  let rounds = 0;
  let years = 0;
  while (field < 5e-10) {
    field = (field * 1 * flux) / 1;
    rounds++;
    years += 2.5;
  }
  check(field / 2 < 0.6 * 5e-10, '皮带：少做一遍离 5e-10 还差得远');
  check(rounds === Math.ceil(Math.log2(5e-10 / 1e-24)), '皮带：取对数算的遍数一样');
  check(years < 138, '皮带：来得及');
  return [rounds, years, Math.abs(strandsAfterFold(false))];
}

/** 彗尾。x 顺风，y 是远处磁场的方向，彗星在原点。返回说得通的选项。 */
function comet(): number[] {
  // 三种慢下来的样子都试：慢的一条有宽有窄，边有陡有缓
  const runs = [
    { slow: 0.05, half: 1, power: 2 },
    { slow: 0.15, half: 2, power: 4 },
    { slow: 0.02, half: 0.6, power: 2 },
  ];
  const seen = runs.map(({ slow, half, power }) => {
    const m = 4001;
    const wide = 8;
    const ys = Array.from({ length: m }, (_, i) => -wide + (2 * wide * i) / (m - 1));
    // 气体掺重以后（x > -2）中间慢、两边快；侧着绕开的一点略去。同一根线上的小块在 x = -20 处同时出发
    const speed = (x: number, y: number): number => {
      const loaded = 1 / (1 + Math.exp(-(x + 2) * 3));
      return 1 - loaded * (1 - slow) * Math.exp(-Math.pow(Math.abs(y) / half, power));
    };
    // 飞船在 x = 6 处沿 y 走。每个小块什么时候走到 x = 6：到得越晚，那一刻线在那里拖得越靠后
    const arrive = ys.map((y) => {
      let t = 0;
      const h = 0.02;
      for (let x = -20 + h / 2; x < 6; x += h) t += h / speed(x, y);
      return t;
    });
    // 同一时刻经过 x = 6 的线，在那里的斜率 dx/dy = -(速度)(d 到达时刻/dy)。跨风的那一份磁通量：每秒过来的线数处处一样，By = 1/速度
    const out: { y: number; along: number; across: number }[] = [];
    for (let i = 1; i + 1 < m; i++) {
      const u = speed(6, ys[i]);
      const slope = (-u * (arrive[i + 1] - arrive[i - 1])) / (ys[i + 1] - ys[i - 1]);
      const across = 1 / u;
      out.push({ y: ys[i], along: across * slope, across });
    }
    return { out, half };
  });
  const verdicts = seen.map(({ out, half }) => {
    const lobes = out.filter((p) => Math.abs(p.y) > 0.4 * half && Math.abs(p.y) < 1.3 * half);
    const [low, high] = [lobes.filter((p) => p.y < 0), lobes.filter((p) => p.y > 0)];
    const alongTail = lobes.filter((p) => Math.abs(p.along) > p.across).length / lobes.length;
    const strongest = Math.max(...lobes.map((p) => Math.abs(p.along)));
    const mid = out.reduce((a, b) => (Math.abs(b.y) < Math.abs(a.y) ? b : a));
    const flips = low.every((p) => p.along * low[0].along > 0) && high.every((p) => p.along * low[0].along < 0);
    const ok: number[] = [];
    if (alongTail < 0.1 && out.every((p) => p.across > 0)) ok.push(1);
    if (alongTail > 0.9 && !flips) ok.push(2);
    if (alongTail > 0.9 && flips && Math.abs(mid.along) < 0.01 * strongest && mid.across < strongest) ok.push(3);
    if (alongTail < 0.1 && out.some((p) => p.across < 0)) ok.push(4);
    if (strongest < 0.1) ok.push(5);
    return ok;
  });
  check(verdicts.every((v) => v.join() === verdicts[0].join()), '彗尾：三种慢法得出同一个选项');
  return verdicts[0];
}

/** 不动的导体球里，偶极那一种磁场的径向分布 P(r)：P'' + 2P'/r − 2P/r² = −k²P，外面接 1/r²。求最小的 kR。 */
function slowestMode(): number {
  const miss = (k: number): number => {
    const n = 2000;
    const h = 1 / n;
    let r = 1e-4;
    let p = r;
    let q = 1;
    const f = (x: number, a: number, b: number): number => (-2 * b) / x + (2 * a) / (x * x) - k * k * a;
    for (; r < 1 - 1e-9; ) {
      const s = Math.min(h, 1 - r);
      const [a1, b1] = [q, f(r, p, q)];
      const [a2, b2] = [q + (s * b1) / 2, f(r + s / 2, p + (s * a1) / 2, q + (s * b1) / 2)];
      const [a3, b3] = [q + (s * b2) / 2, f(r + s / 2, p + (s * a2) / 2, q + (s * b2) / 2)];
      const [a4, b4] = [q + s * b3, f(r + s, p + s * a3, q + s * b3)];
      p += (s * (a1 + 2 * a2 + 2 * a3 + a4)) / 6;
      q += (s * (b1 + 2 * b2 + 2 * b3 + b4)) / 6;
      r += s;
    }
    return q + 2 * p;
  };
  return rootsOf(miss, 0.5, 5, 60)[0];
}

/** 同一件事另算一遍：随便给个分布，让它一步步散，最后每个扩散时间弱多少。 */
function spreadRate(): number {
  const n = 60;
  const h = 1 / n;
  const dt = 0.2 * h * h;
  let p = Array.from({ length: n + 1 }, (_, i) => i * h * (1.5 - i * h));
  let last = p[n];
  let rate = 0;
  for (let s = 1; s * dt <= 0.8; s++) {
    const next = p.slice();
    for (let i = 1; i <= n; i++) {
      const r = i * h;
      const right = i < n ? p[i + 1] : p[n - 1] - 2 * h * 2 * p[n];
      next[i] = p[i] + dt * ((right - 2 * p[i] + p[i - 1]) / (h * h) + (right - p[i - 1]) / (h * r) - (2 * p[i]) / (r * r));
    }
    p = next;
    if (s % 200 === 0) {
      rate = Math.log(last / p[n]) / (200 * dt);
      last = p[n];
    }
  }
  return rate;
}

function core(): number[] {
  const mode = slowestMode();
  agree(mode, Math.PI, '地核：最慢一种的 kR', 1e-4);
  const measured = spreadRate();
  check(Math.abs(measured / (mode * mode) - 1) < 0.01, '地核：一步步散，最后也按这个快慢');

  // 往回推：不取对数，一年一年往回乘，每年的倍数由「1400 年正好减半」二分出来
  const grown = (perYear: number, years: number): number => {
    let b = 1;
    for (let i = 0; i < years; i++) b *= perYear;
    return b;
  };
  const perYear = rootsOf((g) => grown(g, 1400) - 2, 1.0001, 1.001, 50)[0];
  const back = grown(perYear, 10000);

  // 电导率：试一个值，看 1400 年后剩多少，找正好剩一半的那个。最慢一种的快慢用上面打靶得的
  const left = (sigma: number, radius: number): number => Math.exp((-(mode ** 2) * 1400 * 3.156e7) / (MU0 * sigma * radius ** 2));
  const sigma = rootsOf((s) => left(s, 3.48e6) - 0.5, 1e3, 1e6, 4000)[0];
  check(Math.abs((Math.LN2 * MU0 * sigma * 3.48e6 ** 2) / measured / (1400 * 3.156e7) - 1) < 0.01, '地核：用一步步散出来的快慢倒推，电导率一样');
  check(1e6 / sigma > 20 && 1e6 / sigma < 30, '地核：实际的电导率是它的二十几倍');

  // 三句话逐条试，别的两句当真，看要把这一句改多少才说得通
  const bad: number[] = [];
  // 1：1835 年到 1965 年他用的数据，头 8.558，尾 8.013
  if (Math.abs(grown(1 / perYear, 130) / (8.013 / 8.558) - 1) > 0.02) bad.push(1);
  // 2：电导率取实际的，不动的铁水 1400 年后剩下的远不止一半
  if (left(1e6, 3.48e6) > 0.9) bad.push(2);
  // 3：要靠改半径凑成一半，半径得小到不足五分之一，地震波量到的差不了这么多；所以错的不会是它
  const fake = rootsOf((r) => left(1e6, r) - 0.5, 1e5, 3.48e6, 400)[0];
  if (Math.abs(fake / 3.48e6 - 1) < 0.05) bad.push(3);
  check(bad.join() === '2', '地核：站不住的只有第 2 句');
  check(grown(perYear, 2000) > 1.8 * 1.4, '地核：照他的说法，两千年前也比陶器记下的强得多');
  return [back, sigma / 1e4, bad[0]];
}

/** 磁层的边（以地球半径计）。 */
function magnetopause(): number[] {
  // 每平方米受的推力，两种算法
  const byWork = (b: number): number => {
    const energy = (thick: number): number => ((b / thick) ** 2 / (2 * MU0)) * thick;
    return (energy(1 - 1e-5) - energy(1 + 1e-5)) / 2e-5;
  };
  const byCurrent = (b: number): number => {
    // 壳切成一千层，磁场从 b 一层层降到零，每层的电流乘当地的磁场
    let f = 0;
    for (let i = 0; i < 1000; i++) f += (b / 1000 / MU0) * (b * (1 - (i + 0.5) / 1000));
    return f;
  };
  agree(byWork(1e-7), byCurrent(1e-7), '磁层：两种推力一致', 1e-6);
  const edgeField = (x: number): number => (2 * 3.1e-5) / x ** 3;
  // 每秒撞到一平方米上的质子，各交出自己的全部动量
  const wind = (perCc: number, v: number): number => perCc * 1e6 * v * (1.67e-27 * v);
  const edge = rootsOf((x) => Math.log(byWork(edgeField(x)) / wind(5, 4e5)), 1, 60, 200)[0];
  // 要把边压到 x，风压得是平常的几倍：把每立方厘米的质子数一直加上去，看加到几倍
  const times = (x: number): number =>
    Math.exp(rootsOf((s) => Math.log(byCurrent(edgeField(x)) / wind(5 * Math.exp(s), 4e5)), -5, 20, 400)[0]);
  agree(times(6.6), (edge / 6.6) ** 6, '磁层：和六次方对得上', 1e-4);
  // 解答里的旁证：风速每秒 700 公里，每立方厘米 23 个质子
  check(Math.abs(wind(23, 7e5) / wind(5, 4e5) / times(6.6) - 1) < 0.03, '磁层：23 个质子、700 公里合 14 倍');
  // 常见的错：忘了边上的 2 倍，两问都该落在容差外
  const forgot = rootsOf((x) => Math.log(byWork(edgeField(x) / 2) / wind(5, 4e5)), 1, 60, 200)[0];
  check(Math.abs(forgot / edge - 1) > 0.15, '磁层：忘了 2 倍会被判错');
  return [edge, times(6.6), times(1) / 1e6];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.frozen-flux',
  notes: {
    p1: '皮带画成 1440 点的闭合折线，照题面翻、叠，数同向穿过截面的净次数；再一遍遍乘，另取对数核遍数',
    p2: '一根根磁场线画成气体小块，中间慢、两边快，从到达的先后读出磁场的方向；三种慢法各试一遍',
    p3: '一年一年往回乘；从散开的方程打靶求最慢一种，另把一个分布一步步散到底，电导率由「正好剩一半」求根；三句话逐句试',
    p4: '推力用压薄一片磁场做的功、壳上电流受的力各算一遍，边和风压的倍数用求根找',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: zeldovich() },
      p2: { type: 'choice', value: comet() },
      p3: { type: 'tuple', value: core() },
      p4: { type: 'tuple', value: magnetopause() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
