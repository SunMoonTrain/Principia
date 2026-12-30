// 独立验算 physics.continuum-mechanics.laval-nozzle 的 p1–p4（简单题、中等题）。
// 不引讲解的「面积和流速」式子，也不引堵住时流量的式子：跟着一小团气，压强一点一点降，
// 每一步用「压强差推快它」和「绝热时密度怎样跟着变」算出流速、密度，流量由「密度乘流速」逐点比大小得到。
// p1 另用随时间推进的一维气流（把管子切成小格，记每格的质量、动量、能量）核堵没堵住、接喇叭口多不多漏；
// p2 另由「气体推活塞做的功加内能」算；p3 另用黄金分割找最大；p4 用动能差和「力乘路程」各算一遍。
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
const AIR: Gas = { gamma: 1.4, molar: 0.02896 };
const HELIUM: Gas = { gamma: 1.67, molar: 0.0040026 };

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

/** 孔是全程最细的一处：气从舱压一路降到外压，沿途每平方米要过得去的质量不能超过最大的那个数。 */
function leak(gas: Gas, p0: number, t0: number, outside: number): number {
  return follow(gas, p0, t0, outside).most;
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

/** 客机舱壁上的小孔：五项改动逐项算新的流量，挑出变多的。压强用大气压，温度用开。 */
function cabin(): number[] {
  const atm = 101325;
  const out = 0.22 * atm;
  const base = leak(AIR, 0.75 * atm, 293.15, out);
  // 原来堵没堵住：流量的最大值在外压以上就到了
  check(follow(AIR, 0.75 * atm, 293.15, out).at > out * 1.5, '小孔：还没降到外面的压强，流量已经到顶');
  const helium = leak(HELIUM, 0.75 * atm, 293.15, out);
  // 接喇叭口：口上可以比外面还低，再在喇叭里升回去。让气一直降到几乎真空，看喉口最多过多少
  const horn = leak(AIR, 0.75 * atm, 293.15, 1e-6 * atm);
  const pumped = leak(AIR, 1 * atm, 293.15, out);
  const cold = leak(AIR, 0.75 * atm, 263.15, out);
  const hot = leak(AIR, 0.75 * atm, 313.15, out);
  // 第二种办法：随时间推进。外压 0.22/0.75，喇叭放到 1.05、1.4、2 倍，流量都该是同一个数
  const scale = (0.75 * atm) / Math.sqrt((R * 293.15) / AIR.molar);
  for (const exit of [1.05, 1.4, 2]) agree(tube(1.4, 0.22 / 0.75, exit) * scale, base, `小孔：随时间推进，喇叭放到 ${exit} 倍`, 0.02);
  // 对照：外面只比里面低一点（没堵住）时，喇叭口确实会让流量变多，说明上面这套算法看得出差别
  check(tube(1.4, 0.93, 1.4) > 1.2 * tube(1.4, 0.93, 1.02), '小孔：没堵住时接喇叭口会多漏');
  return [helium, horn, pumped, cold, hot].flatMap((m, i) => (m > base * (1 + 1e-6) ? [i + 1] : []));
}

/** 帕潘：外面的压强、密度都取 1。他的数是把密度当不变，压强差全用来推快；照今天算，一直降到压强几乎是零。 */
function papin(): number {
  // 密度不变：一小步一小步地加 dp/ρ
  let half = 0;
  for (let i = 0; i < 1000; i++) half += 1 / 1000;
  const his = Math.sqrt(2 * half);
  // 可以压缩：∫dp/ρ，ρ = p^(1/γ)。令 p = s^7，被积函数光滑，用中点法
  const n = 200000;
  let work = 0;
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) / n;
    work += (7 * s ** 6) / (s ** 7) ** (1 / 1.4) / n;
  }
  const ratio = Math.sqrt(2 * work) / his;
  // 第二种办法：每公斤气带着内能 2.5p/ρ，后面的气又推它做功 p/ρ，最后全变成动能
  const degrees = 2 / (1.4 - 1); // 每个分子平均摊到几份 kT/2
  agree(ratio, Math.sqrt(2 * (degrees / 2 + 1)) / Math.sqrt(2), '帕潘：内能加推动的功', 1e-6);
  check(Math.abs((45 * 29 * 0.3048) - 397.8) < 0.1, '帕潘：45 乘 29 是 1305 英尺，合 398 米');
  return ratio;
}

/** 圣维南、旺策尔：f(x) = x^(1/γ) √(1 − x^((γ−1)/γ))，求 f(0.05) 和最大值的比。 */
function orifice(): number {
  const flowAt = (x: number): number => follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, x, 200000).end;
  const run = follow({ gamma: 1.4, molar: 1 }, 1, 1 / R, 0.05, 200000);
  const ratio = run.end / run.most;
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
  agree(ratio, f(0.05) / f((a + b) / 2), '小孔流量：一步一步降压和题面的式子', 1e-7);
  check(flowAt(1e-6) < 1e-3 * run.most, '小孔流量：照这个式子，对着真空几乎不漏');
  return f(0.05) / f((a + b) / 2);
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
    p1: '跟着一团气降压，逐点比「密度 × 流速」，五项改动各算一遍；另把管子切成 160 格随时间推进，喇叭放到 1.05、1.4、2 倍核 B',
    p2: '对 dp/ρ 数值积分到压强为零，和密度不变时的比；另用内能加推动的功',
    p3: '一步一步降压得到流量曲线，取 0.05 处和最大处；另直接代题面的式子，黄金分割找最大',
    p4: '动能差；另用硬弹簧把汽弹回来，数力乘叶片走过的路',
  },
  compute() {
    return {
      p1: { type: 'choice', value: cabin() },
      p2: { type: 'number', value: papin() },
      p3: { type: 'number', value: orifice() },
      p4: { type: 'number', value: wheel() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
