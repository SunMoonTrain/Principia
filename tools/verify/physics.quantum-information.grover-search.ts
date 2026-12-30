// 独立验算 physics.quantum-information.grover-search 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：不套讲解的转角公式。每个编号存一个系数，照字面做「要找的反号」「绕平均数翻」，一轮一轮跑；一百万个编号也整列存着跑。
// 单独运行：npx tsx tools/verify/physics.quantum-information.grover-search.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

const even = (n: number): Float64Array => new Float64Array(n).fill(1 / Math.sqrt(n));

/** 一轮：问一次箱子（要找的反号），再绕平均数翻。改在原处。 */
function round(state: Float64Array, wanted: readonly number[]): void {
  for (const w of wanted) state[w] = -(state[w] as number);
  let sum = 0;
  for (const c of state) sum += c;
  const twice = (2 * sum) / state.length;
  for (let i = 0; i < state.length; i++) state[i] = twice - (state[i] as number);
}
const chance = (state: Float64Array, doors: readonly number[]): number => doors.reduce((t, d) => t + (state[d] as number) ** 2, 0);

/** 只有一个要找的，做 0、1、…、most 轮各自找到的机会。 */
function history(n: number, most: number): number[] {
  const state = even(n);
  const out = [chance(state, [0])];
  for (let k = 1; k <= most; k++) {
    round(state, [0]);
    out.push(chance(state, [0]));
  }
  return out;
}

export const verification: Verification = {
  lesson: 'physics.quantum-information.grover-search',
  notes: {
    p1: '（1）要找的在四处之一，照顺序看，看过三个都不是就停，四种情形取平均；换任何一种看的次序都一样。（2）（3）四个系数照字面反号、翻平均数，跑 2 轮、2026 轮。',
    p2: '四扇门各存一个系数，奖的放法全试，跑一轮取平方。（3）「读到第几扇就开第几扇」的规则一共 4^4 = 256 种，放法等可能时逐条算中奖的机会，取最大；再核对最好的那几条不靠放法碰巧。',
    p3: '轮数照题面的 (π/4)·√N，2^56、2^128 用整数开方。另在 2^8 到 2^16 上一轮一轮跑，确认机会最大的一轮和 (π/4)·√N 相差不到一轮，且比例不随 N 漂走。',
    p4: '一百万个系数整列存着，跑 1414 轮，逐轮记机会；A、B、D 直接读。C 每一趟的次数加上验的一次，除以找到的机会，两种轮数比。E 从「读到一个不对的编号」出发（那一个系数是 1、别的是 0），再跑 392 轮；另算没有量、一口气做 785 轮的机会对照。',
  },
  compute() {
    // ---------- p1 ----------
    const orders = [[0, 1, 2, 3], [2, 0, 3, 1], [3, 1, 0, 2]];
    const looks = orders.map((order) => [0, 1, 2, 3].reduce((t, w) => t + Math.min(order.indexOf(w) + 1, 3), 0) / 4);
    check(looks.every((x) => x === looks[0]), 'p1（1）：看的次序不影响平均次数');
    const four = history(4, 2026);

    // ---------- p2 ----------
    const subsets = (size: number): number[][] =>
      Array.from({ length: 16 }, (_, m) => [0, 1, 2, 3].filter((d) => (m >> d) & 1)).filter((s) => s.length === size);
    const play = (prizes: number[]): Float64Array => {
      const state = even(4);
      round(state, prizes);
      return state;
    };
    const straight = (size: number): number => {
      const all = subsets(size).map((s) => chance(play(s), s));
      all.forEach((x) => agree(x, all[0] as number, `p2：${size} 扇有奖时放法不影响机会`));
      return all[0] as number;
    };
    agree(straight(1), 1, 'p2：一扇有奖时十拿九稳');
    let best = 0;
    let bestWorst = 0;
    for (let code = 0; code < 256; code++) {
      const open = [code & 3, (code >> 2) & 3, (code >> 4) & 3, code >> 6];
      const wins = subsets(3).map((s) => {
        const state = play(s);
        return open.reduce((t, door, read) => t + (s.includes(door) ? (state[read] as number) ** 2 : 0), 0);
      });
      best = Math.max(best, wins.reduce((t, x) => t + x, 0) / wins.length);
      bestWorst = Math.max(bestWorst, Math.min(...wins));
    }
    agree(best, bestWorst, 'p2（3）：最好的规则不靠奖怎样放');

    // ---------- p3 ----------
    for (const bits of [8, 12, 16]) {
      const guess = (Math.PI / 4) * 2 ** (bits / 2);
      const h = history(2 ** bits, Math.ceil(guess) + 5);
      check(Math.abs(h.indexOf(Math.max(...h)) - guess) < 1, `p3：2^${bits} 个时机会最大的一轮靠近 (π/4)√N`);
    }
    const isqrt = (n: bigint): bigint => {
      let x = 1n << BigInt(Math.ceil(n.toString(2).length / 2));
      for (;;) {
        const y = (x + n / x) >> 1n;
        if (y >= x) return x;
        x = y;
      }
    };
    const seconds = (items: bigint): number => ((Math.PI / 4) * Number(isqrt(items))) / 1e6;
    const year = 3.156e7;
    const minutes = seconds(2n ** 56n) / 60;
    const tenThousandYears = seconds(2n ** 128n) / year / 1e4;
    // 一份有 2^128 / 10^6 个
    const shared = seconds(2n ** 128n / 1000000n) / year;

    // ---------- p4 ----------
    const n = 1e6;
    const h = history(n, 1414);
    const at = (k: number): number => h[k] as number;
    check(Math.floor(Math.sqrt(2 * n)) === 1414, 'p4 A：√(2N) 约是 1414');
    check(at(392) < 0.5 && at(393) > 0.5, 'p4 B：393 轮刚过一半');
    const asked = (k: number): number => (k + 1) / at(k);
    const wrong = new Float64Array(n);
    wrong[1] = 1; // 读到 1 号，验出不对
    for (let k = 0; k < 392; k++) round(wrong, [0]);
    const p4 = chosen([
      at(1414) > 0.5,
      Math.abs(at(196) - 0.25) < 0.05,
      asked(583) < asked(785),
      1 - at(785) < 1e-6,
      chance(wrong, [0]) > 0.9,
    ]);
    check(chance(wrong, [0]) < 1e-5 && at(785) > 0.999999, 'p4 E：量过以后接着做几乎找不到，不量才成');

    return {
      p1: { type: 'tuple', value: [looks[0] as number, four[2] as number, four[2026] as number] },
      p2: { type: 'tuple', value: [straight(2), straight(3), best] },
      p3: { type: 'tuple', value: [minutes, tenThousandYears, shared] },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
