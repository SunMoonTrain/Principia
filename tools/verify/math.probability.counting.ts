// 独立验算 math.probability.counting 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.counting.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 公式核对用的小工具（只用来和枚举的结果对照，不代替枚举） ----

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

/** 排列数 n(n−1)…(n−k+1)。 */
function perm(n: number, k: number): number {
  let r = 1;
  for (let i = 0; i < k; i++) r *= n - i;
  return r;
}

/** 组合数 n!/(k!(n−k)!)。 */
function choose(n: number, k: number): number {
  return perm(n, k) / factorial(k);
}

// ---- 枚举 ----

/** {0,…,n−1} 的全部排列（每个排列是一个数组）。 */
function permutations(n: number): number[][] {
  const out: number[][] = [];
  const cur: number[] = [];
  const used = new Array<boolean>(n).fill(false);
  const rec = () => {
    if (cur.length === n) {
      out.push([...cur]);
      return;
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(i);
      rec();
      cur.pop();
      used[i] = false;
    }
  };
  rec();
  return out;
}

/**
 * 多重集（字母 → 个数）的全部不同排列：每一位依次试每种还有剩余的字母，
 * 同一位上同一种字母只试一次，所以生成的字母串互不相同；再放进 Set 核对确实没有重复。
 */
function multisetArrangements(counts: Map<string, number>): string[] {
  const letters = [...counts.keys()].sort();
  const left = new Map(counts);
  const total = [...counts.values()].reduce((s, c) => s + c, 0);
  const out: string[] = [];
  const cur: string[] = [];
  const rec = () => {
    if (cur.length === total) {
      out.push(cur.join(''));
      return;
    }
    for (const ch of letters) {
      const c = left.get(ch) ?? 0;
      if (c === 0) continue;
      left.set(ch, c - 1);
      cur.push(ch);
      rec();
      cur.pop();
      left.set(ch, c);
    }
  };
  rec();
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.counting',
  notes: {
    p1:
      '6 本不同的书编号 0–5，4 个人依次编号；一种借法就是给 4 个人各配一本书、两人不同书，即长为 4、各位互不相同的书号序列。' +
      '枚举 6⁴ = 1296 个序列，留下各位互不相同的，数个数；再和 6×5×4×3 对照。',
    p2:
      '圆周上 11 个点取在 cos、sin(2πk/11) 处，枚举 i < j < k 的全部三点组，逐个用叉积算三角形面积的两倍，确认都不为 0（圆周上任意三点不共线），' +
      '数能组成三角形的三点组个数；再和 C(11,3) = 11·10·9/3! 对照。',
    p3:
      '枚举 7 个人（甲 = 0、乙 = 1）的全部 7! = 5040 种排法，数甲、乙位置之差的绝对值大于 1 的；' +
      '再用两种算法对照：7! − 2·6!（捆绑法算相邻的再减去），以及先排另外 5 人、再把甲乙插进 6 个空当（5!·6·5）。',
    p4:
      'MISSISSIPPI 的字母个数：M 1、I 4、S 4、P 2，共 11 个。按多重集逐位生成全部不同的字母串（同一位上同一种字母只放一次），放进 Set 核对没有重复、每串字母个数正确、原串在其中，数个数；' +
      '再和 11!/(1!·4!·4!·2!) 以及先选位置的 C(11,1)·C(10,4)·C(6,4)·C(2,2) 对照。',
  },
  compute() {
    // p1：6 本书里给 4 个人各配一本，两人不同书
    let p1 = 0;
    for (let a = 0; a < 6; a++)
      for (let b = 0; b < 6; b++)
        for (let c = 0; c < 6; c++)
          for (let d = 0; d < 6; d++) if (new Set([a, b, c, d]).size === 4) p1++;
    if (p1 !== perm(6, 4)) throw new Error(`p1 枚举 ${p1} 和 6×5×4×3 不一致`);

    // p2：圆周上 11 个点里取 3 个作顶点
    const n2 = 11;
    const pts = Array.from({ length: n2 }, (_, k) => [Math.cos((2 * Math.PI * k) / n2), Math.sin((2 * Math.PI * k) / n2)] as const);
    let p2 = 0;
    for (let i = 0; i < n2; i++)
      for (let j = i + 1; j < n2; j++)
        for (let k = j + 1; k < n2; k++) {
          const [x1, y1] = pts[i];
          const [x2, y2] = pts[j];
          const [x3, y3] = pts[k];
          const area2 = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);
          if (Math.abs(area2) < 1e-9) throw new Error(`p2 三点 ${i}、${j}、${k} 共线`);
          p2++;
        }
    if (p2 !== choose(11, 3)) throw new Error(`p2 枚举 ${p2} 和 C(11,3) 不一致`);

    // p3：7 人排成一队，甲（0）乙（1）不相邻
    let p3 = 0;
    for (const order of permutations(7)) {
      const pa = order.indexOf(0);
      const pb = order.indexOf(1);
      if (Math.abs(pa - pb) > 1) p3++;
    }
    if (p3 !== factorial(7) - 2 * factorial(6)) throw new Error(`p3 枚举 ${p3} 和 7! − 2·6! 不一致`);
    if (p3 !== factorial(5) * perm(6, 2)) throw new Error(`p3 枚举 ${p3} 和 5!·6·5 不一致`);

    // p4：MISSISSIPPI 的不同排列
    const word = 'MISSISSIPPI';
    const counts = new Map<string, number>();
    for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1);
    if (counts.get('M') !== 1 || counts.get('I') !== 4 || counts.get('S') !== 4 || counts.get('P') !== 2 || word.length !== 11)
      throw new Error('p4 字母个数数错了');
    const arr = multisetArrangements(counts);
    const distinct = new Set(arr);
    if (distinct.size !== arr.length) throw new Error('p4 生成了重复的字母串');
    if (!distinct.has(word)) throw new Error('p4 原串不在生成的字母串里');
    for (const s of arr.slice(0, 50)) {
      const c = new Map<string, number>();
      for (const ch of s) c.set(ch, (c.get(ch) ?? 0) + 1);
      for (const [ch, k] of counts) if (c.get(ch) !== k) throw new Error(`p4 字母串 ${s} 的字母个数不对`);
    }
    const p4 = distinct.size;
    const byFormula = factorial(11) / (factorial(1) * factorial(4) * factorial(4) * factorial(2));
    const byPositions = choose(11, 1) * choose(10, 4) * choose(6, 4) * choose(2, 2);
    if (p4 !== byFormula || p4 !== byPositions) throw new Error(`p4 枚举 ${p4}、公式 ${byFormula}、选位置 ${byPositions} 不一致`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
