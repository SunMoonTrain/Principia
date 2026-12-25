// 独立验算 math.representation-theory.young-diagrams 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 讲解用杨图、钩长公式和份数公式。答案不靠它们：p1 数类和张成几维，p2、p3 真的去唱票、去排队，p4 一步一步推概率。p1、p4 另用第二种办法核对。
// 单独运行：npx tsx tools/verify/math.representation-theory.young-diagrams.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

// ---------------------------------------------------------------------------
// p1：S_7 有几种不可约表示，六种状态时缺几种，几种状态时恰好出现 11 种
// ---------------------------------------------------------------------------
type Perm = readonly number[];

function permutations(n: number): Perm[] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}

/** 各个圈的长度，从长到短。 */
function cycleType(p: Perm): number[] {
  const seen = p.map(() => false);
  const lengths: number[] = [];
  for (let i = 0; i < p.length; i++) {
    let length = 0;
    for (let j = i; !seen[j]; j = p[j]) {
      seen[j] = true;
      length++;
    }
    if (length > 0) lengths.push(length);
  }
  return lengths.sort((a, b) => b - a);
}

/** 整数矩阵的秩，不用小数（巴雷斯消元）。 */
function exactRank(input: readonly (readonly bigint[])[]): number {
  const m = input.map((r) => [...r]);
  let rank = 0;
  let previous = 1n;
  for (let c = 0; c < m[0].length && rank < m.length; c++) {
    const pivot = m.findIndex((r, i) => i >= rank && r[c] !== 0n);
    if (pivot < 0) continue;
    [m[rank], m[pivot]] = [m[pivot], m[rank]];
    for (let i = rank + 1; i < m.length; i++) {
      for (let j = c + 1; j < m[0].length; j++) m[i][j] = (m[i][j] * m[rank][c] - m[i][c] * m[rank][j]) / previous;
      m[i][c] = 0n;
    }
    previous = m[rank][c];
    rank++;
  }
  return rank;
}

/**
 * 每个共轭类的元素加起来，是一个和群交换的算符，在每种不可约表示上是一个数。
 * 出现几种不可约表示，这些「类和」就张成几维。维数等于格拉姆矩阵 tr(K_a K_b) 的秩：
 * 换位置的算符是正交阵，类和是对称阵，所以 tr(K_a K_b) 是正定的内积。
 */
function kinds(n: number): { classes: number; appearing: number[] } {
  const all = permutations(n);
  const classes = new Map<string, Perm[]>();
  for (const p of all) {
    const key = cycleType(p).join('+');
    classes.set(key, [...(classes.get(key) ?? []), p]);
  }
  const list = [...classes.values()];
  // counts[a][b][c]：取 a 类的代表 g，b 类的 h 走遍，gh 有 c 个圈的有几个
  const counts = list.map((a) => list.map((b) => {
    const byCycles = Array.from({ length: n + 1 }, () => 0);
    for (const h of b) byCycles[cycleType(h.map((x) => a[0][x])).length]++;
    return byCycles;
  }));
  // 换位置 p 在 d^n 维空间里的迹，是 p 固定的写法的个数，等于 d 的（圈数）次方
  const appearing = Array.from({ length: n + 1 }, (_, i) => i + 1).map((d) => exactRank(
    counts.map((row, a) => row.map((byCycles) => BigInt(list[a].length)
      * byCycles.reduce((t, many, c) => t + BigInt(many) * BigInt(d) ** BigInt(c), 0n))),
  ));
  return { classes: list.length, appearing };
}

/** 把 n 写成至多 parts 个正整数之和、不计次序，有几种。 */
function partitions(n: number, parts: number, largest = n): number {
  if (n === 0) return 1;
  if (parts === 0) return 0;
  let many = 0;
  for (let first = Math.min(n, largest); first > 0; first--) many += partitions(n - first, parts - 1, first);
  return many;
}

function p1(): number[] {
  const three = kinds(3);
  assert(three.classes === 3 && three.appearing.slice(0, 3).join() === '1,2,3', 'p1：三样东西，两种状态时应当有两种');
  const { classes, appearing } = kinds(7);
  // 第二种办法：数行数不超过 d 的图
  appearing.forEach((k, i) => assert(k === partitions(7, i + 1), `p1：${i + 1} 种状态时两种办法不一致`));
  assert(classes === partitions(7, 7), 'p1：总数两种办法不一致');
  const eleven = appearing.flatMap((k, i) => (k === 11 ? [i + 1] : []));
  assert(eleven.length === 1, 'p1：恰好露出 11 种的状态数应当只有一个');
  return [classes, classes - appearing[5], eleven[0]];
}

// ---------------------------------------------------------------------------
// p2：一张一张唱票
// ---------------------------------------------------------------------------
function p2(): number[] {
  const votes = [4, 3, 1];
  let total = 0;
  let good = 0;
  const walk = (tally: readonly number[], fine: boolean): void => {
    if (tally.every((t, i) => t === votes[i])) {
      total++;
      if (fine) good++;
      return;
    }
    for (let i = 0; i < 3; i++) if (tally[i] < votes[i]) {
      const next = tally.map((t, j) => (j === i ? t + 1 : t));
      walk(next, fine && next[0] >= next[1] && next[1] >= next[2]);
    }
  };
  walk([0, 0, 0], true);
  return [good, good / total];
}

// ---------------------------------------------------------------------------
// p3：12 个人分到三排，先排各排、再排各列。第一道口令以后只看各排是哪 4 个人
// ---------------------------------------------------------------------------
function p3(): number {
  const results = new Set<string>();
  let starts = 0;
  const rows: number[][] = [[], [], []];
  const place = (person: number): void => {
    if (person === 12) {
      starts++;
      // 从矮到高放进去，各排已经排好。再把每列排好
      const columns = [0, 1, 2, 3].map((c) => rows.map((r) => r[c]).sort((a, b) => a - b));
      for (let r = 0; r < 3; r++) for (let c = 1; c < 4; c++) assert(columns[c - 1][r] < columns[c][r], 'p3：第二道口令把某一排弄乱了');
      results.add(columns.map((c) => c.join(',')).join(';'));
      return;
    }
    for (const row of rows) if (row.length < 4) {
      row.push(person);
      place(person + 1);
      row.pop();
    }
  };
  place(0);
  assert(starts === 34650, 'p3：分排的办法应当是 12!/(4!)^3');
  return results.size;
}

// ---------------------------------------------------------------------------
// p4：一步一步推一张牌在 52 个位置上的概率。每张牌都一样，乘 52 就是平均有几张在老位置
// ---------------------------------------------------------------------------
function p4(): number[] {
  const n = 52;
  let where: number[] = Array.from({ length: n }, (_, i) => (i === 0 ? 1 : 0));
  const home: number[] = [1];
  for (let k = 1; k <= 400; k++) {
    // 左手指 i、右手指 j，机会各 1/52；牌在 i 就到 j，在 j 就到 i
    const next = where.map(() => 0);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let at = 0; at < n; at++) {
      if (at !== i && at !== j) continue;
      next[at === i ? j : i] += where[at] / (n * n);
    }
    // 上面只数了被指到的情形，剩下的不动
    for (let at = 0; at < n; at++) next[at] += where[at] * ((n - 1) / n) ** 2;
    where = next;
    home.push(where[0]);
  }
  assert(Math.abs(where.reduce((a, b) => a + b, 0) - 1) < 1e-9, 'p4：概率加起来是 1');
  // 第二种办法：只分「在老位置」「不在」两种情形来推，不用 52 个位置
  let stay = 1;
  home.forEach((p, k) => {
    if (k > 0) stay = stay * (1 - (2 * (n - 1)) / n ** 2) + (1 - stay) * (2 / n ** 2);
    assert(Math.abs(p - stay) < 1e-9, 'p4：两种办法不一致');
  });
  const average = home.map((p) => n * p);
  const enough = average.findIndex((m) => m - 1 < 1);
  assert(average.slice(enough).every((m) => m - 1 < 1), 'p4：以后不应当再多出 1 张');
  return [average[50], enough];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.young-diagrams',
  notes: {
    p1: '列出 S₇ 的 5040 个置换，按圈的长短归类。每一类的元素加起来得一个算符，这些算符在 d^7 维空间里张成几维，就出现几种不可约表示；维数用 tr(K_a K_b) 的整数矩阵求秩，d 从 1 走到 8。再数至多 d 项的分拆，逐个对上。',
    p2: '280 种唱票次序全部走一遍，每唱一张都比较三个人的票数。',
    p3: '34650 种分排的办法全部走一遍，真的排各列，核对各排没有乱，再数不同的结果。',
    p4: '在 52 个位置上一步一步推一张牌的概率，乘 52 得平均张数，直接读第 50 步，再找第一个多出不到 1 张的步数。再用「在、不在老位置」两种情形的递推核对每一步。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
