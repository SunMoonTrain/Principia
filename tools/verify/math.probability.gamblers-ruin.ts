// 独立验算 math.probability.gamblers-ruin 的 p1–p4（简单题、中等题），另核讲解、例题、误区和难题、思考题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.gamblers-ruin.ts
//
// 不套讲解的公式（k/N、k(N−k)、(1−x^k)/(1−x^N) 只在核讲解时当被核的一方）：
//   p1 在 −3 到 12 上逐步推位置的分布，直到没停下的概率可以忽略；
//   p2 对 N ≤ 24 的全部 k 逐步推分布，五个选项逐项找反例；
//   p3 把三颗骰子的 216 种结果数一遍，按「掷一次」推筹码数的分布（包括谁也不给谁的那些次）；
//   p4 按净胜球逐球推分布，累加「打完 n 个球还没分胜负」的概率。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 一条在 0..N 上走、到 0 或 N 停下的链：逐步推分布 ----

type Stop = { win: number; mean: number; alive: number[] };
/** up(i)、down(i) 是从 i 出发加 1、减 1 的概率，余下的是不动。alive[n] 是走了 n 步还没停的概率。 */
function run(k: number, N: number, up: (i: number) => number, down: (i: number) => number, eps = 1e-15): Stop {
  let d = new Float64Array(N + 1);
  d[k] = 1;
  let win = k === N ? 1 : 0;
  let mean = 0;
  const alive: number[] = [];
  for (;;) {
    let a = 0;
    for (let i = 1; i < N; i++) a += d[i];
    alive.push(a);
    mean += a;
    if (a < eps) return { win, mean, alive };
    const e = new Float64Array(N + 1);
    for (let i = 1; i < N; i++) {
      e[i + 1] += d[i] * up(i);
      e[i - 1] += d[i] * down(i);
      e[i] += d[i] * (1 - up(i) - down(i));
    }
    win += e[N];
    e[0] = e[N] = 0;
    d = e;
  }
}
const simple = (k: number, N: number, p: number): Stop =>
  run(
    k,
    N,
    () => p,
    () => 1 - p,
  );
const near = (a: number, b: number, tol = 1e-8): boolean => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

// ---- p1 ----

function p1Value(): [number, number] {
  const d0 = new Map<number, number>([[0, 1]]);
  let d = d0;
  let win = 0;
  let mean = 0;
  for (;;) {
    let a = 0;
    for (const q of d.values()) a += q;
    mean += a;
    if (a < 1e-15) return [win, mean];
    const e = new Map<number, number>();
    for (const [x, q] of d)
      for (const s of [-1, 1]) {
        if (x + s === 12) win += q / 2;
        else if (x + s !== -3) e.set(x + s, (e.get(x + s) ?? 0) + q / 2);
      }
    d = e;
  }
}

// ---- p2 ----

const NMAX = 24;
const table = new Map<string, Stop>();
function T(k: number, N: number, p = 0.5): Stop {
  if (k === 0 || k === N) return { win: k === N ? 1 : 0, mean: 0, alive: [0] };
  const key = `${k},${N},${p}`;
  let v = table.get(key);
  if (v === undefined) table.set(key, (v = simple(k, N, p)));
  return v;
}
/** 对 0 < k < N ≤ top 逐个试，返回第一个反例和反例的个数。 */
function scan(top: number, ok: (k: number, N: number) => boolean): string | null {
  let first: string | null = null;
  let bad = 0;
  let all = 0;
  for (let N = 2; N <= top; N++)
    for (let k = 1; k < N; k++) {
      all++;
      if (!ok(k, N)) {
        bad++;
        first ??= `k=${k}、N=${N}`;
      }
    }
  return first === null ? null : `${first}，${all} 组里不成立的 ${bad} 组`;
}
const p2Options: { label: string; holds: () => string | null }[] = [
  {
    label: 'A 两个起点的概率之和是 1，p = 0.6 时也是',
    holds: () => scan(NMAX, (k, N) => near(T(k, N).win + T(N - k, N).win, 1) && near(T(k, N, 0.6).win + T(N - k, N, 0.6).win, 1)),
  },
  {
    label: 'B k、N 都变 2 倍：概率不变，平均步数 4 倍',
    holds: () => scan(NMAX / 2, (k, N) => near(T(k, N).win, T(2 * k, 2 * N).win) && near(4 * T(k, N).mean, T(2 * k, 2 * N).mean)),
  },
  { label: 'C k 不变、N 变 2 倍：平均步数 2 倍', holds: () => scan(NMAX / 2, (k, N) => near(2 * T(k, N).mean, T(k, 2 * N).mean)) },
  { label: 'D 第一步往右时停在 N 的条件概率是 r_k + 1/N', holds: () => scan(NMAX, (k, N) => near(T(k + 1, N).win, T(k, N).win + 1 / N)) },
  { label: 'E 第一步往右以后平均还要走 m_k − 1 步', holds: () => scan(NMAX, (k, N) => near(T(k + 1, N).mean, T(k, N).mean - 1)) },
];

// ---- p3 ----

function dice(): { c11: number; c14: number } {
  let c11 = 0;
  let c14 = 0;
  for (let a = 1; a <= 6; a++)
    for (let b = 1; b <= 6; b++)
      for (let c = 1; c <= 6; c++) {
        if (a + b + c === 11) c11++;
        if (a + b + c === 14) c14++;
      }
  return { c11, c14 };
}
function p3Value(): number {
  const { c11, c14 } = dice();
  // 甲、乙赢的概率各自由分布推出，不用「1 减去」：把两头对调再推一遍
  const win = (u: number, d: number): number =>
    run(
      12,
      24,
      () => u / 216,
      () => d / 216,
      1e-18,
    ).win;
  return win(c11, c14) / win(c14, c11);
}

// ---- p4 ----

function p4Value(p = 0.7): number {
  let d = [0, 1, 0]; // 净胜 −1、0、1
  let sum = 0;
  for (let n = 0; n < 3000; n++) {
    sum += d[0] + d[1] + d[2];
    d = [d[1] * (1 - p), d[0] * p + d[2] * (1 - p), d[1] * p];
  }
  return sum;
}

// ---- 讲解、例题、误区 ----

function lessonNumbers(): string[] {
  const out: string[] = [];
  const g = [1, 2].map((k) => simple(k, 3, 0.5));
  out.push(`小赌局：r = ${g.map((v) => v.win.toFixed(6)).join('、')}；m = ${g.map((v) => v.mean.toFixed(6)).join('、')}`);
  // 定理 1、2：N ≤ 14，几个 p
  let bad = 0;
  let cnt = 0;
  for (const p of [0.5, 0.49, 0.499999, 0.51, 0.05, 0.95, 18 / 37])
    for (let N = 2; N <= 14; N++)
      for (let k = 1; k < N; k++) {
        const v = T(k, N, p);
        const x = (1 - p) / p;
        cnt++;
        if (p === 0.5 ? !near(v.win, k / N) || !near(v.mean, k * (N - k)) : !near(v.win, (1 - x ** k) / (1 - x ** N), 1e-6)) bad++;
        // (1) 的界：走了 mN 步还没停的概率不超过 (1 − p^N)^m
        for (let m = 0; m * N < v.alive.length; m++) if (v.alive[m * N] > (1 - p ** N) ** m + 1e-12) bad++;
        // 第一步往右时，T 和「从 k+1 出发的步数加 1」分布相同：两边各乘 p、q 合起来应等于 alive
        const [r, l] = [T(k + 1, N, p).alive, T(k - 1, N, p).alive];
        for (let n = 1; n < Math.min(40, v.alive.length); n++)
          if (Math.abs(v.alive[n] - (p * (r[n - 1] ?? 0) + (1 - p) * (l[n - 1] ?? 0))) > 1e-12) bad++;
      }
  out.push(`定理 1、2 和 (1) 的界、第一步以后的分布：${cnt} 组，不合的 ${bad} 处`);
  out.push(`p=0.49，10→20：${T(10, 20, 0.49).win.toFixed(4)}`);
  // p 接近 0、1（p = 0、1 不在陈述里）
  out.push(`p=0.999，3→7：${T(3, 7, 0.999).win.toFixed(6)}，平均 ${T(3, 7, 0.999).mean.toFixed(4)}；p=0.001：${T(3, 7, 0.001).win.toExponential(2)}，平均 ${T(3, 7, 0.001).mean.toFixed(4)}`);
  // 不公平时的平均步数：看 m_k = (k − N r_k)/(q − p)
  {
    let b = 0;
    for (const p of [0.3, 0.49, 0.6, 18 / 37])
      for (let N = 2; N <= 14; N++) for (let k = 1; k < N; k++) if (!near(T(k, N, p).mean, (k - N * T(k, N, p).win) / (1 - 2 * p), 1e-6)) b++;
    out.push(`m_k = (k − N r_k)/(q − p)：不合的 ${b} 处`);
  }
  for (const N of [20, 110]) {
    const v = simple(10, N, 0.5);
    out.push(`例 1 N=${N}：${v.win.toFixed(6)}，平均 ${v.mean.toFixed(4)}，30 局内停 ${(1 - v.alive[30]).toFixed(4)}，中位数 ${v.alive.findIndex((a) => a <= 0.5)}`);
  }
  // 例 2：N 只逐只编号，生、死的 N² 种挑法数一遍
  for (const N of [2, 3, 4, 5, 8]) {
    const c = (k: number, want: number): number => {
      let n = 0;
      for (let b = 0; b < N; b++) for (let d = 0; d < N; d++) if (Number(b < k) - Number(d < k) === want) n++;
      return n / (N * N);
    };
    const v = Array.from({ length: N - 1 }, (_, i) =>
      run(
        i + 1,
        N,
        (j) => c(j, 1),
        (j) => c(j, -1),
      ),
    );
    out.push(`例 2 N=${N}：占满 ${v.map((s) => s.win.toFixed(5)).join('、')}；平均 ${v.map((s) => s.mean.toFixed(5)).join('、')}`);
  }
  // 误区 2：带 1023 元，输了加倍
  {
    let money = 1023;
    let bet = 1;
    let q = 1;
    let mean = 0;
    let rounds = 0;
    while (bet <= money) {
      q /= 2;
      mean += q * (money + bet - 1023); // 这一局赢，走
      money -= bet;
      bet *= 2;
      rounds++;
    }
    out.push(`误区 2：最多 ${rounds} 局，剩 ${money} 元，概率 1/${1 / q}，平均赚 ${mean + q * (money - 1023)}`);
  }
  return out;
}

// ---- 难题、思考题 ----

/** 圆桌 N 人，从 0 开始传：状态是「谁拿到过」和「菜在哪里」。返回各人最后拿到的概率和平均次数。 */
function table6(N: number): { last: number[]; mean: number } {
  const full = (1 << N) - 1;
  let d = new Map<number, number>([[1 * N + 0, 1]]);
  const last: number[] = Array(N).fill(0);
  let mean = 0;
  for (;;) {
    let a = 0;
    for (const q of d.values()) a += q;
    mean += a;
    if (a < 1e-13) return { last, mean };
    const e = new Map<number, number>();
    for (const [s, q] of d) {
      const at = s % N;
      const mask = (s - at) / N;
      for (const t of [(at + 1) % N, (at + N - 1) % N]) {
        const m = mask | (1 << t);
        if (m === full) last[t] += q / 2;
        else e.set(m * N + t, (e.get(m * N + t) ?? 0) + q / 2);
      }
    }
    d = e;
  }
}

function hardNumbers(): string[] {
  const out: string[] = [];
  const p = 18 / 37;
  for (const [k, N, bet] of [
    [10, 20, 1],
    [2, 4, 5],
    [1, 2, 10],
  ]) {
    const v = simple(k, N, p);
    out.push(`第 5 题 每局 ${bet} 元：翻倍 ${v.win.toFixed(5)}，平均 ${v.mean.toFixed(4)} 局，押出去 ${(v.mean * bet).toFixed(4)}，输掉 ${(10 - 20 * v.win).toFixed(4)}（乘 37 是 ${(37 * (10 - 20 * v.win)).toFixed(4)}）`);
  }
  for (const q of [0.3, 0.49]) {
    const r = Array.from({ length: 15 }, (_, i) => simple(i + 1, 2 * i + 2, q).win);
    out.push(`第 5 题（2）p=${q}：k=1..15 递减 ${r.every((x, i) => i === 0 || x < r[i - 1])}，最后 ${r[14].toExponential(3)}`);
  }
  for (const N of [2, 3, 4, 5, 8, 10]) {
    const v = table6(N);
    out.push(`第 6 题 N=${N}：最后拿到 ${v.last.map((x) => x.toFixed(6)).join('、')}；平均 ${v.mean.toFixed(6)}`);
  }
  {
    let q = 1;
    let s2 = 0;
    for (let n = 1; n <= 500000; n++) {
      q *= (2 * n - 1) / (2 * n);
      s2 += q * q;
    }
    out.push(`第 7 题 平面走 10^6 步平均回来 ${s2.toFixed(3)} 次；从 1 出发 N=50：先到 0 的概率 ${(1 - T(1, 50).win).toFixed(4)}，平均 ${T(1, 50).mean.toFixed(3)} 步`);
  }
  {
    // 第 8 题：上边界放到很远，看先到 0 的概率
    const ruin = (k: number, q: number): number => 1 - simple(k, 400, q).win;
    const least = (q: number, target: number): number => {
      for (let k = 1; ; k++) if (ruin(k, q) <= target) return k;
    };
    out.push(`第 8 题 p=0.55：千分之一 ${least(0.55, 1e-3)} 份，百万分之一 ${least(0.55, 1e-6)} 份；(9/11)^35 = ${((9 / 11) ** 35).toExponential(3)}，推出来 ${ruin(35, 0.55).toExponential(3)}`);
    let k = 1;
    while ((49 / 51) ** k > 1e-3) k++;
    out.push(`第 8 题 p=0.51：千分之一 ${k} 份`);
  }
  return out;
}

/** 判题：照题面填能不能判对，常见的错答会不会判对。容差抄自 problems.yaml，只用于这一项检查。 */
function judging(): string[] {
  const right = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
  const show = (name: string, a: number, abs: number, xs: [string, number][]): string =>
    `${name}：` + xs.map(([l, x]) => `${l} ${x} ${right(x, a, abs) ? '判对' : '判错'}`).join('；');
  const [r, m] = p1Value();
  return [
    show('p1 概率', r, 1e-9, [
      ['对', 0.2],
      ['另一头', 0.8],
      ['3/12', 0.25],
    ]),
    show('p1 步数', m, 1e-9, [
      ['对', 36],
      ['拿 k=3、N=12', 27],
    ]),
    show('p3', p3Value(), 0.5, [
      ['取整', 1157],
      ['截尾', 1156],
      ['差 1', 1158],
      ['只乘 11 次', Math.round(1.8 ** 11)],
      ['1.8', 1.8],
    ]),
    show('p4', p4Value(), 0.005, [
      ['两位小数', 3.45],
      ['照定理 1', 4],
      ['只算轮数', 1.72],
      ['一位小数', 3.4],
    ]),
  ];
}

export const verification: Verification = {
  lesson: 'math.probability.gamblers-ruin',
  notes: {
    p1: '在 −3 到 12 上逐步推位置的分布，累加停在 12 的概率和没停下的概率，推到没停下的不到 1e-15。',
    p2: '0 < k < N ≤ 24（B、C 是 N ≤ 12，再和 2N 比）逐步推分布：B、D 没有反例；A 在每一组都不成立；C 在每一组都不成立；E 只在 N = 2k 时成立，k = 1、N = 3 就是反例。',
    p3: '216 种结果里 11 点 27 种、14 点 15 种，按掷一次推筹码数的分布（含谁也不给谁的 174 种），甲、乙赢的概率各推一遍再相除。',
    p4: '净胜 −1、0、1 上逐球推分布，累加还没分胜负的概率（3000 项）。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1Value() },
      p2: { type: 'choice', value: p2Options.flatMap((o, i) => (o.holds() === null ? [i + 1] : [])) },
      p3: { type: 'number', value: p3Value() },
      p4: { type: 'number', value: p4Value() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 ${p1Value().join('、')}`);
  for (const o of p2Options) {
    const c = o.holds();
    console.log(`p2 ${o.label}：${c === null ? '没有反例' : '反例 ' + c}`);
  }
  const { c11, c14 } = dice();
  console.log(`p3 11 点 ${c11} 种，14 点 ${c14} 种，比 ${p3Value()}`);
  console.log(`p4 ${p4Value()}`);
  for (const l of [...lessonNumbers(), ...hardNumbers(), ...judging()]) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
