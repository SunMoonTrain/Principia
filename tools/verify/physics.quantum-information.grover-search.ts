// 独立验算 physics.quantum-information.grover-search 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：不套讲解的转角公式。每个编号存一个系数，照字面做「要找的反号」「绕平均数翻」，一轮一轮跑；一百万个编号也整列存着跑。
// 单独运行：npx tsx tools/verify/physics.quantum-information.grover-search.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.electromagnetism._es.ts';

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
    p1: '（1）要找的在四处之一，照顺序看，看过三个都不是就停，四种情形取平均；换任何一种看的次序都一样。（2）（3）四个系数照字面反号、翻平均数，跑 1 到 7 轮，找出机会是 1 的。另用箭头每轮转 60° 核对。',
    p2: '四扇门各存一个系数，奖的放法全试，跑一轮取平方。（2）看哪一扇、看到有没有以后各开哪一扇，规则全试，取最大；另直接列式 1/2+1/2·2/3。（4）「读到第几扇就开第几扇」的规则一共 4^4 = 256 种，放法等可能时逐条算，取最大；再核对最好的不靠放法碰巧。',
    p3: '（1）逐个位数比两边的秒数，取头一个量子较快的，再核对更长的也较快；另由两边相等解出位数。（2）一份有 2^128/10^6 把，整数开方。轮数照题面的 (π/4)·√N；另在 2^8 到 2^16 上一轮一轮跑，确认机会最大的一轮和它相差不到一轮。',
    p4: '一百万个系数整列存着，一轮一轮跑到 800 轮，（轮数加验的一次）除以机会，393、785 直接读，最省的逐轮取最小。另用 tan x = 2x 的根和 sin² 公式核对；再拿随机数把「不对就从头再来」真的玩二十万遍，和平均次数比。',
  },
  compute() {
    // ---------- p1 ----------
    const orders = [[0, 1, 2, 3], [2, 0, 3, 1], [3, 1, 0, 2]];
    const looks = orders.map((order) => [0, 1, 2, 3].reduce((t, w) => t + Math.min(order.indexOf(w) + 1, 3), 0) / 4);
    check(looks.every((x) => x === looks[0]), 'p1（1）：看的次序不影响平均次数');
    const four = history(4, 7);
    const sure = [2, 3, 4, 5, 6, 7].filter((k) => (four[k] as number) > 1 - 1e-9);
    check(sure.length === 2, 'p1（3）：除了 1 轮，恰有两种是十成');
    four.forEach((x, k) => agree(x, Math.sin(((30 + 60 * k) * Math.PI) / 180) ** 2, `p1：${k} 轮和箭头的角一致`));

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
    agree(straight(1), 1, 'p2：一扇有奖时次次都中');
    // 普通人：看 peek 号，有奖开 yes 号，没有奖开 no 号
    const person = (size: number): number => {
      let top = 0;
      for (let peek = 0; peek < 4; peek++)
        for (let yes = 0; yes < 4; yes++)
          for (let no = 0; no < 4; no++) {
            const all = subsets(size);
            top = Math.max(top, all.filter((s) => s.includes(s.includes(peek) ? yes : no)).length / all.length);
          }
      return top;
    };
    agree(person(2), 1 / 2 + (1 / 2) * (2 / 3), 'p2（2）：直接列式');
    agree(person(1), 0.5, 'p2：一扇有奖时普通人五成');
    agree(person(3), 1, 'p2：三扇有奖时普通人也是十成');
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
    agree(best, bestWorst, 'p2（4）：最好的规则不靠奖怎样放');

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
    const crowd = (bits: number): number => 2 ** (bits - 1) / 2.45e11;
    const quantum = (bits: number): number => ((Math.PI / 4) * 2 ** (bits / 2)) / 1e6;
    const faster = Array.from({ length: 128 }, (_, i) => i + 1).filter((bits) => quantum(bits) < crowd(bits));
    const from = faster[0] as number;
    check(faster.length === 128 - from + 1, 'p3（1）：从这一位起，更长的都较快');
    check(Math.ceil(2 * Math.log2((Math.PI / 2) * 2.45e5)) === from, 'p3（1）：由两边相等解出的位数一致');
    check(Math.round(seconds(2n ** 128n) / year / 1e4) === 46, 'p3（2）：题面的 46 万年');
    // 一份有 2^128 / 10^6 个
    const shared = seconds(2n ** 128n / 1000000n) / year;

    // ---------- p4 ----------
    const n = 1e6;
    const h = history(n, 800);
    const at = (k: number): number => h[k] as number;
    const asked = (k: number): number => (k + 1) / at(k);
    let stop = 1;
    for (let k = 1; k <= 800; k++) if (asked(k) < asked(stop)) stop = k;
    check(stop === 583, 'p4（3）：停在 583 轮');
    // 求导：x/sin²x 最小在 tan x = 2x
    let x = 1.2;
    for (let i = 0; i < 60; i++) x = Math.atan(2 * x);
    const theta = Math.asin(1 / Math.sqrt(n));
    check(Math.abs((x / theta - 1) / 2 - stop) < 1, 'p4（3）：和 tan x = 2x 的根相差不到一轮');
    for (const k of [393, 583, 785]) agree(at(k), Math.sin((2 * k + 1) * theta) ** 2, `p4：${k} 轮的机会`, 1e-9);
    // 真的玩：固定种子的随机数
    let seed = 20261230;
    const random = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 2 ** 32;
    };
    for (const k of [393, 583, 785]) {
      let total = 0;
      for (let game = 0; game < 200_000; game++) {
        do total += k + 1;
        while (random() >= at(k));
      }
      check(Math.abs(total / 200_000 - asked(k)) < 6, `p4：玩二十万遍，每回 ${k} 轮`);
    }

    return {
      p1: { type: 'tuple', value: [looks[0] as number, four[2] as number, ...sure] },
      p2: { type: 'tuple', value: [straight(2), person(2), straight(3), best] },
      p3: { type: 'tuple', value: [from, shared] },
      p4: { type: 'tuple', value: [asked(393), asked(785), asked(stop)] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
