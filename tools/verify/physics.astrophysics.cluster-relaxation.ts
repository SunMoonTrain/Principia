// 独立验算 physics.astrophysics.cluster-relaxation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.cluster-relaxation.ts
// 不套讲解的式子：两个圆面撞上的对数由随机撒点数出来，再按面积换到题面的数；两只箱子一步步走；
// 漏光的时间由能量守恒逐步推出半径、来回时间再积分；引力把路拉弯的那一份由两颗星的双曲轨道积分得到。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const G = 6.674e-11;
const R_SUN = 6.957e8;
const YEAR = 3.156e7;
const PC = 3.086e16;

/** 可重复的随机数（mulberry32）。 */
function random(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 两个单位圆面各撒 n 颗半径 r 的星，正面叠过去，数球心横向相距不到 2r 的有几对（重复 times 次取平均）。 */
function throwDiscs(n: number, r: number, times: number): number {
  const rnd = random(20250607);
  const disc = (): number[][] =>
    Array.from({ length: n }, () => {
      const [s, a] = [Math.sqrt(rnd()), 2 * Math.PI * rnd()];
      return [s * Math.cos(a), s * Math.sin(a)];
    });
  let hits = 0;
  for (let k = 0; k < times; k++) {
    const [one, two] = [disc(), disc()];
    for (const p of one) for (const q of two) if ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < 4 * r * r) hits++;
  }
  return hits / times;
}

/**
 * 一个原子照直穿过一层随机撒着原子的气，数中心线扫到几个靶子，重复 times 次取平均。
 * 靶子是截面积 area 的小圆，气每单位体积 n 个，厚 depth；只在一根比靶子宽的方管里撒。
 */
function throughGas(n: number, depth: number, area: number, times: number): number {
  const rnd = random(19510413);
  const side = 4 * Math.sqrt(area);
  const count = Math.round(n * side * side * depth);
  let hits = 0;
  for (let k = 0; k < times; k++)
    for (let i = 0; i < count; i++) {
      const [x, y] = [(rnd() - 0.5) * side, (rnd() - 0.5) * side];
      if (Math.PI * (x * x + y * y) < area) hits++;
    }
  return hits / times;
}

type Fate = 'level' | 'colder' | 'hotter';

/**
 * 里外两只箱子原来都在 1 度，里面忽然得到一份能量；热按温度差从热往冷流。
 * 返回里面第一下变冷还是变热、最后的结局，以及里外是不是越差越远。
 */
function boxes(inner: number, outer: number, gift: number): { first: number; fate: Fate } {
  let hot = 1 + gift / inner;
  let out = 1;
  const first = Math.sign(hot - 1);
  for (let i = 0; i < 400000; i++) {
    const flow = (hot - out) * 1e-3;
    hot -= flow / inner;
    out += flow / outer;
    if (Math.abs(hot - out) < 1e-9) return { first, fate: 'level' };
    if (Math.abs(hot - out) > 0.5) return { first, fate: hot < out ? 'colder' : 'hotter' };
  }
  return { first, fate: 'level' };
}

/**
 * 星数从 1 漏到 left（以起初的星数、大小、弛豫时间为单位）：能量不变，维里平衡给出大小；
 * 弛豫时间按「星数 × 来回一趟的时间」算。返回这时的弛豫时间和用掉的时间。
 */
function leak(left: number, steps: number): { relax: number; time: number } {
  const state = (n: number): number => {
    // −E = n²/(4 size) 不变；v² = n/size；一趟 size/v
    const size = n * n;
    const speed = Math.sqrt(n / size);
    return n * (size / speed);
  };
  // dt = −dn·relax/(0.01 n)，辛普森求和
  const h = (1 - left) / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const n = left + i * h;
    const w = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
    sum += n === 0 ? 0 : (w * state(n)) / (0.01 * n);
  }
  return { relax: left === 0 ? 0 : state(left), time: (sum * h) / 3 };
}

/**
 * 两颗一样的星（质量 mass、半径 r）从很远处以相对速度 v 飞来，横向错开 b，积分相对轨道，返回最近的距离。
 * 相对加速度是 2G·mass/d²。
 */
function closest(mass: number, v: number, b: number, r: number): number {
  const mu = 2 * G * mass;
  // 换单位：长度 2r，速度 v
  const k = mu / (2 * r * v * v);
  const far = 200 * Math.max(k, 1) + 20 * (b / (2 * r));
  // 由远处的能量补上走到 far 之前已经加的速
  let [x, y] = [-far, b / (2 * r)];
  const d0 = Math.hypot(x, y);
  // 角动量、能量取无穷远处的值，在 (x, y) 处定出速度（径向向里）
  const L = b / (2 * r);
  const speed2 = 1 + (2 * k) / d0;
  const vt = L / d0;
  const vr = -Math.sqrt(speed2 - vt * vt);
  const [ux, uy] = [x / d0, y / d0];
  // x 为负、朝 +x 走时，角动量取负号方向
  let [vx, vy] = [vr * ux + vt * uy, vr * uy - vt * ux];
  let best = d0;
  for (;;) {
    const d = Math.hypot(x, y);
    if (d > best && x * vx + y * vy > 0) return best * 2 * r;
    best = Math.min(best, d);
    const dt = 1e-3 * Math.min(d / Math.hypot(vx, vy), Math.sqrt(d ** 3 / k));
    const a = (px: number, py: number): number[] => {
      const q = Math.hypot(px, py) ** 3;
      return [(-k * px) / q, (-k * py) / q];
    };
    const [ax, ay] = a(x, y);
    const [hx, hy] = [vx + (ax * dt) / 2, vy + (ay * dt) / 2];
    x += hx * dt;
    y += hy * dt;
    const [bx, by] = a(x, y);
    vx = hx + (bx * dt) / 2;
    vy = hy + (by * dt) / 2;
  }
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.cluster-relaxation',
  notes: {
    p1: '两个单位圆面各撒 300 颗半径 0.002 的星，正面叠过去数撞上的对数，600 次平均；和「对数 × 两星面积比」相符以后，按同一比例换到题面的数。原子穿过气层：在薄一万倍的气里随机撒原子数中了几个靶子，再按厚度换回去。',
    p2: '两只箱子一步步走，里面热容取 −1、−3，外面取 1.2、2、10 倍；送的能量取三种大小。另外拿外面热容小于里面的一组作对照（会停下来），确认「大过」这个条件用得上。',
    p3: '起初的能量不变、维里平衡定大小，弛豫时间按星数乘来回一趟算，用掉的时间辛普森求和；步数加倍，结果不变。再用小步直接走一遍连续漏的方程，相符。',
    p4: '两颗太阳的相对轨道数值积分，二分出最近距离正好两倍半径的横向距离，截面不用现成的公式；对数按「每颗每年撞几次 × 颗数 ÷ 2」。',
  },
  compute() {
    // p1
    const thrown = throwDiscs(300, 0.002, 600);
    const share = 4 * 0.002 ** 2;
    check(Math.abs(thrown / (300 * 300 * share) - 1) < 0.05, 'p1 撞上的对数是对数乘 (2r/R)²');
    const pairs = 1e11 * 1e11 * 4 * (R_SUN / 3e20) ** 2;
    // 每立方厘米 1 个，即每立方米 1e6 个；气层取原来的万分之一，平均该中 100 个
    const thin = throughGas(1e6, 1e19 / 1e4, 1e-19, 200);
    const atom = (1e19 * 1e-19) / 1e-6; // 扫过的体积 ÷ 每个原子占的体积
    check(Math.abs((thin * 1e4) / atom - 1) < 0.03, 'p1 原子撞的次数');
    const p1 = [pairs, atom / 1e4];

    // p2
    let allRun = true;
    for (const inner of [-1, -3])
      for (const ratio of [1.2, 2, 10])
        for (const gift of [1e-3, 1e-2, 0.05]) {
          const run = boxes(inner, -inner * ratio, gift);
          if (!(run.first < 0 && run.fate === 'colder')) allRun = false;
        }
    check(allRun, 'p2 每一组都是先变冷、越吸越冷');
    check(boxes(-1, 0.5, 0.01).fate === 'level', 'p2 外面热容小于里面时会停');
    const p2 = [4];

    // p3
    const quarter = leak(0.25, 2000);
    const full = leak(0, 2000);
    check(Math.abs(leak(0, 4000).time / full.time - 1) < 1e-8, 'p3 步数够多');
    const p3 = [quarter.relax, (full.time * 4e7) / 1e8];
    // 再用小步直接走一遍连续漏的方程，和上面的积分对
    let [left, clock] = [1, 0];
    while (left > 1e-3) {
      const dt = 1e-4 * leak(left, 2).relax;
      const mid = left - (0.01 * left * dt) / (2 * leak(left, 2).relax);
      left -= (0.01 * mid * dt) / leak(mid, 2).relax;
      clock += dt;
    }
    check(Math.abs(clock / full.time - 1) < 1e-3, 'p3 两种算法一致');
    // 剩 100 颗时还剩的日子占全程多少，等于（1）的答案（题面不计分的一句）
    check(Math.abs((full.time - quarter.time) / full.time - quarter.relax) < 1e-6, 'p3 剩下的日子');
    // 题面写明是连续漏。一批一批地漏（每过整整一个弛豫时间，一次漏掉 1%）得 11.57，在容差里也判对
    const jumps = 0.4 / (1 - 0.99 ** 3.5);
    check(jumps > 11.5 && jumps < 11.6, "p3（2）一批一批漏的读法约 11.57");

    // p4：质量由题面的逃逸速度定
    const mass = (618e3 ** 2 * R_SUN) / (2 * G);
    let [lo, hi] = [2 * R_SUN, 200 * R_SUN];
    for (let i = 0; i < 40; i++) {
      const m = (lo + hi) / 2;
      if (closest(mass, 2e4, m, R_SUN) < 2 * R_SUN) lo = m;
      else hi = m;
    }
    const area = Math.PI * lo ** 2;
    const wait = 1 / ((8000 / PC ** 3) * area * 2e4) / YEAR;
    const members = 8000 * (4 / 3) * Math.PI;
    const p4 = [wait / 1e12, ((members / 2) * 3e9) / wait];

    if (process.env.VT_DEBUG) console.log({ p1, thrown, p3, p4, focus: (lo / (2 * R_SUN)) ** 2, members, mass });
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
