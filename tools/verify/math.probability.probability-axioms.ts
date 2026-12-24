// 独立验算 math.probability.probability-axioms 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.probability-axioms.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数（BigInt 分子分母），解线性方程组、求几何级数的和用 ----

class Frac {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error('分母为 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n < 0n ? -n : n, d);
    this.n = g === 0n ? 0n : n / g;
    this.d = g === 0n ? 1n : d / g;
  }
  add(o: Frac): Frac {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  sub(o: Frac): Frac {
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  isZero(): boolean {
    return this.n === 0n;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  toNumber(): number {
    return Number(this.n) / Number(this.d);
  }
  toString(): string {
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }
}
function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
const F = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));

/** 高斯消元解方阵方程组 M x = rhs（有理数，精确）；系数矩阵奇异时抛错。 */
function solve(M: Frac[][], rhs: Frac[]): Frac[] {
  const n = M.length;
  const a = M.map((row, i) => [...row, rhs[i]]);
  for (let col = 0; col < n; col++) {
    const piv = a.findIndex((row, r) => r >= col && !row[col].isZero());
    if (piv < 0) throw new Error('方程组的系数矩阵奇异');
    [a[col], a[piv]] = [a[piv], a[col]];
    for (let r = 0; r < n; r++) {
      if (r === col || a[r][col].isZero()) continue;
      const f = a[r][col].div(a[col][col]);
      a[r] = a[r].map((v, c) => v.sub(f.mul(a[col][c])));
    }
  }
  return a.map((row, i) => row[n].div(row[i]));
}

// ---- p1：四个人给三张票（T、F、T∩F）定的价，以 0.01 元为单位；说中了兑 100 ----

const P1_OPTIONS: [number, number, number][] = [
  [5, 80, 10],
  [40, 70, 5],
  [30, 60, 30],
  [20, 80, 0],
];

// ---- p2：样本空间 {1,2,3,…}，给每个样本点 k 的数 p_k ----
// 给得出概率 ⇔ 每个 p_k ≥ 0 且 Σ p_k = 1：
//   必要：非负性给 p_k = P({k}) ≥ 0；Ω 是可数个两两互斥的 {k} 的并，可数可加性加规范性给 Σ p_k = P(Ω) = 1。
//   充分：令 P(A) = Σ_{k∈A} p_k（非负项级数，和与次序无关），三条公理都满足。
// 每项给出：p_k 的式子、前 N 项部分和 S_N 的式子之外的「余项」（精确的尾和或下界），用 S_N + 余项 得级数的和。

interface SeqOption {
  label: string;
  p: (k: number) => number;
  /** 级数的和（尾和精确时给值；发散时返回 Infinity）。 */
  total: (N: number, partial: number) => number;
}

const P2_OPTIONS: SeqOption[] = [
  // A：1/k，部分和无界（S_2 已经是 1.5 > 1，再往后只增不减）
  { label: 'A', p: (k) => 1 / k, total: () => Infinity },
  // B：1/√k − 1/√(k+1)，S_N = 1 − 1/√(N+1)，尾和 = 1/√(N+1)
  { label: 'B', p: (k) => 1 / Math.sqrt(k) - 1 / Math.sqrt(k + 1), total: (N, s) => s + 1 / Math.sqrt(N + 1) },
  // C：1/3^k，尾和 = (1/3^N)·(1/2)
  { label: 'C', p: (k) => 1 / 3 ** k, total: (N, s) => s + 1 / 3 ** N / 2 },
  // D：3/4^k，尾和 = 3·(1/4^(N+1))/(1 − 1/4) = 1/4^N
  { label: 'D', p: (k) => 3 / 4 ** k, total: (N, s) => s + 1 / 4 ** N },
  // E：p_1 = 5/4，p_2 = −1/4，以后都是 0
  { label: 'E', p: (k) => (k === 1 ? 5 / 4 : k === 2 ? -1 / 4 : 0), total: (_N, s) => s },
];

function p2Check(opt: SeqOption): { nonneg: boolean; sum: number; ok: boolean } {
  const N = 200_000;
  let s = 0;
  let nonneg = true;
  for (let k = 1; k <= N; k++) {
    const v = opt.p(k);
    if (v < 0) nonneg = false;
    s += v;
  }
  const sum = opt.total(N, s);
  return { nonneg, sum, ok: nonneg && Math.abs(sum - 1) < 1e-9 };
}

// ---- p4：三个事件的 8 个「格子」（属不属于 A、B、C 的 8 种情形） ----
// 由 P(Ω) = 1 和题给的 7 个数，用默比乌斯反演（容斥）求每个格子的概率：
//   格子 S（恰属于 S 里的事件）= Σ_{T ⊇ S} (−1)^{|T|−|S|} P(∩_{i∈T} A_i)，∩_∅ = Ω。
// 再在一个 100 个等可能样本点的具体样本空间上按格子的大小摆样本点，用集合运算数个数，两种算法对照。

/** 题给数据（以 0.01 为单位的整数），下标是事件集合的位掩码：1 = A，2 = B，4 = C。 */
const P4_DATA: Record<number, number> = {
  0: 100, // Ω
  1: 44, // A
  2: 31, // B
  4: 33, // C
  3: 14, // A∩B
  6: 9, // B∩C
  5: 13, // C∩A
  7: 5, // A∩B∩C
};

function popcount(m: number): number {
  let c = 0;
  for (let t = m; t; t >>= 1) c += t & 1;
  return c;
}

function p4Atoms(): number[] {
  const atoms: number[] = [];
  for (let S = 0; S < 8; S++) {
    let v = 0;
    for (let T = 0; T < 8; T++) {
      if ((T & S) !== S) continue;
      v += (popcount(T) - popcount(S)) % 2 === 0 ? P4_DATA[T] : -P4_DATA[T];
    }
    atoms.push(v);
  }
  return atoms;
}

export const verification: Verification = {
  lesson: 'math.probability.probability-axioms',
  notes: {
    p1:
      '办法一：照题意做买卖。三张票各买卖 −6 到 6 张（负数是卖），枚举全部组合，算四种实情下的净盈亏，有一种组合在四种实情下都大于 0 就是能保证净赚。' +
      '办法二：把 Ω 分成 T∩F、只有 T、只有 F、都没有四块，由三个价钱和 P(Ω)=1 列方程，用有理数高斯消元解出四块。四块都不为负时，照它们加权的盈亏总是 0，任何张数都不能稳赚；有一块为负时，照办法一已找到稳赚的组合。' +
      '两种办法要一致。解答里选项 A、B 的那笔买卖至少赚 0.05 元，选项 D 白拿第三张票最坏得 0，也一起核。',
    p2:
      '给得出概率 ⇔ 每个 p_k ≥ 0 且 Σ p_k = 1（必要：非负性、Ω 是可数个两两互斥的 {k} 的并；充分：令 P(A) = Σ_{k∈A} p_k）。' +
      '逐项在 k = 1..200000 上查符号、求部分和，再加精确的尾和：A 的 S₂ = 1.5 已超过 1、部分和无界；' +
      'B 是裂项和，S_N = 1 − 1/√(N+1) → 1；C 的和是 1/2；D 的和是 3·(1/4)/(3/4) = 1；E 和为 1 但 p₂ = −1/4 < 0。',
    p3:
      '要 Σ_{k∈S} 1/2ᵏ = 1/5。办法一：有理数精确地从小到大逐个决定，写上不超过还差的数、且不写就算后面全写上（和是 1/2ᵏ）也不够的，才写；每一步都核对两种决定恰有一种行得通。' +
      '办法二：枚举 {1,…,16} 的全部 2¹⁶ 个子集，留下和 s 满足 s ≤ 1/5 ≤ s + 1/2¹⁶ 的（后面的数全写上也只加 1/2¹⁶），恰好剩一个，读最小的四个数。' +
      '再用几何级数核对 {3,4,7,8,11,12,…} 的和正是 1/5。',
    p4:
      '用默比乌斯反演由 P(Ω)=1 和题给 7 个数求出 8 个格子（以 0.01 为单位：ABC 5、恰 AB 9、恰 BC 4、恰 CA 8、只 A 22、只 B 13、只 C 16、都不 23），' +
      '查都非负、和为 100；再造 100 个等可能样本点的具体样本空间，按格子摆点，核对题给 7 个概率，' +
      '用集合运算数（1）三个都不发生、（2）恰有两个发生的样本点。',
  },
  compute() {
    // ---- p1 ----
    // 未知数次序 [x = P(T∩F), a = 只有 T, b = 只有 F, n = 都没有]
    const M1 = [
      [F(1), F(1), F(0), F(0)], // P(T) = x + a
      [F(1), F(0), F(1), F(0)], // P(F) = x + b
      [F(1), F(0), F(0), F(0)], // P(T∩F) = x
      [F(1), F(1), F(1), F(1)], // P(Ω) = 1
    ];
    // 四种实情下，三张票各兑不兑：都没有、只有 T、只有 F、都有
    const PAYS = [
      [0, 0, 0],
      [100, 0, 0],
      [0, 100, 0],
      [100, 100, 100],
    ];
    /** 照 prices 买 lots 张（负数是卖），四种实情里最坏的净盈亏。 */
    const worst = (prices: number[], lots: number[]): number =>
      Math.min(...PAYS.map((pay) => lots.reduce((s, k, j) => s + k * (pay[j] - prices[j]), 0)));
    const p1 = P1_OPTIONS.flatMap(([t, f, both], i) => {
      const blocks = solve(M1, [F(t, 100), F(f, 100), F(both, 100), F(1)]);
      const possible = blocks.every((v) => v.n >= 0n);
      let sure = false;
      for (let x = -6; x <= 6; x++)
        for (let y = -6; y <= 6; y++)
          for (let z = -6; z <= 6; z++) if (worst([t, f, both], [x, y, z]) > 0) sure = true;
      if (sure === possible) throw new Error(`p1 第 ${i + 1} 个选项两种办法不一致`);
      return sure ? [i + 1] : [];
    });
    if (worst(P1_OPTIONS[0], [1, 0, -1]) !== 5) throw new Error('p1 选项 A 的那笔买卖不是至少赚 0.05 元');
    if (worst(P1_OPTIONS[1], [-1, -1, 1]) !== 5) throw new Error('p1 选项 B 的那笔买卖不是至少赚 0.05 元');
    if (worst(P1_OPTIONS[3], [0, 0, 1]) !== 0) throw new Error('p1 选项 D 白拿第三张票，最坏不是 0');

    // ---- p2 ----
    const p2Results = P2_OPTIONS.map(p2Check);
    // 反例、旁证：A 的前两项已超过 1；C 的和是 1/2；E 有负项
    if (!(P2_OPTIONS[0].p(1) + P2_OPTIONS[0].p(2) > 1)) throw new Error('p2 A 的反例没起作用');
    if (Math.abs(p2Results[2].sum - 0.5) > 1e-12) throw new Error('p2 C 的和不是 1/2');
    if (p2Results[4].nonneg || Math.abs(p2Results[4].sum - 1) > 1e-12) throw new Error('p2 E 应和为 1、有负项');
    if (Math.abs(p2Results[1].sum - 1) > 1e-9 || !p2Results[1].nonneg) throw new Error('p2 B 的裂项和不对');
    const p2 = p2Results.flatMap((r, i) => (r.ok ? [i + 1] : []));

    // ---- p3 ----
    const target = F(1, 5);
    const greedy: number[] = [];
    let left = target;
    for (let k = 1; k <= 40; k++) {
      const term = F(1, 2 ** k);
      const canWrite = left.sub(term).n >= 0n; // 写上不超过
      const canSkip = term.sub(left).n >= 0n; // 不写，后面全写上（和是 1/2^k）够得着
      if (canWrite === canSkip) throw new Error(`p3 决定 ${k} 时不是恰有一种选择`);
      if (canWrite) {
        greedy.push(k);
        left = left.sub(term);
      }
    }
    const K = 16;
    const fits: number[] = [];
    // 子集用位掩码，第 k 个数对应 2^(K−k)，和乘以 2^K 正好是掩码的值
    for (let mask = 0; mask < 1 << K; mask++) if (5 * mask <= 1 << K && 1 << K <= 5 * (mask + 1)) fits.push(mask);
    if (fits.length !== 1) throw new Error(`p3 枚举子集剩下 ${fits.length} 个`);
    const byMask = Array.from({ length: K }, (_, i) => i + 1).filter((k) => (fits[0] >> (K - k)) & 1);
    if (byMask.some((k, i) => k !== greedy[i])) throw new Error('p3 两种办法不一致');
    if (greedy.some((k) => k % 4 !== 3 && k % 4 !== 0)) throw new Error('p3 不是每隔 4 重复');
    if (!F(3, 16).div(F(1).sub(F(1, 16))).eq(target)) throw new Error('p3 几何级数的和不是 1/5');
    const p3 = greedy.slice(0, 4);

    // ---- p4 ----
    const atoms = p4Atoms();
    if (atoms.some((v) => v < 0)) throw new Error('p4 的数据不相容（有一个格子为负）');
    if (atoms.reduce((s, v) => s + v, 0) !== 100) throw new Error('p4 的格子之和不是 1');
    // 具体样本空间：100 个等可能的点，按格子摆放；每个点记它属于哪几个事件（位掩码）
    const omega: number[] = [];
    atoms.forEach((count, mask) => {
      for (let t = 0; t < count; t++) omega.push(mask);
    });
    const prob = (pred: (m: number) => boolean): number => omega.filter(pred).length;
    for (const [mask, given] of Object.entries(P4_DATA)) {
      const m = Number(mask);
      if (prob((w) => (w & m) === m) !== given) throw new Error(`p4 掩码 ${m} 的概率与题给的不一致`);
    }
    const none = prob((w) => w === 0);
    const exactlyTwo = prob((w) => popcount(w) === 2);
    // 再按容斥核对（1）
    const unionABC = P4_DATA[1] + P4_DATA[2] + P4_DATA[4] - P4_DATA[3] - P4_DATA[6] - P4_DATA[5] + P4_DATA[7];
    if (100 - unionABC !== none) throw new Error('p4（1）两种算法不一致');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [none / 100, exactlyTwo / 100] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
