// 独立验算 math.probability.sample-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.sample-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限样本空间：样本点用字符串表示，事件是样本点的集合 ----

type Event = Set<string>;

function eventOf(omega: string[], pred: (w: string) => boolean): Event {
  return new Set(omega.filter(pred));
}
function union(a: Event, b: Event): Event {
  return new Set([...a, ...b]);
}
function intersection(a: Event, b: Event): Event {
  return new Set([...a].filter((w) => b.has(w)));
}
function complement(omega: string[], a: Event): Event {
  return new Set(omega.filter((w) => !a.has(w)));
}
function sameEvent(a: Event, b: Event): boolean {
  return a.size === b.size && [...a].every((w) => b.has(w));
}

/** 选项序号（从 1 开始）里判为对的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p1：依次抛 5 次硬币，样本点是五个 0/1 组成的串 ----

function coinStrings(n: number): string[] {
  const out: string[] = [];
  for (let mask = 0; mask < 1 << n; mask++) {
    let s = '';
    for (let k = n - 1; k >= 0; k--) s += (mask >> k) & 1 ? '1' : '0';
    out.push(s);
  }
  return out;
}

// ---- p2：一红一蓝两颗骰子，样本点 (i, j)，i 是红骰子 ----

const DICE: string[] = [];
for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) DICE.push(`${i},${j}`);
function dicePred(f: (i: number, j: number) => boolean): (w: string) => boolean {
  return (w) => {
    const [i, j] = w.split(',').map(Number);
    return f(i, j);
  };
}

/** 互斥：交为空。 */
function mutuallyExclusive(a: Event, b: Event): boolean {
  return intersection(a, b).size === 0;
}
/** 互为对立：b 就是 a 的补集。 */
function complementary(omega: string[], a: Event, b: Event): boolean {
  return sameEvent(b, complement(omega, a));
}

const P2_PAIRS: [(i: number, j: number) => boolean, (i: number, j: number) => boolean][] = [
  [(i, j) => i > j, (i, j) => j > i], // A：红比蓝大 / 蓝比红大
  [(i, j) => (i + j) % 2 === 1, (i, j) => (i + j) % 2 === 0], // B：和是奇数 / 和是偶数
  [(i, j) => i % 2 === 0 && j % 2 === 0, (i, j) => (i + j) % 2 === 0], // C：两颗都是偶数点 / 和是偶数
  [(i, j) => i + j > 9, (i, j) => i <= 4 && j <= 4], // D：和大于 9 / 两颗都不超过 4
  [(i, j) => i === 6 || j === 6, (i, j) => i !== 6 && j !== 6], // E：至少一颗是 6 / 没有一颗是 6
];

// ---- p3：「A、B、C 中至多有两个发生」，按 ω 属于 A、B、C 的 8 种情形逐个判断 ----

/** 每个选项：给出 ω 是否属于 A、B、C，返回 ω 是否属于这个式子表示的事件。 */
const P3_OPTIONS: ((a: boolean, b: boolean, c: boolean) => boolean)[] = [
  (a, b, c) => (a && !b) || (b && !c) || (c && !a), // A
  (a, b, c) => !a || (a && !b) || (a && b && !c), // B
  (a, b, c) => !(a && b) && !c, // C
  (a, b, c) => !(a && b) || !c, // D
  (a, b, c) => !(a || b || c) || (a && !b) || (b && !c) || (c && !a), // E
];
/** 目标事件：至多两个发生，即发生的个数 ≤ 2。 */
function atMostTwo(a: boolean, b: boolean, c: boolean): boolean {
  return Number(a) + Number(b) + Number(c) <= 2;
}

/** 又在具体的样本空间上核一遍：Ω = {0,…,7}，A、B、C 取遍 Ω 的子集（每种组合太多，取一组让 8 种情形都出现的）。 */
function p3OnConcreteSets(): boolean[] {
  const omega = ['0', '1', '2', '3', '4', '5', '6', '7'];
  // 样本点 k 的二进制三位依次表示属不属于 A、B、C，8 种情形各出现一次
  const A = eventOf(omega, (w) => ((Number(w) >> 2) & 1) === 1);
  const B = eventOf(omega, (w) => ((Number(w) >> 1) & 1) === 1);
  const C = eventOf(omega, (w) => (Number(w) & 1) === 1);
  const co = (e: Event) => complement(omega, e);
  const target = co(intersection(intersection(A, B), C));
  const opts: Event[] = [
    union(union(intersection(A, co(B)), intersection(B, co(C))), intersection(C, co(A))),
    union(union(co(A), intersection(A, co(B))), intersection(intersection(A, B), co(C))),
    intersection(co(intersection(A, B)), co(C)),
    union(co(intersection(A, B)), co(C)),
    union(
      union(union(co(union(union(A, B), C)), intersection(A, co(B))), intersection(B, co(C))),
      intersection(C, co(A)),
    ),
  ];
  return opts.map((e) => sameEvent(e, target));
}

// ---- p4：Ω 有 8 个样本点，A 含其中 3 个，枚举 Ω 的全部 256 个子集 B ----

export const verification: Verification = {
  lesson: 'math.probability.sample-spaces',
  notes: {
    p1:
      '枚举 32 个五位 0/1 串，A = 恰有两个 1（C(5,2) = 10 个），B = 首位是 1（2⁴ = 16 个），按定义取并数个数；' +
      '再用容斥核对：A ∩ B 是首位 1、后四位恰一个 1，共 4 个，10 + 16 − 4 = 22。',
    p2:
      '在 36 个样本点 (红, 蓝) 上把每个选项的两个事件写成集合，互斥 = 交为空，互为对立 = 后一个恰是前一个的补集，选「互斥且不互为对立」的。' +
      'A：交为空，并缺 6 个点数相同的点，不对立；B、E 互为对立；C：(2,2) 两个都属于，不互斥；D：都不超过 4 时和至多 8，交为空，(5,1) 两个都不属于，不对立。',
    p3:
      '「至多两个发生」就是 (A ∩ B ∩ C)ᶜ。事件的式子只由 ∪、∩、补组成，ω 属不属于它只看 ω 属不属于 A、B、C，所以对 8 种情形逐个判断每个选项和目标是否一致；' +
      '又取 Ω = {0,…,7}、让样本点 k 的三位二进制依次表示属不属于 A、B、C，按集合运算算一遍核对。' +
      '反例：A 在 ω 不属于 A、B、C 时不含 ω（三个都不发生也是至多两个）；C 在 ω 属于 A、C 不属于 B 时不含 ω。',
    p4:
      '取 Ω = {0,…,7}、A = {0,1,2}，枚举 Ω 的全部 256 个子集 B：（1）数 A ∩ B = ∅ 的（2⁵ = 32，含 ∅）；' +
      '（2）数 A ∪ B = Ω 且 A ∩ B 恰含一个样本点的（B 必含 Aᶜ 的 5 个点，再从 A 里恰取 1 个，共 3 个）。',
  },
  compute() {
    // p1
    const omega1 = coinStrings(5);
    if (omega1.length !== 32) throw new Error('p1 样本空间的大小不对');
    const A1 = eventOf(omega1, (w) => [...w].filter((ch) => ch === '1').length === 2);
    const B1 = eventOf(omega1, (w) => w[0] === '1');
    const p1 = union(A1, B1).size;
    if (A1.size !== 10 || B1.size !== 16 || intersection(A1, B1).size !== 4) throw new Error('p1 的 |A|、|B|、|A∩B| 和手算的不一致');
    if (p1 !== A1.size + B1.size - intersection(A1, B1).size) throw new Error('p1 容斥核对不一致');

    // p2
    const p2Results = P2_PAIRS.map(([f, g]) => {
      const a = eventOf(DICE, dicePred(f));
      const b = eventOf(DICE, dicePred(g));
      return mutuallyExclusive(a, b) && !complementary(DICE, a, b);
    });
    // 反例、旁证核对
    if (!eventOf(DICE, dicePred(P2_PAIRS[2][0])).has('2,2') || !eventOf(DICE, dicePred(P2_PAIRS[2][1])).has('2,2'))
      throw new Error('p2 C 的公共点 (2,2) 没起作用');
    const dUnion = union(eventOf(DICE, dicePred(P2_PAIRS[3][0])), eventOf(DICE, dicePred(P2_PAIRS[3][1])));
    if (dUnion.has('5,1')) throw new Error('p2 D 的 (5,1) 应两个都不属于');
    const p2 = trueOptions(p2Results);

    // p3
    const cases: [boolean, boolean, boolean][] = [];
    for (let m = 0; m < 8; m++) cases.push([(m & 4) !== 0, (m & 2) !== 0, (m & 1) !== 0]);
    const p3Results = P3_OPTIONS.map((opt) => cases.every(([a, b, c]) => opt(a, b, c) === atMostTwo(a, b, c)));
    const p3Concrete = p3OnConcreteSets();
    if (p3Results.some((r, i) => r !== p3Concrete[i])) throw new Error('p3 两种算法不一致');
    if (P3_OPTIONS[0](false, false, false)) throw new Error('p3 A 的反例没起作用');
    if (P3_OPTIONS[2](true, false, true)) throw new Error('p3 C 的反例没起作用');
    const p3 = trueOptions(p3Results);

    // p4
    const omega4 = ['0', '1', '2', '3', '4', '5', '6', '7'];
    const A4: Event = new Set(['0', '1', '2']);
    let disjointCount = 0;
    let coverOneCount = 0;
    for (let mask = 0; mask < 1 << 8; mask++) {
      const B: Event = new Set(omega4.filter((_, k) => (mask >> k) & 1));
      if (mutuallyExclusive(A4, B)) disjointCount++;
      if (union(A4, B).size === 8 && intersection(A4, B).size === 1) coverOneCount++;
    }
    if (disjointCount !== 2 ** 5 || coverOneCount !== 3) throw new Error('p4 枚举的结果和手算的不一致');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: [disjointCount, coverOneCount] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
