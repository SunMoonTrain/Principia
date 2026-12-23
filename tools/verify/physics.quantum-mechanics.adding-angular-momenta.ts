// 独立验算 physics.quantum-mechanics.adding-angular-momenta 的 p1–p4（简单题、中等题）。
// 不用讲解里「½(j(j+1)−…)」和克莱布什-戈尔丹系数的式子：
// 每份角动量由升降算符写成矩阵，合起来用张量积拼成大矩阵，直接用雅可比旋转求本征值、本征矢；
// p1、p3 的能级就是作用矩阵的本征值，重数由数出来的个数定；
// p2 逐项算：状态取随机的、测量照「投影再归一化」逐次做，对易子直接算矩阵；
// p4 在 10 维里把 J² 的本征子空间投影出来，再投影到自旋朝上；另外逐次抽样。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.adding-angular-momenta.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Mat = number[][];
type Vec = number[];
const zero = (n: number): Mat => Array.from({ length: n }, () => new Array<number>(n).fill(0));
const eye = (n: number): Mat => zero(n).map((r, i) => r.map((_, k) => (i === k ? 1 : 0)));
const mm = (a: Mat, b: Mat): Mat => a.map((r) => b[0]!.map((_, k) => r.reduce((s, x, i) => s + x * b[i]![k]!, 0)));
const lin = (p: number, a: Mat, q: number, b: Mat): Mat => a.map((r, i) => r.map((x, k) => p * x + q * b[i]![k]!));
const T = (a: Mat): Mat => a[0]!.map((_, k) => a.map((r) => r[k]!));
const kron = (a: Mat, b: Mat): Mat => a.flatMap((ra) => b.map((rb) => ra.flatMap((x) => rb.map((y) => x * y))));
const dot = (u: Vec, v: Vec): number => u.reduce((s, x, i) => s + x * v[i]!, 0);
const unit = (v: Vec): Vec => v.map((x) => x / Math.sqrt(dot(v, v)));
const biggest = (a: Mat): number => Math.max(...a.flat().map(Math.abs));

let seed = 31261224;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** 一架 2j+1 级的梯子，基矢从 m=j 往下排，以 ħ 为单位。升算符的系数由 J₋J₊ 逐级递推出来。 */
function ladder(j: number): { z: Mat; up: Mat; n: number } {
  const n = Math.round(2 * j) + 1;
  const [z, up] = [zero(n), zero(n)];
  let c2 = 0; // |J₊|j,m⟩|²，从顶上往下：[J₊,J₋]=2J_z 给出 c²(m−1)=c²(m)+2m
  for (let i = 0; i < n; i++) {
    const m = j - i;
    z[i]![i] = m;
    if (i > 0) up[i - 1]![i] = Math.sqrt(c2);
    c2 += 2 * m;
  }
  check(Math.abs(c2) < 1e-9, '梯子正好在 m=−j 断掉');
  return { z, up, n };
}
/** 两份合起来：只管一份的算符、点积、总角动量的平方（都是实矩阵）。 */
function couple(j1: number, j2: number) {
  const [a, b] = [ladder(j1), ladder(j2)];
  const z1 = kron(a.z, eye(b.n));
  const z2 = kron(eye(a.n), b.z);
  const u1 = kron(a.up, eye(b.n));
  const u2 = kron(eye(a.n), b.up);
  const up = lin(1, u1, 1, u2);
  const z = lin(1, z1, 1, z2);
  const x = lin(0.5, up, 0.5, T(up));
  const sq = (u: Mat, w: Mat): Mat => lin(1, lin(0.5, mm(u, T(u)), 0.5, mm(T(u), u)), 1, mm(w, w));
  // 1x·2x+1y·2y = ½(1₊2₋+1₋2₊)
  const dotp = lin(1, lin(0.5, mm(u1, T(u2)), 0.5, mm(T(u1), u2)), 1, mm(z1, z2));
  return { z1, z2, z, x, up, dotp, J2: sq(up, z), n: a.n * b.n };
}
/** 实对称矩阵的雅可比旋转：返回按本征值从小到大排的 [本征值, 本征矢]。 */
function eigen(m: Mat): [number, Vec][] {
  const n = m.length;
  const a = m.map((r) => [...r]);
  const v = eye(n);
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = a[p]![q]!;
        off += apq * apq;
        if (Math.abs(apq) < 1e-15) continue;
        const th = 0.5 * Math.atan2(2 * apq, a[q]![q]! - a[p]![p]!);
        const [c, s] = [Math.cos(th), Math.sin(th)];
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
          const [g, h] = [v[k]![p]!, v[k]![q]!];
          v[k]![p] = c * g - s * h;
          v[k]![q] = s * g + c * h;
        }
      }
    if (off < 1e-26) break;
  }
  return a.map((r, i): [number, Vec] => [r[i]!, v.map((w) => w[i]!)]).sort((s, t) => s[0] - t[0]);
}
/** 把相等的本征值归成一组。 */
function levels(m: Mat): { value: number; space: Vec[] }[] {
  const out: { value: number; space: Vec[] }[] = [];
  for (const [e, w] of eigen(m)) {
    const last = out[out.length - 1];
    if (last && Math.abs(last.value - e) < 1e-8) last.space.push(w);
    else out.push({ value: e, space: [w] });
  }
  return out;
}
const project = (space: Vec[], v: Vec): Vec =>
  space.reduce<Vec>((s, e) => s.map((x, i) => x + dot(e, v) * e[i]!), v.map(() => 0));
/** 理想测量一次：照概率挑一个读数，返回读数和归一化以后的状态。 */
function measure(m: Mat, v: Vec): [number, Vec] {
  const ls = levels(m);
  let r = uniform();
  for (const l of ls) {
    const w = project(l.space, v);
    r -= dot(w, w);
    if (r < 0) return [l.value, unit(w)];
  }
  const l = ls[ls.length - 1]!;
  return [l.value, unit(project(l.space, v))];
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.adding-angular-momenta',
  notes: {
    p1: '4×4 作用矩阵的本征值：一个 −3/4、三个 +1/4（以 Aħ² 为单位）。低 1065.3 MHz，填 1065 判对；填两级的间隔 1420.4、一半 710.2、三重态升的 355.1 都判错。',
    p2: '随机取三重态 2000 个，绝大多数纠缠（A 错）；B 的状态在 S²=2 的子空间里（B 对）；点积和总自旋的 x 分量的对易子矩阵是 0（C 对）；单态先测 S1z 再测 S²，4000 次里约一半读到 0（D 错）；3/2 配 1 有三个本征值，最小 3/4（E 对）。',
    p3: '6×6 矩阵：上面四个 +1/2，下面两个 −1。间隔 326.87、上移 108.96，填 327、109 判对；漏掉 3/2 的 217.9、163.4、照氢的 1/4 算的 54.5 或 81.7 都判错。',
    p4: '10 维里投影，8/25=0.32；抽样一致。忘了第一次测量会改变状态得 0，当成各半得 0.5，只算一条路得 0.16，都判错。',
  },
  compute() {
    const half = couple(0.5, 0.5);

    // ---------- p1 ----------
    const h = levels(half.dotp);
    check(h.length === 2 && h[0]!.space.length === 1 && h[1]!.space.length === 3, 'p1：下面 1 个，上面 3 个');
    const aH = 1420.4 / (h[1]!.value - h[0]!.value);
    const lower = -h[0]!.value * aH;

    // ---------- p2 ----------
    const s = levels(half.J2);
    const [singlet, triplet] = [s[0]!, s[1]!];
    check(Math.abs(singlet.value) < 1e-9 && Math.abs(triplet.value - 2) < 1e-9, 'p2：S² 的本征值是 0 和 2');
    let entangled = 0;
    for (let t = 0; t < 2000; t++) {
      const v = unit(project(triplet.space, Array.from({ length: 4 }, () => 2 * uniform() - 1)));
      if (Math.abs(v[0]! * v[3]! - v[1]! * v[2]!) > 1e-6) entangled++;
    }
    const A = entangled === 0;
    const b = [0.5, 0.5, 0.5, 0.5];
    const inTriplet = project(triplet.space, b);
    const B = Math.abs(dot(inTriplet, inTriplet) - 1) < 1e-12;
    const Cc = biggest(lin(1, mm(half.dotp, half.x), -1, mm(half.x, half.dotp))) < 1e-12;
    let zeros = 0;
    for (let t = 0; t < 4000; t++) {
      const [, after] = measure(half.z1, singlet.space[0]!);
      if (Math.abs(measure(half.J2, after)[0]) < 1e-6) zeros++;
    }
    check(Math.abs(zeros / 4000 - 0.5) < 0.04, 'p2 D：约一半读到 0');
    const D = zeros === 4000;
    const three = levels(couple(1.5, 1).J2);
    const E = three.length === 3 && Math.abs(three[0]!.value - 0.75) < 1e-9;

    // ---------- p3 ----------
    const d = levels(couple(0.5, 1).dotp);
    check(d.length === 2 && d[0]!.space.length === 2 && d[1]!.space.length === 4, 'p3：下面 2 个，上面 4 个');
    const aD = (aH * 0.857) / 5.586;
    const split = (d[1]!.value - d[0]!.value) * aD;
    const rise = d[1]!.value * aD;

    // ---------- p4 ----------
    const c = couple(2, 0.5);
    const start = new Array<number>(c.n).fill(0);
    start[1] = 1; // m_l=2（第 0 块）、自旋朝下（第 1 个）
    const upSpace = eye(c.n).filter((_, i) => i % 2 === 0);
    const js = levels(c.J2);
    check(js.length === 2 && js[0]!.space.length === 4 && js[1]!.space.length === 6, 'p4：4 个和 6 个');
    let pUp = 0;
    for (const l of js) {
      const w = project(l.space, start); // 不归一化：长度的平方就是这条路的概率
      const u = project(upSpace, w);
      pUp += dot(u, u);
    }
    let n = 0;
    for (let t = 0; t < 4000; t++) {
      const [, after] = measure(c.J2, start);
      const u = project(upSpace, after);
      if (uniform() < dot(u, u)) n++;
    }
    check(Math.abs(n / 4000 - pUp) < 0.03, 'p4：抽样一致');

    // 题面的位数填进去判对，常见错法判错（容差照 problems.yaml：没写的是默认 0.1%）
    const ok = (x: number, a: number, abs = 0, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
    check(ok(1065, lower) && ![1420.4, 710.2, 355.1].some((x) => ok(x, lower)), 'p1：容差');
    check(ok(327, split) && ok(109, rise), 'p3：容差');
    check(![217.9, 163.4].some((x) => ok(x, split, 0, 5e-3)) && ![54.5, 81.7, 163.4, 217.9].some((x) => ok(x, rise, 0, 5e-3)), 'p3：常见的错判错');
    check(ok(0.32, pUp, 5e-4) && ![0, 0.5, 0.16, 0.2, 0.8].some((x) => ok(x, pUp, 5e-4)), 'p4：容差');

    return {
      p1: { type: 'number', value: lower },
      p2: { type: 'choice', value: chosen([A, B, Cc, D, E]) },
      p3: { type: 'tuple', value: [split, rise] },
      p4: { type: 'number', value: pUp },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
