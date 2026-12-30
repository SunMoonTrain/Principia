// 独立验算 math.statistics.randomized-experiments 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：把两种抛硬币的办法各自能抛出的结果全列出来，数「12 对都偏着药」的有几种。
// 第 2 题：造两个世界，甲的（药救人、肯不肯吃的人本来一样）和乙的（药没用、肯吃的人本来死得少），五项各算差几个百分点。
// 第 3 题：6 种次序逐个照医生看得见的往下推，用整数份数加；另按每一段从头模拟一遍。
// 第 4 题：照份额解一次方程；另按人头把一、三年级拆成两群，扣掉不肯报名的那群的病例。常见错法各算一遍。
// 单独运行：npx tsx tools/verify/math.statistics.randomized-experiments.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 判题的规则：误差不超过 max(abs, rel·|a|)。 */
const judgedRight = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) <= eps;

/** 六种次序：1 是治，0 是不治。 */
const blocks: number[][] = [];
for (let m = 0; m < 16; m++) {
  const seq = [0, 1, 2, 3].map((i) => (m >> i) & 1);
  if (seq.reduce((s, x) => s + x, 0) === 2) blocks.push(seq);
}

/** 看得见前 k 个时，下一个是「治」的机会。 */
const chanceTreat = (seen: number[]): number => {
  const fits = blocks.filter((b) => seen.every((x, i) => b[i] === x));
  return fits.filter((b) => b[seen.length] === 1).length / fits.length;
};

export const verification: Verification = {
  lesson: 'math.statistics.randomized-experiments',
  notes: {
    p1: '整群抛一次：2 种结果里 1 种 12 对都偏着药；每对各抛：4096 种里 1 种',
    p2: '甲的世界：药救 9.6 个百分点，肯吃与否本来一样。乙的世界：药没用，肯吃的少死 9.6 个百分点。五项里只有「按时吃糖丸的和不按时吃糖丸的」乙差、甲不差；E 项两边都差，A、C 甲差乙不差，D 都不差',
    p3: '6 种次序逐个推：24 个位置里 8 个断定得了（1/3）；猜对的份数 17/24。另模拟 20 万段。只算第 4 个（25%）、断定不了的一律算一半（67%）都判错',
    p4: '肯报名的 51.2、挡掉 66.6%。直接比的 45.5、62%，没报名的 34.8，两数相加、平均都判错。照题面取整的 51 往下算，第（2）问得 66，要容差 0.7 才判对；0.7 时上面的错答案仍判错',
  },
  compute() {
    // ---- p1 ----
    const n = 12;
    const whole = [0, 1].map((coin) => Array.from({ length: n }, () => coin));
    const each = Array.from({ length: 2 ** n }, (_, m) => Array.from({ length: n }, (_v, i) => (m >> i) & 1));
    // 原假设下每对里谁恢复得好和分到什么无关：设好的那个是 0 号，抽到 0 号用药才算偏着药
    const oneIn = (all: number[][]): number => all.length / all.filter((a) => a.every((x) => x === 0)).length;
    const p1 = [oneIn(whole), oneIn(each)];

    // ---- p2 ----
    const gap = 24.6 - 15.0;
    type Rate = (drug: boolean, adheres: boolean) => number;
    const worldA: Rate = (drug, adheres) => 24.6 - (drug && adheres ? gap : 0);
    const worldB: Rate = (_drug, adheres) => 24.6 - (adheres ? gap : 0);
    const share = 0.67; // 按时吃的占几成；换别的数结论不变，下面扫一遍
    const items = (w: Rate, s: number): number[] => {
      const all = (drug: boolean): number => s * w(drug, true) + (1 - s) * w(drug, false);
      return [
        all(true) - all(false),
        w(false, true) - w(false, false),
        w(true, true) - w(false, true),
        w(true, false) - w(false, false),
        w(true, true) - w(false, false),
      ].map(Math.abs);
    };
    const pick = (s: number): number[] => {
      const a = items(worldA, s);
      const b = items(worldB, s);
      return a.flatMap((x, i) => (b[i] > 9 && x < 1 ? [i + 1] : []));
    };
    const p2 = pick(share);
    for (const s of [0.2, 0.5, 0.8]) if (pick(s).join() !== p2.join()) throw new Error('p2：结论随按时吃的份额变');
    if (p2.length !== 1) throw new Error(`p2：选出 ${p2.length} 项`);

    // ---- p3 ----
    if (blocks.length !== 6) throw new Error('p3：次序不是 6 种');
    let certain = 0;
    let right = 0;
    for (const b of blocks)
      for (let i = 0; i < 4; i++) {
        const q = chanceTreat(b.slice(0, i));
        if (q === 0 || q === 1) certain += 1;
        right += q === 0.5 ? 0.5 : (q > 0.5 ? 1 : 0) === b[i] ? 1 : 0;
      }
    const p3 = [(100 * certain) / 24, (100 * right) / 24];
    // 模拟：自带的线性同余，免得每次不一样
    let state = 20261230;
    const rand = (): number => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 2 ** 32;
    };
    let hit = 0;
    const rounds = 200000;
    for (let r = 0; r < rounds; r++) {
      const b = blocks[Math.floor(rand() * 6)];
      let left = [2, 2];
      for (const x of b) {
        const guess = left[1] > left[0] ? 1 : left[1] < left[0] ? 0 : rand() < 0.5 ? 1 : 0;
        if (guess === x) hit += 1;
        left = left.map((c, k) => (k === x ? c - 1 : c));
      }
    }
    if (!near((100 * hit) / (4 * rounds), p3[1], 0.3)) throw new Error('p3：模拟和逐个推不合');
    if (judgedRight(25, p3[0], 0.5) || judgedRight(67, p3[1], 0.5)) throw new Error('p3：错答案会判对');
    if (!judgedRight(33, p3[0], 0.5) || !judgedRight(71, p3[1], 0.5)) throw new Error('p3：照题面取整会判错');

    // ---- p4 ----
    const yes = 231902;
    const no = 123605;
    const mixed = (1e5 * 330) / 725173;
    const refused = (1e5 * 43) / no;
    const s = yes / (yes + no);
    const willing = (mixed - (1 - s) * refused) / s;
    // 按人头：725173 人里照比例扣掉不肯的人和他们的病例
    const refusers = 725173 * (1 - s);
    const byHead = (1e5 * (330 - refusers * (43 / no))) / (725173 - refusers);
    if (!near(byHead, willing, 1e-6)) throw new Error('p4：两种算法不合');
    const p4 = [willing, 100 * (1 - 17.1 / willing)];
    for (const wrong of [mixed, refused, mixed + refused, (mixed + refused) / 2]) if (judgedRight(Math.round(wrong), p4[0], 0.5)) throw new Error(`p4（1）：错答案 ${wrong} 会判对`);
    for (const wrong of [62, 100 * (1 - 17.1 / refused)]) if (judgedRight(Math.round(wrong), p4[1], 0.5)) throw new Error(`p4（2）：错答案 ${wrong} 会判对`);
    // 读者拿取整以后的 51 往下算，得 66：容差 0.5 会判错，0.7 才判对；0.7 时邻近的整数和直接比的 62 仍判错
    const fromRounded = Math.round(100 * (1 - 17.1 / Math.round(p4[0])));
    if (fromRounded !== 66 || judgedRight(fromRounded, p4[1], 0.5) || !judgedRight(fromRounded, p4[1], 0.7)) throw new Error('p4（2）：取整再算的情形变了');
    if (judgedRight(62, p4[1], 0.7) || judgedRight(50, p4[0], 0.7) || judgedRight(52, p4[0], 0.7)) throw new Error('p4：容差 0.7 太宽');
    if (!judgedRight(51, p4[0], 0.5) || !judgedRight(67, p4[1], 0.5)) throw new Error('p4：照题面取整会判错');
    if (Math.round(100 * (1 - 17.1 / mixed)) !== 62) throw new Error('p4：直接比不是 62%');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
