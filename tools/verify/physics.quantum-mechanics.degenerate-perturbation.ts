// 独立验算 physics.quantum-mechanics.degenerate-perturbation 的 p1–p4（简单题、中等题）。
// 不套「在简并的状态里对角化」的结论：p1、p2 把 H₀ + λH′ 整个写成矩阵，求准确的本征值、本征态，再让 λ 变小读出斜率和极限；
// p3 的 9 × 9 矩阵元全由波函数在 (r, cosθ, φ) 上数值积分得到，不用题面给的数，再和题面的数对；
// p4 由量到的两级间隔二分出矩阵元，份额直接从本征矢量读。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.degenerate-perturbation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type M = number[][];

/** 实对称矩阵的本征值（从小到大）和本征矢量（vec[k] 是第 k 个），雅可比旋转。 */
function eigen(input: M): { val: number[]; vec: M } {
  const a = input.map((r) => [...r]);
  const n = a.length;
  const v: M = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 80; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const g = a[p]![q]!;
        off += g * g;
        if (Math.abs(g) < 1e-300) continue;
        const th = (a[q]![q]! - a[p]![p]!) / (2 * g);
        const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
          const [z, w] = [v[k]![p]!, v[k]![q]!];
          v[k]![p] = c * z - s * w;
          v[k]![q] = s * z + c * w;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
        }
      }
    if (off < 1e-30) break;
  }
  const order = a.map((_, i) => i).sort((i, j) => a[i]![i]! - a[j]![j]!);
  return { val: order.map((i) => a[i]![i]!), vec: order.map((i) => v.map((r) => r[i]!)) };
}

/** 厄米矩阵 A + iB 的本征值：写成两倍大的实对称矩阵，每个本征值出现两次。 */
const eigenH = (A: M, B: M): number[] => {
  const n = A.length;
  const big = Array.from({ length: 2 * n }, (_, i) =>
    Array.from({ length: 2 * n }, (_, j) => {
      const [r, c] = [i % n, j % n];
      if (i < n === j < n) return A[r]![c]!;
      return i < n ? -B[r]![c]! : B[r]![c]!;
    }),
  );
  return eigen(big).val.filter((_, i) => i % 2 === 0);
};

/** H₀ = diag(E0)、微扰 λW 的准确本征值和本征态。 */
const perturbed = (E0: number[], W: M, l: number) => eigen(W.map((r, i) => r.map((w, j) => l * w + (i === j ? E0[i]! : 0))));

const simpson = (f: (x: number) => number, a: number, b: number, n: number): number => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};

// 没有归一化的实波函数 ψ(x, y, z) = 径向多项式 × 实的角向多项式 × e^{−r/n}，长度以 a_μ 为单位；归一化数值做。
type Orbital = { n: number; name: string; f: (x: number, y: number, z: number, r: number) => number };
const n2: Orbital[] = [
  { n: 2, name: '2s', f: (_x, _y, _z, r) => 1 - r / 2 },
  { n: 2, name: '2px', f: (x) => x },
  { n: 2, name: '2py', f: (_x, y) => y },
  { n: 2, name: '2pz', f: (_x, _y, z) => z },
];
const n3: Orbital[] = [
  { n: 3, name: '3s', f: (_x, _y, _z, r) => 1 - (2 * r) / 3 + (2 * r * r) / 27 },
  { n: 3, name: '3pz', f: (_x, _y, z, r) => z * (1 - r / 6) },
  { n: 3, name: '3dz2', f: (_x, _y, z, r) => 3 * z * z - r * r },
  { n: 3, name: '3px', f: (x, _y, _z, r) => x * (1 - r / 6) },
  { n: 3, name: '3dxz', f: (x, _y, z) => x * z },
  { n: 3, name: '3py', f: (_x, y, _z, r) => y * (1 - r / 6) },
  { n: 3, name: '3dyz', f: (_x, y, z) => y * z },
  { n: 3, name: '3dxy', f: (x, y) => x * y },
  { n: 3, name: '3dx2y2', f: (x, y) => x * x - y * y },
];

// 四点高斯求积：对 cosθ 的 7 次以下多项式准确
const gauss: [number, number][] = [
  [Math.sqrt(3 / 7 - (2 / 7) * Math.sqrt(6 / 5)), (18 + Math.sqrt(30)) / 36],
  [Math.sqrt(3 / 7 + (2 / 7) * Math.sqrt(6 / 5)), (18 - Math.sqrt(30)) / 36],
];

/** ∭ f d³r，r 到 90；角向的被积函数是不超过 5 次的多项式，φ 取 8 个等距点、cosθ 取高斯点就准确。 */
function space(f: (x: number, y: number, z: number, r: number) => number): number {
  const phis = 8;
  const dirs = gauss.flatMap(([u, w]) => [u, -u].flatMap((c) => Array.from({ length: phis }, (_, k) => {
    const q = (2 * Math.PI * (k + 0.5)) / phis;
    const s = Math.sqrt(1 - c * c);
    return { x: s * Math.cos(q), y: s * Math.sin(q), z: c, w: (w * 2 * Math.PI) / phis };
  })));
  return simpson((r) => r * r * dirs.reduce((sum, d) => sum + d.w * f(r * d.x, r * d.y, r * d.z, r), 0), 0, 90, 3000);
}

/** 坐标 w 在一组状态里的矩阵；顺便核对它们两两正交。 */
function matrixOf(basis: Orbital[], w: (x: number, y: number, z: number) => number): M {
  const pair = (a: Orbital, b: Orbital, g: (x: number, y: number, z: number) => number) =>
    space((x, y, z, r) => a.f(x, y, z, r) * b.f(x, y, z, r) * g(x, y, z) * Math.exp(-r / a.n - r / b.n));
  const norm = basis.map((a) => Math.sqrt(pair(a, a, () => 1)));
  basis.forEach((a, i) => basis.forEach((b, j) => {
    if (i < j) check(Math.abs(pair(a, b, () => 1)) / (norm[i]! * norm[j]!) < 1e-6, `${a.name}、${b.name} 正交`);
  }));
  return basis.map((a, i) => basis.map((b, j) => pair(a, b, w) / (norm[i]! * norm[j]!)));
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.degenerate-perturbation',
  notes: {
    p1: '4 × 4 的准确本征值，λ 取 ±10⁻² 的差商给出 −1、2、9。λ = 1 时准确的移动是 −1.0112、2、8.9988 左右（第 4 个状态推的），四舍五入仍是这三个数。只看主对角元得 0、2、8；把虚数当成 0 或漏掉 i 的平方，都不是这三个。',
    p2: '五级（三级简并）的矩阵上让 λ 变小。A 三级一阶的斜率相同；B 准确的本征态趋于各基矢；C 给 Ĥ′ 加上 1.7 或 −2.3 再从头算，三个斜率各多这个常数（前半句对），准确的本征态和 λ 变小时的极限却都不变，不用重新挑（后半句错）；D 由波函数数值积分写出 x 的 4 × 4 矩阵，本征值仍是 ±3、0、0，2p_z 那一行全是 0；E 取 Â 是单位算符、Ĥ′ 是对角的，矩阵元是 0（错）。',
    p3: '9 × 9 矩阵元全部数值积分。大小和题面的 3√6、3√3、9/2 一致，本征值是 ±9、±9/2（各两个）、0（三个）。全距 18eℰa = 7.68 meV。只取一半 3.84、把 3s–3p 单独当两能级得 6.27、只用 m = ±1 得 3.84，都在容差以外。',
    p4: '由间隔二分得 50.72、份额由本征矢量得 0.5812，填 50.7、0.581。忘了除以 2 得 101、不计原来的差得 51.4、份额填成低的一级得 0.419，都在容差以外（51.4 和 50.7 差 1.3%）。',
  },
  compute() {
    // ---------- p1 ----------
    const A1 = [[0, 0, 0, 5], [0, 2, 0, 0], [0, 0, 8, 0], [5, 0, 0, 0]];
    const B1 = [[0, 0, 3, 0], [0, 0, 0, 0], [-3, 0, 0, 0], [0, 0, 0, 0]];
    const E1 = [0, 0, 0, 2000];
    const at = (l: number) => eigenH(A1.map((r, i) => r.map((v, j) => l * v + (i === j ? E1[i]! : 0))), B1.map((r) => r.map((v) => l * v)));
    const h = 1e-2;
    const [up, down] = [at(h), at(-h)];
    // λ < 0 时三级的次序倒过来
    const p1 = [0, 1, 2].map((i) => Math.round(((up[i]! - down[2 - i]!) / (2 * h)) * 1e5) / 1e5);
    const full = at(1).slice(0, 3);

    // ---------- p2 ----------
    const E0 = [0, 0, 0, 3, 5];
    const make = (block: M): M => {
      const W = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => (i < 3 && j < 3 ? block[i]![j]! : 0)));
      const mix = [[0.7, -0.4], [0.3, 0.9], [-0.5, 0.2]];
      mix.forEach((r, i) => r.forEach((v, j) => { W[i]![3 + j] = v; W[3 + j]![i] = v; }));
      W[3]![3] = 0.6;
      return W;
    };
    const slope = (W: M, l: number) => perturbed(E0, W, l).val.slice(0, 3).map((e) => e / l);
    const same = slope(make([[1.3, 0, 0], [0, 1.3, 0], [0, 0, 1.3]]), 1e-5);
    const a = same.every((s) => Math.abs(s - 1.3) < 1e-4);
    const diag = make([[0.5, 0, 0], [0, -0.8, 0], [0, 0, 1.1]]);
    const b = [0, 1, 2].every((k) => Math.max(...perturbed(E0, diag, 1e-5).vec[k]!.map(Math.abs)) > 1 - 1e-8);
    const gen = make([[0.2, 0.9, -0.3], [0.9, -0.4, 0.5], [-0.3, 0.5, 0.1]]);
    // C：整个 5 × 5 的 Ĥ′ 加上常数 k，重新求准确的能级和本征态。前半句要斜率各多 k，后半句要好的零级状态变了，两样都成立 C 才对
    const limit = (W: M) => perturbed(E0, W, 1e-6).vec.slice(0, 3).map((v) => v.slice(0, 3));
    const apart = (p: M, q: M) => Math.max(...p.map((v, k) => 1 - Math.abs(v.reduce((s, x, i) => s + x * q[k]![i]!, 0))));
    const [g0, slope0] = [limit(gen), slope(gen, 1e-5)];
    const shifted = [1.7, -2.3].map((k) => {
      const W = gen.map((r, i) => r.map((v, j) => v + (i === j ? k : 0)));
      const raised = slope(W, 1e-5).every((s, i) => Math.abs(s - slope0[i]! - k) < 1e-6);
      check(raised, 'p2 C：三个斜率各多这个常数');
      check(apart(perturbed(E0, gen, 0.1).vec, perturbed(E0, W, 0.1).vec) < 1e-10, 'p2 C：λ 不小时准确的本征态也不变');
      return { raised, drift: apart(g0, limit(W)) };
    });
    // 对照：换一个真的不同的微扰，同一个量法量得出好的零级状态变了
    check(apart(g0, limit(diag)) > 1e-2, 'p2 C：量法分得出两组不同的状态');
    const drift = Math.max(...shifted.map((t) => t.drift));
    const c = shifted.every((t) => t.raised) && drift > 1e-6;
    const [X, Z] = [matrixOf(n2, (x) => x), matrixOf(n2, (_x, _y, z) => z)];
    const [ex, ez] = [eigen(X).val, eigen(Z).val];
    const d = ex.every((e, i) => Math.abs(e - ez[i]!) < 1e-5) && X[3]!.every((v) => Math.abs(v) < 1e-6);
    agree(ez[3]!, 3, 'p2 D：n = 2 的本征值 3', 1e-5);
    // E：Â 取单位算符（和谁都对易），Ĥ′ 取 diag：两个正交的状态本征值相同，矩阵元却是 0
    const e = diag[0]![1] !== 0;
    const p2 = chosen([a, b, c, d, e]);

    // ---------- p3 ----------
    const Z3 = matrixOf(n3, (_x, _y, z) => z);
    agree(Math.abs(Z3[0]![1]!), 3 * Math.sqrt(6), 'p3：3s、3p', 1e-5);
    agree(Math.abs(Z3[1]![2]!), 3 * Math.sqrt(3), 'p3：3p、3d', 1e-5);
    agree(Math.abs(Z3[3]![4]!), 4.5, 'p3：m = ±1', 1e-5);
    check(Math.abs(Z3[0]![2]!) < 1e-6, 'p3：3s、3d 是 0');
    const z3 = eigen(Z3).val;
    const field = 2.6 * 1.44e-9 * 1e23 ** (2 / 3);
    const p3 = (z3[8]! - z3[0]!) * field * 5.29e-11 * 1e3;

    // ---------- p4 ----------
    const two = (W: number) => eigen([[0, W], [W, 16.7]]);
    const W4 = bisect((W) => two(W).val[1]! - two(W).val[0]! - 102.8, 1, 100);
    const share = two(W4).vec[1]![1]! ** 2;

    if (process.argv.includes('--show')) console.log({ p1, full, same, drift, ex, ez, X2s2px: X[0]![1], Z2s2pz: Z[0]![3], z3, field, p3, W4, share, abcde: [a, b, c, d, e] });
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [W4, share] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
