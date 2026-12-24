// 独立验算 math.representation-theory.matrix-lie-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.matrix-lie-groups.ts

import { fileURLToPath } from 'node:url';
import { det, identity, inverse, matMul, matVec, rref, sub, transpose, type Mat, type Vec } from './math.linear-algebra._la.ts';
import { runVerification, type Verification } from './lib.ts';

/** 固定种子的伪随机数，取值在 (−1, 1)。 */
function randomSource(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 48271) % 2147483647;
    return (2 * s) / 2147483647 - 1;
  };
}

const maxDiff = (A: Mat, B: Mat): number => Math.max(...A.flatMap((r, i) => r.map((x, j) => Math.abs(x - B[i][j]))));

/** 数值雅可比矩阵（中心差分）的秩。 */
function jacobianRank(f: (x: Vec) => Vec, x0: Vec): number {
  const h = 1e-5;
  const cols = x0.map((_, j) => {
    const up = f(x0.map((v, k) => (k === j ? v + h : v)));
    const down = f(x0.map((v, k) => (k === j ? v - h : v)));
    return sub(up, down).map((d) => d / (2 * h));
  });
  return rref(cols, 1e-6).pivots.length;
}

// ---------------------------------------------------------------------------
// p1：题面说五组都是群，仍在检验元素上查一遍 ab⁻¹。要判的是有没有一列元素趋于组外的可逆矩阵：
// A 用趋于 √2 的有理数、D 用越来越接近半圈的整数弧度造出这样一列（D 用两种办法找）；
// B、C、E 的理由写在旁边，C、E 另外数值查「不同的元素离多远」。
// ---------------------------------------------------------------------------

const isInt = (x: number): boolean => Math.abs(x - Math.round(x)) < 1e-9;

function subgroupOnSamples(samples: Mat[], inSet: (M: Mat) => boolean): boolean {
  for (const s of samples) if (!inSet(s)) throw new Error('检验元素不在集合里');
  return samples.every((a) => samples.every((b) => inSet(matMul(a, inverse(b)))));
}

/** 列表里不同的两个矩阵，最近的有多近（按元素差的最大值）。 */
function closestPair(list: Mat[]): number {
  let best = Infinity;
  for (let i = 0; i < list.length; i++) for (let j = 0; j < i; j++) best = Math.min(best, maxDiff(list[i], list[j]));
  return best;
}

function p1Results(): boolean[] {
  // 趋于 √2 的有理数 p/q。√2 无理：p² = 2q² 没有正整数解，这里核对 p² − 2q² 一直是 ±1。
  let p = 1n;
  let q = 1n;
  for (let k = 0; k < 20; k++) {
    [p, q] = [p + 2n * q, p + q];
    const d = p * p - 2n * q * q;
    if (d !== 1n && d !== -1n) throw new Error('p1：p² − 2q² 应是 ±1');
  }
  const r = Number(p) / Number(q);
  if (Math.abs(r - Math.SQRT2) > 1e-12) throw new Error('p1：p/q 应趋于 √2');
  const invertible = (M: Mat): boolean => Math.abs(det(M)) > 1e-9;

  // A：diag(p/q, 1) 的行列式有理，极限 diag(√2, 1) 可逆而行列式无理，有洞。
  const A = !(maxDiff([[r, 0], [0, 1]], [[Math.SQRT2, 0], [0, 1]]) < 1e-12 && invertible([[Math.SQRT2, 0], [0, 1]]));

  // B：极限的行列式 ≥ 0，可逆就 > 0。
  const B = subgroupOnSamples(
    [identity(2), [[2, 1], [1, 1]], [[-1, 0], [0, -3]], [[0, -1], [1, 0]]],
    (M) => det(M) > 0,
  );

  // C：不同的整数矩阵至少有一个元素差 1 以上，收敛的列最后不变，极限还在里面。
  const units: Mat[] = [];
  for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (let c = -3; c <= 3; c++) for (let d = -3; d <= 3; d++)
    if (Math.abs(a * d - b * c) === 1) units.push([[a, b], [c, d]]);
  const C =
    closestPair(units) >= 1 &&
    subgroupOnSamples(units.slice(0, 40), (M) => M.flat().every(isInt) && Math.abs(Math.abs(det(M)) - 1) < 1e-9);

  // D：转整数弧度。转半圈 −I 可逆，又不在里面：整数 n = (2k+1)π 会使 π 成为有理数。只要查有没有一列趋于它。
  const halfTurn: Mat = [[-1, 0], [0, -1]];
  const offHalf = (n: number): number => maxDiff([[Math.cos(n), -Math.sin(n)], [Math.sin(n), Math.cos(n)]], halfTurn);
  // 办法一：π 的渐近分数，只留分母是奇数的，转分子那么多弧度。
  const byFraction: number[] = [];
  let x = Math.PI;
  let [h0, k0, h, k] = [1, 0, 3, 1];
  while (h < 2e6) {
    if (k % 2 === 1) byFraction.push(h);
    x = 1 / (x - Math.floor(x));
    [h0, k0, h, k] = [h, k, Math.floor(x) * h + h0, Math.floor(x) * k + k0];
  }
  // 办法二：不用分数，从 1 弧度起一个个数，记下离半圈越来越近的那几次。
  const byCounting: number[] = [];
  let nearest = Infinity;
  for (let n = 1; n < 2e6; n++)
    if (offHalf(n) < nearest) {
      nearest = offHalf(n);
      byCounting.push(n);
    }
  if (nearest === 0) throw new Error('p1：整数弧度不该恰好转到半圈');
  if (!byFraction.every((n) => byCounting.includes(n))) throw new Error('p1：两种找法对不上');
  // 解答写的两个数：22 弧度比三圈半多约 0.009，355 弧度比 56 圈半多约 0.00003。
  if (Math.abs(22 - 7 * Math.PI - 0.009) > 5e-4 || Math.abs(355 - 113 * Math.PI - 3e-5) > 5e-7)
    throw new Error('p1：22、355 弧度的差和解答不符');
  const falling = byFraction.every((n, i) => i === 0 || offHalf(n) < offHalf(byFraction[i - 1]));
  const D = !(falling && nearest < 1e-6 && invertible(halfTurn));

  // E：可逆的极限 M = cI，c > 0。2^k 落在 (c/2, 2c) 里的至多两个，彼此有间隔，所以收敛的列最后不变。
  // k → −∞ 时极限是零矩阵，不可逆，不算。
  const powers: Mat[] = [];
  for (let k = -30; k <= 30; k++) powers.push([[2 ** k, 0], [0, 2 ** k]]);
  const ratioGap = Math.min(...powers.slice(1).map((M, i) => M[0][0] / powers[i][0][0]));
  const E =
    ratioGap >= 2 &&
    !invertible([[0, 0], [0, 0]]) &&
    subgroupOnSamples(powers.slice(20, 41), (M) => M[0][1] === 0 && M[1][0] === 0 && M[0][0] === M[1][1] && isInt(Math.log2(M[0][0])));
  return [A, B, C, D, E];
}

// ---------------------------------------------------------------------------
// p2：条件写成方程「A Aᵀ 的非对角元为 0、对角元两两相等」，在 I 和另一个解处求雅可比的秩，16 减去秩。
// 对照：直接用 I 附近的参数 (λ, 六个平面里的转角) 求像的维数。
// ---------------------------------------------------------------------------

function p2Dimension(): number {
  const toMat = (x: Vec): Mat => [0, 1, 2, 3].map((i) => x.slice(4 * i, 4 * i + 4));
  const equations = (x: Vec): Vec => {
    const P = matMul(toMat(x), transpose(toMat(x)));
    const out: Vec = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) out.push(P[i][j]);
    for (let i = 1; i < 4; i++) out.push(P[i][i] - P[0][0]);
    return out;
  };
  const planeTurn = (i: number, j: number, t: number): Mat => {
    const M = identity(4);
    M[i][i] = Math.cos(t);
    M[j][j] = Math.cos(t);
    M[i][j] = -Math.sin(t);
    M[j][i] = Math.sin(t);
    return M;
  };
  const param = (x: Vec): Vec => {
    let M = identity(4).map((r) => r.map((v) => v * Math.exp(x[0])));
    let k = 1;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) M = matMul(M, planeTurn(i, j, x[k++]));
    return M.flat();
  };
  const atI = 16 - jacobianRank(equations, identity(4).flat());
  const other = param([0.3, 0.2, -0.5, 0.7, 0.1, 0.4, -0.3]);
  if (Math.max(...equations(other).map(Math.abs)) > 1e-9) throw new Error('p2：参数式没落在解集上');
  const atOther = 16 - jacobianRank(equations, other);
  const byParam = jacobianRank(param, [0, 0, 0, 0, 0, 0, 0]);
  if (atI !== atOther || atI !== byParam) throw new Error(`p2：三种数法不一致 ${atI}、${atOther}、${byParam}`);
  return atI;
}

// ---------------------------------------------------------------------------
// p3：m 台相机各有位置、朝向 6 个数，n 个点各 3 个数；量到的是 mn 条视线，每条 2 个数。
// 整体的平移、转动、放大（7 个数）看不出来。办法一：数个数。办法二：对随机布置数值求
// 「参数 → 视线」的雅可比秩，秩等于 6m+3n−7 时，除了这 7 个数以外都（局部地）定得下来。
// ---------------------------------------------------------------------------

function sightRank(m: number, n: number, seed: number): number {
  const euler = (a: number, b: number, c: number): Mat => {
    const Rz: Mat = [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
    const Ry: Mat = [[Math.cos(b), 0, Math.sin(b)], [0, 1, 0], [-Math.sin(b), 0, Math.cos(b)]];
    const Rx: Mat = [[1, 0, 0], [0, Math.cos(c), -Math.sin(c)], [0, Math.sin(c), Math.cos(c)]];
    return matMul(Rz, matMul(Ry, Rx));
  };
  const rnd = randomSource(seed);
  const view = (x: Vec): Vec => {
    const out: Vec = [];
    for (let cam = 0; cam < m; cam++) {
      const pose = x.slice(6 * cam, 6 * cam + 6);
      const R = euler(pose[3], pose[4], pose[5]);
      for (let k = 0; k < n; k++) {
        const y = matVec(R, sub(x.slice(6 * m + 3 * k, 6 * m + 3 * k + 3), pose.slice(0, 3)));
        out.push(y[0] / y[2], y[1] / y[2]);
      }
    }
    return out;
  };
  const x0: Vec = [];
  for (let cam = 0; cam < m; cam++)
    x0.push(1.5 * rnd(), 1.5 * rnd(), 0.4 * rnd(), 0.2 * rnd(), 0.2 * rnd(), 0.2 * rnd());
  for (let k = 0; k < n; k++) x0.push(rnd(), rnd(), 4 + rnd());
  return jacobianRank(view, x0);
}

function p3Minimums(): number[] {
  const enough = (m: number, n: number): boolean => 2 * m * n >= 6 * m + 3 * n - 7;
  const determined = (m: number, n: number, seed: number): boolean => sightRank(m, n, seed) === 6 * m + 3 * n - 7;
  const smallest = (ok: (k: number) => boolean): number => {
    for (let k = 2; k <= 12; k++) if (ok(k)) return k;
    throw new Error('p3：到 12 还定不下来');
  };
  const points = smallest((n) => enough(2, n));
  const photos = smallest((m) => enough(m, 4));
  for (const seed of [11, 2024, 77777]) {
    const byRank = [smallest((n) => determined(2, n, seed)), smallest((m) => determined(m, 4, seed))];
    if (byRank[0] !== points || byRank[1] !== photos)
      throw new Error(`p3：数个数得 ${points}、${photos}，数值秩得 ${byRank.join('、')}`);
    // 解答末段：只认得出 3 个点时，条件总比未知的数少 2 个。
    for (let m = 2; m <= 6; m++)
      if (6 * m + 9 - 7 - 6 * m !== 2 || determined(m, 3, seed)) throw new Error('p3：3 个点不该定得下来');
  }
  return [points, photos];
}

// ---------------------------------------------------------------------------
// p4：由生成元在 O(3) 里长出一批元素（转动每 5° 一格），相距很近的连成一片，数片数。
// 圆的东西相邻两格相距约 0.09，算连着；方糖的 48 个元素两两相距至少 1，各自成片。
// 每片恰好对应一块：杯、棍每一片就是一圈转角。
// ---------------------------------------------------------------------------

function countPieces(generators: Mat[]): number {
  const key = (M: Mat): string => M.flat().map((x) => (Math.round(x * 1e6) / 1e6 + 0).toFixed(6)).join(',');
  const all = new Map<string, Mat>([[key(identity(3)), identity(3)]]);
  const queue: Mat[] = [identity(3)];
  for (let M = queue.pop(); M; M = queue.pop())
    for (const g of generators) {
      const N = matMul(g, M);
      if (!all.has(key(N))) {
        all.set(key(N), N);
        queue.push(N);
      }
      if (all.size > 2000) throw new Error('p4：元素太多');
    }
  const list = [...all.values()];
  const seen = new Set<number>();
  let pieces = 0;
  for (let i = 0; i < list.length; i++) {
    if (seen.has(i)) continue;
    pieces++;
    const stack = [i];
    seen.add(i);
    for (let a = stack.pop(); a !== undefined; a = stack.pop())
      for (let b = 0; b < list.length; b++)
        if (!seen.has(b) && maxDiff(list[a], list[b]) < 0.2) {
          seen.add(b);
          stack.push(b);
        }
  }
  return pieces;
}

function p4Pieces(): number[] {
  const t = Math.PI / 36;
  const turn: Mat = [[Math.cos(t), -Math.sin(t), 0], [Math.sin(t), Math.cos(t), 0], [0, 0, 1]];
  const sideMirror: Mat = [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
  const flipEnds: Mat = [[1, 0, 0], [0, 1, 0], [0, 0, -1]];
  const quarterZ: Mat = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
  const quarterX: Mat = [[1, 0, 0], [0, 0, -1], [0, 1, 0]];
  return [
    countPieces([turn, sideMirror]),
    countPieces([turn, sideMirror, flipEnds]),
    countPieces([quarterZ, quarterX, sideMirror]),
  ];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.matrix-lie-groups',
  notes: {
    p1:
      '五组都是群。A 用趋于 √2 的有理数造出一列，极限可逆却不在里面。D 趋于转半圈，用 π 的渐近分数、' +
      '一个个数到两百万两种办法找，找到的对得上。C 的不同元素至少差 1，E 相邻两个差一倍，' +
      '收敛到可逆矩阵的列最后不变；B 的极限行列式不小于 0 又不是 0。C、E 数值查了元素之间的间隔。',
    p2: '16 个元素、9 条方程，在 I 和另一个解处求雅可比的秩都是 9，余 7；用放大率和六个平面转角作参数，像也是 7 维。',
    p3:
      '（甲）4n ≥ 3n+5，（乙）8m ≥ 6m+5，各取最小的整数；另用随机布置求「相机和点 → 视线」的雅可比秩，' +
      '两张照片从 5 个点起、4 个点从 3 张照片起，只剩整体平移、转动、放大这 7 个数。3 个点时 2 到 6 张都定不下来。',
    p4: '由对称变换长出群里的一批元素（转角每 5° 一格），把相距近的连起来数片数：杯 2，棍 4，方糖 48。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1Results().flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p2: { type: 'number', value: p2Dimension() },
      p3: { type: 'tuple', value: p3Minimums() },
      p4: { type: 'tuple', value: p4Pieces() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
