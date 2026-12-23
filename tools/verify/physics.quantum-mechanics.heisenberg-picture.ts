// 独立验算 physics.quantum-mechanics.heisenberg-picture 的 p1–p4（简单题、中等题）。
// 不用「海森伯运动方程的解」「两个时刻的对易子」这些现成的式子：
// p1 让两个基矢和题面的状态各自照薛定谔方程走（四阶龙格-库塔），再取内积、取平均；
// p2 2 到 5 维随机取厄米算符，Û 由级数加出来，逐条找反例；
// p3 两条路：高斯波包的宽度参数照薛定谔方程走，扫遍开始时的宽窄和倾斜；
//    另在升降算符的有限矩阵里求 x̂² 与「两个时刻的位置平方和」的最小本征值，它管所有的状态，不只高斯的；
// p4 高斯波包的宽度参数照薛定谔方程走三段：原来的坑、减弱的坑、不受力。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.heisenberg-picture.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type M = C[][];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const scale = (a: C, s: number): C => [a[0] * s, a[1] * s];
const conj = (a: C): C => [a[0], -a[1]];
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const act = (m: M, v: C[]): C[] => m.map((row) => row.reduce<C>((s, x, j) => add(s, mul(x, v[j]!)), [0, 0]));
const mm = (a: M, b: M): M =>
  a.map((row) => b[0]!.map((_, j) => row.reduce<C>((s, x, k) => add(s, mul(x, b[k]![j]!)), [0, 0])));
const minus = (a: M, b: M): M => a.map((r, i) => r.map((x, j) => sub(x, b[i]![j]!)));
const dagger = (a: M): M => a.map((_, i) => a.map((r) => conj(r[i]!)));
const size = (m: M): number => Math.sqrt(m.reduce((s, r) => s + inner(r, r)[0], 0));
const sizeV = (v: C[]): number => Math.sqrt(inner(v, v)[0]);
const identity = (n: number): M => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => [i === j ? 1 : 0, 0] as C));

let seed = 31;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (): number => 2 * uniform() - 1;
const hermitian = (n: number): M => {
  const m = identity(n);
  for (let i = 0; i < n; i++)
    for (let j = i; j < n; j++) {
      const z: C = [rnd(), i === j ? 0 : rnd()];
      m[i]![j] = z;
      m[j]![i] = conj(z);
    }
  return m;
};
/** e^{−iHt}，级数直接加（ħ = 1）。 */
function evolution(H: M, t: number): M {
  const n = H.length;
  let term = identity(n);
  let sum = identity(n);
  for (let k = 1; k < 80; k++) {
    term = mm(term, H).map((r) => r.map((z) => mul(z, [0, -t / k])));
    sum = sum.map((r, i) => r.map((z, j) => add(z, term[i]![j]!)));
  }
  return sum;
}
/** 厄米矩阵的一个本征矢：反复乘 (c + A)。 */
function eigenvector(A: M): { v: C[]; value: number } {
  const c = 2 * size(A) + 1;
  let v = A.map(() => [rnd(), rnd()] as C);
  for (let k = 0; k < 20000; k++) {
    const w = act(A, v).map((z, i) => add(z, scale(v[i]!, c)));
    const len = sizeV(w);
    v = w.map((z) => scale(z, 1 / len));
  }
  return { v, value: inner(v, act(A, v))[0] };
}

/** ψ ∝ exp(−a x²)，ħ = m = 1，势能 w²x²/2：a 的方程 a' = −i(2a² − w²/2)。走时间 T，步长随已走的时间放长。 */
function gaussian(a0: C, w: number, T: number, grow: boolean, dt0 = 2e-3): C {
  const f = (a: C): C => mul([0, -1], sub(scale(mul(a, a), 2), [(w * w) / 2, 0]));
  let a = a0;
  let t = 0;
  while (t < T - 1e-12) {
    const dt = Math.min(dt0 * (grow ? 1 + t : 1), T - t);
    const k1 = f(a);
    const k2 = f(add(a, scale(k1, dt / 2)));
    const k3 = f(add(a, scale(k2, dt / 2)));
    const k4 = f(add(a, scale(k3, dt)));
    a = add(a, scale(add(add(k1, scale(k2, 2)), add(scale(k3, 2), k4)), dt / 6));
    t += dt;
  }
  return a;
}
const spread = (a: C): number => Math.sqrt(1 / (4 * a[0]));

/** 实对称矩阵的最小本征值：平移后反复解方程（逆迭代），矩阵小，直接消元。 */
function lowest(A: number[][]): number {
  const n = A.length;
  let v: number[] = A.map((_, i) => (i === 0 ? 1 : 0.01));
  let value = 0;
  for (let it = 0; it < 60; it++) {
    const B = A.map((r, i) => [...r, v[i]!]);
    for (let i = 0; i < n; i++)
      for (let k = i + 1; k < n; k++) {
        const q = B[k]![i]! / B[i]![i]!;
        if (q !== 0) for (let j = i; j <= n; j++) B[k]![j]! -= q * B[i]![j]!;
      }
    const w = new Array<number>(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      let s = B[i]![n]!;
      for (let j = i + 1; j < n; j++) s -= B[i]![j]! * w[j]!;
      w[i] = s / B[i]![i]!;
    }
    value = v.reduce((s, x) => s + x * x, 0) / v.reduce((s, x, i) => s + x * w[i]!, 0);
    const len = Math.sqrt(w.reduce((s, x) => s + x * x, 0));
    v = w.map((x) => x / len);
  }
  return value;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.heisenberg-picture',
  notes: {
    p1: '两个基矢、题面的状态各自照薛定谔方程走：1.00、1.73、−1.73，三位都判对。相位取反（1.00、−1.73）、把 ket1 当成能量低的、平均的正负号反、不变的 2 和 0 都判错。',
    p2: '2 到 5 维各 40 组随机厄米算符：不对易的在每个试过的时刻仍不对易（A）；Û 不厄米（B 错）；定态里 Â_H 在变而平均不变（C）；Û†|a⟩ 满足的方程右边多一个负号（D 错）；Ĥ 加常数，Â_H 一点不变（E 错）。',
    p3: '高斯波包扫宽窄和倾斜，与「两个时刻的位置平方和」的最小本征值（管所有状态）两条路一致，4.893×10⁻¹⁹ m，填 4.89 判对。当作不受力的 5.13、忘了除以 2 的 6.92、忘了 2π 的、把对易子的 sin 写成 cos 的都判错。',
    p4: '高斯波包走三段，39.1 μm，填 39.1 判对。不减弱的 117、慢慢减弱（宽度乘 √3）的 67.8、减弱后不等的 117、只取减弱后新基态的 67.8 都判错。',
  },
  compute() {
    // ---------- p1（ħ = ω = 1，ket1 的能量是 1，ket2 的能量是 0） ----------
    const A1: M = [[[0, 0], [2, 0]], [[2, 0], [0, 0]]];
    const evolve = (v0: C[], E: number[], T: number): C[] => {
      const N = 4000;
      const dt = T / N;
      const f = (v: C[]): C[] => v.map((z, i) => mul([0, -E[i]!], z));
      const step = (v: C[], k: C[], h: number): C[] => v.map((z, i) => add(z, scale(k[i]!, h)));
      let v = v0;
      for (let s = 0; s < N; s++) {
        const k1 = f(v);
        const k2 = f(step(v, k1, dt / 2));
        const k3 = f(step(v, k2, dt / 2));
        const k4 = f(step(v, k3, dt));
        v = v.map((z, i) => add(z, scale(add(add(k1[i]!, scale(k2[i]!, 2)), add(scale(k3[i]!, 2), k4[i]!)), dt / 6)));
      }
      return v;
    };
    const T1 = Math.PI / 3;
    const solve1 = (E: number[]): number[] => {
      const el = inner(evolve([[1, 0], [0, 0]], E, T1), act(A1, evolve([[0, 0], [1, 0]], E, T1)));
      const psi = evolve([[Math.SQRT1_2, 0], [0, Math.SQRT1_2]], E, T1);
      return [el[0], el[1], inner(psi, act(A1, psi))[0]];
    };
    const p1 = solve1([1, 0]);
    check(solve1([1.7, 0.7]).every((x, i) => Math.abs(x - p1[i]!) < 1e-9), 'p1：能量零点不影响');
    const ok1 = (x: number[]): boolean => x.every((y, i) => Math.abs(y - p1[i]!) <= 5e-3 * Math.abs(p1[i]!));
    check(ok1([1.0, 1.73, -1.73]), 'p1：填 1.00、1.73、−1.73 判对');
    check(![[1, -1.73, 1.73], [1, 1.73, 1.73], [1, -1.73, -1.73], [2, 0, 0], [1.73, 1, -1]].some(ok1), 'p1：常见的错答案判错');

    // ---------- p2 ----------
    let [a, b, c, d] = [true, true, true, true];
    let changes = false; // E：有一组跟着变了，才有可能对
    for (let n = 2; n <= 5; n++)
      for (let trial = 0; trial < 40; trial++) {
        const [H, A, B] = [hermitian(n), hermitian(n), hermitian(n)];
        const h = trial < 3 ? eigenvector(H) : null;
        const q = trial < 3 ? eigenvector(A) : null;
        for (const t of [0.6, 1.9, 3.3]) {
          const U = evolution(H, t);
          const Ud = dagger(U);
          const pic = (X: M): M => mm(Ud, mm(X, U));
          const [AH, BH] = [pic(A), pic(B)];
          check(size(minus(mm(A, B), mm(B, A))) > 1e-3, 'p2：Â、B̂ 不对易');
          if (size(minus(mm(AH, BH), mm(BH, AH))) < 1e-3) a = false;
          if (size(minus(U, Ud)) > 1e-3) b = false;
          if (h) {
            check(size(minus(AH, A)) > 1e-3, 'p2：Â_H 自己在变');
            if (Math.abs(inner(h.v, act(AH, h.v))[0] - inner(h.v, act(A, h.v))[0]) > 1e-6) c = false;
          }
          if (q) {
            const at = (s: number): C[] => act(dagger(evolution(H, s)), q.v);
            check(sizeV(act(AH, at(t)).map((z, i) => sub(z, scale(at(t)[i]!, q.value)))) < 1e-6, 'p2：Û†|a⟩ 是 Â_H 的本征态');
            const [p, m] = [at(t + 1e-4), at(t - 1e-4)];
            const left = p.map((z, i) => mul([0, 1 / 2e-4], sub(z, m[i]!)));
            const right = act(H, at(t));
            if (sizeV(left.map((z, i) => sub(z, right[i]!))) > 1e-3) d = false;
          }
          const H2 = H.map((r, i) => r.map((z, j) => (i === j ? add(z, [0.83, 0]) : z)));
          const U2 = evolution(H2, t);
          if (size(minus(mm(dagger(U2), mm(A, U2)), AH)) > 1e-9) changes = true;
        }
      }

    // ---------- p3（单位：ħ = m = ω = 1，长度单位 √(ħ/mω)） ----------
    const hbar = 1.0546e-34;
    const w3 = 2 * Math.PI * 0.6;
    const unit3 = Math.sqrt(hbar / (40 * w3)) / 1e-19;
    const T3 = w3 * 0.2;
    let best = Infinity;
    let [cr, ci, r] = [1, 0, 1.5];
    for (let round = 0; round < 14; round++) {
      let at: [number, number] = [cr, ci];
      for (let i = -10; i <= 10; i++)
        for (let j = -10; j <= 10; j++) {
          const a0: C = [cr + (r * i) / 10, ci + (r * j) / 10];
          if (a0[0] < 0.02) continue;
          const worst = Math.max(spread(a0), spread(gaussian(a0, 1, T3, false, 0.02)));
          if (worst < best) [best, at] = [worst, [a0[0], a0[1]]];
        }
      [cr, ci] = at;
      r *= 0.45;
    }
    // x² + x(t)² 的矩阵：⟨m|x²|n⟩ (1 + e^{i(m−n)T})；乘上相位 e^{−i(m−n)T/2} 变成实的，本征值不变
    const N = 120;
    const S = Array.from({ length: N }, (_, m) =>
      Array.from({ length: N }, (_, n) => {
        const x2 = m === n ? n + 0.5 : Math.abs(m - n) === 2 ? Math.sqrt(Math.max(m, n) * (Math.max(m, n) - 1)) / 2 : 0;
        return x2 * 2 * Math.cos(((m - n) * T3) / 2);
      }),
    );
    const bound = Math.sqrt(lowest(S) / 2);
    check(best > bound * (1 - 1e-9) && best / bound - 1 < 1e-4, `p3：两条路一致（${best}, ${bound}）`);
    const p3 = bound * unit3;
    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 5e-3 * p3;
    const free = Math.sqrt((hbar * 0.2) / 80) / 1e-19;
    check(Math.abs(free - 5.13) < 0.01, 'p3：不受力的估法是 5.13');
    const wrong3 = [free, p3 * Math.SQRT2, p3 / Math.SQRT2, unit3 * Math.sqrt(Math.sin(0.12) / 2) * Math.sqrt(2 * Math.PI), unit3 * Math.sqrt(Math.cos(T3) / 2), unit3 / Math.SQRT2];
    check(ok3(4.89) && !wrong3.some(ok3), 'p3：填 4.89 判对，常见的错答案判错');

    // ---------- p4（单位：ħ = m = 1，时间单位 1/ω₀） ----------
    const w0 = 2 * Math.PI * 6e4;
    const len = Math.sqrt(hbar / (1.443e-25 * w0)) / 1e-6;
    const flight = w0 * 0.01;
    const picture = (w: number, wait: number): number => spread(gaussian(gaussian([0.5, 0], w, wait, false), 0, flight, true)) * len;
    const p4 = picture(1 / 3, (3 * Math.PI) / 2);
    const plain = picture(1 / 3, 0);
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 5e-3 * p4;
    check(ok4(39.1) && ![plain, plain / Math.sqrt(3), plain / 9, p4 * Math.SQRT2, p4 * 2 * Math.PI, p4 / Math.sqrt(2 * Math.PI), picture(1 / 3, Math.PI / 2)].some(ok4), `p4：填 39.1 判对，常见的错答案判错（${plain}）`);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, changes]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
