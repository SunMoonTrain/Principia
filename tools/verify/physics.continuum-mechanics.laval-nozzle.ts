// 独立验算 physics.continuum-mechanics.laval-nozzle 的 p1–p4（简单题、中等题）。
// 不引讲解的「截面和速度」式子，也不引堵住时流量的式子：跟着一小团气，一点一点走，
// 每一步用「压强差推快它」和「绝热时密度怎样跟着变」算出流速、密度，截面由「密度乘流速乘截面不变」倒推。
// p1 另把五种管子各给一条粗细曲线，逐格由质量和能量两本账解流速，看哪一种能一路变慢、慢过声速；
// p2 另由「洞口流量到顶处」的内能账算；p3 另用随时间推进的一维气流算外面是 0.05 倍时真正的流量；
// p4 用动能差和「力乘路程」各算一遍。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.laval-nozzle.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

const R = 8.314462618;

interface Gas {
  gamma: number;
  /** 摩尔质量，千克每摩尔。 */
  molar: number;
}
/**
 * 一小团气从几乎不动的大容器（压强 p0、温度 t0）出发，压强降到 pEnd。
 * 每一小步 d(u²/2) = −dp/ρ，dρ/ρ = dp/(γp)，用中点法推进；步子按 ln p 等分。
 * 返回到终点的流速，和路上「密度 × 流速」的最大值（每平方米最多能过多少质量）。
 */
function follow(gas: Gas, p0: number, t0: number, pEnd: number, steps = 40000): { u: number; end: number; most: number; at: number } {
  const h = Math.log(pEnd / p0) / steps;
  let lnRho = Math.log((p0 * gas.molar) / (R * t0));
  let half = 0;
  let most = 0;
  let at = p0;
  let end = 0;
  for (let i = 0; i < steps; i++) {
    const pMid = p0 * Math.exp((i + 0.5) * h);
    const rhoMid = Math.exp(lnRho + h / (2 * gas.gamma));
    half -= (pMid * h) / rhoMid;
    lnRho += h / gas.gamma;
    end = Math.exp(lnRho) * Math.sqrt(2 * half);
    if (end > most) {
      most = end;
      at = p0 * Math.exp((i + 1) * h);
    }
  }
  return { u: Math.sqrt(2 * half), end, most, at };
}

/**
 * 协和的进气道：空气以两倍声速进来，一路减到半倍声速。返回第几种管子。
 * 选项：1 一路收细，2 一路放粗，3 先收后放，4 先放后收，5 粗细不变。
 */
function intake(): number {
  // 办法一：流速一点一点减，压强、密度跟着变，截面倒推，看它怎样变
  const gamma = 1.4;
  let rho = 1;
  let p = 1 / gamma; // 声速是 1
  let u = 2;
  const steps = 200000;
  const du = 1.6 / steps;
  const turns: number[] = [];
  let area = 1 / (rho * u);
  let soundAtTurn = 0;
  while (u / Math.sqrt((gamma * p) / rho) > 0.5) {
    const dp = rho * u * du;
    const rhoMid = rho * (1 + dp / (2 * gamma * p));
    p += rhoMid * (u - du / 2) * du;
    rho *= 1 + ((rhoMid / rho) * dp) / (gamma * (p - dp / 2));
    u -= du;
    const next = 1 / (rho * u);
    const way = Math.sign(next - area);
    if (way !== turns[turns.length - 1]) {
      if (turns.length > 0) soundAtTurn = u / Math.sqrt((gamma * p) / rho);
      turns.push(way);
    }
    area = next;
  }
  check(turns.length === 2 && turns[0] === -1 && turns[1] === 1, '进气道：一路变慢时，截面先变小后变大');
  agree(soundAtTurn, 1, '进气道：最细处正好是声速', 1e-3);

  // 办法二：五种管子各给一条粗细曲线，逐格解流速（总能量、流量都不变），从快的一支进来，碰到声速才能换到慢的一支
  const t0 = 1 + 0.2 * 4; // 进口温度取 1、声速取 1
  const flowOf = (v: number): number => ((t0 - 0.2 * v * v) ** 2.5) * v;
  const sonic = Math.sqrt(t0 / 1.2);
  const inFlow = flowOf(2);
  const throat = inFlow / flowOf(sonic); // 最细能细到进口的几成
  const shapes: ((x: number) => number)[] = [
    (x) => 1 - (1 - throat) * x,
    (x) => 1 + x,
    (x) => throat + (1 - throat) * (2 * x - 1) ** 2,
    (x) => 1 + 4 * x * (1 - x),
    () => 1,
  ];
  const works = shapes.flatMap((shape, k) => {
    let fast = true;
    let last = 2;
    const n = 2000;
    for (let i = 1; i <= n; i++) {
      const need = inFlow / shape(i / n);
      if (need > flowOf(sonic) * (1 - 1e-12)) {
        fast = false;
        last = sonic;
        continue;
      }
      let lo: number = fast ? sonic : 0;
      let hi: number = fast ? Math.sqrt(t0 / 0.2) : sonic;
      for (let j = 0; j < 80; j++) {
        const mid: number = (lo + hi) / 2;
        if (flowOf(mid) > need === fast) lo = mid;
        else hi = mid;
      }
      const v = (lo + hi) / 2;
      if (v > last + 1e-9) return []; // 半路变快了
      last = v;
    }
    return last < 0.99 * sonic ? [k + 1] : [];
  });
  check(works.length === 1, '进气道：五种管子里只有一种能一路变慢、慢过声速');
  return works[0];
}

/**
 * 随时间推进的一维气流：管子切成小格，先收后放，喉口面积 1，出口面积 exit。左边接静止的大容器，右边是外面。
 * 每一格记质量、动量、能量，格子之间用 HLL 近似流量，一直推进到不再变。返回每秒流出的质量（压强、密度以容器里的为 1）。
 */
function tube(gamma: number, outside: number, exit: number): number {
  const n = 160;
  const dx = 1 / n;
  // 前一半从 2.5 收到 1，后一半从 1 放到 exit
  const area = (x: number): number => (x < 0.5 ? 1 + 1.5 * Math.cos(Math.PI * x) ** 2 : 1 + (exit - 1) * Math.sin(Math.PI * (x - 0.5)) ** 2);
  type State = [number, number, number];
  const toState = (rho: number, u: number, p: number): State => [rho, rho * u, p / (gamma - 1) + 0.5 * rho * u * u];
  const primitive = (s: State): { rho: number; u: number; p: number; c: number } => {
    const rho = s[0];
    const u = s[1] / rho;
    const p = (gamma - 1) * (s[2] - 0.5 * rho * u * u);
    return { rho, u, p, c: Math.sqrt((gamma * p) / rho) };
  };
  const flux = (l: State, r: State): State => {
    const a = primitive(l);
    const b = primitive(r);
    const sl = Math.min(a.u - a.c, b.u - b.c);
    const sr = Math.max(a.u + a.c, b.u + b.c);
    const fl: State = [l[1], l[1] * a.u + a.p, (l[2] + a.p) * a.u];
    const fr: State = [r[1], r[1] * b.u + b.p, (r[2] + b.p) * b.u];
    if (sl >= 0) return fl;
    if (sr <= 0) return fr;
    return [0, 1, 2].map((k) => (sr * fl[k] - sl * fr[k] + sl * sr * (r[k] - l[k])) / (sr - sl)) as State;
  };
  let cells: State[] = Array.from({ length: n }, (_, i) => {
    const p = 1 + (outside - 1) * ((i + 0.5) / n);
    return toState(p ** (1 / gamma), 0.1, p);
  });
  const steps = 16000;
  const dt = (0.35 * dx) / 3;
  let out = 0;
  for (let s = 0; s < steps; s++) {
    // 进口：总压、总温是容器里的，流速取第一格的
    const first = primitive(cells[0]);
    const uIn = Math.max(0, first.u);
    const tIn = 1 - (((gamma - 1) / 2) * uIn * uIn) / gamma;
    const pIn = tIn ** (gamma / (gamma - 1));
    const inlet = toState(pIn / tIn, uIn, pIn);
    // 出口：比声音慢时压强等于外面，比声音快时照最后一格的
    const last = primitive(cells[n - 1]);
    const outlet = last.u >= last.c ? cells[n - 1] : toState(last.rho * (outside / last.p) ** (1 / gamma), last.u, outside);
    const faces: State[] = [];
    for (let i = 0; i <= n; i++) faces.push(flux(i === 0 ? inlet : cells[i - 1], i === n ? outlet : cells[i]));
    out = faces[n][0] * area(1);
    cells = cells.map((c, i) => {
      const al = area(i * dx);
      const ar = area((i + 1) * dx);
      const ac = (al + ar) / 2;
      const p = primitive(c).p;
      return [0, 1, 2].map((k) => c[k] - (dt / dx / ac) * (faces[i + 1][k] * ar - faces[i][k] * al - (k === 1 ? p * (ar - al) : 0))) as State;
    });
  }
  return out;
}

/** 帕潘：外面的压强、密度都取 1。他的数把密度当不变；今天算洞口：流量到顶的地方有多快。 */
function papin(): number {
  const his = Math.sqrt(2);
  const run = follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, 1e-3, 400000);
  const mouth = follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, run.at, 200000).u;
  // 第二种办法：每公斤气的内能是 2.5p/ρ，加上推动的功 p/ρ。洞口上流速等于声速，逐次对分找那里的温度
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 60; i++) {
    const t = (lo + hi) / 2;
    if (2 * 3.5 * (1 - t) > 1.4 * t) lo = t;
    else hi = t;
  }
  agree(mouth, Math.sqrt(1.4 * lo), '帕潘：流量到顶处和流速等于声速处', 1e-4);
  check(Math.abs(45 * 29 * 0.3048 - 397.8) < 0.1, '帕潘：45 乘 29 是 1305 英尺，合 398 米');
  // 解答里的另一条正路：由 32 英尺水柱和 1/840 直接算洞口的速度，除以 398，也要落在容差（1%）里
  const direct = Math.sqrt((1.4 * lo) * 9.8 * 32 * 0.3048 * 840);
  agree(direct, 306, '帕潘：由水柱直接算洞口的速度', 1e-3);
  agree(direct / 398, Math.sqrt(1.4 * lo) / his, '帕潘：由水柱直接算，除以 398', 1e-2);
  // 解答里的尽头：压强趋于零时约 1.87 倍
  agree(Math.sqrt(2 * 3.5) / his, 1.87, '帕潘：尽头的速度', 2e-3);
  return Math.sqrt(1.4 * lo) / his;
}

/** 圣维南、旺策尔：f(x) = x^(1/γ) √(1 − x^((γ−1)/γ))，外面是 0.05 倍时，真的流量是 f(0.05) 的几倍。 */
function orifice(): number {
  const flowAt = (x: number): number => follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, x, 200000).end;
  const run = follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, 0.05, 200000);
  // 孔是最细的地方：沿途每平方米要过得去的质量，不能超过最大的那个数
  const ratio = run.most / run.end;
  // 第二种办法：直接代题面的式子，黄金分割找最大
  const f = (x: number): number => x ** (1 / 1.4) * Math.sqrt(1 - x ** (0.4 / 1.4));
  let a = 0.01;
  let b = 0.999;
  const g = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 100; i++) {
    const c = b - g * (b - a);
    const d = a + g * (b - a);
    if (f(c) > f(d)) b = d;
    else a = c;
  }
  agree(ratio, f((a + b) / 2) / f(0.05), '小孔流量：一步一步降压和题面的式子', 1e-7);
  // 不假定孔口上是多少：把管子切成小格随时间推进，外面 0.05 倍，看真的流出多少
  agree(tube(1.4, 0.05, 1.05) / run.end, ratio, '小孔流量：随时间推进', 0.02);
  check(flowAt(1e-6) < 1e-3 * run.most, '小孔流量：照这个式子，对着真空几乎不漏');
  return f((a + b) / 2) / f(0.05);
}

/** 拉瓦尔的轮子：汽相对叶片原速弹回。每公斤汽交出的功，用动能差；另用力乘路程核。 */
function wheel(): number {
  const rim = 152;
  const byEnergy = (jet: number): number => {
    const back = rim - (jet - rim); // 离开叶片时对地的速度
    return (jet * jet - back * back) / 2;
  };
  // 第二种办法：一公斤汽分成很多小团，跟着叶片走，叶片用一根很硬的弹簧把它弹开，数「力 × 叶片走过的路」
  const bySpring = (jet: number): number => {
    let x = 0; // 相对叶片的位置，负的时候压着弹簧
    let v = -(jet - rim);
    let work = 0;
    const k = 1e8;
    const dt = 1e-8;
    do {
      const force = -k * x;
      v += force * dt;
      x += v * dt;
      work += force * rim * dt;
    } while (x < 0);
    return work;
  };
  for (const jet of [460, 1213]) agree(bySpring(jet), byEnergy(jet), `轮子：${jet} 米每秒的汽，弹簧和动能差`, 1e-3);
  // 题面里「浪费的成数」那句话要成立：慢汽交出的成数高，快汽交出的成数低
  const share = (jet: number): number => byEnergy(jet) / ((jet * jet) / 2);
  check(share(460) > share(1213), '轮子：只收不放，动能浪费的成数确实少');
  // 三万转、152 米每秒的轮子，直径约 10 厘米
  check(Math.abs((152 / (Math.PI * 500)) - 0.097) < 0.001, '轮子：转速和轮缘速度对得上');
  return byEnergy(1213) / byEnergy(460);
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.laval-nozzle',
  notes: {
    p1: '流速一点一点减，截面由质量守恒倒推，看先变小还是先变大；另把五种管子逐格解流速，看哪一种能一路变慢、慢过声速',
    p2: '一步一步降压，找流量到顶处的流速；另由内能加推动的功，对分找流速等于声速处',
    p3: '一步一步降压得到流量曲线，最大处除以 0.05 处；另代题面的式子黄金分割找最大，再用随时间推进的气流核真的流量',
    p4: '动能差；另用硬弹簧把汽弹回来，数力乘叶片走过的路',
  },
  compute() {
    return {
      p1: { type: 'choice', value: [intake()] },
      p2: { type: 'number', value: papin() },
      p3: { type: 'number', value: orifice() },
      p4: { type: 'number', value: wheel() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
