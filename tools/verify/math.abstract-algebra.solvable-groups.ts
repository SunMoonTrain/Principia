// 独立验算 math.abstract-algebra.solvable-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.solvable-groups.ts
//
// 置换一律写成「x 去 p[x]」的数组，下标从 0 起；乘积 στ = σ∘τ，先做右边的 τ（本领域的约定）。
// 可解与否不引讲解的定理：直接穷举换位子、求它们生成的子群，一次次取下去，看降不降到一个元素。
//
// 另外顺带核讲解、例题、图里的事实（不对时直接抛错），见 checkLesson()、checkExamples()、checkFigures()。
// 难题、思考题里的数在 checkHard() 里，那一段是读过 problems.yaml 以后补的，不参与比对。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

type Perm = number[];

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(what);
}

const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const identity = (n: number): Perm => Array.from({ length: n }, (_, i) => i);
const keyOf = (p: Perm): string => p.join(',');
const same = (a: Perm, b: Perm): boolean => keyOf(a) === keyOf(b);
const isId = (p: Perm): boolean => p.every((x, i) => x === i);

function inverse(p: Perm): Perm {
  const q: Perm = p.slice();
  p.forEach((x, i) => (q[x] = i));
  return q;
}

/** [a, b] = a b a⁻¹ b⁻¹。 */
const comm = (a: Perm, b: Perm): Perm => compose(compose(a, b), compose(inverse(a), inverse(b)));

/** S_n 里若干轮换之积（题面、讲解里从 1 起的编号），最右边的先做。 */
function cyc(n: number, ...cycles: number[][]): Perm {
  let p = identity(n);
  for (let c = cycles.length - 1; c >= 0; c--) {
    const q = identity(n);
    cycles[c].forEach((a, i) => (q[a - 1] = cycles[c][(i + 1) % cycles[c].length] - 1));
    p = compose(q, p);
  }
  return p;
}

function allPerms(n: number): Perm[] {
  const out: Perm[] = [];
  const rec = (pre: number[], rest: number[]): void => {
    if (rest.length === 0) out.push(pre);
    rest.forEach((x, i) => rec([...pre, x], [...rest.slice(0, i), ...rest.slice(i + 1)]));
  };
  rec([], identity(n));
  return out;
}

/** 生成的子群的全部元素。 */
function closure(n: number, gens: Perm[]): Perm[] {
  const seen = new Set<string>([keyOf(identity(n))]);
  const list: Perm[] = [identity(n)];
  for (let i = 0; i < list.length; i++) {
    for (const g of gens) {
      const h = compose(g, list[i]);
      const k = keyOf(h);
      if (!seen.has(k)) {
        seen.add(k);
        list.push(h);
      }
    }
  }
  return list;
}

/** 照定义：全部换位子的不同值（不只是生成元的）。 */
function commutatorSet(G: Perm[]): Perm[] {
  const m = new Map<string, Perm>();
  for (const a of G) for (const b of G) {
    const c = comm(a, b);
    m.set(keyOf(c), c);
  }
  return [...m.values()];
}

const derived = (G: Perm[]): Perm[] => closure(G[0].length, commutatorSet(G));

/** 导出列各项的元素个数，到不再变小为止。 */
function derivedOrders(G: Perm[]): number[] {
  const out = [G.length];
  let H = G;
  for (;;) {
    const D = derived(H);
    if (D.length === H.length) return out;
    out.push(D.length);
    H = D;
  }
}

const isSolvable = (G: Perm[]): boolean => derivedOrders(G).at(-1) === 1;

const isEven = (p: Perm): boolean => {
  let c = 0;
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) c++;
  return c % 2 === 0;
};

const sameSet = (A: Perm[], B: Perm[]): boolean => {
  const s = new Set(A.map(keyOf));
  return A.length === B.length && B.every((b) => s.has(keyOf(b)));
};

const isNormal = (N: Perm[], G: Perm[]): boolean => {
  const s = new Set(N.map(keyOf));
  return G.every((g) => N.every((x) => s.has(keyOf(compose(compose(g, x), inverse(g))))));
};

/* ---------- p1：照四步真的走 ---------- */

function p1(): number[] {
  // 人的状态：位置 (x, y)、朝向角（度，逆时针为正，左转加 90）。
  let x = 0;
  let y = 0;
  let deg = 0;
  const go = (d: number): void => {
    x += d * Math.cos((deg * Math.PI) / 180);
    y += d * Math.sin((deg * Math.PI) / 180);
  };
  const dist: number[] = [];
  for (let k = 1; k <= 10; k++) {
    go(1);
    deg += 90;
    go(-1);
    deg -= 90;
    dist.push(Math.hypot(x, y));
  }
  return [dist[0], dist[9]];
}

/* ---------- p2：五种规矩，群按「座位的置换」真的造出来 ---------- */

/** blocks 张桌子、每张 size 个座位，原来同桌的始终同桌：先换桌子，再在各桌里换。 */
function wreath(blocks: number, size: number): Perm[] {
  const inner = allPerms(size);
  const out: Perm[] = [];
  for (const top of allPerms(blocks)) {
    const rec = (b: number, p: Perm): void => {
      if (b === blocks) {
        out.push(p);
        return;
      }
      for (const q of inner) rec(b + 1, [...p, ...q.map((v) => top[b] * size + v)]);
    };
    rec(0, []);
  }
  return out;
}

/** 桌子的置换：这个群到 S_blocks 的同态。 */
const onBlocks = (p: Perm, blocks: number, size: number): Perm =>
  Array.from({ length: blocks }, (_, b) => Math.floor(p[b * size] / size));

/** 全部换位子生成的子群；和 derived 同一个定义，置换编成一个整数，几千个元素也算得动。 */
function derivedFast(G: Perm[]): Perm[] {
  const n = G[0].length;
  const inv = G.map(inverse);
  const seen = new Map<number, Perm>();
  for (let i = 0; i < G.length; i++) for (let j = 0; j < G.length; j++) {
    const a = G[i];
    const b = G[j];
    const ai = inv[i];
    const bi = inv[j];
    let k = 0;
    for (let x = 0; x < n; x++) k = k * 10 + a[b[ai[bi[x]]]];
    if (!seen.has(k)) seen.set(k, comm(a, b));
  }
  // 逐个加进生成元，已经在里面的跳过，免得生成元太多。
  let H = [identity(n)];
  let has = new Set(H.map(keyOf));
  const gens: Perm[] = [];
  for (const c of seen.values()) {
    if (has.has(keyOf(c))) continue;
    gens.push(c);
    H = closure(n, gens);
    has = new Set(H.map(keyOf));
  }
  return H;
}

function p2(): number[] {
  const A = allPerms(5).filter(isEven);
  const B = wreath(4, 2);
  const C = wreath(3, 3);
  const D = wreath(5, 2);
  const S4 = allPerms(4);
  const E = S4.flatMap((a) => S4.map((b) => [...a, ...b.map((v) => v + 4)]));
  const groups = [A, B, C, D, E];
  // 选项里写的种数。B 另从 8! 种坐法里按「每对始终同坐一张沙发」筛一遍。
  assert(groups.map((G) => G.length).join() === '60,384,1296,3840,576', 'p2：选项里的种数');
  const sofa = (s: number): number => Math.floor(s / 2);
  assert(sameSet(B, allPerms(8).filter((p) => [0, 2, 4, 6].every((s) => sofa(p[s]) === sofa(p[s + 1])))), 'p2：选项 B 的群');
  for (const G of groups) assert(new Set(G.map(keyOf)).size === G.length, 'p2：有重复的换法');

  // 办法一：照定义穷举全部换位子，一次次取下去。
  const first = groups.map((G) => {
    let H = G;
    for (;;) {
      const K = derivedFast(H);
      if (K.length === H.length) return H.length === 1;
      H = K;
    }
  });
  // 办法二：拆成两层，看桌子的换法和桌子不动时的换法各自可不可解。
  const split = (G: Perm[], blocks: number, size: number): boolean => {
    const image = new Map(G.map((p) => [keyOf(onBlocks(p, blocks, size)), onBlocks(p, blocks, size)]));
    const kernel = G.filter((p) => isId(onBlocks(p, blocks, size)));
    assert(image.size * kernel.length === G.length, 'p2：核和像的个数');
    return isSolvable([...image.values()]) && isSolvable(kernel);
  };
  // A 只有一层；它的生成元的换位子已经生成整个 A，所以换位子群就是自己。
  const g = [cyc(5, [1, 2, 3]), cyc(5, [1, 4, 5]), cyc(5, [2, 4, 3])];
  const perfect = closure(5, g.flatMap((x) => g.map((y) => comm(x, y)))).length === 60;
  const second = [!perfect, split(B, 4, 2), split(C, 3, 3), split(D, 5, 2), split(E, 2, 4)];
  assert(first.join() === second.join(), 'p2：两种办法不一致');
  return first.flatMap((ok, i) => (ok ? [i + 1] : []));
}

/* ---------- p3：照题面编段 ---------- */

/** 做甲，做乙，撤回甲，撤回乙。先做的写在右边。 */
const segment = (a: Perm, b: Perm): Perm => compose(inverse(b), compose(inverse(a), compose(b, a)));

function p3(): number[] {
  // 每一层能编出来的全部结果：第 0 层是任意换法，第 k+1 层是第 k 层任取两个（可以相同）编出来的。
  let level: Perm[] = allPerms(4);
  let slips = 1;
  let moves = 1;
  while (!level.every(isId)) {
    const next = new Map<string, Perm>();
    for (const a of level) for (const b of level) {
      const s = segment(a, b);
      next.set(keyOf(s), s);
    }
    level = [...next.values()];
    slips *= 2;
    moves = 2 * (moves + moves);
    assert(slips <= 64, 'p3：没有降到底');
  }
  // 第二种读法：魔术师看过纸条以后再挑怎样配对。4 张时仍有挑不出来的纸条，所以答案不变。
  const S4 = allPerms(4);
  const stuck = (w: Perm[]): boolean => {
    for (const [i, j, k, l] of allPerms(4)) {
      if (isId(segment(segment(w[i], w[j]), segment(w[k], w[l])))) return false;
    }
    return true;
  };
  let bad = false;
  outer: for (const a of S4) for (const b of S4) for (const c of S4) for (const d of S4) {
    if (stuck([a, b, c, d])) {
      bad = true;
      break outer;
    }
  }
  assert(bad, 'p3：看过纸条再配对时，4 张就够了，题面有第二种读法');
  // 解答里那四张纸条：照次序编出 (1 2)(3 4)；怎样配对，四个杯子都不在原位。
  const w = [cyc(4, [1, 2]), cyc(4, [1, 3]), cyc(4, [1, 4]), cyc(4, [2, 3, 4])];
  assert(same(segment(w[0], w[1]), cyc(4, [1, 3, 2])) && same(segment(w[2], w[3]), cyc(4, [1, 4, 3])), 'p3：两段');
  assert(same(segment(segment(w[0], w[1]), segment(w[2], w[3])), cyc(4, [1, 2], [3, 4])), 'p3：四张纸条的结果');
  for (const [i, j, k, l] of allPerms(4)) {
    const r = segment(segment(w[i], w[j]), segment(w[k], w[l]));
    assert(r.every((x, y) => x !== y), 'p3：换个配法，应当没有一个杯子在原位');
  }
  return [slips, moves];
}

/* ---------- p4：伽罗瓦的表 ---------- */

const GALOIS_TABLE = [
  'abcde acebd aedcb adbec',
  'bcdea cebda edcba dbeca',
  'cdeab ebdac dcbae becad',
  'deabc bdace cbaed ecadb',
  'eabcd daceb baedc cadbe',
];

function p4(): number[] {
  const G = GALOIS_TABLE.flatMap((row) => row.split(' ')).map((w) => [...w].map((c) => 'abcde'.indexOf(c)));
  assert(new Set(G.map(keyOf)).size === 20, 'p4：表里应有 20 种不同的换法');
  assert(closure(5, G).length === 20, 'p4：表里的 20 种换法应是一个群');
  const D1 = derived(G);
  // 知道哪几个根（逐个试全部子集）就够：表里让它们都留在原位的换法只有「不动」一种。
  const enough = (known: number[]): boolean => G.filter((p) => known.every((x) => p[x] === x)).length === 1;
  const subsets = Array.from({ length: 32 }, (_, bits) => identity(5).filter((x) => (bits >> x) & 1));
  const need = [0, 1, 2, 3, 4, 5].find((k) => subsets.filter((K) => K.length === k).every(enough))!;
  assert(subsets.filter((K) => K.length < need).every((K) => !enough(K)), 'p4：再少一个根，哪几个都不够');
  // 另一种办法：写成 x ↦ mx + t，换位子直接用 (m, t) 算，留在原位的解方程。
  const shifts = new Set<number>();
  let most = 0;
  const inv5 = [0, 1, 3, 2, 4];
  type Affine = [number, number];
  const mul = ([m, t]: Affine, [n, u]: Affine): Affine => [(m * n) % 5, (m * u + t) % 5];
  const back = ([m, t]: Affine): Affine => [inv5[m], (5 * 5 - inv5[m] * t) % 5];
  const all: Affine[] = [1, 2, 3, 4].flatMap((m) => [0, 1, 2, 3, 4].map((t): Affine => [m, t]));
  for (const a of all) {
    // m ≠ 1 时解 (m − 1)x = −t，只有 x = −t(m − 1)⁻¹ 一个；m = 1、t ≠ 0 时没有解。
    if (a[0] !== 1) {
      const x = ((5 - a[1]) * inv5[a[0] - 1]) % 5;
      assert((a[0] * x + a[1]) % 5 === x, 'p4：解方程');
      most = 1;
    }
    for (const b of all) {
      const c = mul(mul(a, b), mul(back(a), back(b)));
      assert(c[0] === 1, 'p4：换位子的 m 应是 1');
      shifts.add(c[1]);
    }
  }
  // 不是「不动」的换法至多让 most 个字母留在原位，所以要知道 most + 1 个根。
  assert(shifts.size === D1.length && most + 1 === need, 'p4：两种办法不一致');
  return [D1.length, need];
}

/* ---------- 讲解 ---------- */

const V4 = (n: number): Perm[] => [identity(n), cyc(n, [1, 2], [3, 4]), cyc(n, [1, 3], [2, 4]), cyc(n, [1, 4], [2, 3])];

/** x1x2+x3x4 这类式子写成规范的字符串；σ 把 x_i 换成 x_{σ(i)}。 */
function pairValue(pairs: number[][], s: Perm): string {
  return pairs
    .map((p) => p.map((i) => s[i - 1] + 1).sort().join(''))
    .sort()
    .join('+');
}

function checkLesson(): void {
  const S4 = allPerms(4);
  const S3 = allPerms(3);
  const A4 = S4.filter(isEven);
  const V = V4(4);

  // 三个值、φ 是同态、满射、核是 V；(1 2) 不动 u，(2 3) 不动 w。
  const forms = [
    [[1, 2], [3, 4]],
    [[1, 3], [2, 4]],
    [[1, 4], [2, 3]],
  ];
  const names = forms.map((f) => pairValue(f, identity(4)));
  assert(new Set(S4.map((s) => pairValue(forms[0], s))).size === 3, '讲解：x1x2+x3x4 应取 3 个值');
  const phi = (s: Perm): Perm => forms.map((f) => names.indexOf(pairValue(f, s)));
  for (const s of S4) for (const t of S4) assert(same(phi(compose(s, t)), compose(phi(s), phi(t))), '讲解：φ 应是同态');
  assert(new Set(S4.map((s) => keyOf(phi(s)))).size === 6, '讲解：φ 应是满射');
  assert(sameSet(S4.filter((s) => isId(phi(s))), V), '讲解：φ 的核应是 V');
  assert(keyOf(phi(cyc(4, [1, 2]))) === '0,2,1' && keyOf(phi(cyc(4, [2, 3]))) === '1,0,2', '讲解：(1 2)、(2 3) 的像');

  // 一串子群；插进去的 N 在 V 里正规、在 A4 里不正规，(1 2 3) 的共轭跑出去。
  assert(isNormal(V, S4) && isNormal(V, A4) && isNormal(A4, S4), '讲解：三层的正规性');
  const N = [identity(4), cyc(4, [1, 2], [3, 4])];
  const g = cyc(4, [1, 2, 3]);
  assert(isNormal(N, V) && !isNormal(N, A4), '讲解：N 的正规性');
  assert(same(compose(compose(g, N[1]), inverse(g)), cyc(4, [2, 3], [1, 4])), '讲解：(1 2 3) 的共轭');

  // 换位子：[a,b]⁻¹ = [b,a]，共轭公式，[a,b] = e 当且仅当可交换。
  for (const a of S4) for (const b of S4) {
    assert(same(inverse(comm(a, b)), comm(b, a)), '讲解：换位子的逆');
    assert(isId(comm(a, b)) === same(compose(a, b), compose(b, a)), '讲解：换位子等于 e');
    assert(same(compose(comm(a, b), compose(b, a)), compose(a, b)), '讲解：ab = [a,b]ba');
    const c = (x: Perm): Perm => compose(compose(g, x), inverse(g));
    assert(same(c(comm(a, b)), comm(c(a), c(b))), '讲解：共轭公式');
  }

  // D_n：D_n' = <r²>，[r^k, s] = r^{2k}。
  for (let n = 3; n <= 12; n++) {
    const r = identity(n).map((i) => (i + 1) % n);
    const s = identity(n).map((i) => (n - i) % n);
    const pow = (k: number): Perm => identity(n).map((i) => (i + k) % n);
    const G = closure(n, [r, s]);
    assert(G.length === 2 * n, '讲解：D_n 的元素个数');
    assert(sameSet(derived(G), closure(n, [pow(2)])), '讲解：D_n 的换位子群');
    for (let k = 0; k < n; k++) assert(same(comm(pow(k), s), pow(2 * k)), '讲解：[r^k, s]');
    assert(isSolvable(G), '讲解：D_n 可解');
  }

  // 定理：3-轮换拼成 A_n；两个对换之积。
  const three = (n: number): Perm[] => {
    const out: Perm[] = [];
    for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) for (let c = 1; c <= n; c++) {
      if (a < b && a < c && b !== c) out.push(cyc(n, [a, b, c]));
    }
    return out;
  };
  for (const n of [3, 4, 5, 6]) assert(sameSet(closure(n, three(n)), allPerms(n).filter(isEven)), `讲解：A_${n} 由 3-轮换生成`);
  for (const p of S4) {
    const [a, b, c, d] = p.map((x) => x + 1);
    assert(same(cyc(4, [a, b], [a, c]), cyc(4, [a, c, b])), '讲解：(a b)(a c)');
    assert(same(cyc(4, [a, b], [c, d]), cyc(4, [a, b, c], [b, c, d])), '讲解：(a b)(c d)');
    assert(same(comm(cyc(4, [a, b]), cyc(4, [a, c])), cyc(4, [a, b, c])), '讲解：[(a b),(a c)]');
    assert(same(comm(cyc(4, [a, b, c]), cyc(4, [a, b, d])), cyc(4, [a, b], [c, d])), '讲解：[(a b c),(a b d)]');
    // 只有四个元素时，不动 b、p 而把 a 送到 c 的只有 (a c)（这里 p = d）。
    const ys = S4.filter((y) => y[b - 1] === b - 1 && y[d - 1] === d - 1 && y[a - 1] === c - 1);
    assert(ys.length === 1 && same(ys[0], cyc(4, [a, c])) && !isEven(ys[0]), '讲解：四个元素时 y 只能是 (a c)');
  }
  assert(sameSet(derived(S4), A4) && sameSet(derived(A4), V) && derived(V).length === 1, '讲解：S4 的导出列');
  assert(derivedOrders(S3).join() === '6,3,1', '讲解：S3 可解');

  // 定理：3-轮换是两个 3-轮换的换位子（S5、S6 里全部取法）。
  for (const n of [5, 6]) {
    for (const s of allPerms(n)) {
      const [a, b, c, p, q] = s.map((x) => x + 1);
      assert(same(cyc(n, [a, b, c]), comm(cyc(n, [a, b, p]), cyc(n, [a, c, q]))), '讲解：3-轮换是换位子');
      assert(same(cyc(n, [a, b, p], [p, b, c]), cyc(n, [a, b, c])), '讲解：(a b p)(p b c)');
    }
  }
  const S5 = allPerms(5);
  const A5 = S5.filter(isEven);
  assert(sameSet(derived(S5), A5) && sameSet(derived(A5), A5), "讲解：S5' = A5，A5' = A5");
  // A6' = A6：3-轮换都是 A6 里的换位子，所以只取它们生成的子群就够。
  assert(closure(6, three(6)).length === 360, "讲解：A6' = A6");

  // 误区 2：S4、S5 里换位子的全体恰好就是换位子群。
  assert(commutatorSet(S4).length === 12 && commutatorSet(S5).length === 60, '误区：S4、S5 的换位子');
}

/* ---------- 例题 ---------- */

function checkExamples(): void {
  const i5 = cyc(5, [1, 2], [3, 4]);
  const k5 = cyc(5, [2, 4, 5]);
  assert(same(compose(i5, k5), cyc(5, [1, 2, 3, 4, 5])), '例 1：ικ 是 5-轮换');
  const G5 = closure(5, [i5, k5]);
  assert(G5.length === 60 && !isSolvable(G5), '例 1：生成 A5，不可解');
  const i4 = cyc(4, [1, 2]);
  const k4 = cyc(4, [2, 3, 4]);
  assert(same(compose(i4, k4), cyc(4, [1, 2, 3, 4])), '例 1：ικ 是 4-轮换');
  const G4 = closure(4, [i4, k4]);
  assert(G4.length === 24 && isSolvable(G4), '例 1：生成 S4，可解');
  // 交换的情形：Z_m 里 2x = 3y = 5(x+y) = 0 只有 x = y = 0；换成 4 时有不为零的解。
  const sols = (last: number): number => {
    let c = 0;
    for (let x = 0; x < 60; x++) for (let y = 0; y < 60; y++) {
      if ((2 * x) % 60 === 0 && (3 * y) % 60 === 0 && (last * (x + y)) % 60 === 0) c++;
    }
    return c;
  };
  assert(sols(5) === 1 && sols(4) === 2, '例 1：可交换时只剩 e；换成 4 时不然');

  // 例 2：S5 的子群的指数（取值个数）。由至多两个元素生成的子群全部列出，指数里没有 3、4，2 只来自 A5。
  const S5 = allPerms(5);
  const reps = new Map<string, Perm[]>();
  for (const a of S5) for (const b of S5) {
    const H = closure(5, [a, b]);
    reps.set(H.map(keyOf).sort().join(';'), H);
  }
  const index = new Set([...reps.values()].map((H) => 120 / H.length));
  assert(!index.has(3) && !index.has(4) && index.has(5) && index.has(2) && index.has(6), '例 2：S5 的子群的指数');
  assert(reps.size === 156, '例 2：S5 应有 156 个子群（都由至多两个元素生成）');
}

/* ---------- 难题、思考题（读过 problems.yaml 以后补的，不参与比对） ---------- */

function checkHard(): void {
  const S5 = allPerms(5);
  const A5 = S5.filter(isEven);
  const e5 = identity(5);

  // 第 3 题的提示：两个动了不同杯子的 3-轮换不能交换；A5 里 3-轮换编不完。
  const S4 = allPerms(4);
  const three4 = S4.filter((p) => p.filter((x, i) => x !== i).length === 3);
  const moved = (p: Perm): string => p.flatMap((x, i) => (x === i ? [] : [i])).join('');
  for (const a of three4) for (const b of three4) {
    if (moved(a) !== moved(b)) assert(!isId(comm(a, b)), '第 3 题：动了不同杯子的 3-轮换不能交换');
  }

  // 第 4 题的提示：每一行是 x ↦ mx + t，四组的 m 依次是 1、2、4、3，每组的 t 各不相同。
  const cols = [0, 1, 2, 3].map((c) => GALOIS_TABLE.map((row) => [...row.split(' ')[c]].map((ch) => 'abcde'.indexOf(ch))));
  cols.forEach((col, c) => {
    const m = [1, 2, 4, 3][c];
    assert(col.every((p) => p.every((v, x) => v === (m * x + p[0]) % 5)), '第 4 题：x ↦ mx + t');
    assert(new Set(col.map((p) => p[0])).size === 5, '第 4 题：每组的 t 各不相同');
  });
  const F20 = cols.flat();
  // 第 4 题的解答：x⁵ = 2 的任意两个根相除得 ζ，ζ 的各次幂乘其中一个根，得到全部五个根。
  const roots = identity(5).map((j) => [2 ** 0.2 * Math.cos((2 * Math.PI * j) / 5), 2 ** 0.2 * Math.sin((2 * Math.PI * j) / 5)]);
  const times = ([a, b]: number[], [c, d]: number[]): number[] => [a * c - b * d, a * d + b * c];
  assert(roots.filter((r) => Math.abs(r[1]) < 1e-9).length === 1, '第 4 题：x⁵ = 2 只有一个实数根');
  for (const r of roots) for (const s of roots) {
    if (r === s) continue;
    const n = s[0] ** 2 + s[1] ** 2;
    const zeta = times(r, [s[0] / n, -s[1] / n]);
    const got = [s];
    for (let j = 1; j < 5; j++) got.push(times(got[j - 1], zeta));
    assert(roots.every((x) => got.some((y) => Math.hypot(x[0] - y[0], x[1] - y[1]) < 1e-9)), '第 4 题：两个根算出全部五个');
  }

  // 第 5 题（1）：V 里 2 个元素的子群有三个；S4 的一串 1、2、4、12、24，相邻的比是素数，前一个在后一个里正规。
  const twos = V4(4).filter((p) => !isId(p)).map((p) => [identity(4), p]);
  assert(twos.length === 3 && twos.every((H) => isNormal(H, V4(4)) && sameSet(closure(4, [H[1]]), H)), '第 5 题（1）');
  const chain = [[identity(4)], [identity(4), cyc(4, [1, 2], [3, 4])], V4(4), S4.filter(isEven), S4];
  for (let i = 0; i + 1 < chain.length; i++) {
    assert([2, 3].includes(chain[i + 1].length / chain[i].length) && isNormal(chain[i], chain[i + 1]), '第 5 题：素数的一串');
  }
  // 第 5 题（2）：列出 S4、A4 的全部子群（都由至多两个元素生成），指数是素数的正规子群各只有一个。
  const subgroups = (G: Perm[]): Perm[][] => {
    const m = new Map<string, Perm[]>();
    for (const a of G) for (const b of G) {
      const H = closure(4, [a, b]);
      m.set(H.map(keyOf).sort().join(';'), H);
    }
    return [...m.values()];
  };
  const primeStep = (G: Perm[]): Perm[][] => subgroups(G).filter((H) => [2, 3].includes(G.length / H.length) && isNormal(H, G));
  assert(subgroups(S4).length === 30 && subgroups(chain[3]).length === 10, '第 5 题：S4 有 30 个子群，A4 有 10 个');
  const step1 = primeStep(S4);
  const step2 = primeStep(chain[3]);
  assert(step1.length === 1 && sameSet(step1[0], chain[3]) && step2.length === 1 && sameSet(step2[0], V4(4)), '第 5 题（2）');
  // 第 5 题（3）参考解答的第二种证法：含换位子群的真子群里取元素最多的，正规，指数是素数（S4 的每个子群都试）。
  for (const G of subgroups(S4).filter((H) => H.length > 1)) {
    const D = derived(G);
    const has = (H: Perm[], K: Perm[]): boolean => K.every((x) => H.some((y) => same(x, y)));
    const mid = subgroups(G).filter((H) => H.length < G.length && has(H, D));
    const most = Math.max(...mid.map((H) => H.length));
    assert(mid.filter((H) => H.length === most).every((H) => [2, 3].includes(G.length / most) && isNormal(H, G)), '第 5 题（3）');
  }
  const keepU = S4.filter((s) => pairValue([[1, 2], [3, 4]], s) === pairValue([[1, 2], [3, 4]], identity(4)));
  assert(keepU.length === 8 && closure(4, keepU).length === 8 && !isNormal(keepU, S4), '第 5 题（2）：8 种的子群不正规');

  // 第 6 题（1）。
  const s6 = cyc(5, [1, 2, 4]);
  const t6 = cyc(5, [1, 3, 5]);
  assert(same(comm(s6, t6), cyc(5, [1, 2, 3])), '第 6 题（1）');
  // 第 6 题（2）（3）：照归纳真的写出程序，k = 0..3，S5 的全部 3-轮换、全部输入。
  type Instr = { bit: number; one: Perm; zero: Perm };
  const conj = (g: Perm, x: Perm): Perm => compose(compose(g, x), inverse(g));
  const threes = S5.filter((p) => p.filter((x, i) => x !== i).length === 3);
  const program = (rho: Perm, k: number, from: number): Instr[] => {
    if (k === 0) return [{ bit: from, one: rho, zero: e5 }];
    const a = rho.findIndex((x, i) => x !== i);
    const b = rho[a];
    const c = rho[b];
    const [p, q] = e5.filter((x) => ![a, b, c].includes(x));
    const s1 = cyc(5, [a + 1, b + 1, p + 1]);
    const t1 = cyc(5, [a + 1, c + 1, q + 1]);
    const half = 2 ** (k - 1);
    return [
      ...program(inverse(t1), k - 1, from + half),
      ...program(inverse(s1), k - 1, from),
      ...program(t1, k - 1, from + half),
      ...program(s1, k - 1, from),
    ];
  };
  const run = (prog: Instr[], bits: number): Perm => {
    let p = e5;
    for (const ins of prog) p = compose((bits >> ins.bit) & 1 ? ins.one : ins.zero, p);
    return p;
  };
  assert(threes.length === 20, '第 6 题：S5 的 3-轮换有 20 个');
  for (const rho of threes) for (let k = 0; k <= 3; k++) {
    const n = 2 ** k;
    const prog = program(rho, k, 0);
    const not = program(inverse(rho), k, 0);
    const last = not[not.length - 1];
    not[not.length - 1] = { bit: last.bit, one: compose(rho, last.one), zero: compose(rho, last.zero) };
    assert(prog.length === 4 ** k && not.length === 4 ** k, '第 6 题：指令条数');
    for (let bits = 0; bits < 2 ** n; bits++) {
      const all = bits === 2 ** n - 1;
      assert(same(run(prog, bits), all ? rho : e5), '第 6 题（2）');
      assert(same(run(not, bits), all ? e5 : rho), '第 6 题（3）');
    }
  }
  assert(2 ** 8 === 256 && 4 ** 8 === 65536 && 256 ** 2 === 65536, '第 6 题（2）：256 位');
  // 第 6 题（4）：四个杯子，每一层能换出来的全部结果。
  let reach: Perm[] = S4;
  const sizes: number[] = [];
  for (let k = 1; k <= 3; k++) {
    const m = new Map<string, Perm>();
    for (const a of reach) for (const b of reach) m.set(keyOf(comm(a, b)), comm(a, b));
    reach = [...m.values()];
    sizes.push(reach.length);
  }
  assert(sizes.join() === '12,4,1', '第 6 题（4）：第 3 层只剩不动');
  // 四个杯子、4 位输入：第 1 层用 [(a b), (a c)] = (a b c) 换出指定的 3-轮换，第 2 层换出 (1 2)(3 4)，真的跑全部 16 种输入。
  const two4 = (a: number, b: number, c: number, from: number): Instr[] => {
    const u = cyc(4, [a, b]);
    const w = cyc(4, [a, c]);
    return [w, u, w, u].map((one, i) => ({ bit: from + (i % 2 ? 0 : 1), one, zero: identity(4) }));
  };
  const four = [...two4(1, 4, 2, 2), ...two4(1, 3, 2, 0), ...two4(1, 2, 4, 2), ...two4(1, 2, 3, 0)];
  for (let bits = 0; bits < 16; bits++) {
    const got = four.reduce((p, ins) => compose((bits >> ins.bit) & 1 ? ins.one : ins.zero, p), identity(4));
    assert(same(got, bits === 15 ? cyc(4, [1, 2], [3, 4]) : identity(4)), '第 6 题（4）：四个杯子管得了 4 位');
  }
  // 参考解答：不平分时不会停。
  assert(same(comm(cyc(4, [1, 2], [3, 4]), cyc(4, [1, 2, 3])), cyc(4, [1, 3], [2, 4])), '第 6 题（4）：不平分的绕法');
  // 解答：V 里不是 e 的元素和 3-轮换的换位子仍在 V 里，又不是 e。
  const V6 = V4(4);
  for (const v of V6) for (const c of three4) {
    if (!isId(v)) assert(!isId(comm(v, c)) && V6.some((w) => same(w, comm(v, c))), '第 6 题（4）：换位子留在 V 里，又不是 e');
  }
  // 解答：一位一位加的程序真的写出来，1 到 8 位的全部输入都跑；条数另用 3·2^(n−1) − 2 算一遍，8 位是 382 条。
  const undo = (prog: Instr[]): Instr[] =>
    [...prog].reverse().map((ins) => ({ bit: ins.bit, one: inverse(ins.one), zero: inverse(ins.zero) }));
  const c6 = cyc(4, [1, 2, 3]);
  let slow: Instr[] = [{ bit: 0, one: V6[1], zero: identity(4) }];
  for (let n = 1; n <= 8; n++) {
    if (n > 1) {
      const add: Instr[] = [{ bit: n - 1, one: c6, zero: identity(4) }];
      slow = [...undo(add), ...undo(slow), ...add, ...slow];
    }
    assert(slow.length === 3 * 2 ** (n - 1) - 2, '第 6 题（4）：一位一位加的条数');
    for (let bits = 0; bits < 2 ** n; bits++) {
      const got = slow.reduce((p, ins) => compose((bits >> ins.bit) & 1 ? ins.one : ins.zero, p), identity(4));
      assert(isId(got) === (bits !== 2 ** n - 1), '第 6 题（4）：一位一位加，查得出');
    }
  }
  assert(slow.length === 382, '第 6 题（4）：8 位的条数');
  // 提示里写的是 32 位：程序太长，只由 L → 2L + 2 接着数条数。
  let count = slow.length;
  for (let n = 9; n <= 32; n++) count = 2 * count + 2;
  assert(count === 6442450942 && 4 ** 5 === 1024, '第 6 题（4）：32 位的条数');

  // 第 7 题（2）：A4、S4 里 2 个、3 个元素的子群都不正规；几个共轭的式子。（3）A3 在 S3 里正规。
  const A4 = S4.filter(isEven);
  for (const G of [A4, S4]) for (const g of G) {
    const H = closure(4, [g]);
    if (H.length === 2 || H.length === 3) assert(!isNormal(H, G), '第 7 题：素数个元素的子群不正规');
  }
  for (const p of S4) {
    const [a, b, c, d] = p.map((x) => x + 1);
    assert(same(conj(cyc(4, [a, b, c]), cyc(4, [a, b])), cyc(4, [b, c])), '第 7 题：对换的情形');
    assert(same(conj(cyc(4, [a, b, c]), cyc(4, [a, b], [c, d])), cyc(4, [b, c], [a, d])), '第 7 题：2 个元素的情形');
    assert(same(conj(cyc(4, [a, b], [c, d]), cyc(4, [a, b, c])), cyc(4, [b, a, d])), '第 7 题：3 个元素的情形');
  }
  assert(isNormal(allPerms(3).filter(isEven), allPerms(3)), '第 7 题（3）：A3 在 S3 里正规');

  // 第 8 题：P − T 记成 10 条连线上的系数 ±1；(P − T)² 相同当且仅当 P − T 相差一个正负号。
  const edge = (i: number, j: number): string => [i, j].sort().join('');
  const pEdges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
  const tEdges = [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]];
  const value = (g: Perm): string => {
    const plus = pEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' ');
    const minus = tEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' ');
    return [plus, minus].sort().join(' | ');
  };
  const vals = S5.map(value);
  assert(new Set(vals).size === 6, '第 8 题（1）：恰好 6 个值');
  assert(new Set(S5.map((g) => pEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' '))).size === 12, '第 8 题（1）：12 圈');
  const stab = S5.filter((g) => value(g) === value(e5));
  assert(stab.length === 20 && sameSet(stab, F20), '第 8 题（1）：不变的换法正是第 4 题的 20 种');
  // （2）值的换法组成的群：同态 S5 → S6 的核和像。
  const names = [...new Set(vals)];
  const repOf = names.map((v) => S5[vals.indexOf(v)]);
  const phi = (g: Perm): Perm => repOf.map((h) => names.indexOf(value(compose(g, h))));
  assert(S5.filter((g) => isId(phi(g))).length === 1, '第 8 题（2）：核是 {e}');
  // （3）k = 2：核含 S5' = A5，又只有 60 个元素。k ≥ 3：A5 到任何群的同态，像等于自己的换位子群；这里核 A5' = A5。
  assert(sameSet(derived(A5), A5), "第 8 题（3）：A5' = A5");
}

/* ---------- 图 ---------- */

function checkFigures(): void {
  const dir = path.join(ROOT, 'content/math/abstract-algebra/solvable-groups');
  const pairings = fs.readFileSync(path.join(dir, 'pairings.svg'), 'utf8');
  // 每幅小图的四点：左上 1、右上 2、左下 3、右下 4；读出线段，换成下标的配对。
  const got = [...pairings.matchAll(/<path d="M(\d+) (\d+) L(\d+) (\d+)"/g)].map((m) => m.slice(1).map(Number));
  const panels = [70, 280, 490];
  const label = (x: number, y: number, left: number): number => (x === left ? 1 : 2) + (y === 60 ? 0 : 2);
  const seen = panels.map((left) =>
    got
      .filter(([x]) => x >= left && x <= left + 80)
      .map(([x1, y1, x2, y2]) => [label(x1, y1, left), label(x2, y2, left)].sort().join(''))
      .sort()
      .join('+'),
  );
  assert(seen.join(' ') === '12+34 13+24 14+23', '图 pairings.svg：三种配法应依次是 u、v、w');
  const stairs = fs.readFileSync(path.join(dir, 'stairs.svg'), 'utf8');
  const text = stairs.replace(/<[^>]+>/g, '');
  for (const s of ['S4，24 个', 'A4，12 个', 'V，4 个', '{e}，1 个', 'S5，120 个', 'A5，60 个']) {
    assert(text.includes(s), `图 stairs.svg：缺「${s}」`);
  }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.solvable-groups',
  notes: {
    p1: '照四步更新位置和朝向，真的走 10 遍，量离出发点的距离。',
    p2: '五种规矩各造出全部座位置换（个数和选项里写的一致）。办法一：穷举全部换位子，求生成的子群，看降不降到 1 个元素。办法二：拆成桌子的换法和桌子不动时的换法，两层各自判。',
    p3: '从 24 种换法出发，逐层列出「做甲、做乙、撤回甲、撤回乙」的全部结果，到只剩恒等；另核魔术师看过纸条再配对时 4 张仍不够，解答里那四张纸条怎样配都露馅。',
    p4: '把表里 20 种换法读成置换，核它是群，穷举换位子求换位子群，逐个试字母的全部子集，看让它们都不动的换法是不是只有一种。另写成 x ↦ mx + t，用 (m, t) 再算一遍。',
  },
  compute() {
    checkLesson();
    checkExamples();
    checkFigures();
    checkHard();
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
