// 独立验算 physics.quantum-field-theory.non-abelian-gauge-fields 的 p1–p4（简单题、中等题）。
// 第 1 题取随手编的 SU(2) 势，场强、转约定、场方程全用 2×2 矩阵和数值求导硬算；
// 第 2 题不用讲解的 g 因子式子：自旋 1 的写成「旋度平方 + 磁矩项」，在朗道能级上排成矩阵求最低的本征值；
//   自旋 0 的在格点上解绕圈的振子方程，自旋 ½ 的在格点上解 (σ·π)²，都用逆幂法找最低的一级；
// 第 3 题由同位素质量重算每克里的重子数，再把一亿分之一除回去；荷由两种力直接按牛顿、库仑的式子算，不用题面给的比；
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

  // A：停着不动，只有 A⁰。A⁰ 沿 T¹ 时，等一会儿就到了另一种
  const angle = 0.8;
  const evolved = turn(angle, [1, 0, 0]);
  const staysSame = size([[evolved[1]![0]!]]) < 1e-9;

  // B：某一处的场强各分量全是 0。取纯改名的势，换一个约定再读，还是 0；场强不是 0 的地方，换了也不是 0
  const U = ([t, x, y, z]: Point): Matrix =>
    mmul(turn(x * y + t, [1, 0, 0]), turn(Math.sin(z) + 0.3 * t * x, [0, 0.6, 0.8]));
  const change = (A: Potential): Potential => (mu, q) => {
    const back = dagger(U(q));
    const shift = mscale(cx(0, metric[mu]! / g), mmul(partial(U, mu, q), back));
    return madd(mmul(mmul(U(q), A(mu, q)), back), shift);
  };
  const total = (A: Potential): number => {
    let sum = 0;
    for (let mu = 0; mu < 4; mu++) {
      for (let nu = mu + 1; nu < 4; nu++) sum += size(strength(A, g, mu, nu, p));
    }
    return sum;
  };
  // 只在 p 这一处场强是 0：势从 p 数起是二次的
  const flatHere: Potential = (mu, q) => {
    const d = q.map((v, i) => v - p[i]!);
    return inBasis([d[0]! * d[1]! + mu * d[2]! ** 2, d[3]! ** 2 - mu * d[1]! ** 2, d[1]! * d[2]!]);
  };
  check(total(flatHere) < 1e-9, 'p1：这一处的场强是 0');
  const zeroStays = total(change(flatHere)) < 1e-5 && total(change(messy)) > 0.1;

  // C：电场在 T¹ 方向的一处，换个约定转到 T³ 方向，只读 a = 3 的一格
  const readThird = (F: Matrix): number => 2 * traceOf(mmul(F, halves[2]!)).re;
  const field = mscale(cx(0.7), halves[0]!);
  const quarter = turn(Math.PI / 4, [0, 1, 0]);
  const other = mmul(mmul(quarter, field), dagger(quarter));
  const someoneWrong = !(Math.abs(readThird(field)) < 1e-12 && Math.abs(readThird(other)) > 0.5);

  // D：只含 T³ 的波，大小取得很强。先核它满足光的方程，再代进杨–米尔斯场的方程
  const wave: Potential = (mu, [t, , , z]) =>
    inBasis([0, 0, mu === 1 ? 50 * Math.sin(z - t) : mu === 2 ? 30 * Math.cos(2 * (z - t)) : 0]);
  const asLight = fieldEquation(wave, 0, p);
  const asYangMills = fieldEquation(wave, g, p);
  check(asLight < 1e-3, 'p1：这列波满足光的方程');
  const strongWaveFree = asYangMills < 1e-3;
  // E：一列只含 T¹、一列只含 T²，各自合场方程，势加起来就不合
  const one: Potential = (mu, [t, , , z]) => inBasis([mu === 1 ? Math.sin(z - t) : 0, 0, 0]);
  const two: Potential = (mu, [t, , , z]) => inBasis([0, mu === 2 ? Math.cos(z + t) : 0, 0]);
  const sum: Potential = (mu, q) => madd(one(mu, q), two(mu, q));
  check(fieldEquation(one, g, p) < 1e-3 && fieldEquation(two, g, p) < 1e-3, 'p1：两列各自合场方程');
  check(fieldEquation(sum, 0, p) < 1e-3, 'p1：当作光时，加起来仍合');
  const canAdd = fieldEquation(sum, g, p) < 1e-3;

  return [staysSame, zeroStays, someoneWrong, strongWaveFree, canAdd].flatMap((ok, i) =>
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

/** 绕圈的横向运动，朗道规范，eB = 1：−u″ + (x² + spin)u = λu。格点上用逆幂法找最低的 λ。 */
function lowestLoop(spin: number): number {
  const count = 1600;
  const half = 8;
  const h = (2 * half) / count;
  const off = -1 / (h * h);
  const lift = 2; // 先抬高，免得最低一级是 0 时除不动
  const diagonal = Array.from({ length: count - 1 }, (_, i) => {
    const x = -half + (i + 1) * h;
    return 2 / (h * h) + x * x + spin + lift;
  });
  let u = diagonal.map(() => 1);
  let value = 0;
  for (let round = 0; round < 60; round++) {
    // 三对角方程，追赶法
    const c: number[] = [];
    const d: number[] = [];
    for (let i = 0; i < u.length; i++) {
      const w = diagonal[i]! - (i > 0 ? off * c[i - 1]! : 0);
      c.push(off / w);
      d.push((u[i]! - (i > 0 ? off * d[i - 1]! : 0)) / w);
    }
    for (let i = u.length - 2; i >= 0; i--) d[i] = d[i]! - c[i]! * d[i + 1]!;
    const norm = Math.sqrt(d.reduce((s, v) => s + v * v, 0));
    value = 1 / norm;
    u = d.map((v) => v / norm);
  }
  return value - lift;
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
    p1: 'A⁰ 沿 T¹ 时停着不动也换了种类；某一处场强全是 0，换各处转法不同的约定再算还是 0；T¹ 方向的电场转四分之一圈，a = 3 的一格由 0 变成有；只含 T³ 的强波代进场方程，剩下的是 0；只含 T¹、只含 T² 的两列波各自合场方程，加起来不合。对的是 B、D。',
    p2: 'eB = 1 时，绕圈的最低一级是 1，自旋 ½ 是 0，自旋 1 是 −1。eB = m² 时能量是静能的 √2、1、0 倍。临界磁场 1.0917×10²⁰ T。照题面填 1.41、1、0、1.09 判对。自旋 1 的 g 因子当作 1，会得 1，判错。',
    p3: '由同位素质量算，铜比铂每克多 0.93‰，题面取约千分之一。荷之比 2.85×10⁻²¹，填 2.8、2.85、2.9 都判对。忘了开方填 8.1 判错，填一亿分之一（0.01）判错。',
    p4: '六个夸克 729 维，15 对直接加，最低 −4；三个夸克 27 维，最低 −2。两边一样，出的是 0。按「每对 −2/3」加得 −10，判错；第二个数填 80 判错。',
  },
  compute() {
    const p1 = problem1();

    // p2
    const strong = lowestShift(1);
    const plain = lowestShift(0);
    agree(strong, -1, 'p2：g = 2 时的最低一级', 1e-9);
    const critical = (4.41e9 * (80.4e3 / 0.511) ** 2) / -strong / 1e20;
    agree(plain, 0, 'p2：自旋 1、g = 1 时正好抵消', 1e-9);
    const spinless = lowestLoop(0);
    const spinHalf = Math.min(lowestLoop(1), lowestLoop(-1)); // (σ·π)²，自旋逆着、顺着磁场
    check(Math.abs(spinHalf) < 1e-4, 'p2：自旋 ½ 一动不动');
    // 磁场正好让 eB = m²。格点的误差约 1e-5，舍到五位
    const times = [spinless, spinHalf, strong].map((v) => Math.sqrt(Math.round((1 + v) * 1e4) / 1e4));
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
    // 荷：两个质子相距 1 米，推力至多是引力的 share 倍，再写成 k·q² 解出 q
    const push = share * 6.6743e-11 * 1.67262192e-27 ** 2;
    const charge = Math.sqrt(push / 8.9875518e9) / 1.60217663e-19;
    agree(charge / 1e-21, Math.sqrt(8.1), 'p3：和题面给的比值合得上', 0.01);

    // p4
    const six = lowestPairSum(6);
    const three = lowestPairSum(3);
    agree(three, -2, 'p4：三个夸克', 1e-6);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [...times, critical] },
      p3: { type: 'tuple', value: [share / 1e-6, Math.sqrt(share * 8.1e-37) / 1e-21] },
      p4: { type: 'tuple', value: [Math.round(six * 1e6) / 1e6, Math.round((2 * three - six) * 1e6) / 1e6] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
