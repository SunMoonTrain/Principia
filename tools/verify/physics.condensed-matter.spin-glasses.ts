// 独立验算 physics.condensed-matter.spin-glasses 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.spin-glasses.ts
// 不套讲解的结论：p1 逐种分边枚举；p2 把听的先后次序全部走遍，再摆出图来真跑；p3 逐格把键加起来，再直接模拟；p4 逐位客人精确求平均，再直接模拟。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 固定种子的随机数（mulberry32），每次跑的结果一样。 */
function generator(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- p1 ----------
const powers = ['英', '法', '俄', '德', '奥', '意'];
/** 三国一组，八种分边逐个试，数出最少几对不合意不是 0 的组。 */
function frustratedTriples(treaties: string[]): number {
  const allied = (a: string, b: string): boolean => treaties.includes(a + b) || treaties.includes(b + a);
  let count = 0;
  for (let i = 0; i < 6; i++)
    for (let j = i + 1; j < 6; j++)
      for (let k = j + 1; k < 6; k++) {
        const trio = [powers[i], powers[j], powers[k]];
        let fewest = 3;
        for (let sides = 0; sides < 8; sides++) {
          let bad = 0;
          for (const [x, y] of [[0, 1], [0, 2], [1, 2]]) {
            const together = ((sides >> x) & 1) === ((sides >> y) & 1);
            if (together !== allied(trio[x], trio[y])) bad++;
          }
          fewest = Math.min(fewest, bad);
        }
        if (fewest > 0) count++;
      }
  return count;
}
function solveP1(): number[] {
  const until1903 = ['德奥', '德意', '奥意', '法俄'];
  const until1904 = [...until1903, '英法'];
  return [until1903, until1904, [...until1904, '英俄']].map(frustratedTriples);
}

// ---------- p2 ----------
const [INK, BLANK] = [180, 220];
/**
 * 开头有 a 个该有墨的格、b 个该空白的格和原图不同。一格听到的只跟 (a, b) 和它自己有关，
 * 所以把 (a, b) 当作一个状态，随便挑哪一格都走一遍，收集所有走得到的终点。
 */
function endings(a0: number, b0: number): Set<string> {
  // 第 i 格听到的，乘 N：别的格子逐个加 ξ_i ξ_j s_j
  const field = (xi: number, s: number, a: number, b: number): number => {
    const inkSum = INK - 2 * a; // 有墨的格里 s 的和
    const blankSum = -(BLANK - b) + b; // 空白的格里 s 的和
    return xi * (inkSum - blankSum) - s;
  };
  const ends = new Set<string>();
  const seen = new Set<string>();
  const stack: [number, number][] = [[a0, b0]];
  while (stack.length > 0) {
    const [a, b] = stack.pop() as [number, number];
    const key = `${a},${b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const next: [number, number][] = [];
    const visit = (xi: number, s: number, exists: boolean, to: [number, number]): void => {
      if (!exists) return;
      const h = field(xi, s, a, b);
      check(h !== 0, 'p2 没有听到 0 的时候');
      if (Math.sign(h) !== s) next.push(to);
    };
    visit(1, 1, a < INK, [a + 1, b]);
    visit(1, -1, a > 0, [a - 1, b]);
    visit(-1, -1, b < BLANK, [a, b + 1]);
    visit(-1, 1, b > 0, [a, b - 1]);
    if (next.length === 0) ends.add(a === 0 && b === 0 ? '原图' : a === INK && b === BLANK ? '底片' : key);
    stack.push(...next);
  }
  return ends;
}
/** 第二种办法：在随机的 20×20 原图上摆出五种开头，照键一格一格地真跑，看停在哪里。 */
function runPictures(trials: number): string[] {
  const random = generator(2);
  const L = 20;
  const N = L * L;
  const shuffled = (list: number[]): number[] => {
    const x = [...list];
    for (let i = x.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  };
  const cells = Array.from({ length: N }, (_, i) => i);
  const left = (i: number): boolean => i % L < L / 2;
  const adjacent = (i: number, j: number): boolean =>
    Math.abs((i % L) - (j % L)) + Math.abs(Math.floor(i / L) - Math.floor(j / L)) === 1;
  const settle = (xi: number[], start: number[], bond: (i: number, j: number) => boolean): string => {
    const s = [...start];
    for (let changed = true; changed; ) {
      changed = false;
      for (const i of shuffled(cells)) {
        let h = 0;
        for (let j = 0; j < N; j++) if (j !== i && bond(i, j)) h += xi[i] * xi[j] * s[j];
        if (h * s[i] < 0) {
          s[i] = -s[i];
          changed = true;
        }
      }
    }
    const same = s.filter((v, i) => v === xi[i]).length;
    return same === N ? '原图' : same === 0 ? '底片' : s.every((v, i) => v === start[i]) ? '哪也不去' : '别处';
  };
  const all = (): boolean => true;
  const seen: Set<string>[] = Array.from({ length: 5 }, () => new Set<string>());
  for (let t = 0; t < trials; t++) {
    const xi = shuffled(cells.map((i) => (i < INK ? 1 : -1)));
    const half = xi.map((x, i) => (left(i) ? -x : x));
    const alike = new Set(shuffled(cells).slice(0, 199));
    const missed = new Set(shuffled(cells.filter(left)).slice(0, 5));
    seen[0].add(settle(xi, xi.map(() => 1), all));
    seen[1].add(settle(xi, half, adjacent));
    seen[2].add(settle(xi, xi.map(() => -1), all));
    seen[3].add(settle(xi, xi.map((x, i) => (alike.has(i) ? x : -x)), all));
    seen[4].add(settle(xi, half.map((v, i) => (missed.has(i) ? xi[i] : v)), all));
  }
  return seen.map((ends) => [...ends].join('、'));
}
function solveP2(): number[] {
  const range = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_, i) => from + i);
  // D：错 201 格，怎样分给有墨、空白的格，全部试
  const oneShort = range(0, INK).map((a): [number, number] => [a, 201 - a]);
  // E：错的 195 格全在左半张。左半张有墨的格数 k、漏换的 5 格里有墨的几格，题面没给，全部试
  const fiveMissed: [number, number][] = [];
  for (const k of range(0, INK))
    for (const inkMissed of range(0, 5)) {
      const [a, b] = [k - inkMissed, 200 - k - (5 - inkMissed)];
      if (a >= 0 && b >= 0 && 200 - k <= BLANK) fiveMissed.push([a, b]);
    }
  const destination = (starts: [number, number][]): string => {
    const all = new Set(starts.flatMap(([a, b]) => [...endings(a, b)]));
    check(all.size === 1, `p2 终点只有一种，得到 ${[...all].join('、')}`);
    return [...all][0];
  };
  const ran = runPictures(20);
  const ends = [
    destination([[0, BLANK]]),
    ran[1], // 键剪掉以后不能只数格子，直接跑
    destination([[INK, 0]]),
    destination(oneShort),
    destination(fiveMissed),
  ];
  check(ends.every((end, i) => end === ran[i]), `p2 两种办法的终点一致：${ends.join('、')} 和 ${ran.join('、')}`);
  check(ends[1] === '哪也不去', `p2 只留邻居的键时一格也不动，得到 ${ends[1]}`);
  return ends.flatMap((end, i) => (end === '原图' ? [i + 1] : []));
}

// ---------- p3 ----------
/** 标准正态分布的分布函数，辛普森积分。 */
function Phi(x: number): number {
  const n = 4000;
  const h = x / n;
  const f = (t: number): number => Math.exp((-t * t) / 2) / Math.sqrt(2 * Math.PI);
  let s = f(0) + f(x);
  for (let i = 1; i < n; i++) s += f(i * h) * (i % 2 === 1 ? 4 : 2);
  return 0.5 + (s * h) / 3;
}
/**
 * 存的那张里一半是 1；另外 9 张的每一格各自随机。off 是「不放电」记作的数。
 * 信号：别的格子逐个加 ξ_i ξ_j V_j。噪声：另外 9 张、别的每一格各送来 ±V_j，方差逐个加。不分 N 和 N − 1（题面说很大时的近似）。
 */
function noError(off: number): number {
  const table: [number, number][] = [[1.67, 0.9525], [2.36, 0.9909], [3.33, 0.99957]]; // 题面给的数
  const [N, p] = [100, 10];
  let signal = 0;
  let variance = 0;
  for (let j = 0; j < N; j++) {
    const xi = j < N / 2 ? 1 : -1;
    const V = xi === 1 ? 1 : off;
    signal += xi * V;
    variance += (p - 1) * V * V;
  }
  const x = signal / Math.sqrt(variance);
  const given = table.filter(([y]) => Math.abs(x - y) < 0.006);
  check(given.length === 1, `p3 信号是噪声的 ${x} 倍，题面给了这个数`);
  const answer = given[0][1] ** N;
  check(Math.abs(Phi(x) ** N - answer) < 0.005 && Phi(given[0][0]).toFixed(4) === given[0][1].toFixed(4), 'p3 题面给的数和数值积分一致');
  return answer;
}
/** 照题面直接模拟：开头那张正好一半是 1，另外 9 张每格随机。返回每格听错的机会和一格不错的机会。 */
function simulateRecall(off: number, trials: number, seed: number): { perCell: number; allRight: number } {
  const random = generator(seed);
  const [N, p] = [100, 10];
  const halfHalf = (): number[] => {
    const x: number[] = Array.from({ length: N }, (_, i) => (i < N / 2 ? 1 : -1));
    for (let i = N - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [x[i], x[j]] = [x[j], x[i]];
    }
    return x;
  };
  let wrong = 0;
  let perfect = 0;
  for (let t = 0; t < trials; t++) {
    const before = wrong;
    const X = [halfHalf()];
    for (let m = 1; m < p; m++) X.push(Array.from({ length: N }, () => (random() < 0.5 ? 1 : -1)));
    const V = X[0].map((x) => (x === 1 ? 1 : off));
    const sums = X.map((x) => x.reduce((s, xj, j) => s + xj * V[j], 0));
    for (let i = 0; i < N; i++) {
      let h = 0;
      for (let m = 0; m < p; m++) h += X[m][i] * (sums[m] - X[m][i] * V[i]);
      if (h * X[0][i] < 0) wrong++; // 正好是 0 时不动，算听对
    }
    if (wrong === before) perfect++;
  }
  return { perCell: wrong / trials / N, allRight: perfect / trials };
}
function solveP3(): [number, number] {
  const answer: [number, number] = [noError(0), noError(-1)];
  // 模拟：每格听错的机会，0 和 1 的记号约 0.008，±1 约 0.0004
  const zero = simulateRecall(0, 6000, 1);
  const minus = simulateRecall(-1, 6000, 2);
  check(Math.abs(zero.perCell - 0.0091) < 0.0025, `p3 记作 0 时每格听错约 0.009，模拟得 ${zero.perCell}`);
  check(Math.abs(minus.perCell - 0.00043) < 0.0002, `p3 记作 −1 时每格听错约 0.0004，模拟得 ${minus.perCell}`);
  // 题面、解答说真跑约 0.6，比当作独立算的 0.40 大
  check(Math.abs(zero.allRight - 0.6) < 0.03, `p3 真跑一格不错约 0.6，模拟得 ${zero.allRight}`);
  return answer;
}

// ---------- p4 ----------
/** k 个独立的 ±1 相加，绝对值的平均（精确）：k·C(k−1, ⌊(k−1)/2⌋)/2^(k−1)，逐步递推。 */
function meanAbs(k: number): number {
  const n = k - 1;
  const m = Math.floor(n / 2);
  let log = -n * Math.LN2;
  for (let i = 1; i <= m; i++) log += Math.log((n - m + i) / i);
  return k * Math.exp(log);
}
/** 合意的百分数。already 给出已经坐下 k 个人时「合意的减去不合意的」平均多少。 */
function satisfied(n: number, already: (k: number) => number): number {
  let good = 0;
  for (let k = 1; k < n; k++) good += (k + already(k)) / 2;
  return (100 * good) / ((n * (n - 1)) / 2);
}
function simulateParty(n: number, trials: number): number {
  const random = generator(4);
  let good = 0;
  for (let t = 0; t < trials; t++) {
    const table: number[] = [];
    for (let k = 0; k < n; k++) {
      let s = 0; // 坐第一桌时合意的减去不合意的
      for (let j = 0; j < k; j++) s += (random() < 0.5 ? 1 : -1) * table[j];
      table.push(s > 0 || (s === 0 && random() < 0.5) ? 1 : -1);
      good += (k + Math.abs(s)) / 2;
    }
  }
  return (100 * good) / trials / ((n * (n - 1)) / 2);
}
/** 题面说人数当作很大：0.798√k 对 k 连续地加，整张桌子的对数取 n²/2。 */
const largeN = (n: number): number => {
  const steps = 200000;
  let s = 0;
  for (let i = 0; i < steps; i++) s += Math.sqrt(((i + 0.5) / steps) * n) * (n / steps);
  return 50 + (100 * Math.sqrt(2 / Math.PI) * s) / 2 / ((n * n) / 2);
};
function solveP4(): [number, number] {
  for (const n of [100, 10000]) {
    const [exact, sum, big] = [satisfied(n, meanAbs), satisfied(n, (k) => Math.sqrt((2 * k) / Math.PI)), largeN(n)];
    check(exact.toFixed(1) === sum.toFixed(1) && sum.toFixed(1) === big.toFixed(1), `p4 三种算法取三位一样：${exact}、${sum}、${big}`);
  }
  check(Math.abs(simulateParty(100, 3000) - satisfied(100, meanAbs)) < 0.1, 'p4 直接模拟一致');
  return [largeN(100), largeN(10000)]; // 题面叫照很大的数近似；精确值 55.33、50.53 取三位一样
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.spin-glasses',
  notes: {
    p1: '三国一组共 20 组，每组八种分边逐个试，数出怎样分边都有不合意的组。',
    p2: '状态是（该有墨的弄错几格，该空白的弄错几格），每一步能翻的格都翻一遍，把一切先后次序走到底，看终点；D、E 没说死的地方全部试过。五种开头又在 20 张随机的 20×20 原图上照键真跑，终点一样；B 只留邻居的键，一格也不动。',
    p3: '信号和噪声的方差按题面的键逐项相加，分布函数用数值积分；每格听错的机会再用 100 格、10 张图直接模拟核对。',
    p4: '第 k + 1 位客人的平均多出由二项分布精确算，逐位相加；和 √(2k/π) 逐位相加、连续近似取三位都一样，100 人的再直接模拟。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: solveP1() },
      p2: { type: 'choice', value: solveP2() },
      p3: { type: 'tuple', value: solveP3() },
      p4: { type: 'tuple', value: solveP4() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
