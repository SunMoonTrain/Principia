// 独立验算 math.differential-geometry.exterior-derivative 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.exterior-derivative.ts
//
// p1 不求偏导数：沿三个坐标平面里的小方格各绕一圈，把 1 形式报的数加起来，除以方格的面积。
// p2 用系数是多项式的微分形式做精确的代数：微分、外积、拉回都逐项算，选项逐条在随机的形式上查；错的给出反例。
// p3 不用外微分，也不用熵：把放电切成小份，每一份用一圈小循环和卡诺效率定出要吸的热，再由电池自己变冷来付。
// p4 不改用极坐标：造一条时而靠里、时而靠外、中途还倒退过的路，直接沿路积分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;

// ---- 多项式：指数写成 "a,b,c" 的键 ----
type Poly = Map<string, number>;
const mono = (c: number, e: number[]): Poly => new Map(c === 0 ? [] : [[e.join(','), c]]);
const exps = (k: string) => k.split(',').map(Number);
function padd(a: Poly, b: Poly, s = 1): Poly {
  const r = new Map(a);
  for (const [k, c] of b) {
    const v = (r.get(k) ?? 0) + s * c;
    if (v === 0) r.delete(k);
    else r.set(k, v);
  }
  return r;
}
function pmul(a: Poly, b: Poly): Poly {
  let r: Poly = new Map();
  for (const [k, c] of a)
    for (const [l, d] of b) {
      const f = exps(l);
      r = padd(r, mono(c * d, exps(k).map((x, i) => x + f[i])));
    }
  return r;
}
function pdiff(a: Poly, i: number): Poly {
  let r: Poly = new Map();
  for (const [k, c] of a) {
    const e = exps(k);
    if (e[i] > 0) r = padd(r, mono(c * e[i], e.map((x, j) => x - (j === i ? 1 : 0))));
  }
  return r;
}
/** 把多项式里的第 i 个变量换成 F[i]，得到 m 个变量的多项式。 */
function subst(a: Poly, F: Poly[], m: number): Poly {
  let r: Poly = new Map();
  for (const [k, c] of a) {
    let t = mono(c, Array(m).fill(0));
    exps(k).forEach((p, i) => {
      for (let j = 0; j < p; j++) t = pmul(t, F[i]);
    });
    r = padd(r, t);
  }
  return r;
}

// ---- 形式：递增的下标组 → 多项式 ----
type Form = Map<string, Poly>;
const isZero = (w: Form) => [...w.values()].every((p) => p.size === 0);
const idx = (k: string) => (k === '' ? [] : k.split(',').map(Number));
/** 把一组下标排成递增的，附正负号；有重复时返回 null。 */
function sortSign(ix: number[]): [string, number] | null {
  if (new Set(ix).size < ix.length) return null;
  let inv = 0;
  for (let a = 0; a < ix.length; a++) for (let b = a + 1; b < ix.length; b++) if (ix[a] > ix[b]) inv++;
  return [[...ix].sort((x, y) => x - y).join(','), inv % 2 ? -1 : 1];
}
function put(w: Form, ix: number[], p: Poly, s = 1): void {
  const t = sortSign(ix);
  if (t) w.set(t[0], padd(w.get(t[0]) ?? new Map(), p, s * t[1]));
}
function wedge(a: Form, b: Form): Form {
  const r: Form = new Map();
  for (const [i, p] of a) for (const [j, q] of b) put(r, [...idx(i), ...idx(j)], pmul(p, q));
  return r;
}
function minus(a: Form, b: Form): Form {
  const r: Form = new Map(a);
  for (const [i, p] of b) put(r, idx(i), p, -1);
  return r;
}
function d(w: Form, n: number): Form {
  const r: Form = new Map();
  for (const [i, p] of w) for (let j = 0; j < n; j++) put(r, [j, ...idx(i)], pdiff(p, j));
  return r;
}
function pullback(w: Form, F: Poly[], m: number): Form {
  let r: Form = new Map();
  for (const [i, p] of w) {
    let t: Form = new Map([['', subst(p, F, m)]]);
    for (const a of idx(i)) t = wedge(t, d(new Map([['', F[a]]]), m));
    r = minus(r, new Map([...t].map(([k, q]) => [k, padd(new Map(), q, -1)])));
  }
  return r;
}

let seed = 20261223;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const randInt = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
function randPoly(n: number, deg = 2): Poly {
  let r: Poly = new Map();
  for (let t = 0; t < 3; t++) {
    const e = Array<number>(n).fill(0);
    for (let s = randInt(0, deg); s > 0; s--) e[randInt(0, n - 1)]++;
    r = padd(r, mono(randInt(-3, 3), e));
  }
  return r;
}
function randForm(n: number, k: number): Form {
  const w: Form = new Map();
  for (let c = 0; c < 2 ** n; c++) {
    const ix = Array.from({ length: n }, (_x, i) => i).filter((i) => (c >> i) & 1);
    if (ix.length === k) put(w, ix, randPoly(n));
  }
  return w;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.exterior-derivative',
  notes: {
    p1: '在三个坐标平面里各取边长 0.002 的小方格，照 y→z、z→x、x→y 的方向绕一圈，沿边积分再除以面积。',
    p2: '在 R^2 到 R^5 上随机取多项式系数的形式，精确算。闭的形式局部都是恰当的，三条等式又只看一点附近，所以闭的取成随机形式的微分再加常系数的形式。C 的反例是 dz + x dy；D 的反例是 (1+x^2) dy 乘 1/(1+x^2)。',
    p3: '温度 T 和 T−δ 之间的小循环：净电功 dq·ΔE，两条不放电的边上换的热互相抵消（电动势对温度是一次的），高温处吸的热是净功乘 T/δ。隔热时这份热由 2500 焦每开付出，切成许多小份，用中点法累加，温度一直在 15 到 25 摄氏度之间。把温度当作不变（−0.8587）也判对。正负号弄反（0.86）、用摄氏度（−0.07）、填等温时吸的热（−2.15）、差一个末位（−0.85、−0.87）都判错。',
    p4: '半径 2 到 8 米之间摆动、方位角中途倒退两次的路，用中点法积分；换三条路，结果都一样。只算两圈（7.94）、漏掉半径一项（8.48）、把四分之一圈的方向弄反（6.997）都和答案分得开。',
  },
  compute() {
    // ---- p1 ----
    const omega = ([x, y, z]: number[]) => [x * x * y, x * z, x * y * z];
    const at = [2, 1, 3];
    const loop = (i: number, j: number) => {
      const h = 0.002;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) =>
        at.map((c, m) => c + (m === i ? (s * h) / 2 : 0) + (m === j ? (t * h) / 2 : 0)));
      let sum = 0;
      for (let e = 0; e < 4; e++) {
        const [a, b] = [corners[e], corners[(e + 1) % 4]];
        const M = 20;
        for (let s = 0; s < M; s++) {
          const v = omega(a.map((c, m) => c + ((s + 0.5) / M) * (b[m] - c)));
          sum += v.reduce((acc, w, m) => acc + (w * (b[m] - a[m])) / M, 0);
        }
      }
      return sum / (h * h);
    };
    const p1 = [loop(1, 2), loop(2, 0), loop(0, 1)].map((v) => {
      if (Math.abs(v - Math.round(v)) > 1e-4) throw new Error(`p1：${v} 不靠近整数`);
      return Math.round(v);
    });

    // ---- p2 ----
    const ok = { A: true, B: true, C: true, D: true, E: true };
    const constForm = (n: number, k: number): Form =>
      new Map([...randForm(n, k)].map(([i]) => [i, mono(randInt(-2, 2), Array(n).fill(0))]));
    const closed = (n: number, k: number) => minus(d(randForm(n, k - 1), n), constForm(n, k));
    for (let trial = 0; trial < 40; trial++) {
      const n = randInt(2, 5);
      const [k, l] = [randInt(1, 2), randInt(1, 2)];
      const [a, b] = [closed(n, k), closed(n, l)];
      if (!isZero(d(a, n)) || !isZero(d(b, n))) throw new Error('p2：取的不是闭形式');
      if (!isZero(d(wedge(a, b), n))) ok.A = false;
      const w = closed(n, 1);
      const f: Form = new Map([['', randPoly(n)]]);
      if (!isZero(minus(d(wedge(f, w), n), wedge(d(f, n), w)))) ok.B = false;
      // E：η 是原来的原形式，拉回以后 F*η 是不是 F*(dη) 的原形式
      const m = randInt(1, 3);
      const F = Array.from({ length: n }, () => randPoly(m, 2));
      const eta = randForm(n, randInt(0, 1));
      if (!isZero(minus(pullback(d(eta, n), F, m), d(pullback(eta, F, m), m)))) ok.E = false;
    }
    const contact: Form = new Map([['2', mono(1, [0, 0, 0])], ['1', mono(1, [1, 0, 0])]]);
    if (!isZero(wedge(contact, d(contact, 3)))) ok.C = false;
    const g = padd(mono(1, [0, 0]), mono(1, [2, 0])); // 1 + x^2，处处不为零
    const notClosed: Form = new Map([['1', g]]);
    // 乘 1/(1+x^2) 以后就是 dy
    if (!isZero(d(notClosed, 2)) && isZero(d(new Map([['1', mono(1, [0, 0])]]), 2))) ok.D = false;
    const p2 = Object.values(ok).flatMap((v, i) => (v ? [i + 1] : []));

    // ---- p3 ----
    const emf = (T: number) => 2.048 + ((T - 288.15) * (2.05 - 2.048)) / 10;
    const [start, charge, heatPerKelvin] = [298.15, 3.6e4, 2500];
    // 保持温度 T 放出 dq 要吸的热：在 T 放电、在 T−δ 充回去，净电功是这份热的 δ/T
    const heatIn = (T: number, dq: number, delta: number) => (dq * (emf(T) - emf(T - delta)) * T) / delta;
    const cool = (steps: number, delta: number) => {
      const dq = charge / steps;
      let T = start;
      for (let k = 0; k < steps; k++) {
        const mid = T - heatIn(T, dq, delta) / heatPerKelvin / 2;
        T -= heatIn(mid, dq, delta) / heatPerKelvin;
      }
      return T - start;
    };
    const drops = [cool(2_000, 5), cool(2_000, 1), cool(20_000, 1)];
    if (Math.max(...drops) - Math.min(...drops) > 1e-7) throw new Error(`p3：随温差、份数变 ${drops}`);
    const p3 = drops[0];

    // ---- p4 ----
    const climb = (radius: (s: number) => number, angle: (s: number) => number) => {
      const M = 400_000;
      const pt = (s: number) => [radius(s) * Math.cos(angle(s)), radius(s) * Math.sin(angle(s))];
      let sum = 0;
      let [x0, y0] = pt(0);
      for (let k = 1; k <= M; k++) {
        const [x1, y1] = pt(k / M);
        const [x, y, dx, dy] = [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0];
        sum += (0.6 * (x * dy - y * dx)) / (x * x + y * y) + (0.1 * (x * dx + y * dy)) / Math.hypot(x, y);
        [x0, y0] = [x1, y1];
      }
      if (Math.hypot(x0, y0 - 7) > 1e-9) throw new Error('p4：没有走到 (0,7)');
      return sum;
    };
    const total = 2 * Math.PI * 2.25;
    const routes = [
      climb((s) => 3 + 4 * s, (s) => total * s),
      climb((s) => 3 + 4 * s + 0.9 * Math.sin(6 * Math.PI * s), (s) => total * s),
      climb((s) => 3 + 4 * s * s - 0.8 * Math.sin(2 * Math.PI * s), (s) => total * s + 2 * Math.sin(4 * Math.PI * s)),
    ];
    if (Math.max(...routes) - Math.min(...routes) > 1e-6) throw new Error(`p4：随路变 ${routes}`);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: round(p3) },
      p4: { type: 'number', value: round(routes[0]) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
