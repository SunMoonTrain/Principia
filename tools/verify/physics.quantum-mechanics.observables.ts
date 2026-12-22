// 独立验算 physics.quantum-mechanics.observables 的 p1–p4（简单题、中等题）。
// 不用「矩阵等于自己的共轭转置」「解特征方程」这些现成的式子：
// p1 把没给的那一列当未知数，只要求「任何状态里期望值是实数」，由几个状态定出未知数，再直接算；
// p2 在 2 到 5 维随机取算符和状态逐条找反例，圆环那一条用三个平面波 n = −1、0、1 张成的空间；
// p3 不求本征值，把实的归一化状态按角度扫一遍取能量平均的最小值，再由残差核对它是本征态；相位不同的状态另外扫一遍；
// p4 先在单位球面上扫出能量平均的最小值，再在和它垂直的圆上取极小、极大，照每个状态两个电子填。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.observables.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const abs = (a: C): number => Math.hypot(a[0], a[1]);

const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const len = (u: C[]): number => Math.sqrt(inner(u, u)[0]);
const scale = (c: C, u: C[]): C[] => u.map((x) => mul(c, x));
const vadd = (u: C[], v: C[]): C[] => u.map((x, i) => add(x, v[i]!));
const apply = (A: C[][], v: C[]): C[] => A.map((row) => row.reduce<C>((s, x, k) => add(s, mul(x, v[k]!)), [0, 0]));
const mean = (A: C[][], v: C[]): C => mul([1 / inner(v, v)[0], 0], inner(v, apply(A, v)));
/** v 离 A 的本征态多远：‖(A − ⟨A⟩)v‖ / ‖v‖。 */
const residual = (A: C[][], v: C[]): number => len(vadd(apply(A, v), scale(mul([-1, 0], mean(A, v)), v))) / len(v);

let seed = 20261223;
const rnd = (): number => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return (2 * seed) / 2147483648 - 1;
};
const randomVec = (n: number): C[] => Array.from({ length: n }, () => [rnd(), rnd()] as C);
function randomBasis(n: number): C[][] {
  const out: C[][] = [];
  while (out.length < n) {
    let v = randomVec(n);
    for (let pass = 0; pass < 2; pass++) for (const e of out) v = vadd(v, scale(mul([-1, 0], inner(e, v)), e));
    if (len(v) > 1e-2) out.push(scale([1 / len(v), 0], v));
  }
  return out;
}
/** Σ a_k |e_k⟩⟨e_k|：本征值取定的厄米算符。 */
function fromSpectrum(vals: number[], basis: C[][]): C[][] {
  const n = basis.length;
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) =>
      basis.reduce<C>((s, e, k) => add(s, mul([vals[k]!, 0], mul(e[i]!, conj(e[j]!)))), [0, 0]),
    ),
  );
}
const real = (M: number[][]): C[][] => M.map((r) => r.map((x) => [x, 0] as C));

function round(x: number, what: string): number {
  check(Math.abs(x - Math.round(x)) < 1e-5, `${what} 应是整数，得 ${x}`);
  return Math.round(x) + 0;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.observables',
  notes: {
    p1: '由「期望值处处是实数」定出另一列是 1 + 2i、5，平均是 2。把 1 − 2i 照抄过去、或者漏掉交叉的两项，都得 4，交叉项只算一半得 3，都判错。',
    p2: '2 到 5 维各 60 组：A 随机状态的平均不等于任何本征值（错）；B 连着作用两次还原的厄米算符，在每个本征态上得 ±1（对）；C 矩阵对随机的两个矢量两边相等（对）；D 本征值不同的两个本征态之和不是本征态（错）；E n = 1 和 n = −1 相加，动量的平方确定、动量的方差不是 0（错）。',
    p3: '扫角度得最低的能量平均 −4 eV，残差是 0，分量之比 2；两个电子 −8 eV，和各守自己的原子 0 + (−3) eV 比低 5 eV。拿 0 作比较得 8、拿 −6 作比较得 2，都判错。',
    p4: '最低 −2，另两个都是 1；正离子 −4，负离子 −2。',
  },
  compute() {
    // ---------- p1 ----------
    // Â|1⟩ = 3|1⟩ + (1−2i)|2⟩，Â|2⟩ = x|1⟩ + y|2⟩。y 是 |2⟩ 里的平均。
    // 状态 (1,1)/√2：虚部 Im(1−2i) + Im x = 0；状态 (1,i)/√2：虚部 Re x − Re(1−2i) = 0。
    const given: C = [1, -2];
    const at = (x: C, v: C[]): C => mean([[[3, 0], x], [given, [5, 0]]], v);
    const probe = (x: C): [number, number] => [at(x, [[1, 0], [1, 0]])[1], at(x, [[1, 0], [0, 1]])[1]];
    const f0 = probe([0, 0]);
    const fr = probe([1, 0]);
    const fi = probe([0, 1]);
    const [a, b, c, d] = [fr[0] - f0[0], fi[0] - f0[0], fr[1] - f0[1], fi[1] - f0[1]];
    const det = a * d - b * c;
    const x: C = [(-f0[0] * d + b * f0[1]) / det, (-a * f0[1] + c * f0[0]) / det];
    for (let t = 0; t < 200; t++) check(Math.abs(at(x, randomVec(2))[1]) < 1e-12, 'p1：任何状态里期望值是实数');
    const p1 = round(at(x, [[1, 0], [0, 1]])[0], 'p1');

    // ---------- p2 ----------
    let [A, B, Cc, D, E] = [true, true, true, true, true];
    for (let n = 2; n <= 5; n++) {
      for (let t = 0; t < 60; t++) {
        const basis = randomBasis(n);
        const vals = Array.from({ length: n }, (_, k) => k + 0.4 * rnd());
        const H = fromSpectrum(vals, basis);
        const m = mean(H, randomVec(n))[0];
        if (vals.every((v) => Math.abs(v - m) > 1e-6)) A = false;
        const signs = vals.map(() => (rnd() > 0 ? 1 : -1));
        const S = fromSpectrum(signs, basis);
        const v = randomVec(n);
        check(len(vadd(apply(S, apply(S, v)), scale([-1, 0], v))) < 1e-10, 'p2B：连着作用两次还原');
        for (const e of basis) if (Math.abs(Math.abs(mean(S, e)[0]) - 1) > 1e-10 || residual(S, e) > 1e-10) B = false;
        // C：i|1⟩⟨2| − i|2⟩⟨1|
        const M = Array.from({ length: n }, (_, i) =>
          Array.from({ length: n }, (_, j) =>
            sub(
              mul([0, 1], mul(basis[0]![i]!, conj(basis[1]![j]!))),
              mul([0, 1], mul(basis[1]![i]!, conj(basis[0]![j]!))),
            ),
          ),
        );
        const w = randomVec(n);
        if (abs(sub(inner(w, apply(M, v)), inner(apply(M, w), v))) > 1e-10) Cc = false;
        if (residual(H, vadd(basis[0]!, basis[1]!)) > 1e-6) D = false;
      }
    }
    const p = real([[-1, 0, 0], [0, 0, 0], [0, 0, 1]]);
    const pp = real([[1, 0, 0], [0, 0, 0], [0, 0, 1]]);
    const both: C[] = [[1, 0], [0, 0], [1, 0]];
    if (residual(pp, both) < 1e-12 && residual(p, both) > 0.1) E = false;
    const p2 = chosen([A, B, Cc, D, E]);

    // ---------- p3 ----------
    const co = real([[0, -2], [-2, -3]]);
    const energy = (t: number): number => mean(co, [[Math.cos(t), 0], [Math.sin(t), 0]])[0];
    let best = 0;
    for (let i = 0; i < 36000; i++) if (energy((i * Math.PI) / 36000) < energy(best)) best = (i * Math.PI) / 36000;
    let [lo, hi] = [best - 1e-3, best + 1e-3];
    for (let i = 0; i < 80; i++) {
      const [u, v] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
      if (energy(u) < energy(v)) hi = v;
      else lo = u;
    }
    best = (lo + hi) / 2;
    check(residual(co, [[Math.cos(best), 0], [Math.sin(best), 0]]) < 1e-6, 'p3：最小处是本征态');
    for (let i = 0; i < 180; i++)
      for (let j = 0; j < 360; j++) {
        const [t, q] = [(i * Math.PI) / 180, (j * Math.PI) / 180];
        const s: C[] = [[Math.cos(t), 0], [Math.sin(t) * Math.cos(q), Math.sin(t) * Math.sin(q)]];
        check(mean(co, s)[0] > energy(best) - 1e-9, 'p3：带相位的状态不会更低');
      }
    const p3 = [round(0 + -3 - 2 * energy(best), 'p3 能量'), round(Math.tan(best), 'p3 分量之比')];

    // ---------- p4 ----------
    const ring = [[0, -1, -1], [-1, 0, -1], [-1, -1, 0]];
    const q = (v: number[]): number => {
      const n2 = v.reduce((s, y) => s + y * y, 0);
      return ring.reduce((s, row, i) => s + row.reduce((r, h, j) => r + v[i]! * h * v[j]!, 0), 0) / n2;
    };
    const dir = (t: number, f: number): number[] => [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
    let [bt, bf] = [0, 0];
    for (let step = 0.02, first = true; step > 1e-9; step /= 4, first = false) {
      const [ct, cf] = [bt, bf];
      const N = first ? 160 : 12;
      for (let i = -N; i <= N; i++)
        for (let j = -N; j <= N; j++)
          if (q(dir(ct + i * step, cf + j * step)) < q(dir(bt, bf))) [bt, bf] = [ct + i * step, cf + j * step];
    }
    const g = dir(bt, bf);
    const e1: number[] = [Math.cos(bt) * Math.cos(bf), Math.cos(bt) * Math.sin(bf), -Math.sin(bt)];
    const e2: number[] = [-Math.sin(bf), Math.cos(bf), 0];
    const rest = Array.from({ length: 3600 }, (_, i) => {
      const t = (i * Math.PI) / 3600;
      return q(e1.map((y, k) => Math.cos(t) * y + Math.sin(t) * e2[k]!));
    });
    const levels = [q(g), Math.min(...rest), Math.max(...rest)];
    check(Math.abs(levels[0]! + levels[1]! + levels[2]!) < 1e-6, 'p4：三个能量之和等于对角元之和');
    const fill = (n: number): number => {
      let s = 0;
      for (let k = 0; k < n; k++) s += levels[Math.floor(k / 2)]!;
      return s;
    };
    const p4 = [round(fill(2), 'p4 正离子'), round(fill(4), 'p4 负离子')];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
