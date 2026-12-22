// 独立验算 physics.quantum-mechanics.measurement 的 p1–p4（简单题、中等题）。
// 不用「|cₙ|² 逐项相加」「cos²」这些现成的式子一步代入：
// p1 把读数 2 的本征空间换成另外随机选的正交规范基再投影，概率由投影的长度平方得出；平均另用 ⟨ψ|A|ψ⟩ 的矩阵算；
// p2 在 2 到 5 维随机取可观测量（含重复的本征值）和状态，照「投影再归一化」模拟，逐条找反例；
// p3 在网格上把基态切掉左边四分之一，再归一化，对前 1500 个能级逐个投影，答案取投到 E₂ 的那一份，和积分的闭式对；另把各级的份额加起来，看是不是 1；
// p4 用二维矢量走完「晶体分两束、各过一片偏振片」，两条路的探测器分开放、概率相加；另外逐个光子抽样。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.measurement.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const len2 = (u: C[]): number => inner(u, u)[0];
const scale = (c: C, u: C[]): C[] => u.map((x) => mul(c, x));
const vadd = (u: C[], v: C[]): C[] => u.map((x, i) => add(x, v[i]!));
const unit = (u: C[]): C[] => scale([1 / Math.sqrt(len2(u)), 0], u);
/** 两个归一化状态只差相位时是 1。 */
const overlap2 = (u: C[], v: C[]): number => {
  const c = inner(u, v);
  return c[0] * c[0] + c[1] * c[1];
};

let seed = 20261224;
const uniform = (): number => {
  // mulberry32：抽样要成对用随机数，线性同余的前后两个数相关，会偏
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (): number => 2 * uniform() - 1;
const randomVec = (n: number): C[] => Array.from({ length: n }, () => [rnd(), rnd()] as C);
/** 在 span(within) 里随机取一组正交规范基。 */
function randomBasisIn(within: C[][]): C[][] {
  const out: C[][] = [];
  while (out.length < within.length) {
    let v = within.reduce<C[]>((s, e) => vadd(s, scale([rnd(), rnd()], e)), within[0]!.map(() => [0, 0] as C));
    for (let pass = 0; pass < 2; pass++) for (const e of out) v = vadd(v, scale(mul([-1, 0], inner(e, v)), e));
    if (len2(v) > 1e-4) out.push(unit(v));
  }
  return out;
}
const standard = (n: number): C[][] =>
  Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => [i === j ? 1 : 0, 0] as C));
const project = (space: C[][], v: C[]): C[] =>
  space.reduce<C[]>((s, e) => vadd(s, scale(inner(e, v), e)), v.map(() => [0, 0] as C));

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.measurement',
  notes: {
    p1: '本征空间换 200 组基，读数 2 的概率都是 0.55，平均 0.65。只取 |1⟩ 得 0.1、忘归一化得 11 和 13、两个 2 当成先加系数再平方得 0.25，都判错。',
    p2: '2 到 5 维各 200 组（约一半含重复的本征值）：A 不是本征态也会得到 a₁（错）；B 测过以后随时间变，有的状态在取的 400 个时刻里离原状态始终有差距（错；理由：测后状态的能量分布一般和原来不同，随时间不变）；C 期望值等于 a₁ 而 a₁ 的概率是 0（错）；D 没有简并时两边重叠是 1（对）；E 概率是 0 时和本征空间里随机的矢量都正交（对）。',
    p3: '剪掉左边四分之一、归一化以后，测得 E₂ 的占 (2/(9π²))/(3/4 + 1/(2π)) = 0.0247657，取三位 0.0248 判对。忘了乘 1/√P 得 0.0225、填成照光以前在左边的概率（也就是高于 E₁ 的一共占多少）得 0.0908、当作没有测量得 0，都判错。',
    p4: '两条路各自相加得 5/8；两条路的振幅先加再平方得 1、只算一条路得 9/16，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const psi1 = unit([[1, -1], [0, 3], [3, 0]]);
    const e3 = standard(3);
    let pTwo = NaN;
    for (let t = 0; t < 200; t++) {
      const w = len2(project(randomBasisIn([e3[0]!, e3[1]!]), psi1));
      if (t > 0) check(Math.abs(w - pTwo) < 1e-12, 'p1：换基以后概率不变');
      pTwo = w;
    }
    const eig = [2, 2, -1];
    const mean = inner(psi1, psi1.map((c, i) => mul([eig[i]!, 0], c)))[0];

    // ---------- p2 ----------
    let [A, B, Cc, D, E] = [true, true, true, true, true];
    for (let n = 2; n <= 5; n++) {
      for (let t = 0; t < 200; t++) {
        const basis = randomBasisIn(standard(n));
        const degenerate = n > 2 && t % 2 === 0;
        const vals = Array.from({ length: n }, (_, k) => (degenerate && k === 1 ? 0 : k));
        const space = basis.filter((_, k) => vals[k] === 0); // 属于 a₁ = 0
        const rest = basis.filter((_, k) => vals[k] !== 0);
        const psi = unit(randomVec(n));
        const phi = unit(randomVec(n));
        const after = project(space, psi);
        if (len2(after) > 1e-6 && 1 - len2(after) > 1e-6) A = false; // 不是本征态，也有机会读到 a₁
        // B：测后状态照随机的能级走；够长的时间里重叠到不了 1
        const H = randomBasisIn(standard(n));
        const en = H.map(() => rnd());
        const a0 = unit(after);
        let best = 0;
        for (let k = 0; k < 400; k++) {
          const time = 5000 * uniform();
          const now = H.reduce<C[]>(
            (s, h, j) => vadd(s, scale(mul([Math.cos(en[j]! * time), -Math.sin(en[j]! * time)], inner(h, a0)), h)),
            a0.map(() => [0, 0] as C),
          );
          best = Math.max(best, overlap2(now, psi));
        }
        if (best < 0.999) B = false;
        // C：本征值移成 −1、0、1 的三个态，取 (|−1⟩ + |1⟩)/√2，平均 0、读到 0 的概率 0
        if (n >= 3) {
          const s = unit(vadd(basis[0]!, basis[2]!));
          const a = [-1, 0, 1];
          const m = [0, 1, 2].reduce((x, k) => x + a[k]! * overlap2(basis[k]!, s), 0);
          if (Math.abs(m) < 1e-12 && overlap2(basis[1]!, s) < 1e-12) Cc = false;
        }
        if (!degenerate) {
          const after2 = project(space, phi);
          if (len2(after) > 1e-6 && len2(after2) > 1e-6 && Math.abs(overlap2(unit(after), unit(after2)) - 1) > 1e-9) D = false;
        }
        // E：概率是 0 的状态只能在其余的基矢里
        const dark = unit(project(rest, psi));
        for (let k = 0; k < 5; k++) {
          const v = project(space, randomVec(n));
          if (overlap2(v, dark) > 1e-12) E = false;
        }
      }
    }

    // ---------- p3 ----------
    const N = 40000;
    const h = 1 / N;
    const cut = Array.from({ length: N }, (_, i) => {
      const x = (i + 0.5) * h;
      return x <= 0.25 ? 0 : Math.SQRT2 * Math.sin(Math.PI * x);
    });
    const norm = cut.reduce((s, y) => s + y * y * h, 0);
    const levels: number[] = [];
    for (let n = 1; n <= 1500; n++) {
      let c = 0;
      for (let i = N / 4; i < N; i++) c += Math.SQRT2 * Math.sin(n * Math.PI * (i + 0.5) * h) * cut[i]! * h;
      levels.push((c * c) / norm);
    }
    const above = levels.slice(1).reduce((s, x) => s + x, 0);
    check(Math.abs(levels[0]! + above - 1) < 3e-4, 'p3：各级的份额加起来是 1（尾巴约 1/n²）');
    const p3 = levels[1]!;
    const p3exact = 2 / (9 * Math.PI ** 2) / (3 / 4 + 1 / (2 * Math.PI));
    check(Math.abs(p3 - p3exact) < 1e-8, 'p3：和积分的闭式一致');
    const accepted = (x: number): boolean => Math.abs(x - p3exact) <= 5e-3 * p3exact; // 题目写的容差
    check(accepted(0.0248), 'p3：照题面取三位填 0.0248 判对');
    check(![p3 * norm, 1 - levels[0]!, 0.0225, 0.0908, 0].some(accepted), 'p3：漏归一化、填成左边的概率、当作没有测量，都判错');

    // ---------- p4 ----------
    const rad = Math.PI / 180;
    const dir = (deg: number): [number, number] => [Math.cos(deg * rad), Math.sin(deg * rad)];
    const x: [number, number] = [1, 0];
    let p4 = 0;
    for (const deg of [30, 120]) {
      const d = dir(deg);
      const amp = x[0] * d[0] + x[1] * d[1];
      const beam = [amp * d[0], amp * d[1]]; // 没有归一化：长度平方就是走到这里的概率
      p4 += beam[0]! ** 2; // 偏振片只留下 x 分量
    }
    let hits = 0;
    const total = 400000;
    for (let k = 0; k < total; k++) {
      const d = uniform() < dir(30)[0] ** 2 ? dir(30) : dir(120);
      if (uniform() < d[0] ** 2) hits++;
    }
    check(Math.abs(hits / total - p4) < 0.005, 'p4：抽样和算出的概率一致');

    return {
      p1: { type: 'tuple', value: [pTwo, mean] },
      p2: { type: 'choice', value: chosen([A, B, Cc, D, E]) },
      p3: { type: 'number', value: p3exact },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
