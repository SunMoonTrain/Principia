// 独立验算 math.probability.functions-of-random-variables 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套讲解定理 1 的式子：密度一律由分布函数 F_Y(y)=P(g(X)≤y) 数值求导得到，再用模拟或精确的分布函数核对。
// 单独运行：npx tsx tools/verify/math.probability.functions-of-random-variables.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 可复现的伪随机数（mulberry32），取值在 [0,1)。 */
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
/** 中心差分求导。 */
const deriv = (F: (y: number) => number, y: number, h = 1e-5): number => (F(y + h) - F(y - h)) / (2 * h);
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
function closeTo(name: string, a: number, b: number, tol: number): void {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两条路对不上，${a} 和 ${b}`);
}
/** 判题规则：|x−a| ≤ max(abs, rel·|a|)。 */
const judged = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.probability.functions-of-random-variables',
  notes: {
    p1: '题面要的是「密度乘区间长度」的估计：取一个在 30 处连续、值为 0.09 的具体密度（以 30 为中心的三角形密度），F_Y(y)=F_X((y−32)/1.8) 在 86 处数值求导，乘区间长 1 华氏度；另一条路：85.5–86.5 华氏度换回摄氏度的区间，用梯形密度（在 [28,32] 上平的）精确算概率；两条路对上，并查原样照抄的 0.09 判错',
    p2: '五个随机变量各取精确的分布函数（由 P(g(U)≤y) 解不等式得出），在值域的 200 个格点上看是否等于线性函数；另用 20 万个模拟样本比经验分布和值域两端的连线，最大偏差 > 0.02 算不均匀',
    p3: '（1）按面积分（S>2.5π 为大号）和按半径分（R>1.5 为大号）不一致的比例：由 R 的分布函数直接算，并用 100 万个样本逐个比两种分法；（2）F_S(s)=√(s/π)−1 在 3π 处数值求导，模拟样本在 3π±0.01π 里的频率核对；两分量照三位小数四舍五入后代判题规则试',
    p4: '（1）解 F(θ)=0.25，二分得 θ（度）；（2）错法的 P(πU≤30°)=1/6 比正确的 F(30°)，并用 100 万个三维标准正态方向（归一化）模拟正确值；第二分量取两位小数后代判题规则试',
  },
  compute() {
    // ---- p1 ----
    // 三角形密度：中心 30、高 0.09、半宽 1/0.09
    const w = 1 / 0.09;
    const FxTri = (x: number): number => {
      if (x <= 30 - w) return 0;
      if (x >= 30 + w) return 1;
      if (x <= 30) return 0.5 * (x - (30 - w)) ** 2 * (0.09 / w);
      return 1 - 0.5 * (30 + w - x) ** 2 * (0.09 / w);
    };
    // 估计 = Y 在 86 处的密度 × 区间长 1 华氏度
    const p1 = deriv((y) => FxTri((y - 32) / 1.8), 86) * (86.5 - 85.5);
    // 梯形密度：在 [28,32] 上为 0.09，两侧线性降到 0（两侧宽 a 使总面积为 1）
    const a = (1 - 0.09 * 4) / 0.09; // 两个三角形合起来面积 0.09·a
    const fTrap = (x: number): number =>
      x >= 28 && x <= 32 ? 0.09 : x > 32 && x < 32 + a ? 0.09 * (1 - (x - 32) / a) : x < 28 && x > 28 - a ? 0.09 * (1 - (28 - x) / a) : 0;
    let mass = 0;
    const n1 = 200_000;
    const lo1 = 28 - a;
    const hi1 = 32 + a;
    for (let i = 0; i < n1; i++) mass += fTrap(lo1 + ((i + 0.5) * (hi1 - lo1)) / n1) * ((hi1 - lo1) / n1);
    closeTo('p1 梯形密度总面积', mass, 1, 1e-6);
    // 梯形在 [28,32] 一段上的分布函数：左边三角形的面积 0.09·a/2，再加 0.09·(x−28)
    const FxTrap = (x: number): number => (0.09 * a) / 2 + 0.09 * (x - 28);
    // 另一条路：85.5–86.5 华氏度换回摄氏度，落在梯形的平段里，概率精确等于 0.09 × 摄氏度的区间长
    const c1 = (85.5 - 32) / 1.8;
    const c2 = (86.5 - 32) / 1.8;
    if (!(c1 > 28 && c2 < 32)) throw new Error('p1：换回的摄氏度区间不在梯形的平段里');
    closeTo('p1 两条路', p1, FxTrap(c2) - FxTrap(c1), 1e-6);
    // 原样照抄 0.09（当作每华氏度）要判错
    if (judged(0.09, p1)) throw new Error('p1：照抄的 0.09 被判对');

    // ---- p2 ----
    // 各分布函数（y 在值域内）：
    const cdfs: { F: (y: number) => number; lo: number; hi: number; g: (u: number) => number }[] = [
      // A |2U−1|：P(|2U−1|≤y) = P((1−y)/2 ≤ U ≤ (1+y)/2) = y
      { F: (y) => y, lo: 0, hi: 1, g: (u) => Math.abs(2 * u - 1) },
      // B 1/(1+U)：≤y ⇔ U ≥ 1/y − 1
      { F: (y) => 1 - (1 / y - 1), lo: 0.5, hi: 1, g: (u) => 1 / (1 + u) },
      // C 3U 的小数部分：≤y ⇔ U ∈ ∪_k [k/3, (k+y)/3]
      { F: (y) => 3 * (y / 3), lo: 0, hi: 1, g: (u) => 3 * u - Math.floor(3 * u) },
      // D 4U(1−U)：≤y ⇔ |U−1/2| ≥ √(1−y)/2
      { F: (y) => 1 - Math.sqrt(1 - y), lo: 0, hi: 1, g: (u) => 4 * u * (1 - u) },
      // E U+U²：≤y ⇔ U ≤ (−1+√(1+4y))/2
      { F: (y) => (-1 + Math.sqrt(1 + 4 * y)) / 2, lo: 0, hi: 2, g: (u) => u + u * u },
    ];
    const r2 = rng(20261221);
    const N2 = 200_000;
    const chosen: number[] = [];
    cdfs.forEach((c, i) => {
      // 精确分布函数是否线性：和端点连线比
      let maxDev = 0;
      for (let k = 1; k < 200; k++) {
        const y = c.lo + ((c.hi - c.lo) * k) / 200;
        const lin = (y - c.lo) / (c.hi - c.lo);
        maxDev = Math.max(maxDev, Math.abs(c.F(y) - lin));
      }
      // 模拟：经验分布函数和同一条连线比
      const xs: number[] = [];
      for (let k = 0; k < N2; k++) xs.push(c.g(r2()));
      xs.sort((p, q) => p - q);
      let simDev = 0;
      for (let k = 1; k < 50; k++) {
        const y = c.lo + ((c.hi - c.lo) * k) / 50;
        let L = 0;
        let R = xs.length;
        while (L < R) {
          const M = (L + R) >> 1;
          if (xs[M] <= y) L = M + 1;
          else R = M;
        }
        simDev = Math.max(simDev, Math.abs(L / N2 - (y - c.lo) / (c.hi - c.lo)));
        // 精确分布函数和模拟对得上
        if (Math.abs(L / N2 - c.F(y)) > 0.01) throw new Error(`p2 选项 ${i + 1}：精确分布函数和模拟对不上`);
      }
      const uniform = maxDev < 1e-9;
      if (uniform !== simDev < 0.02) throw new Error(`p2 选项 ${i + 1}：精确和模拟的判断不一致`);
      if (uniform) chosen.push(i + 1);
    });

    // ---- p3 ----
    const FS = (s: number): number => Math.min(1, Math.max(0, Math.sqrt(s / Math.PI) - 1));
    const FR = (r: number): number => Math.min(1, Math.max(0, r - 1));
    // 按面积是小号（S ≤ 2.5π）、按半径却是大号（R > 1.5）的比例；反过来的情形（S > 2.5π 而 R ≤ 1.5）是空的
    const rCut = bisect((r) => Math.PI * r * r - 2.5 * Math.PI, 1, 2);
    if (!(rCut > 1.5)) throw new Error('p3（1）：面积分界对应的半径不在 1.5 右边');
    const p3a = FR(rCut) - FR(1.5);
    const p3b = deriv(FS, 3 * Math.PI);
    {
      const r = rng(3);
      const N = 1_000_000;
      let wrong = 0;
      let near = 0;
      for (let k = 0; k < N; k++) {
        const R = 1 + r();
        const S = Math.PI * R * R;
        if (S > 2.5 * Math.PI !== R > 1.5) wrong++;
        if (Math.abs(S - 3 * Math.PI) < 0.01 * Math.PI) near++;
      }
      closeTo('p3（1）模拟', wrong / N, p3a, 0.002);
      closeTo('p3（2）模拟', near / N / (0.02 * Math.PI), p3b, 0.002);
    }
    // 照题面三位小数填：0.092 与精确值差 1.1e-4，默认相对容差 1e-3 下会判错，要 abs ≥ 0.0005
    const p3bRounded = Math.round(p3b * 1000) / 1000;
    if (judged(p3bRounded, p3b)) throw new Error('p3（2）：三位小数在默认容差下也判对了，与预期不符');
    // 常见错法：把面积当均匀分布（密度 1/(3π)≈0.106），或漏了链式法则里的 π（1/(2√3)≈0.289）
    for (const wrong of [1 / (3 * Math.PI), 1 / (2 * Math.sqrt(3))])
      if (judged(wrong, p3b, 0.0005)) throw new Error('p3（2）：常见错答在 abs 0.0005 下被判对');
    // （1）照三位小数填要判对（题面 abs 0.0006）；常见错答：以为两种分法一样 → 0，答成大号的比例 0.419 → 都判错
    const p3aRounded = Math.round(p3a * 1000) / 1000;
    if (!judged(p3aRounded, p3a, 0.0006)) throw new Error('p3（1）：三位小数在 abs 0.0006 下判错');
    for (const wrong of [0, 1 - FS(2.5 * Math.PI)])
      if (judged(wrong, p3a, 0.0006)) throw new Error('p3（1）：常见错答被判对');

    // ---- p4 ----
    const F4 = (th: number): number => (1 - Math.cos(th)) / 2;
    const th = bisect((t) => F4(t) - 0.25, 0, Math.PI);
    const p4a = (th * 180) / Math.PI;
    const correct30 = F4(Math.PI / 6);
    const wrong30 = 30 / 180;
    const p4b = wrong30 / correct30;
    {
      // 正确值的模拟：三维标准正态归一化后方向在球面上均匀（Box–Muller）
      const r = rng(44);
      const N = 1_000_000;
      let inCap = 0;
      const gauss = (): number => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
      for (let k = 0; k < N; k++) {
        const x = gauss();
        const y = gauss();
        const z = gauss();
        if (z / Math.hypot(x, y, z) >= Math.cos(Math.PI / 6)) inCap++;
      }
      closeTo('p4 正确值模拟', inCap / N, correct30, 0.001);
      // 逆变换造的 Θ 也落进去同样多
      const r2b = rng(45);
      let inv = 0;
      for (let k = 0; k < N; k++) if (Math.acos(1 - 2 * r2b()) <= Math.PI / 6) inv++;
      closeTo('p4 逆变换模拟', inv / N, correct30, 0.001);
    }
    // 照题面：第二个两位小数 2.49，第一个是整数 60
    if (!judged(Math.round(p4b * 100) / 100, p4b)) console.log('  注意：p4 第二个分量的两位小数在默认容差下判错');
    // 读反了（正确值是错法的几倍）≈0.40；用 1−U 造出的 120°：都和答案分得开
    if (judged(1 / p4b, p4b) || judged(120, p4a)) throw new Error('p4：错读会被判对');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: [p4a, p4b] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
