// 独立验算 math.abstract-algebra.sylow 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.sylow.ts
//
// 造法：
// - p1：「能断定」= 每个这么多元素的群里都成立。拿三个真有这么多元素的群当证人：
//   循环群 Z_N、Z_{N/49}×Z_7（把 49 拆开）、魔方群本身（角块、棱块的换位加朝向）。有一个群里不成立就不能断定；
//   三个群里都成立的，另外要有依据：11 是 N 的素因子（柯西），125 是 5 在 N 里的最高次幂（西罗第一定理）。
// - p2：真造出 M_24（x+1、2x、-1/x 和马蒂厄的那个置换），用施赖埃尔-西姆斯算法求元素个数并判断属不属于它，
//   把 S_24 里 23-轮换的正规化子的 506 个元素逐个拿去判，直接数出 |N_G(P)|；另用大整数对四个候选逐个查第三定理，两种办法比对。
// - p3：真造出 80 个元素、5 个元素的子群不止一个的群（F_16 的加法群配上乘 5 次单位根），逐个元素求阶，
//   16 个元素的子群由「阶是 2 的幂的元素」逐个生成、合并来数。
// - p4：枚举 8! 种换法，逐种看每两队相遇的轮次变不变；对阵表的张数由去重直接数。
//   16 支球队：由「先分成两半区、每半区再排」的递推用大整数算张数，和 16! ÷ 2^15 比对；递推先在 4、8 支上和枚举对过。
//
// 另外核讲解、例题、图和难题、思考题里的数（不对时直接抛错，不参与比对），见 checkLesson、checkHardProblems：
// - A_4、S_4 的全部子群；S_4 的西罗子群、正规化子、两个指数模 p 同余；S_5 的西罗 5 子群 6 个；讲解里 (1 2 3) 怎样换四个 3 元子群。
// - dinners.svg：从图里读出六种分法，逐边核实线、虚线各一圈、合起来 10 条、六种互不相同、和下面写的次序一致。
// - p5：p = 13、17、29、37、41、53 和 21 上 f 的三行、对合、不动点、|S|，2000 以内的素数上轮流走都停在 y = z；p6：分块置换的元素个数；p7：A_4 的正规化子、80 元群没有 10、20、40 元子群、A_5 没有 15 元子群；p8：x^4 = e、x^6 = e 的解数，S_3 里合用的 n 只有 4。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, msg: string): void {
  if (!ok) throw new Error(msg);
}

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------
const gcdB = (a: bigint, b: bigint): bigint => (b === 0n ? a : gcdB(b, a % b));
const factB = (n: number): bigint => (n < 2 ? 1n : BigInt(n) * factB(n - 1));

/** 循环群的直积 Z_{m1}×Z_{m2}×… 里满足 kx = 0 的元素个数。 */
const killedBy = (mods: bigint[], k: bigint): bigint => mods.reduce((s, m) => s * gcdB(m, k), 1n);
/** 阶恰好是 p 的 e 次方（p 是素数）的元素个数。 */
const orderPrimePower = (mods: bigint[], p: bigint, e: number): bigint => killedBy(mods, p ** BigInt(e)) - killedBy(mods, p ** BigInt(e - 1));

/** n 的全部分拆（轮换型）。 */
function partitions(n: number, max = n): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (let k = Math.min(n, max); k >= 1; k--) for (const rest of partitions(n - k, k)) out.push([k, ...rest]);
  return out;
}
const lcm = (a: number, b: number): number => {
  let x = a;
  let y = b;
  while (y) [x, y] = [y, x % y];
  return (a / x) * b;
};
/** 块的换位加朝向（朝向取 0…t−1）：每种轮换型下，阶恰好是 q 的元素个数，按总朝向 = 0、换位的奇偶分开数。 */
function wreathCount(n: number, t: number, q: number): { even: bigint; odd: bigint } {
  const res = { even: 0n, odd: 0n };
  for (const type of partitions(n)) {
    // 这种轮换型的置换个数
    let denom = 1n;
    for (const k of new Set(type)) {
      const m = type.filter((x) => x === k).length;
      denom *= BigInt(k) ** BigInt(m) * factB(m);
    }
    const perms = factB(n) / denom;
    // 一个长 k 的圈，朝向之和是 s 时，阶是 k × (s 在 Z_t 里的阶)；每个 s 有 t^(k−1) 种
    let states = new Map<string, bigint>([['1|0', 1n]]);
    for (const k of type) {
      const next = new Map<string, bigint>();
      for (const [key, c] of states) {
        const [o, tot] = key.split('|').map(Number);
        for (let s = 0; s < t; s++) {
          let ordS = 1;
          while ((ordS * s) % t !== 0) ordS++;
          const nk = `${lcm(o, k * ordS)}|${(tot + s) % t}`;
          next.set(nk, (next.get(nk) ?? 0n) + c * BigInt(t) ** BigInt(k - 1));
        }
      }
      states = next;
    }
    const cnt = (states.get(`${q}|0`) ?? 0n) * perms;
    if (type.reduce((s, k) => s + k - 1, 0) % 2 === 0) res.even += cnt;
    else res.odd += cnt;
  }
  return res;
}
/** 魔方群里阶恰好是 q（q 是素数的幂 p^e）的元素个数：先数阶整除 q 的，再减去阶整除 q/p 的。 */
function cubeOrder(p: number, e: number): bigint {
  const dividing = (k: number): bigint => {
    const sum = (n: number, t: number): { even: bigint; odd: bigint } => {
      const r = { even: 0n, odd: 0n };
      for (let j = 0; j <= k; j++) {
        const c = wreathCount(n, t, p ** j);
        r.even += c.even;
        r.odd += c.odd;
      }
      return r;
    };
    const corner = sum(8, 3);
    const edge = sum(12, 2);
    return corner.even * edge.even + corner.odd * edge.odd;
  };
  return dividing(e) - dividing(e - 1);
}

function p1(): number[] {
  const N = 2n ** 27n * 3n ** 14n * 5n ** 3n * 7n ** 2n * 11n;
  // 魔方群的元素个数：角块换位×朝向、棱块换位×朝向，奇偶一致
  assert((factB(8) * 3n ** 7n * factB(12) * 2n ** 11n) / 2n === N, '魔方群的元素个数和分解式对不上');
  const abelian = [[N], [N / 7n, 7n]];
  for (const mods of abelian) assert(mods.reduce((s, m) => s * m, 1n) === N, '证人群的元素个数不对');
  const ord11 = [...abelian.map((m) => orderPrimePower(m, 11n, 1)), cubeOrder(11, 1)];
  const ord49 = [...abelian.map((m) => orderPrimePower(m, 7n, 2)), cubeOrder(7, 2)];
  // 魔方群里 11 阶元：11 个棱块转圈，朝向 2^10 种（圈上朝向之和是 0，剩下一块不翻）
  assert(ord11[2] === (factB(12) / 11n) * 2n ** 10n, '魔方群里 11 阶元的个数');
  assert(ord49[2] === 0n, '魔方群里没有 49 阶元');
  const maxPow = (p: bigint): bigint => {
    let q = 1n;
    while (N % (q * p) === 0n) q *= p;
    return q;
  };
  const truths: boolean[] = [
    ord11.every((c) => c > 0n) && N % 11n === 0n, // 柯西定理
    ord49.every((c) => c > 0n),
    ord11.every((c) => c === 10n),
    maxPow(5n) === 125n, // 西罗第一定理
    N % 121n === 0n, // 不整除就一定没有（拉格朗日）
  ];
  return truths.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------
/** 施赖埃尔-西姆斯：base 取 0…n−1，trans[i] 是把 i 送到 x 的一个元素（前面的点都不动）。 */
function schreierSims(gens: number[][], n: number): { order: bigint; has: (g: number[]) => boolean } {
  const id = Array.from({ length: n }, (_v, i) => i);
  const mul = (g: number[], h: number[]): number[] => h.map((x) => g[x]); // 先做 h
  const inv = (g: number[]): number[] => {
    const r = new Array<number>(n).fill(0);
    g.forEach((x, i) => (r[x] = i));
    return r;
  };
  const level: number[][][] = id.map(() => []);
  const trans: Map<number, number[]>[] = id.map((i) => new Map([[i, id]]));
  const sift = (g0: number[], from = 0): { g: number[]; at: number } => {
    let g = g0;
    for (let i = from; i < n; i++) {
      const t = trans[i].get(g[i]);
      if (!t) return { g, at: i };
      g = mul(inv(t), g);
    }
    return { g, at: n };
  };
  const add = (g: number[], i: number): void => {
    level[i].push(g);
    // 轨道重新铺开，再把每个施赖埃尔生成元筛到下一层
    const queue = [...trans[i].keys()];
    while (queue.length) {
      const x = queue.pop()!;
      for (const h of level.slice(i).flat()) {
        const y = h[x];
        if (!trans[i].has(y)) {
          trans[i].set(y, mul(h, trans[i].get(x)!));
          queue.push(y);
        }
      }
    }
    for (const [x, t] of [...trans[i]])
      for (const h of level.slice(i).flat()) {
        const s = mul(inv(trans[i].get(h[x])!), mul(h, t));
        const r = sift(s, i + 1);
        if (r.at < n) for (let j = r.at; j > i; j--) add(r.g, j);
      }
  };
  for (const g of gens) {
    const r = sift(g);
    if (r.at < n) for (let j = r.at; j >= 0; j--) add(r.g, j);
  }
  return { order: trans.reduce((o, t) => o * BigInt(t.size), 1n), has: (g) => sift(g).at === n };
}

function p2(): number {
  // 点 0…22 是模 23 的剩余类，23 当作无穷远点
  const mod = (x: number): number => ((x % 23) + 23) % 23;
  const inv23 = (x: number): number => { for (let y = 1; y < 23; y++) if ((x * y) % 23 === 1) return y; throw new Error('没有逆'); };
  const pts = Array.from({ length: 24 }, (_v, i) => i);
  const squares = new Set(pts.slice(1, 23).map((x) => (x * x) % 23));
  const shift = pts.map((x) => (x === 23 ? 23 : mod(x + 1)));
  const dbl = pts.map((x) => (x === 23 ? 23 : mod(2 * x)));
  const neg = pts.map((x) => (x === 23 ? 0 : x === 0 ? 23 : mod(-inv23(x))));
  const delta = pts.map((x) => (x === 23 || x === 0 ? x : squares.has(x) ? mod(x ** 3 * inv23(9)) : mod(9 * x ** 3)));
  const G = schreierSims([shift, dbl, neg, delta], 24);
  const N = 2n ** 10n * 3n ** 3n * 5n * 7n * 11n * 23n;
  assert(G.order === N, `造出的群有 ${G.order} 个元素，应是 ${N}`);
  // 办法一：S_24 里 <x+1> 的正规化子是 x → ax + b（无穷远点不动），逐个判断属不属于 G
  let inG = 0;
  for (let a = 1; a < 23; a++) for (let b = 0; b < 23; b++) if (G.has(pts.map((x) => (x === 23 ? 23 : mod(a * x + b))))) inG++;
  assert(inG % 23 === 0, '正规化子应含 P');
  // 办法二：四个候选逐个查第三定理
  const ok = [1n, 2n, 11n, 22n].filter((m) => (N / 23n) % m === 0n && (N / 23n / m) % 23n === 1n);
  assert(ok.length === 1 && Number(ok[0]) === inG / 23, '两种办法不一致');
  assert(N / 23n / ok[0] === 967680n, 'p2：西罗 23 子群的个数');
  return inG / 23;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------
function mulF16(a: number, b: number): number {
  let r = 0;
  for (let i = 0; i < 4; i++) if ((b >> i) & 1) r ^= a << i;
  for (let i = 7; i >= 4; i--) if ((r >> i) & 1) r ^= 0b10011 << (i - 4);
  return r;
}
function p3(): number[] {
  // z 是乘法阶 5 的元素：生成元 x 的立方
  const z = mulF16(2, mulF16(2, 2));
  const pw = [1];
  for (let i = 1; i < 5; i++) pw.push(mulF16(pw[i - 1], z));
  assert(new Set(pw).size === 5 && mulF16(pw[4], z) === 1, 'z 的阶应是 5');
  const mul = (g: number, h: number): number => {
    const v = g >> 3;
    const k = g & 7;
    return ((v ^ mulF16(pw[k], h >> 3)) << 3) | ((k + (h & 7)) % 5);
  };
  const els: number[] = [];
  for (let v = 0; v < 16; v++) for (let k = 0; k < 5; k++) els.push((v << 3) | k);
  assert(els.length === 80, '应有 80 个元素');
  const ord = (g: number): number => {
    let x = g;
    let o = 1;
    while (x !== 0) {
      x = mul(x, g);
      o++;
    }
    return o;
  };
  const gen = (gs: number[]): number[] => {
    const seen = new Set<number>([0]);
    const queue = [0];
    while (queue.length) {
      const x = queue.pop()!;
      for (const g of gs) {
        const y = mul(x, g);
        if (!seen.has(y)) {
          seen.add(y);
          queue.push(y);
        }
      }
    }
    return [...seen].sort((a, b) => a - b);
  };
  const five = els.filter((g) => ord(g) === 5);
  const subs5 = new Set(five.map((g) => gen([g]).join()));
  assert(subs5.size > 1, '5 个元素的子群应不止一个');
  // 从 {e} 起逐个添元素，收集全部元素个数是 2 的幂的子群
  const all = new Map<string, number[]>([['0', [0]]]);
  const stack: number[][] = [[0]];
  while (stack.length) {
    const H = stack.pop()!;
    for (const g of els) {
      if (H.includes(g)) continue;
      const K = gen([...H.slice(0), g]);
      if ((K.length & (K.length - 1)) !== 0) continue;
      const key = K.join();
      if (!all.has(key)) {
        all.set(key, K);
        stack.push(K);
      }
    }
  }
  const subs16 = [...all.values()].filter((H) => H.length === 16).length;
  return [five.length, subs16];
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------
function permutations(n: number): number[][] {
  const out: number[][] = [];
  const cur: number[] = [];
  const used = new Array<boolean>(n).fill(false);
  const go = (): void => {
    if (cur.length === n) {
      out.push([...cur]);
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(i);
      go();
      cur.pop();
      used[i] = false;
    }
  };
  go();
  return out;
}
/** 表上第 i、j 个位置（从 0 编号）的两队在第几轮相遇：1、2、3。 */
function round(i: number, j: number): number {
  let a = i;
  let b = j;
  let r = 0;
  while (a !== b) {
    a >>= 1;
    b >>= 1;
    r++;
  }
  return r;
}
function p4(): number[] {
  // perm[t] 是队 t 的位置；一张表由每两队相遇的轮次决定
  const sheets = new Map<string, number>();
  for (const perm of permutations(8)) {
    let s = '';
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) s += round(perm[i], perm[j]);
    sheets.set(s, (sheets.get(s) ?? 0) + 1);
  }
  let base = '';
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) base += round(i, j);
  // 2n 支球队：分成两个半区（不分上下），每半区各排一张 n 支的表
  const table = (n: number): bigint => (n === 1 ? 1n : (factB(n) / factB(n / 2) ** 2n / 2n) * table(n / 2) ** 2n);
  assert(table(4) === 3n && table(8) === BigInt(sheets.size), 'p4：递推和枚举对不上');
  assert(table(16) === factB(16) / 2n ** 15n && table(16) > 600000000n && table(16) < 700000000n, 'p4：16 支球队的张数');
  return [sheets.get(base)!, sheets.size, Number(table(16) % 2n)];
}

// ---------------------------------------------------------------------------
// 讲解、例题、图、难题、思考题里的数
// ---------------------------------------------------------------------------
type Perm = readonly number[];
const comp = (a: Perm, b: Perm): Perm => b.map((x) => a[x]);
const invP = (a: Perm): Perm => {
  const r = new Array<number>(a.length).fill(0);
  a.forEach((x, i) => (r[x] = i));
  return r;
};
const isEven = (a: Perm): boolean => {
  let n = 0;
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) n++;
  return n % 2 === 0;
};
/** 轮换之积写成数组；数从 1 编号，先做右边。 */
const cyc = (n: number, ...cs: number[][]): Perm =>
  cs.reduceRight<Perm>((acc, c) => {
    const p = Array.from({ length: n }, (_v, i) => i);
    c.forEach((x, i) => (p[x - 1] = c[(i + 1) % c.length] - 1));
    return comp(p, acc);
  }, Array.from({ length: n }, (_v, i) => i));
const order = (a: Perm): number => {
  let x = a;
  let o = 1;
  while (x.some((v, i) => v !== i)) {
    x = comp(a, x);
    o++;
  }
  return o;
};
const setKey = (H: Perm[]): string => H.map((h) => h.join('')).sort().join(' ');
function generate(gs: Perm[], n: number): Perm[] {
  const e: Perm = Array.from({ length: n }, (_v, i) => i);
  const seen = new Map<string, Perm>([[e.join(''), e]]);
  const queue: Perm[] = [e];
  while (queue.length) {
    const x = queue.pop()!;
    for (const g of gs) {
      const y = comp(x, g);
      if (!seen.has(y.join(''))) {
        seen.set(y.join(''), y);
        queue.push(y);
      }
    }
  }
  return [...seen.values()];
}
/** 全部子群：从 {e} 起逐个添元素。 */
function allSubgroups(G: Perm[]): Perm[][] {
  const n = G[0].length;
  const start = generate([], n);
  const all = new Map<string, { H: Perm[]; gens: Perm[] }>([[setKey(start), { H: start, gens: [] }]]);
  const stack = [{ H: start, gens: [] as Perm[] }];
  while (stack.length) {
    const { H, gens } = stack.pop()!;
    const inside = new Set(H.map((h) => h.join('')));
    for (const g of G) {
      if (inside.has(g.join(''))) continue;
      const gs = [...gens, g];
      const K = generate(gs, n);
      const k = setKey(K);
      if (!all.has(k)) {
        all.set(k, { H: K, gens: gs });
        stack.push({ H: K, gens: gs });
      }
    }
  }
  return [...all.values()].map((x) => x.H);
}
const conjugateBy = (H: Perm[], g: Perm): Perm[] => H.map((h) => comp(comp(g, h), invP(g)));
const normalizer = (G: Perm[], H: Perm[]): Perm[] => G.filter((g) => setKey(conjugateBy(H, g)) === setKey(H));
const sizes = (subs: Perm[][]): string => [...new Set(subs.map((H) => H.length))].sort((a, b) => a - b).join();

const S4: Perm[] = permutations(4);
const A4 = S4.filter(isEven);

function checkLesson(): void {
  const subA4 = allSubgroups(A4);
  const subS4 = allSubgroups(S4);
  assert(sizes(subA4) === '1,2,3,4,12', 'A_4 的子群的元素个数');
  assert(subS4.filter((H) => H.length === 12).every((H) => setKey(H) === setKey(A4)), 'S_4 里 12 个元素的子群只有 A_4');
  // 第一、二、三定理和指数同余，在 A_4、S_4 上对每个素数幂子群逐个核
  for (const [G, subs] of [[A4, subA4], [S4, subS4]] as const)
    for (const p of [2, 3, 5]) {
      let pa = 1;
      while (G.length % (pa * p) === 0) pa *= p;
      const syl = subs.filter((H) => H.length === pa);
      assert(syl.length % p === 1 && (G.length / pa) % syl.length === 0, '第三定理');
      for (let q = 1; q <= pa; q *= p)
        for (const H of subs.filter((K) => K.length === q)) {
          const N = normalizer(G, H);
          assert((G.length / q - N.length / q) % p === 0, '两个指数同余');
          assert(new Set(G.map((g) => setKey(conjugateBy(H, g)))).size === G.length / N.length, '共轭的个数');
          const P = syl[0];
          assert(G.some((g) => { const c = new Set(conjugateBy(P, g).map((x) => x.join(''))); return H.every((h) => c.has(h.join(''))); }), '第二定理');
          if (q < pa) assert(subs.some((K) => K.length === q * p && H.every((h) => K.some((k) => k.join() === h.join())) && K.every((k) => setKey(conjugateBy(H, k)) === setKey(H))), '第一定理');
        }
    }
  const count = (subs: Perm[][], k: number): number => subs.filter((H) => H.length === k).length;
  assert(count(subS4, 8) === 3 && count(subS4, 3) === 4 && count(subA4, 4) === 1 && count(subA4, 3) === 4, 'n_2、n_3');
  // 「一层层往上加」：两次正规化子
  const H = generate([cyc(4, [1, 2])], 4);
  const K = normalizer(S4, H);
  assert(setKey(K) === setKey([cyc(4), cyc(4, [1, 2]), cyc(4, [3, 4]), cyc(4, [1, 2], [3, 4])]), 'N({e,(1 2)})');
  const N = normalizer(S4, K);
  assert(N.length === 8 && N.filter((g) => comp(comp(g, cyc(4, [1, 2])), invP(g)).join() === cyc(4, [3, 4]).join()).length === 4, 'N(K) 有 8 个，一半对调两对');
  assert(normalizer(S4, generate([cyc(4, [1, 2, 3])], 4)).length === 6, 'N(<(1 2 3)>)');
  // (1 2 3) 换四个 3 元子群：124 → 234 → 134 → 124
  const c = cyc(4, [1, 2, 3]);
  const T = (a: number[]): string => setKey(generate([cyc(4, a)], 4));
  const move = (a: number[]): string => setKey(conjugateBy(generate([cyc(4, a)], 4), c));
  assert(move([1, 2, 4]) === T([2, 3, 4]) && move([2, 3, 4]) === T([1, 3, 4]) && move([1, 3, 4]) === T([1, 2, 4]), '四个 3 元子群的换法');
  // S_3 的三元组
  const S3 = permutations(3);
  let triples = 0;
  for (const a of S3) for (const b of S3) for (const d of S3) if (comp(comp(a, b), d).every((x, i) => x === i)) triples++;
  assert(triples === 36 && S3.filter((a) => order(a) % 3 === 0 || order(a) === 1).length === 3, 'S_3 的三元组');
  // 例 1：对着坐的三种搭档法
  const D = generate([cyc(4, [1, 3]), cyc(4, [1, 2, 3, 4])], 4);
  const listed = [cyc(4), cyc(4, [1, 3]), cyc(4, [2, 4]), cyc(4, [1, 3], [2, 4]), cyc(4, [1, 2], [3, 4]), cyc(4, [1, 4], [2, 3]), cyc(4, [1, 2, 3, 4]), cyc(4, [1, 4, 3, 2])];
  assert(setKey(D) === setKey(listed), '例 1 列的 8 个元素');
  // 例 2：S_5 的西罗 5 子群
  const S5 = permutations(5);
  const fives = new Set(S5.filter((g) => order(g) === 5).map((g) => setKey(generate([g], 5))));
  assert(fives.size === 6 && normalizer(S5, generate([cyc(5, [1, 2, 3, 4, 5])], 5)).length === 20, '例 2');
  checkDinners();
}

function checkDinners(): void {
  const file = path.join(ROOT, 'content/math/abstract-algebra/sylow/dinners.svg');
  if (!fs.existsSync(file)) return;
  const svg = fs.readFileSync(file, 'utf8');
  const pts = ['0,-58', '55.2,-17.9', '34.1,46.9', '-34.1,46.9', '-55.2,-17.9'];
  const edges = (list: number[]): string[] => list.map((x, i) => [x, list[(i + 1) % 5]].sort((a, b) => a - b).join('-')).sort();
  const polys = [...svg.matchAll(/<polygon points="([^"]+)"([^>]*)>/g)].map((m) => ({ e: edges(m[1].split(' ').map((q) => pts.indexOf(q) + 1)), dashed: m[2].includes('dasharray') }));
  const labels = [...svg.matchAll(/<text x="0" y="90">([\d ]+)<\/text>/g)].map((m) => m[1].split(' ').map(Number));
  assert(polys.length === 12 && labels.length === 6, 'dinners.svg 应有 6 幅小图');
  const seen = new Set<string>();
  labels.forEach((lab, i) => {
    const [dash, solid] = [polys[2 * i], polys[2 * i + 1]];
    assert(dash.dashed && !solid.dashed, 'dinners.svg 的虚实');
    assert(solid.e.join() === edges(lab).join(), `dinners.svg 第 ${i + 1} 幅的次序和实线不符`);
    assert(new Set([...dash.e, ...solid.e]).size === 10, `dinners.svg 第 ${i + 1} 幅的边没有分完`);
    seen.add([dash.e.join(), solid.e.join()].sort().join('|'));
  });
  assert(seen.size === 6, 'dinners.svg 六幅应互不相同');
}

function checkHardProblems(): void {
  // p5
  const f = ([x, y, z]: number[]): number[] => {
    if (x < y - z) return [x + 2 * z, z, y - x - z];
    if (y - z < x && x < 2 * y) return [2 * y - x, y, x - y + z];
    assert(x > 2 * y, 'p5：落在分界上');
    return [x - 2 * y, x - y + z, y];
  };
  for (const n of [5, 13, 17, 21, 29, 37, 41, 53]) {
    const S: number[][] = [];
    for (let x = 1; x * x < n; x++) for (let y = 1; 4 * y < n; y++) for (let z = 1; x * x + 4 * y * z <= n; z++) if (x * x + 4 * y * z === n) S.push([x, y, z]);
    const inS = new Set(S.map((t) => t.join()));
    assert(S.every((t) => inS.has(f(t).join()) && f(f(t)).join() === t.join()), 'p5：f 应是 S 上的对合');
    const fixed = S.filter((t) => f(t).join() === t.join()).map((t) => t.join());
    if (n === 21) assert(S.length === 4 && fixed.join(' ') === '1,1,5 3,3,1', 'p5（4）');
    else assert(S.length % 2 === 1 && fixed.join(' ') === `1,1,${(n - 1) / 4}` && S.some((t) => t[1] === t[2]), `p5：n = ${n}`);
  }
  // p5（3）：p = 17 的那条路；2000 以内除以 4 余 1 的素数，从 (1,1,k) 出发轮流走都停在 y = z
  assert(f([1, 7, 1]).join() === '3,1,5' && f([3, 1, 5]).join() === '1,7,1', 'p5：p = 29 的例子');
  const walk = (k: number): number[][] => {
    const path = [[1, 1, k]];
    for (let swap = true; path[path.length - 1][1] !== path[path.length - 1][2]; swap = !swap) {
      const [x, y, z] = path[path.length - 1];
      path.push(swap ? [x, z, y] : f([x, y, z]));
      assert(path.length < 100000, 'p5：没有停');
    }
    return path;
  };
  assert(walk(4).map((t) => t.join('')).join() === '114,141,312,321,122', 'p5（3）');
  for (let n = 5; n < 2000; n += 4) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) prime = false;
    if (!prime) continue;
    const [x, y] = walk((n - 1) / 4).at(-1)!;
    assert(x * x + 4 * y * y === n, 'p5（3）：终点');
  }
  // p6（2）：p = 2，8 个点分块造出来，应有 2^7 个；p = 3，9 个点，应有 3^4 个
  assert(generate([cyc(8, [1, 2]), cyc(8, [1, 3], [2, 4]), cyc(8, [1, 5], [2, 6], [3, 7], [4, 8])], 8).length === 128, 'p6：S_8');
  assert(generate([cyc(9, [1, 2, 3]), cyc(9, [1, 4, 7], [2, 5, 8], [3, 6, 9])], 9).length === 81, 'p6：S_9');
  // p7
  const H = generate([cyc(4, [1, 2], [3, 4])], 4);
  const C = generate([cyc(4, [1, 2, 3])], 4);
  assert(normalizer(A4, H).length === 4 && normalizer(A4, C).length === 3, 'p7（1）');
  // p7（2）：80 个元素的群写成 10 个点的置换：五盏灯各两个点（2i、2i+1），拨动偶数盏、转圈
  const flip = (i: number, j: number): Perm => Array.from({ length: 10 }, (_v, x) => (x >> 1 === i || x >> 1 === j ? x ^ 1 : x));
  const lamps = generate([flip(0, 1), Array.from({ length: 10 }, (_v, x) => (x + 2) % 10)], 10);
  assert(lamps.length === 80 && lamps.filter((g) => order(g) === 5).length === 64, 'p3 解答的五盏灯');
  assert(sizes(allSubgroups(lamps)) === '1,2,4,8,16,5,80'.split(',').map(Number).sort((a, b) => a - b).join(), 'p7（2）');
  // 讲解：从 {e,(1 2)(3 4)} 往上，正规化子有 8 个，商群里挑两种，合出两个 4 元子群
  assert(normalizer(S4, H).length === 8, '讲解：正规化子太大的例子');
  for (const g of [cyc(4, [1, 2]), cyc(4, [1, 3], [2, 4])]) assert(generate([...H, g], 4).length === 4, '讲解：合起来是 4 元子群');
  const A5 = permutations(5).filter(isEven);
  assert(sizes(allSubgroups(A5)) === '1,2,3,4,5,6,10,12,60' && A5.filter((g) => order(g) === 5).length === 24, 'p7（3）');
  // p8
  const sol = (G: Perm[], n: number): number => G.filter((g) => n % order(g) === 0).length;
  assert(sol(S4, 4) === 16 && sol(S4, 6) === 18 && sol(permutations(3), 4) === 4, 'p8');
  // p8（4）：S_3 里解恰有 n 个又不成子群的 n 只有 4（解数至多 6，所以查到 6 就够，多查一些）
  const bad: number[] = [];
  for (let n = 1; n <= 60; n++) {
    const X = permutations(3).filter((g) => n % order(g) === 0);
    if (X.length === n && generate(X, 3).length !== n) bad.push(n);
  }
  assert(bad.join() === '4', 'p8（4）');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.sylow',
  notes: {
    p1: '拿循环群、把 49 拆开的交换群、魔方群本身当三个元素个数相同的证人群，数 11 阶、49 阶的元素；有一个群里不成立就不能断定。留下的两条各有依据：11 整除元素个数（柯西），125 是 5 的最高次幂（西罗第一定理）；121 不整除。',
    p2: '造出 24 个点上的马蒂厄群 M_24，用施赖埃尔-西姆斯算法核元素个数；S_24 里 23-轮换的正规化子有 506 个元素，逐个判断属不属于它，数出 253 = 23×11。另用大整数对四个候选逐个查第三定理，只剩同一个。',
    p3: '用 16 个元素的有限域的加法配上乘 5 次单位根，造出 80 个元素、5 个元素的子群不止一个的群，逐个求阶；从 {e} 起逐个添元素收集全部 2 的幂个元素的子群，数 16 个元素的。',
    p4: '枚举 8! 种换法，把每两队相遇的轮次写成签名：和原来签名相同的换法有几种，不同的签名有几个。16 支球队用分半区的递推算出张数，和 16! ÷ 2^15 比对，再取奇偶。',
  },
  compute() {
    checkLesson();
    checkHardProblems();
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
