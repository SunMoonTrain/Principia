// 独立验算 math.topology.quotient-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.quotient-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1：有限集 {1,…,n} 的子集写成掩码（元素 k 是第 k−1 位） ----

type Mask = number;

function sub(...xs: number[]): Mask {
  return xs.reduce((m, x) => m | (1 << (x - 1)), 0);
}

function isTopology(fam: Mask[], n: number): boolean {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0) || !has.has(full)) return false;
  for (const a of fam) for (const b of fam) if (!has.has(a | b) || !has.has(a & b)) return false;
  return true;
}

/** 照商拓扑的定义数开集：商集的子集 U 开，当且仅当 q⁻¹(U) 在 X 的拓扑里。q 写成数组：q[i] 是元素 i+1 所在类的编号。 */
function quotientOpenCount(T: Mask[], q: number[], classes: number): number {
  const open = new Set(T);
  let count = 0;
  for (let U = 0; U < 1 << classes; U++) {
    let pre = 0;
    q.forEach((c, i) => {
      if ((U >> c) & 1) pre |= 1 << i;
    });
    if (open.has(pre)) count++;
  }
  return count;
}

// ---- p2、p4：实函数的取样检查 ----

/** g 在 t 处的左右跳跃量（取 h→0 的几档，取最后一档）。 */
function jumpAt(g: (t: number) => number, t: number): number {
  let j = 0;
  for (const h of [1e-4, 1e-6, 1e-8]) j = Math.abs(g(t + h) - g(t - h)) + Math.abs(g(t) - g(t + h));
  return j;
}

/** g 在 [lo, hi] 上（取样意义下）连续：格点和给定的可疑点处都没有跳跃。 */
function sampledContinuous(g: (t: number) => number, lo: number, hi: number, suspects: number[]): boolean {
  const pts = [...suspects];
  for (let k = 0; k <= 2000; k++) pts.push(lo + ((hi - lo) * k) / 2000 + 1e-3 * Math.SQRT2);
  return pts.filter((t) => t > lo && t < hi).every((t) => jumpAt(g, t) < 1e-3);
}

export const verification: Verification = {
  lesson: 'math.topology.quotient-spaces',
  notes: {
    p1: '列出商集 {[1]=[2], [3], [4]} 的全部 8 个子集，逐个求 q 的原像，查是不是题给拓扑里的开集，数出来。',
    p2: '良定义：在 t、t±1、t±2 上取样比值（t 取 200 个点）；连续：g∘q 在 ℝ 上（含整数点）取样查跳跃。两样都过的才选。',
    p3: '商空间里含 * 的最小开集是 q((1/3,2/3))；含 [x] 的开集的原像含 x 的一个邻域。x 能和 * 分开，当且仅当 x 有邻域与 (1/3,2/3) 不交。用分母 3·600 的有理格点（含 1/3、2/3）逐点试 δ=1/(3·600·k)，数分不开的点。',
    p4: '良定义：f 在 [1,2] 上取同一个值（1001 个点比值）；连续：由「g 连续当且仅当 g∘q 连续」归结为 f 在 [0,3] 上连续（取样查跳跃，含 1/2、5/2）。',
  },
  compute() {
    // ---------- p1 ----------
    const T1 = [0, sub(1), sub(1, 2), sub(3, 4), sub(1, 3, 4), sub(1, 2, 3, 4)];
    if (!isTopology(T1, 4)) throw new Error('p1：题给的族应是拓扑');
    const p1 = quotientOpenCount(T1, [0, 0, 1, 2], 3);

    // ---------- p2 ----------
    // 复核时题目换了选项：A [t]↦t，B cos 2πt，C s，D min{s, 1−s}，E sin² πt（s = t − ⌊t⌋）
    const frac = (t: number) => t - Math.floor(t);
    const p2Maps: ((t: number) => number)[] = [
      (t) => t,
      (t) => Math.cos(2 * Math.PI * t),
      frac,
      (t) => Math.min(frac(t), 1 - frac(t)),
      (t) => Math.sin(Math.PI * t) ** 2,
    ];
    const ts = Array.from({ length: 200 }, (_, k) => -3 + 0.0317 * k);
    const p2 = trueOptions(
      p2Maps.map((g) => {
        const wellDefined = ts.every((t) => [-2, -1, 1, 2].every((k) => Math.abs(g(t + k) - g(t)) < 1e-9));
        const continuous = sampledContinuous(g, -3, 3, [-2, -1, 0, 1, 2]);
        return wellDefined && continuous;
      }),
    );

    // ---------- p3 ----------
    const N = 600; // 坐标写成 j / (3N)，j = 0…3N
    const D = 3 * N;
    const inMiddle = (j: number) => j > N && j < 2 * N; // (1/3, 2/3)
    let inseparable = 0;
    for (let j = 0; j <= D; j++) {
      if (inMiddle(j)) continue; // 这些点合成了 *
      let separable = false;
      for (let k = 1; k <= 50 && !separable; k++) {
        // 邻域 (x − δ, x + δ)，δ = 1/(3N·k)，用放大 k 倍的整数坐标判断和 (1/3,2/3) 交不交
        const lo = j * k - 1;
        const hi = j * k + 1;
        const meets = hi > N * k && lo < 2 * N * k;
        if (!meets) separable = true;
      }
      if (!separable) inseparable++;
    }
    const p3 = inseparable;

    // ---------- p4 ----------
    // 第二轮复核时整题重做：[0,3] 里把闭区间 [1,2] 缩成一点。
    // 良定义：f 在 [1,2] 上取同一个值（取 1001 个点比）；连续：由拉回查连续的定理，等价于 f 在 [0,3] 上连续（取样查跳跃，含 1/2、5/2 等可疑点）。
    const p4Maps: ((x: number) => number)[] = [
      (x) => Math.abs(x - 1) + Math.abs(x - 2),
      (x) => Math.min(Math.abs(x - 1), Math.abs(x - 2)),
      (x) => Math.max(0, (x - 1) * (x - 2)),
      (x) => Math.max(1 - x, 0, x - 2),
      (x) => Math.floor(Math.abs(x - 1.5)),
    ];
    const seg = Array.from({ length: 1001 }, (_, k) => 1 + k / 1000);
    const p4 = trueOptions(
      p4Maps.map(
        (f) =>
          seg.every((x) => Math.abs(f(x) - f(1)) < 1e-12) && sampledContinuous(f, 0, 3, [0.5, 1, 1.5, 2, 2.5]),
      ),
    );

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
