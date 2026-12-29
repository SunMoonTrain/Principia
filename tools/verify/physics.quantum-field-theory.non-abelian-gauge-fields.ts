// 独立验算 physics.quantum-field-theory.non-abelian-gauge-fields 的 p1–p4（简单题、中等题）。
// 第 1 题取随手编的 SU(2) 势，场强、转约定、场方程全用 2×2 矩阵和数值求导硬算；
// 第 2 题不用讲解的 g 因子式子：把带电的矢量粒子在匀强磁场里的能量写成「旋度平方 + 磁矩项」，在朗道能级上排成矩阵求最低的本征值；
// 第 3 题由同位素质量重算每克里的重子数，再把一亿分之一除回去；
// 第 4 题在 3⁶ = 729 维的颜色空间里把 15 对的矩阵直接加起来，用幂法找最低的本征值，不用平方和的式子。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.non-abelian-gauge-fields.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

interface Cx {
  re: number;
  im: number;
}
type Matrix = Cx[][];
type Point = readonly [number, number, number, number]; // t, x, y, z

const cx = (re: number, im = 0): Cx => ({ re, im });
const add = (a: Cx, b: Cx): Cx => cx(a.re + b.re, a.im + b.im);
const mul = (a: Cx, b: Cx): Cx => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const conj = (a: Cx): Cx => cx(a.re, -a.im);

const madd = (a: Matrix, b: Matrix): Matrix =>
  a.map((row, i) => row.map((v, j) => add(v, b[i]![j]!)));
const mscale = (s: Cx, a: Matrix): Matrix => a.map((row) => row.map((v) => mul(s, v)));
const mmul = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) =>
    b[0]!.map((_, j) => row.reduce((s, v, k) => add(s, mul(v, b[k]![j]!)), cx(0))),
  );
const msub = (a: Matrix, b: Matrix): Matrix => madd(a, mscale(cx(-1), b));
const dagger = (a: Matrix): Matrix => a[0]!.map((_, j) => a.map((row) => conj(row[j]!)));
const commutator = (a: Matrix, b: Matrix): Matrix => msub(mmul(a, b), mmul(b, a));
const traceOf = (a: Matrix): Cx => a.reduce((s, row, i) => add(s, row[i]!), cx(0));
const size = (a: Matrix): number =>
  Math.sqrt(a.flat().reduce((s, v) => s + v.re * v.re + v.im * v.im, 0));

/** SU(2) 的三个矩阵，泡利矩阵的一半。 */
const halves: Matrix[] = [
  [[cx(0), cx(0.5)], [cx(0.5), cx(0)]],
  [[cx(0), cx(0, -0.5)], [cx(0, 0.5), cx(0)]],
  [[cx(0.5), cx(0)], [cx(0), cx(-0.5)]],
];

/** 三个系数拼成 Σ cₐTᵃ。 */
const inBasis = (c: readonly number[]): Matrix =>
  halves.reduce((s, T, a) => madd(s, mscale(cx(c[a]!), T)), mscale(cx(0), halves[0]!));

type Potential = (mu: number, p: Point) => Matrix; // 上指标的分量 A^μ
const metric = [1, -1, -1, -1];
const step = 1e-3;

function partial(f: (p: Point) => Matrix, mu: number, p: Point): Matrix {
  const at = (h: number): Matrix => {
    const q: [number, number, number, number] = [...p];
    q[mu] = q[mu]! + h;
    return f(q);
  };
  // 五点公式
  const near = msub(at(step), at(-step));
  const far = msub(at(2 * step), at(-2 * step));
  return mscale(cx(1 / (12 * step)), msub(mscale(cx(8), near), far));
}

const lower = (A: Potential, mu: number, p: Point): Matrix => mscale(cx(metric[mu]!), A(mu, p));

/** 场强 F_{μν} = ∂_μA_ν − ∂_νA_μ + ig[A_μ, A_ν]，相当于 D = ∂ + igA。 */
function strength(A: Potential, g: number, mu: number, nu: number, p: Point): Matrix {
  const curl = msub(
    partial((q) => lower(A, nu, q), mu, p),
    partial((q) => lower(A, mu, q), nu, p),
  );
  return madd(curl, mscale(cx(0, g), commutator(lower(A, mu, p), lower(A, nu, p))));
}

/** Σₐ|Eᵃ|² = 2 Σᵢ tr(F_{0i}F_{0i})。 */
function electricSquare(A: Potential, g: number, p: Point): number {
  let s = 0;
  for (let i = 1; i < 4; i++) {
    const F = strength(A, g, 0, i, p);
    s += 2 * traceOf(mmul(F, F)).re;
  }
  return s;
}

/** D^μF_{μν} 的大小（不含物质）。 */
function fieldEquation(A: Potential, g: number, p: Point): number {
  let s = 0;
  for (let nu = 0; nu < 4; nu++) {
    let total = mscale(cx(0), halves[0]!);
    for (let mu = 0; mu < 4; mu++) {
      const F = (q: Point): Matrix => strength(A, g, mu, nu, q);
      const D = madd(partial(F, mu, p), mscale(cx(0, g), commutator(lower(A, mu, p), F(p))));
      total = madd(total, mscale(cx(metric[mu]!), D));
    }
    s += size(total);
  }
  return s;
}

/** 2×2 的指数 exp(−iθ n·σ)，n 是单位向量。 */
function turn(theta: number, n: readonly [number, number, number]): Matrix {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  return [
    [cx(c, -s * n[2]), cx(-s * n[1], -s * n[0])],
    [cx(s * n[1], -s * n[0]), cx(c, s * n[2])],
  ];
}

function problem1(): number[] {
  const g = 1.3;
  const p: Point = [0.3, -0.2, 0.5, 0.7];
  const messy: Potential = (mu, [t, x, y, z]) =>
    inBasis([
      Math.sin(x + 2 * y - t + mu),
      Math.cos(z - 0.5 * x + 0.7 * mu * t),
      0.4 * x * y + Math.sin(mu + z + t),
    ]);

  // A：势乘 2
  const doubled: Potential = (mu, q) => mscale(cx(2), messy(mu, q));
  const defect = size(
    msub(strength(doubled, g, 1, 2, p), mscale(cx(2), strength(messy, g, 1, 2, p))),
  );
  const scales = defect < 1e-6;

  // B：停着不动，只有 A⁰。A⁰ 沿 T¹ 时，等一会儿就到了另一种
  const angle = 0.8;
  const evolved = turn(angle, [1, 0, 0]);
  const staysSame = size([[evolved[1]![0]!]]) < 1e-9;

  // C：只含 T³ 的波，大小取得很强。先核它满足光的方程，再代进杨–米尔斯场的方程
  const wave: Potential = (mu, [t, , , z]) =>
    inBasis([0, 0, mu === 1 ? 50 * Math.sin(z - t) : mu === 2 ? 30 * Math.cos(2 * (z - t)) : 0]);
  const asLight = fieldEquation(wave, 0, p);
  const asYangMills = fieldEquation(wave, g, p);
  check(asLight < 1e-3, 'p1：这列波满足光的方程');
  const strongWaveFree = asYangMills < 1e-3;
  // 两个矩阵掺着用时，同样的波不再满足
  const mixed: Potential = (mu, [t, , , z]) =>
    inBasis([mu === 1 ? Math.sin(z - t) : 0, mu === 2 ? Math.cos(z + t) : 0, 0]);
  check(fieldEquation(mixed, 0, p) < 1e-6 && fieldEquation(mixed, g, p) > 0.1, 'p1：掺着用就不行');

  // D：外加的磁场沿 T³。量子 T 感到的是 [T³, T]，不是 0 就拐弯
  const ladder = madd(halves[0]!, mscale(cx(0, 1), halves[1]!));
  const straight = [ladder, dagger(ladder), halves[2]!].map(
    (T) => size(commutator(halves[2]!, T)) < 1e-12,
  );
  check(straight[2] === true, 'p1：和外场同一个矩阵的那种不拐弯');
  const allStraight = straight.every((v) => v);

  // E：各处转法不同的约定，A' = UAU⁻¹ + (i/g)(∂U)U⁻¹
  const U = ([t, x, y, z]: Point): Matrix =>
    mmul(turn(x * y + t, [1, 0, 0]), turn(Math.sin(z) + 0.3 * t * x, [0, 0.6, 0.8]));
  const turned: Potential = (mu, q) => {
    const back = dagger(U(q));
    const shift = mscale(cx(0, metric[mu]! / g), mmul(partial(U, mu, q), back));
    return madd(mmul(mmul(U(q), messy(mu, q)), back), shift);
  };
  const before = electricSquare(messy, g, p);
  const after = electricSquare(turned, g, p);
  const sumAgrees = Math.abs(before - after) < 1e-5 * before;
  // 单看一个 a 就不一样
  const first = (A: Potential): number => 2 * traceOf(mmul(strength(A, g, 0, 1, p), halves[0]!)).re;
  check(Math.abs(first(messy) - first(turned)) > 0.05, 'p1：单看一个分量，两个人读数不同');

  return [scales, staysSame, strongWaveFree, allStraight, sumAgrees].flatMap((ok, i) =>
    ok ? [i + 1] : [],
  );
}

/**
 * 带电的矢量粒子在匀强磁场里（沿磁场不动），横向两个分量 W± 展开在朗道能级上。eB = 1。
 * 能量的平方 = 静能的平方 + 「协变旋度的平方」+ κ × 磁矩项。κ = 0 是最省事的耦合，κ = 1 是杨–米尔斯场多给的一项，
 * g = 1 + κ。返回横向的场（协变散度是 0）里，除去静能那一项的最低值。
 */
function lowestShift(kappa: number): number {
  // π₋|n⟩ = √(2n)|n−1⟩。D·W ∝ π₋W₊ + π₊W₋，旋度 ∝ π₋W₊ − π₊W₋，各带系数 1/√2。
  // W₊ 取 |n+1⟩、W₋ 取 |n−1⟩ 时两项都落在 |n⟩ 上，每个 n 各成一块。W₊ 取 |0⟩ 单独成一块。
  // 磁矩项：W₊ 每份 −1，W₋ 每份 +1。
  let lowest = -kappa; // W₊ 在 |0⟩：散度、旋度都是 0，只剩磁矩项
  for (let n = 0; n < 60; n++) {
    const p = Math.sqrt(2 * (n + 1)); // π₋ 作用在 |n+1⟩
    const q = n > 0 ? Math.sqrt(2 * n) : 0; // π₊ 作用在 |n−1⟩
    // 散度 0 的方向：(W₊, W₋) ∝ (q, −p)；n = 0 时只有 W₊、散度不是 0，不算
    if (n === 0) continue;
    const norm = p * p + q * q;
    const curl = (p * q + q * p) ** 2 / 2 / norm;
    const moment = (-(q * q) + p * p) / norm;
    lowest = Math.min(lowest, curl + kappa * moment);
  }
  return lowest;
}

/** 八个盖尔曼矩阵的一半。 */
function gellMannHalves(): Matrix[] {
  const zero = (): Matrix => Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => cx(0)));
  const list: Matrix[] = [];
  for (const [i, j] of [
    [0, 1],
    [0, 2],
    [1, 2],
  ] as const) {
    const real = zero();
    real[i]![j] = cx(0.5);
    real[j]![i] = cx(0.5);
    const imaginary = zero();
    imaginary[i]![j] = cx(0, -0.5);
    imaginary[j]![i] = cx(0, 0.5);
    list.push(real, imaginary);
  }
  const third = zero();
  third[0]![0] = cx(0.5);
  third[1]![1] = cx(-0.5);
  const eighth = zero();
  const w = 1 / (2 * Math.sqrt(3));
  eighth[0]![0] = cx(w);
  eighth[1]![1] = cx(w);
  eighth[2]![2] = cx(-2 * w);
  list.push(third, eighth);
  return list;
}

/** count 个夸克，每一对的 Σₐ TᵃTᵃ 全加起来，作用在颜色空间的一个向量上。 */
function pairSum(count: number): (v: Float64Array) => Float64Array {
  const T = gellMannHalves();
  // (i,k → j,l) 的元素；加起来以后是实数
  const element = (j: number, l: number, i: number, k: number): number =>
    T.reduce((s, m) => s + mul(m[j]![i]!, m[l]![k]!).re, 0);
  const dim = 3 ** count;
  const place = Array.from({ length: count }, (_, a) => 3 ** a);
  return (v) => {
    const out = new Float64Array(dim);
    for (let state = 0; state < dim; state++) {
      if (v[state] === 0) continue;
      for (let a = 0; a < count; a++) {
        for (let b = a + 1; b < count; b++) {
          const i = Math.floor(state / place[a]!) % 3;
          const k = Math.floor(state / place[b]!) % 3;
          for (let j = 0; j < 3; j++) {
            for (let l = 0; l < 3; l++) {
              const e = element(j, l, i, k);
              if (e === 0) continue;
              const to = state + (j - i) * place[a]! + (l - k) * place[b]!;
              out[to] = out[to]! + e * v[state]!;
            }
          }
        }
      }
    }
    return out;
  };
}

/** 幂法找最低的本征值。没有颜色的摆法正好是最低的那一档。 */
function lowestPairSum(count: number): number {
  const apply = pairSum(count);
  const dim = 3 ** count;
  const shift = 10; // 全体本征值都小于它
  let v = Float64Array.from({ length: dim }, (_, i) => Math.sin(i * 12.9898 + 1) * 0.5 + 0.1);
  let value = 0;
  for (let round = 0; round < 160; round++) {
    const w = apply(v);
    let norm = 0;
    let overlap = 0;
    let own = 0;
    const next = new Float64Array(dim);
    for (let i = 0; i < dim; i++) {
      overlap += v[i]! * w[i]!;
      own += v[i]! * v[i]!;
      next[i] = shift * v[i]! - w[i]!;
      norm += next[i]! ** 2;
    }
    value = overlap / own;
    for (let i = 0; i < dim; i++) next[i] = next[i]! / Math.sqrt(norm);
    v = next;
  }
  return value;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.non-abelian-gauge-fields',
  notes: {
    p1: '势乘 2，场强多出对易子那一项；A⁰ 沿 T¹ 时停着不动也换了种类；只含 T³ 的强波代进场方程，剩下的是 0，T¹、T² 掺着用就不是；外场沿 T³ 时，T¹ ± iT² 两种量子拐弯；各处转法不同时，Σₐ|Eᵃ|² 不变，单个分量变。对的是 C、E。',
    p2: '横向的场排在朗道能级上，最低的一级是 −κeB：κ = 1（g = 2）时能量平方是 m² − eB，κ = 0（g = 1）时正好是 m²。临界磁场 1.0917×10²⁰ T，照题面填 1.09 判对。',
    p3: '由同位素质量算，铜比铂每克多 0.93‰，题面取约千分之一。按 0.93‰ 算得 10.7、8.7。填一亿分之一（0.01）判错，把千分之一乘上去（10⁻⁵ 份百万分之一）判错。',
    p4: '六个夸克 729 维，15 对直接加，最低 −4；三个夸克 27 维，最低 −2。省下的是 0。按「每对 −2/3」加得 −10、低 6，判错。',
  },
  compute() {
    const p1 = problem1();

    // p2
    const strong = lowestShift(1);
    const plain = lowestShift(0);
    agree(strong, -1, 'p2：g = 2 时的最低一级', 1e-9);
    const critical = (4.41e9 * (80.4e3 / 0.511) ** 2) / -strong / 1e20;
    const ratio = Math.sqrt(1 + plain); // 磁场正好让 eB = m²
    agree(critical, 1.09, 'p2：三位有效数字', 0.005);

    // p3：同位素质量（u）和丰度
    const perGram = (list: readonly (readonly [number, number, number])[]): number =>
      list.reduce((s, [A, , share]) => s + A * share, 0) /
      list.reduce((s, [, m, share]) => s + m * share, 0);
    const copper = perGram([
      [63, 62.929597, 0.6915],
      [65, 64.927789, 0.3085],
    ]);
    const platinum = perGram([
      [192, 191.961039, 0.0078],
      [194, 193.962681, 0.3286],
      [195, 194.964792, 0.3378],
      [196, 195.964952, 0.2521],
      [198, 197.967893, 0.0736],
    ]);
    check(Math.abs(copper / platinum - 1 - 1e-3) < 1e-4, 'p3：铜比铂每克多约千分之一');
    const share = 1e-8 / 1e-3;

    // p4
    const six = lowestPairSum(6);
    const three = lowestPairSum(3);
    agree(three, -2, 'p4：三个夸克', 1e-6);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [critical, ratio] },
      p3: { type: 'tuple', value: [share / 1e-6, (share * 8.1e-37) / 1e-42] },
      p4: { type: 'tuple', value: [Math.round(six * 1e6) / 1e6, Math.round((2 * three - six) * 1e6) / 1e6] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
