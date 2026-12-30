// 独立验算 physics.quantum-information.chsh-game 的 p1–p4（简单题、中等题）。
// 不套讲解的 cos²(θ/2) 和「3/4」：约定逐张数（两人各自的每一张对照表都试），量子的赢面用单态的四维态矢量投影出来，乙的读数当场反过来。
// p1 第（3）问在四种纸条的各种比例上搜索；p2 随机搜索量子能赢到多少，再看哪一条越过它；p3 从随机的十个方向出发逐个调方向，爬到最高；
// p4 的 S 从原始计数加，猜中的机会在两比特纯态和甲的两个方向上搜索最大值，不套讲解的式子；第（3）问由位数定出状态，再搜它最多能到的 S。
// 单独运行：npx tsx tools/verify/physics.quantum-information.chsh-game.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V3 = [number, number, number];
type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
/** 投影 (1 + s n·σ)/2 */
const projector = (n: V3, s: 1 | -1): C[][] => [
  [[(1 + s * n[2]) / 2, 0], [(s * n[0]) / 2, (-s * n[1]) / 2]],
  [[(s * n[0]) / 2, (s * n[1]) / 2], [(1 - s * n[2]) / 2, 0]],
];
const singlet: C[] = [[0, 0], [Math.SQRT1_2, 0], [-Math.SQRT1_2, 0], [0, 0]];
/** 读数是 (s, t) 的概率：|(P⊗Q)ψ|² */
const prob = (psi: C[], a: V3, s: 1 | -1, b: V3, t: 1 | -1): number => {
  const P = projector(a, s);
  const Q = projector(b, t);
  let sum = 0;
  for (let r = 0; r < 4; r++) {
    let x: C = [0, 0];
    for (let c = 0; c < 4; c++) x = add(x, mul(mul(P[r >> 1]![c >> 1]!, Q[r & 1]![c & 1]!), psi[c]!));
    sum += x[0] ** 2 + x[1] ** 2;
  }
  return sum;
};
/** 乙把读数反过来报以后，两人答得一样的机会。 */
const same = (a: V3, b: V3): number => prob(singlet, a, 1, b, -1) + prob(singlet, a, -1, b, 1);
const plane = (t: number): V3 => [Math.sin(t), 0, Math.cos(t)];

let seed = 19691980;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** 一种问法：甲收到 x、乙收到 y，要不要答得一样，占多少。 */
interface Question {
  x: number;
  y: number;
  equal: boolean;
  weight: number;
}
/** 每个人的对照表写成二进制数，全数一遍。 */
const classical = (qs: Question[], nx: number, ny: number): number => {
  let best = 0;
  for (let f = 0; f < 1 << nx; f++)
    for (let g = 0; g < 1 << ny; g++) {
      const w = qs.reduce((s, q) => s + (((((f >> q.x) ^ (g >> q.y)) & 1) === 0) === q.equal ? q.weight : 0), 0);
      if (w > best) best = w;
    }
  return best;
};
/** 从随机方向出发，逐个方向用黄金分割调到最好，直到不再变好。 */
const quantum = (qs: Question[], nx: number, ny: number, starts: number): { value: number; angles: number[] } => {
  const win = (th: number[]): number =>
    qs.reduce((s, q) => {
      const p = same(plane(th[q.x]!), plane(th[nx + q.y]!));
      return s + q.weight * (q.equal ? p : 1 - p);
    }, 0);
  let value = 0;
  let angles: number[] = [];
  for (let k = 0; k < starts; k++) {
    const th = Array.from({ length: nx + ny }, () => 2 * Math.PI * uniform());
    for (let round = 0; round < 400; round++) {
      const before = win(th);
      for (let i = 0; i < th.length; i++) {
        // 赢面对单个角是「常数加一个正弦」：取三点就定出顶在哪里
        const at = (t: number): number => win(th.map((x, j) => (j === i ? t : x)));
        const [f0, f1, f2] = [at(0), at(Math.PI / 2), at(Math.PI)];
        const mid = (f0 + f2) / 2;
        th[i] = Math.atan2(f1 - mid, f0 - mid);
      }
      if (win(th) - before < 1e-15) break;
    }
    if (win(th) > value) [value, angles] = [win(th), th];
  }
  return { value, angles };
};

const chshQuestions = (w: number[]): Question[] =>
  [0, 1, 2, 3].map((k) => ({ x: k >> 1, y: k & 1, equal: k !== 3, weight: w[k]! }));

export const verification: Verification = {
  lesson: 'physics.quantum-information.chsh-game',
  notes: {
    p1: '16 种对照表全数：0.9 和 0.8。四种纸条的比例按百分之一一格全试，最好的约定赢得最少的那一格只有一个，四种各 0.25，赢 0.75。',
    p2: '平均分四种纸条时，随机起步爬坡最高 0.85355，对应 |S| = 2.82843。只有 C 的 3.00 越过，超出约 5.7 倍误差；D 离 2.82843 还差约 1.6 倍误差；E 换成 S 是 2.074。',
    p3: '1024 种对照表全数：0.9；十个方向爬坡，每种问法都离最好差 18.0°，赢 0.97553，写 0.976。方向不限在一个平面里再爬一遍，也不更高。末尾不判分的一问：小圈（3、5、7 个区）全数和爬坡都合 1 − 1/2n 和 cos²(π/4n)，101 个区是 0.99505 和 0.99994。半角漏掉（cos²18° = 0.905）、第二空填 36 都判错。',
    p4: 'S = 2.4145，写 2.41；猜中机会最大 0.8683，0.2038 位，写 0.20；42/3016 位对应 S = 2.0377，写 2.04。三空的容差都是 0.006：照题面的位数填判对，由 2.41 往下算也对。最后一个关联漏了负号、把赢的比例当成猜中的机会、第三空填 2 或把 42 位当成一局的，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const hardFew = classical(chshQuestions([0.3, 0.3, 0.3, 0.1]), 2, 2);
    const hardMany = classical(chshQuestions([0.2, 0.2, 0.2, 0.4]), 2, 2);

    // 比例按 0.01 一格全试，找最好的约定赢得最少的比例
    let lowest = 1;
    let hardest: number[][] = [];
    for (let i = 0; i <= 100; i++)
      for (let j = 0; i + j <= 100; j++)
        for (let k = 0; i + j + k <= 100; k++) {
          const w = [i, j, k, 100 - i - j - k];
          const v = Math.round(classical(chshQuestions(w), 2, 2));
          if (v < lowest * 100) [lowest, hardest] = [v / 100, [w]];
          else if (v === Math.round(lowest * 100)) hardest.push(w);
        }
    check(hardest.length === 1 && lowest === 0.75, 'p1：最狠的比例只有一种，赢 0.75');

    // ---------- p2 ----------
    const top = quantum(chshQuestions([0.25, 0.25, 0.25, 0.25]), 2, 2, 40).value;
    // 平面外的方向也随机试
    const dir = (): V3 => {
      const z = 2 * uniform() - 1;
      const phi = 2 * Math.PI * uniform();
      const r = Math.sqrt(1 - z * z);
      return [r * Math.cos(phi), r * Math.sin(phi), z];
    };
    for (let k = 0; k < 20000; k++) {
      const [a0, a1, b0, b1] = [dir(), dir(), dir(), dir()];
      check((same(a0, b0) + same(a0, b1) + same(a1, b0) + 1 - same(a1, b1)) / 4 <= top + 1e-12, 'p2：平面外不会更好');
    }
    const topS = 8 * top - 4;
    const over = [
      1.73 - 2 * 0.1 > topS,
      2.697 - 2 * 0.015 > topS,
      3.0 - 2 * 0.03 > topS,
      2.82759 - 2 * 0.00051 > topS,
      0.7593 - 2 * 0.0004 > top,
    ];

    // ---------- p3 ----------
    const five: Question[] = [0, 1, 2, 3, 4].flatMap((i) => [
      { x: i, y: i, equal: true, weight: 0.1 },
      { x: i, y: (i + 1) % 5, equal: false, weight: 0.1 },
    ]);
    const cheat = classical(five, 5, 5);
    const q5 = quantum(five, 5, 5, 60);
    const gaps = five.map((q) => {
      const d = Math.abs(((q5.angles[q.x]! - q5.angles[5 + q.y]!) * 180) / Math.PI) % 360;
      const between = Math.min(d, 360 - d);
      return q.equal ? between : 180 - between;
    });
    check(gaps.every((g) => Math.abs(g - gaps[0]!) < 1e-4), 'p3：最好的摆法里十种问法差得一样多');

    // 不限在一个平面里：赢面对每个方向是一次的，轮流把方向取成最好的那一个
    const cycle = (n: number): Question[] => Array.from({ length: n }, (_, i) => i).flatMap((i) => [
      { x: i, y: i, equal: true, weight: 1 / (2 * n) },
      { x: i, y: (i + 1) % n, equal: false, weight: 1 / (2 * n) },
    ]);
    const space = (qs: Question[], n: number, starts: number): number => {
      let best = 0;
      for (let k = 0; k < starts; k++) {
        const A = Array.from({ length: n }, dir);
        const B = Array.from({ length: n }, dir);
        for (let round = 0; round < 3000; round++) {
          for (const [own, other, me, you] of [[A, B, 'x', 'y'], [B, A, 'y', 'x']] as const)
            for (let i = 0; i < n; i++) {
              const v: V3 = [0, 0, 0];
              for (const q of qs) if (q[me] === i) for (let c = 0; c < 3; c++) v[c]! += (q.equal ? 1 : -1) * other[q[you]]![c]!;
              const len = Math.hypot(...v);
              if (len > 1e-12) own[i] = [v[0] / len, v[1] / len, v[2] / len];
            }
        }
        const w = qs.reduce((s, q) => s + q.weight * (q.equal ? same(A[q.x]!, B[q.y]!) : 1 - same(A[q.x]!, B[q.y]!)), 0);
        if (w > best) best = w;
      }
      return best;
    };
    check(Math.abs(space(five, 5, 20) - q5.value) < 1e-6, 'p3：不限平面也不更高');
    for (const n of [3, 5, 7]) {
      check(Math.abs(classical(cycle(n), n, n) - (1 - 1 / (2 * n))) < 1e-12, 'p3：单数个区，不用量子');
      check(Math.abs(space(cycle(n), n, 20) - Math.cos(Math.PI / (4 * n)) ** 2) < 1e-6, 'p3：单数个区，用单态');
    }

    // ---------- p4 ----------
    const table = [[752, 588], [751, 607], [707, 574], [806, 157]] as const;
    check(table.reduce((s, [n]) => s + n, 0) === 3016, 'p4：四栏加起来是 3016');
    const E = table.map(([n, eq]) => (eq - (n - eq)) / n);
    const S = E[0]! + E[1]! + E[2]! - E[3]!;
    // 状态 cos t|00⟩ + sin t|11⟩，甲的两个方向在 xz 平面；乙的方向对给定的甲取最好：S = |Tᵀ(a0+a1)| + |Tᵀ(a0−a1)|，T = diag(sin 2t, 1)
    const bestS = (t: number, u: number, v: number): number => {
      const k = Math.sin(2 * t);
      const [x, z, X, Z] = [Math.sin(u), Math.cos(u), Math.sin(v), Math.cos(v)];
      return Math.hypot(k * (x + X), z + Z) + Math.hypot(k * (x - X), z - Z);
    };
    // 给定甲的两个方向，S 随 t 从 0 到 45° 只增不减：二分出刚好够到这个 S 的最小的 t，那时甲的读数偏得最厉害
    const leanOf = (u: number, v: number): number => {
      let [lo, hi] = [0, Math.PI / 4];
      if (bestS(hi, u, v) < S) return -1;
      for (let i = 0; i < 60; i++) {
        const m = (lo + hi) / 2;
        if (bestS(m, u, v) >= S) hi = m;
        else lo = m;
      }
      return Math.abs(Math.cos(2 * hi) * Math.cos(u));
    };
    let lean = -1; // 甲读数平均值的最大
    let centre = [0, 0];
    let half = Math.PI;
    for (let zoom = 0; zoom < 24; zoom++) {
      let best = centre;
      for (let i = -24; i <= 24; i++)
        for (let j = -24; j <= 24; j++) {
          const [u, v] = [centre[0]! + (half * i) / 24, centre[1]! + (half * j) / 24];
          const m = leanOf(u, v);
          if (m > lean) [lean, best] = [m, [u, v]];
        }
      centre = best;
      half *= 0.5;
    }
    const guess = (1 + lean) / 2;
    const bits = -Math.log2(guess);
    // 第（3）问：每局 42/3016 位，猜中的机会定出状态（一半的布洛赫矢量多长），再在甲的两个方向上搜这个状态最多能到的 S
    const share = 42 / 3016;
    const t42 = Math.acos(2 * 2 ** -share - 1) / 2;
    let asIf = 0;
    let at = [0, 0];
    for (let zoom = 0, h = Math.PI; zoom < 24; zoom++, h *= 0.5) {
      let next = at;
      for (let i = -24; i <= 24; i++)
        for (let j = -24; j <= 24; j++) {
          const [u, v] = [at[0]! + (h * i) / 24, at[1]! + (h * j) / 24];
          const x = bestS(t42, u, v);
          if (x > asIf) [asIf, next] = [x, [u, v]];
        }
      at = next;
    }
    check(Math.abs(guess - (0.5 + 0.5 * Math.sqrt(2 - (S * S) / 4))) < 1e-7, 'p4：搜索到的最大值和讲解的式子一致');

    // 容差：p3 是 abs 6e-4（默认的 rel 1e-3 仍在），p4 是 abs 6e-3。几空都对才算对
    const ok = (abs: number, rel: number, x: number[], a: number[]): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= Math.max(abs, rel * Math.abs(a[i]!)));
    const a3 = [cheat, gaps[0]!, q5.value];
    check(ok(6e-4, 1e-3, [0.9, 18, 0.976], a3), 'p3：照题面的位数填判对');
    check(![[0.9, 18, Math.cos(Math.PI / 10) ** 2], [0.9, 36, 0.976], [0.8, 18, 0.976]].some((x) => ok(6e-4, 1e-3, x, a3)), 'p3：常见的错答案判错');
    const a4 = [S, bits, asIf];
    check(ok(6e-3, 1e-3, [2.41, 0.2, 2.04], a4), 'p4：照题面的位数填判对');
    const from241 = 0.5 + 0.5 * Math.sqrt(2 - 2.41 ** 2 / 4);
    check(Math.abs(-Math.log2(from241) - bits) <= 6e-3, 'p4：由 2.41 往下算也判对');
    const w = 0.5 + S / 8;
    check(![[E[0]! + E[1]! + E[2]! + E[3]!, 0.2, 2.04], [2.41, -Math.log2(w), 2.04], [2.41, 0.2, 2], [2.41, 0.2, 2.41], [2.41, 0.2, 2.83]].some((x) => ok(6e-3, 1e-3, x, a4)), 'p4：常见的错答案判错');

    return {
      p1: { type: 'tuple', value: [hardFew, hardMany, hardest[0]![3]! / 100] },
      p2: { type: 'choice', value: chosen(over) },
      p3: { type: 'tuple', value: [cheat, gaps[0]!, q5.value] },
      p4: { type: 'tuple', value: [S, bits, asIf] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
