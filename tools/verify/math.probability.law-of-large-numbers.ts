// 独立验算 math.probability.law-of-large-numbers 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1、3、4 题：由分布本身（取值和概率）算期望、方差，再照题面用切比雪夫不等式；核对常见的错答案在判题规则下判错。
// 第 2 题：五个说法在一组检验例子上逐条判（精确的卷积算 P(|X̄_n−μ|≥ε)，手挑的反例）。
// 单独运行：npx tsx tools/verify/math.probability.law-of-large-numbers.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 离散分布：取值和概率。 */
type Dist = { x: number[]; p: number[] };
const mean = (d: Dist): number => d.x.reduce((s, x, i) => s + x * d.p[i], 0);
const variance = (d: Dist): number => {
  const m = mean(d);
  return d.x.reduce((s, x, i) => s + (x - m) ** 2 * d.p[i], 0);
};

/** 取整数值的分布：下标 k 的概率是 P(X = k + off)。 */
type IntDist = { off: number; p: number[] };
function convolve(a: IntDist, b: IntDist): IntDist {
  const p = new Array(a.p.length + b.p.length - 1).fill(0);
  for (let i = 0; i < a.p.length; i++) for (let j = 0; j < b.p.length; j++) p[i + j] += a.p[i] * b.p[j];
  return { off: a.off + b.off, p };
}
/** 相互独立、同分布（取整数值）的 n 个之和的分布。 */
function sumDist(d: IntDist, n: number): IntDist {
  let s: IntDist = { off: 0, p: [1] };
  for (let i = 0; i < n; i++) s = convolve(s, d);
  return s;
}
/** P(|S_n/n − μ| ≥ ε)，留一点浮点余量（≥ 判成 ≥ −1e-12）。 */
function devProb(d: IntDist, n: number, mu: number, eps: number, scale = 1): number {
  const s = sumDist(d, n);
  let q = 0;
  s.p.forEach((pk, k) => {
    const xbar = (scale * (k + s.off)) / n;
    if (Math.abs(xbar - mu) >= eps - 1e-12) q += pk;
  });
  return q;
}

const judgedRight = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.probability.law-of-large-numbers',
  notes: {
    p1: 'Var(X̄)=9/100；切比雪夫 P(|X̄−μ|≥0.4) ≤ 0.09/0.16，所以 P(|X̄−μ|<0.4) ≥ 1−0.5625；把上界 0.5625 当答案、把 ε 当 0.4² 以外的数（如忘掉 /100 得负数）判错',
    p2: 'A：Var(X̄_4n)=σ²/(4n)，标准差是一半，取 Bernoulli(1/2) 核对；B：Bernoulli(1/2) 独立同分布、ε=1/6 时精确卷积得 n=2 是 1/2、n=3 是 1，变大，所以不一定；C：|2X̄+1−(2μ+1)|≥ε ⇔ |X̄−μ|≥ε/2，在 Bernoulli(0.3)、轮盘 ±1、三点分布上精确算到 n=400 都趋于 0；D：X_i 全等于 X_1（Bernoulli(1/2)）时偏离 1/4 的概率恒为 1；E：偶数号的仍两两不相关、期望方差相同，在一组两两独立但不相互独立的 ±1 变量（X_3=X_1X_2 一类）上算协方差矩阵核对平均数方差是 σ²/m',
    p3: '由分布 {35: 1/37, −1: 36/37} 算 μ=−1/37、σ²=46656/1369；没亏钱 ⊆ {|X̄−μ|≥1/37}，界 46656/n ≤ 0.05 的最小整数 n；把 E(X²) 当方差得的 933140、用 ε=1/37 的平方根或忘掉平方的数都和答案不同（exact 判题）',
    p4: '平均值减真值 = 0.2 + ē；{|0.2+ē|≥0.3} = {ē≥0.1}∪{ē≤−0.5} ⊆ {|ē|≥0.1}，Var(ē)=0.25/250，界 0.001/0.01；在一个取有限个值（0.01 的格点）的误差分布上精确卷积 n=250 太大，改用 n=250 时的切比雪夫界与 n 较小时的精确概率核对界成立；忽略系统误差的 0.0111、ε 取 0.5 的 0.004、忘了除以 n 的 25 都判错',
  },
  compute() {
    // ---- p1 ----
    const varBar1 = 9 / 100;
    const bound1 = varBar1 / 0.4 ** 2; // 0.5625
    const p1 = 1 - bound1;
    if (judgedRight(bound1, p1)) throw new Error('p1：上界和下界分不开');

    // ---- p2 ----
    const bern = (p: number): IntDist => ({ off: 0, p: [1 - p, p] });
    const chosen: number[] = [];
    // A：标准差之比
    {
      const s2 = variance({ x: [0, 1], p: [0.5, 0.5] });
      const ratio = Math.sqrt(s2 / (4 * 5)) / Math.sqrt(s2 / 5);
      if (Math.abs(ratio - 0.25) < 1e-9) chosen.push(1);
      if (Math.abs(ratio - 0.5) > 1e-12) throw new Error('p2 A：比例不是 1/2');
    }
    // B：精确概率是否随 n 不增；找反例
    {
      const d = bern(0.5);
      const q2 = devProb(d, 2, 0.5, 1 / 6);
      const q3 = devProb(d, 3, 0.5, 1 / 6);
      if (!(Math.abs(q2 - 0.5) < 1e-12 && Math.abs(q3 - 1) < 1e-12)) throw new Error(`p2 B：反例的数不对 ${q2} ${q3}`);
      // 不增才选；有反例就不选
      if (!(q3 > q2)) chosen.push(2);
    }
    // C：2X̄+1 依概率收敛到 2μ+1：在几个分布上 n=400 时偏离概率很小，且随 n 大体变小
    {
      const cases: { d: IntDist; scale: number; mu: number }[] = [
        { d: bern(0.3), scale: 1, mu: 0.3 },
        { d: { off: -1, p: [19 / 37, 0, 18 / 37] }, scale: 1, mu: -1 / 37 },
        { d: { off: 0, p: [0.2, 0.5, 0.3] }, scale: 1, mu: 1.1 },
      ];
      let ok = true;
      for (const c of cases) {
        const eps = 0.2; // 对 2X̄+1 的 ε
        const q = devProb(c.d, 400, c.mu, eps / 2, c.scale);
        // 切比雪夫给的上界
        const vals: number[] = c.d.p.map((_, k) => c.scale * (k + c.d.off));
        const s2 = variance({ x: vals, p: c.d.p });
        if (q > (4 * s2) / (400 * eps * eps) + 1e-12) ok = false;
        if (q > 0.12) ok = false;
      }
      if (ok) chosen.push(3);
    }
    // D：去掉不相关：X_i 都等于 X_1
    {
      // X̄_n = X_1，|X_1 − 1/2| = 1/2 ≥ 1/4，概率恒为 1
      const q = [1, 10, 1000].map(() => 1);
      if (q.every((v) => v < 0.5)) chosen.push(4);
    }
    // E：偶数号：两两不相关、相互不独立的例子上核对方差
    {
      // 样本空间：(a, b, c) ∈ {±1}³ 等可能；造 7 个 ±1 变量：a, b, c, ab, ac, bc, abc。两两不相关（不同的乘积的乘积不是常数），期望 0，方差 1。
      const pts: number[][] = [];
      for (const a of [-1, 1]) for (const b of [-1, 1]) for (const c of [-1, 1]) pts.push([a, b, c, a * b, a * c, b * c, a * b * c]);
      const E = (f: (v: number[]) => number): number => pts.reduce((s, v) => s + f(v), 0) / pts.length;
      for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
        const cov = E((v) => v[i] * v[j]) - E((v) => v[i]) * E((v) => v[j]);
        if (Math.abs(cov - (i === j ? 1 : 0)) > 1e-12) throw new Error('p2 E：例子不是两两不相关');
      }
      // 偶数号（第 2、4、6 个）的平均数，方差应为 1/3
      const idx = [1, 3, 5];
      const m = idx.length;
      const vbar = E((v) => (idx.reduce((s, i) => s + v[i], 0) / m) ** 2);
      // 相互独立吗？a、b、ab 两两独立但不相互独立：P(a=b=ab=1)=1/4 ≠ 1/8
      const pAll = E((v) => (v[0] === 1 && v[1] === 1 && v[3] === 1 ? 1 : 0));
      if (Math.abs(pAll - 0.25) > 1e-12) throw new Error('p2 E：例子是相互独立的');
      if (Math.abs(vbar - 1 / m) < 1e-12) chosen.push(5);
    }

    // ---- p3 ----
    const single: Dist = { x: [35, -1], p: [1 / 37, 36 / 37] };
    const mu3 = mean(single);
    const s3 = variance(single);
    if (Math.abs(mu3 + 1 / 37) > 1e-15) throw new Error('p3：期望不对');
    if (Math.abs(s3 - 46656 / 1369) > 1e-12) throw new Error('p3：方差不对');
    const eps3 = 0 - mu3; // 没亏钱：X̄ ≥ 0
    let n3 = 1;
    // 精确整数运算：界 = 46656/n（σ²/ε² = 46656/1369 × 1369）
    const K = Math.round(s3 / eps3 ** 2);
    if (Math.abs(s3 / eps3 ** 2 - K) > 1e-6) throw new Error('p3：σ²/ε² 不是整数');
    n3 = Math.ceil(K / 0.05 - 1e-9);
    if (!(K / n3 <= 0.05 && K / (n3 - 1) > 0.05)) throw new Error('p3：最小 n 不对');
    {
      const EX2 = 35 * 35 * (1 / 37) + 1 * (36 / 37);
      const wrong = Math.ceil(EX2 / eps3 ** 2 / 0.05 - 1e-9); // 把 E(X²) 当方差
      if (wrong === n3) throw new Error('p3：错答案相同');
    }

    // ---- p4 ----
    const sd = 0.5;
    const n4 = 250;
    const varBar4 = (sd * sd) / n4;
    // 事件 {|0.2 + ē| ≥ 0.3} ⊆ {|ē| ≥ 0.1}
    const p4 = varBar4 / 0.1 ** 2;
    {
      // 核对包含关系：在 ē 的格点上逐个查
      for (let k = -2000; k <= 2000; k++) {
        const e = k / 1000;
        if (Math.abs(0.2 + e) >= 0.3 - 1e-12 && !(Math.abs(e) >= 0.1 - 1e-12)) throw new Error('p4：包含关系不成立');
      }
      // 在一个取有限个值的误差分布上（±0.5 各一半，0.01 的格点上），小 n 时精确概率不超过切比雪夫界
      const d: IntDist = { off: -50, p: new Array(101).fill(0) };
      d.p[0] = 0.5;
      d.p[100] = 0.5; // 取 −0.50、+0.50（以 0.01 为单位）
      for (const n of [10, 25, 50]) {
        const s = sumDist(d, n);
        let q = 0;
        s.p.forEach((pk, k) => {
          const ebar = (0.01 * (k + s.off)) / n;
          if (Math.abs(0.2 + ebar) >= 0.3 - 1e-12) q += pk;
        });
        if (q > (sd * sd) / n / 0.01 + 1e-12) throw new Error('p4：切比雪夫界不成立？');
      }
      for (const wrong of [varBar4 / 0.09, varBar4 / 0.25, (sd * sd) / 0.01, (sd * sd) / n4 / 0.3]) {
        if (judgedRight(wrong, p4)) throw new Error(`p4：错答案 ${wrong} 会判对`);
      }
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: n3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
