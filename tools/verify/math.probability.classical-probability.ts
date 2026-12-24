// 独立验算 math.probability.classical-probability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.classical-probability.ts
// 四道题都在等可能的有限样本空间上把样本点逐个枚举出来数，概率 = 有利的个数 ÷ 全部个数；
// 再和组合公式对照（公式只用来核对枚举，不代替枚举）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function factorial(n: number): number {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

/** 组合数 C(n, k)。 */
function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
  return Math.round(r);
}

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}

/** 约分后的分数，写进说明里用。 */
function frac(num: number, den: number): string {
  const g = gcd(num, den);
  return `${num / g}/${den / g}`;
}

/** {0,…,n−1} 里全部 k 元子集（递增数组），逐个交给 visit。 */
function forEachSubset(n: number, k: number, visit: (s: number[]) => void): number {
  const cur: number[] = [];
  let count = 0;
  const rec = (start: number) => {
    if (cur.length === k) {
      count++;
      visit(cur);
      return;
    }
    for (let i = start; i <= n - (k - cur.length); i++) {
      cur.push(i);
      rec(i + 1);
      cur.pop();
    }
  };
  rec(0);
  return count;
}

const log: string[] = [];

export const verification: Verification = {
  lesson: 'math.probability.classical-probability',
  notes: {
    p1:
      '三颗骰子写成有序的 (i, j, k)，6³ = 216 个样本点等可能，逐个数和是 9 的（25 个）、和是 10 的（27 个），相减再除以 216；' +
      '另照题面的表，列出不分先后的拆法 i ≤ j ≤ k（两个和各 6 种），每种按「都不同 6、恰两个相同 3、都相同 1」加权，得数相同。',
    p2:
      '52 张牌编号 0–51，点数 = ⌊编号/4⌋（13 种），花色 = 编号 mod 4。枚举全部 C(52,5) = 2598960 个 5 元子集（无序、等可能），' +
      '数某一种点数恰好出现 4 次的（每种点数只有 4 张，「有四张点数相同」就是恰有 4 张）。对照 13 × 48 / C(52,5) = 624/2598960 = 1/4165。',
    p3:
      '10 只鞋编号 0–9，第 k 只属于第 ⌊k/2⌋ 双。枚举全部 C(10,4) = 210 个 4 元子集，数含有某一双两只的；' +
      '对照补事件：4 只两两不成双 = 先选 4 双、每双取一只，C(5,4)·2⁴ = 80，所求 1 − 80/210 = 13/21。' +
      '另把「任取」看成有序地一只一只取（10·9·8·7 = 5040 个有序样本点）再枚举一遍，概率相同。',
    p4:
      '6 个人的月份写成长 6 的序列，每位取 1–12，枚举全部 12⁶ = 2985984 个（题面假定等可能），数恰好出现 5 个不同月份的；' +
      '对照：先挑出同月的两人 C(6,2) = 15，再给 5 组依次配不同月份 12·11·10·9·8，共 15 × 95040 = 1425600，概率 1425600/12⁶ = 275/576；' +
      '再对照 C(12,5) × (6 个人到 5 个月份上的满射个数 = C(6,2)·5! = 1800)。',
  },
  compute() {
    // p1：三颗骰子，P(和是 10) − P(和是 9)
    const ordered = new Map<number, number>();
    let all1 = 0;
    for (let i = 1; i <= 6; i++)
      for (let j = 1; j <= 6; j++)
        for (let k = 1; k <= 6; k++) {
          all1++;
          ordered.set(i + j + k, (ordered.get(i + j + k) ?? 0) + 1);
        }
    const bySplits = (sum: number): { splits: string[]; weight: number } => {
      const splits: string[] = [];
      let weight = 0;
      for (let i = 1; i <= 6; i++)
        for (let j = i; j <= 6; j++) {
          const k = sum - i - j;
          if (k < j || k > 6) continue;
          splits.push(`${i}${j}${k}`);
          weight += [0, 1, 3, 6][new Set([i, j, k]).size];
        }
      return { splits, weight };
    };
    const s9 = bySplits(9);
    const s10 = bySplits(10);
    if (s9.splits.join(' ') !== '126 135 144 225 234 333') throw new Error(`p1 和是 9 的拆法 ${s9.splits.join(' ')}`);
    if (s10.splits.join(' ') !== '136 145 226 235 244 334') throw new Error(`p1 和是 10 的拆法 ${s10.splits.join(' ')}`);
    if (all1 !== 216 || ordered.get(9) !== s9.weight || ordered.get(10) !== s10.weight) throw new Error('p1 两种数法不一致');
    const p1 = (s10.weight - s9.weight) / all1;
    log.push(`p1 = (${s10.weight} − ${s9.weight})/${all1} = ${frac(s10.weight - s9.weight, all1)}`);

    // p2：5 张牌里有四张点数相同
    let fav2 = 0;
    let all2 = 0;
    const rankCount = new Array<number>(13).fill(0);
    for (let a = 0; a < 52; a++)
      for (let b = a + 1; b < 52; b++)
        for (let c = b + 1; c < 52; c++)
          for (let d = c + 1; d < 52; d++)
            for (let e = d + 1; e < 52; e++) {
              all2++;
              rankCount.fill(0);
              rankCount[a >> 2]++;
              rankCount[b >> 2]++;
              rankCount[c >> 2]++;
              rankCount[d >> 2]++;
              rankCount[e >> 2]++;
              if (rankCount.some((x) => x >= 4)) fav2++;
            }
    if (all2 !== choose(52, 5)) throw new Error(`p2 枚举 ${all2} 个，不是 C(52,5)`);
    if (fav2 !== 13 * 48) throw new Error(`p2 枚举有利 ${fav2}，不是 13×48`);
    const p2 = fav2 / all2;
    log.push(`p2 = ${fav2}/${all2} = ${frac(fav2, all2)}`);

    // p3：5 双鞋里任取 4 只，至少有一双
    let fav3 = 0;
    const all3 = forEachSubset(10, 4, (s) => {
      const pairs = s.map((k) => k >> 1);
      if (new Set(pairs).size < 4) fav3++;
    });
    if (all3 !== 210) throw new Error(`p3 枚举 ${all3} 个子集`);
    if (all3 - fav3 !== choose(5, 4) * 16) throw new Error(`p3 不成双的 ${all3 - fav3}，不是 C(5,4)·2⁴`);
    // 有序地取一遍
    let fav3o = 0;
    let all3o = 0;
    for (let a = 0; a < 10; a++)
      for (let b = 0; b < 10; b++)
        for (let c = 0; c < 10; c++)
          for (let d = 0; d < 10; d++) {
            if (new Set([a, b, c, d]).size < 4) continue;
            all3o++;
            if (new Set([a >> 1, b >> 1, c >> 1, d >> 1]).size < 4) fav3o++;
          }
    if (all3o !== 5040 || fav3o * all3 !== fav3 * all3o) throw new Error(`p3 有序 ${fav3o}/${all3o} 和无序 ${fav3}/${all3} 不一致`);
    const p3 = fav3 / all3;
    log.push(`p3 = ${fav3}/${all3} = ${frac(fav3, all3)}（有序 ${fav3o}/${all3o}）`);

    // p4：6 人的出生月份恰好是 5 个不同的月份
    let fav4 = 0;
    let all4 = 0;
    const m = [0, 0, 0, 0, 0, 0];
    const seen = new Array<number>(12).fill(-1);
    for (m[0] = 0; m[0] < 12; m[0]++)
      for (m[1] = 0; m[1] < 12; m[1]++)
        for (m[2] = 0; m[2] < 12; m[2]++)
          for (m[3] = 0; m[3] < 12; m[3]++)
            for (m[4] = 0; m[4] < 12; m[4]++)
              for (m[5] = 0; m[5] < 12; m[5]++) {
                all4++;
                let distinct = 0;
                for (let q = 0; q < 6; q++) {
                  if (seen[m[q]] !== all4) {
                    seen[m[q]] = all4;
                    distinct++;
                  }
                }
                if (distinct === 5) fav4++;
              }
    if (all4 !== 12 ** 6) throw new Error(`p4 枚举 ${all4} 个`);
    const byPairs = choose(6, 2) * 12 * 11 * 10 * 9 * 8;
    const bySurj = choose(12, 5) * choose(6, 2) * factorial(5);
    if (fav4 !== byPairs || fav4 !== bySurj) throw new Error(`p4 枚举 ${fav4}、挑两人 ${byPairs}、满射 ${bySurj} 不一致`);
    const p4 = fav4 / all4;
    log.push(`p4 = ${fav4}/${all4} = ${frac(fav4, all4)}`);

    for (const line of log) console.log(`    ${line}`);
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
