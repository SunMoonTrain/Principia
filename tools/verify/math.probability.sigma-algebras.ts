// 独立验算 math.probability.sigma-algebras 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.sigma-algebras.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限集上的集族：子集用位掩码表示 ----

/** 由生成元出发，反复补上补集和两两的并，直到不再变大（有限集上可数并就是有限并）。不用讲解里的定理 3。 */
function closure(gens: number[], n: number): Set<number> {
  const full = (1 << n) - 1;
  const F = new Set<number>([0, full, ...gens]);
  let grew = true;
  while (grew) {
    grew = false;
    const cur = [...F];
    for (const a of cur) {
      const c = full & ~a;
      if (!F.has(c)) {
        F.add(c);
        grew = true;
      }
      for (const b of cur) {
        const u = a | b;
        if (!F.has(u)) {
          F.add(u);
          grew = true;
        }
      }
    }
  }
  return F;
}

/** 有限集 {0..n-1} 上一个集族是不是 σ 代数：含全集，对补、两两的并封闭。 */
function isSigmaFinite(F: Set<number>, n: number): boolean {
  const full = (1 << n) - 1;
  if (!F.has(full)) return false;
  for (const a of F) {
    if (!F.has(full & ~a)) return false;
    for (const b of F) if (!F.has(a | b)) return false;
  }
  return true;
}

const mask = (elems: number[]): number => elems.reduce((m, e) => m | (1 << e), 0);

// ---- p1 ----
// 七段数码管，g 段坏了。Ω = {0..9}，数字 d 记成位 d。各数字点亮的段照题面的表。
// 两种办法：(a) 照「能判断」的字面，逐个枚举 2^10 个子集，看屏幕一样的两个数字是否总是同属于或同不属于；
// (b) 以「a 段亮」……「f 段亮」（g 段永远不亮，「g 段亮」是空集）为生成元求闭包。两者要一致。不用定理 3 的分组公式。
function p1(): number {
  const lit = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
  // 核对题面的表就是常见写法：每个数字的段数
  const segCount = [6, 2, 5, 5, 4, 5, 6, 3, 7, 6];
  lit.forEach((s, d) => {
    if (s.length !== segCount[d]) throw new Error(`p1 数字 ${d} 的段数不对`);
  });
  const screen = lit.map((s) => [...s].filter((c) => c !== 'g').sort().join(''));
  const n = 10;
  // (a)
  let judgeable = 0;
  for (let m = 0; m < 1 << n; m++) {
    let ok = true;
    for (let i = 0; i < n && ok; i++)
      for (let j = i + 1; j < n; j++)
        if (screen[i] === screen[j] && ((m >> i) & 1) !== ((m >> j) & 1)) {
          ok = false;
          break;
        }
    if (ok) judgeable++;
  }
  // (b)
  const gens = [...'abcdefg'].map((c) => mask(screen.flatMap((s, d) => (s.includes(c) ? [d] : []))));
  const sig = closure(gens, n).size;
  if (sig !== judgeable) throw new Error(`p1 两种算法不一致：${sig} 和 ${judgeable}`);
  // 好的数码管（g 段正常）应当十个数字各不相同，2^10 个集合：核对常见的错答确实是 1024
  const full = lit.map((s) => [...s].sort().join(''));
  if (new Set(full).size !== 10) throw new Error('p1 正常时十个数字应各不相同');
  if (closure([...'abcdefg'].map((c) => mask(full.flatMap((s, d) => (s.includes(c) ? [d] : [])))), n).size !== 1024)
    throw new Error('p1 正常时应是 1024');
  return sig;
}

// ---- p2 ----
// Ω = N⁺ 无限，分两种办法：
// · A、B、C 在截断 {1..12} 上照字面造出集族，检查对补、对并封闭（A 的集族只有 8 个集合，B、C 的可数并封闭也逐项照字面推得出，
//   截断只是核对写法）；
// · D 在 {1..12} 上找 {1} ∪ {2}；
// · E 用以 4 为周期的集合（模 4 的余数类的并）找反例：{4k} 和 {4k+2} 都在 E 里，并是全体偶数，补集是全体奇数，没有偶数。
function p2(): number[] {
  const n = 12; // 位 i 表示正整数 i+1
  const all: number[] = [];
  for (let m = 0; m < 1 << n; m++) all.push(m);
  const inS = (m: number, x: number) => ((m >> (x - 1)) & 1) === 1;

  // A：x 和 x+3 同属于或同不属于（x+3 ≤ 12 时才查得到）
  const FA = new Set(all.filter((m) => [...Array(n - 3).keys()].every((i) => inS(m, i + 1) === inS(m, i + 4))));
  // B：偶数集的子集，或包含全体奇数
  const odds = mask([0, 2, 4, 6, 8, 10]);
  const evens = mask([1, 3, 5, 7, 9, 11]);
  const FB = new Set(all.filter((m) => (m & ~evens) === 0 || (m & odds) === odds));
  // C：1 和 2 同属于或同不属于
  const FC = new Set(all.filter((m) => inS(m, 1) === inS(m, 2)));
  // D
  const full = (1 << n) - 1;
  const one = mask([0]);
  const two = mask([1]);
  const FD = new Set([0, one, full & ~one, full, two, full & ~two]);

  // E：以 4 为周期的集合，记成模 4 余数 {0,1,2,3} 的子集（余数 0、2 是偶数）。
  // 「S 和补集里都有无穷多个偶数」在周期集合上就是：S 含一个偶的余数，补集也含一个偶的余数。
  const evenRes = [0, 2];
  const inE = (r: number) => {
    if (r === 0 || r === 15) return true;
    const sHas = evenRes.some((e) => (r >> e) & 1);
    const cHas = evenRes.some((e) => !((r >> e) & 1));
    return sHas && cHas;
  };
  const FE = new Set([...Array(16).keys()].filter(inE));
  const eClosed = [...FE].every((a) => FE.has(15 & ~a) && [...FE].every((b) => FE.has(a | b)));
  if (!FE.has(1) || !FE.has(4) || FE.has(1 | 4)) throw new Error('p2 的 E 反例没造对');

  const ok = [isSigmaFinite(FA, n), isSigmaFinite(FB, n), isSigmaFinite(FC, n), isSigmaFinite(FD, n), eClosed];
  if (FA.size !== 8) throw new Error('A 的截断应恰有 8 个集合');
  return ok.flatMap((v, i) => (v ? [i + 1] : []));
}

// ---- p3 ----
// Ω：ABO 基因对（不计次序）6 种 × Rh 基因对 3 种 = 18 个样本点。
// 两种办法算「能判断的事件」：(a) 照字面，逐个枚举 2^18 个子集，看报告一样的两个人是否总是同属于或同不属于；
// (b) 由报告的各个说法（「A 型」「Rh 阴性」等）作生成元，用 closure 求 σ 代数。两者要一致。
function p3(): number[] {
  const abo = ['AA', 'AO', 'BB', 'BO', 'AB', 'OO'];
  const aboType = (g: string) =>
    g === 'AB' ? 'AB' : g === 'OO' ? 'O' : g.includes('A') ? 'A' : 'B';
  const rh = ['DD', 'Dd', 'dd'];
  const pts: { t: string; neg: boolean }[] = [];
  for (const g of abo) for (const r of rh) pts.push({ t: aboType(g), neg: r === 'dd' });
  const n = pts.length;
  if (n !== 18) throw new Error('样本点个数不对');
  const report = pts.map((p) => `${p.t}/${p.neg ? '-' : '+'}`);

  // (a)
  let judgeable = 0;
  for (let m = 0; m < 1 << n; m++) {
    let ok = true;
    for (let i = 0; i < n && ok; i++)
      for (let j = i + 1; j < n; j++)
        if (report[i] === report[j] && ((m >> i) & 1) !== ((m >> j) & 1)) {
          ok = false;
          break;
        }
    if (ok) judgeable++;
  }
  // (b)
  const gens: number[] = [];
  for (const t of ['A', 'B', 'AB', 'O']) gens.push(mask(pts.flatMap((p, i) => (p.t === t ? [i] : []))));
  gens.push(mask(pts.flatMap((p, i) => (p.neg ? [i] : []))));
  const sig = closure(gens, n).size;
  if (sig !== judgeable) throw new Error(`p3 两种算法不一致：${sig} 和 ${judgeable}`);
  const totalSubsets = 2 ** n;
  return [sig, totalSubsets - sig];
}

// ---- p4 ----
// 「第一个 7 在第 k 位」：前 k-1 位都不是 7、第 k 位是 7，是若干个长 10^{-k} 的区间的并。
// 区间个数先对 k ≤ 6 逐个枚举数字串数出来，再和 9^{k-1} 对照；k 取到 400 求和（余项 < 0.9^400，远小于 1e-15）。
// 「一直没有 7」的概率是 0，不影响答案。另用伪随机数取 10^6 个数粗查一遍。
function p4(): number {
  for (let k = 1; k <= 6; k++) {
    let cnt = 0;
    const total = 10 ** k;
    for (let s = 0; s < total; s++) {
      const d = String(s).padStart(k, '0');
      if (d.indexOf('7') === k - 1) cnt++;
    }
    if (cnt !== 9 ** (k - 1)) throw new Error(`p4 第 ${k} 位的计数不对`);
  }
  let sum = 0;
  for (let k = 2; k <= 400; k += 2) sum += 0.9 ** (k - 1) * 0.1;
  if (!Number.isFinite(sum)) throw new Error('p4 求和溢出');

  // 粗查：mulberry32 伪随机数，逐位取数字，看前 200 位（0.9^200 可以忽略）
  let seed = 20261221;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const u = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return Math.floor(u * 10);
  };
  let hit = 0;
  const N = 1_000_000;
  for (let t = 0; t < N; t++) {
    for (let k = 1; k <= 200; k++) {
      if (rnd() === 7) {
        if (k % 2 === 0) hit++;
        break;
      }
    }
  }
  if (Math.abs(hit / N - sum) > 0.003) throw new Error(`p4 模拟和求和差得太多：${hit / N}`);
  return sum;
}

export const verification: Verification = {
  lesson: 'math.probability.sigma-algebras',
  notes: {
    p1: '七段数码管 g 段坏：照题面的表去掉 g 得到屏幕；照「能判断」的字面枚举 2^10 个子集（屏幕一样的数字不拆开），另以「a 段亮」…「g 段亮」为生成元求闭包，两者一致（不用定理 3 的分组）；另核 g 段正常时是 1024。',
    p2: 'A、B、C 在截断 {1..12} 上照字面造集族、查对补和对并封闭（A 截断后恰 8 个集合）；D 找 {1}∪{2}；E 在以 4 为周期的集合上找反例 {4k}∪{4k+2}。',
    p3: '18 个样本点（6 种 ABO 基因对 × 3 种 Rh 基因对）；照「能判断」的字面枚举 2^18 个子集，另由报告的各说法作生成元求闭包，两者一致；第二个数是 2^18 减去它。',
    p4: '第一个 7 在第 k 位的区间个数对 k ≤ 6 逐个枚举数字串核成 9^(k−1)，各长 10^(−k)；偶数 k 求和到 400；另用 10^6 个伪随机数粗查。',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
