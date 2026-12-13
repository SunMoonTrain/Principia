// 独立验算 math.abstract-algebra.symmetric-groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.symmetric-groups.ts
//
// 置换一律写成「位置 x 上的东西去 p[x]」的数组，乘积 στ = σ∘τ，先做右边的 τ（本节的约定）。
// 洗牌不套 i ↦ 2i mod (N−1)，而是把牌堆真的切开、交错，一次次洗到复原。
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错）：
// - 例 1：8 张牌外洗的两行记法、轮换 (1 2 4)(3 6 5)、阶 3；52 张外洗 8 次复原、位置 1 的轨迹、
//   轮换型（6 个 8-轮换、一个 2-轮换、两个不动点）、对调的是位置 17 和 34（从 0 编号），即从上数第 18、35 张。
// - 例 2：σ(1 2 3)(4 5)σ⁻¹ = (2 4 1)(5 3)，σ⁻¹τσ = (1 5 3)(2 4)。
// - 误区：(1 2)(2 3) = (1 2 3)，(2 3)(1 2) = (1 3 2)；(1 2)(3 4 5 6) 的阶是 4。
// - 换标签的定理：在 S_5 里对全部 σ 和全部轮换逐个核。
// - 难题、思考题（读过 problems.yaml 以后补的，不参与比对）：p5 在 S_4、S_5、S_6 里穷举长度 ≥ 2 的轮换两两比较；
//   p6 的 k-轮换个数（n = 4, 5, 6）和 n = 4 的错排；p7 变换鸣钟逐行模拟 24 行（Plain Bob）、每口钟至多挪一格；
//   p8 的 σ⁻¹*τ*σ = σ∘τ∘σ⁻¹ 在 S_4 里穷举。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Perm = number[]; // 下标从 0 起；S_n 的元素 1..n 存在 1..n，下标 0 空着（自己指向自己）

/** 先做 b、再做 a：a∘b。 */
const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const inverse = (p: Perm): Perm => {
  const q = new Array<number>(p.length);
  p.forEach((y, x) => (q[y] = x));
  return q;
};
const identity = (n: number): Perm => Array.from({ length: n }, (_, i) => i);
const same = (a: Perm, b: Perm) => a.length === b.length && a.every((x, i) => x === b[i]);
const isId = (p: Perm) => p.every((x, i) => x === i);

/** 在大小为 size 的数组上，由若干轮换（元素直接是下标）作乘积，最右边的先做。 */
function fromCycles(size: number, cycles: number[][]): Perm {
  let p = identity(size);
  for (let c = cycles.length - 1; c >= 0; c--) {
    const cyc = cycles[c];
    const q = identity(size);
    cyc.forEach((a, i) => (q[a] = cyc[(i + 1) % cyc.length]));
    p = compose(q, p); // 后做的 q 写在左边
  }
  return p;
}

/** 分解成不相交的轮换（含长度 1 的），每圈从圈里最小的元素起写。只看 from..size−1。 */
function cyclesOf(p: Perm, from = 0): number[][] {
  const seen = new Set<number>();
  const out: number[][] = [];
  for (let x = from; x < p.length; x++) {
    if (seen.has(x)) continue;
    const cyc: number[] = [];
    let y = x;
    while (!seen.has(y)) {
      seen.add(y);
      cyc.push(y);
      y = p[y];
    }
    out.push(cyc);
  }
  return out;
}

function order(p: Perm): number {
  let q = p;
  let m = 1;
  while (!isId(q)) {
    q = compose(p, q);
    m++;
    if (m > 100000) throw new Error('阶太大');
  }
  return m;
}

// ---------------------------------------------------------------------------
// 洗牌：牌堆 deck[k] 是从上数第 k 个位置（从 0 起）上的牌。
// 外洗：上半第一张在最上；内洗：下半第一张在最上。
// 洗一次的置换 p：原来在位置 x 的牌去了位置 p[x]。
// ---------------------------------------------------------------------------

function shuffleOnce(deck: number[], kind: 'out' | 'in'): number[] {
  const half = deck.length / 2;
  const top = deck.slice(0, half);
  const bottom = deck.slice(half);
  const out: number[] = [];
  for (let i = 0; i < half; i++) {
    if (kind === 'out') out.push(top[i], bottom[i]);
    else out.push(bottom[i], top[i]);
  }
  return out;
}

function shuffleCount(n: number, kind: 'out' | 'in'): number {
  const start = identity(n);
  let deck = shuffleOnce(start, kind);
  let m = 1;
  while (!same(deck, start)) {
    deck = shuffleOnce(deck, kind);
    m++;
  }
  return m;
}

function shufflePerm(n: number, kind: 'out' | 'in'): Perm {
  const after = shuffleOnce(identity(n), kind); // after[新位置] = 原位置
  const p = new Array<number>(n);
  after.forEach((card, pos) => (p[card] = pos));
  return p;
}

function checkExample1() {
  const s8 = shufflePerm(8, 'out');
  if (s8.join(',') !== '0,2,4,6,1,3,5,7') throw new Error(`例 1：8 张外洗的下一行应是 0 2 4 6 1 3 5 7，算得 ${s8}`);
  if (!same(s8, fromCycles(8, [[1, 2, 4], [3, 6, 5]]))) throw new Error('例 1：8 张外洗应是 (1 2 4)(3 6 5)');
  if (order(s8) !== 3 || shuffleCount(8, 'out') !== 3) throw new Error('例 1：8 张外洗的阶应是 3');
  // 图的下排：洗一次后各位置上是原来哪个位置的牌
  if (shuffleOnce(identity(8), 'out').join(',') !== '0,4,1,5,2,6,3,7') throw new Error('图：下排应是 0 4 1 5 2 6 3 7');

  const s52 = shufflePerm(52, 'out');
  for (let i = 0; i <= 50; i++) if (s52[i] !== (2 * i) % 51) throw new Error(`例 1：52 张外洗位置 ${i} 不是去 2i mod 51`);
  if (s52[51] !== 51) throw new Error('例 1：最下面一张应不动');
  if (shuffleCount(52, 'out') !== 8 || order(s52) !== 8) throw new Error('例 1：52 张外洗应 8 次复原');
  const track: number[] = [];
  let x = 1;
  for (let k = 0; k < 8; k++) {
    x = s52[x];
    track.push(x);
  }
  if (track.join(',') !== '2,4,8,16,32,13,26,1') throw new Error(`例 1：位置 1 的轨迹算得 ${track}`);
  const lens = cyclesOf(s52).map((c) => c.length).sort((a, b) => b - a);
  if (lens.join(',') !== '8,8,8,8,8,8,2,1,1') throw new Error(`例 1：52 张外洗的轮换型算得 ${lens}`);
  const two = cyclesOf(s52).find((c) => c.length === 2)!;
  if (two.join(',') !== '17,34') throw new Error(`例 1：对调的位置算得 ${two}`);
  // 从 1 编号（「第几张」的自然读法）时是第 18、35 张：
  const two1 = two.map((p) => p + 1);
  if (two1.join(',') !== '18,35') throw new Error('从上数应是第 18、35 张');
}

function checkExample2AndMisconceptions() {
  const tau = fromCycles(6, [[1, 2, 3], [4, 5]]);
  const sigma = [0, 2, 4, 1, 5, 3];
  const conj = compose(sigma, compose(tau, inverse(sigma)));
  if (!same(conj, fromCycles(6, [[2, 4, 1], [5, 3]]))) throw new Error('例 2：στσ⁻¹ 应是 (2 4 1)(5 3)');
  const wrong = compose(inverse(sigma), compose(tau, sigma));
  if (!same(wrong, fromCycles(6, [[1, 5, 3], [2, 4]]))) throw new Error('例 2：σ⁻¹τσ 应是 (1 5 3)(2 4)');
  // 核一处：新 2 号是旧 1 号，换到旧 2 号 = 新 4 号
  if (conj[2] !== 4) throw new Error('例 2：新 2 号应换到新 4 号');

  if (!same(fromCycles(4, [[1, 2], [2, 3]]), fromCycles(4, [[1, 2, 3]]))) throw new Error('误区 1：(1 2)(2 3) 应是 (1 2 3)');
  if (!same(fromCycles(4, [[2, 3], [1, 2]]), fromCycles(4, [[1, 3, 2]]))) throw new Error('误区 1：(2 3)(1 2) 应是 (1 3 2)');
  if (order(fromCycles(7, [[1, 2], [3, 4, 5, 6]])) !== 4) throw new Error('误区 2：(1 2)(3 4 5 6) 的阶应是 4');
}

function allPerms(n: number): Perm[] {
  // S_n 的元素，下标 0 不动
  const out: Perm[] = [];
  const rec = (prefix: number[], rest: number[]) => {
    if (rest.length === 0) {
      out.push([0, ...prefix]);
      return;
    }
    rest.forEach((r, i) => rec([...prefix, r], [...rest.slice(0, i), ...rest.slice(i + 1)]));
  };
  rec([], Array.from({ length: n }, (_, i) => i + 1));
  return out;
}

function checkRelabel() {
  const n = 5;
  const all = allPerms(n);
  for (const s of all)
    for (const c of all) {
      const cyc = cyclesOf(c, 1).filter((z) => z.length > 1);
      if (cyc.length !== 1) continue; // 只看轮换
      const lhs = compose(s, compose(c, inverse(s)));
      const rhs = fromCycles(n + 1, [cyc[0].map((a) => s[a])]);
      if (!same(lhs, rhs)) throw new Error('换标签的定理在 S_5 里有反例');
    }
}

// ---------------------------------------------------------------------------
// 简单题、中等题
// ---------------------------------------------------------------------------

function p1(): number[] {
  const sigma = [0, 2, 3, 1, 4];
  const tau = fromCycles(5, [[2, 3, 4]]);
  const st = compose(sigma, tau);
  return [1, 2, 3, 4].map((i) => st[i]);
}

function p2(): number {
  // 组里第 i 个字母挪到第 σ(i) 个位置；加密 k 遍是 σ^k。用 10 个互不相同的字母直接加密到复原。
  const sigma = [0, 4, 1, 9, 7, 8, 3, 10, 5, 6, 2];
  const plain = ['', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  let text = plain.slice();
  let k = 0;
  do {
    const next = new Array<string>(11).fill('');
    for (let i = 1; i <= 10; i++) next[sigma[i]] = text[i];
    text = next;
    k++;
  } while (text.join('') !== plain.join(''));
  return k;
}

function p3(): number {
  return shuffleCount(8, 'in');
}

function p4(): number[] {
  // 角块位置 1..8。B = (1 2 3)，A = (3 7 8 4)。先 A、再 B、再 A⁻¹：合起来是 A⁻¹∘B∘A。
  const B = fromCycles(9, [[1, 2, 3]]);
  const A = fromCycles(9, [[3, 7, 8, 4]]);
  const total = compose(inverse(A), compose(B, A));
  const opts = [
    [1, 2, 7],
    [1, 2, 4],
    [1, 4, 2],
    [1, 2, 3],
    [4, 1, 2],
  ];
  return opts.flatMap((c, i) => (same(fromCycles(9, [c]), total) ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// 难题、思考题里的数（读过 problems.yaml 以后补的核对，不参与比对）
// ---------------------------------------------------------------------------

/** 不是恒等的轮换：恰有一个长度不小于 2 的圈。 */
function isCycle(p: Perm): boolean {
  return cyclesOf(p, 1).filter((c) => c.length > 1).length === 1;
}

function powers(p: Perm): Perm[] {
  const out: Perm[] = [];
  let q = p;
  do {
    out.push(q);
    q = compose(p, q);
  } while (!same(q, p));
  return out;
}

function checkHardProblems() {
  // p5：S_4、S_5、S_6 里长度 ≥ 2 的轮换两两比，可交换 ⇔ 不相交或 β 是 α 的幂。
  for (const n of [4, 5, 6]) {
    const cyc = allPerms(n).filter(isCycle);
    const expected = [2, 3, 4, 5, 6].filter((k) => k <= n).reduce((s, k) => {
      let c = 1;
      for (let i = 0; i < k; i++) c *= n - i;
      return s + c / k;
    }, 0);
    if (cyc.length !== expected) throw new Error(`p5/p6：S_${n} 的轮换个数应是 ${expected}，数得 ${cyc.length}`);
    for (const a of cyc) {
      const A = new Set(cyclesOf(a, 1).find((c) => c.length > 1)!);
      const pw = powers(a);
      for (const b of cyc) {
        const B = cyclesOf(b, 1).find((c) => c.length > 1)!;
        const commute = same(compose(a, b), compose(b, a));
        const disjoint = B.every((x) => !A.has(x));
        const isPower = pw.some((q) => same(q, b));
        if (commute !== (disjoint || isPower)) throw new Error(`p5 在 S_${n} 里有反例`);
      }
    }
  }
  // p6：k-轮换个数 n!/((n−k)!k)；n = 4 的错排 9 个，其中 4-轮换 6 个、(2,2) 型 3 个。
  for (const n of [4, 5, 6])
    for (let k = 2; k <= n; k++) {
      const cnt = allPerms(n).filter((p) => {
        const c = cyclesOf(p, 1).filter((z) => z.length > 1);
        return c.length === 1 && c[0].length === k;
      }).length;
      let f = 1;
      for (let i = 0; i < k; i++) f *= n - i;
      if (cnt !== f / k) throw new Error(`p6：S_${n} 的 ${k}-轮换应有 ${f / k} 个`);
    }
  const der = allPerms(4).filter((p) => p.every((x, i) => i === 0 || x !== i));
  const big = der.filter((p) => cyclesOf(p, 1).length === 1);
  if (der.length !== 9 || big.length !== 6) throw new Error('p6（3）：应有 9 个错排，其中 6 个 4-轮换');

  // p7：4 口钟。行 row[位置] = 钟；换法 s：位置 p 上的钟挪到位置 s(p)。
  const x = fromCycles(5, [[1, 2], [3, 4]]);
  const m = fromCycles(5, [[2, 3]]);
  const l = fromCycles(5, [[3, 4]]);
  const apply = (row: number[], s: Perm) => {
    const out = row.slice();
    for (let pos = 1; pos <= 4; pos++) out[s[pos]] = row[pos];
    return out;
  };
  const str = (row: number[]) => row.slice(1).join('');
  // （1）只交替 x、m
  let row = [0, 1, 2, 3, 4];
  const rows1 = [str(row)];
  for (let i = 0; i < 8; i++) {
    row = apply(row, i % 2 === 0 ? x : m);
    rows1.push(str(row));
  }
  if (rows1.join(' ') !== '1234 2143 2413 4231 4321 3412 3142 1324 1234') throw new Error(`p7（1）：算得 ${rows1}`);
  if (new Set(rows1.slice(0, 8)).size !== 8) throw new Error('p7（1）：应有 8 种不同的行');
  if (!same(compose(m, x), fromCycles(5, [[1, 3, 4, 2]])) || order(compose(m, x)) !== 4) throw new Error('p7（1）：mx 应是 (1 3 4 2)、阶 4');
  // （2）一段 = x m x m x m x ℓ
  const lead = [x, m, x, m, x, m, x, l];
  let P = identity(5);
  for (const s of lead) P = compose(s, P);
  if (!same(P, fromCycles(5, [[2, 4, 3]])) || order(P) !== 3) throw new Error('p7（2）：一段应是 (2 4 3)、阶 3');
  let Q = identity(5);
  for (const s of lead.slice(0, 7)) Q = compose(s, Q);
  if (!same(Q, m)) throw new Error('p7（2）：前 7 次合起来应是 m');
  // （3）24 行
  row = [0, 1, 2, 3, 4];
  const rows: string[] = [str(row)];
  for (let seg = 0; seg < 3; seg++)
    for (const s of lead) {
      row = apply(row, s);
      rows.push(str(row));
    }
  const expect =
    '1234 2143 2413 4231 4321 3412 3142 1324 1342 3124 3214 2341 2431 4213 4123 1432 1423 4132 4312 3421 3241 2314 2134 1243 1234';
  if (rows.join(' ') !== expect) throw new Error(`p7（3）：算得 ${rows.join(' ')}`);
  if (new Set(rows.slice(0, 24)).size !== 24) throw new Error('p7（3）：24 行应互不相同');
  // 每口钟每次至多挪一格
  for (let i = 0; i + 1 < rows.length; i++)
    for (const bell of '1234') if (Math.abs(rows[i].indexOf(bell) - rows[i + 1].indexOf(bell)) > 1) throw new Error('p7：有钟挪了两格');

  // p8：σ*τ = τ∘σ 时 σ⁻¹*τ*σ = σ∘τ∘σ⁻¹；(1 2)*(2 3) = (1 3 2)
  const star = (a: Perm, b: Perm) => compose(b, a);
  for (const s of allPerms(4))
    for (const t of allPerms(4)) {
      if (!same(star(star(inverse(s), t), s), compose(s, compose(t, inverse(s))))) throw new Error('p8（1）有反例');
      if (order(s) !== (() => {
        let q = s;
        let k = 1;
        while (!isId(q)) {
          q = star(q, s);
          k++;
        }
        return k;
      })()) throw new Error('p8（2）：阶应不变');
    }
  if (!same(star(fromCycles(4, [[1, 2]]), fromCycles(4, [[2, 3]])), fromCycles(4, [[1, 3, 2]]))) throw new Error('p8：(1 2)*(2 3) 应是 (1 3 2)');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.symmetric-groups',
  notes: {
    p1: 'σ = 1→2, 2→3, 3→1, 4→4，τ = (2 3 4)；στ(x) = σ(τ(x))，先做 τ：1→1→2，2→3→1，3→4→4，4→2→3。',
    p2: '题干设一组里的 10 个字母各不相同：用 10 个不同的字母真的一遍遍按 σ 挪位置，到第一次和明文一样为止；σ = (1 4 7 10 2)(3 9 6)(5 8)，lcm(5,3,2)。',
    p3: '8 张牌编号 0–7，切成两半，下半第一张放最上、交错合起来，一次次洗到复原。',
    p4: '先 A、再 B、再 A⁻¹，合起来是 A⁻¹∘B∘A（最右边的先做），逐个和五个轮换比：得 (1 2 4)，即 B、E 两种写法。',
  },
  compute() {
    checkExample1();
    checkExample2AndMisconceptions();
    checkRelabel();
    checkHardProblems();
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
