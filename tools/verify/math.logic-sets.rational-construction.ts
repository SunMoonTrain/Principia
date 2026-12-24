// 独立验算 math.logic-sets.rational-construction 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.rational-construction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- 整数对 (a, b)，b ≠ 0；等价关系 (a, b) ~ (c, d) ⇔ ad = bc，只用整数的加、减、乘 ----

type Pair = [number, number];

function valid(p: Pair): boolean {
  return Number.isSafeInteger(p[0]) && Number.isSafeInteger(p[1]) && p[1] !== 0;
}
function equiv(p: Pair, q: Pair): boolean {
  if (!valid(p) || !valid(q)) throw new Error(`第二个分量是 0 的不是有理数的代表元：${showPair(p)} ${showPair(q)}`);
  return p[0] * q[1] === p[1] * q[0];
}
/** 有理数加法的规定，在代表元上算：(ad + bc, bd)。 */
function plus(p: Pair, q: Pair): Pair {
  return [p[0] * q[1] + p[1] * q[0], p[1] * q[1]];
}
/** 把代表元的第二个分量换成正的：(a, b) ~ (−a, −b)。 */
function positive(p: Pair): Pair {
  return p[1] > 0 ? p : [-p[0] + 0, -p[1]];
}
/** 大小：先换成第二个分量为正的代表元，再看 ad < bc。 */
function less(p: Pair, q: Pair): boolean {
  const [a, b] = positive(p);
  const [c, d] = positive(q);
  return a * d < b * c;
}
function gcd(x: number, y: number): number {
  let a = Math.abs(x);
  let b = Math.abs(y);
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}
/** 另一种算法：约成既约分数、分母取正，作为类的名字。 */
function reducedName(p: Pair): string {
  const [a, b] = positive(p);
  const g = gcd(a, b);
  return `${a / g + 0}/${b / g}`;
}
function showPair(p: Pair): string {
  return `(${p[0]},${p[1]})`;
}

// ---- p3：换代表元，结果变不变 ----

const N3 = 8;
const PAIRS: Pair[] = [];
for (let a = -N3; a <= N3; a++) for (let b = -N3; b <= N3; b++) if (b !== 0) PAIRS.push([a, b]);

/** 样本里所有等价的两对逐一比较结果；不相同就返回这两对。 */
function fails<T>(f: (p: Pair) => T, same: (x: T, y: T) => boolean): [Pair, Pair] | null {
  for (const p of PAIRS) for (const q of PAIRS) if (equiv(p, q) && !same(f(p), f(q))) return [p, q];
  return null;
}

const optA = (p: Pair): Pair => [p[0] + p[1], p[1]];
const optB = (p: Pair): Pair => [p[0] + 1, p[1]];
const optC = (p: Pair): Pair => [p[0] * p[1], p[0] * p[0] + p[1] * p[1]];
const optD = (p: Pair): Pair => [Math.abs(p[0]), p[1]];
/** ab 除以 2 的余数，取 0 或 1（避开 JS 的 % 对负数给负余数）。 */
const optE = (p: Pair): number => (((p[0] * p[1]) % 2) + 2) % 2;

// ---- p4：40 个有序对 ----

const P4: Pair[] = [];
for (const a of [-2, -1, 0, 1, 2]) for (const b of [-4, -3, -2, -1, 1, 2, 3, 4]) P4.push([a, b]);

/** 照等价关系把有序对分成类：每一对放进和它等价的第一个已有类，没有就新开一类。 */
function classesOf(ps: Pair[]): Pair[][] {
  const classes: Pair[][] = [];
  for (const p of ps) {
    const c = classes.find((cl) => equiv(cl[0], p));
    if (c) c.push(p);
    else classes.push([p]);
  }
  return classes;
}

export const verification: Verification = {
  lesson: 'math.logic-sets.rational-construction',
  notes: {
    p1:
      '把 −8..8 的全部有序对照 ~ 分类，逐类看有没有 a<b 的、有没有 a>b 的代表元，再和五个选项的说法比，恰好一个全合；' +
      '另由 (a,b)~(−a,−b) 和「a=b 当且仅当同类于 (1,1)」核对，这两条对所有整数对成立。',
    p2:
      '照本节的加法算四份的总和 9/8，妻子的 1/8 乘它的倒数再约分，72 换成 72·(9/8)；' +
      '另照题面的捷径，公分母取 24、72 各写出四个分子，逐个试换成几时四份之和才等价于 (1,1)，各恰好一个（27、81），妻子都得 1/9。',
    p3:
      '样本取 −8..8 的全部整数对（第二个分量不为 0），对每一对等价的代表元比较结果。判「是」的另核对结果只依赖比值：' +
      'A 的值是 x+1，C 的值是 x/(x²+1)（第二个分量 a²+b² 因 b≠0 总不是 0），所以对所有整数对成立。' +
      '判「否」的反例：B 取 (0,1)~(0,2)，得 (1,1) 和 (1,2)；D 取 (1,1)~(−1,−1)，得 (1,1) 和 (1,−1)；E 取 (1,1)~(2,2)，得 1 和 0。',
    p4:
      '照定义把 40 个有序对分成等价类数个数，另用既约分数的名字去重核对；再换成第二个分量为正的代表元、用 ad < bc 数小于 [(1,2)] 的类，' +
      '每一类的全部代表元都判一遍（结果要一致），另用浮点比值核对。',
  },
  compute() {
    // p1
    // 做法一：样本里的有序对照 ~ 分类，看每一类有没有 a < b 的、有没有 a > b 的
    const odd = new Map<string, boolean>();
    for (const cl of classesOf(PAIRS)) odd.set(reducedName(cl[0]), cl.some(([a, b]) => a < b) && cl.some(([a, b]) => a > b));
    // 五个选项各说「哪些有理数会出怪事」，和样本里的每一类逐个比
    const claims: ((name: string) => boolean)[] = [
      (s) => s === '-1/1',
      (s) => s !== '1/1' && s !== '0/1',
      (s) => s.startsWith('-'),
      (s) => s !== '1/1',
      () => true,
    ];
    const fits = trueOptions(claims.map((c) => [...odd].every(([name, v]) => c(name) === v)));
    if (fits.length !== 1) throw new Error(`p1 合乎样本的选项有 ${fits.length} 个`);
    // 做法二：(a, b) 和 (−a, −b) 同类，a ≠ b 时大小正好相反；a = b 当且仅当和 (1, 1) 同类
    for (const p of PAIRS) {
      const q: Pair = [-p[0], -p[1]];
      if (!equiv(p, q) || p[0] < p[1] !== q[0] > q[1]) throw new Error('p1 变号以后大小应相反');
      if ((p[0] === p[1]) !== equiv(p, [1, 1])) throw new Error('p1 a = b 应当只表示 1');
      if (odd.get(reducedName(p)) !== (p[0] !== p[1])) throw new Error('p1 的两种算法不一致');
    }
    const p1 = fits;

    // p2
    // 做法一：照本节的加法算四份的总和，妻子的一份乘总和的倒数，再约分
    const shares: Pair[] = [[1, 8], [2, 3], [1, 6], [1, 6]];
    const total = shares.reduce((s, p) => plus(s, p));
    if (reducedName(total) !== '9/8') throw new Error(`p2 的总和是 ${reducedName(total)}`);
    const wife = reducedName([shares[0][0] * total[1], shares[0][1] * total[0]]);
    if (!wife.startsWith('1/')) throw new Error(`p2 妻子的一份是 ${wife}`);
    const p2 = [Number(wife.slice(2)), (72 * total[0]) / total[1]];
    // 做法二：照题面的捷径，分子不动，逐个试公分母换成几时四份之和才是 1
    const shortcut = (n: number): [number, string] => {
      const parts = shares.map(([a, b]) => (a * n) / b);
      const fit: number[] = [];
      for (let m = 1; m <= 200; m++) if (equiv(parts.map((k): Pair => [k, m]).reduce((s, p) => plus(s, p)), [1, 1])) fit.push(m);
      if (fit.length !== 1) throw new Error(`p2 公分母 ${n} 有 ${fit.length} 种换法`);
      return [fit[0], reducedName([parts[0], fit[0]])];
    };
    const [m24, w24] = shortcut(24);
    const [m72, w72] = shortcut(72);
    if (m24 !== 27 || m72 !== p2[1] || w24 !== wife || w72 !== wife) throw new Error('p2 的两种算法不一致');

    // p3
    const results = [
      fails(optA, equiv),
      fails(optB, equiv),
      fails(optC, equiv),
      fails(optD, equiv),
      fails(optE, (x, y) => x === y),
    ];
    const p3 = trueOptions(results.map((f) => f === null));
    // 五条规定的值都合法（第二个分量不为 0；E 只取 0、1）
    for (const p of PAIRS) {
      for (const f of [optA, optB, optC, optD]) if (!valid(f(p))) throw new Error(`p3 在 ${showPair(p)} 处的值不合法`);
      if (optE(p) !== 0 && optE(p) !== 1) throw new Error('p3 E 的值应是 0 或 1');
    }
    // 判「是」的只依赖比值
    for (const p of PAIRS) {
      const x = p[0] / p[1];
      if (Math.abs(optA(p)[0] / optA(p)[1] - (x + 1)) > 1e-12) throw new Error('p3 A 的值不是 x+1');
      if (Math.abs(optC(p)[0] / optC(p)[1] - x / (x * x + 1)) > 1e-12) throw new Error('p3 C 的值不是 x/(x²+1)');
    }
    // 判「否」的具体反例
    const counter: [string, Pair, Pair][] = [
      ['B', [0, 1], [0, 2]],
      ['D', [1, 1], [-1, -1]],
      ['E', [1, 1], [2, 2]],
    ];
    for (const [name, p, q] of counter) {
      if (!equiv(p, q)) throw new Error(`p3 ${name} 的反例两个代表元应等价`);
      if (name === 'B' && equiv(optB(p), optB(q))) throw new Error('p3 B 的反例没起作用');
      if (name === 'D' && equiv(optD(p), optD(q))) throw new Error('p3 D 的反例没起作用');
      if (name === 'E' && optE(p) === optE(q)) throw new Error('p3 E 的反例没起作用');
    }

    // p4
    if (P4.length !== 40) throw new Error(`p4 有 ${P4.length} 个有序对`);
    const classes = classesOf(P4);
    const names = new Set(P4.map(reducedName));
    if (names.size !== classes.length) throw new Error(`p4 分类 ${classes.length} 个，既约分数 ${names.size} 个`);
    const half: Pair = [1, 2];
    let below = 0;
    for (const cl of classes) {
      const verdicts = cl.map((p) => less(p, half));
      if (new Set(verdicts).size !== 1) throw new Error('p4 同一类的代表元比大小的结果不一致');
      if (verdicts[0] !== cl[0][0] / cl[0][1] < 0.5) throw new Error('p4 和浮点比值不一致');
      if (verdicts[0]) below++;
    }
    const p4 = [classes.length, below];

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
