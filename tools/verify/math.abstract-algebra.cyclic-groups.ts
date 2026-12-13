// 独立验算 math.abstract-algebra.cyclic-groups 的 p1–p4（简单题、中等题）。
// 只按题意枚举，不套讲解的公式 n/gcd(n,k)、φ(n)；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.cyclic-groups.ts
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错）：
// - 定理 1–3 和推论：对 n = 1…16 枚举 Z_n 的全部子集，用子群判别挑出子群，核「子群都是 ⟨[m]⟩、m | n」
//   「子群个数 = n 的正因数个数、每个正因数恰一个」「ord([k]) = n/gcd(n,k)」「生成元个数 = 1…n 里与 n 互素的数的个数」；
//   p6 的「H ⊆ K 当且仅当 |H| 整除 |K|」；p5 的 Σ_{d|n} φ(d) = n（n ≤ 200，按阶数元素）。
// - Z12：开头的小三度走 C、E♭、F♯、A；大三度和三全音合起来走出全音音阶；例 1 的表；能走遍的步长 1、5、7、11；
//   图上 6 个子群和哈斯图的 7 条线；五度圈的顺序 C G D A E B F♯ C♯ G♯ E♭ B♭ F。
// - 例 2：17Z ∩ 6Z 里最小的正数 102；12Z ∩ 6Z = 12Z（在 −2000…2000 上逐个比）。
// - Z 的子群：在 −60…60 上枚举由一组生成元生成的子群，最小正数 m 时等于 mZ。
// - p7、p8 的数在后面 checkHardThinking 里核（读完参考解答以后补的，见报告）。
// - 复核时第 3 题换成散列表的题（原来是干支数 Z_60 的子群，答案 12），p3 的验算跟着换了。
// - 批次 28 收尾时第 1 题换成「Z_288 的子群里元素个数是偶数的有几个」（原来是 Z_40 的生成元个数，答案 16），
//   p1 的验算跟着换了（docs/reviews/batch-28-closeout.md）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---------------------------------------------------------------------------
// 通用：Z_n 里一个元素生成的集合（从 0 起反复加 k，直到回 0）。
// ---------------------------------------------------------------------------

function generated(n: number, k: number): number[] {
  const seen: number[] = [];
  let x = 0;
  do {
    seen.push(x);
    x = (x + k) % n;
  } while (x !== 0);
  return seen.sort((a, b) => a - b);
}
const key = (s: (number | string)[]) => s.join(',');
function gcdNaive(a: number, b: number): number {
  // 只用于对照：最大的公因数，逐个试
  a = Math.abs(a);
  b = Math.abs(b);
  if (a === 0) return b;
  if (b === 0) return a;
  for (let d = Math.min(a, b); d >= 1; d--) if (a % d === 0 && b % d === 0) return d;
  return 1;
}
const divisors = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);

// 枚举 Z_n 的全部非空子集，用子群判别（a − b 仍在里面）挑出子群。
function allSubgroups(n: number): number[][] {
  const out: number[][] = [];
  for (let mask = 1; mask < 1 << n; mask++) {
    const S: number[] = [];
    for (let i = 0; i < n; i++) if (mask & (1 << i)) S.push(i);
    const inS = (x: number) => (mask & (1 << x)) !== 0;
    let ok = true;
    for (const a of S) {
      for (const b of S)
        if (!inS((((a - b) % n) + n) % n)) {
          ok = false;
          break;
        }
      if (!ok) break;
    }
    if (ok) out.push(S);
  }
  return out;
}

function checkTheorems(): void {
  for (let n = 1; n <= 16; n++) {
    const subs = allSubgroups(n);
    const cyclic = new Set(Array.from({ length: n }, (_, k) => key(generated(n, k))));
    // 定理 1：每个子群都是某个 ⟨[k]⟩
    for (const H of subs) if (!cyclic.has(key(H))) throw new Error(`Z_${n} 的子群 {${H}} 不是循环的`);
    // 定理 1 的 m：子群里最小的正元素 m 整除 n，且 H = ⟨[m]⟩
    for (const H of subs)
      if (H.length > 1) {
        const m = H.find((x) => x > 0)!;
        if (n % m !== 0 || key(generated(n, m)) !== key(H)) throw new Error(`Z_${n}：最小正元素 ${m} 不对`);
      }
    // 定理 3：每个正因数 d 恰一个 d 元子群，没有别的
    const sizes = subs.map((H) => H.length).sort((a, b) => a - b);
    if (key(sizes) !== key(divisors(n))) throw new Error(`Z_${n} 子群的大小 ${sizes}，n 的因数 ${divisors(n)}`);
    // 定理 2：ord([k]) = n/gcd(n,k)
    for (let k = 0; k < n; k++)
      if (generated(n, k).length !== n / gcdNaive(n, k)) throw new Error(`Z_${n} 里 [${k}] 的阶不对`);
    // 推论：生成元个数 = 1…n 里与 n 互素的数的个数
    const gens = Array.from({ length: n }, (_, k) => k).filter((k) => generated(n, k).length === n).length;
    const phi = Array.from({ length: n }, (_, i) => i + 1).filter((k) => gcdNaive(k, n) === 1).length;
    if (gens !== phi) throw new Error(`Z_${n} 生成元 ${gens} 个，φ = ${phi}`);
    // p6：H ⊆ K 当且仅当 |H| 整除 |K|
    for (const H of subs)
      for (const K of subs) {
        const sub = H.every((x) => K.includes(x));
        if (sub !== (K.length % H.length === 0)) throw new Error(`Z_${n}：含于和整除对不上`);
      }
  }
  // p5：Σ_{d|n} φ(d) = n，按阶给 Z_n 的元素分组数
  for (let n = 1; n <= 200; n++) {
    const byOrder = new Map<number, number>();
    for (let k = 0; k < n; k++) {
      const o = generated(n, k).length;
      byOrder.set(o, (byOrder.get(o) ?? 0) + 1);
    }
    let sum = 0;
    for (const d of divisors(n)) {
      const phi = Array.from({ length: d }, (_, i) => i + 1).filter((k) => gcdNaive(k, d) === 1).length;
      if ((byOrder.get(d) ?? 0) !== phi) throw new Error(`Z_${n} 里阶是 ${d} 的元素个数不是 φ(${d})`);
      sum += phi;
    }
    if (sum !== n) throw new Error(`Σφ(d) ≠ ${n}`);
  }
  // Z 的子群：在一个窗口里，由几组生成元生成的子群等于 mZ，m 是其中最小的正数
  const W = 60;
  for (const gensZ of [[6, 15], [17, 6], [12, 18, 30], [0], [7], [-4, 10]]) {
    const H = new Set<number>([0]);
    let grew = true;
    while (grew) {
      grew = false;
      for (const a of [...H])
        for (const g of gensZ)
          for (const b of [a + g, a - g])
            if (Math.abs(b) <= 4 * W && !H.has(b)) {
              H.add(b);
              grew = true;
            }
    }
    const pos = [...H].filter((x) => x > 0 && x <= W);
    const m = pos.length ? Math.min(...pos) : 0;
    for (let x = -W; x <= W; x++) if (H.has(x) !== (m === 0 ? x === 0 : x % m === 0)) throw new Error(`Z 的子群 ⟨${gensZ}⟩ 不是 ${m}Z`);
  }
}

// ---------------------------------------------------------------------------
// 十二平均律：0 = C，往上一个半音加 1。
// ---------------------------------------------------------------------------

const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'B♭', 'B'];

function checkMusic(): void {
  // 开头：每次 3 个半音走 C、E♭、F♯、A；每次 7 个半音走遍 12 个
  if (generated(12, 3).map((x) => NAMES[x]).join(' ') !== 'C E♭ F♯ A') throw new Error('小三度走的音不对');
  if (generated(12, 7).length !== 12) throw new Error('纯五度应走遍 12 个音');
  // 讲解：只走 ±4、±6，从 C 能到的音
  const reach = new Set<number>([0]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const a of [...reach])
      for (const s of [4, -4, 6, -6]) {
        const b = (((a + s) % 12) + 12) % 12;
        if (!reach.has(b)) {
          reach.add(b);
          grew = true;
        }
      }
  }
  if ([...reach].sort((a, b) => a - b).map((x) => NAMES[x]).join(' ') !== 'C D E F♯ G♯ B♭') throw new Error('大三度加三全音走到的不是全音音阶');
  // 能走遍的步长
  const full = Array.from({ length: 11 }, (_, i) => i + 1).filter((k) => generated(12, k).length === 12);
  if (key(full) !== '1,5,7,11') throw new Error(`能走遍的步长 ${full}`);
  // 例 1 的表：按叠出的集合分组
  const groups = new Map<string, number[]>();
  for (let k = 1; k <= 11; k++) {
    const s = key(generated(12, k));
    groups.set(s, [...(groups.get(s) ?? []), k]);
  }
  const table: Record<string, string> = {
    '1,5,7,11': 'C C♯ D E♭ E F F♯ G G♯ A B♭ B',
    '2,10': 'C D E F♯ G♯ B♭',
    '3,9': 'C E♭ F♯ A',
    '4,8': 'C E G♯',
    '6': 'C F♯',
  };
  if (groups.size !== 5) throw new Error('例 1 应有 5 组');
  for (const [set, ks] of groups) {
    const names = set.split(',').map((x) => NAMES[Number(x)]).join(' ');
    if (table[key(ks)] !== names) throw new Error(`例 1：步长 ${ks} 叠出 ${names}`);
  }
  // 例 1 末句：步长 1…12 共 12 种，各组 4、2、2、2、1 种，加步长 12 的 1 种
  // 五度圈（图右）：从 C 起每次 +7
  const circle: string[] = [];
  let x = 0;
  do {
    circle.push(NAMES[x]);
    x = (x + 7) % 12;
  } while (x !== 0);
  if (circle.join(' ') !== 'C G D A E B F♯ C♯ G♯ E♭ B♭ F') throw new Error(`五度圈 ${circle}`);
  // 图左：6 个子群、哈斯图的线（H ⊂ K 且中间没有别的）
  const subs = allSubgroups(12);
  if (subs.length !== 6) throw new Error('Z12 应有 6 个子群');
  const covers: string[] = [];
  for (const H of subs)
    for (const K of subs) {
      if (H.length >= K.length || !H.every((y) => K.includes(y))) continue;
      const between = subs.some(
        (M) => M.length > H.length && M.length < K.length && H.every((y) => M.includes(y)) && M.every((y) => K.includes(y)),
      );
      if (!between) covers.push(`${H.length}<${K.length}`);
    }
  if (key(covers.sort()) !== key(['1<2', '1<3', '2<4', '2<6', '3<6', '4<12', '6<12'].sort()))
    throw new Error(`哈斯图的线 ${covers}`);
}

// ---------------------------------------------------------------------------
// 例 2：周期蝉 17 年、天敌 6 年、同在第 0 年出现。
// ---------------------------------------------------------------------------

function checkCicada(): void {
  const both = (a: number, b: number) =>
    Array.from({ length: 4001 }, (_, i) => i - 2000).filter((y) => y % a === 0 && y % b === 0);
  const s = both(17, 6);
  const m = Math.min(...s.filter((y) => y > 0));
  if (m !== 102) throw new Error(`17、6：${m}`);
  if (!s.every((y) => y % 102 === 0)) throw new Error('17Z∩6Z 应是 102Z');
  if (102 / 17 !== 6) throw new Error('蝉钻出 6 次撞一次');
  const t = both(12, 6);
  if (!t.every((y) => y % 12 === 0) || t.length !== Array.from({ length: 4001 }, (_, i) => i - 2000).filter((y) => y % 12 === 0).length)
    throw new Error('12Z∩6Z 应是 12Z');
}

// ---------------------------------------------------------------------------
// 题目
// ---------------------------------------------------------------------------

// p1（收尾时换的题）：Z_288 的子群里，元素个数是偶数的有几个（Z_288 本身也算）。
// 不用定理 1、3：Z_288 的子集太多，不能像 checkTheorems 那样逐个试，改成从 {0} 出发、
// 每次往已找到的子群里添一个不在里面的元素、取它们生成的子群（反复加减直到封闭），
// 直到找不到新的。每个子群都能这样一个元素一个元素地添出来，所以找到的就是全部子群。
// gens 生成的子群：从 0 起，对已到的每个数加、减每个生成元，直到不再长（广度优先）。
function closureZn(n: number, gens: number[]): Set<number> {
  const H = new Set<number>([0]);
  const todo = [0];
  while (todo.length) {
    const a = todo.pop()!;
    for (const g of gens)
      for (const c of [(a + g) % n, (((a - g) % n) + n) % n])
        if (!H.has(c)) {
          H.add(c);
          todo.push(c);
        }
  }
  return H;
}
function allSubgroupsByClosure(n: number): number[][] {
  // 每个找到的子群记下生成它的那几个元素，添元素时只在这几个后面加一个
  const found = new Map<string, number[]>();
  const queue: { gens: number[]; H: Set<number> }[] = [{ gens: [], H: closureZn(n, []) }];
  found.set('0', [0]);
  while (queue.length) {
    const { gens, H } = queue.shift()!;
    for (let x = 0; x < n; x++) {
      if (H.has(x)) continue;
      const g2 = [...gens, x];
      const K = closureZn(n, g2);
      const s = [...K].sort((a, b) => a - b);
      const k = key(s);
      if (!found.has(k)) {
        found.set(k, s);
        queue.push({ gens: g2, H: K });
      }
    }
  }
  return [...found.values()];
}
function p1(): number {
  // 先在 n ≤ 16 上和逐个子集试出的子群对一遍，确认这个找法不漏
  for (let n = 1; n <= 16; n++) {
    const a = allSubgroups(n).map((s) => key(s)).sort();
    const b = allSubgroupsByClosure(n).map((s) => key(s)).sort();
    if (key(a) !== key(b)) throw new Error(`Z_${n}：两种找子群的办法对不上`);
  }
  const subs = allSubgroupsByClosure(288);
  // 顺带核题目文字里的数：共 18 个子群；奇数个元素的是 1、3、9；2 个元素的是 {[0],[144]}
  if (subs.length !== 18) throw new Error(`Z_288 的子群 ${subs.length} 个`);
  const odd = subs.map((s) => s.length).filter((m) => m % 2 === 1).sort((a, b) => a - b);
  if (key(odd) !== '1,3,9') throw new Error(`奇数个元素的子群：${odd}`);
  const two = subs.filter((s) => s.length === 2);
  if (two.length !== 1 || key(two[0]) !== '0,144') throw new Error('2 个元素的子群不对');
  return subs.filter((s) => s.length % 2 === 0).length;
}

// p2：阶是 54 的 g 取成 Z_54 的 [1]（它的阶是 54），g^21 就是 [21]；从 0 起反复加 21 数回到 0 的步数
function p2(): number {
  if (generated(54, 1).length !== 54) throw new Error('[1] 的阶应是 54');
  return generated(54, 21).length;
}

// p3（修订后换的题）：散列表 64 个槽，步长 k = 1…63。照题面逐步试槽：从 h 起，每次在当前槽号上加 k，
// 超过 63 就减 64，直到回到已试过的槽。对每个 k、每个起点 h，造一个「把试得到的槽全占满、其余空着」的表
// （表没满时才算），再照题面去存一条新数据，看是不是怎么试也找不到空槽。有某个 h 找不到的 k 计数。
// 另外对 k 是奇数的情形，随机造 2000 张没满的表、随机起点，核对总能找到空槽。
function probeFinds(occupied: boolean[], h: number, k: number): boolean {
  const n = occupied.length;
  const tried = new Set<number>();
  let x = h;
  while (!tried.has(x)) {
    if (!occupied[x]) return true;
    tried.add(x);
    x += k;
    if (x > n - 1) x -= n;
  }
  return false;
}
function p3(): number {
  const n = 64;
  let bad = 0;
  for (let k = 1; k <= n - 1; k++) {
    let found = false;
    for (let h = 0; h < n && !found; h++) {
      const reach = new Set<number>();
      let x = h;
      while (!reach.has(x)) {
        reach.add(x);
        x += k;
        if (x > n - 1) x -= n;
      }
      if (reach.size === n) continue; // 没满的表里没法把试得到的槽占满
      const occ = Array.from({ length: n }, (_, i) => reach.has(i));
      if (!probeFinds(occ, h, k)) found = true;
    }
    if (found) bad++;
  }
  // 奇数步长：随机的没满的表，总找得到
  let seed = 12345;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let t = 0; t < 2000; t++) {
    const k = 2 * Math.floor(rnd() * 32) + 1;
    const occ = Array.from({ length: n }, () => rnd() < 0.97);
    occ[Math.floor(rnd() * n)] = false;
    if (!probeFinds(occ, Math.floor(rnd() * n), k)) throw new Error(`奇数步长 ${k} 竟找不到空槽`);
  }
  return bad;
}

// p4：50 个等分点，k = 1…49 逐个模拟连线，连遍 50 个点的才算；图形按无向边的集合比；
// 再去掉正五十边形（k = 1 的边集），数剩下不同的边集
function p4(): number {
  const n = 50;
  const edgeSet = (k: number) => {
    const edges: string[] = [];
    let x = 0;
    do {
      const y = (x + k) % n;
      edges.push(x < y ? `${x}-${y}` : `${y}-${x}`);
      x = y;
    } while (x !== 0);
    return edges.sort().join(' ');
  };
  const figures = new Set<string>();
  for (let k = 1; k <= n - 1; k++) if (generated(n, k).length === n) figures.add(edgeSet(k));
  // 题面说 k 与 50 − k 同一个图形：核一遍
  for (let k = 1; k <= n - 1; k++) if (edgeSet(k) !== edgeSet(n - k)) throw new Error('k 与 50−k 的边集应相同');
  figures.delete(edgeSet(1));
  return figures.size;
}

// ---------------------------------------------------------------------------
// p7、p8 的数（读完题面和参考解答以后补的）
// ---------------------------------------------------------------------------

function orderMult(a: number, p: number): number {
  let x = a % p;
  for (let k = 1; k <= p; k++) {
    if (x === 1) return k;
    x = (x * a) % p;
  }
  return -1;
}

function checkHardThinking(): void {
  // p7：Z_23 的 22 个非零类对乘法；数阶是 22 的类；[2] 的阶
  const p = 23;
  const gens = Array.from({ length: p - 1 }, (_, i) => i + 1).filter((a) => orderMult(a, p) === p - 1);
  if (gens.length !== 10) throw new Error(`Z_23 乘法生成元 ${gens.length} 个`);
  if (orderMult(2, p) !== 11) throw new Error(`[2] 在 Z_23 里的阶 ${orderMult(2, p)}`);
  if (gens[0] !== 5) throw new Error(`最小的生成元 ${gens[0]}`);
  // 安全素数 p = 2q + 1：非零类的阶只能是 1、2、q、2q（按阶分组核一遍）
  for (const sp of [5, 7, 11, 23, 47, 59, 83, 107]) {
    const q = (sp - 1) / 2;
    const orders = new Set(Array.from({ length: sp - 1 }, (_, i) => orderMult(i + 1, sp)));
    for (const o of orders) if (![1, 2, q, 2 * q].includes(o)) throw new Error(`安全素数 ${sp} 里出现阶 ${o}`);
    const cnt = Array.from({ length: sp - 1 }, (_, i) => i + 1).filter((a) => orderMult(a, sp) === sp - 1).length;
    const phiPm1 = Array.from({ length: sp - 1 }, (_, i) => i + 1).filter((k) => gcdNaive(k, sp - 1) === 1).length;
    if (cnt !== phiPm1) throw new Error(`${sp}：生成元 ${cnt}，φ(p−1) = ${phiPm1}`);
  }
  // p8：(3/2)^12 与 2^7；十九平均律
  const r = (3 / 2) ** 12 / 2 ** 7;
  if (Math.abs(r - 1.01364) > 1e-4) throw new Error(`(3/2)^12 / 2^7 = ${r}`);
  const fifth = Math.log2(1.5);
  const best19 = Math.round(fifth * 19);
  if (best19 !== 11) throw new Error(`十九平均律的五度应取 11 份，得 ${best19}`);
  if (generated(19, 11).length !== 19) throw new Error('19 等分里 11 份应走遍');
  // 19 是素数：1…18 都能走遍
  if (Array.from({ length: 18 }, (_, i) => i + 1).some((k) => generated(19, k).length !== 19)) throw new Error('19 等分：应每步都走遍');
  // 24 等分（四分之一音）：五度取 14 份，走到 12 个音
  const best24 = Math.round(fifth * 24);
  if (best24 !== 14) throw new Error(`24 等分的五度应取 14 份，得 ${best24}`);
  if (generated(24, 14).length !== 12) throw new Error(`24 等分里 14 份走到 ${generated(24, 14).length} 个音`);
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.cyclic-groups',
  notes: {
    p1:
      '（收尾换的题）从 {0} 起每次往已找到的子群里添一个元素、取反复加减得到的封闭集合，找出 Z_288 的全部子群' +
      '（这个找法先在 n ≤ 16 上和逐个子集试的结果对过），共 18 个，元素个数是偶数的 15 个（不用定理 3 和因数个数）。',
    p2: '阶 54 的 g 取成 Z_54 的 [1]，g^21 是 [21]；从 0 起反复加 21，第 18 步回到 0。',
    p3:
      '（修订后的散列表题）对 k = 1…63、每个起点 h 照题面逐步试槽（加 k，超过 63 减 64），把试得到的槽占满、其余空着（表没满时），' +
      '再存一条新数据看找不找得到：有某个 h 找不到的 k 共 31 个（全是偶数）；奇数步长在 2000 张随机的没满的表上都找得到。',
    p4:
      '对 k = 1…49 模拟连线，只留连遍 50 个点的，图形按无向边的集合去重（顺带核了 k 与 50−k 边集相同），' +
      '得 10 种，去掉 k = 1 的正五十边形剩 9 种。',
  },
  compute() {
    checkTheorems();
    checkMusic();
    checkCicada();
    checkHardThinking();
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
