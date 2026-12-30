// 独立验算 physics.continuum-mechanics.water-waves 的 p1–p4（简单题、中等题）。
// 波的快慢不套讲解的色散关系：给定水面的形状，水按最省动能的办法流，
// 数值积分出一个波长里的动能、势能（重力和水面的能量），由两份能量相等定出角频率。
// p2 直接叠出一群波，在照片上数浪头，在浮标那里数起伏；p3 二分船身的位置；p4 逐米累加走时，第一问再二分水深。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.water-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const rho = 1000;
const gamma = 0.073;

/**
 * 波长 lambda、水深 h 的行波，角频率由「平均动能等于平均势能」定。
 * 流的形状由不可压缩和无旋逐层推：竖直流速在水底为零、在水面为 1，沿深度用差分解 w'' = k²w。
 */
function omega(lambda: number, h: number, sigma: number): number {
  const k = (2 * Math.PI) / lambda;
  const depth = Math.min(h, 3 * lambda); // 三个波长以下的水几乎不动
  const n = 4000;
  const dz = depth / n;
  // 从水底往上推（四阶龙格-库塔），s = w'/k，水平流速的幅度就是 s
  const w = [0];
  const s = [1e-6];
  for (let i = 0; i < n; i++) {
    const f = (a: number, b: number): [number, number] => [k * b, k * a];
    const [a1, b1] = f(w[i], s[i]);
    const [a2, b2] = f(w[i] + (dz / 2) * a1, s[i] + (dz / 2) * b1);
    const [a3, b3] = f(w[i] + (dz / 2) * a2, s[i] + (dz / 2) * b2);
    const [a4, b4] = f(w[i] + dz * a3, s[i] + dz * b3);
    w.push(w[i] + (dz / 6) * (a1 + 2 * a2 + 2 * a3 + a4));
    s.push(s[i] + (dz / 6) * (b1 + 2 * b2 + 2 * b3 + b4));
  }
  // 水面竖直流速的幅度取 1 时，每平方米的平均动能
  let kinetic = 0;
  const at = (j: number): number => (w[j] ** 2 + s[j] ** 2) / w[n] ** 2;
  for (let i = 0; i < n; i += 2) kinetic += (0.25 * rho * (at(i) + 4 * at(i + 1) + at(i + 2)) * dz) / 3; // 辛普森法
  // 振幅 a 的水面，每平方米的平均势能，除以 a²
  const a = 1e-5 * lambda;
  const weight = integrate((x) => 0.5 * rho * g * (a * Math.cos(k * x)) ** 2, 0, lambda) / lambda;
  const skin = (sigma * integrate((x) => Math.expm1(0.5 * Math.log1p((a * k * Math.sin(k * x)) ** 2)), 0, lambda)) / lambda;
  return Math.sqrt((weight + skin) / a ** 2 / kinetic);
}

const speed = (lambda: number, h: number, sigma: number): number => (omega(lambda, h, sigma) * lambda) / (2 * Math.PI);

/** 照题面的位数取整。 */
const sig = (x: number, n: number): number => Number(x.toPrecision(n));

/**
 * 叠出一群浪，照片上正好 crests 个浪头高过最高处的一成，返回浮标上下几次（同样只数高过一成的）。
 * 各列波的 ω 由 law 给，单位任意；群里主要的波数取 1。
 */
function bobs(law: (k: number) => number, crests: number): number {
  const parts = 401;
  const build = (width: number): ((x: number, t: number) => number) => {
    const ks = Array.from({ length: parts }, (_, i) => 1 + ((i - 200) / 200) * 4 * width);
    const amp = ks.map((k) => Math.exp(-((k - 1) ** 2) / (2 * width ** 2)));
    const total = amp.reduce((p, q) => p + q, 0);
    const om = ks.map(law);
    return (x, t) => ks.reduce((sum, k, i) => sum + amp[i] * Math.sin(k * x - om[i] * t), 0) / total;
  };
  const count = (f: (u: number) => number, reach: number): number => {
    let c = 0;
    const d = 0.1;
    for (let u = -reach; u < reach; u += d) {
      const mid = f(u);
      if (mid > 0.1 && mid >= f(u - d) && mid > f(u + d)) c++;
    }
    return c;
  };
  for (let width = 0.04; width < 0.4; width *= 1.03) {
    const wave = build(width);
    const seen = count((x) => wave(x, 0), 90);
    if (seen === crests) return count((t) => wave(0, t), 180 / law(1));
  }
  throw new Error('凑不出这一群');
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.water-waves',
  notes: {
    p1: '容差 0.02：照 1.7 厘米取整算得 0.80 也判对。角频率由动能、势能相等定，势能里水面的一份照「多拉出来的面积乘 γ」数值积分。后面的波 3.6 厘米，每秒 0.262 米；在短的一边二分出同样快的一种，0.817 厘米，两位有效数字 0.82。',
    p2: '叠 401 列波成一群，照片上正好 8 个浪头，再在一处数上下几次。深水 17（八个是照片数的两倍，多出的一次是群走过时略散开），浅水 8，三四毫米的细纹 6。次数差一以内当作一样。选项 C 换长一倍的波：深水没有自己的尺度，次数不变。',
    p3: '（1）浪高七倍的波长，由能量法的角频率得周期 12.35 秒。（2）波长 341.6 米，二分船头搭在水面上的水平位置，倾角 11°50′，浪高 32.0 米。',
    p4: '（1）二分水深，使逐米累加的走时正好 73 分钟，110.3 米。（2）两段逐米累加走时，78.0 分钟。国际保护委员会的表是全长 72.3 公里、西段 23.3 公里；照表上的数算是 111.2 米、78.5 分钟，容差 1 都收得进。',
  },
  compute() {
    // ---------- p1 ----------
    const rear = speed(0.036, 1, gamma);
    const front = bisect((l) => speed(l, 1, gamma) - rear, 0.003, 0.015);
    agree(rear ** 2, (g * 0.036) / (2 * Math.PI) + (gamma * 2 * Math.PI) / (rho * 0.036), 'p1 和色散关系一致', 1e-4);
    check(sig(front * 100, 2) === 0.82, 'p1 照题面取两位');
    check(Math.abs(1.7 ** 2 / 3.6 - front * 100) < 0.02, 'p1 照 1.7 厘米取整算也判对');

    // ---------- p2 ----------
    const deep = bobs((k) => Math.sqrt(k), 8);
    const longer = bobs((k) => Math.sqrt(k / 2), 8); // 波长两倍，量长度的尺子也放大一倍
    const ripple = bobs((k) => Math.sqrt(k * (1 + 24 * k * k)), 8); // 3.5 毫米：γk²/ρg ≈ 24
    const tsunami = bobs((k) => k, 8);
    agree(24, (gamma * ((2 * Math.PI) / 0.0035) ** 2) / (rho * g), 'p2 细纹的比值', 0.02);
    const near = (a: number, b: number): boolean => Math.abs(a - b) <= 1;
    const p2 = chosen([
      near(deep, 8), // A
      near(deep, 16), // B
      near(longer, 2 * deep), // C
      near(ripple, deep), // D
      near(tsunami, 8), // E
    ]);
    check(deep >= 15 && deep <= 17 && ripple >= 5 && ripple <= 6 && tsunami === 8, 'p2 解答里的次数');
    check(longer === deep, 'p2 波长加倍次数不变');

    // ---------- p3 ----------
    const period = (l: number): number => (2 * Math.PI) / omega(l, 4000, 0);
    const least = period(7 * 34);
    const lambda = bisect((l) => period(l) - 14.8, 100, 600);
    const ship = 146;
    const tilt = ((11 + 50 / 60) * Math.PI) / 180;
    // 浪高 H、船尾在谷底：船头的水平位置由「船长 146」二分，再由倾角二分 H
    const bowX = (H: number): number =>
      bisect((x) => Math.hypot(x, (H / 2) * (1 - Math.cos((2 * Math.PI * x) / lambda))) - ship, 10, lambda / 2);
    const lift = (H: number): number => {
      const x = bowX(H);
      return Math.atan2((H / 2) * (1 - Math.cos((2 * Math.PI * x) / lambda)), x);
    };
    const height = bisect((H) => lift(H) - tilt, 5, 60);
    check(bowX(height) < lambda / 2, 'p3 船头还没有到峰顶');
    check(sig(least, 3) === 12.4 && sig(height, 2) === 32, 'p3 照题面的位数');

    // ---------- p4 ----------
    const march = (depth: (x: number) => number, length = 72000): number => {
      let t = 0;
      for (let x = 0.5; x < length; x++) t += 1 / Math.sqrt(g * depth(x));
      return (2 * t) / 60;
    };
    const deepAs = (length: number): number => bisect((h) => march(() => h, length) - 73, 50, 300);
    const flat = deepAs(72000);
    const two = march((x) => (x < 23000 ? 41 : 172));
    check(Math.round(flat) === 110 && Math.round(two) === 78, 'p4 照题面取整');
    const twoTable = march((x) => (x < 23300 ? 41 : 172), 72300);
    check(Math.abs(deepAs(72300) - flat) < 1 && Math.abs(twoTable - two) < 1, 'p4 照原表的长度也判对');
    check(Math.round(march(() => 153)) === 62, 'p4 用平均深度算，一趟 62 分钟');

    return {
      p1: { type: 'number', value: front * 100 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [least, height] },
      p4: { type: 'tuple', value: [flat, two] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
