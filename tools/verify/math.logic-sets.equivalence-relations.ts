// 独立验算 math.logic-sets.equivalence-relations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.equivalence-relations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 有限集合上的关系：三条性质照定义逐个（逐对、逐三元组）检查 ----

type Rel<T> = (a: T, b: T) => boolean;

/** 自反：每个 a 都有 a ~ a；不成立时返回反例。 */
function reflexiveFails<T>(xs: T[], r: Rel<T>): T | null {
  for (const a of xs) if (!r(a, a)) return a;
  return null;
}
/** 对称：a ~ b 推出 b ~ a；不成立时返回反例 (a, b)。 */
function symmetricFails<T>(xs: T[], r: Rel<T>): [T, T] | null {
  for (const a of xs) for (const b of xs) if (r(a, b) && !r(b, a)) return [a, b];
  return null;
}
/** 传递：a ~ b 且 b ~ c 推出 a ~ c；不成立时返回反例 (a, b, c)。 */
function transitiveFails<T>(xs: T[], r: Rel<T>): [T, T, T] | null {
  for (const a of xs) for (const b of xs) if (r(a, b)) for (const c of xs) if (r(b, c) && !r(a, c)) return [a, b, c];
  return null;
}
function isEquivalenceOn<T>(xs: T[], r: Rel<T>): boolean {
  return reflexiveFails(xs, r) === null && symmetricFails(xs, r) === null && transitiveFails(xs, r) === null;
}

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/** 数学上的模：结果在 0..m−1（JS 的 % 对负数给负余数）。 */
function mod(a: number, m: number): number {
  return ((a % m) + m) % m;
}


// ---- p1：五个关系，在有限的集合上照定义查三条性质 ----

/** 第一种办法判平方数：开方取整再乘回去。 */
function isSquare(n: number): boolean {
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
}
/** 去掉所有平方因子以后剩下的数。ab 是平方数，当且仅当两者的这个数相同（第二种办法）。 */
function squarefreePart(n: number): number {
  let m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) m /= d * d;
  return m;
}

/** 有向图上「走若干步（0 步也算）走得到」。 */
function reachable(n: number, next: (a: number) => number[]): boolean[][] {
  return Array.from({ length: n }, (_, s) => {
    const seen = new Array<boolean>(n).fill(false);
    const todo = [s];
    seen[s] = true;
    while (todo.length) for (const b of next(todo.pop()!)) if (!seen[b]) (seen[b] = true), todo.push(b);
    return seen;
  });
}

const P1_INTS = Array.from({ length: 150 }, (_, i) => i + 1);
const relA: Rel<number> = (a, b) => isSquare(a * b);

/**
 * 硬币记录：无穷列在脚本里只取「前几项随便、以后循环」的那些，写成开头 prefix 和循环节 period。
 * 开头不超过 3 项，循环节不超过 3 项，所以从第 3 位起每 6 位重复一次。
 */
interface Tape {
  prefix: number[];
  period: number[];
}
function bitStrings(n: number): number[][] {
  return Array.from({ length: 1 << n }, (_, m) => Array.from({ length: n }, (_, i) => (m >> i) & 1));
}
const TAPES: Tape[] = [0, 1, 3].flatMap((p) =>
  [1, 2, 3].flatMap((q) => bitStrings(p).flatMap((prefix) => bitStrings(q).map((period) => ({ prefix, period })))),
);
function bitAt(t: Tape, i: number): number {
  return i < t.prefix.length ? t.prefix[i] : t.period[(i - t.prefix.length) % t.period.length];
}
/** 前 n 位里有几处不同。 */
function differences(a: Tape, b: Tape, n: number): number {
  let count = 0;
  for (let i = 0; i < n; i++) if (bitAt(a, i) !== bitAt(b, i)) count++;
  return count;
}
/** 只在有限个位置上不同：看得再远，不同的处数也不再增加。 */
const relB: Rel<Tape> = (a, b) => differences(a, b, 9) === differences(a, b, 27);
/** 第二种办法：第 3 到第 8 位（以后每 6 位照样重复）完全相同。 */
const tailOf = (t: Tape): string => [3, 4, 5, 6, 7, 8].map((i) => bitAt(t, i)).join('');

/** 剑螈：7 个种群 0..6 依次排成一圈，相邻的能杂交，首尾 0 和 6 不能；同一群算有关系。 */
const HERDS = [0, 1, 2, 3, 4, 5, 6];
const relC: Rel<number> = (a, b) => Math.abs(a - b) <= 1;

/** 网页：一个小例子，0 → 1 → 2 → 1，0 没有别的页面链接回来。 */
const PAGES = [0, 1, 2];
const pageReach = reachable(3, (a) => [[1], [2], [1]][a]);
const relD: Rel<number> = (a, b) => pageReach[a][b];

/** 平面上的直线 px + qy = r，系数都取小整数。 */
interface Line {
  p: number;
  q: number;
  r: number;
}
const LINES: Line[] = [-1, 0, 1, 2].flatMap((p) =>
  [-1, 0, 1, 2].flatMap((q) => (p === 0 && q === 0 ? [] : [-1, 0, 1, 2].map((r) => ({ p, q, r })))),
);
/** 没有公共点：方向相同（系数行列式是 0），两个方程又不成比例。 */
const relE: Rel<Line> = (k, l) => k.p * l.q - l.p * k.q === 0 && (k.p * l.r - l.p * k.r !== 0 || k.q * l.r - l.q * k.r !== 0);
/** 第二种办法：把 k 写成「一点加方向」，代进 l 的方程，看有没有解。 */
function linesMeet(k: Line, l: Line): boolean {
  const n2 = k.p * k.p + k.q * k.q;
  // k 上的点 (k.p·k.r/n2 − t·k.q, k.q·k.r/n2 + t·k.p)；代进 l，两边乘 n2：constant + t·slope = 0
  const constant = l.p * k.p * k.r + l.q * k.q * k.r - l.r * n2;
  const slope = l.q * k.p - l.p * k.q;
  return slope !== 0 || constant === 0;
}

// ---- p3：{1,2,3,4} 上的全部关系（2^16 个）逐个查三条性质 ----

function countEquivalenceRelations(n: number): number {
  const pairs = n * n;
  let count = 0;
  for (let mask = 0; mask < 1 << pairs; mask++) {
    const r = (a: number, b: number) => ((mask >> (a * n + b)) & 1) === 1;
    let ok = true;
    for (let a = 0; a < n && ok; a++) if (!r(a, a)) ok = false;
    for (let a = 0; a < n && ok; a++) for (let b = 0; b < n && ok; b++) if (r(a, b) && !r(b, a)) ok = false;
    for (let a = 0; a < n && ok; a++)
      for (let b = 0; b < n && ok; b++)
        if (r(a, b)) for (let c = 0; c < n && ok; c++) if (r(b, c) && !r(a, c)) ok = false;
    if (ok) count++;
  }
  return count;
}

/** 贝尔数（集合划分的个数）：B(n+1) = Σ C(n,k) B(k)，用来和逐个数出的等价关系个数对照。 */
function bell(n: number): number {
  const b = [1];
  for (let m = 0; m < n; m++) {
    let s = 0;
    let c = 1; // C(m, k)
    for (let k = 0; k <= m; k++) {
      s += c * b[k];
      c = (c * (m - k)) / (k + 1);
    }
    b.push(s);
  }
  return b[n];
}

// ---- p4：最大奇因数 ----

function largestOddDivisor(n: number): number {
  let m = n;
  while (m % 2 === 0) m /= 2;
  return m;
}
/** 另一种算法：从 n 往下找第一个能整除 n 的奇数，和上面除尽 2 的结果对照。 */
function largestOddDivisorBySearch(n: number): number {
  for (let d = n; d >= 1; d--) if (d % 2 === 1 && n % d === 0) return d;
  throw new Error('找不到奇因数');
}

/** 照定义把集合分成等价类：每个元素放进和它等价的第一个已有类，没有就新开一类。 */
function classesOf<T>(xs: T[], r: Rel<T>): T[][] {
  const classes: T[][] = [];
  for (const x of xs) {
    const c = classes.find((cl) => r(cl[0], x));
    if (c) c.push(x);
    else classes.push([x]);
  }
  return classes;
}

export const verification: Verification = {
  lesson: 'math.logic-sets.equivalence-relations',
  notes: {
    p1:
      '五个关系都照定义逐对、逐三元组查自反、对称、传递。A 在 1..150 上查「ab 是平方数」，另用「去掉平方因子后剩下的数相同」核对，两者处处一致，而「某个数相同」对全体正整数都是等价关系。' +
      'B 取开头不超过 3 项、以后循环（循环节不超过 3 项）的 0、1 列，看前 9 位和前 27 位里不同的处数一样不一样，判是不是只有有限处不同；另用「第 3 到第 8 位全同」核对。对一般的列，a、c 不同的位置总在「a、b 不同」和「b、c 不同」的位置里面，两个有限集并起来还是有限集，所以传递。' +
      'C 取 7 个种群依次相邻（个数是设的）：自反、对称，0~1、1~2 而 0、2 没有关系，不传递；照题面，要是传递，首尾两群就也有关系。D 用 3 页的小例子：0 能到 1，1 回不到 0，不对称，自反、传递都成立。E 取系数是小整数的直线，用系数判有没有公共点，另用参数方程代入核对：直线和自己有公共点，不自反；两条平行线来回一趟，也不传递；补上「重合也算」以后就是等价关系。',
    p2:
      '对 −20..20 的每个整数 n 照定义判 6 | (n − 4)（用结果在 0..5 的模，避开 JS 对负数的余数），数个数；' +
      '另手算核对：n = 4 + 6k，−20 ≤ 4 + 6k ≤ 20 给出 k = −4..2，即 −20、−14、−8、−2、4、10、16 共 7 个（端点 −20 恰好在里面）。',
    p3:
      '把 {1,2,3,4} 上的关系看成 4×4 = 16 个有序对的子集，逐个枚举 2^16 = 65536 个，照定义查自反、对称、传递，数出满足三条的个数；' +
      '再用贝尔数递推 B(n+1) = Σ C(n,k)B(k) 算 4 元集的划分个数核对（等价关系和划分一一对应）。另核对 n = 1, 2, 3 时逐个数和贝尔数 1, 2, 5 一致。',
    p4:
      '对 1..12 用两种办法求最大奇因数（反复除以 2；从 n 往下找第一个整除 n 的奇数），两者一致；在这 12 个数上照定义查等价关系的三条性质，' +
      '再把它们照定义分成等价类、数类的个数：{1,2,4,8}、{3,6,12}、{5,10}、{7}、{9}、{11}，共 6 类（就是 1..12 里奇数的个数）。',
  },
  compute() {
    // p1
    const p1Results = [
      isEquivalenceOn(P1_INTS, relA),
      isEquivalenceOn(TAPES, relB),
      isEquivalenceOn(HERDS, relC),
      isEquivalenceOn(PAGES, relD),
      isEquivalenceOn(LINES, relE),
    ];
    for (const a of P1_INTS)
      for (const b of P1_INTS) if (relA(a, b) !== (squarefreePart(a) === squarefreePart(b))) throw new Error('p1 A 两种办法不一致');
    if (!relA(2, 8) || !relA(8, 18)) throw new Error('p1 A：解答里 2、8、18 应同组');
    for (const a of TAPES) {
      for (const b of TAPES) {
        if (relB(a, b) !== (tailOf(a) === tailOf(b))) throw new Error('p1 B 两种办法不一致');
      }
    }
    if (classesOf(TAPES, relB).length < 2) throw new Error('p1 B 不该全在一组');
    if (reflexiveFails(HERDS, relC) !== null || symmetricFails(HERDS, relC) !== null) throw new Error('p1 C 应自反、对称');
    if (transitiveFails(HERDS, relC) === null || relC(0, 6)) throw new Error('p1 C 应不传递，首尾没有关系');
    if (reflexiveFails(PAGES, relD) !== null || transitiveFails(PAGES, relD) !== null) throw new Error('p1 D 应自反、传递');
    if (symmetricFails(PAGES, relD) === null) throw new Error('p1 D 应不对称');
    for (const k of LINES) for (const l of LINES) if (relE(k, l) === linesMeet(k, l)) throw new Error('p1 E 两种办法不一致');
    if (reflexiveFails(LINES, relE) === null || symmetricFails(LINES, relE) !== null) throw new Error('p1 E 应不自反、对称');
    const sameLine: Rel<Line> = (k, l) => k.p * l.q === l.p * k.q && k.p * l.r === l.p * k.r && k.q * l.r === l.q * k.r;
    if (!isEquivalenceOn(LINES, (k, l) => relE(k, l) || sameLine(k, l))) throw new Error('p1 E 补上重合应是等价关系');
    // 解答里的话：D 改成两边都走得到，就是等价关系
    if (!isEquivalenceOn(PAGES, (a, b) => relD(a, b) && relD(b, a))) throw new Error('p1 D 改过的规则应是等价关系');
    const p1 = trueOptions(p1Results);

    // p5（2）的例子和结论：在 1 到 3 个元素的集合上枚举全部关系
    for (const n of [1, 2, 3]) {
      const xs = Array.from({ length: n }, (_, i) => i);
      let sawAsymmetric = false;
      for (let mask = 0; mask < 1 << (n * n); mask++) {
        const r: Rel<number> = (a, b) => ((mask >> (a * n + b)) & 1) === 1;
        const euclid = xs.every((a) => xs.every((b) => xs.every((c) => !(r(a, c) && r(b, c)) || r(a, b))));
        if (euclid && symmetricFails(xs, r) !== null) sawAsymmetric = true;
        if ((euclid && reflexiveFails(xs, r) === null) !== isEquivalenceOn(xs, r)) throw new Error('p5（2）自反加公理应恰是等价关系');
      }
      if (n >= 2 && !sawAsymmetric) throw new Error('p5（2）应有合乎公理却不对称的关系');
    }

    // p2
    let p2 = 0;
    const members: number[] = [];
    for (let n = -20; n <= 20; n++) {
      if (mod(n - 4, 6) === 0) {
        p2++;
        members.push(n);
      }
    }
    if (members.join(',') !== '-20,-14,-8,-2,4,10,16') throw new Error(`p2 数出的是 ${members.join(',')}`);

    // p3
    const p3 = countEquivalenceRelations(4);
    if (p3 !== bell(4)) throw new Error(`p3 逐个数出 ${p3}，贝尔数是 ${bell(4)}`);
    for (const n of [1, 2, 3]) if (countEquivalenceRelations(n) !== bell(n)) throw new Error(`n = ${n} 时和贝尔数不一致`);
    if ([bell(1), bell(2), bell(3)].join(',') !== '1,2,5') throw new Error('贝尔数递推有误');

    // p4
    const xs4 = Array.from({ length: 12 }, (_, i) => i + 1);
    for (const n of xs4)
      if (largestOddDivisor(n) !== largestOddDivisorBySearch(n)) throw new Error(`p4 ${n} 的最大奇因数两种算法不一致`);
    if (largestOddDivisor(12) !== 3) throw new Error('p4 题面的例子 12 → 3 对不上');
    const rel4: Rel<number> = (a, b) => largestOddDivisor(a) === largestOddDivisor(b);
    if (!isEquivalenceOn(xs4, rel4)) throw new Error('p4 不是等价关系');
    const classes4 = classesOf(xs4, rel4);
    const shown = classes4.map((c) => '{' + c.join(',') + '}').join(' ');
    if (shown !== '{1,2,4,8} {3,6,12} {5,10} {7} {9} {11}') throw new Error(`p4 分出的类是 ${shown}`);
    const p4 = classes4.length;

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
