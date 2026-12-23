// 独立验算 physics.quantum-mechanics.angular-momentum 的 p1–p4（简单题、中等题）。
// 不套讲解的谱定理、升降系数一步代入：
// p1 把 L = −iħ r×∇ 直接作用在多项式 (x+iy)^l 上求本征值，再逐级比能量；
// p2 在 l = 1、2、3 的矩阵上逐条找反例（矩阵由调和多项式上的求导得来，不套升降系数）；
// p3 在球面上做数值积分：沿 x 轴的本征函数由坐标轮换得到，和状态求内积；
// p4 两级能量的比定出 j；硬球的转动惯量用薄片求和得来，不直接套 2/5。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.angular-momentum.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const abs2 = (a: C): number => a[0] ** 2 + a[1] ** 2;

// ---------- 多项式：键 "a,b,c" 代表 x^a y^b z^c ----------
type Poly = Map<string, C>;
const put = (p: Poly, k: number[], c: C): void => {
  const key = k.join(',');
  p.set(key, add(p.get(key) ?? [0, 0], c));
};
/** 分量 i（0、1、2 即 x、y、z）：L_i f = −i (r_j ∂_k − r_k ∂_j) f，以 ħ 为单位。 */
function L(i: number, p: Poly): Poly {
  const [j, k] = [(i + 1) % 3, (i + 2) % 3];
  const out: Poly = new Map();
  for (const [key, c] of p) {
    const e = key.split(',').map(Number);
    for (const [up, down, s] of [[j, k, 1], [k, j, -1]] as const) {
      if (e[down] === 0) continue;
      const n = [...e];
      n[down]! -= 1;
      n[up]! += 1;
      put(out, n, mul(c, [0, -s * e[down]!]));
    }
  }
  return out;
}
const lin = (terms: [C, Poly][]): Poly => {
  const out: Poly = new Map();
  for (const [c, p] of terms) for (const [k, v] of p) put(out, k.split(',').map(Number), mul(c, v));
  return out;
};
const L2 = (p: Poly): Poly => lin([0, 1, 2].map((i) => [[1, 0], L(i, L(i, p))]));
const plus = (p: Poly): Poly => lin([[[1, 0], L(0, p)], [[0, 1], L(1, p)]]);
const minus = (p: Poly): Poly => lin([[[1, 0], L(0, p)], [[0, -1], L(1, p)]]);
const size = (p: Poly): number => Math.sqrt([...p.values()].reduce((s, c) => s + abs2(c), 0));
/** f = λ g 时返回 λ，不成比例返回 null。 */
function ratio(f: Poly, g: Poly): C | null {
  let best = '';
  for (const [k, c] of g) if (!best || abs2(c) > abs2(g.get(best)!)) best = k;
  const d = g.get(best)!;
  const lam = mul(f.get(best) ?? [0, 0], [d[0] / abs2(d), -d[1] / abs2(d)]);
  return size(lin([[[1, 0], f], [[-lam[0], -lam[1]], g]])) < 1e-8 * size(g) ? lam : null;
}
/** (x+iy)^l */
function top(l: number): Poly {
  const out: Poly = new Map();
  let bin = 1;
  for (let k = 0; k <= l; k++) {
    const ph: C[] = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    put(out, [l - k, k, 0], [ph[k % 4]![0] * bin, ph[k % 4]![1] * bin]);
    bin = (bin * (l - k)) / (k + 1);
  }
  return out;
}

// ---------- 球面上的内积：cosθ 用高斯点，φ 用等分点 ----------
function gauss(n: number): [number[], number[]] {
  const xs: number[] = [];
  const ws: number[] = [];
  for (let i = 0; i < n; i++) {
    let x = Math.cos((Math.PI * (i + 0.75)) / (n + 0.5));
    let dp = 0;
    for (let it = 0; it < 50; it++) {
      let [p0, p1] = [1, x];
      for (let k = 2; k <= n; k++) [p0, p1] = [p1, ((2 * k - 1) * x * p1 - (k - 1) * p0) / k];
      dp = (n * (x * p1 - p0)) / (x * x - 1);
      x -= p1 / dp;
    }
    xs.push(x);
    ws.push(2 / ((1 - x * x) * dp * dp));
  }
  return [xs, ws];
}
const [GX, GW] = gauss(12);
type F = (x: number, y: number, z: number) => C;
function sphere(f: F, g: F): C {
  let s: C = [0, 0];
  const n = 24;
  GX.forEach((z, i) => {
    const r = Math.sqrt(1 - z * z);
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * k) / n;
      const v = mul(conj(f(r * Math.cos(a), r * Math.sin(a), z)), g(r * Math.cos(a), r * Math.sin(a), z));
      const w = (GW[i]! * 2 * Math.PI) / n;
      s = add(s, [w * v[0], w * v[1]]);
    }
  });
  return s;
}
const asF = (p: Poly): F => (x, y, z) => {
  let s: C = [0, 0];
  for (const [k, c] of p) {
    const [a, b, d] = k.split(',').map(Number) as [number, number, number];
    const v = x ** a * y ** b * z ** d;
    s = add(s, [c[0] * v, c[1] * v]);
  }
  return s;
};
/** 从 (x+iy)^l 一级一级降，各自归一化：给出这 2l+1 个状态，次序 m = l … −l。 */
function tower(l: number): Poly[] {
  const out: Poly[] = [];
  let p = top(l);
  for (let k = 0; k <= 2 * l; k++) {
    const n = Math.sqrt(sphere(asF(p), asF(p))[0]);
    p = lin([[[1 / n, 0], p]]);
    out.push(p);
    p = minus(p);
  }
  check(size(p) < 1e-9, `l=${l}：降 2l+1 次得零`);
  return out;
}
/** 算符的矩阵元，用球面积分求。 */
const matrix = (l: number, op: (p: Poly) => Poly): C[][] => {
  const t = tower(l);
  return t.map((a) => t.map((b) => sphere(asF(a), asF(op(b)))));
};
const act = (m: C[][], v: C[]): C[] => m.map((r) => r.reduce<C>((s, x, j) => add(s, mul(x, v[j]!)), [0, 0]));

let seed = 31;
const rnd = (): number => {
  seed = (seed * 48271) % 2147483647;
  return (2 * seed) / 2147483647 - 1;
};
/** 行列式（高斯消元），判断某数是不是本征值。 */
function detAbs(m: C[][]): number {
  const a = m.map((r) => r.map((x) => [...x] as C));
  let d = 1;
  for (let c = 0; c < a.length; c++) {
    let p = c;
    for (let r = c; r < a.length; r++) if (abs2(a[r]![c]!) > abs2(a[p]![c]!)) p = r;
    [a[c], a[p]] = [a[p]!, a[c]!];
    const pv = a[c]![c]!;
    d *= Math.sqrt(abs2(pv));
    if (abs2(pv) < 1e-30) return 0;
    for (let r = c + 1; r < a.length; r++) {
      const q = mul(a[r]![c]!, [pv[0] / abs2(pv), -pv[1] / abs2(pv)]);
      a[r] = a[r]!.map((x, j) => add(x, mul([-q[0], -q[1]], a[c]![j]!)));
    }
  }
  return d;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.angular-momentum',
  notes: {
    p1: '(x+iy)^l 直接求导得 L² = l(l+1)、L_z = l，升一次得零（所以是这一档的顶）。24·25·7.32 meV = 4.392 eV，25·26·7.32 meV = 4.758 eV，所以 24；夹角 11.537°。用 l² 比（得 24，但夹角 0°）、用 25（11.310°）、余弦当正弦（78.5°）、弧度 0.201 都判错。',
    p2: 'A：l=1 的 L_x、L_z 没有公共的本征态（同时取到任一对本征值时 ‖(L_x−a)v‖²+‖(L_z−b)v‖² 的最小本征值都大于 0），错；B：l=3 沿 200 个随机方向的分量只在整数处行列式为 0，在 5/2 处不是，对；C：l=2、m=0 里 L_x² 的平均是 3，不是 0，错；D：只由 l=3 那 7 个多项式张成的状态空间对三个分量封闭，J² 只有 12，错；E：l=1、2、3 里随机叠加（同一个 l、不同 m），升完仍是本征态、本征值不变，对。',
    p3: '球面数值积分得 0.728553、0.25、0.0214466。忘了相干（把两份概率相加）得 0.375、0.25、0.375；丢掉归一化的 1/√2 得 1.457、0.5、0.0429；次序颠倒，都判错。',
    p4: '能量的比 6.837，j(j+1) 约 41.0，最近的偶数 j 是 6（42）；硬球的转动惯量用薄片求和得来。I/I₀ = 0.53035。漏掉 ½（I 大一倍）得 1.06，拿 307 keV 和 j=6 算得 0.543，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    let lmax = 0;
    for (let l = 0; l < 40; l++) {
      const p = top(l);
      const e2 = l === 0 ? [0, 0] : ratio(L2(p), p)!;
      const ez = l === 0 ? [0, 0] : ratio(L(2, p), p)!;
      if (l <= 26) check(Math.abs(e2[0]! - l * (l + 1)) < 1e-6 && Math.abs(ez[0]! - l) < 1e-6, `p1：l=${l} 的本征值`);
      if (l <= 26) check(size(plus(p)) < 1e-6 * size(p), 'p1：已经是最高的一级');
      if (l > 26) break;
      if (7.32e-3 * e2[0]! <= 4.48) lmax = l;
    }
    const t1 = top(lmax);
    const alpha = (Math.acos(ratio(L(2, t1), t1)![0] / Math.sqrt(ratio(L2(t1), t1)![0])) * 180) / Math.PI;

    // ---------- p2 ----------
    const M = [1, 2, 3].map((l) => [0, 1, 2].map((i) => matrix(l, (p) => L(i, p))));
    // A：(L_x−a)²+(L_z−b)² 的行列式处处不是 0，就没有公共本征态
    let a = false;
    for (let p = -1; p <= 1; p++)
      for (let q = -1; q <= 1; q++) {
        const [X, Z] = [M[0]![0]!, M[0]![2]!];
        const sh = (m: C[][], s: number): C[][] => m.map((r, i) => r.map((x, j) => (i === j ? [x[0] - s, x[1]] : x) as C));
        const sq = (m: C[][]): C[][] => m.map((_, i) => m.map((_, j) => m.reduce<C>((s, _r, k) => add(s, mul(m[i]![k]!, m[k]![j]!)), [0, 0])));
        const [u, v] = [sq(sh(X, p)), sq(sh(Z, q))];
        if (detAbs(u.map((r, i) => r.map((x, j) => add(x, v[i]![j]!)))) < 1e-6) a = true;
      }
    // B
    let b = true;
    for (let t = 0; t < 200; t++) {
      const n = [rnd(), rnd(), rnd()];
      const len = Math.hypot(...n);
      const N = M[2]![0]!.map((r, i) => r.map((_, j) => n.reduce<C>((s, x, k) => add(s, mul([x / len, 0], M[2]![k]![i]![j]!)), [0, 0])));
      const at = (s: number): number => detAbs(N.map((r, i) => r.map((x, j) => (i === j ? [x[0] - s, x[1]] : x) as C)));
      for (let m = -3; m <= 3; m++) check(at(m) < 1e-6, 'p2 B：整数 m 都是本征值');
      if (at(2.5) < 1e-3) b = false;
    }
    // C
    const v0: C[] = [0, 0, 1, 0, 0].map((x) => [x, 0]);
    const lx = act(M[1]![0]!, v0);
    const c = lx.reduce((s, x) => s + abs2(x), 0) < 1e-9;
    check(Math.abs(lx.reduce((s, x) => s + abs2(x), 0) - 3) < 1e-9, 'p2 C：L_x² 的平均是 3');
    // D：l=3 的 7 个状态对三个分量封闭（矩阵元的平方和等于像的长度平方），里面 J² 只有 12
    const t3 = tower(3);
    let d = false;
    for (const s of t3) {
      check(Math.abs(ratio(L2(s), s)![0] - 12) < 1e-8, 'p2 D：J² 只有 12');
      for (let i = 0; i < 3; i++) {
        const im = L(i, s);
        const inside = t3.reduce((w, u) => w + abs2(sphere(asF(u), asF(im))), 0);
        if (Math.abs(inside - sphere(asF(im), asF(im))[0]) > 1e-8) d = true;
      }
    }
    // E
    let e = true;
    for (const l of [1, 2, 3])
      for (let k = 0; k < 20; k++) {
        const psi = lin(tower(l).map((s) => [[rnd(), rnd()], s]));
        const up = plus(psi);
        const lam = ratio(L2(up), up);
        if (!lam || Math.abs(lam[0] - l * (l + 1)) > 1e-7) e = false;
      }

    // ---------- p3 ----------
    const y1 = Math.sqrt(3 / (8 * Math.PI));
    const y0 = Math.sqrt(3 / (4 * Math.PI));
    const psi: F = (x, y, z) => [(-y1 * x + y0 * z) / Math.SQRT2, (-y1 * y) / Math.SQRT2];
    check(Math.abs(sphere(psi, psi)[0] - 1) < 1e-12, 'p3：已归一化');
    // 沿 x 轴的本征函数：把 (x,y,z) 换成 (y,z,x)
    const along: F[] = [
      (_x, y, z) => [-y1 * y, -y1 * z],
      (x) => [y0 * x, 0],
      (_x, y, z) => [y1 * y, -y1 * z],
    ];
    const p3 = along.map((f) => abs2(sphere(f, psi)));
    check(Math.abs(p3[0]! + p3[1]! + p3[2]! - 1) < 1e-12, 'p3：概率加起来是 1');

    // ---------- p4 ----------
    let j = 0;
    for (let k = 2; k <= 12; k += 2) if (Math.abs((k * (k + 1)) / 6 - 307 / 44.9) < Math.abs((j * (j + 1)) / 6 - 307 / 44.9)) j = k;
    // 均匀硬球绕 z 轴：∫ ½ r⁴ π ρ dz（薄圆片 ½ m r²）
    const n = 20000;
    let mass = 0;
    let inertia = 0;
    for (let k = 0; k < n; k++) {
      const z = -1 + (2 * (k + 0.5)) / n;
      mass += 1 - z * z;
      inertia += 0.5 * (1 - z * z) ** 2;
    }
    const R = 1.2 * 238 ** (1 / 3);
    const I0 = (inertia / mass) * 238 * 931.5 * R * R; // MeV·fm²（乘 1/c²）
    const I = (6 * 197.3 ** 2) / (2 * 0.0449);
    // 照题面位数填的数要判对，常见的错答案要判错（容差照题目写的 rel 5e-3）
    const near = (want: number[], got: number[]): boolean => want.every((w, i) => Math.abs(got[i]! - w) <= 5e-3 * Math.abs(w));
    const a1 = [lmax, alpha];
    check(near(a1, [24, 11.5]), 'p1：照题面填判对');
    check(![[24, 0], [25, 11.3], [24, 78.5], [24, 0.201]].some((x) => near(a1, x)), 'p1：错答案判错');
    check(near(p3, [0.729, 0.25, 0.0214]), 'p3：照题面填判对');
    check(![[0.375, 0.25, 0.375], [1.46, 0.5, 0.0429], [0.0214, 0.25, 0.729], [0.25, 0.5, 0.25]].some((x) => near(p3, x)), 'p3：错答案判错');
    const a4 = [j, I / I0];
    check(near(a4, [6, 0.53]), 'p4：照题面填判对');
    check(![[6, 1.06], [6, 0.543], [6, 1.89], [6, 0.265], [5, 0.53]].some((x) => near(a4, x)), 'p4：错答案判错');
    return {
      p1: { type: 'tuple', value: [lmax, alpha] },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [j, I / I0] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
