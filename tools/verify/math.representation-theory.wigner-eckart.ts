// 独立验算 math.representation-theory.wigner-eckart 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用选择定则，也不查系数表：角动量的矩阵直接写出来，解线性方程组，或把状态逐个拼出来。
// 单独运行：npx tsx tools/verify/math.representation-theory.wigner-eckart.ts

import { fileURLToPath } from 'node:url';
import { rref } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

type Matrix = number[][];

/** 编号 n/2 的 z 分量、升算符、降算符，行列按 m 从大到小排，单位取 ħ = 1，都是实数。 */
interface Spin {
  z: Matrix;
  up: Matrix;
  down: Matrix;
}

const zeros = (rows: number, cols: number): Matrix => Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
const identity = (n: number): Matrix => zeros(n, n).map((row, i) => row.map((_, j) => (i === j ? 1 : 0)));
const plus = (A: Matrix, B: Matrix, b = 1): Matrix => A.map((row, i) => row.map((x, j) => x + b * B[i][j]));
const times = (A: Matrix, B: Matrix): Matrix => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => s + x * B[k][j], 0)));
const apply = (A: Matrix, v: number[]): number[] => A.map((row) => row.reduce((s, x, k) => s + x * v[k], 0));
const dot = (u: number[], v: number[]): number => u.reduce((s, x, k) => s + x * v[k], 0);

function spin(n: number): Spin {
  const j = n / 2;
  const [z, up, down] = [zeros(n + 1, n + 1), zeros(n + 1, n + 1), zeros(n + 1, n + 1)];
  for (let k = 0; k <= n; k++) {
    const m = j - k;
    z[k][k] = m;
    if (k > 0) up[k - 1][k] = Math.sqrt(j * (j + 1) - m * (m + 1));
    if (k < n) down[k + 1][k] = Math.sqrt(j * (j + 1) - m * (m - 1));
  }
  return { z, up, down };
}

function kron(A: Matrix, B: Matrix): Matrix {
  const out = zeros(A.length * B.length, A[0].length * B[0].length);
  A.forEach((row, i) => row.forEach((a, j) => B.forEach((r, k) => r.forEach((b, l) => (out[i * B.length + k][j * B[0].length + l] = a * b)))));
  return out;
}

/** 两份合起来：同一个生成元在两边相加。 */
function together(a: Spin, b: Spin): Spin {
  const [p, q] = [identity(a.z.length), identity(b.z.length)];
  const both = (x: Matrix, y: Matrix): Matrix => plus(kron(x, q), kron(p, y));
  return { z: both(a.z, b.z), up: both(a.up, b.up), down: both(a.down, b.down) };
}

/** 总角动量的平方，(升降 + 降升)/2 + z²。 */
const square = (s: Spin): Matrix => plus(plus(times(s.up, s.down), times(s.down, s.up)).map((row) => row.map((x) => x / 2)), times(s.z, s.z));

/**
 * 编号 j 到编号 j'、k 阶的全部张量算符（编号都给两倍）。
 * 2k+1 个矩阵的每一格当未知数，方程是 [J, T_q] 等于同一个 J 在 V_k 上怎样混合 T_q。返回解空间的一组基，
 * 每个解是一个函数 (m', q, m) → 矩阵元，m'、m 也给两倍。
 */
function tensorOperators(twiceJ: number, twiceK: number, twiceTo: number): ((to: number, q: number, from: number) => number)[] {
  const [from, rank, to] = [twiceJ, twiceK, twiceTo].map(spin);
  const [a, b, c] = [from.z.length, rank.z.length, to.z.length];
  const at = (row: number, q: number, col: number): number => (row * b + q) * a + col;
  const rows: Matrix = [];
  for (const key of ['z', 'up', 'down'] as const)
    for (let r = 0; r < c; r++)
      for (let q = 0; q < b; q++)
        for (let s = 0; s < a; s++) {
          const eq = new Array<number>(a * b * c).fill(0);
          for (let i = 0; i < c; i++) eq[at(i, q, s)] += to[key][r][i];
          for (let i = 0; i < a; i++) eq[at(r, q, i)] -= from[key][i][s];
          for (let i = 0; i < b; i++) eq[at(r, i, s)] -= rank[key][i][q];
          if (eq.some((x) => x !== 0)) rows.push(eq);
        }
  const { R, pivots } = rref(rows, 1e-9);
  const free = Array.from({ length: a * b * c }, (_, i) => i).filter((i) => !pivots.includes(i));
  return free.map((f) => {
    const v = new Array<number>(a * b * c).fill(0);
    v[f] = 1;
    pivots.forEach((p, r) => (v[p] = -R[r][f]));
    return (m1, q, m) => v[at((twiceTo - m1) / 2, twiceK / 2 - q, (twiceJ - m) / 2)];
  });
}

// ---------------------------------------------------------------------------
// p1：把合得上转动的算符全部解出来，看题里的那个数是不是对每个解都是 0。是 0 而表里填了不是 0 的数，就是抄错的。
// 前五格是「m 取最大时的平均值」。另用一种办法核：两头都是 j 时，k 阶的一组有没有，数 V_j ⊗ V_k ⊗ V_j 里不变的有几维。
// ---------------------------------------------------------------------------

/** 几份编号（给两倍）的张量积里，不变的有几维：总 z 分量取 0 的次数减去取 1 的次数。 */
function invariant(parts: number[]): number {
  let counts = new Map([[0, 1]]);
  for (const twice of parts) {
    const next = new Map<number, number>();
    for (const [M, n] of counts) for (let m = -twice; m <= twice; m += 2) next.set(M + m, (next.get(M + m) ?? 0) + n);
    counts = next;
  }
  return (counts.get(0) ?? 0) - (counts.get(2) ?? 0);
}

function p1(): number[] {
  // [两倍的自旋, 阶]：氯-35 磁八极、氘核磁八极、碳-12 自旋 2 的电四极、铥-169 基态电四极、碳-12 基态磁矩。
  const rows: [number, number][] = [[3, 3], [2, 3], [4, 2], [1, 2], [0, 1]];
  const mustVanish = rows.map(([twiceJ, k]) => {
    const zero = tensorOperators(twiceJ, 2 * k, twiceJ).every((t) => Math.abs(t(twiceJ, 0, twiceJ)) < 1e-9);
    if (zero !== (invariant([twiceJ, 2 * k, twiceJ]) === 0)) throw new Error(`p1：两种办法不一样（2j = ${twiceJ}，k = ${k}）`);
    return zero;
  });
  const vector = tensorOperators(2, 2, 2);
  // 两个能级之间，j = 1 到 j = 1、一阶的不变维数是 1，所以解就是 J 自己的倍数，它在 m = 0 上是 0。
  if (vector.length !== 1 || invariant([2, 2, 2]) !== 1 || spin(2).z[1][1] !== 0) throw new Error('p1：最后一格的两种办法不一样');
  mustVanish.push(vector.every((t) => Math.abs(t(0, 0, 0)) < 1e-9));
  return mustVanish.flatMap((zero, i) => (zero ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p2：要算的个数就是合得上转动的规则空间的维数。
// （1）F 和 F' 一对一对解方程，维数相加；另用总 z 分量的次数相减再数一遍。
// （2）算符在原子核上什么也不做，只剩电子的规则；再真的乘上原子核的恒等矩阵，核对它也合得上整个原子的转动。
// ---------------------------------------------------------------------------

function p2(): number[] {
  const lower = [6, 8];
  const upper = [4, 6, 8, 10];
  const size = (list: number[]): number => list.reduce((s, twice) => s + twice + 1, 0);
  if (size(lower) !== 16 || size(upper) !== 32) throw new Error('p2：题面给的状态数不对');
  const whole = lower.reduce((s, f) => s + upper.reduce((t, g) => t + tensorOperators(f, 2, g).length, 0), 0);

  // 下面 ⊗ 光 ⊗ 上面里数不变的规则。
  if (invariant([7, 1, 2, 7, 3]) !== whole) throw new Error('p2：两种数法不一样');

  const electron = tensorOperators(1, 2, 3);
  if (invariant([1, 2, 3]) !== electron.length) throw new Error('p2：电子的两种数法不一样');
  const nucleus = spin(7);
  const [low, high, light] = [together(nucleus, spin(1)), together(nucleus, spin(3)), spin(2)];
  for (const t of electron) {
    const T = [2, 0, -2].map((q) => kron(identity(8), [3, 1, -1, -3].map((to) => [1, -1].map((from) => t(to, q / 2, from)))));
    for (const key of ['z', 'up', 'down'] as const)
      T.forEach((Tq, q) => {
        const left = plus(times(high[key], Tq), times(Tq, low[key]), -1);
        const right = T.reduce((sum, Tr, r) => plus(sum, Tr, light[key][r][q]), zeros(32, 16));
        if (plus(left, right, -1).flat().some((x) => Math.abs(x) > 1e-9)) throw new Error('p2：乘上原子核以后不再合得上转动');
      });
  }
  return [whole, electron.length];
}

// ---------------------------------------------------------------------------
// p3：状态直接写成「轨道 ⊗ 自旋」。光只碰轨道：从 3s、自旋朝下，吸收使 m 加 1 的光子，得到轨道 m=1、自旋朝下。
// 用总角动量的平方把其中某一个 j 的一份投出来。放光也只碰轨道，三种 q 都收：落回自旋朝上的机会就是朝上那一份的平方和。
// 第三个数：两级上的原子各能吸收多少，比一比。拨到朝上以后吸收变少的，光越来越亮。
// ---------------------------------------------------------------------------

function p3(): number[] {
  const total = square(together(spin(2), spin(1)));
  // 次序：轨道 m = 1、0、-1，每个里自旋先上后下。吸收以后轨道是 m = 1，自旋照旧。
  const spinUp = [1, 0, 0, 0, 0, 0];
  const spinDown = [0, 1, 0, 0, 0, 0];
  const project = (j: number, start: number[]): number[] => {
    const other = j === 0.5 ? 1.5 : 0.5;
    const projector = plus(total, identity(6), -other * (other + 1)).map((row) => row.map((x) => x / (j * (j + 1) - other * (other + 1))));
    return apply(projector, start);
  };
  const photons = (j: number): number => {
    const state = project(j, spinDown);
    const up = state.reduce((s, x, i) => (i % 2 === 0 ? s + x * x : s), 0) / dot(state, state);
    // 每次落在朝下的，又回到同一个起点：把「恰好第 n 次才成功」逐项加起来。
    let mean = 0;
    for (let n = 1, still = 1; n <= 400; n++, still *= 1 - up) mean += n * still * up;
    return mean;
  };
  // 吸收的强弱正比于投到那一级上的平方和。
  const absorbed = (j: number, start: number[]): number => dot(project(j, start), project(j, start));
  const brighter = [0.5, 1.5].flatMap((j, i) => (absorbed(j, spinUp) < absorbed(j, spinDown) - 1e-9 ? [i + 1] : []));
  if (brighter.length !== 1) throw new Error('p3：越来越亮的不是恰好一条');
  return [photons(0.5), photons(1.5), brighter[0]];
}

// ---------------------------------------------------------------------------
// p4：L ⊗ S 里先找出编号 J、m = J 的状态（z 分量是 J、升一次得 0），降下来得到整个能级。
// 直接求 Lz + 2Sz 在各个 m 上的平均值，除以 m 得 g；每个 m 都得同一个 g。
// J = 0 只有一个状态：直接看 Lz + 2Sz 的平均值，是 0。
// 第四个数是选前提，把另两条排除：第 1 条，把自旋的倍数换一遍，铕总是 0，镝只在 2 附近对得上；第 3 条，L + 2S 的三个分量合乎矢量的对易关系。
// 另核 Lz + 2Sz 真的把 J = 0 的状态送到别的 J 去（第 2 条会坏的来源）。
// ---------------------------------------------------------------------------

function moment(twiceL: number, twiceS: number, twiceJ: number, spinWeight = 2): number {
  const [L, S] = [spin(twiceL), spin(twiceS)];
  const both = together(L, S);
  const n = both.z.length;
  const { R, pivots } = rref([...plus(both.z, identity(n), -twiceJ / 2), ...both.up], 1e-9);
  const free = Array.from({ length: n }, (_, i) => i).filter((i) => !pivots.includes(i));
  if (free.length !== 1) throw new Error('p4：编号 J 的不是恰好一份');
  let v = new Array<number>(n).fill(0);
  v[free[0]] = 1;
  pivots.forEach((c, r) => (v[c] = -R[r][free[0]]));
  const magnet = plus(kron(L.z, identity(twiceS + 1)), kron(identity(twiceL + 1), S.z), spinWeight);
  if (twiceJ === 0) {
    const pushed = apply(magnet, v);
    if (Math.abs(dot(v, pushed)) > 1e-9) throw new Error('p4：J = 0 的平均值不是 0');
    if (spinWeight !== 1 && dot(pushed, pushed) < 1e-3) throw new Error('p4：L + 2S 没有把 J = 0 的状态送出去');
    return 0;
  }
  const ratios: number[] = [];
  for (let twiceM = twiceJ; twiceM >= -twiceJ; twiceM -= 2) {
    ratios.push(dot(v, apply(magnet, v)) / dot(v, v) / (twiceM / 2));
    v = apply(both.down, v);
  }
  if (ratios.some((g) => Math.abs(g - ratios[0]) > 1e-9)) throw new Error('p4：各个 m 的 g 不一样');
  const J = twiceJ / 2;
  return ratios[0] * Math.sqrt(J * (J + 1));
}

/** 量到的数和算出的对不对得上（一成以内），再排除三条前提里的两条。 */
function brokenPremise(values: number[]): number {
  const measured = [10.6, 1.5, 3.4];
  const off = values.map((x, i) => Math.abs(x - measured[i]) > 0.1 * measured[i]);
  if (off.join() !== 'false,true,true') throw new Error('p4：对不上的不是钐和铕');
  // 第 1 条：自旋的倍数从 0 到 4 每隔 0.05 换一遍。铕换成几倍都是 0，补不回来；镝只在 2 附近才对得上。
  const fits: number[] = [];
  for (let step = 0; step <= 80; step++) {
    const weight = step / 20;
    if (Math.abs(moment(6, 6, 0, weight)) > 1e-9) throw new Error('p4：换了自旋的倍数，铕不是 0');
    if (Math.abs(moment(10, 5, 15, weight) - measured[0]) < 0.01 * measured[0]) fits.push(weight);
  }
  if (!fits.includes(2) || fits.some((x) => Math.abs(x - 2) > 0.1)) throw new Error('p4：镝不要求自旋加倍');
  // [J+, Vz] = −(V+)、[Jz, V+] = V+：L + 2S 是矢量算符（取镝、钐的 L、S 来核）。
  const [L, S] = [spin(10), spin(5)];
  const both = together(L, S);
  const mix = (l: Matrix, s: Matrix): Matrix => plus(kron(l, identity(6)), kron(identity(11), s), 2);
  const [Vz, Vup] = [mix(L.z, S.z), mix(L.up, S.up)];
  const commutator = (A: Matrix, B: Matrix): Matrix => plus(times(A, B), times(B, A), -1);
  const vector = [plus(commutator(both.up, Vz), Vup), plus(commutator(both.z, Vup), Vup, -1)].every((M) => M.flat().every((x) => Math.abs(x) < 1e-9));
  if (!vector) throw new Error('p4：L + 2S 不是矢量算符');
  return 2;
}

function p4(): number[] {
  const values = [moment(10, 5, 15), moment(10, 5, 5), moment(6, 6, 0)];
  return [...values, brokenPremise(values)];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.wigner-eckart',
  notes: {
    p1: '把每个分量的每一格当未知数，解「和三个角动量的对易子照 V_k 混合」的方程组，求出全部合得上转动的算符，再看题里的数是不是对每个解都是 0；另在三份的张量积里数总 z 分量的次数，核对有没有这样的算符。没有用选择定则，也没有查系数表。',
    p2: '（1）F、F′ 一对一对解方程，解空间的维数相加；另在五份的张量积里数总 z 分量的次数，相减得同一个数。（2）只解电子的方程，再乘上原子核的恒等矩阵，核对它满足整个原子的方程。',
    p3: '状态写成「轨道 ⊗ 自旋」，用总角动量的平方投出 j 的一份，读自旋朝上占多少；光子个数按「恰好第 n 次才成功」逐项相加；第三个数比较自旋朝上、朝下时各能吸收多少。',
    p4: '在 L ⊗ S 里解出最高的状态，逐级降下来，直接求 Lz + 2Sz 的平均值，除以 m 得 g，各个 m 都核对过；铕的 J = 0 直接求平均。没有套朗德的式子。第四个数是选前提，脚本核了对不上的是后两种、L + 2S 是矢量算符，自旋换成别的倍数铕仍是 0、镝反而对不上，所以剩第 2 条。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
