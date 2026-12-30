// 独立验算 physics.quantum-information.magic-square-game 的 p1–p4（简单题、中等题）。
// 不套讲解的「数奇偶」和「乘积说得准」：不用纠缠的最好成绩靠把约定全数一遍；幻方游戏的五种改法用 4 比特态矢量和投影算符逐局算过关的概率；
// GHZ 游戏同样投影；p3 的第（3）问在 0 到 180 度上搜，看是不是只有一个角能过；p4 的读数弄反用 8 种弄反法逐一加，机会靠二分倒推。
// 单独运行：npx tsx tools/verify/physics.quantum-information.magic-square-game.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type M = C[][];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const mat = (n: number, m: number, f: (i: number, j: number) => C): M =>
  Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_unused, j) => f(i, j)));
const times = (A: M, B: M): M =>
  mat(A.length, B[0]!.length, (i, j) => {
    let x = 0;
    let y = 0;
    for (let k = 0; k < B.length; k++) {
      const z = mul(A[i]![k]!, B[k]![j]!);
      x += z[0];
      y += z[1];
    }
    return [x, y];
  });
const kron = (A: M, B: M): M =>
  mat(A.length * B.length, A.length * B.length, (i, j) =>
    mul(A[Math.floor(i / B.length)]![Math.floor(j / B.length)]!, B[i % B.length]![j % B.length]!));
const mix = (a: number, A: M, b: number, B: M): M =>
  mat(A.length, A[0]!.length, (i, j) => [a * A[i]![j]![0] + b * B[i]![j]![0], a * A[i]![j]![1] + b * B[i]![j]![1]]);
const norm2 = (A: M): number => A.flat().reduce((s, z) => s + z[0] ** 2 + z[1] ** 2, 0);
const eye = (n: number): M => mat(n, n, (i, j) => [i === j ? 1 : 0, 0]);
const PAULI: Record<string, M> = {
  1: eye(2),
  X: [[[0, 0], [1, 0]], [[1, 0], [0, 0]]],
  Y: [[[0, 0], [0, -1]], [[0, 1], [0, 0]]],
  Z: [[[1, 0], [0, 0]], [[0, 0], [-1, 0]]],
};
/** 「-Z1」这样的写法变成 4×4 矩阵 */
const op = (name: string): M => {
  const [a, b] = name.replace('-', '');
  return mix(name.startsWith('-') ? -1 : 1, kron(PAULI[a!]!, PAULI[b!]!), 0, eye(4));
};
const projector = (A: M, s: number): M => mix(0.5, eye(A.length), s / 2, A);
const SIGNS = [1, -1];
const triples = SIGNS.flatMap((a) => SIGNS.flatMap((b) => SIGNS.map((c) => [a, b, c])));

const TABLE = [['-Z1', '-1Z', 'ZZ'], ['1X', 'X1', 'XX'], ['ZX', 'XZ', 'YY']];
/** 两对粒子的振幅：行标是甲的两个，列标是乙的两个 */
const twoPairs = (pair: number[][]): M =>
  mat(4, 4, (a, b) => [pair[a >> 1]![b >> 1]! * pair[a & 1]![b & 1]!, 0]);
const h = Math.SQRT1_2;
const PHI = twoPairs([[h, 0], [0, h]]);
const SINGLET = twoPairs([[0, h], [-h, 0]]);
type Report = (cell: string, s: number) => number;
/** 九种挑法里过关概率最小的一种 */
const worst = (state: M, table: string[][], alice: Report, bob: Report): number => {
  let low = 1;
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const row = table[r]!;
      const col = table.map((t) => t[c]!);
      let win = 0;
      let total = 0;
      for (const s of triples)
        for (const t of triples) {
          const P = s.reduce((acc, x, i) => times(acc, projector(op(row[i]!), x)), eye(4));
          const Q = t.reduce((acc, x, i) => times(acc, projector(op(col[i]!), x)), eye(4));
          // (P⊗Q) 作用在振幅矩阵上是 P · 振幅 · Qᵀ
          const p = norm2(times(times(P, state), mat(4, 4, (i, j) => Q[j]![i]!)));
          total += p;
          const a = s.map((x, i) => alice(row[i]!, x));
          const b = t.map((x, i) => bob(col[i]!, x));
          if (a[0]! * a[1]! * a[2]! === 1 && b[0]! * b[1]! * b[2]! === -1 && a[c] === b[r]) win += p;
        }
      check(Math.abs(total - 1) < 1e-12, '概率加起来是 1');
      low = Math.min(low, win);
    }
  return low;
};

/** GHZ 游戏平均过关的机会；三个人的仪器各转过 turn 度 */
const ghzWin = (turn: number[]): number => {
  const amp = mat(8, 1, (i) => [i === 0 || i === 7 ? h : 0, 0]);
  const along = (deg: number): M => mix(Math.cos((deg * Math.PI) / 180), PAULI.X!, Math.sin((deg * Math.PI) / 180), PAULI.Y!);
  let sum = 0;
  for (const slips of [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]])
    for (const s of triples) {
      const [A, B, D] = slips.map((x, i) => projector(along(90 * x + turn[i]!), s[i]!));
      const answers = s.filter((x) => x === -1).length;
      if (answers % 2 === (slips.includes(1) ? 1 : 0)) sum += norm2(times(kron(kron(A!, B!), D!), amp)) / 4;
    }
  return sum;
};

const rounds = (p: number): number => {
  let n = 0;
  for (let q = 1; q > 1e-3; n++) q *= p;
  return n;
};
const bisect = (f: (p: number) => number, target: number): number => {
  let [lo, hi] = [0, 0.5];
  for (let i = 0; i < 80; i++) {
    const m = (lo + hi) / 2;
    if (f(m) > target) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};

export const verification: Verification = {
  lesson: 'physics.quantum-information.magic-square-game',
  notes: {
    p1: '512 × 512 套、64 套约定全数：最多 8/9 和 3/4，要 59 局和 25 局（24 局还剩 0.001003）；0.93836 连乘 59 次是 0.02343，写 0.023。容差 abs 0.0006：填 58、24、少乘一次都判错。',
    p2: '4 比特态矢量，九种挑法逐局算：只有 D 每种挑法都过，A、B、C、E 都有挑法必输。顺带验了讲解：|00⟩+|11⟩ 照实报局局过，单态照实报有的挑法必输。',
    p3: '投影算出 0.88302、0.75；丙往回转的角 0 到 180 度每半度试一次，只有 60 度局局过。',
    p4: '512 种配值最大是 4；8 种弄反法加起来再二分，5.46 对应 1.547%，4 对应 6.321%，写 1.5、6.3。填 5、只算一个读数的 4.5、照直线倒推的 5.6 都判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 甲、乙各人的约定：三行（列）每行 8 种填法，乘积不对的也算在内，512 × 512 套
    let square = 0;
    const tables = Array.from({ length: 512 }, (_, k) => [0, 1, 2].map((r) => triples[(k >> (3 * r)) & 7]!));
    const good = (t: number[], s: number): boolean => t[0]! * t[1]! * t[2]! === s;
    for (const a of tables)
      for (const b of tables) {
        let n = 0;
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (good(a[r]!, 1) && good(b[c]!, -1) && a[r]![c] === b[c]![r]) n++;
        square = Math.max(square, n / 9);
      }
    let ghz = 0;
    for (let k = 0; k < 64; k++) {
      const answer = (who: number, slip: number): number => (k >> (2 * who + slip)) & 1;
      const n = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]].filter(
        (s) => (answer(0, s[0]!) + answer(1, s[1]!) + answer(2, s[2]!)) % 2 === (s.includes(1) ? 1 : 0),
      ).length;
      ghz = Math.max(ghz, n / 4);
    }
    const a1 = [rounds(square), rounds(ghz), (1009610 / 1075930) ** rounds(square)];

    // ---------- p2 ----------
    const honest: Report = (_cell, s) => s;
    const all: Report = (_cell, s) => -s;
    const single: Report = (cell, s) => (cell.includes('1') ? -s : s);
    const swapped = TABLE.map((r) => r.map((x) => x.replace(/[XY]/g, (y) => (y === 'X' ? 'Y' : 'X'))));
    check(Math.abs(worst(PHI, TABLE, honest, honest) - 1) < 1e-12, '讲解的定理：|00⟩+|11⟩ 照实报，九种挑法都过');
    check(worst(SINGLET, TABLE, honest, honest) < 1e-12, 'p2：换成单态照实报，有的挑法必输');
    const lows = [
      worst(SINGLET, TABLE, honest, all),
      worst(SINGLET, TABLE, all, all),
      worst(SINGLET, TABLE, single, single),
      worst(SINGLET, TABLE, honest, single),
      worst(SINGLET, swapped, honest, honest),
    ];

    // ---------- p3 ----------
    const a3 = [ghzWin([40, 0, 0]), ghzWin([40, 20, 0]), -1];
    const pass: number[] = [];
    for (let back = 0; back <= 180; back += 0.5) if (ghzWin([40, 20, -back]) > 1 - 1e-12) pass.push(back);
    check(pass.length === 1, 'p3：0 到 180 度里只有一个角能局局过');
    a3[2] = pass[0]!;

    // ---------- p4 ----------
    let best = 0;
    for (let k = 0; k < 512; k++) {
      const v = (r: number, c: number): number => ((k >> (3 * r + c)) & 1 ? 1 : -1);
      const line = [0, 1, 2].map((i) => v(i, 0) * v(i, 1) * v(i, 2) + (i < 2 ? 1 : -1) * v(0, i) * v(1, i) * v(2, i));
      best = Math.max(best, line[0]! + line[1]! + line[2]!);
    }
    /** 三次读数各以机会 p 弄反，六条线合起来的和 */
    const noisy = (p: number): number =>
      6 * triples.reduce((s, f) => s + f.reduce((q, x) => q * (x === 1 ? 1 - p : p), 1) * f[0]! * f[1]! * f[2]!, 0);
    const a4 = [best, 100 * bisect(noisy, 5.46), 100 * bisect(noisy, best)];

    // 照题面位数填要判对，常见的错答案要判错；容差照 problems.yaml
    const ok = (abs: number, x: number[], a: number[]): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= Math.max(abs, 1e-3 * Math.abs(a[i]!)));
    check(ok(6e-4, [59, 25, 0.023], a1) && ok(6e-4, [0.883, 0.75, 60], a3) && ok(0.06, [4, 1.5, 6.3], a4), '照题面的位数填判对');
    check(![[58, 25, 0.023], [59, 24, 0.023], [59, 25, 0.025]].some((x) => ok(6e-4, x, a1)), 'p1：常见的错答案判错');
    check(![[0.766, 0.5, 60], [0.883, 0.75, 120]].some((x) => ok(6e-4, x, a3)), 'p3：常见的错答案判错');
    check(![[5, 1.5, 6.3], [4, 4.5, 16.7], [4, 1.5, 5.6]].some((x) => ok(0.06, x, a4)), 'p4：常见的错答案判错');

    if (process.argv.includes('--show')) console.log({ square, ghz, a1, lows, a3, a4 });
    return {
      p1: { type: 'tuple', value: a1 },
      p2: { type: 'choice', value: chosen(lows.map((x) => Math.abs(x - 1) < 1e-9)) },
      p3: { type: 'tuple', value: a3 },
      p4: { type: 'tuple', value: a4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
