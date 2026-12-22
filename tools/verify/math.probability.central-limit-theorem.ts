// 独立验算 math.probability.central-limit-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// Φ 用复化辛普森公式自己积，和题面给的 Φ 值对一遍；四道题都另用精确的分布核对近似值，并把常见的错答案过一遍判题规则。
// 单独运行：npx tsx tools/verify/math.probability.central-limit-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const phi = (z: number): number => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
/** 标准正态分布的分布函数：从 0 积到 |x|，辛普森公式。 */
function Phi(x: number): number {
  const a = Math.abs(x);
  const m = 2000;
  const h = a / m;
  let s = phi(0) + phi(a);
  for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * phi(i * h);
  const half = (s * h) / 3;
  return x >= 0 ? 0.5 + half : 0.5 - half;
}

const LF: number[] = [0];
for (let i = 1; i <= 20000; i++) LF.push(LF[i - 1] + Math.log(i));
/** P(B(n,p) = k)。 */
const binom = (n: number, p: number, k: number): number =>
  k < 0 || k > n ? 0 : Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));
/** P(a ≤ B(n,p) ≤ b)，a、b 可以不是整数。 */
function binomBetween(n: number, p: number, a: number, b: number): number {
  let s = 0;
  for (let k = Math.max(0, Math.ceil(a - 1e-9)); k <= Math.min(n, Math.floor(b + 1e-9)); k++) s += binom(n, p, k);
  return s;
}

const judgedRight = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.probability.central-limit-theorem',
  notes: {
    p1: 'X̄ 的标准差是 σ/10，σ/8 是 1.25 个标准差，2Φ(1.25)−1，Φ 自己积；在 B(1,p)（p=0.5、0.3、0.1）上精确算 n=100，和近似值相差不到 0.09（格点分布，差在连续性修正的量级）；单侧的 0.894、忘了除以 10 的 2Φ(1/8)−1、只取尾巴的 0.211 都判错',
    p2: '在 B(1,0.5)、B(1,0.1) 上精确算 n 到 20000。A 趋于 1/2；B 趋于 1−Φ(1)>0；C 趋于 0（带子宽度不随 n 变）；D 拿两点分布作反例，它的分布函数和任何正态分布的分布函数最大差不小于 1/4（两级台阶之间是平的）；E 代入核对 Z_n 不变',
    p3: '逐个 n 扫 360–400，四种算法（不加修正、加连续性修正、精确的二项分布、标准差固定用 400 张时的）都给 389；390 张精确算是 0.050032，刚过 5%，所以精确算也是 389',
    p4: '两次比例之差的标准差是 √(2·0.25/1000)，0.03 是 1.34 个标准差，2(1−Φ)，Φ 自己积；精确算（两个二项分布的卷积）是 0.187，加连续性修正 0.187；只用一次的标准差 0.06、标准差直接相加 0.34、单侧 0.09、1−… 的 0.82 都判错',
  },
  compute() {
    for (const [x, v] of [[1.25, 0.8944], [1.645, 0.95], [0.95, 0.8289], [1.34, 0.9099], [1.9, 0.9713]]) {
      if (Math.abs(Phi(x) - v) > 6e-5) throw new Error(`题面给的 Φ(${x}) 不对：${Phi(x)}`);
    }

    // ---- p1：P(|X̄ − μ| ≤ σ/8)，n = 100 ----
    const z1 = 1 / 8 / (1 / Math.sqrt(100));
    if (Math.abs(z1 - 1.25) > 1e-12) throw new Error('p1：不是 1.25 个标准差');
    const p1 = 2 * Phi(z1) - 1;
    if (!judgedRight(2 * 0.8944 - 1, p1, 0.001)) throw new Error('p1：用题面给的 Φ 值算会判错');
    for (const p of [0.5, 0.3, 0.1]) {
      const s = Math.sqrt(p * (1 - p));
      const exact = binomBetween(100, p, 100 * p - (100 * s) / 8, 100 * p + (100 * s) / 8);
      if (Math.abs(exact - p1) > 0.09) throw new Error(`p1：精确概率 ${exact} 离近似值太远`);
    }
    if (!judgedRight(0.789, p1, 0.001)) throw new Error('p1：照三位小数填会判错');
    for (const wrong of [0.8944, 2 * Phi(1 / 8) - 1, 2 * (1 - 0.8944), 1 - 0.8944]) if (judgedRight(wrong, p1, 0.001)) throw new Error(`p1：${wrong} 会判对`);

    // ---- p2 ----
    const chosen: number[] = [];
    const ps = [0.5, 0.1];
    const big = 10000;
    if (ps.every((p) => Math.abs(binomBetween(big, p, 0, big * p) - 0.5) < 0.01)) chosen.push(1);
    if (ps.every((p) => binomBetween(big, p, big * p + Math.sqrt(big * p * (1 - p)) + 1e-6, big) > 0.14)) chosen.push(2);
    {
      // P(|S_n − nμ| ≤ 100σ)：σ 取两点分布的，n = 10^4 时是 1 个标准差，n 再大就趋于 0；在 n = 20000 上已经小于 0.6
      const q = ps.map((p) => {
        const w = 100 * Math.sqrt(p * (1 - p));
        return [2500, 10000, 20000].map((n) => binomBetween(n, p, n * p - w, n * p + w));
      });
      if (q.every((r) => r[2] > r[1] && r[1] > r[0])) chosen.push(3);
      if (!q.every((r) => r[0] > r[1] && r[1] > r[2] && r[2] < 0.6)) throw new Error('p2 C：没有随 n 变小');
    }
    {
      // X_n ~ B(1,1/2)，分布函数在 [0,1) 上恒为 1/2。正态分布的分布函数 F 连续、严格递增，和它的最大差 d 满足：
      // 在 0 处跳 1/2，所以 d ≥ 1/4；扫一组 (m, s) 核对下界。n 多大都一样，所以 D 不成立。
      let best = 1;
      for (let m = -1; m <= 2; m += 0.05) for (let s = 0.02; s <= 2; s *= 1.2) {
        const F = (x: number): number => Phi((x - m) / s);
        const d = Math.max(F(0), Math.abs(F(0) - 0.5), Math.abs(F(1) - 0.5), 1 - F(1));
        best = Math.min(best, d);
      }
      if (best < 0.01) chosen.push(4);
      if (best < 0.24) throw new Error(`p2 D：${best}`);
    }
    {
      let same = true;
      for (const [s, n, mu, sg] of [[37, 10, 3.5, 1.7], [-4, 7, 0.2, 0.9], [1200, 1000, 1.1, 0.3]]) {
        const z = (s - n * mu) / (sg * Math.sqrt(n));
        const z2 = (1000 * s + 5 * n - n * (1000 * mu + 5)) / (1000 * sg * Math.sqrt(n));
        if (Math.abs(z - z2) > 1e-9 * Math.max(1, Math.abs(z))) same = false;
      }
      if (same) chosen.push(5);
    }

    // ---- p3：来的人数 B(n, 0.9)，坐不下就是 > 360 ----
    const last = (f: (n: number) => boolean): number => {
      let b = 360;
      for (let n = 360; n <= 400; n++) if (f(n)) b = n;
      return b;
    };
    const sd = (n: number): number => Math.sqrt(n * 0.09);
    const plain = last((n) => (360 - 0.9 * n) / sd(n) >= 1.645);
    const cc = last((n) => (360.5 - 0.9 * n) / sd(n) >= 1.645);
    const exact = last((n) => binomBetween(n, 0.9, 361, n) <= 0.05);
    const fixedSd = last((n) => (360 - 0.9 * n) / sd(400) >= 1.645);
    if (plain !== cc || plain !== exact || plain !== fixedSd) throw new Error(`p3：几种算法不一致 ${plain} ${cc} ${exact} ${fixedSd}`);

    // ---- p4 ----
    const sdDiff = Math.sqrt((2 * 0.25) / 1000);
    if (Math.abs(0.03 / sdDiff - 1.34) > 0.005) throw new Error('p4：不是 1.34 个标准差');
    const p4 = 2 * (1 - Phi(0.03 / sdDiff));
    if (!judgedRight(2 * (1 - 0.9099), p4, 0.0105)) throw new Error('p4：用题面给的 Φ 值算会判错');
    let ex = 0;
    const a = Array.from({ length: 1001 }, (_, k) => binom(1000, 0.5, k));
    for (let i = 0; i <= 1000; i++) for (let j = 0; j <= 1000; j++) if (Math.abs(i - j) >= 30) ex += a[i] * a[j];
    if (Math.abs(ex - p4) > 0.01) throw new Error(`p4：精确值 ${ex}`);
    for (const good of [0.18, 0.19]) if (!judgedRight(good, p4, 0.0105)) throw new Error(`p4：${good} 判错`);
    for (const wrong of [2 * (1 - 0.9713), 2 * (1 - 0.8289), 1 - 0.9099, 0.9099, 2 * 0.9099 - 1, 0.03]) {
      if (judgedRight(wrong, p4, 0.0105)) throw new Error(`p4：错答案 ${wrong} 会判对`);
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: plain },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
