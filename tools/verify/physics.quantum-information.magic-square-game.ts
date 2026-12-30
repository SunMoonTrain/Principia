// 独立验算 physics.quantum-information.magic-square-game 的 p1–p4（简单题、中等题）。
// 不套讲解的「数奇偶」和「乘积说得准」：不用纠缠的最好成绩靠把约定全数一遍；p1 的第（3）问靠二分倒推；p2 用 4 比特态矢量和投影算符逐局算九种挑法过关的概率，再把乙的 512 种反报法全试一遍；
// GHZ 游戏同样投影；p3 的第（3）问在 −180 到 180 度上搜机会最大的角，看是不是只有一个；p4 的读数弄反用 8 种弄反法逐一加，机会靠二分倒推，
// 第（3）问拿几种没有纠缠的状态逐条线投影。
// 单独运行：npx tsx tools/verify/physics.quantum-information.magic-square-game.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check } from './physics.newtonian-mechanics._nm.ts';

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
const twoPairs = (first: number[][], second: number[][]): M =>
  mat(4, 4, (a, b) => [first[a >> 1]![b >> 1]! * second[a & 1]![b & 1]!, 0]);
const h = Math.SQRT1_2;
const GOOD = [[h, 0], [0, h]];
const SINGLET = [[0, h], [-h, 0]];
type Report = (cell: string, s: number) => number;
/** 九种挑法各自过关的概率，按第一行、第二行、第三行排 */
const wins = (state: M, bob: Report): number[] => {
  const out: number[] = [];
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const row = TABLE[r]!;
      const col = TABLE.map((t) => t[c]!);
      let win = 0;
      let total = 0;
      for (const s of triples)
        for (const t of triples) {
          const P = s.reduce((acc, x, i) => times(acc, projector(op(row[i]!), x)), eye(4));
          const Q = t.reduce((acc, x, i) => times(acc, projector(op(col[i]!), x)), eye(4));
          // (P⊗Q) 作用在振幅矩阵上是 P · 振幅 · Qᵀ
          const p = norm2(times(times(P, state), mat(4, 4, (i, j) => Q[j]![i]!)));
          total += p;
          const a = s;
          const b = t.map((x, i) => bob(col[i]!, x));
          if (a[0]! * a[1]! * a[2]! === 1 && b[0]! * b[1]! * b[2]! === -1 && a[c] === b[r]) win += p;
        }
      check(Math.abs(total - 1) < 1e-12, '概率加起来是 1');
      out.push(win);
    }
  return out;
};

/** GHZ 游戏四种纸条各自过关的机会；三个人的仪器各转过 turn 度 */
const ghzBySlip = (turn: number[]): number[] => {
  const amp = mat(8, 1, (i) => [i === 0 || i === 7 ? h : 0, 0]);
  const along = (deg: number): M => mix(Math.cos((deg * Math.PI) / 180), PAULI.X!, Math.sin((deg * Math.PI) / 180), PAULI.Y!);
  return [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]].map((slips) => {
    let sum = 0;
    for (const s of triples) {
      const [A, B, D] = slips.map((x, i) => projector(along(90 * x + turn[i]!), s[i]!));
      const answers = s.filter((x) => x === -1).length;
      if (answers % 2 === (slips.includes(1) ? 1 : 0)) sum += norm2(times(kron(kron(A!, B!), D!), amp));
    }
    return sum;
  });
};
const ghzWin = (turn: number[]): number => ghzBySlip(turn).reduce((x, y) => x + y, 0) / 4;

/** 一个人的两个比特处在 state 里，没有添负号的表：六条线乘积的平均合起来的和，第三列取负 */
const lineSum = (state: C[]): number => {
  const plain = TABLE.map((r) => r.map((x) => x.replace('-', '')));
  const psi = mat(4, 1, (i) => state[i]!);
  let sum = 0;
  for (let k = 0; k < 6; k++) {
    const line = k < 3 ? plain[k]! : plain.map((r) => r[k - 3]!);
    for (const s of triples) {
      const P = s.reduce((acc, x, i) => times(acc, projector(op(line[i]!), x)), eye(4));
      sum += (k === 5 ? -1 : 1) * s[0]! * s[1]! * s[2]! * norm2(times(P, psi));
    }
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
    p1: '512 × 512 套约定全数：最多 8/9，要 59 局；0.93836 连乘 59 次是 0.02343，写 0.023；一半的机会要每局 0.98832，写 0.988。解答里 GHZ 的 25 局也验了（24 局还剩 0.001003）。填 58、少乘一次、填 0.938 都判错。',
    p2: '4 比特态矢量，九种挑法逐局算，每种不是必过就是必输：两对都错过 5 种，只错第一对（或只错第二对）过 3 种。第（3）问把乙的 512 种反报法全试，只有 -Z1、X1、ZZ、XX、ZX、XZ 六格一起反才局局过。顺带验了讲解：两对都对时局局过。',
    p3: '投影算出 0.88302、0.75；丙转的角 −180 到 180 度每半度试一次，机会最大的只有 −60 度，那时是 1。第（4）问：四种纸条的成绩一样，换谁歪、往哪边歪也一样。',
    p4: '512 种配值最大是 4；8 种弄反法加起来再二分，5.46 对应 1.547%，写 1.5。几种没有纠缠的状态，完美仪器逐条线投影都是 6，照 1.547% 弄反都是 5.46，没有一种低于 4；当年十种状态最低 5.23。解答里的 6.3% 也验了。填 5、只算一个读数的 4.5 都判错。',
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
    check(rounds(ghz) === 25, 'p1 解答：GHZ 游戏要 25 局');
    const pow = (w: number): number => Array.from({ length: rounds(square) }, () => w).reduce((x, y) => x * y, 1);
    // bisect 找的是往下降的函数，所以拿「每局输掉的机会」当自变量
    const a1 = [rounds(square), pow(1009610 / 1075930), 1 - bisect((q) => pow(1 - q), 0.5)];

    // ---------- p2 ----------
    const honest: Report = (_cell, s) => s;
    const passed = (first: number[][], second: number[][], bob: Report): number => {
      const w = wins(twoPairs(first, second), bob);
      check(w.every((x) => Math.min(Math.abs(x), Math.abs(x - 1)) < 1e-12), 'p2：每种挑法不是必过就是必输');
      return w.filter((x) => x > 0.5).length;
    };
    check(passed(GOOD, GOOD, honest) === 9, '讲解的定理：|00⟩+|11⟩ 照实报，九种挑法都过');
    check(passed(GOOD, SINGLET, honest) === 3, 'p2：只错第二对也是 3 种');
    const a2 = [passed(SINGLET, SINGLET, honest), passed(SINGLET, GOOD, honest)];
    // 第（3）问：反报哪几格。先用照实报的结果知道每格相同还是相反，512 种反报法逐一查交叉格和乘积
    const cells = TABLE.flat();
    const same = wins(twoPairs(SINGLET, GOOD), honest).map((x) => x > 0.5);
    const fixes = Array.from({ length: 512 }, (_, k) => cells.map((_c, i) => ((k >> i) & 1) === 1)).filter(
      (flip) =>
        flip.every((f, i) => f !== same[i]) && [0, 1, 2].every((c) => [0, 3, 6].filter((r) => flip[r + c]).length % 2 === 0),
    );
    check(fixes.length === 1, 'p2（3）：只有一种反报法');
    const flipped = cells.filter((_c, i) => fixes[0]![i]);
    check(flipped.join() === '-Z1,ZZ,X1,XX,ZX,XZ', 'p2（3）：反的是这六格');
    check(passed(SINGLET, GOOD, (cell, s) => (flipped.includes(cell) ? -s : s)) === 9, 'p2（3）：反了以后局局过');
    check(passed(SINGLET, SINGLET, (cell, s) => (cell.includes('1') ? -s : s)) === 9, 'p2 解答：两对都错时反左上四格');

    // ---------- p3 ----------
    const turns = Array.from({ length: 721 }, (_, k) => -180 + k / 2);
    const chance = turns.map((x) => ghzWin([40, 20, x]));
    const top = Math.max(...chance);
    const at = turns.filter((_x, k) => chance[k]! > top - 1e-12);
    check(at.length === 1, 'p3：−180 到 180 度里机会最大的角只有一个');
    const a3 = [ghzWin([40, 0, 0]), ghzWin([40, 20, 0]), at[0]!, top];
    // 第（4）问：谁歪、往哪边歪，四种纸条的成绩都一样
    const seen = [[40, 20, 0], [60, 0, 0], [0, 0, 60], [0, -60, 0], [100, -70, 30]].flatMap(ghzBySlip);
    check(seen.every((x) => Math.abs(x - 0.75) < 1e-12), 'p3（4）：成绩分不出歪在谁那里');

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
    check(Math.abs(100 * bisect(noisy, best) - 6.321) < 0.001, 'p4 解答：弄反 6.3% 才降到 4');
    // 第（3）问：没有纠缠的状态（直积态），完美仪器总是 6，弄反以后同乘一个因子
    const slip = bisect(noisy, 5.46);
    const single: C[][] = [[[1, 0], [0, 0]], [[h, 0], [0, h]], [[0.6, 0], [0.8, 0]], [[0.28, 0], [0, -0.96]]];
    const products = single.flatMap((a) => single.map((b) => a.flatMap((x) => b.map((y) => mul(x, y)))));
    const sums = products.map((s) => (lineSum(s) * noisy(slip)) / 6);
    const a4 = [best, 100 * slip, sums.filter((x) => x < best).length];
    check(sums.every((x) => Math.abs(x - 5.46) < 1e-9), 'p4（3）：不挑状态');

    // 照题面位数填要判对，常见的错答案要判错；容差照 problems.yaml
    const ok = (abs: number, x: number[], a: number[]): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= Math.max(abs, 1e-3 * Math.abs(a[i]!)));
    check(ok(6e-4, [59, 0.023, 0.988], a1) && ok(6e-4, [0.883, 0.75, -60, 1], a3) && ok(0.06, [4, 1.5, 0], a4), '照题面的位数填判对');
    check(![[58, 0.023, 0.988], [59, 0.025, 0.988], [59, 0.023, 0.938]].some((x) => ok(6e-4, x, a1)), 'p1：常见的错答案判错');
    check(![[0.766, 0.5, -60, 1], [0.883, 0.75, 60, 1], [0.883, 0.75, 0, 0.75]].some((x) => ok(6e-4, x, a3)), 'p3：常见的错答案判错');
    check(![[5, 1.5, 0], [4, 4.5, 0], [4, 1.5, 5]].some((x) => ok(0.06, x, a4)), 'p4：常见的错答案判错');

    if (process.argv.includes('--show')) console.log({ square, ghz, a1, a2, flipped, a3, a4 });
    return {
      p1: { type: 'tuple', value: a1 },
      p2: { type: 'tuple', value: a2 },
      p3: { type: 'tuple', value: a3 },
      p4: { type: 'tuple', value: a4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
