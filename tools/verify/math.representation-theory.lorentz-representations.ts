// 独立验算 math.representation-theory.lorentz-representations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 每道都用两种不同的办法算，对不上就报错：
// p1 把矩阵造出来看转满一圈的正负，再把四维矢量的张量幂真的拆开，看哪些维数的量出现过；
// p2 拿任意方向的推进矩阵去乘旋量，再解动着的自由电子的狄拉克方程；
// p3 解狄拉克方程求左右两份之比、二分出速率，再用推进矩阵推静止旋量对照；
// p4 把三维的快度全部放开，数值上找最弱的电场，再用两束对射的激光沿光线追到两束一样强。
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
// p1：左手的 m 次、右手的 n 次对称幂做张量积，维数是 (m+1)(n+1)。
// 办法一：真的造出矩阵，沿一根轴一小步一小步转满一圈，看得到 +I 还是 −I。
// 办法二：张量就是若干个四维矢量相乘再相加。把 k 个四维矢量乘起来的权全部列出，逐个剥掉最高的权，
//   数里面出现哪些拆不开的量。维数 n 的量一种也没有出现，就是张量写不出来。
// 另外挑维数不超过 6 的，查随机元素的矩阵张满 n² 维（不可约）。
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

function p1Count(limit: number): number {
  const random = rng(34);
  const pick = (): CMat => exp2([0, 1, 2].map(() => c(random() - 0.5, random() - 0.5)));
  // 沿 z 轴转满一圈，分成 720 小步乘起来。
  const step = exp2([c(0), c(0), c(0, -Math.PI / 720)]);
  let full: CMat = [[c(1), c(0)], [c(0), c(1)]];
  for (let k = 0; k < 720; k++) full = cmatMul(step, full);
  const keeps = new Set<number>(); // 有一种转满一圈不变号的维数
  for (let m = 0; m < limit; m++) {
    for (let n = 0; (m + 1) * (n + 1) <= limit; n++) {
      const R = rep(m, n, full);
      const size = R.length;
      const sign = Math.round(R[0][0][0]);
      R.forEach((row, i) => row.forEach((x, j) => near(cabs(cadd(x, c(i === j ? -sign : 0))), 0, 1e-8, 'p1 转满一圈')));
      if (sign === 1) keeps.add(size);
      if (size <= 6) {
        const samples = Array.from({ length: 80 }, () => rep(m, n, pick()).flat());
        near(crank(samples), size * size, 0, `p1 (${m}, ${n}) 张成的维数`);
      }
    }
  }
  // 办法二：一个四维矢量的权是 (±1, ±1)（两份 su(2) 各记一个，取二倍）。
  const inTensors = new Set<number>([1]);
  let weights = new Map<string, number>([['0,0', 1]]);
  for (let k = 1; k < limit; k++) {
    const next = new Map<string, number>();
    for (const [key, count] of weights) {
      const [p, q] = key.split(',').map(Number);
      for (const dp of [1, -1]) {
        for (const dq of [1, -1]) {
          const to = `${p + dp},${q + dq}`;
          next.set(to, (next.get(to) ?? 0) + count);
        }
      }
    }
    weights = next;
    const left = new Map(weights);
    for (let p = k; p >= 0; p--) {
      for (let q = k; q >= 0; q--) {
        const times = left.get(`${p},${q}`) ?? 0;
        if (times === 0) continue;
        if (times < 0) throw new Error('p1 剥过了头');
        inTensors.add((p + 1) * (q + 1));
        for (let x = -p; x <= p; x += 2) {
          for (let y = -q; y <= q; y += 2) left.set(`${x},${y}`, (left.get(`${x},${y}`) ?? 0) - times);
        }
      }
    }
  }
  const missing = (has: Set<number>): number[] => Array.from({ length: limit }, (_, i) => i + 1).filter((n) => !has.has(n));
  const [byTurn, byTensor] = [missing(keeps), missing(inTensors)];
  if (byTurn.join() !== byTensor.join()) throw new Error(`p1 两种办法对不上：${byTurn} / ${byTensor}`);
  if (!byTurn.includes(6)) throw new Error('p1 里没有 6');
  return byTurn.length;
}

// ---------------------------------------------------------------------------
// p2：静止时左右两个旋量一样，四个分量平方和是 1。
// 办法一：随机的自旋方向、随机的飞行方向，拿推进矩阵去乘。
// 办法二：动着的自由电子。能量 E、动量 p 沿 z（m = 1），自旋顺着或逆着 z 时 m ψ_L = (E ∓ p) ψ_R；
//   总量照「单位体积里的机会乘上缩短的体积，总数不变」来定，不用推进矩阵。
// ---------------------------------------------------------------------------

function p2Readings(beta: number): number[] {
  const random = rng(5);
  const read = (chi: Cx[], psi: Cx[]): number[] => [
    [...chi, ...psi].reduce((s, x) => s + abs2(x), 0),
    2 * csum(chi.map((x, i) => cmul(cconj(x), psi[i])))[0],
  ];
  const shrink = Math.sqrt(1 - beta * beta);
  const [E, p] = [1 / shrink, beta / shrink];
  let answer: number[] = [];
  for (let trial = 0; trial < 50; trial++) {
    const raw = [0, 1].map(() => c(2 * random() - 1, 2 * random() - 1));
    const size = Math.sqrt(2 * raw.reduce((s, x) => s + abs2(x), 0));
    const rest = raw.map((x) => cmul(x, c(1 / size)));
    read(rest, rest).forEach((x) => near(x, 1, 1e-12, 'p2 静止时'));
    const v = [random() - 0.5, random() - 0.5, random() - 0.5];
    const speed = norm(v);
    const A = exp2(v.map((x) => c((-Math.atanh(beta) * x) / speed / 2)));
    answer = read(apply(leftOf(A), rest), apply(A, rest));
    for (const sigma of [1, -1]) {
      const ratio = E - p * sigma; // ψ_L 比 ψ_R
      const density = 1 / shrink; // 体积缩短到原来的 shrink 倍，总机会仍是 1
      const right = Math.sqrt(density / (1 + ratio * ratio));
      const other = read([c(ratio * right)], [c(right)]);
      other.forEach((x, i) => near(x, answer[i], 1e-9, 'p2 两种算法'));
    }
  }
  return answer;
}

// ---------------------------------------------------------------------------
// p3：能量 E、动量 p 沿 z 的自由电子（m = 1）。手征写法下狄拉克方程是 m ψ_L = (E − p σ_z) ψ_R，
// 自旋顺着 z 时 σ_z = +1，逆着时 −1。机会正比于左手一份占的比例，两种状态别的条件一样。
// 办法一：二分速率，直到顺着的占的份数和题面一样。办法二：用推进矩阵推静止旋量，看这个速率给出的两个数。
// ---------------------------------------------------------------------------

function p3Speed(along: number, against: number): number {
  const target = along / (along + against);
  const shareDirac = (beta: number, sigma: 1 | -1): number => {
    const E = 1 / Math.sqrt(1 - beta * beta);
    const left = E - E * beta * sigma;
    return left ** 2 / (left ** 2 + 1);
  };
  const alongPart = (beta: number): number => shareDirac(beta, 1) / (shareDirac(beta, 1) + shareDirac(beta, -1));
  let [low, high] = [0, 0.999999];
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    if (alongPart(mid) > target) low = mid;
    else high = mid;
  }
  const beta = (low + high) / 2;
  const byBoost = (sigma: 1 | -1): number => {
    // 换到朝 −z 走的观察者：坐标的矩阵是 exp(+ζσ_z/2)。
    const A = exp2([c(0), c(0), c(Math.atanh(beta) / 2)]);
    const rest: Cx[] = sigma === 1 ? [c(1), c(0)] : [c(0), c(1)];
    const size = (x: Cx[]): number => x.reduce((s, y) => s + abs2(y), 0);
    const [l, r] = [size(apply(leftOf(A), rest)), size(apply(A, rest))];
    return l / (l + r);
  };
  near(byBoost(1) / byBoost(-1), along / against, 1e-9, 'p3 两种算法');
  // 解答里的两句：194 keV 对应 0.689c；原文的 0.994 乘上它，折合每 1000 个里 158 个顺着。
  const direct = Math.sqrt(1 - 1 / (1 + 194 / 511) ** 2);
  near(direct, 0.689, 5e-4, 'p3 由动能算速率');
  near(Math.round(500 * (1 - 0.994 * direct)), along, 0, 'p3 折合的个数');
  return beta;
}

// ---------------------------------------------------------------------------
// p4：E、cB 大小都是 5，夹角给定。
// 办法一：快度是三维矢量，从许多起点用步长减半的逐轴搜索找 |E'| 的最小值，不预先假定速度的方向，也不用不变量。
// 办法二：照题面真的摆两束对射的激光（沿 ±x，电场沿 y、z），调到夹角合乎题面，再沿 x 追，两束各照多普勒因子变。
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

function weakestByBeams(degrees: number): number {
  // 弱的一束是强的 t 倍。合起来 E = (0, 1, t)，cB = (0, t, 1)，先查大小相等，再二分出夹角。
  const fields = (t: number): [Vec, Vec] => {
    const [e1, e2]: Vec[] = [[0, 1, 0], [0, 0, t]];
    const [b1, b2] = [cross([1, 0, 0], e1), cross([-1, 0, 0], e2)];
    return [e1.map((x, i) => x + e2[i]), b1.map((x, i) => x + b2[i])];
  };
  let [low, high] = [0, 1];
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const [E, B] = fields(mid);
    near(norm(E), norm(B), 1e-12, 'p4 两个大小');
    if (dot(E, B) / norm(E) / norm(B) < Math.cos((degrees * Math.PI) / 180)) low = mid;
    else high = mid;
  }
  const t = (low + high) / 2;
  const strong = 5 / norm(fields(t)[0]);
  if (degrees === 89 && !(t < 0.01)) throw new Error('p4 弱的一束不到百分之一，这句不对');
  // 追着强的一束：强的乘 e^{-ζ}，弱的乘 e^{ζ}。
  let best = Infinity;
  for (let zeta = 0; zeta < 6; zeta += 1e-4) best = Math.min(best, Math.hypot(strong * Math.exp(-zeta), strong * t * Math.exp(zeta)));
  return best;
}

function p4Weakest(degrees: number): number {
  const angle = (degrees * Math.PI) / 180;
  const free = weakestE([5, 0, 0], [5 * Math.cos(angle), 5 * Math.sin(angle), 0]);
  near(free, weakestByBeams(degrees), 1e-6, 'p4 两种算法');
  return free;
}

export const verification: Verification = {
  lesson: 'math.representation-theory.lorentz-representations',
  notes: {
    p1: '造出矩阵转满一圈看正负，再把四维矢量的张量幂拆开，看哪些维数从来不出现',
    p2: '随机自旋、随机方向的推进矩阵去乘，再解动着的自由电子的狄拉克方程，密度照体积缩短来定',
    p3: '解狄拉克方程得左右之比，二分出速率，再用推进矩阵对照；194 keV 和 0.994 折合出 0.689c、158 个',
    p4: '快度取三维矢量全部放开，从 40 个起点数值搜索 |E| 的最小值，再用两束对射的激光追到最弱来对照',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1Count(20) },
      p2: { type: 'tuple', value: p2Readings(0.6) },
      p3: { type: 'number', value: p3Speed(158, 842) },
      p4: { type: 'tuple', value: [p4Weakest(60), p4Weakest(89)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
