// 独立验算 math.probability.inequalities 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1、3、4 题：先照题面求出最小（最大）的保证值（第 1 题、第 3 题（2）直接在极端分布上求最坏情形），再用取得到界的离散分布核对「再小就保证不了」，
// 并核对常见的错答案在默认容差下判错。第 2 题：五个说法在一组检验分布上逐条找反例。
// 单独运行：npx tsx tools/verify/math.probability.inequalities.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 离散分布：取值和概率。 */
type Dist = { x: number[]; p: number[] };
const mean = (d: Dist): number => d.x.reduce((s, x, i) => s + x * d.p[i], 0);
const variance = (d: Dist): number => {
  const m = mean(d);
  return d.x.reduce((s, x, i) => s + (x - m) ** 2 * d.p[i], 0);
};
const prob = (d: Dist, ev: (x: number) => boolean): number => d.x.reduce((s, x, i) => s + (ev(x) ? d.p[i] : 0), 0);

/** 可复现的伪随机数（mulberry32）。 */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** 随机的离散分布：k 个取值落在 [lo, hi]，概率随机。 */
function randomDist(r: () => number, k: number, lo: number, hi: number): Dist {
  const x: number[] = [];
  const w: number[] = [];
  for (let i = 0; i < k; i++) {
    x.push(lo + (hi - lo) * r());
    w.push(r() ** 3 + 1e-6);
  }
  const s = w.reduce((a, b) => a + b, 0);
  return { x, p: w.map((v) => v / s) };
}
/** 把分布仿射地挪成期望 m（只平移）。 */
const shiftTo = (d: Dist, m: number): Dist => {
  const c = m - mean(d);
  return { x: d.x.map((v) => v + c), p: d.p };
};
/** 不取负值的分布按比例缩放成期望 m。 */
const scaleTo = (d: Dist, m: number): Dist => {
  const c = m / mean(d);
  return { x: d.x.map((v) => v * c), p: d.p };
};
/** 把分布仿射地变成期望 m、标准差 s。 */
const standardizeTo = (d: Dist, m: number, s: number): Dist => {
  const m0 = mean(d);
  const s0 = Math.sqrt(variance(d));
  return { x: d.x.map((v) => m + ((v - m0) / s0) * s), p: d.p };
};

export const verification: Verification = {
  lesson: 'math.probability.inequalities',
  notes: {
    p1: '5 天各一个不取负值的 X_i，期望都是 3，各天之间的关系不知道；事故是至少一天 X_i ≥ c。在约 2 万个随机的联合离散分布（同一个样本空间上 2 到 8 个样本点，每点一组 5 个非负值，逐个坐标缩放成期望 3）上找事故概率的最大值，核对从不超过 15/c；再用「以 15/c′ 的概率等可能挑一天取 c′、其余都取 0」的构造（每天期望 3，五个卡顿事件互不相交）取到 15/c′，所以 sup 就是 min(1, 15/c)；在 c 的 0.01 网格上找使它 ≤ 0.05 的最小 c；c=299、299.5 时构造的事故概率超过 5%，c=300 时恰好 5%；只算一天的 60、按各天互不影响算的 1−0.95^(1/5) 对应的约 293.94 判错',
    p2: '每个选项在约 2 万个随机离散分布（2 到 6 个取值）和手挑的极端分布（取 0 与 4、取 μ±0.1、两点和三点分布）上逐条找反例；B 直接比两边的切比雪夫上界',
    p3: '（1）只凭切比雪夫：P(X>T) ≤ P(|X−48|≥T−48) ≤ 36/(T−48)²，要 ≤ 0.04，在 T 的 0.01 网格上找最小的（实数下确界正好是整数 78），并核对 T=77 时界超过 4%；单边的坎泰利界（第 6 题）给 77.39，只凭切比雪夫时 77.39 判错。（2）违约是 |Y|>h：用 ±h′、0 三点分布（方差 0.36）对 h<h′ 求 P(|Y|>h) 的 sup，网格上找使 sup ≤ 0.04 的最小 h，和切比雪夫的 0.36/h² 对一遍（相同，所以 3 连用全部信息也压不低）；两侧各分 2% 得的 4.24、把「前后 h」读成窗口总宽得的 6 判错',
    p4: '(5,18) ⊇ (5,15)，P(5<X<18) ≥ 1 − P(|X−10|≥5) ≥ 1 − 9/25；另试两侧分开用（9/25 + 9/64）取较好的；用 10、10±5 的三点分布核对 P(5<X<15) 取得到 0.64；0.859（误用 ε=8）、1−9/25−9/64 会判错',
  },
  compute() {
    // ---- p1 ----
    // 题面：5 天，X_i ≥ 0，E(X_i) = 3，各天之间的关系不知道；事故是至少一天 X_i ≥ c。
    // 联合分布：同一个样本空间上的有限个样本点，每点给出 5 天的访问量。
    type Joint = { w: number[]; v: number[][] }; // 概率、每点的 5 个值
    const accident = (J: Joint, c: number): number => J.w.reduce((s, w, k) => s + (J.v[k].some((x) => x >= c) ? w : 0), 0);
    const dayMean = (J: Joint, i: number): number => J.w.reduce((s, w, k) => s + w * J.v[k][i], 0);
    // 构造：以 15/c′ 的概率等可能挑一天取 c′，其余天、其余情形都取 0。
    const spike = (cp: number): Joint => {
      const w: number[] = [];
      const v: number[][] = [];
      for (let i = 0; i < 5; i++) {
        w.push(3 / cp);
        v.push([0, 0, 0, 0, 0].map((_, j) => (j === i ? cp : 0)));
      }
      w.push(1 - 15 / cp);
      v.push([0, 0, 0, 0, 0]);
      return { w, v };
    };
    {
      // 随机的联合分布从不超过 15/c（不靠讲解的式子，直接试）
      const r1 = rng(5300);
      for (let t = 0; t < 20000; t++) {
        const K = 2 + (t % 7);
        const w = Array.from({ length: K }, () => r1() ** 3 + 1e-6);
        const sw = w.reduce((a, b) => a + b, 0);
        const J: Joint = { w: w.map((x) => x / sw), v: Array.from({ length: K }, () => Array.from({ length: 5 }, () => (r1() < 0.6 ? 0 : 400 * r1() ** 2))) };
        for (let i = 0; i < 5; i++) {
          const m = dayMean(J, i);
          if (m < 1e-9) J.v.forEach((row) => (row[i] = 3));
          else J.v.forEach((row) => (row[i] *= 3 / m));
        }
        for (const c of [20, 60, 150, 299, 300, 400]) if (accident(J, c) > 15 / c + 1e-12) throw new Error(`p1：c=${c} 时找到超过 15/c 的联合分布`);
      }
    }
    let p1 = NaN;
    for (let k = 1500; k <= 100000; k++) {
      const c = k / 100;
      const J = spike(c);
      for (let i = 0; i < 5; i++) if (Math.abs(dayMean(J, i) - 3) > 1e-9) throw new Error('p1：构造的期望不是 3');
      // 构造取到 15/c，随机试验说明不会更大，所以最坏情形就是 15/c
      if (accident(J, c) <= 0.05 + 1e-12) {
        p1 = c;
        break;
      }
    }
    {
      for (const c of [299, 299.5]) if (!(accident(spike(c), c) > 0.05)) throw new Error(`p1：c=${c} 的反例不成立`);
      if (Math.abs(accident(spike(300), 300) - 0.05) > 1e-12) throw new Error('p1：c=300 不是恰好 5%');
      // 常见的错答案：只管一天的 60；按各天互不影响算的 3/(1−0.95^(1/5)) ≈ 293.94
      for (const wrong of [60, 3 / (1 - 0.95 ** 0.2)]) if (Math.abs(wrong - p1) < 0.5) throw new Error(`p1：错答案 ${wrong} 离标准答案太近`);
    }

    // ---- p2 ----
    const r = rng(20261221);
    const truth = [true, true, true, true, true];
    const nonneg: Dist[] = [];
    const general: Dist[] = [];
    for (let i = 0; i < 20000; i++) {
      const k = 2 + (i % 5);
      nonneg.push(scaleTo(randomDist(r, k, 0, 20), 2));
      general.push(randomDist(r, k, -10, 10));
    }
    // 手挑的极端分布
    nonneg.push({ x: [0, 4], p: [0.5, 0.5] }, { x: [0, 8], p: [0.75, 0.25] }, { x: [0, 2.0001], p: [1e-4 / 2.0001, 1 - 1e-4 / 2.0001] });
    general.push({ x: [-0.1, 0.1], p: [0.5, 0.5] }, { x: [-1, 0, 1], p: [0.1, 0.8, 0.1] }, { x: [3, 3], p: [0.5, 0.5] });
    // A：X ≥ 0、E = 2 时，对每个 a > 0，P(X > a) ≤ 2/a
    const as = [0.01, 0.5, 1, 2, 3, 4, 5, 7.9, 8, 10, 15, 30];
    for (const d of nonneg) for (const a of as) if (prob(d, (x) => x > a) > 2 / a + 1e-12) truth[0] = false;
    for (const d of nonneg) for (const a of d.x) if (a > 0 && prob(d, (x) => x > a) > 2 / a + 1e-12) truth[0] = false;
    // B：Y = 2X + 1 时 Var(Y)/(2ε)² 是否等于 4·Var(X)/ε²（对一切 X、ε）
    for (const d of general) {
      if (variance(d) < 1e-9) continue; // 方差为 0 时两边都是 0，「4 倍」碰巧成立；不是一定成立
      const y: Dist = { x: d.x.map((v) => 2 * v + 1), p: d.p };
      for (const eps of [0.3, 1, 2.5]) {
        const bY = variance(y) / (2 * eps) ** 2;
        const bX = variance(d) / eps ** 2;
        if (Math.abs(bY - 4 * bX) > 1e-9 * Math.max(1, bX)) truth[1] = false;
      }
    }
    // C：σ > 0 时 P(μ−1.5σ < X < μ+1.5σ) ≥ 5/9
    for (const d of general) {
      const s = Math.sqrt(variance(d));
      if (s < 1e-9) continue;
      const m = mean(d);
      if (prob(d, (x) => x > m - 1.5 * s && x < m + 1.5 * s) < 5 / 9 - 1e-12) truth[2] = false;
    }
    {
      // C 的界取得到：三点分布 μ、μ±1.5σ，两端各 2/9（端点不在开区间里）
      const d: Dist = { x: [-1.5, 0, 1.5], p: [2 / 9, 5 / 9, 2 / 9] };
      const s = Math.sqrt(variance(d));
      if (Math.abs(s - 1) > 1e-12) throw new Error('p2 C：三点分布的标准差不是 1');
      if (Math.abs(prob(d, (x) => x > -1.5 * s && x < 1.5 * s) - 5 / 9) > 1e-12) throw new Error('p2 C：取等的例子不对');
    }
    // D：方差 0.01 时 P(|X−μ| ≥ 0.05) ≤ 0.2
    for (const d of general) {
      if (variance(d) < 1e-9) continue;
      const dd = standardizeTo(d, 0, 0.1);
      const m = mean(dd);
      if (prob(dd, (x) => Math.abs(x - m) >= 0.05 - 1e-12) > 0.2 + 1e-12) truth[3] = false;
    }
    // E：X ≥ 0、E = 2 时 P(4 ≤ X < 8) ≤ 1/4
    for (const d of nonneg) if (prob(d, (x) => x >= 4 && x < 8) > 0.25 + 1e-12) truth[4] = false;
    const chosen = truth.map((v, i) => (v ? i + 1 : 0)).filter((v) => v > 0);
    // 两组随机分布的期望要真是 2、平移不影响
    if (Math.abs(mean(nonneg[0]) - 2) > 1e-12 || Math.abs(mean(shiftTo(general[0], 2)) - 2) > 1e-12) throw new Error('p2：检验分布没调好');

    // ---- p3 ----
    // （1）只凭切比雪夫：{X > T} ⊆ {|X−48| ≥ T−48}，界 36/(T−48)²。在 T 的 0.01 网格上找最小的。
    let p3T = NaN;
    for (let k = 4801; k <= 100000; k++) {
      const T = k / 100;
      if (36 / (T - 48) ** 2 <= 0.04 + 1e-12) {
        p3T = T;
        break;
      }
    }
    {
      if (!(36 / (77 - 48) ** 2 > 0.04)) throw new Error('p3（1）：T=77 时切比雪夫已经够了');
      // 坎泰利（单边，第 6 题）给 48 + 6√24 ≈ 77.39；只凭切比雪夫时这个数是错答案
      const cantelli = 48 + 6 * Math.sqrt(24);
      if (!(cantelli > 77 && cantelli < 78) || cantelli === p3T) throw new Error('p3（1）：单边界的位置不对');
    }
    // （2）Y 期望 0、方差 0.36，违约是 |Y| > h。不套切比雪夫：在对称三点分布 −h′、0、h′（h′ > h，两端各 0.18/h′²）
    // 上求 sup P(|Y| > h)，要 ≤ 0.04，在 h 的 0.01 网格上找最小的。
    const worstP3 = (h: number): number => {
      let best = 0;
      for (let j = 1; j <= 2000; j++) {
        const hp = h + 1e-6 * j; // h′ 从右边逼近 h
        const q = 0.18 / hp ** 2;
        if (2 * q > 1) continue;
        const d: Dist = { x: [-hp, 0, hp], p: [q, 1 - 2 * q, q] };
        if (Math.abs(variance(d) - 0.36) > 1e-9) throw new Error('p3（2）：三点分布的方差不对');
        best = Math.max(best, prob(d, (y) => Math.abs(y) > h));
      }
      return best;
    };
    let p3h = NaN;
    for (let k = 61; k <= 2000; k++) {
      const h = k / 100;
      // sup 从上面逼近 0.36/h²，取不到；判据是「sup ≤ 0.04」，所以用极限值 0.36/h² 判断，三点分布只用来核对它确实逼得到
      const sup = worstP3(h);
      if (!(sup <= 0.36 / h ** 2 + 1e-12 && sup > 0.36 / h ** 2 - 1e-4)) throw new Error(`p3（2）：h=${h} 的最坏情形和 0.36/h² 不一致`);
      if (0.36 / h ** 2 <= 0.04 + 1e-12) {
        p3h = h;
        break;
      }
    }
    {
      // h 略小于 3 时，三点分布的违约概率超过 4%：3 连用全部信息也压不低
      if (!(worstP3(2.99) > 0.04)) throw new Error('p3（2）：h=2.99 时竟能保证');
      // 常见的错答案：两侧各 2%（0.36/h² ≤ 0.02，约 4.24）、把「前后 h」读成窗口总宽（6）
      for (const wrong of [Math.sqrt(0.36 / 0.02), 6]) if (wrong === p3h) throw new Error(`p3（2）：错答案 ${wrong} 会判对`);
    }

    // ---- p4 ----
    // 只用切比雪夫的下界：外面的事件 {X≤5} ∪ {X≥18} 用一次切比雪夫盖住，ε 最大取到 5；
    // 或两侧分开：{X≤5} ⊆ {|X−10|≥5}，{X≥18} ⊆ {|X−10|≥8}，相加 9/25 + 9/64。取较好的。
    const once = 1 - 9 / 25;
    const twice = 1 - 9 / 25 - 9 / 64;
    const p4 = Math.max(once, twice);
    {
      // 0.64 这个界对「只用切比雪夫」是最好的；同时核对：三点分布 10、10±t 可以让 P(5<X<15) 正好是 0.64
      const t = 5;
      const q = 9 / (2 * t * t); // 两端各 q，方差 2qt² = 9
      const d: Dist = { x: [10 - t, 10, 10 + t], p: [q, 1 - 2 * q, q] };
      if (Math.abs(variance(d) - 9) > 1e-12) throw new Error('p4：三点分布的方差不对');
      if (Math.abs(prob(d, (x) => x > 5 && x < 15) - once) > 1e-12) throw new Error('p4：0.64 取不到');
      // 常见的错答案
      for (const wrong of [1 - 9 / 64, twice, 1 - 9 / 13 ** 2]) {
        if (Math.abs(wrong - p4) <= Math.max(1e-9, 1e-3 * p4)) throw new Error(`p4：错答案 ${wrong} 会判对`);
      }
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3T, p3h] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
