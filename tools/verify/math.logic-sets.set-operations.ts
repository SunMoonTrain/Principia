// 独立验算 math.logic-sets.set-operations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.set-operations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限集合（元素可以是整数，也可以是集合）的一个小模型 ----

/** 一个元素：整数，或者一个有限集合。 */
type Elem = number | FinSet;

/** 有限集合：用排好序、去了重的元素表示，这样「相等」就是规范写法相同。 */
interface FinSet {
  kind: 'set';
  elems: Elem[];
}

/** 元素的规范写法：整数写成数字，集合写成花括号里排好序、去重的元素。 */
function key(e: Elem): string {
  if (typeof e === 'number') return String(e);
  return '{' + e.elems.map(key).join(',') + '}';
}

/** 按列举法造一个集合：不计顺序、不计重复。 */
function set(...elems: Elem[]): FinSet {
  const byKey = new Map<string, Elem>();
  for (const e of elems) byKey.set(key(e), e);
  const sorted = [...byKey.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([, e]) => e);
  return { kind: 'set', elems: sorted };
}

const EMPTY = set();

/** x ∈ A。 */
function member(x: Elem, a: FinSet): boolean {
  const k = key(x);
  return a.elems.some((e) => key(e) === k);
}

/** 两个集合相等：规范写法相同（等价于互相包含）。 */
function equal(a: FinSet, b: FinSet): boolean {
  return key(a) === key(b);
}

/** 并集、交集、差集都照定义逐元素判断。 */
function union(a: FinSet, b: FinSet): FinSet {
  return set(...a.elems, ...b.elems);
}
function intersection(a: FinSet, b: FinSet): FinSet {
  return set(...a.elems.filter((x) => member(x, b)));
}
function difference(a: FinSet, b: FinSet): FinSet {
  return set(...a.elems.filter((x) => !member(x, b)));
}
/** 相对全集 U 的补集：U ∖ A。 */
function complement(u: FinSet, a: FinSet): FinSet {
  return difference(u, a);
}

/** 一个有限集合的全部子集（按二进制掩码枚举）。 */
function subsetsOf(u: FinSet): FinSet[] {
  const n = u.elems.length;
  const out: FinSet[] = [];
  for (let mask = 0; mask < 1 << n; mask++) out.push(set(...u.elems.filter((_, i) => (mask >> i) & 1)));
  return out;
}

/** 选项序号（从 1 开始）里判为恒成立的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- p2：对任何全集 U 和 U 的任何子集 A 都成立的等式 ----

/** 检验用的全集：空集、一两三个整数，以及元素里有空集的 {∅, 1}（看 D 的 {∅} 会不会偶然对上）。 */
const P2_UNIVERSES: FinSet[] = [EMPTY, set(1), set(1, 2), set(1, 2, 3), set(EMPTY, 1)];

const P2_OPTIONS: ((u: FinSet, a: FinSet) => boolean)[] = [
  (_u, a) => equal(difference(a, EMPTY), EMPTY), // A. A ∖ ∅ = ∅
  (u, a) => equal(union(a, complement(u, a)), u), // B. A ∪ Aᶜ = U
  (_u, a) => equal(intersection(a, EMPTY), a), // C. A ∩ ∅ = A
  (_u, a) => equal(difference(a, a), set(EMPTY)), // D. A ∖ A = {∅}
  (u, a) => equal(complement(u, complement(u, a)), a), // E. (Aᶜ)ᶜ = A
];

// ---- p3：只剩一个 ∖ 键，从 A、B、C 出发算得出哪些集合 ----
// 由 A、B、C 用集合运算写出的集合，由「属于 A、B、C 的 8 种情形里，哪几种算在内」定下来，存成 8 位的数：
// 第 i 位对应的情形是「i 的二进制第 0、1、2 位各说属不属于 A、B、C」。对任何 A、B、C 都成立的等式，就是两个 8 位数相同。

function mask3(pred: (a: boolean, b: boolean, c: boolean) => boolean): number {
  let m = 0;
  for (let i = 0; i < 8; i++) if (pred((i & 1) !== 0, (i & 2) !== 0, (i & 4) !== 0)) m |= 1 << i;
  return m;
}

const P3_START = [mask3((a) => a), mask3((_a, b) => b), mask3((_a, _b, c) => c)];

const P3_OPTIONS: number[] = [
  mask3((a, b) => a || b), // A. A ∪ B
  mask3((a, b) => a && b), // B. A ∩ B
  mask3((a, b, c) => (a || b) && !c), // C. (A ∪ B) ∖ C
  mask3((a, b) => (a && !b) || (b && !a)), // D. (A ∖ B) ∪ (B ∖ A)
  mask3((a, b, c) => (a && b) || (a && c)), // E. (A ∩ B) ∪ (A ∩ C)
];

/** 从开头三个出发，反复按 ∖，直到手里不再多出新的集合。 */
function closureUnderDifference(start: number[]): Set<number> {
  const have = new Set(start);
  let grew = true;
  while (grew) {
    grew = false;
    for (const x of [...have])
      for (const y of [...have]) {
        const d = x & ~y;
        if (!have.has(d)) {
          have.add(d);
          grew = true;
        }
      }
  }
  return have;
}

// ---- p4：四个集合的交至少有多大 ----

const P4_PERCENT = [70, 75, 80, 85];

/** 第一种办法：100 个人，逐个添集合。交有 i 个人时，再和 s 个人的集合相交，可能的人数是 max(0, i+s−100) 到 min(i, s)。 */
function possibleIntersections(sizes: number[], n: number): Set<number> {
  let now = new Set([n]);
  for (const s of sizes) {
    const next = new Set<number>();
    for (const i of now) for (let k = Math.max(0, i + s - n); k <= Math.min(i, s); k++) next.add(k);
    now = next;
  }
  return now;
}

export const verification: Verification = {
  lesson: 'math.logic-sets.set-operations',
  notes: {
    p1:
      '把 U = {1,…,20}、A（2 的倍数）、B（3 的倍数）存成有限集合，按定义算 A ∪ B 和它在 U 里的补集 U ∖ (A ∪ B)，数元素个数；' +
      '另用容斥核对：|A| = 10、|B| = 6、|A ∩ B| = 3（6 的倍数），20 − (10 + 6 − 3) = 7，补集是 {1,5,7,11,13,17,19}。',
    p2:
      '在 5 个全集 U = ∅、{1}、{1,2}、{1,2,3}、{∅,1} 上枚举 U 的每个子集 A（共 1+2+4+8+4 = 19 组），五个等式逐组按定义算两边、比较是否相等，组组都成立的才算。' +
      '反例：A 取 A = {1}（A ∖ ∅ = {1} ≠ ∅），C 取 A = {1}（A ∩ ∅ = ∅ ≠ {1}），D 任何 A 都不成立（A ∖ A = ∅，而 {∅} 有一个元素 ∅）；' +
      'A、C 只在 A = ∅ 时成立（U = ∅ 时 A 只能是 ∅），所以要用非空的 A 才找得到反例。',
    p3:
      '一个由 A、B、C 写出的集合，用「属于 A、B、C 的 8 种情形里哪几种算在内」记成 8 位的数。从 A、B、C 三个数出发，反复做 x ∖ y，直到不再多出新的（闭包），看选项在不在里面。' +
      '另一种办法：算得出的都是 A、B、C 中某一个的子集，选项 A、C、D 在 A = {1}、B = {2}、C = ∅ 时等于 {1,2}，不满足；' +
      'B、E 用有限集合照写出的按法 A∖(A∖B)、A∖((A∖B)∖C) 在 {1,2,3} 的 512 组子集上逐组核对。',
    p4:
      '两种办法。一，设 100 个人，逐个添集合，把交的人数的全部可能递推出来（交有 i 人，再和 s 人的集合相交，人数可以是 max(0, i+s−100) 到 min(i, s) 里的任何整数），取最小的。' +
      '二，补集占 30%、25%、20%、15%，并起来至多 90%，交至少 10%；再照这个排法造出 100 个人（每人至多缺一样），逐人核对四个百分数和四样全占的人数。',
  },
  compute() {
    // p1
    const U1 = set(...Array.from({ length: 20 }, (_, i) => i + 1));
    const A1 = set(...U1.elems.filter((x) => (x as number) % 2 === 0));
    const B1 = set(...U1.elems.filter((x) => (x as number) % 3 === 0));
    const comp1 = complement(U1, union(A1, B1));
    const p1 = comp1.elems.length;
    const byInclusionExclusion = U1.elems.length - (A1.elems.length + B1.elems.length - intersection(A1, B1).elems.length);
    if (p1 !== byInclusionExclusion) throw new Error('p1 逐元素数出的个数和容斥算的不一致');
    if (key(comp1) !== key(set(1, 5, 7, 11, 13, 17, 19))) throw new Error('p1 的补集和手算的不一致');

    // p2
    const p2Results = P2_OPTIONS.map((opt) => P2_UNIVERSES.every((u) => subsetsOf(u).every((a) => opt(u, a))));
    // 反例核对：A、C 在 A = {1} 时不成立，D 对 A = ∅ 也不成立
    if (P2_OPTIONS[0](set(1), set(1))) throw new Error('p2 A 的反例没起作用');
    if (P2_OPTIONS[2](set(1), set(1))) throw new Error('p2 C 的反例没起作用');
    if (P2_OPTIONS[3](EMPTY, EMPTY)) throw new Error('p2 D 的反例没起作用');
    const p2 = trueOptions(p2Results);

    // p3
    const reach = closureUnderDifference(P3_START);
    const p3Results = P3_OPTIONS.map((m) => reach.has(m));
    // 另一种办法：必要条件「是某一个的子集」，充分性用写出的按法
    for (const m of reach) if (!P3_START.some((s) => (m & ~s) === 0)) throw new Error('p3 算得出的集合应是 A、B、C 之一的子集');
    P3_OPTIONS.forEach((m, i) => {
      if (P3_START.some((s) => (m & ~s) === 0) !== p3Results[i]) throw new Error(`p3 选项 ${i + 1} 两种办法不一致`);
    });
    const subs3 = subsetsOf(set(1, 2, 3));
    for (const a of subs3)
      for (const b of subs3)
        for (const c of subs3) {
          if (!equal(difference(a, difference(a, b)), intersection(a, b))) throw new Error('p3 B 的按法不对');
          if (!equal(difference(a, difference(difference(a, b), c)), union(intersection(a, b), intersection(a, c))))
            throw new Error('p3 E 的按法不对');
        }
    const [ax, bx, cx] = [set(1), set(2), EMPTY];
    const both = set(1, 2);
    if (
      !equal(union(ax, bx), both) ||
      !equal(difference(union(ax, bx), cx), both) ||
      !equal(union(difference(ax, bx), difference(bx, ax)), both)
    )
      throw new Error('p3 A、C、D 的反例不对');
    const p3 = trueOptions(p3Results);

    // p4
    const p4 = Math.min(...possibleIntersections(P4_PERCENT, 100));
    const lacking = P4_PERCENT.map((s) => 100 - s);
    if (100 - lacking.reduce((x, y) => x + y, 0) !== p4) throw new Error('p4 两种办法不一致');
    // 造出这 100 个人：依次让 30、25、20、15 个人缺一样，互不重叠
    const people = lacking.flatMap((count, which) => Array.from({ length: count }, () => [0, 1, 2, 3].map((k) => k !== which)));
    while (people.length < 100) people.push([true, true, true, true]);
    if (people.length !== 100) throw new Error('p4 造出的人数不是 100');
    P4_PERCENT.forEach((s, k) => {
      if (people.filter((q) => q[k]).length !== s) throw new Error('p4 造出的例子和题面的百分数不符');
    });
    if (people.filter((q) => q.every(Boolean)).length !== p4) throw new Error('p4 造出的例子没有取到最小');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
