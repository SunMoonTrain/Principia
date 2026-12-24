// 独立验算 math.linear-algebra.rank-nullity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.rank-nullity.ts
// 秩用施密特正交化数个数，零空间的维数用正交补数个数，不用秩-零化度定理；「一定成立」随机造矩阵逐条检验。

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { dot, norm, orthogonalComplement, orthonormalize, rng, scale, spanDim, sub, transpose, triple, type Mat, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.rank-nullity',
  notes: {
    p1: '三行做施密特正交化数剩下几个，再对三列做一遍核对。',
    p2: '写出立方体的方程组（24 列，每根杆一行），可加的杆是 12 条面对角线和 4 条体对角线。从加 0 根起，把每种加法都试一遍，正交化数出秩，看最少加几根时有一种加法的秩是 18。再对「每个面加一条对角线」的 64 种加法，用正交补数零空间的维数，核对都是 6。',
    p3: '三行的混合积为零时秩小于 3：对 k 找零点，核对只有一个，并且这时正交化后剩 2 个、k 偏一点剩 3 个。',
    p4: '随机造 50 个 5×3 矩阵，核对秩是 3，逐条检验：A 看零空间（正交补）是否只有零向量；B 随机取 b，看减去在列空间上的投影后是否为零；C 看各行正交化后剩几个；D 看三列正交化后是否一个不丢；E 看列空间是不是 5 维。对所有矩阵都成立的才算。',
  },
  compute() {
    const rand = rng(50);
    const randMat = (m: number, n: number): Mat => Array.from({ length: m }, () => Array.from({ length: n }, () => rand() * 4 - 2));

    // p1
    const A1 = [
      [1, 2, 3],
      [2, 4, 6],
      [1, 1, 1],
    ];
    const p1 = spanDim(A1);
    if (spanDim(transpose(A1)) !== p1) throw new Error('p1：行、列算出的不一样');

    // p2
    const corners = Array.from({ length: 8 }, (_, i) => [i & 1, (i >> 1) & 1, (i >> 2) & 1]);
    const bars: { ends: [number, number]; row: Vec; apart: number }[] = [];
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        const d = sub(corners[i], corners[j]);
        const row: Vec = Array(24).fill(0);
        d.forEach((x, k) => {
          row[3 * i + k] = x;
          row[3 * j + k] = -x;
        });
        bars.push({ ends: [i, j], row, apart: dot(d, d) });
      }
    }
    const edges = bars.filter((b) => b.apart === 1).map((b) => b.row);
    const braces = bars.filter((b) => b.apart > 1);
    if (edges.length !== 12 || braces.length !== 16) throw new Error('p2：杆数不对');
    const canBeStiff = (left: number, from: number, rows: Mat): boolean => {
      if (left === 0) return spanDim(rows) === 18;
      for (let i = from; i <= braces.length - left; i++) if (canBeStiff(left - 1, i + 1, [...rows, braces[i].row])) return true;
      return false;
    };
    let p2 = 0;
    while (!canBeStiff(p2, 0, edges)) p2++;
    const faceBraces = [0, 1, 2].flatMap((axis) =>
      [0, 1].map((side) => braces.filter((b) => b.apart === 2 && b.ends.every((e) => corners[e][axis] === side)).map((b) => b.row)),
    );
    for (let pick = 0; pick < 64; pick++) {
      const rows = [...edges, ...faceBraces.map((pair, k) => pair[(pick >> k) & 1])];
      if (orthogonalComplement(rows, 24).length !== 6 || rows.length !== 12 + p2) throw new Error('p2：每面加一根却还会晃');
    }

    // p3
    const rows = (k: number): Mat => [
      [1, 1, 1],
      [1, 2, k],
      [2, 3, 4],
    ];
    const ks = rootsOf((k) => triple(...(rows(k) as [Vec, Vec, Vec])), -10.0123, 9.9871, 4000);
    if (ks.length !== 1) throw new Error('p3：k 不唯一');
    if (spanDim(rows(ks[0])) !== 2 || spanDim(rows(ks[0] + 0.5)) !== 3) throw new Error('p3：秩不对');

    // p4
    const holds = [true, true, true, true, true];
    for (let trial = 0; trial < 50; trial++) {
      const A = randMat(5, 3);
      const cols = transpose(A);
      if (spanDim(cols) !== 3) throw new Error('p4：秩不是 3');
      const q = orthonormalize(cols);
      const b = Array.from({ length: 5 }, () => rand() * 4 - 2);
      const residue = q.reduce((r: Vec, u) => sub(r, scale(dot(r, u), u)), b);
      const statements = [
        orthogonalComplement(A, 3).length === 0,
        norm(residue) < 1e-9,
        spanDim(A) <= 3,
        spanDim(cols) === cols.length,
        spanDim(cols) === 5,
      ];
      statements.forEach((ok, i) => {
        if (!ok) holds[i] = false;
      });
    }
    const p4 = holds.flatMap((ok, i) => (ok ? [i + 1] : []));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: ks[0] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
