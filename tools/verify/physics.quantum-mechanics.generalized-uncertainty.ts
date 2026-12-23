// 独立验算 physics.quantum-mechanics.generalized-uncertainty 的 p1–p4（简单题、中等题）。
// 不套「½|⟨[A,B]⟩|」「P = 1/(4X)」这些现成的式子一步代入：
// p1 用 ‖(A₀ + i t B₀)ψ‖² ≥ 0 对一切实数 t 成立：把它当成 t 的二次式，由三个 t 的数值定出系数，一次项的一半就是下限；再和对易子的矩阵乘法对；
// p2 在 2 到 5 维随机取算符，逐条找反例；和 A 对易的算符不是照 A 的基造的，是把随机的厄米算符反复减去和 A 不对易的那一份得来的；D 用极化：一个算符在每个状态里平均是 0，由有限个状态就能还原出整个矩阵；E 看迹；
// p3 在网格上取压缩的高斯波包，直接算 ‖(X cosα + P sinα)ψ‖²（P 就是求差商），另用抽样核一遍；
// p4 把偏振片、「颜色是红」都写成 4×4 的投影矩阵；第二问照题面的次序一步一步测（每步归一化、概率相乘），再把次序倒过来算一遍；相位随机乘一遍，看结果不变。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.generalized-uncertainty.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type M = C[][];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const len2 = (u: C[]): number => inner(u, u)[0];
const scale = (c: C, u: C[]): C[] => u.map((x) => mul(c, x));
const vadd = (u: C[], v: C[]): C[] => u.map((x, i) => add(x, v[i]!));
const unit = (u: C[]): C[] => scale([1 / Math.sqrt(len2(u)), 0], u);
const act = (m: M, v: C[]): C[] => m.map((row) => row.reduce<C>((s, x, j) => add(s, mul(x, v[j]!)), [0, 0]));
const mm = (a: M, b: M): M => a.map((row) => b[0]!.map((_, j) => row.reduce<C>((s, x, k) => add(s, mul(x, b[k]![j]!)), [0, 0])));
const comm = (a: M, b: M): M => {
  const ab = mm(a, b);
  const ba = mm(b, a);
  return ab.map((r, i) => r.map((x, j) => add(x, mul([-1, 0], ba[i]![j]!))));
};
const size = (m: M): number => Math.sqrt(m.reduce((s, r) => s + len2(r), 0));
const mean = (m: M, v: C[]): number => inner(v, act(m, v))[0];
const spread = (m: M, v: C[]): number => {
  const mu = mean(m, v);
  return Math.sqrt(len2(vadd(act(m, v), scale([-mu, 0], v))));
};

let seed = 20261223;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (): number => 2 * uniform() - 1;
const normal = (): number => Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
const randomVec = (n: number): C[] => Array.from({ length: n }, () => [rnd(), rnd()] as C);
function randomBasis(n: number): C[][] {
  const out: C[][] = [];
  while (out.length < n) {
    let v = randomVec(n);
    for (let pass = 0; pass < 2; pass++) for (const e of out) v = vadd(v, scale(mul([-1, 0], inner(e, v)), e));
    if (len2(v) > 1e-3) out.push(unit(v));
  }
  return out;
}
/** 以给定正交规范基为本征态、给定本征值的厄米算符。 */
const spectral = (basis: C[][], vals: number[]): M => {
  const n = basis.length;
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) =>
      basis.reduce<C>((s, e, k) => add(s, scale([vals[k]!, 0], [mul(e[i]!, conj(e[j]!))])[0]!), [0, 0]),
    ),
  );
};

/** 随机的厄米算符里和 A 对易的那一份：反复 X ← X − η[A,[A,X]]，和 A 不对易的部分按几何级数消掉。 */
function commutant(A: M, X: M): M {
  const eta = 1 / size(A) ** 2;
  let x = X;
  for (let k = 0; k < 4000; k++) {
    const dd = comm(A, comm(A, x));
    const step = size(dd);
    x = x.map((r, i) => r.map((z, j) => add(z, mul([-eta, 0], dd[i]![j]!))));
    if (step < 1e-11) break;
  }
  return x;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.generalized-uncertainty',
  notes: {
    p1: '二次式的一次项系数和对易子的矩阵乘法一致，下限 1.6。忘了除以 5 得 8、忘了乘 ½ 得 3.2、只算 σ_A 得 0.8、只算 σ_B 得 2.09、填成 σ_Aσ_B 约 1.670，都判错。',
    p2: '2 到 5 维各 200 组：A 取两个本征态的叠加，两个标准差都不是 0（错）；B 测 B 的标准差总是 0（对）；C 和本征值不重复的 A 对易的算符在 A 的基里全是对角的，互相都对易（错）；D 由 n² 个状态里的平均还原出整个矩阵，全是 0 就是零矩阵（对）；E 对易子的迹恒为 0，iħ 乘单位矩阵的迹是 iħn（错）。',
    p3: '网格上的压缩高斯波包和 400 万次抽样一致：偏 1.0° 以后低 13.846 分贝，取一位 13.8 判对。忘掉 P 那一份得 15.0、sin 不平方、把 P 的方差当成真空的，都判错。照提示里取整后的 0.04124 再取对数，取一位仍是 13.8。',
    p4: '投影矩阵算出 19/30 和 1/3；先测颜色后过偏振片、先过偏振片后测颜色，两种次序的概率一样。先把两种颜色的振幅相加、忘归一化、第二问填成通过的光子里红的占的 10/19、读到红以后再通过的 1/2、一开始红的占的 2/3，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const A1: M = [[[3, 0], [0, 0]], [[0, 0], [1, 0]]];
    const B1: M = [[[0, 0], [1, -2]], [[1, 2], [0, 0]]];
    const psi = unit([[1, 0], [2, 0]]);
    const a0 = vadd(act(A1, psi), scale([-mean(A1, psi), 0], psi));
    const b0 = vadd(act(B1, psi), scale([-mean(B1, psi), 0], psi));
    const q = (t: number): number => len2(vadd(a0, scale([0, t], b0)));
    const p1 = Math.abs((q(1) - q(-1)) / 2) / 2; // 判别式 ≤ 0：|一次项| ≤ 2σ_Aσ_B
    const c1 = inner(psi, act(comm(A1, B1), psi));
    check(Math.abs(p1 - Math.hypot(c1[0], c1[1]) / 2) < 1e-12, 'p1：和对易子的平均一致');
    check(spread(A1, psi) * spread(B1, psi) >= p1 - 1e-12, 'p1：σ_Aσ_B 不小于下限');
    const ok1 = (x: number): boolean => Math.abs(x - p1) <= 1e-3 * p1; // 默认容差
    const wrong1 = [5 * p1, 2 * p1, spread(A1, psi), spread(B1, psi), spread(A1, psi) * spread(B1, psi)];
    check(ok1(1.6) && !wrong1.some(ok1), 'p1：填 1.6 判对，常见的错答案判错');

    // ---------- p2 ----------
    let [a, b, c, d, e] = [true, true, false, true, false];
    for (let n = 2; n <= 5; n++) {
      for (let trial = 0; trial < 200; trial++) {
        const basis = randomBasis(n);
        const distinct = Array.from({ length: n }, (_, k) => k + 0.3 * uniform());
        const A = spectral(basis, distinct);
        const B = commutant(A, spectral(randomBasis(n), Array.from({ length: n }, () => 3 * rnd())));
        const X = commutant(A, spectral(randomBasis(n), Array.from({ length: n }, () => 3 * rnd())));
        check(size(comm(A, B)) < 1e-8 && size(comm(A, X)) < 1e-8, 'p2：造出来的算符和 A 对易');
        const s = unit(randomVec(n));
        if (spread(A, s) > 1e-3 && spread(B, s) > 1e-3) a = false;
        if (spread(B, basis[trial % n]!) > 1e-6) b = false;
        if (size(comm(B, X)) > 1e-6) c = true; // 找到了，C 就成立
        // D：随机的厄米算符 F、G，对易子不是 0 时找得到平均不是 0 的状态（标准基、两两相加、相加时带 i）
        const F = spectral(randomBasis(n), Array.from({ length: n }, rnd));
        const G = trial % 2 ? B : spectral(randomBasis(n), Array.from({ length: n }, rnd));
        const K = comm(F, G);
        let biggest = 0;
        for (let i = 0; i < n; i++)
          for (let j = 0; j < n; j++)
            for (const ph of [[1, 0], [0, 1]] as C[]) {
              const v = Array.from({ length: n }, () => [0, 0] as C);
              v[i] = [1, 0];
              if (j !== i) v[j] = ph;
              const m = inner(unit(v), act(K, unit(v)));
              biggest = Math.max(biggest, Math.hypot(m[0], m[1]));
            }
        if (size(K) > 1e-9 && biggest < 1e-3 * size(K)) d = false;
        // E
        const tr = K.reduce<C>((t, r, i) => add(t, r[i]!), [0, 0]);
        if (Math.hypot(tr[0], tr[1]) > 1e-9) e = true; // 迹恒为 0，不可能是 iħn
      }
    }

    // ---------- p3 ----------
    const vx = 0.5 * 10 ** -1.5;
    const alpha = Math.PI / 180;
    const h = Math.sqrt(vx) / 200;
    let num = 0;
    let den = 0;
    let pvar = 0;
    for (let k = -2000; k <= 2000; k++) {
      const x = k * h;
      const f = Math.exp((-x * x) / (4 * vx));
      const df = (Math.exp((-((x + 1e-5) ** 2)) / (4 * vx)) - Math.exp((-((x - 1e-5) ** 2)) / (4 * vx))) / 2e-5;
      num += (x * Math.cos(alpha) * f) ** 2 + (Math.sin(alpha) * df) ** 2; // −i·df 是虚部
      pvar += df * df;
      den += f * f;
    }
    check(Math.abs((pvar / den) * vx - 0.25) < 1e-6, 'p3：高斯波包正好取到最小的 P 的方差');
    const p3 = -10 * Math.log10(num / den / 0.5);
    let acc = 0;
    const N = 4_000_000;
    for (let k = 0; k < N; k++) {
      const z = Math.sqrt(vx) * normal() * Math.cos(alpha) + Math.sqrt(0.25 / vx) * normal() * Math.sin(alpha);
      acc += z * z;
    }
    check(Math.abs(-10 * Math.log10(acc / N / 0.5) - p3) < 0.02, 'p3：抽样和波包一致');

    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 0.06; // 题目写的容差
    const db = (v: number): number => -10 * Math.log10(v);
    check(ok3(13.8), 'p3：照题面取一位填 13.8 判对');
    const wrong3 = [15, db(10 ** -1.5 + Math.sin(alpha) * 10 ** 1.5), db(10 ** -1.5 * Math.cos(alpha) ** 2 + Math.sin(alpha) ** 2)];
    check(!wrong3.some(ok3), 'p3：常见的错答案判错');

    // ---------- p4 ----------
    // 次序：红x、红y、绿x、绿y；45° 偏振片对两种颜色都是 ½[[1,1],[1,1]]
    const P: M = Array.from({ length: 4 }, (_, i) =>
      Array.from({ length: 4 }, (_, j) => [Math.floor(i / 2) === Math.floor(j / 2) ? 0.5 : 0, 0] as C),
    );
    check(size(mm(P, P).map((r, i) => r.map((x, j) => add(x, mul([-1, 0], P[i]![j]!))))) < 1e-12, 'p4：P² = P');
    const s4 = unit([[3, 0], [0, -1], [1, 0], [2, 0]]);
    const out = act(P, s4);
    const pass = len2(out);
    // 「颜色是红」的投影。一步一步测：每步的概率乘起来，测后的状态归一化
    const R: M = Array.from({ length: 4 }, (_, i) => Array.from({ length: 4 }, (_, j) => [i === j && i < 2 ? 1 : 0, 0] as C));
    const inTurn = (first: M, second: M): number => {
      const u = act(first, s4);
      return len2(u) * len2(act(second, unit(u)));
    };
    const red = inTurn(R, P);
    check(Math.abs(inTurn(P, R) - red) < 1e-12, 'p4：倒过来先过偏振片，概率一样');
    check(Math.abs(len2(out.slice(0, 2)) - red) < 1e-12, 'p4：等于在红、45° 上的投影的长度平方');
    check(Math.abs(red / pass - 10 / 19) < 1e-12 && Math.abs(len2(act(R, s4)) - 2 / 3) < 1e-12, 'p4：解答里的 10/19 和 2/3');
    const turned = act(P, scale([Math.cos(1.3), Math.sin(1.3)], s4));
    check(Math.abs(len2(turned) - pass) < 1e-12, 'p4：整体相位不影响');

    const ok4 = (x: [number, number]): boolean => Math.abs(x[0] - pass) <= 5e-3 * pass && Math.abs(x[1] - red) <= 5e-3 * red;
    check(ok4([0.633, 0.333]), 'p4：照题面取三位判对');
    // 先把两种颜色的振幅相加；忘归一化；第二问填成通过的光子里红的占的比例；读到红以后再通过的概率；过偏振片以前红的占的比例
    check(![[37 / 30, red], [9.5, red], [pass, 10 / 19], [pass, 1 / 2], [pass, 2 / 3]].some((x) => ok4(x as [number, number])), 'p4：常见的错答案判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [pass, red] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
