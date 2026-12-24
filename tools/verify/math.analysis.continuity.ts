// 独立验算 math.analysis.continuity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.continuity.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { grid } from './math.analysis._numeric.ts';

const same = (a: number[], b: number[]): boolean => a.length === b.length && a.every((v, i) => v === b[i]);
const picked = (flags: boolean[]): number[] => flags.flatMap((ok, i) => (ok ? [i + 1] : []));

/** 第 n 次按开关的时刻（分钟）：1, 1.5, 1.75, … 离 2 还有 2^(1 − n)。 */
const press = (n: number): number => 2 - 2 ** (1 - n);

/** 时刻 t（0 ≤ t < 2）的五个量：亮度、按过的次数、手指高度、离上次按的时间、一共亮了多久。 */
function lampAt(t: number): number[] {
  let count = 0;
  let last = 0;
  let lit = 0;
  while (press(count + 1) <= t) {
    const now = press(count + 1);
    if (count % 2 === 1) lit += now - last;
    last = now;
    count++;
  }
  if (count % 2 === 1) lit += t - last;
  const gap = press(count + 1) - last;
  return [count % 2, count, Math.sin((Math.PI * (t - last)) / gap), t - last, lit];
}

export const verification: Verification = {
  lesson: 'math.analysis.continuity',
  notes: {
    p1: '办法一：在 x = 0.01…0.5 处直接算 (e^(−1/x))^x，确认是同一个数；再对每个 x 用二分解出使 (e^(−1/x))^(kx) = 5 的 k，确认不随 x 变。办法二：取对数，x·(−1/x) = −1，kx·(−1/x) = −k。两种办法结果相同。',
    p2: '办法一：按时刻模拟按开关的过程，在离 2 分钟不到 2^(−6)、2^(−12)、2^(−18) 分钟的范围里各取 2×10⁴ 个时刻，看每个量的振幅是否缩小到 0。办法二：把第 n 段（第 n 次按以后）里每个量的最小值、最大值写成 n 的式子，看从第 n 段起的振幅是否趋于 0。两种办法结果相同。',
    p3: '办法一：在 [−1.5, 1.5] 上取间隔 0.01 的格点（含 ±1），数相邻两点不跳的选法。跳不跳按高度差是否超过 0.035 判，曲线自己的相邻高度差不超过 0.03。办法二：找出两条曲线的交点，分成的每一段里各有两种选法，逐一检查拼起来在交点处连续。两种办法结果相同。',
    p4: '有理点、无理点在任何区间里都有，f 在 a 处连续当且仅当两支 x² 和 2x − 1 在 a 处的值相等（两支各自连续）；在 [−10, 10] 上用格点加三分法找 |x² − (2x − 1)| 等于 0 的点。',
  },
  compute() {
    // p1 办法一：直接算
    const xs1 = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5];
    const F = (x: number, k: number): number => Math.exp(-1 / x) ** (k * x);
    const cs = xs1.map((x) => F(x, 1));
    const ks = xs1.map((x) => {
      let l = -10;
      let r = 10; // F 随 k 递减
      for (let i = 0; i < 200; i++) {
        const m = (l + r) / 2;
        if (F(x, m) > 5) l = m;
        else r = m;
      }
      return (l + r) / 2;
    });
    const spread = (v: number[]): number => Math.max(...v) - Math.min(...v);
    if (spread(cs) > 1e-10 || spread(ks) > 1e-10) throw new Error('p1：值随 x 变');
    // p1 办法二：取对数
    if (Math.abs(cs[0] - Math.E ** -1) > 1e-10 || Math.abs(ks[0] + Math.log(5)) > 1e-10) throw new Error('p1：两种办法结果不同');
    const p1 = [cs[0], ks[0]];

    // p2 办法一：模拟
    const amplitudes = [6, 12, 18].map((j) => {
      const lo = new Array<number>(5).fill(Infinity);
      const hi = new Array<number>(5).fill(-Infinity);
      for (let i = 0; i < 20_000; i++) {
        // 离 2 分钟的时间按对数均匀取，从 2^(−j) 到 2^(−j − 20)
        const values = lampAt(2 - 2 ** (-j - (20 * i) / 20_000));
        values.forEach((v, q) => {
          lo[q] = Math.min(lo[q], v);
          hi[q] = Math.max(hi[q], v);
        });
      }
      return hi.map((h, q) => h - lo[q]);
    });
    const p2 = picked([0, 1, 2, 3, 4].map((q) => amplitudes[2][q] < 1e-4 && amplitudes[2][q] <= amplitudes[1][q] && amplitudes[1][q] <= amplitudes[0][q]));
    // p2 办法二：第 n 段里的 [最小值, 最大值]
    const litBefore = (n: number): number => (2 / 3) * (1 - 4 ** -Math.floor(n / 2)); // 前 n 段以前亮过的时间：1/2 + 1/8 + …
    const segment: ((n: number) => [number, number])[] = [
      (n) => [n % 2, n % 2],
      (n) => [n, n],
      () => [0, 1],
      (n) => [0, 2 ** -n],
      (n) => [litBefore(n), litBefore(n) + (n % 2 === 1 ? 2 ** -n : 0)],
    ];
    const p2b = picked(
      segment.map((s) => {
        const from = Array.from({ length: 40 }, (_, i) => s(30 + i));
        return Math.max(...from.map((v) => v[1])) - Math.min(...from.map((v) => v[0])) < 1e-6;
      }),
    );
    if (!same(p2, p2b)) throw new Error('p2：两种办法结果不同');
    if (Math.abs(lampAt(2 - 2 ** -30)[4] - 2 / 3) > 1e-8) throw new Error('p2：灯一共亮的时间不是 2/3 分钟');

    // p3 办法一：格点上数不跳的选法
    let states = new Map<number, number>();
    for (let i = -150; i <= 150; i++) {
      const h = (i * i - 10_000) / 10_000; // x = i/100 时 x² − 1，整数算，交点处恰好是 0
      const heights = h === 0 ? [0] : [h, -h];
      const next = new Map<number, number>();
      for (const y of heights) {
        let ways = i === -150 ? 1 : 0;
        for (const [y0, w] of states) if (Math.abs(y - y0) <= 0.035) ways += w;
        next.set(y, ways);
      }
      states = next;
    }
    const p3 = [...states.values()].reduce((a, b) => a + b, 0);
    // p3 办法二：按交点分段，各段选一条，检查交点处连续
    const crossings = rootsOf((x) => x * x - 1 - (1 - x * x), -10, 10);
    let count = 0;
    for (let mask = 0; mask < 2 ** (crossings.length + 1); mask++) {
      const f = (x: number): number => {
        const part = crossings.filter((c) => x > c).length;
        return ((mask >> part) & 1 ? 1 : -1) * (x * x - 1);
      };
      if (crossings.every((c) => [1e-3, 1e-5, 1e-7].every((d) => Math.abs(f(c + d)) < 3 * d && Math.abs(f(c - d)) < 3 * d))) count++;
    }
    if (count !== p3) throw new Error(`p3：两种办法结果不同：${p3}、${count}`);

    // p4：两支的差 |x² − (2x − 1)|
    const gap = (x: number): number => Math.abs(x * x - (2 * x - 1));
    const xs = grid(-10, 10, 200_000);
    const candidates: number[] = [];
    for (let i = 1; i < xs.length - 1; i++) {
      if (gap(xs[i]) <= gap(xs[i - 1]) && gap(xs[i]) <= gap(xs[i + 1])) {
        // 在相邻两格之间三分，找局部最小
        let l = xs[i - 1];
        let r = xs[i + 1];
        for (let k = 0; k < 200; k++) {
          const m1 = l + (r - l) / 3;
          const m2 = r - (r - l) / 3;
          if (gap(m1) < gap(m2)) r = m2;
          else l = m1;
        }
        const x = (l + r) / 2;
        if (gap(x) < 1e-12) candidates.push(x);
      }
    }
    const p4 = candidates.filter((x, i) => i === 0 || Math.abs(x - candidates[i - 1]) > 1e-6);
    if (p4.length !== 1) throw new Error(`p4：两支相等的点不止一个：${p4.join(', ')}`);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
