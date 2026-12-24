// 独立验算 math.calculus.limits-at-infinity 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.limits-at-infinity.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { atInfinity, extrapolate, oneSided, roundTo, type OneSided } from './math.calculus._calc.ts';

/** π 的小数点后前 count 位数字：马青公式 π = 16 arctan(1/5) − 4 arctan(1/239)，用大整数定点计算。 */
function piDigitsMachin(count: number): number[] {
  const one = 10n ** BigInt(count + 20);
  const arctanInv = (m: bigint): bigint => {
    let term = one / m;
    let sum = term;
    for (let k = 1n; term !== 0n; k++) {
      term /= m * m;
      sum += (k % 2n === 1n ? -term : term) / (2n * k + 1n);
    }
    return sum;
  };
  const pi = 16n * arctanInv(5n) - 4n * arctanInv(239n);
  return [...pi.toString().slice(1, count + 1)].map(Number);
}

/** 同样的数字，用 Gibbons 的逐位算法再算一遍。 */
function piDigitsSpigot(count: number): number[] {
  const out: number[] = [];
  let [q, r, t, k, n, l] = [1n, 0n, 1n, 1n, 3n, 3n];
  while (out.length < count + 1) {
    if (4n * q + r - t < n * t) {
      out.push(Number(n));
      [r, n, q] = [10n * (r - n * t), (10n * (3n * q + r)) / t - 10n * n, 10n * q];
    } else {
      [q, r, t, n, k, l] = [q * k, (2n * q + r) * l, t * l, (q * (7n * k + 2n) + r * l) / (t * l), k + 1n, l + 2n];
    }
  }
  return out.slice(1);
}

const finite = (s: OneSided, what: string): number => {
  if (s.kind !== 'finite') throw new Error(`${what}：极限不是有限数`);
  return s.value;
};

export const verification: Verification = {
  lesson: 'math.calculus.limits-at-infinity',
  notes: {
    p1: '两种办法。一、倍数写成 100/(a + 95/n)，a 是分不开的分钟数：a = 5 时按数列外推 n → ∞ 的极限，a = 4 时直接代 n = 100。二、用整数记账：把活切成 1/n 分钟的小份，n 个处理器要走 an + 95 份的时间，最初是 100n 份；用大整数算 a = 4、n = 100 的倍数，再算 a = 5、n = 10⁶、10⁹、10¹² 的倍数，看它一直不到 20、又越来越靠近 20。最后核对解答说的「改短胜过再添」。',
    p2: '先用马青公式和逐位算法各算出 π 的前 3000 位，互相核对，也核对题面列出的开头几项。再逐项判断「能断定」：不管数字怎样排都收敛的（C、E）才算能断定，在 π 的数字和两串编出来的数字上都查上下界。A、B 是整数列，看 3000 位里一直在变（发散要靠 π 是无理数，数值只作旁证）。D 用一串编出来的数字（7 成段出现，段长每次翻倍）说明比例可以没有极限，所以光凭数字在 0 到 9 之间断定不了。',
    p3: '换成 t = −1/x，在 t → 0⁺ 时外推 √(x² + 6x) + x（直接按原式算，不先有理化）。',
    p4: '在 [−100, 100] 上求分母 x + 4 的零点，确认那里两侧的单侧极限是无穷（分子 √401 不为零）；再分别求 x → +∞、x → −∞ 的极限。',
  },
  compute() {
    const speedup = (serial: number, n: number): number => 100 / (serial + 95 / n);
    // 95/n 要远小于 5 才能按 1/n 的幂外推，所以从 n = 4096 起
    const ext = extrapolate((h) => speedup(5, Math.round(1 / h)), 2 ** -12);
    if (!ext.converged) throw new Error('p1：数列不收敛');
    const top = ext.value;
    const p1 = [top, speedup(4, 100)];
    // 份数记账：倍数 = 100n / (an + 95)，放大 10¹⁵ 倍取整
    const scaled = (serial: bigint, n: bigint): bigint => (100n * n * 10n ** 15n) / (serial * n + 95n);
    if (Math.abs(Number(scaled(4n, 100n)) / 1e15 - p1[1]) > 1e-9) throw new Error('p1：改短以后的两种办法不一致');
    const gaps = [10n ** 6n, 10n ** 9n, 10n ** 12n].map((n) => 20n * 10n ** 15n - scaled(5n, n));
    if (!(gaps[0] > gaps[1] && gaps[1] > gaps[2] && gaps[2] > 0n && gaps[2] < 10n ** 6n) || Math.abs(top - 20) > 1e-6) throw new Error('p1：n → ∞ 的两种办法不一致');
    if (!(p1[1] > p1[0] + 0.1)) throw new Error('p1：改短并不比再添处理器快，或者两个数分不开');

    // p2
    const N = 3000;
    const pi = piDigitsMachin(N);
    if (pi.join('') !== piDigitsSpigot(N).join('')) throw new Error('p2：两种算法给出的 π 的数字不同');
    if (pi.slice(0, 5).join() !== '1,4,1,5,9') throw new Error('p2：A 的开头几项和题面不符');
    // 解答说：连开头的 3 一共 608 个正确的数字里有 50 个 7，比别的数字都少
    const counts = Array.from({ length: 10 }, (_, k) => [3, ...pi.slice(0, 607)].filter((d) => d === k).length);
    if (counts[7] !== 50 || counts.some((c, k) => k !== 7 && c <= 50)) throw new Error('p2：前 608 个数字里 7 的个数和解答不符');
    const sums = (d: number[]): number[] => d.reduce<number[]>((acc, x) => [...acc, (acc.at(-1) ?? 0) + x], []);
    const piSums = sums(pi);
    if (piSums.slice(0, 5).join() !== '1,5,6,11,20') throw new Error('p2：B 的开头几项和题面不符');
    // 编出来的数字：7 和 0 成段出现，段长每次翻倍；另一串全是 9
    const blocks = Array.from({ length: N }, (_, i) => (Math.floor(Math.log2(i + 1)) % 2 === 0 ? 7 : 0));
    const samples = [pi, blocks, Array.from({ length: N }, () => 9)];
    const settles = {
      C: samples.every((d) => d.every((x, i) => x / (i + 1) >= 0 && x / (i + 1) <= 9 / (i + 1))),
      // 第 n 位以后的部分乘 10ⁿ，等于 0.d(n+1)d(n+2)…，在 0 和 1 之间
      E: samples.every((d) => d.slice(0, N - 20).every((_, i) => {
        const rest = d.slice(i + 1, i + 16).reduce((s, x, j) => s + x / 10 ** (j + 1), 0);
        return rest >= 0 && rest <= 1;
      })),
    };
    const tail = pi.slice(N - 100);
    const A = new Set(tail).size === 1;
    const B = piSums[N - 1] === piSums[N - 101];
    const ratio = (d: number[]): number[] => {
      let c = 0;
      return d.map((x, i) => (c += x === 7 ? 1 : 0) / (i + 1));
    };
    const r = ratio(blocks).slice(500);
    const D = Math.max(...r) - Math.min(...r) < 0.1;
    const p2 = [A, B, settles.C, D, settles.E].flatMap((v, i) => (v ? [i + 1] : []));

    const p3 = finite(atInfinity((x) => Math.sqrt(x * x + 6 * x) + x, -1), 'p3');

    const f4 = (x: number): number => Math.sqrt(25 * x * x + 1) / (x + 4);
    const poles = rootsOf((x) => x + 4, -100, 100, 4001).map((r) => roundTo(r, 9));
    const vertical = poles.filter((c) => oneSided(f4, c, -1).kind === 'infinite' && oneSided(f4, c, 1).kind === 'infinite');
    if (vertical.length !== 1) throw new Error('p4：竖直渐近线不是恰好一条');
    const p4 = [vertical[0], finite(atInfinity(f4, 1), 'p4 +∞'), finite(atInfinity(f4, -1), 'p4 −∞')];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
