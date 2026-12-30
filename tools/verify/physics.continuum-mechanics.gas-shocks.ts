// 独立验算 physics.continuum-mechanics.gas-shocks 的 p1–p4（简单题、中等题）。
// 不引讲解的跳跃式子：办法一只写质量、动量、能量三本账，用对分法解出激波后面的状态；
// 办法二是把气缸里的气切成许多薄片，按牛顿定律一步一步推（冯·诺伊曼—里希特迈尔的人工黏性），让激波自己长出来再量。
// p1 声速由「一小步绝热压缩，压强差除以密度差」算；p4 停下来的一段一小步一小步压。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.gas-shocks.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

const R = 8.314462618;

interface State {
  rho: number;
  p: number;
  /** 流速。用在三本账里时跟着激波量。 */
  u: number;
}

/** 三本账：跟着激波看，来流 a 快过声音。返回激波后面的状态（不等于来流的那个解）。 */
function behind(a: State, gamma: number): State {
  const mass = a.rho * a.u;
  const push = a.p + mass * a.u;
  const heat = gamma / (gamma - 1);
  const energy = (heat * a.p) / a.rho + a.u ** 2 / 2;
  const excess = (u: number): number => {
    const p = push - mass * u;
    return (heat * p * u) / mass + u ** 2 / 2 - energy;
  };
  // excess 是 u 的开口朝下的二次式，一个根是 a.u，另一个在顶点的左边。顶点用三分法找
  let l = 0;
  let r = a.u;
  for (let i = 0; i < 200; i++) {
    const c = l + (r - l) / 3;
    const d = r - (r - l) / 3;
    if (excess(c) < excess(d)) l = c;
    else r = d;
  }
  let lo = 0;
  let hi = l;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (excess(mid) < 0) lo = mid;
    else hi = mid;
  }
  return { rho: mass / lo, p: push - mass * lo, u: lo };
}

/** 声速：绝热压一点点，压强差除以密度差，开方。 */
function sound(gamma: number, p: number, rho: number): number {
  const e = 1e-6;
  const up = p * (1 + e) ** gamma;
  const down = p * (1 - e) ** gamma;
  return Math.sqrt((up - down) / (2 * e * rho));
}

/** 先假定激波多快，照三本账算；对分到 want 量出来的数等于 target 为止。返回来流的速度和后面的状态。 */
function tune(still: State, gamma: number, want: (after: State) => number, target: number): { speed: number; after: State } {
  let lo = sound(gamma, still.p, still.rho) * (1 + 1e-9);
  let hi = lo * 50;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (want(behind({ ...still, u: mid }, gamma)) < target) lo = mid;
    else hi = mid;
  }
  return { speed: lo, after: behind({ ...still, u: lo }, gamma) };
}

/**
 * 薄片法。长 1 的气柱切成 n 片，左端是活塞，以 push 的速度往右推，推到激波走完 0.8 为止。
 * 返回激波后面中段的密度、压强，和激波走的速度（两次量波前位置之差除以时间）。
 */
function piston(gamma: number, rho0: number, p0: number, push: number, n = 600): { rho: number; p: number; speed: number } {
  const dm = rho0 / n;
  const x = Array.from({ length: n + 1 }, (_, i) => i / n);
  const v = new Array<number>(n + 1).fill(0);
  v[0] = push;
  const vol = new Array<number>(n).fill(1 / rho0);
  const e = new Array<number>(n).fill(p0 / ((gamma - 1) * rho0));
  const q = new Array<number>(n).fill(0);
  const c0 = Math.sqrt((gamma * p0) / rho0);
  let t = 0;
  const marks: [number, number][] = [];
  const front = (): number => {
    // 从右往左找压强第一次过半的地方，两片之间线性插
    const top = ((gamma - 1) * e[Math.floor(n / 10)]) / vol[Math.floor(n / 10)];
    if (top < p0 * 1.001) return 0; // 激波还没走过前十分之一
    const half = (p0 + top) / 2;
    for (let i = n - 2; i > 0; i--) {
      const here = ((gamma - 1) * e[i]) / vol[i];
      if (here > half) {
        const next = ((gamma - 1) * e[i + 1]) / vol[i + 1];
        const s = (here - half) / (here - next);
        return (x[i] + x[i + 1]) / 2 + (s * (x[i + 2] - x[i])) / 2;
      }
    }
    return 0;
  };
  while (true) {
    let dt = Infinity;
    for (let i = 0; i < n; i++) {
      const c = Math.sqrt(gamma * (gamma - 1) * e[i]);
      dt = Math.min(dt, (0.2 * (x[i + 1] - x[i])) / (c + 4 * Math.abs(v[i + 1] - v[i])));
    }
    for (let i = 1; i < n; i++) {
      const pl = ((gamma - 1) * e[i - 1]) / vol[i - 1] + q[i - 1];
      const pr = ((gamma - 1) * e[i]) / vol[i] + q[i];
      v[i] += (dt * (pl - pr)) / dm;
    }
    for (let i = 0; i <= n; i++) x[i] += v[i] * dt;
    for (let i = 0; i < n; i++) {
      const nv = (x[i + 1] - x[i]) / dm;
      const dv = v[i + 1] - v[i];
      const c = Math.sqrt(gamma * (gamma - 1) * e[i]);
      const nq = dv < 0 ? (2 * dv * dv) / nv + (0.5 * c * -dv) / nv : 0;
      const p = ((gamma - 1) * e[i]) / vol[i];
      // 内能用中点压强推一步：e' = e − (p̄ + q) ΔV
      const dV = nv - vol[i];
      e[i] = (e[i] - (p / 2 + (q[i] + nq) / 2) * dV) / (1 + ((gamma - 1) * dV) / (2 * nv));
      vol[i] = nv;
      q[i] = nq;
    }
    t += dt;
    const f = front();
    if (f > 0.45 && marks.length === 0) marks.push([t, f]);
    if (f > 0.85) {
      marks.push([t, f]);
      break;
    }
    check(t < 2 / c0, '薄片法：激波走得到');
  }
  let rho = 0;
  let p = 0;
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (x[i] > push * t + 0.3 * (marks[1][1] - push * t) && x[i] < push * t + 0.7 * (marks[1][1] - push * t)) {
      rho += 1 / vol[i];
      p += ((gamma - 1) * e[i]) / vol[i];
      count++;
    }
  }
  return { rho: rho / count, p: p / count, speed: (marks[1][1] - marks[0][1]) / (marks[1][0] - marks[0][0]) };
}

/** 子弹每秒 300 米，在五种气体里哪些快过声音。 */
function bullet(): number[] {
  const gases = [
    { gamma: 1.3, molar: 0.044, t: 293.15, p: 101325 },
    { gamma: 1.4, molar: 0.029, t: 293.15, p: 101325 },
    { gamma: 1.4, molar: 0.029, t: 203.15, p: 101325 },
    { gamma: 1.4, molar: 0.029, t: 293.15, p: 3 * 101325 },
    { gamma: 1.67, molar: 0.004, t: 293.15, p: 101325 },
  ];
  const mach = gases.map((g) => 300 / sound(g.gamma, g.p, (g.p * g.molar) / (R * g.t)));
  // 离 1 倍至少差百分之四，题面的数取两位、三位都不改判断
  check(mach.every((m) => Math.abs(m - 1) > 0.04), '子弹：五种气体离声速都不太近');
  return mach.flatMap((m, i) => (m > 1 ? [i + 1] : []));
}

/** 两道激波，每道把密度变成 3 倍。 */
function twoPushes(): number {
  const gamma = 1.4;
  const first = tune({ rho: 1, p: 1, u: 0 }, gamma, (s) => s.rho, 3);
  const second = tune({ rho: 3, p: first.after.p, u: 0 }, gamma, (s) => s.rho, 9);
  // 薄片法：活塞的速度取「激波的速度减去跟着激波看的流速」，量密度、压强
  const one = piston(gamma, 1, 1, first.speed - first.after.u);
  agree(one.rho, 3, '两下：第一道，薄片法的密度', 0.01);
  agree(one.p, first.after.p, '两下：第一道，薄片法的压强', 0.01);
  const two = piston(gamma, one.rho, one.p, second.speed - second.after.u);
  agree(two.rho, 9, '两下：第二道，薄片法的密度', 0.015);
  agree(two.p, second.after.p, '两下：第二道，薄片法的压强', 0.015);
  // 常见的错答案都要离得开：慢慢压 9^1.4，一步的式子硬代 9 是负的，17/3 加倍
  check(Math.abs(9 ** gamma - second.after.p) > 5, '两下：慢慢压到九分之一的压强离得开');
  return second.after.p;
}

/** 车里雅宾斯克：跟在激波后面的风，激波比声音快多少。 */
function chelyabinsk(): number[] {
  const gamma = 1.4;
  const p = 1e5;
  const c = 322;
  const rho = (gamma * p) / c ** 2;
  const hit = tune({ rho, p, u: 0 }, gamma, (s) => s.p, p + 3200);
  const wind = hit.speed - hit.after.u;
  const faster = hit.speed - c;
  const model = piston(gamma, 1, 1, (wind / c) * Math.sqrt(gamma), 1500);
  agree(model.p - 1, 0.032, '车里雅宾斯克：薄片法多出的压强', 0.01);
  agree((model.speed / Math.sqrt(gamma)) * c - c, faster, '车里雅宾斯克：薄片法激波快过声音多少', 0.08);
  return [wind, faster];
}

/** 从 mach 倍声速一小步一小步绝热地停下来，压强变成几倍。 */
function brake(mach: number, gamma: number, steps = 20000): number {
  // 声速平方取 γp/ρ；每一步动能少一点，压强由 dp = −ρ d(u²/2) 长
  let p = 1;
  let rho = gamma; // 声速是 1
  const h = mach ** 2 / 2 / steps;
  for (let i = 0; i < steps; i++) {
    const pm = p + (rho * h) / 2;
    const rm = rho * (pm / p) ** (1 / gamma);
    const next = p + rm * h;
    rho *= (next / p) ** (1 / gamma);
    p = next;
  }
  return p;
}

/** 克罗斯菲尔德：真的 2.005 倍，表照「没有激波」换算。 */
function gauge(): number {
  const gamma = 1.4;
  const after = behind({ rho: gamma, p: 1, u: 2.005 }, gamma);
  const mach = after.u / sound(gamma, after.p, after.rho);
  const inside = after.p * brake(mach, gamma);
  let lo = 1;
  let hi = 2.005;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (brake(mid, gamma) < inside) lo = mid;
    else hi = mid;
  }
  // 第二种办法：能量账给出停下来的温度（激波前后一样），熵的增加给出压强打的折扣
  const hot = 1 + ((gamma - 1) / 2) * 2.005 ** 2;
  const tRatio = after.p / (after.rho / gamma);
  const ds = (gamma / (gamma - 1)) * Math.log(tRatio) - Math.log(after.p);
  agree(hot ** (gamma / (gamma - 1)) * Math.exp(-ds), inside, '空速管：两种办法算管口里的压强', 1e-6);
  return (lo + hi) / 2;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.gas-shocks',
  notes: {
    p1: '声速由绝热压一点点时压强差除以密度差算出，看每秒 300 米快不快得过',
    p2: '只写质量、动量、能量三本账，对分出激波后的状态；另把气柱切成薄片按牛顿定律推，量密度和压强',
    p3: '同一套三本账，对分到压强多出 3.2 千帕；另用薄片法量激波的速度和压强',
    p4: '三本账过激波，再一小步一小步停下来，反过来对分表的读数；另由熵增算管口的压强',
  },
  compute() {
    return {
      p1: { type: 'choice', value: bullet() },
      p2: { type: 'number', value: twoPushes() },
      p3: { type: 'tuple', value: chelyabinsk() },
      p4: { type: 'number', value: gauge() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
