// 独立验算 math.linear-algebra.jordan-form 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.jordan-form.ts
// 维数、秩用正交补和施密特正交化数个数；p4 不用「块数等于秩之差」的公式，把 4 拆成若干块的每种拆法都造出矩阵，逐个比对秩。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { matMul, orthogonalComplement, spanDim, type Mat } from './math.linear-algebra._la.ts';

/** 若尔当块 J_m(λ)：主对角线上是 λ，紧挨着上方的斜线上是 1。 */
const jordanBlock = (m: number, l: number): Mat =>
  Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => (i === j ? l : j === i + 1 ? 1 : 0)));

/** 几个方阵沿主对角线拼起来。 */
function blockDiag(blocks: Mat[]): Mat {
  const n = blocks.reduce((s, b) => s + b.length, 0);
  const M: Mat = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  let at = 0;
  for (const b of blocks) {
    b.forEach((row, i) => row.forEach((x, j) => (M[at + i][at + j] = x)));
    at += b.length;
  }
  return M;
}

/** n 拆成不增的正整数之和的全部拆法。 */
function partitions(n: number, max = n): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (let first = Math.min(n, max); first >= 1; first--) for (const rest of partitions(n - first, first)) out.push([first, ...rest]);
  return out;
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.jordan-form',
  notes: {
    p1: '几何重数、代数重数按矩阵算（A − cI 各行的正交补、上三角矩阵的主对角元），相似不相似按 (A − cI)^j 的秩判。1 阶起，特征值取自 {0, 1, 2}，列出全部若尔当矩阵，找最早一对查的几样全同却不相似的；最大的块按 (A − cI)^j 的秩何时不再降来算。另一种办法只数拆法：n 拆成 k 个正整数（第二个数再取定最大的一份），何时有两种。',
    p2: '五个位置各敲成 1，看六次方是不是零矩阵；再在「谁装进谁」的图里找有没有圈，两者相同。同时核对这五处原来都是 0、原来的矩阵幂零。',
    p3: '幂零的平方根也有若尔当标准形：把同阶的每种拆法造成矩阵，平方，比各次幂的秩。另一种办法不用矩阵：看各块能不能两两配成阶数相同或差 1 的对，落单的只许是一阶。',
    p4: '4 的每种拆法造出特征值为 0 的若尔当矩阵，算 A、A²、A³ 的秩（各行正交化后数个数），找出秩是 2、1、0 的拆法，核对只有一种，取最大的块。',
  },
  compute() {
    // p1
    type Block = { l: number; m: number };
    const rankSeq = (A: Mat, c: number): string => {
      const B = A.map((row, i) => row.map((x, j) => x - (i === j ? c : 0)));
      const out: number[] = [];
      let P = B;
      for (let j = 0; j < A.length; j++) {
        out.push(spanDim(P));
        P = matMul(P, B);
      }
      return out.join(',');
    };
    const eigen = [0, 1, 2];
    const allJordan = (n: number, from = 0): Block[][] => {
      if (n === 0) return [[]];
      if (from === eigen.length) return [];
      const out: Block[][] = [];
      for (let a = 0; a <= n; a++) for (const part of partitions(a)) for (const rest of allJordan(n - a, from + 1)) out.push([...part.map((m) => ({ l: eigen[from], m })), ...rest]);
      return out;
    };
    /** 最大的块：n、rank(A − cI)、rank(A − cI)²…… 降到哪一次不再降。 */
    const biggest = (A: Mat, c: number): number => {
      const ranks = [A.length, ...rankSeq(A, c).split(',').map(Number)];
      let k = 0;
      while (k + 1 < ranks.length && ranks[k + 1] < ranks[k]) k++;
      return k;
    };
    const firstWrong = (three: boolean): number => {
      for (let n = 1; n <= 8; n++) {
        const seen = new Map<string, string>();
        for (const blocks of allJordan(n)) {
          const A = blockDiag(blocks.map(({ l, m }) => jordanBlock(m, l)));
          const checked = eigen
            .map((c) => {
              const geo = orthogonalComplement(
                A.map((row, i) => row.map((x, j) => x - (i === j ? c : 0))),
                n,
              ).length;
              return `${A.filter((row, i) => row[i] === c).length}/${geo}${three ? `/${biggest(A, c)}` : ''}`;
            })
            .join(' ');
          const similar = eigen.map((c) => rankSeq(A, c)).join(' ');
          if (seen.has(checked) && seen.get(checked) !== similar) return n;
          seen.set(checked, similar);
        }
      }
      throw new Error('p1：8 阶以内没有判错');
    };
    const p1 = [firstWrong(false), firstWrong(true)];
    const firstTwoWays = (key: (s: number[]) => string): number => {
      let n = 1;
      while (new Set(partitions(n).map(key)).size === partitions(n).length) n++;
      return n;
    };
    if (firstTwoWays((s) => `${s.length}`) !== p1[0] || firstTwoWays((s) => `${s.length}/${s[0]}`) !== p1[1]) throw new Error('p1：两种办法不一致');

    // p2
    const N = [
      [0, 0, 0, 0, 2, 0],
      [0, 0, 0, 0, 0, 0],
      [0, 4, 0, 0, 2, 0],
      [2, 0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0],
    ];
    const nilpotent = (M: Mat): boolean => {
      let power = M;
      for (let k = 1; k < 6; k++) power = matMul(power, M);
      return power.flat().every((x) => x === 0);
    };
    /** 从 j 往下拆，路上又碰到已经拆过的，就是绕了圈。 */
    const loops = (M: Mat, j: number, path: number[] = []): boolean => path.includes(j) || M.some((row, i) => row[j] !== 0 && loops(M, i, [...path, j]));
    if (!nilpotent(N)) throw new Error('p2：原来的矩阵不幂零');
    const slips = [
      [2, 3],
      [3, 6],
      [5, 6],
      [4, 3],
      [1, 3],
    ];
    const p2 = slips.flatMap(([r, c], k) => {
      if (N[r - 1][c - 1] !== 0) throw new Error('p2：这一处原来不是 0');
      const M = N.map((row, i) => row.map((x, j) => (i === r - 1 && j === c - 1 ? 1 : x)));
      const cyclic = M.some((_, j) => loops(M, j));
      if (cyclic === nilpotent(M)) throw new Error('p2：两种办法不一致');
      return cyclic ? [k + 1] : [];
    });

    // p3
    const options = [[2], [2, 1], [3], [3, 1], [3, 2]];
    const nil = (sizes: number[]): Mat => blockDiag(sizes.map((m) => jordanBlock(m, 0)));
    const byMatrix = options.map((sizes) => {
      const n = sizes.reduce((a, b) => a + b, 0);
      return partitions(n).some((root) => rankSeq(matMul(nil(root), nil(root)), 0) === rankSeq(nil(sizes), 0));
    });
    const pairable = (sizes: number[]): boolean => {
      if (sizes.length === 0) return true;
      const [first, ...rest] = sizes;
      if (first === 1 && pairable(rest)) return true;
      return rest.some((m, i) => Math.abs(first - m) <= 1 && pairable(rest.filter((_, k) => k !== i)));
    };
    options.forEach((sizes, i) => {
      if (pairable(sizes) !== byMatrix[i]) throw new Error('p3：两种办法不一致');
    });
    const p3 = byMatrix.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p4
    const target = [2, 1, 0];
    const matches = partitions(4).filter((sizes) => {
      const A = blockDiag(sizes.map((m) => jordanBlock(m, 0)));
      let P = A;
      return target.every((r) => {
        const ok = spanDim(P) === r;
        P = matMul(P, A);
        return ok;
      });
    });
    if (matches.length !== 1) throw new Error('p4：符合条件的拆法不止一种');
    const p4 = Math.max(...matches[0]);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
