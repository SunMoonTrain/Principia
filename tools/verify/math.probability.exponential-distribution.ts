// 独立验算 math.probability.exponential-distribution 的 p1–p4（简单题、中等题）。复核时第 4 题题面改了，脚本跟着改。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 每道题走两条路：甲用 P(T>t)=e^{−λt} 的式子，乙对密度 λe^{−λt} 数值积分（或模拟），两条路对得上才交答案。
// 单独运行：npx tsx tools/verify/math.probability.exponential-distribution.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 复合辛普森公式。 */
function simpson(f: (x: number) => number, a: number, b: number, n = 20_000): number {
  if (n % 2) n++;
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}
/** 乙路：由密度数值积分得 P(T>t)。积到 t + 60/λ（余下的尾巴小于 e^{−60}）。 */
function survivalByIntegral(lam: number, t: number): number {
  const dens = (x: number): number => (x >= 0 ? lam * Math.exp(-lam * x) : 0);
  return simpson(dens, Math.max(t, 0), Math.max(t, 0) + 60 / lam, 40_000) + (t < 0 ? 1 - simpson(dens, 0, 60 / lam) : 0);
}
const survival = (lam: number, t: number): number => (t <= 0 ? 1 : Math.exp(-lam * t));
function closeTo(name: string, a: number, b: number, tol: number): void {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两条路对不上，${a} 和 ${b}`);
}
/** 二分：在 [lo, hi] 上解单调函数 g(x) = 0。 */
function bisect(g: (x: number) => number, lo: number, hi: number): number {
  const sLo = Math.sign(g(lo));
  for (let k = 0; k < 200; k++) {
    const m = (lo + hi) / 2;
    if (Math.sign(g(m)) === sLo) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
}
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

export const verification: Verification = {
  lesson: 'math.probability.exponential-distribution',
  notes: {
    p1: '10000 小时还亮着的占 80%：解 e^{−10000/μ}=0.8 得平均寿命 μ；乙路对未知的 μ 二分，用数值积分的 P(T>10000)',
    p2: '五个说法在 λ ∈ {0.1, 0.5, 1, 2, 7.3} 和 t 的一串格点上逐条核真假（不用讲解的结论）；B 另用 20 万个模拟样本比 2T 的分布',
    p3: '碘-131 半衰期 8 天：λ=ln2/8，原有原子里满 10 天到满 20 天之间衰变的比例 = P(10<T≤20)（分母是原有个数）；乙路数值积分',
    p4: 'Y=k 当且仅当 k−1<T≤k（k≥1），λ=ln2/2，求 E(Y)−E(T)；甲路 Σ k·P(Y=k) 到 k=400 减去 ∫t·λe^{−λt} 的数值积分，丙路逐年积分 E(⌈T⌉−T)，再用 100 万个模拟样本取 ⌈T⌉−T 的平均',
  },
  compute() {
    // ---- p1 ----
    const p1 = 10000 / Math.log(1 / 0.8);
    const p1b = bisect((mu) => survivalByIntegral(1 / mu, 10000) - 0.8, 1000, 1e6);
    closeTo('p1 甲、乙', p1, p1b, 1e-3 * p1);

    // ---- p2 ----
    const lams = [0.1, 0.5, 1, 2, 7.3];
    const ts: number[] = [];
    for (let i = 1; i <= 400; i++) ts.push(i / 40); // 0.025 到 10
    ts.push(1e-6, 1e-3, 50, 200);
    const truth: boolean[] = [true, true, true, true, true];
    for (const lam of lams) {
      const S = (t: number): number => survivalByIntegral(lam, t);
      // A：对每个 t>0，P(T≤t) < λt
      for (const t of ts) if (!(1 - survival(lam, t) < lam * t)) truth[0] = false;
      // 乙路粗查 A（数值积分的误差远小于 λt − P(T≤t) 的最小值时才可信，只查 λt ≥ 0.01 的格点）
      for (const t of ts) if (lam * t >= 0.01 && !(1 - S(t) < lam * t)) truth[0] = false;
      // B：2T 的生存函数 P(2T>t)=P(T>t/2) 是否等于参数 λ/2 的 e^{−λt/2}
      for (const t of ts) if (Math.abs(S(t / 2) - Math.exp(-(lam / 2) * t)) > 1e-9) truth[1] = false;
      // C：P(1<T≤2) 与 P(0<T≤1)
      if (Math.abs((S(1) - S(2)) - (S(0) - S(1))) < 1e-6) {
        /* 相等 */
      } else truth[2] = false;
      // D：P(T>3 | T>1) 与 P(T>4 | T>2)
      if (Math.abs(S(3) / S(1) - S(4) / S(2)) > 1e-9) truth[3] = false;
      // E：P(T > 2/λ) 是否等于 1/4
      if (Math.abs(S(2 / lam) - 0.25) > 1e-6) truth[4] = false;
    }
    {
      // B 的模拟：T 用逆变换 −ln(1−U)/λ 产生，比 2T 和参数 λ/2 的经验分布在几个点上的值
      const r = rng(20261215);
      const lam = 0.7;
      const N = 200_000;
      const xs: number[] = [];
      for (let i = 0; i < N; i++) xs.push(2 * (-Math.log(1 - r()) / lam));
      for (const t of [0.5, 1, 3, 6]) {
        const emp = xs.filter((x) => x > t).length / N;
        if (Math.abs(emp - Math.exp(-(lam / 2) * t)) > 0.01) throw new Error('p2 B：模拟和 e^{−λt/2} 对不上');
      }
    }
    const chosen = truth.map((v, i) => (v ? i + 1 : 0)).filter((v) => v > 0);

    // ---- p3 ----
    const lam3 = Math.LN2 / 8;
    const p3 = survival(lam3, 10) - survival(lam3, 20);
    closeTo('p3 甲、乙', p3, simpson((x) => lam3 * Math.exp(-lam3 * x), 10, 20, 2000), 1e-12);
    // 分母换成第 10 天还在的原子（常见的读错）会得到 1 − e^{−10λ}，和 p3 分得开
    if (Math.abs(1 - survival(lam3, 10) - p3) < 0.1) throw new Error('p3：两种分母分不开');

    // ---- p4 ----
    const lam4 = Math.LN2 / 2;
    // 复核时题面改了：问 E(Y) − E(T)，Y = ⌈T⌉。
    let eY = 0;
    for (let k = 1; k <= 400; k++) eY += k * (survival(lam4, k - 1) - survival(lam4, k));
    // E(T) 不用定理 1：对 t·λe^{−λt} 数值积分（积到 200 年，尾巴小于 e^{−69}）
    const eT = simpson((x) => x * lam4 * Math.exp(-lam4 * x), 0, 200, 200_000);
    const p4 = eY - eT;
    // 丙路：E(⌈T⌉ − T) 逐年积分，Σ_k ∫_{k−1}^{k} (k − x) λe^{−λx} dx
    let p4c = 0;
    for (let k = 1; k <= 400; k++) p4c += simpson((x) => (k - x) * lam4 * Math.exp(-lam4 * x), k - 1, k, 200);
    closeTo('p4 甲、丙', p4, p4c, 1e-9);
    {
      const r = rng(1215);
      const N = 1_000_000;
      let s = 0;
      for (let i = 0; i < N; i++) {
        const t = -Math.log(1 - r()) / lam4;
        s += (Math.ceil(t) || 1) - t; // t=0 的概率为 0，记作第 1 年
      }
      closeTo('p4 甲、模拟', p4, s / N, 0.003);
    }
    // 直觉的「正好半年」要判错：和答案之差超过默认容差
    if (Math.abs(p4 - 0.5) <= Math.max(5e-4, 1e-3 * p4)) throw new Error('p4：0.5 会被判对');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
