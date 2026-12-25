// 独立验算 math.representation-theory.lorentz-representations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解的公式：p1 真的把矩阵造出来，数它们张成多少维、量转满一圈的结果；p2 拿随机的推进、转动去试；
// p3 解自由电子的狄拉克方程求左右两份之比，再用推进静止旋量对照；p4 把三维的快度全部放开，数值上找最弱的电场。
// 单独运行：npx tsx tools/verify/math.representation-theory.lorentz-representations.ts

import { fileURLToPath } from 'node:url';
import {
  cabs, cadd, cconj, cconjT, cmatMul, cmul, cross, dot, norm, rng, scale, type CMat, type Cx, type Vec,
} from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

const near = (x: number, y: number, tol: number, what: string): void => {
  if (!(Math.abs(x - y) <= tol)) throw new Error(`${what}：${x} 和 ${y} 对不上`);
};
const c = (re: number, im = 0): Cx => [re, im];
const csum = (xs: Cx[]): Cx => xs.reduce(cadd, c(0));
const abs2 = (a: Cx): number => a[0] ** 2 + a[1] ** 2;

// ---------------------------------------------------------------------------
// SL(2,C) 的元素。exp2(v) = exp(v·σ)，v 是三个复数：v 取实数是推进，取纯虚数是转动。
// ---------------------------------------------------------------------------

/** 用幂级数算 exp(v·σ)，不用现成的双曲函数式子。 */
function exp2(v: Cx[]): CMat {
  const i = c(0, 1);
  const M: CMat = [
    [v[2], cadd(v[0], cmul(c(-1), cmul(i, v[1])))],
    [cadd(v[0], cmul(i, v[1])), cmul(c(-1), v[2])],
  ];
  let term: CMat = [[c(1), c(0)], [c(0), c(1)]];
  let sum = term;
  for (let n = 1; n < 80; n++) {
    term = cmatMul(term, M).map((row) => row.map((x) => cmul(x, c(1 / n))));
    sum = sum.map((row, r) => row.map((x, k) => cadd(x, term[r][k])));
  }
  return sum;
}
const inv2 = (A: CMat): CMat => [[A[1][1], cmul(c(-1), A[0][1])], [cmul(c(-1), A[1][0]), A[0][0]]];
/** 左手旋量乘的矩阵。 */
const leftOf = (A: CMat): CMat => inv2(cconjT(A));
const apply = (A: CMat, x: Cx[]): Cx[] => A.map((row) => csum(row.map((a, j) => cmul(a, x[j]))));

// ---------------------------------------------------------------------------
// p1：四个复数的不可约表示。把 M 的 m 次对称幂（两个变量的 m 次齐次式）写成矩阵，
// 左手的 m 次、右手的 n 次做张量积，维数是 (m+1)(n+1)。逐个 (m, n) 真的造出来：
//   维数是不是 4；随机元素的矩阵张成的空间是不是 16 维（张满就不可约）；沿一根轴一小步一小步转满一圈得到 +I 还是 −I；
//   两两的迹在同一个元素上不同，就不等价。
// ---------------------------------------------------------------------------

/** (αx + γy)^p (βx + δy)^q 展开的系数，即 m 次对称幂的矩阵。 */
function symPower(M: CMat, m: number): CMat {
  const times = (p: Cx[], q: Cx[]): Cx[] => {
    const out: Cx[] = Array.from({ length: p.length + q.length - 1 }, () => c(0));
    p.forEach((a, i) => q.forEach((b, j) => (out[i + j] = cadd(out[i + j], cmul(a, b)))));
    return out;
  };
  const cols = Array.from({ length: m + 1 }, (_, k) => {
    let poly: Cx[] = [c(1)];
    for (let t = 0; t < m; t++) poly = times(poly, t < m - k ? [M[0][0], M[1][0]] : [M[0][1], M[1][1]]);
    return poly;
  });
  return Array.from({ length: m + 1 }, (_, i) => cols.map((col) => col[i]));
}
const kron = (A: CMat, B: CMat): CMat => A.flatMap((ra) => B.map((rb) => ra.flatMap((a) => rb.map((b) => cmul(a, b)))));
const rep = (m: number, n: number, A: CMat): CMat => kron(symPower(leftOf(A), m), symPower(A, n));
const ctrace = (A: CMat): Cx => csum(A.map((row, i) => row[i]));

/** 复向量组的秩：逐个减去已有方向上的投影。 */
function crank(vectors: Cx[][]): number {
  const basis: Cx[][] = [];
  for (const v of vectors) {
    let w = v;
    for (let pass = 0; pass < 2; pass++) {
      for (const e of basis) {
        const k = csum(e.map((x, i) => cmul(cconj(x), w[i])));
        w = w.map((x, i) => cadd(x, cmul(c(-1), cmul(k, e[i]))));
      }
    }
    const size = Math.sqrt(w.reduce((s, x) => s + abs2(x), 0));
    const full = Math.sqrt(v.reduce((s, x) => s + abs2(x), 0));
    if (size > 1e-6 * full) basis.push(w.map((x) => cmul(x, c(1 / size))));
  }
  return basis.length;
}

function p1Count(): number[] {
  const random = rng(34);
  const pick = (): CMat => exp2([0, 1, 2].map(() => c(random() - 0.5, random() - 0.5)));
  // 沿 z 轴转满一圈，分成 720 小步乘起来。
  const step = exp2([c(0), c(0), c(0, -Math.PI / 720)]);
  let full: CMat = [[c(1), c(0)], [c(0), c(1)]];
  for (let k = 0; k < 720; k++) full = cmatMul(step, full);
  const probe = pick();
  const found: { flips: boolean; trace: Cx }[] = [];
  // 维数是 4，所以 m、n 都不超过 3；多扫几格。
  for (let m = 0; m <= 5; m++) {
    for (let n = 0; n <= 5; n++) {
      const R = rep(m, n, full);
      if (R.length !== 4) continue;
      const samples = Array.from({ length: 60 }, () => rep(m, n, pick()).flat());
      near(crank(samples), 16, 0, `p1 (${m}, ${n}) 张成的维数`);
      // 守乘法：随机两个元素。
      const [A, B] = [pick(), pick()];
      const gap = cmatMul(rep(m, n, A), rep(m, n, B)).flat().map((x, i) => cabs(cadd(x, cmul(c(-1), rep(m, n, cmatMul(A, B)).flat()[i]))));
      near(Math.max(...gap), 0, 1e-9, 'p1 守乘法');
      const sign = Math.round(R[0][0][0]);
      R.forEach((row, i) => row.forEach((x, j) => near(cabs(cadd(x, c(i === j ? -sign : 0))), 0, 1e-9, 'p1 转满一圈')));
      found.push({ flips: sign === -1, trace: ctrace(rep(m, n, probe)) });
    }
  }
  found.forEach((x, i) => found.slice(0, i).forEach((y) => {
    if (cabs(cadd(x.trace, cmul(c(-1), y.trace))) < 1e-6) throw new Error('p1 有两种的迹相同');
  }));
  return [found.length, found.filter((x) => x.flips).length];
}

// ---------------------------------------------------------------------------
// p2：五个式子，拿随机的旋量、随机的推进和转动（连同先转再推的混合）去试。变了一次就划掉。
// ---------------------------------------------------------------------------

function p2Options(): number[] {
  const random = rng(5);
  const z = (): Cx => c(2 * random() - 1, 2 * random() - 1);
  type Triple = { psi: Cx[]; phi: Cx[]; chi: Cx[] };
  const options: ((t: Triple) => Cx)[] = [
    ({ psi }) => c(abs2(psi[0]) + abs2(psi[1])),
    ({ psi, chi }) => c([...psi, ...chi].reduce((s, x) => s + abs2(x), 0)),
    ({ psi, phi }) => cadd(cmul(psi[0], phi[0]), cmul(psi[1], phi[1])),
    ({ psi, chi }) => cadd(cmul(cconj(chi[0]), psi[0]), cmul(cconj(chi[1]), psi[1])),
    ({ psi, phi }) => cadd(cmul(psi[0], phi[1]), cmul(c(-1), cmul(psi[1], phi[0]))),
  ];
  return options.flatMap((f, i) => {
    for (let trial = 0; trial < 200; trial++) {
      const t: Triple = { psi: [z(), z()], phi: [z(), z()], chi: [z(), z()] };
      const v = [random() - 0.5, random() - 0.5, random() - 0.5];
      const boost = exp2(v.map((x) => c(2 * x)));
      const turn = exp2(v.map((_, k) => c(0, 3 * (v[(k + 1) % 3] + 0.1))));
      const A = [boost, turn, cmatMul(boost, turn)][trial % 3];
      const moved: Triple = { psi: apply(A, t.psi), phi: apply(A, t.phi), chi: apply(leftOf(A), t.chi) };
      if (cabs(cadd(f(moved), cmul(c(-1), f(t)))) > 1e-8) return [];
    }
    return [i + 1];
  });
}

// ---------------------------------------------------------------------------
// p3：能量 E、动量 p 沿 z 的自由电子（m = 1）。手征写法下狄拉克方程是 m ψ_L = (E − p σ_z) ψ_R，
// 自旋顺着 z 时 σ_z = +1，逆着时 −1。机会正比于左手一份占的比例，两种状态别的条件一样。
// 对照：静止旋量两份相等，按推进矩阵推起来。
// ---------------------------------------------------------------------------

function p3PerHundred(beta: number): number {
  const E = 1 / Math.sqrt(1 - beta * beta);
  const p = E * beta;
  const share = (sigma: 1 | -1): number => {
    const right = 1;
    const left = (E - p * sigma) * right;
    return left ** 2 / (left ** 2 + right ** 2);
  };
  const byBoost = (sigma: 1 | -1): number => {
    // 换到朝 −z 走的观察者：坐标的矩阵是 exp(+ζσ_z/2)。
    const A = exp2([c(0), c(0), c(Math.atanh(beta) / 2)]);
    const rest: Cx[] = sigma === 1 ? [c(1), c(0)] : [c(0), c(1)];
    const size = (x: Cx[]): number => x.reduce((s, y) => s + abs2(y), 0);
    const [l, r] = [size(apply(leftOf(A), rest)), size(apply(A, rest))];
    return l / (l + r);
  };
  near(share(1), byBoost(1), 1e-12, 'p3 两种算法');
  near(share(-1), byBoost(-1), 1e-12, 'p3 两种算法');
  // 题面给的速率和动能对得上：γ = 1 + 194/511。
  near(Math.sqrt(1 - 1 / (1 + 194 / 511) ** 2), 0.689, 5e-4, 'p3 速率');
  return (100 * share(1)) / (share(1) + share(-1));
}

// ---------------------------------------------------------------------------
// p4：E、cB 大小都是 5，夹角 60°。快度是三维矢量，从许多起点用步长减半的逐轴搜索找 |E'| 的最小值。
// 不预先假定速度垂直于两个场，也不用不变量。
// ---------------------------------------------------------------------------

function weakestE(E: Vec, B: Vec): number {
  const field = (w: Vec): number => {
    const zeta = norm(w);
    if (zeta === 0) return norm(E);
    const n = scale(1 / zeta, w);
    const [ch, sh] = [Math.cosh(zeta), Math.sinh(zeta)];
    const along = dot(E, n);
    const nB = cross(n, B);
    return norm(E.map((x, i) => along * n[i] + ch * (x - along * n[i]) + sh * nB[i]));
  };
  const random = rng(8);
  let best = Infinity;
  for (let start = 0; start < 40; start++) {
    let w: Vec = [0, 1, 2].map(() => 4 * random() - 2);
    let value = field(w);
    for (let h = 0.5; h > 1e-9;) {
      let moved = false;
      for (let axis = 0; axis < 3; axis++) {
        for (const s of [h, -h]) {
          const next = w.map((x, i) => (i === axis ? x + s : x));
          const v = field(next);
          if (v < value) [w, value, moved] = [next, v, true];
        }
      }
      if (!moved) h /= 2;
    }
    best = Math.min(best, value);
  }
  return best;
}

export const verification: Verification = {
  lesson: 'math.representation-theory.lorentz-representations',
  notes: {
    p1: '左手 m 次、右手 n 次的对称幂做张量积，逐个造出 4 阶矩阵；随机元素张满 16 维（不可约），迹两两不同，再把转满一圈的矩阵乘出来看正负',
    p2: '随机旋量配随机推进、转动、两者相乘各试，变过一次就划掉',
    p3: '解自由电子的狄拉克方程得左右之比，用推进静止旋量对照；动能 194 keV 对出速率 0.689c',
    p4: '快度取三维矢量全部放开，从 40 个起点数值搜索 |E| 的最小值',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1Count() },
      p2: { type: 'choice', value: p2Options() },
      p3: { type: 'number', value: p3PerHundred(0.689) },
      p4: { type: 'number', value: weakestE([5, 0, 0], [5 * Math.cos(Math.PI / 3), 5 * Math.sin(Math.PI / 3), 0]) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
