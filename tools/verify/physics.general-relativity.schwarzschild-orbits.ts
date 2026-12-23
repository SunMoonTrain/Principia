// 独立验算 physics.general-relativity.schwarzschild-orbits 的 p1–p4（简单题、中等题）。
// 不套讲解里的有效势、圆轨道公式、最内稳定圆轨道：只给度规，Γ 由度规的数值差分来，
// 圆轨道由「Γ^r 作用在速度上等于零」二分求，稳不稳由真的推一下、把测地线积出来看。
// 长度以 GM/c² 为单位，c = 1。
// 单独运行：npx tsx tools/verify/physics.general-relativity.schwarzschild-orbits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 赤道面里的度规对角分量，坐标 (t, r, φ)，中心质量是 m */
const metric = (r: number, m = 1): number[] => [1 - (2 * m) / r, -1 / (1 - (2 * m) / r), -(r * r)];

/** 三个分量对 r 的导数，五点差商 */
function slope(r: number, m = 1): number[] {
  const h = 1e-3 * r;
  const [a, b, c, d] = [metric(r + h, m), metric(r - h, m), metric(r + 2 * h, m), metric(r - 2 * h, m)];
  return a.map((_, i) => (8 * (a[i] - b[i]) - c[i] + d[i]) / (12 * h));
}

/** 四维加速度里 −Γ 的部分：y = [r, u^r, u^t, u^φ, φ, t] 对固有时的变化率 */
function rate(y: number[], m = 1): number[] {
  const [r, ur, ut, up] = y;
  const g = metric(r, m);
  const d = slope(r, m);
  const ar = (d[0] * ut * ut - d[1] * ur * ur + d[2] * up * up) / (2 * g[1]);
  return [ur, ar, (-d[0] * ur * ut) / g[0], (-d[2] * ur * up) / g[2], up, ut];
}

function step(y: number[], h: number): number[] {
  const add = (k: number[], e: number) => y.map((v, i) => v + e * k[i]);
  const k1 = rate(y);
  const k2 = rate(add(k1, h / 2));
  const k3 = rate(add(k2, h / 2));
  const k4 = rate(add(k3, h));
  return y.map((v, i) => v + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6);
}

/** 横着抛出、当地速率是 v 时，径向的坐标加速度 */
function lift(r: number, v: number, m = 1): number {
  const gam = 1 / Math.sqrt(1 - v * v);
  return rate([r, 0, gam / Math.sqrt(metric(r, m)[0]), (gam * v) / r, 0, 0], m)[1];
}

/** r 处圆轨道的起始状态；没有就返回 null */
function circle(r: number, m = 1): number[] | null {
  if (lift(r, 1 - 1e-9, m) <= 0) return null;
  const v = bisect((x) => lift(r, x, m), 0, 1 - 1e-9);
  const gam = 1 / Math.sqrt(1 - v * v);
  return [r, 0, gam / Math.sqrt(metric(r, m)[0]), (gam * v) / r, 0, 0];
}

/** 从 (r, u^r) 出发、角动量 l：归一化定 u^t */
function start(r: number, ur: number, l: number): number[] {
  const g = metric(r);
  const up = l / (r * r);
  return [r, ur, Math.sqrt((1 - g[1] * ur * ur - g[2] * up * up) / g[0]), up, 0, 0];
}

/** 圆轨道上推一下以后，走 T 这么久，r 离开原处最远多少（到 2.2 就算掉进去） */
function wander(r: number, kick: number, T: number): number {
  const c = circle(r);
  if (!c) throw new Error('没有圆轨道');
  let y = start(r, kick, r * r * c[3]);
  let far = 0;
  for (let s = 0; s < T; ) {
    const h = 0.02 * y[0];
    y = step(y, h);
    s += h;
    far = Math.max(far, Math.abs(y[0] - r));
    if (y[0] < 2.2) return Infinity;
  }
  return far;
}

/** 最内稳定圆轨道：定住角动量，看 r 稍变时径向加速度的正负。先定出变号的地方。 */
function edge(): number {
  const spring = (r: number) => {
    const l = r * r * circle(r)![3];
    const diff = (e: number) => rate(start(r + e, 0, l))[1] - rate(start(r - e, 0, l))[1];
    return 8 * diff(4e-3 * r) - diff(8e-3 * r);
  };
  return bisect(spring, 4, 10);
}

/** 圆轨道上 dt/dτ 和 dφ/dt */
const clock = (r: number, m = 1) => {
  const y = circle(r, m)!;
  return { slow: y[2], turn: y[3] / y[2] };
};

/** p3：从 r = 8 的圆轨道往里推，掉不掉进去 */
function falls(kick: number): boolean {
  const l = 64 * circle(8)![3];
  let y = start(8, -kick, l);
  for (let n = 0; n < 200000; n++) {
    y = step(y, 0.01 * y[0]);
    if (y[0] < 2.2) return true;
    if (y[1] > 0) return false;
  }
  throw new Error('没有定局');
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.schwarzschild-orbits',
  notes: {
    p1: '圆轨道的 dt/dτ 随 r 减小而变大，稳定的只到变号的地方；界就是那里的值。另核它在界外单调。',
    p2:
      'A 在 r = 2.5 处让当地速率从 0 扫到 0.999999，径向加速度始终朝里。B 在 r = 5 往外推 1e-4 c，积测地线，离开原处的距离是推力该有的几百倍；r = 10 处同样推，只来回摆一点。' +
      'C 每千克的角动量在 r = 12、8、6、5、4 处比较，过了 6 又变大。D r = 1000 处推一下，只小幅来回。E 质量加倍，最内稳定圆轨道的周期也加倍。',
    p3: '定住角动量，从 r = 8 往里推，积测地线，对推的速率二分。',
    p4: '最内稳定圆轨道的 dφ/dt 给出 GM/c³ 乘角速度，再由 450 赫兹定质量。',
  },
  compute() {
    const r0 = edge();
    check(Math.abs(r0 - 6) < 1e-3, `变号的地方 ${r0}`);

    // p1
    const p1 = clock(r0).slow;
    check([6.5, 7, 10, 50, 1000].every((r, i, a) => clock(r).slow < (i ? clock(a[i - 1]).slow : p1)), 'p1 界外单调');

    // p2
    let optA = false;
    for (let i = 0; i <= 2000; i++) if (lift(2.5, 0.999999 * (i / 2000)) >= 0) optA = true;
    const optB = wander(5, 1e-4, 400) > 0.5 && wander(10, 1e-4, 4000) < 0.02;
    const l = [12, 8, 6, 5, 4].map((r) => r * r * circle(r)![3]);
    const optC = l.every((v, i) => i === 0 || v < l[i - 1]);
    const optD = wander(1000, 1e-5, 6e5) < 1;
    const optE = 1 / clock(2 * r0, 2).turn < 1 / clock(r0).turn;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const p3 = bisect((k) => (falls(k) ? 1 : -1), 0.01, 0.3);

    // p4：频率 = turn · c /(2π · GM/c²)
    const p4 = (clock(r0).turn * 2.998e8) / (2 * Math.PI * 450 * 1477);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
