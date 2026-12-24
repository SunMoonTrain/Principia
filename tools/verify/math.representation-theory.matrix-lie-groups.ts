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
// p1：每一组先在检验元素上查 ab⁻¹ 在不在里面，再查有没有一列元素趋于组外的可逆矩阵。
// ---------------------------------------------------------------------------

const isInt = (x: number): boolean => Math.abs(x - Math.round(x)) < 1e-9;

function subgroupOnSamples(samples: Mat[], inSet: (M: Mat) => boolean): boolean {
  for (const s of samples) if (!inSet(s)) throw new Error('检验元素不在集合里');
  return samples.every((a) => samples.every((b) => inSet(matMul(a, inverse(b)))));
}

function p1Results(): boolean[] {
  // A：是子群（有理数的商还是有理数），但 diag(q_k, 1) 的行列式有理、趋于 diag(√2, 1)，后者可逆而行列式无理。
  let p = 1n;
  let q = 1n;
  for (let k = 0; k < 20; k++) [p, q] = [p + 2n * q, p + q];
  const gap = Math.abs(Number(p) / Number(q) - Math.SQRT2);
  if (gap > 1e-12) throw new Error('p/q 应趋于 √2');
  const A = false;

  // B：det(ab⁻¹) = det a / det b > 0；极限的行列式 ≥ 0，可逆就 > 0。
  const B = subgroupOnSamples(
    [identity(2), [[2, 1], [1, 1]], [[-1, 0], [0, -3]], [[0, -1], [1, 0]]],
    (M) => det(M) > 0,
  );

  // C：逆矩阵的元素仍是整数；两个不同的整数矩阵至少有一个元素差 1 以上，收敛的列最后不变，极限还在里面。
  const C = subgroupOnSamples(
    [identity(2), [[2, 1], [1, 1]], [[0, 1], [1, 0]], [[1, 5], [0, -1]], [[3, 2], [4, 3]]],
    (M) => M.flat().every(isInt) && Math.abs(Math.abs(det(M)) - 1) < 1e-9,
  );

  // D：diag(1, 2) 和转 45° 各自两列垂直，乘起来两列不垂直。
  const c = Math.SQRT1_2;
  const D = subgroupOnSamples(
    [identity(2), [[1, 0], [0, 2]], [[c, -c], [c, c]]],
    (M) => Math.abs(M[0][0] * M[0][1] + M[1][0] * M[1][1]) < 1e-9 && Math.abs(det(M)) > 1e-9,
  );

  // E：上三角的积、逆还是上三角；下方的零在极限里仍是零。
  const E = subgroupOnSamples(
    [identity(3), [[2, 1, 3], [0, -1, 4], [0, 0, 5]], [[1, 7, 0], [0, 3, -2], [0, 0, -1]]],
    (M) => Math.abs(M[1][0]) + Math.abs(M[2][0]) + Math.abs(M[2][1]) < 1e-9 && Math.abs(det(M)) > 1e-9,
  );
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
// p3：两台相机各有位置、朝向 6 个数，n 个点各 3 个数，一共 12+3n 个；量到的是 2n 条视线，每条 2 个数。
// 整体的平移、转动、放大（7 个数）看不出来。对随机布置数值求「参数 → 视线」的雅可比秩：
// 秩等于 12+3n−7 时，除了这 7 个数以外都（局部地）定得下来。找最小的 n。
// ---------------------------------------------------------------------------

function p3MinimumPoints(): number {
  const euler = (a: number, b: number, c: number): Mat => {
    const Rz: Mat = [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
    const Ry: Mat = [[Math.cos(b), 0, Math.sin(b)], [0, 1, 0], [-Math.sin(b), 0, Math.cos(b)]];
    const Rx: Mat = [[1, 0, 0], [0, Math.cos(c), -Math.sin(c)], [0, Math.sin(c), Math.cos(c)]];
    return matMul(Rz, matMul(Ry, Rx));
  };
  const determined = (n: number, seed: number): boolean => {
    const rnd = randomSource(seed);
    const view = (x: Vec): Vec => {
      const out: Vec = [];
      for (let cam = 0; cam < 2; cam++) {
        const pose = x.slice(6 * cam, 6 * cam + 6);
        const R = euler(pose[3], pose[4], pose[5]);
        for (let k = 0; k < n; k++) {
          const y = matVec(R, sub(x.slice(12 + 3 * k, 15 + 3 * k), pose.slice(0, 3)));
          out.push(y[0] / y[2], y[1] / y[2]);
        }
      }
      return out;
    };
    const x0: Vec = [-1 + 0.2 * rnd(), 0.2 * rnd(), 0.2 * rnd(), 0.1 * rnd(), 0.2 + 0.1 * rnd(), 0.1 * rnd()];
    x0.push(1 + 0.2 * rnd(), 0.2 * rnd(), 0.2 * rnd(), 0.1 * rnd(), -0.2 + 0.1 * rnd(), 0.1 * rnd());
    for (let k = 0; k < n; k++) x0.push(rnd(), rnd(), 4 + rnd());
    return jacobianRank(view, x0) === 12 + 3 * n - 7;
  };
  let count = 1;
  while (4 * count < 5 + 3 * count) count++;
  for (const seed of [11, 2024, 77777]) {
    let n = 1;
    while (!determined(n, seed)) if (++n > 12) throw new Error('p3：12 个点还定不下来');
    if (n !== count) throw new Error(`p3：数个数得 ${count}，数值秩得 ${n}`);
  }
  return count;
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
      '在检验元素上查 ab⁻¹，再查极限。A 是子群，但行列式有理的 diag(p/q, 1) 趋于 diag(√2, 1)，不闭；' +
      'D 里 diag(1,2) 和转 45° 相乘两列不垂直，不是子群。B、C、E 找不到反例，理由写在代码旁。',
    p2: '16 个元素、9 条方程，在 I 和另一个解处求雅可比的秩都是 9，余 7；用放大率和六个平面转角作参数，像也是 7 维。',
    p3: '4n ≥ 5+3n 的最小 n；另用随机布置求「相机和点 → 视线」的雅可比秩，n = 5 起只剩整体平移、转动、放大这 7 个数。',
    p4: '由对称变换长出群里的一批元素（转角每 5° 一格），把相距近的连起来数片数：杯 2，棍 4，方糖 48。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1Results().flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p2: { type: 'number', value: p2Dimension() },
      p3: { type: 'number', value: p3MinimumPoints() },
      p4: { type: 'tuple', value: p4Pieces() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
