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

function p2(): number[] {
  const S5 = allPerms(5);
  const A = S5.map((p) => [...p, 5]);
  const D = S5.filter(isEven).map((p) => [...p, 5, 6]);
  // B：座位 0..7，沙发 k 的两个座位是 2k、2k+1。每对搭档换完仍同坐一张沙发。
  const sofa = (s: number): number => Math.floor(s / 2);
  const B = allPerms(8).filter((p) => [0, 2, 4, 6].every((s) => sofa(p[s]) === sofa(p[s + 1])));
  // E：头两把椅子上的人只在头两把上换，其余三人在后三把上换。
  const E = S5.filter((p) => p[0] < 2 && p[1] < 2);
  assert(A.length === 120 && B.length === 384 && D.length === 60 && E.length === 12, 'p2：群的元素个数');
  // C：三张桌子各自独立地换，群是三个 S_3 的直积；换位子逐桌算，所以导出列逐桌取。
  // 另把 216 个元素整个造出来，直接算一遍。
  const S3 = allPerms(3);
  const C: Perm[] = [];
  for (const a of S3) for (const b of S3) for (const c of S3) {
    C.push([...a, ...b.map((v) => v + 3), ...c.map((v) => v + 6)]);
  }
  return [A, B, C, D, E].flatMap((G, i) => (isSolvable(G) ? [i + 1] : []));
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
  const D2 = derived(D1);
  return [D1.length, D2.length];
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

  // 第 5 题（2）：S4 的一串 1、2、4、12、24，相邻的比是素数，前一个在后一个里正规。
  const chain = [
    [identity(4)],
    [identity(4), cyc(4, [1, 2], [3, 4])],
    V4(4),
    S4.filter(isEven),
    S4,
  ];
  for (let i = 0; i + 1 < chain.length; i++) {
    assert([2, 3].includes(chain[i + 1].length / chain[i].length) && isNormal(chain[i], chain[i + 1]), '第 5 题：素数的一串');
  }

  // 第 6 题（1）和提示里逐步追的五行。
  const s = cyc(5, [1, 2, 3, 4, 5]);
  const t = cyc(5, [1, 2, 4, 5, 3]);
  const target = cyc(5, [1, 5, 2, 4, 3]);
  assert(same(comm(s, t), target), '第 6 题（1）');
  const rows = ['13245', '54312', '21534', '42123', '35451'];
  for (const row of rows) {
    const path5 = [Number(row[0]) - 1];
    for (const g of [inverse(t), inverse(s), t, s]) path5.push(g[path5[path5.length - 1]]);
    assert(path5.map((x) => x + 1).join('') === row, '第 6 题：逐步追的行');
  }
  // 第 6 题（3）（4）：照归纳真的写出程序，k = 0..2，全部 24 个 5-轮换、全部输入。
  type Instr = { bit: number; one: Perm; zero: Perm };
  const fiveCycles = S5.filter((p) => {
    let x = 0;
    let len = 0;
    do {
      x = p[x];
      len++;
    } while (x !== 0);
    return len === 5;
  });
  const conj = (g: Perm, x: Perm): Perm => compose(compose(g, x), inverse(g));
  const program = (rho: Perm, k: number, from: number): Instr[] => {
    if (k === 0) return [{ bit: from, one: rho, zero: e5 }];
    const theta = S5.find((g) => same(conj(g, target), rho));
    if (!theta) throw new Error('第 6 题：找不到换标签的 θ');
    const s1 = conj(theta, s);
    const t1 = conj(theta, t);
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
  assert(fiveCycles.length === 24, '第 6 题：5-轮换有 24 个');
  for (const rho of fiveCycles) for (let k = 0; k <= 2; k++) {
    const n = 2 ** k;
    const prog = program(rho, k, 0);
    const not = program(inverse(rho), k, 0);
    const last = not[not.length - 1];
    not[not.length - 1] = { bit: last.bit, one: compose(rho, last.one), zero: compose(rho, last.zero) };
    assert(prog.length === 4 ** k && not.length === 4 ** k, '第 6 题：指令条数');
    for (let bits = 0; bits < 2 ** n; bits++) {
      const all = bits === 2 ** n - 1;
      assert(same(run(prog, bits), all ? rho : e5), '第 6 题（3）');
      assert(same(run(not, bits), all ? e5 : rho), '第 6 题（4）');
    }
  }

  // 第 7 题（2）：A4 里 2 个、3 个元素的子群都不正规；两个共轭的式子。
  const A4 = S4.filter(isEven);
  for (const g of A4) {
    const H = closure(4, [g]);
    if (H.length === 2 || H.length === 3) assert(!isNormal(H, A4), '第 7 题：A4 里素数个元素的子群不正规');
  }
  for (const p of S4) {
    const [a, b, c, d] = p.map((x) => x + 1);
    assert(same(conj(cyc(4, [a, b, c]), cyc(4, [a, b], [c, d])), cyc(4, [b, c], [a, d])), '第 7 题：2 个元素的情形');
    assert(same(conj(cyc(4, [a, b], [c, d]), cyc(4, [a, b, c])), cyc(4, [b, a, d])), '第 7 题：3 个元素的情形');
  }

  // 第 8 题：c − d 记成 10 条连线上的系数 ±1；(c − d)² 相同当且仅当 c − d 相差一个正负号。
  const edge = (i: number, j: number): string => [i, j].sort().join('');
  const cEdges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
  const dEdges = [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]];
  const value = (g: Perm): string => {
    const plus = cEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' ');
    const minus = dEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' ');
    return [plus, minus].sort().join(' | ');
  };
  const vals = S5.map(value);
  assert(new Set(vals).size === 6, '第 8 题（1）：恰好 6 个值');
  assert(new Set(S5.map((g) => cEdges.map(([i, j]) => edge(g[i], g[j])).sort().join(' '))).size === 12, '第 8 题（1）：12 圈');
  const stab = S5.filter((g) => value(g) === value(e5));
  assert(stab.length === 20 && sameSet(stab, F20), '第 8 题（1）：不变的换法正是第 4 题的 20 种');
  // （2）值的换法组成的群：同态 S5 → S6 的核和像。
  const names = [...new Set(vals)];
  const repOf = names.map((v) => S5[vals.indexOf(v)]);
  const phi = (g: Perm): Perm => repOf.map((h) => names.indexOf(value(compose(g, h))));
  assert(S5.filter((g) => isId(phi(g))).length === 1, '第 8 题（2）：核是 {e}');
  // （3）A5 到任何群的同态，像等于自己的换位子群；这里核 A5' = A5。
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
    p2: '五种规矩各造出全部座位置换（B 从 8! 种里筛出 384 种），穷举换位子、求生成的子群，看降不降到 1 个元素。',
    p3: '从 24 种换法出发，逐层列出「做甲、做乙、撤回甲、撤回乙」的全部结果，到只剩恒等；另核魔术师看过纸条再配对时 4 张仍不够。',
    p4: '把表里 20 行读成换法，核它是群，穷举换位子求两次换位子群。',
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
