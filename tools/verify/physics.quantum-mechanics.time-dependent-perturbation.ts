// 独立验算 physics.quantum-mechanics.time-dependent-perturbation 的 p1–p4（简单题、中等题）。
// 不用拉比公式、一阶公式，让状态自己按薛定谔方程一小步一小步走（四阶龙格-库塔，ħ = 1），再看概率：
// p1 两能级、转动的外力，共振：二分出让概率在 20 ns 头一次到 3/4 的强弱，再找概率头一次到顶的时刻；
// p2 各种强弱、频率、时间下积分，A、C、E 逐条找反例，B 数时间的份额，D 比两个顶；
// p3 甲翻 1、3、5、7 次各一族：取定照射时间就定下强弱，扫照射时间，找乙回到低的一级的最早一个；另外直接在（强弱，时间）平面上搜一遍，看有没有更早的；
// p4 谐振子取最低 14 级，力先朝后、再朝前，把积分得到的升到上一级的概率除以力的平方，扫全程时间找第一个 0；力大到不能用一阶时也看一眼。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.time-dependent-perturbation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

const TAU = 2 * Math.PI;

/**
 * 两能级，Ĥ = [[0, (Ω/2)e^{iωt}], [(Ω/2)e^{−iωt}, w0]]（ħ = 1），从低的一级出发。返回 0…T 上 n+1 个等距时刻处在高的一级的概率。
 * 两个分量都在不转的基里走，不换绘景。
 */
function flip(Om: number, w: number, w0: number, T: number, n: number): number[] {
  const dt = T / n;
  // y = [a_r, a_i, b_r, b_i]，da/dt = −i(Ω/2)e^{iωt} b，db/dt = −i[(Ω/2)e^{−iωt} a + w0 b]
  const f = (t: number, y: number[]): number[] => {
    const [c, s] = [(Om / 2) * Math.cos(w * t), (Om / 2) * Math.sin(w * t)];
    const ub = [c * y[2]! - s * y[3]!, c * y[3]! + s * y[2]!];
    const ua = [c * y[0]! + s * y[1]! + w0 * y[2]!, c * y[1]! - s * y[0]! + w0 * y[3]!];
    return [ub[1]!, -ub[0]!, ua[1]!, -ua[0]!];
  };
  let y = [1, 0, 0, 0];
  const out = [0];
  for (let k = 0; k < n; k++) {
    const t = k * dt;
    const k1 = f(t, y);
    const k2 = f(t + dt / 2, y.map((v, i) => v + (dt / 2) * k1[i]!));
    const k3 = f(t + dt / 2, y.map((v, i) => v + (dt / 2) * k2[i]!));
    const k4 = f(t + dt, y.map((v, i) => v + dt * k3[i]!));
    y = y.map((v, i) => v + (dt / 6) * (k1[i]! + 2 * k2[i]! + 2 * k3[i]! + k4[i]!));
    out.push(y[2]! ** 2 + y[3]! ** 2);
  }
  return out;
}
/** 头一次到顶的时刻和顶的高度（三点抛物线修正）。 */
function firstTop(P: number[], T: number): { t: number; p: number } {
  const dt = T / (P.length - 1);
  for (let k = 1; k < P.length - 1; k++)
    if (P[k]! >= P[k - 1]! && P[k]! > P[k + 1]!) {
      const [a, b, c] = [P[k - 1]!, P[k]!, P[k + 1]!];
      const s = (a - c) / (2 * (a - 2 * b + c));
      return { t: (k + s) * dt, p: b - ((a - c) * s) / 4 };
    }
  throw new Error('没有到顶');
}
const last = (P: number[]): number => P[P.length - 1]!;

/** 谐振子（ħ = 1、圆频率 w），最低 N 级，外力项 g(t)(a+a†)，从最低一级出发，返回各级的概率。 */
function shake(w: number, g: number, T: number, N: number, n: number): number[] {
  let re: number[] = Array.from({ length: N }, (_, k) => (k ? 0 : 1));
  let im = re.map(() => 0);
  const f = (s: number, r: number[], q: number[]): [number[], number[]] => {
    const h = (v: number[], k: number): number =>
      w * k * v[k]! + s * g * ((k ? Math.sqrt(k) * v[k - 1]! : 0) + (k < N - 1 ? Math.sqrt(k + 1) * v[k + 1]! : 0));
    return [q.map((_, k) => h(q, k)), r.map((_, k) => -h(r, k))];
  };
  const dt = T / n; // n 取偶数，换向正好落在格点上
  for (let j = 0; j < n; j++) {
    const s = j < n / 2 ? 1 : -1;
    const go = (h: number, d: [number[], number[]]): [number[], number[]] => [re.map((v, i) => v + h * d[0][i]!), im.map((v, i) => v + h * d[1][i]!)];
    const k1 = f(s, re, im);
    const k2 = f(s, ...go(dt / 2, k1));
    const k3 = f(s, ...go(dt / 2, k2));
    const k4 = f(s, ...go(dt, k3));
    re = re.map((v, i) => v + (dt / 6) * (k1[0][i]! + 2 * k2[0][i]! + 2 * k3[0][i]! + k4[0][i]!));
    im = im.map((v, i) => v + (dt / 6) * (k1[1][i]! + 2 * k2[1][i]! + 2 * k3[1][i]! + k4[1][i]!));
  }
  return re.map((v, i) => v * v + im[i]! ** 2);
}

/** 在 [a, b] 里把 f 的最小值收窄。 */
function dip(f: (x: number) => number, a: number, b: number): { x: number; y: number } {
  const g = (Math.sqrt(5) - 1) / 2;
  let [lo, hi] = [a, b];
  for (let k = 0; k < 40; k++) {
    const [u, v] = [hi - g * (hi - lo), lo + g * (hi - lo)];
    if (f(u) < f(v)) hi = v;
    else lo = u;
  }
  const x = (lo + hi) / 2;
  return { x, y: f(x) };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.time-dependent-perturbation',
  notes: {
    p1: '直接积分，二分得 Ω/2π = 16.667 MHz，头一次到顶在 30.00 ns。照题面填 16.7、30.0 判对。把 Ω 当成概率振幅的频率（8.33）、忘了除以 2π（105）、以为时间到顶的四分之三时概率是 3/4（18.8、26.7）、当成一阶公式（13.8、36.3）都判错。',
    p2: 'A：Ωt = 0.8π 时加倍，概率由 0.90 掉到 0.35，反例。B：一趟里概率大于一半的时间占 0.500。C：偏开 0.3、1、3 倍拉比频率，头一次到顶的时间一路变短，顶一路变矮。D：失谐是拉比频率的 10、30 倍，减半以后顶的比是 0.252、0.250。E：失谐取定，外力弱到千分之一，来回一趟的时间仍不超过 2π/|δ|，反例。',
    p3: '甲翻一次的那一族，乙头一次正好回到低的一级在 86.60 ns；翻 3、5、7 次的都更晚。在（强弱，时间）平面上直接搜，早于 86 ns 的没有一处两条同时满足。填 86.6 判对；把乙的拉比频率当成失谐（50.0）、没减去甲的那一份（100）、两者相加（112）、周期数取错（194）都判错。',
    p4: '升到上一级的概率除以力的平方，头一个 0 在全程 1.5385 μs。填 1.54 判对。每一半只含半个周期（0.769）、全程当成一个半周期（1.15）、忘了 2π 的（0.245、9.67）都判错。力大到升级的概率不小时，同一时刻各级的概率仍全回到最低一级。',
  },
  compute() {
    // ---------- p1 ----------（时间用 ns，w0 取 1.7 GHz，是多少不要紧）
    const w0 = TAU * 1.7;
    const at20 = (f: number): number => last(flip(TAU * f, w0, w0, 20, 6000));
    let [lo, hi] = [0.001, 0.024]; // GHz；到 25 MHz 才头一次到顶，这一段里概率一路升
    for (let k = 0; k < 40; k++) {
      const m = (lo + hi) / 2;
      if (at20(m) < 0.75) lo = m;
      else hi = m;
    }
    const top1 = firstTop(flip(TAU * lo, w0, w0, 45, 13500), 45);
    const p1 = [lo * 1000, top1.t];
    check(top1.p > 1 - 1e-6, 'p1：到顶时全部翻上去');
    const ok1 = (x: number[]): boolean => x.every((v, i) => Math.abs(v - p1[i]!) <= 5e-3 * p1[i]!);
    check(ok1([16.7, 30.0]), 'p1：填 16.7、30.0 判对');
    check(![[8.33, 30], [105, 30], [18.8, 26.7], [13.8, 36.3], [33.3, 30]].some(ok1), 'p1：常见的错答案判错');

    // ---------- p2 ----------（ħ = 1，w0 = 20）
    const W = 20;
    const res = (Om: number, t: number): number => last(flip(Om, W, W, t, 4000));
    let a = true;
    for (const x of [0.2, 0.4, 0.6, 0.8, 1]) if (res(2, x * Math.PI) <= res(1, x * Math.PI)) a = false;
    const round = flip(1, W, W, TAU, 20000);
    const b = Math.abs(round.filter((p) => p > 0.5).length / round.length - 0.5) < 1e-3 && last(round) < 1e-6;
    let c = true;
    for (const sg of [1, -1]) {
      let prev = firstTop(flip(1, W, W, 4, 8000), 4);
      for (const d of [0.3, 1, 3]) {
        const now = firstTop(flip(1, W + sg * d, W, 4, 8000), 4);
        if (!(now.t < prev.t && now.p < prev.p)) c = false;
        prev = now;
      }
    }
    let d = true;
    for (const r of [10, 30]) {
      const h = (Om: number): number => firstTop(flip(Om, W + r, W, 5 / r, 6000), 5 / r).p;
      if (Math.abs(h(0.5) / h(1) - 0.25) > 0.01) d = false;
    }
    // E：失谐取 1，看外力越来越弱时一趟（头一次到顶的时间的两倍）有没有超过一个定数
    let longest = 0;
    for (const Om of [1, 0.3, 0.1, 0.01, 0.001]) longest = Math.max(longest, 2 * firstTop(flip(Om, W + 1, W, 4, 8000), 4).t);
    const e = longest > TAU * 1.001;

    // ---------- p3 ----------（时间用 ns，频率差 0.0100 GHz；在随微波走的写法里 w0 取 0 或失谐，不影响概率）
    const gap = TAU * 0.01;
    const other = (Om: number, t: number): number => last(flip(Om, 0, gap, t, 1500));
    const first: number[] = [];
    for (const turns of [1, 3, 5, 7]) {
      const f = (t: number): number => other((turns * Math.PI) / t, t);
      let found = Infinity;
      for (let t = 10; t < 400; t += 1) {
        if (!(f(t) <= f(t - 1) && f(t) <= f(t + 1))) continue;
        const m = dip(f, t - 1, t + 1);
        if (m.y < 1e-7) {
          found = m.x;
          break;
        }
      }
      first.push(found);
    }
    const p3 = Math.min(...first);
    // 直接搜：早于 86 ns，两条要求的差合起来最小有多大
    let miss = 1;
    for (let t = 2; t <= 86; t += 2)
      for (let Om = 0.01; Om < 1.6; Om += 0.01) {
        const n = 200 + Math.ceil(Om * t * 8);
        miss = Math.min(miss, 1 - last(flip(Om, 0, 0, t, n)) + last(flip(Om, 0, gap, t, n)));
      }
    check(p3 === first[0] && miss > 1e-4, `p3：没有更早的（${first.map((x) => x.toFixed(2)).join('、')}；最小的差 ${miss.toExponential(2)}）`);
    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 5e-3 * p3;
    check(ok3(86.6) && ![50, 100, 112, 194, 43.3, 173].some(ok3), 'p3：填 86.6 判对，常见的错答案判错');

    // ---------- p4 ----------（时间用 μs）
    const wz = TAU * 1.3;
    const g = 0.01;
    const up = (T: number): number => shake(wz, g, T, 5, 400)[1]! / g ** 2;
    let p4 = NaN;
    for (let T = 0.05; T < 3; T += 0.05)
      if (up(T) <= up(T - 0.05) && up(T) <= up(T + 0.05)) {
        const m = dip(up, T - 0.05, T + 0.05);
        if (m.y < 1e-6) {
          p4 = m.x;
          break;
        }
      }
    const hard = shake(wz, 4, p4, 14, 4000);
    const mid = shake(wz, 4, p4 * 0.7, 14, 4000);
    check(hard[0]! > 1 - 1e-4 && mid[0]! < 0.9, `p4：力大时同一时刻也全回到最低一级（${hard[0]}, ${mid[0]}）`);
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 5e-3 * p4;
    check(ok4(1.54) && ![0.769, 1.15, 0.245, 9.67, 3.08].some(ok4), 'p4：填 1.54 判对，常见的错答案判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
