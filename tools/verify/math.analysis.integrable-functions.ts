// 独立验算 math.analysis.integrable-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.integrable-functions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { darboux, seededRandom } from './math.analysis._numeric.ts';

/** 一个小数：前若干位写明，后面全是同一个数字 tail。 */
interface Digits {
  head: number[];
  tail: number;
}

/** 第一个 7 在第几位；没有就是 null。 */
function firstSeven({ head, tail }: Digits): number | null {
  const i = head.indexOf(7);
  if (i >= 0) return i + 1;
  return tail === 7 ? head.length + 1 : null;
}

/** 五个选项的函数，按数字算。 */
const digitFunctions: ((d: Digits) => number)[] = [
  ({ head, tail }) => ((head.length >= 100 ? head[99] : tail) === 7 ? 1 : 0),
  ({ tail }) => (tail === 0 ? 1 : 0),
  (d) => firstSeven(d) ?? 0,
  ({ tail }) => (tail === 7 ? 1 : 0),
  (d) => (firstSeven(d) === null ? 0 : 1),
];

export const verification: Verification = {
  lesson: 'math.analysis.integrable-functions',
  notes: {
    p1:
      '两种办法：振幅加起来是 6，每段宽不超过 2，上界是 6×2，再拿一条恰好在最宽的一段里从 6 降到 0 的折线，按定义算上、下和，取到这个上界；' +
      '另外随机造 4000 组「1000 段、最宽的是 2」的切法和只降不升的曲线（跳跃集中在少数几段），上、下和之差都不超过它。',
    p2:
      '两种办法，都把 [0, 1] 等分成 10ⁿ 段，看有振幅的段的总长（每段的右端点另放进极短的段里，不算）。' +
      '一，n = 200，随机取 2 万个前 n 位，后面接全 7、全 0、全 3，再接先写 1 个 7 后全 0，比较函数值，数有几成的段上函数不是常数。' +
      '二，按每位 10 种数字用计数递推：A 在 n ≥ 100 时没有这样的段；E 只剩没有 7 的 9ⁿ 段，占 0.9ⁿ；B、D 的值只看后面的数字，每段都有。' +
      'C 先查有没有界：第一个 7 放到第 10⁶ 位，函数值就是 10⁶。',
    p3: '按定义算上和、下和：每一段上的上、下确界在 2000 个格点（含两端）上取。',
    p4:
      '满足条件的 f 在每一段上 M − m ≤ 3×段长；f(x) = 3x 取到这个界。脚本算 f = 3x 的 U − L，' +
      '再用 2000 个随机折线函数（每段斜率在 [−3, 3] 里随机取）核对：没有一个的 U − L 超过它。',
  },
  compute() {
    // p1：底边 10，高从 6 降到 0，1000 段，最宽的一段宽 2
    const rand1 = seededRandom(1687);
    const narrow = 8 / 999;
    const points1 = [0, ...Array.from({ length: 1000 }, (_, i) => 2 + i * narrow)];
    if (points1.length !== 1001 || Math.abs(points1[1000] - 10) > 1e-9) throw new Error('p1：切法不是 1000 段');
    const [U1, L1] = darboux((x) => [Math.max(0, 6 - 3 * x)], points1, [], 20);
    const value1 = U1 - L1;
    if (Math.abs(value1 - 6 * 2) > 1e-9) throw new Error('p1：例子没有取到上界');
    for (let trial = 0; trial < 4000; trial++) {
      // 宽度：一段是 2，其余 999 段加起来是 8，每段不超过 2
      const raw = Array.from({ length: 999 }, () => rand1() ** 8 + 1e-6);
      const total = raw.reduce((a, b) => a + b, 0);
      const widths = raw.map((v) => (8 * v) / total);
      if (Math.max(...widths) > 2) continue;
      widths.splice(Math.floor(rand1() * 1000), 0, 2);
      // 各段上的落差加起来是 6，每次只让少数几段有落差
      const drops = new Array<number>(1000).fill(0);
      const count = 1 + Math.floor(rand1() * 5);
      for (let j = 0; j < count; j++) drops[rand1() < 0.3 ? widths.indexOf(2) : Math.floor(rand1() * 1000)] += rand1() + 1e-9;
      const sum = drops.reduce((a, b) => a + b, 0);
      const gap = drops.reduce((acc, v, i) => acc + ((6 * v) / sum) * widths[i], 0);
      if (gap > value1 + 1e-9) throw new Error('p1：找到了更大的差');
    }

    // p2，办法一：随机前缀，接几种后缀
    const n = 200;
    const rand2 = seededRandom(77);
    const samples = 20_000;
    const varying = [0, 0, 0, 0, 0];
    for (let trial = 0; trial < samples; trial++) {
      const head = Array.from({ length: n }, () => Math.floor(rand2() * 10));
      const members: Digits[] = [
        { head, tail: 7 },
        { head, tail: 0 },
        { head, tail: 3 },
        { head: [...head, 7], tail: 0 },
      ];
      digitFunctions.forEach((g, i) => {
        const values = members.map(g);
        if (values.some((v) => v !== values[0])) varying[i]++;
      });
    }
    const far: Digits = { head: [...new Array<number>(999_999).fill(0), 7], tail: 0 };
    const bounded = digitFunctions.map((g) => Math.abs(g(far)) < 1e5);
    const bySampling = varying.flatMap((v, i) => (bounded[i] && v / samples < 1e-2 ? [i + 1] : []));

    // p2，办法二：有振幅的段占的比例
    let noSeven = 1;
    for (let j = 0; j < n; j++) noSeven *= 9 / 10;
    const share = [n >= 100 ? 0 : 1, 1, null, 1, noSeven];
    const byCounting = share.flatMap((v, i) => (v !== null && v < 1e-2 ? [i + 1] : []));
    if (bySampling.join() !== byCounting.join()) throw new Error(`p2：两种办法不一致：${bySampling.join()} 和 ${byCounting.join()}`);

    // p3：4x(1 − x) 在 [0, 1] 上四等分
    const p3 = darboux((x) => [4 * x * (1 - x)], [0, 0.25, 0.5, 0.75, 1]);

    // p4：|f(x) − f(y)| ≤ 3|x − y|，十等分，U − L 的最大值
    const tenths = Array.from({ length: 11 }, (_, i) => i / 10);
    const linearGap = (([U, L]) => U - L)(darboux((x) => [3 * x], tenths));
    const rand = seededRandom(2026_11_09);
    for (let trial = 0; trial < 2000; trial++) {
      const m = 50; // 每个随机折线有 50 段
      const slopes = Array.from({ length: m }, () => 6 * rand() - 3);
      const f = (x: number): number => {
        let y = 0;
        for (let j = 0; j < m; j++) {
          const lo = j / m;
          if (x <= lo) break;
          y += slopes[j] * (Math.min(x, (j + 1) / m) - lo);
        }
        return y;
      };
      const [U, L] = darboux((x) => [f(x)], tenths, [], 200);
      if (U - L > linearGap + 1e-12) throw new Error('p4：找到了比 3x 更大的 U − L');
    }

    return {
      p1: { type: 'number', value: value1 },
      p2: { type: 'choice', value: bySampling },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: linearGap },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
