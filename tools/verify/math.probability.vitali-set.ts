// 独立验算 math.probability.vitali-set 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.vitali-set.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 区间的并，端点用整数（单位 1/den），精确 ----

type Iv = [number, number]; // [a, b)，a < b

function normalize(ivs: Iv[]): Iv[] {
  const s = ivs.filter(([a, b]) => a < b).sort((x, y) => x[0] - y[0]);
  const out: Iv[] = [];
  for (const [a, b] of s) {
    const last = out[out.length - 1];
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

/** 首尾相接的平移：[0, den) 上的区间并整体加 q（0 ≤ q < den），超出 den 的部分减 den。 */
function shift(ivs: Iv[], q: number, den: number): Iv[] {
  const res: Iv[] = [];
  for (const [a, b] of ivs) {
    const lo = a + q;
    const hi = b + q;
    if (hi <= den) res.push([lo, hi]);
    else if (lo >= den) res.push([lo - den, hi - den]);
    else res.push([lo, den], [0, hi - den]);
  }
  return normalize(res);
}

function intersect(x: Iv[], y: Iv[]): Iv[] {
  const res: Iv[] = [];
  for (const [a, b] of x) for (const [c, d] of y) res.push([Math.max(a, c), Math.min(b, d)]);
  return normalize(res);
}

const len = (ivs: Iv[]): number => normalize(ivs).reduce((s, [a, b]) => s + b - a, 0);

// ---- p2：有限的模型 ----
// [0,1) 换成 Z_12（k 表示 k/12），「有理数」换成子群 H = {0, 3, 6, 9}（含 1/2 对应的 6）。
// 等价类是 H 的陪集 {0,3,6,9}、{1,4,7,10}、{2,5,8,11}；「维塔利集」是每个陪集各取一个元素的集合，共 4^3 = 64 种取法。
// 原题里有理数的类就是 0 所在的类，1/2 是有理数，每个类在 [0,1/2) 和 [1/2,1) 里都有数（类里有 x 就有 x⊕1/2）；
// 模型保留了这几条：H 是 0 的类、6 ∈ H、x 和 x+6 同类且一个在 {0..5}、一个在 {6..11}。
// 逐条在 64 种取法上判，「不管怎样取都成立」要 64 种都成立。

function p2Choices(): number[] {
  const N = 12;
  const H = [0, 3, 6, 9];
  const cosets = [0, 1, 2].map((r) => H.map((h) => (r + h) % N));
  const half = 6;
  const all: number[][] = [];
  for (const a of cosets[0]) for (const b of cosets[1]) for (const c of cosets[2]) all.push([a, b, c]);
  if (all.length !== 64) throw new Error('取法个数不对');
  const isTransversal = (S: number[]): boolean =>
    S.length === 3 && cosets.every((C) => S.filter((x) => C.includes(x)).length === 1);
  const opts: ((V: number[]) => boolean)[] = [
    (V) => V.includes(0), // A
    (V) => V.some((x) => x < half), // B：和 [0, 1/2) 有公共元素
    (V) => V.filter((x) => H.includes(x)).length === 1, // C：恰有一个「有理数」
    (V) => {
      const W = V.map((x) => (x + half) % N);
      return V.every((x) => !W.includes(x));
    }, // D
    (V) => isTransversal(V.map((x) => (x + half) % N)), // E
  ];
  const res: number[] = [];
  opts.forEach((f, i) => {
    const always = all.every(f);
    // B 的反例要真存在：全取在上半圈的取法
    if (i === 1 && always) throw new Error('模型里 B 竟然总成立');
    if (always) res.push(i + 1);
  });
  return res;
}

// ---- p3：8 块转动拷贝两两不相交、铺满，长度都相等，8c = 1；甲 3 块 ----
// 另拿两个具体的 B 核对：B = [0, 1/8)，和散开的 B = [0, 1/16) ∪ [9/16, 10/16)（单位 1/16）。

function p3(): number {
  const den = 16;
  const Bs: Iv[][] = [
    [[0, 2]],
    [
      [0, 1],
      [9, 10],
    ],
  ];
  const vals: number[] = [];
  for (const B of Bs) {
    const copies = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => shift(B, 2 * k, den));
    // 两两不相交、并起来是整个 [0, den)
    for (let i = 0; i < 8; i++)
      for (let j = i + 1; j < 8; j++) if (len(intersect(copies[i], copies[j])) !== 0) throw new Error('p3 的 B 拷贝相交');
    if (len(copies.flat()) !== den) throw new Error('p3 的拷贝没铺满');
    // 甲：B、B⊕1/4（k = 2）、B⊕5/8（k = 5）
    vals.push(len([...copies[0], ...copies[2], ...copies[5]]) / den);
  }
  const general = 3 * (1 / 8); // 每块长度 c，8c = 1
  for (const v of vals) if (Math.abs(v - general) > 1e-12) throw new Error('p3 具体例子和一般推理不一致');
  return general;
}

// ---- p4：在一组检验集合、检验集合列上逐项找反例 ----
// 集合只记两样：元素个数（无限记 Infinity）、含不含 0。
interface SetD {
  size: number;
  has0: boolean;
}
type Ell = (A: SetD) => number;

const ells: Ell[] = [
  (A) => (A.has0 ? 1 : 0), // A
  (A) => (A.size === Infinity ? 1 : 0), // B
  (A) => (A.size === Infinity ? 1 : A.size), // C
  () => 0, // D
  (A) => A.size, // E（无限集记 +∞）
];

// (ii) 的检验：(集合, 平移以后的集合)
const shiftTests: [SetD, SetD][] = [
  [{ size: 1, has0: true }, { size: 1, has0: false }], // {0} ⊕ 1/2 = {1/2}
  [{ size: 2, has0: false }, { size: 2, has0: true }], // {1/4, 1/2} ⊕ 1/2 = {3/4, 0}
  [{ size: Infinity, has0: true }, { size: Infinity, has0: false }], // [0, 1/2) ⊕ 1/4 = [1/4, 3/4)
  [{ size: Infinity, has0: false }, { size: Infinity, has0: false }],
];

// (iii) 的检验：一列两两不相交的集合（有限的一段 + 之后无穷多个重复项），以及它们的并
interface FamilyTest {
  name: string;
  head: SetD[];
  tail: SetD | null; // 之后无穷多项都是这样的集合；null 表示之后全是空集
  union: SetD;
}
const empty: SetD = { size: 0, has0: false };
const famTests: FamilyTest[] = [
  { name: '空集的一列', head: [], tail: null, union: empty },
  { name: '{0}, {1/2}', head: [{ size: 1, has0: true }, { size: 1, has0: false }], tail: null, union: { size: 2, has0: true } },
  {
    name: '[0,1/2), [1/2,1)',
    head: [
      { size: Infinity, has0: true },
      { size: Infinity, has0: false },
    ],
    tail: null,
    union: { size: Infinity, has0: true },
  },
  { name: '单点 {1/(n+1)} 的一列', head: [], tail: { size: 1, has0: false }, union: { size: Infinity, has0: false } },
  { name: '{0}, 然后一列单点', head: [{ size: 1, has0: true }], tail: { size: 1, has0: false }, union: { size: Infinity, has0: true } },
];

function familySum(ell: Ell, f: FamilyTest): number {
  // 约定：有一项是 +∞ 或级数发散，和记 +∞
  let s = 0;
  for (const A of [...f.head, empty]) {
    const v = ell(A);
    if (v === Infinity) return Infinity;
    s += v;
  }
  if (f.tail) {
    const v = ell(f.tail);
    if (v === Infinity) return Infinity;
    if (v > 0) return Infinity; // 常数正项的级数发散
  }
  return s;
}

function p4(): number[] {
  const res: number[] = [];
  ells.forEach((ell, i) => {
    const okII = shiftTests.every(([A, B]) => ell(A) === ell(B));
    const okIII = famTests.every((f) => familySum(ell, f) === ell(f.union));
    if (okII && okIII) res.push(i + 1);
  });
  return res;
}

export const verification: Verification = {
  lesson: 'math.probability.vitali-set',
  notes: {
    p1: '单位取 1/100：A = [10,40) ∪ [60,70)，首尾相接地加 55 得 [65,95) ∪ [15,25)，逐段求交，长度和除以 100。',
    p2: '有限模型 Z_12、子群 H = {0,3,6,9} 当「有理数」，枚举每个陪集各取一个的 64 种取法，逐条看是否总成立（B 的反例是全取在 6..11 里）。',
    p3: '8 块长度都是 c（平移不变），两两不相交、并为全体，可数可加（后面补空集）给 8c = 1，甲 3 块得 3/8；另用 B = [0,1/8) 和散开的 [0,1/16) ∪ [9/16,10/16) 两个具体例子核对。',
    p4: '集合只记元素个数和含不含 0；(ii) 用 {0}⊕1/2、[0,1/2)⊕1/4 等检验，(iii) 用两个不相交的无限集、一列单点等检验，和按题面约定（有 +∞ 项或发散记 +∞）。',
  },
  compute() {
    const den = 100;
    const A: Iv[] = [
      [10, 40],
      [60, 70],
    ];
    const p1 = len(intersect(A, shift(A, 55, den))) / den;
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2Choices() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: p4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
