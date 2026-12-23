// 独立验算 physics.quantum-mechanics.radiative-transitions 的 p1–p4（简单题、中等题）。
// 不套 A 和 B 的关系式、平均光子数的式子、1/(2τ)、Z⁴：
// p1 让两级之间的三种来往一直走到平衡，二分出使两级个数之比等于玻尔兹曼因子的「往上推」的速率，它和自发的速率之比就是所求；
// p2 A、D 用氢原子波函数的数值积分逐对算 ∫ψ′* r ψ，不为零的才连线，再在图上找最短的路、数去处；
//    B、C 直接解两级（各有几个状态）的速率方程；E 用两个频率上的平衡各自解出放光的速率；
// p3 一个一个光子地掷骰子（被吸收、被推回、自己落下），数每秒净得的动量，再用速率方程的数值稳态定到 1e-9；
// p4 用数值积分算核电荷 1 和 18 的径向积分和能量差，由 ω³|d|² 的比得到寿命的比。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.radiative-transitions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 辛普森积分。 */
function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h);
  return (s * h) / 3;
}

/** 核电荷 Z 的径向函数（长度以玻尔半径计），归一化用数值积分。 */
function radial(n: number, l: number, Z: number): (r: number) => number {
  // 幂级数的递推：c[k+1] / c[k] = 2(k + l + 1 − n)Z/n / ((k+1)(k+2l+2))
  const c = [1];
  for (let k = 0; k < n - l - 1; k++) c.push((c[k]! * 2 * (k + l + 1 - n) * Z) / n / ((k + 1) * (k + 2 * l + 2)));
  const raw = (r: number): number => r ** l * Math.exp((-Z * r) / n) * c.reduce((s, x, k) => s + x * r ** k, 0);
  const N = Math.sqrt(simpson((r) => (raw(r) * r) ** 2, 0, (60 * n) / Z, 6000));
  return (r) => raw(r) / N;
}

/** 角向函数的 θ 部分（不归一化的连带勒让德函数，由 sin^m 起往上递推），再数值归一。 */
function theta(l: number, m: number): (u: number) => number {
  const M = Math.abs(m);
  const raw = (u: number): number => {
    let [a, b] = [0, (1 - u * u) ** (M / 2)];
    for (let k = M; k < l; k++) [a, b] = [b, ((2 * k + 1) * u * b - (k + M) * a) / (k + 1 - M)];
    return b;
  };
  const N = Math.sqrt(2 * Math.PI * simpson((u) => raw(u) ** 2, -1, 1, 2000));
  return (u) => raw(u) / N;
}

type St = { n: number; l: number; m: number };
const cache = new Map<string, number>();
const memo = (key: string, f: () => number): number => {
  if (!cache.has(key)) cache.set(key, f());
  return cache.get(key)!;
};
/** |∫ψ′* r ψ|²（三个分量的模方之和），直接积分。 */
function dip2(a: St, b: St, Z = 1): number {
  const ang = memo(`a${a.l},${a.m},${b.l},${b.m}`, () => {
    const [f, g] = [theta(a.l, a.m), theta(b.l, b.m)];
    const phi = (h: (p: number) => number): [number, number] => {
      let [re, im] = [0, 0];
      for (let k = 0; k < 64; k++) {
        const p = (2 * Math.PI * k) / 64;
        re += (h(p) * Math.cos((b.m - a.m) * p) * 2 * Math.PI) / 64;
        im += (h(p) * Math.sin((b.m - a.m) * p) * 2 * Math.PI) / 64;
      }
      return [re, im];
    };
    const s = simpson((u) => f(u) * g(u) * Math.sqrt(1 - u * u), -1, 1, 2000);
    const c = simpson((u) => f(u) * g(u) * u, -1, 1, 2000);
    return [[s, Math.cos], [s, Math.sin], [c, () => 1]].reduce((t, [w, h]) => {
      const [x, y] = phi(h as (p: number) => number);
      return t + (w as number) ** 2 * (x * x + y * y);
    }, 0);
  });
  if (ang < 1e-9) return 0;
  const rad = memo(`r${Z},${a.n},${a.l},${b.n},${b.l}`, () => {
    const [f, g] = [radial(a.n, a.l, Z), radial(b.n, b.l, Z)];
    return simpson((r) => f(r) * g(r) * r ** 3, 0, (60 * Math.max(a.n, b.n)) / Z, 6000);
  });
  return ang * rad * rad;
}
const statesOf = (n: number): St[] => {
  const out: St[] = [];
  for (let l = 0; l < n; l++) for (let m = -l; m <= l; m++) out.push({ n, l, m });
  return out;
};
const lower = (s: St): St[] => Array.from({ length: s.n - 1 }, (_, k) => statesOf(k + 1)).flat();

/** 上级 g2 个状态、下级 g1 个状态，状态对状态的上推、下推速率都是 w，自发总速率 A：速率方程走到稳态，返回上级总个数与下级总个数之比。 */
function steady(g1: number, g2: number, w: number, A: number): number {
  const lo = new Array<number>(g1).fill(1 / g1);
  const up = new Array<number>(g2).fill(0);
  const dt = 0.2 / (w * (g1 + g2) + A);
  for (let k = 0; k < 20000; k++) {
    const [L, U] = [lo.reduce((s, x) => s + x, 0), up.reduce((s, x) => s + x, 0)];
    for (let i = 0; i < g1; i++) lo[i] = lo[i]! + dt * (w * U - w * g2 * lo[i]! + (A * U) / g1);
    for (let i = 0; i < g2; i++) up[i] = up[i]! + dt * (w * L - w * g1 * up[i]! - A * up[i]!);
  }
  return up.reduce((s, x) => s + x, 0) / lo.reduce((s, x) => s + x, 0);
}
/** 平衡时两级之比等于 boltz（每个状态）：二分出推的速率，以自发的速率为 1。 */
function pushRate(boltz: number): number {
  let [lo, hi] = [1e-9, 1e9];
  for (let k = 0; k < 200; k++) {
    const m = Math.sqrt(lo * hi);
    // 稳态：上去的 m·1，落下的 (m + 1)·boltz
    if (m - (m + 1) * boltz > 0) hi = m;
    else lo = m;
  }
  return Math.sqrt(lo * hi);
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.radiative-transitions',
  notes: {
    p1: '两级走到平衡，受激与自发之比：1.4736%、39.477 倍。照题面填 1.47、39.5 判对。用维恩近似（1.45、0.975）、倒过来（67.9、0.0253）、第二问用瑞利-金斯（39.97）都判错。',
    p2: 'A：逐对算 ∫ψ′*rψ，从 6h 出发到 1s 最短 5 步。B：强光下上级每个原子落下的速率随光强变。C：上级 3 个、下级 1 个，状态对状态一样快，合起来上推是下推的 3 倍。D：5g、m=4 只有 4f、m=3 的积分不为零。E：每个状态对的推的系数相同时，两个频率上由平衡解出的放光速率之比是 8。',
    p3: '每个光子减速 5.88694e-3 m/s，强光下原子一半时间在上面，减速度 1.12346e5 m/s²，停下来 0.400547 m。照题面填 1.12、0.401 判对；由舍入的 1.12 往下算是 0.402，也判对。以为一直在上面（2.25、0.200）、用三分之一（0.749、0.601）都判错。',
    p4: '数值积分得寿命之比 1/104976：15.2035 fs、43.293 meV。填 15.2、43.3 判对。用 Z²（4926 fs）、Z³、Z⁶、忘了 2π（用 h/τ = 272 meV）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const x1 = 1.4388e-2 / (589.0e-9 * 5772);
    const x2 = (4.7992e-11 * 1420.4e6) / 2.725;
    const p1 = [100 * pushRate(Math.exp(-x1)), pushRate(Math.exp(-x2))];
    check(Math.abs(steady(1, 1, p1[1]!, 1) / Math.exp(-x2) - 1) < 1e-6, 'p1：速率方程走到稳态，两级之比等于玻尔兹曼因子');
    const okAll = (x: number[], a: number[], rel = 5e-3): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= rel * a[i]!);
    check(okAll([1.47, 39.5], p1) && ![[1.45, 39.5], [67.9, 0.0253], [1.47, 39.97], [1.47, 0.975]].some((x) => okAll(x, p1)), 'p1：填 1.47、39.5 判对，常见的错答案判错');

    // ---------- p2 ----------
    // A：从 6h 的每一个 m 出发，广度优先找到 1s 的最少步数
    const steps = (s0: St): number => {
      let front = [s0];
      for (let k = 1; k < 10; k++) {
        const seen = new Map<string, St>();
        for (const s of front) for (const t of lower(s)) if (dip2(t, s) > 1e-9) seen.set(`${t.n},${t.l},${t.m}`, t);
        front = [...seen.values()];
        if (front.some((s) => s.n === 1)) return k;
      }
      return Infinity;
    };
    const least = [0, 1, 2, 3, 4, 5].map((m) => steps({ n: 6, l: 5, m }));
    check(least.every((k) => k === 5), `p2 A：6h 落到 1s 最少的步数 ${least.join('、')}`);
    const A = Math.min(...least) >= 5;
    // B：上级一开始全满，有光、无光时刚开始每个原子落下的速率（自发 1，光推 w）
    const early = (w: number): number => {
      let [u, d] = [1, 0];
      const dt = 1e-5;
      for (let k = 0; k < 10; k++) {
        const down = (1 + w) * u * dt;
        const back = w * d * dt;
        u += back - down;
        d += down - back;
      }
      return (1 - u) / 1e-4;
    };
    const B = Math.abs(early(50) / early(0) - 1) < 0.01;
    // C：状态对状态的速率 1。每个下级原子上去的总速率 = 3，每个上级原子落下的 = 1
    const strong = steady(1, 3, 1000, 1);
    check(Math.abs(strong - 3) < 0.01, `p2 C：强光下上级总数是下级的 ${strong.toFixed(3)} 倍，正好是上推与下推系数之比`);
    const C = Math.abs(strong - 1 / 3) < 0.01;
    // D
    const to = lower({ n: 5, l: 4, m: 4 }).filter((t) => dip2(t, { n: 5, l: 4, m: 4 }) > 1e-9);
    check(to.length === 1 && to[0]!.n === 4 && to[0]!.l === 3 && to[0]!.m === 3, `p2 D：去处 ${to.map((t) => `(${t.n},${t.l},${t.m})`).join(' ')}`);
    const D = to.length === 1;
    // E：同一温度，普朗克的能量密度（相差公共因子），B 都是 1；落下的 = 上去的，解出 A
    const Asp = (nu: number): number => {
      const u = nu ** 3 / Math.expm1(nu);
      return (u - Math.exp(-nu) * u) / Math.exp(-nu);
    };
    const E = [0.1, 0.7, 2].every((nu) => Math.abs(Asp(2 * nu) / Asp(nu) - 8) < 1e-6);

    // ---------- p3 ----------
    const kick = 6.626e-34 / (1.443e-25 * 780e-9);
    const tau = 26.2e-9;
    // 速率方程：光推的速率越来越强，数每秒净吸收的光子
    const net = (w: number): number => {
      const up = w / (2 * w + 1 / tau); // 稳态：w(1−P) = (w + 1/τ)P
      return w * (1 - up) - w * up;
    };
    const p3a = (kick * net(1e15)) / 1e5;
    // 掷骰子：强度 w = 200/τ，走 3 万个寿命
    let seed = 20261223;
    const rnd = (): number => {
      seed = (seed + 0x6d2b79f5) | 0;
      let z = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      z = (z + Math.imul(z ^ (z >>> 7), 61 | z)) ^ z;
      return (((z ^ (z >>> 14)) >>> 0) + 0.5) / 4294967296;
    };
    let [t, up, pushes] = [0, false, 0];
    while (t < 30000) {
      const rate = up ? 201 : 200;
      t += -Math.log(rnd()) / rate;
      if (!up) {
        up = true;
        pushes += 1;
      } else {
        up = false;
        if (rnd() < 200 / 201) pushes -= 1; // 被光推回去：动量还给光
      }
    }
    check(Math.abs(pushes / 30000 / 0.5 - 1) < 0.03, `p3：掷骰子，每个寿命净得 ${(pushes / 30000).toFixed(4)} 个光子的动量`);
    let [v, s] = [300, 0];
    const dt = 1e-7;
    while (v > 0) {
      const dv = Math.min(v, p3a * 1e5 * dt);
      s += (v - dv / 2) * (dv / (p3a * 1e5));
      v -= dv;
    }
    const p3 = [p3a, s];
    check(okAll([1.12, 0.401], p3) && okAll([1.12, 0.402], p3) && ![[2.25, 0.2], [0.749, 0.601], [1.12, 0.801], [2.25, 0.401]].some((x) => okAll(x, p3)), 'p3：填 1.12、0.401 判对，常见的错答案判错');

    // ---------- p4 ----------
    const life = (Z: number): number => {
      const [f, g] = [radial(1, 0, Z), radial(2, 1, Z)];
      const R = simpson((r) => f(r) * g(r) * r ** 3, 0, 120 / Z, 20000);
      // 能量由径向函数的动能加势能积分得到
      const en = (h: (r: number) => number, l: number): number => {
        const q = (r: number): number => r * h(r);
        const e = 1e-4 / Z;
        return simpson((r) => (r < 2 * e ? 0 : 0.5 * ((q(r + e) - q(r - e)) / (2 * e)) ** 2 + ((l * (l + 1)) / (2 * r * r) - Z / r) * q(r) ** 2), 0, 120 / Z, 20000);
      };
      return 1 / ((en(g, 1) - en(f, 0)) ** 3 * R * R);
    };
    const ratio = life(18) / life(1);
    check(Math.abs(ratio * 104976 - 1) < 1e-3, `p4：寿命之比的倒数 ${(1 / ratio).toFixed(1)}`);
    const fs = 1.596e6 / Math.round(1 / ratio);
    const p4 = [fs, (6.582e-16 / (fs * 1e-15)) * 1e3];
    check(okAll([15.2, 43.3], p4) && ![[4926, 0.134], [274, 2.4], [15.2, 272], [15.2, 21.6], [0.0469, 14035]].some((x) => okAll(x, p4)), 'p4：填 15.2、43.3 判对，常见的错答案判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
