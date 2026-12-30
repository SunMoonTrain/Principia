// 独立验算 math.number-theory.partial-summation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.number-theory.partial-summation.ts
//
// p1 主项直接代入；真数用逐对求最大公因数，数分母 2 到 1000 的既约真分数，顺带核「不超过 1/2 的有 152096 个」。
// p2 一天一天、一只一只地数铃声；再用 19 次除法的办法算一遍。
// p3 C、D 由条件推得出（两个前缀和相减）；A、B、E 各找一个满足同一条件的函数，让结论不成立。
//    数值上把 τ 筛到二百万，看条件里的常数有界、改造过的函数仍然有界、五个结论各自成不成立。
// p4 反解 6/π² = k/250；第（2）问 k 从 1 到 250 逐个试。
//
// 另外核讲解、例题（checkLesson）和解答、难题、思考题（checkOtherNumbers）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const GAMMA = 0.5772156649015329;

/** p1：[主项四舍五入, 真的个数]。 */
function goodwyn(limit: number): [number, number] {
  let total = 0;
  let upToHalf = 0;
  for (let q = 2; q <= limit; q++)
    for (let p = 1; p < q; p++)
      if (gcd(p, q) === 1) {
        total++;
        if (2 * p <= q) upToHalf++;
      }
  check(upToHalf === 152096, 'p1：不超过 1/2 的个数');
  return [Math.round((3 / Math.PI ** 2) * limit ** 2), total];
}

/** p2：两种数法。 */
function rings(days: number): number {
  let byDay = 0;
  for (let day = 1; day <= days; day++) for (let k = 1; k <= days; k++) if (day % k === 0) byDay++;
  const root = Math.floor(Math.sqrt(days));
  check(root === 19, 'p2：19 次除法');
  let half = 0;
  for (let k = 1; k <= root; k++) half += Math.floor(days / k);
  check(2 * half - root * root === byDay, 'p2：两种数法不一样');
  return byDay;
}

/** τ(1), …, τ(limit)，下标从 0 起，第 0 个是 0。 */
function tauTable(limit: number): Float64Array {
  const t = new Float64Array(limit + 1);
  for (let d = 1; d <= limit; d++) for (let n = d; n <= limit; n += d) t[n]++;
  return t;
}
const main = (x: number): number => x * Math.log(x) + (2 * GAMMA - 1) * x;
/** max |Σf(n) − 主项|/√x，x 取整数。 */
function worst(f: Float64Array): number {
  let s = 0;
  let w = 0;
  for (let n = 1; n < f.length; n++) {
    s += f[n] as number;
    w = Math.max(w, Math.abs(s - main(n)) / Math.sqrt(n));
  }
  return w;
}
/** 从 x 到 x + h 的整数上的平均值。 */
function average(f: Float64Array, x: number, h: number): number {
  let s = 0;
  let c = 0;
  for (let n = x; n <= x + h; n++) {
    s += f[n] as number;
    c++;
  }
  return s / c;
}
/** p3：条件推得出的选项。 */
function derivable(): number[] {
  const limit = 2_000_000;
  const tau = tauTable(limit);
  check(worst(tau) < 1.1, 'p3：题面的条件');
  // 改造：在很稀的几处 x = 10^2、10^4、10^6，从 x 起的 x^0.4 个数上各加 x^0.1，总共多出约 √x
  const bumped = tau.slice();
  for (const x of [1e2, 1e4, 1e6]) for (let n = x; n <= x + x ** 0.4; n++) bumped[n] = (bumped[n] as number) + x ** 0.1;
  check(worst(bumped) < 3, 'p3：改造以后条件仍然成立');
  const out: number[] = [];
  // A：素数处永远是 2。B：τ(n)/ln n 沿前若干个素数的乘积无界增大。
  let last = 0;
  for (let n = limit; n > limit - 100; n--) last = Math.max(last, tau[n] === 2 ? 1 : 0);
  check(last === 1, 'p3：两百万附近有素数');
  const ratios: number[] = [];
  let primorial = 1;
  let count = 1;
  for (const p of [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]) {
    primorial *= p;
    count *= 2;
    ratios.push(count / Math.log(primorial));
  }
  check(ratios.slice(2).every((r, i) => r > (ratios[i + 1] as number)) && (ratios.at(-1) as number) > 100, 'p3：B 不成立');
  // C：f(n) = S(n) − S(n − 1) = O(ln n) + O(√n)。D：√x·ln x + O(√x) 除以 √x·ln x。
  let c = 0;
  for (let n = 1; n <= limit; n++) c = Math.max(c, (bumped[n] as number) / Math.sqrt(n));
  check(c < 4, 'p3：C');
  out.push(3);
  // 差不超过 (2·上界 + 主项里的常数)/ln x，趋于 0；这里只看 x = 10^6 时两个函数都落在这个界里。
  for (const f of [tau, bumped])
    check(Math.abs(average(f, 1e6, 1e3) / Math.log(1e6) - 1) < (2 * worst(f) + 1) / Math.log(1e6), 'p3：D');
  out.push(4);
  // E：改造过的函数在 x = 10^(2^k) 处的平均值是 ln x + x^0.1 上下，和 ln x 的比趋于无穷。
  const gap = average(bumped, 1e6, 1e6 ** 0.4) - average(tau, 1e6, 1e6 ** 0.4);
  check(Math.abs(gap - 1e6 ** 0.1) < 1e-9, 'p3：E');
  return out;
}

/** p4：[由 154 对算出的 π（两位小数）, 离真的最近的对数]。 */
function chartres(): [number, number] {
  const piFrom = (k: number): number => Math.sqrt((6 * 250) / k);
  let best = 1;
  for (let k = 1; k <= 250; k++) if (Math.abs(piFrom(k) - Math.PI) < Math.abs(piFrom(best) - Math.PI)) best = k;
  // 比例趋于 6/π²：N = 2000 时真数一遍
  let coprime = 0;
  for (let a = 1; a <= 2000; a++) for (let b = 1; b <= 2000; b++) if (gcd(a, b) === 1) coprime++;
  check(Math.abs(coprime / 4e6 - 6 / Math.PI ** 2) < 1e-3, 'p4：比例的极限');
  check(piFrom(154).toFixed(2) === '3.12', 'p4：两位小数');
  check([151, 152, 153].map((k) => piFrom(k).toFixed(4)).join() === '3.1518,3.1414,3.1311', 'p4：挨着的三个');
  return [piFrom(154), best];
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

const near = (a: number, b: number, eps: number, what: string): void => check(Math.abs(a - b) <= eps, `${what}：${a}，不是 ${b}`);
const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1);
const add = (a: number[]): number => a.reduce((s, x) => s + x, 0);

/** 逐个减 φ(d) 得 φ；逐个减 μ(d) 得 μ。用的是「对因数求和」那两条，不用乘积公式。 */
function phiAndMu(limit: number): [Float64Array, Int32Array] {
  const phi = new Float64Array(limit + 1);
  const mu = new Int32Array(limit + 1);
  mu[1] = 1;
  for (let n = 0; n <= limit; n++) phi[n] = n;
  for (let d = 1; d <= limit; d++)
    for (let n = 2 * d; n <= limit; n += d) {
      phi[n] = (phi[n] as number) - (phi[d] as number);
      mu[n] = (mu[n] as number) - (mu[d] as number);
    }
  return [phi, mu];
}

function checkLesson(): void {
  const million = 1e6;
  const tau = tauTable(million);
  const total = add([...tau.subarray(1, 101)]);
  check(add([...tau.subarray(1, 21)]) === 66 && total === add(range(100).map((d) => Math.floor(100 / d))), '20 以内的总和');
  // 一百万以内
  let sum = 0;
  let weighted = 0;
  let below14 = 0;
  let atMost8 = 0;
  let many = 0;
  let manySum = 0;
  let largest = 0;
  const count = new Map<number, number>();
  for (let n = 1; n <= million; n++) {
    const t = tau[n] as number;
    sum += t;
    weighted += t / n;
    count.set(t, (count.get(t) ?? 0) + 1);
    if (t < 14) below14++;
    if (t <= 8) atMost8++;
    if (t >= 32) {
      many++;
      manySum += t;
    }
    largest = Math.max(largest, t);
  }
  check((sum / million).toFixed(4) === '13.9700' && (Math.log(million) + 2 * GAMMA - 1).toFixed(4) === '13.9699', '例 1：平均');
  check((below14 / million).toFixed(3) === '0.657' && (atMost8 / million).toFixed(3) === '0.557', '例 1：低于平均的');
  let seen = 0;
  const median = [...count.keys()].sort((a, b) => a - b).find((t) => (seen += count.get(t) as number) > million / 2);
  check(median === 8, '例 1：中位数');
  check((many / million).toFixed(3) === '0.114' && (manySum / sum).toFixed(3) === '0.383', '例 1：不少于 32 个的');
  near((million - below14 - many) / (million - many), 0.25, 0.02, '例 1：剩下的数里不少于 14 个的');
  // 240 个因数是最多的，可是这样的数有五个，720720 是其中最小的
  const champions = range(million).filter((n) => tau[n] === largest);
  check(largest === 240 && champions.join() === '720720,831600,942480,982800,997920', '例 1：因数最多的');
  // 惠更斯的表
  const age = [3, 11, 21, 31, 41, 51, 61, 71, 81];
  const died = [36, 24, 15, 9, 6, 4, 3, 2, 1];
  const cumulative = died.map((_, i) => add(died.slice(0, i + 1)));
  check(cumulative.join() === '36,60,75,84,90,94,97,99,100', '累计死去的人数');
  const byPerson = add(age.map((a, i) => a * (died[i] as number)));
  const deducted = add(age.slice(1).map((a, i) => (a - (age[i] as number)) * (cumulative[i] as number)));
  check(byPerson === 1822 && deducted === 6278 && 8100 - deducted === byPerson, '两种加法');
  // 同一封信里 26 岁的一行：还活着的 25 人，平均还能活 19 年零 4 个月（审查报告建议换成这一行）
  const left = [9, 6, 4, 3, 2, 1];
  const years = add(left.map((d, i) => d * (5 + 10 * i)));
  const gone = left.map((_, i) => add(left.slice(0, i + 1)));
  check(gone.join() === '9,15,19,22,24,25' && years === 485 && 25 * 55 - 10 * add(gone.slice(0, 5)) === years, '26 岁的一行');
  // 倒数之和、对数之和，x 也取整数右边一点和左边一点
  let h = 0;
  let logs = 0;
  for (let n = 1; n <= 20000; n++) {
    h += 1 / n;
    logs += Math.log(n);
    for (const x of [n, n + 0.5, n + 0.999999]) {
      check(Math.abs(h - Math.log(x) - GAMMA) <= 1 / x, '倒数之和的误差');
      if (x >= 2) check(Math.abs(logs - x * Math.log(x) + x) <= (1 + 1 / Math.LN2) * Math.log(x), '对数之和的误差');
    }
    if (n === 100) check(logs.toFixed(2) === '363.74' && (100 * Math.log(100) - 100).toFixed(2) === '360.52', 'ln(100!)');
  }
  check(main(20).toFixed(1) === '63.0', 'x = 20 时的公式');
  const guess = Math.log(million) ** 2 / 2 + 2 * GAMMA * Math.log(million);
  check(guess.toFixed(2) === '111.38' && weighted.toFixed(2) === '111.86', '加权的和');
  // 狄利克雷判别法：周期 4 的正负号，累计至多 2
  const signs = [1, 1, -1, -1];
  let s = 0;
  const partial = range(400000).map((n) => (s += (signs[(n - 1) % 4] as number) / n));
  const limit = Math.PI / 4 + Math.LN2 / 2;
  partial.slice(0, 1000).forEach((p, i) => check(Math.abs(limit - p) <= (2 * 2) / (i + 2), '判别法的误差'));
  near(partial.at(-1) as number, limit, 1e-5, '两正两负的级数');
  // 一般的双曲线法：f = μ、g = id，u、v 随便分
  const [phi, mu] = phiAndMu(2000);
  const F = (t: number): number => add([...mu.subarray(1, Math.floor(t) + 1)]);
  const G = (t: number): number => (Math.floor(t) * (Math.floor(t) + 1)) / 2;
  for (const x of [1, 2, 7.5, 100, 1999.3])
    for (const u of [0.5, 1, Math.sqrt(x), 3.7, x, 2 * x]) {
      const v = x / u;
      const left = add([...phi.subarray(1, Math.floor(x) + 1)]);
      const one = add(range(Math.floor(u)).map((a) => (a > 2000 ? 0 : (mu[a] ?? 0) * G(x / a))));
      const two = add(range(Math.floor(v)).map((b) => b * F(x / b)));
      check(left === one + two - F(u) * G(v), `双曲线法：x = ${x}，u = ${u}`);
    }
  // 既约分数，μ(d)/d²
  check(add([...phi.subarray(2, 100)]) === 3003 && Math.round((3 / Math.PI ** 2) * 99 ** 2) === 2979, '阿罗的名单');
  let inverse = 0;
  let phiSum = 0;
  for (let n = 1; n <= 2000; n++) {
    inverse += (mu[n] as number) / n ** 2;
    phiSum += phi[n] as number;
    for (const x of [n, n + 0.999999]) {
      check(Math.abs(inverse - 6 / Math.PI ** 2) <= 2 / x, 'μ(d)/d² 的尾巴');
      if (x >= 2) check(Math.abs(phiSum - (3 / Math.PI ** 2) * x * x) <= 2 * x * Math.log(x), 'φ 的总和');
    }
  }
  // 例 2
  const small = (n: number): number => range(n).filter((k) => 2 * (n % k) < k).length;
  check(small(100) === 66 && small(million) === 613772 && (2 - 2 * Math.LN2).toFixed(4) === '0.6137', '例 2');
}

// ---------------------------------------------------------------------------
// 解答、难题、思考题
// ---------------------------------------------------------------------------

function checkOtherNumbers(): void {
  const million = 1e6;
  // p2：一年只响一回的闹钟，365 只里有 183 只
  check(add(range(19).map((k) => Math.floor(365 / k))) === 1288, 'p2：19 个商');
  check(range(365).filter((k) => Math.floor(365 / k) === 1).length === 183, 'p2：只响一回的');
  // p5
  const [, mu] = phiAndMu(million);
  let plus = 0;
  let minus = 0;
  let m = 0;
  let worstM = 0;
  for (let n = 1; n <= million; n++) {
    if (mu[n] === 1) plus++;
    if (mu[n] === -1) minus++;
    m += (mu[n] as number) / n;
    worstM = Math.max(worstM, Math.abs(m));
  }
  check(plus === 304069 && minus === 303857 && worstM === 1, 'p5');
  // p6
  const remainders = (n: number, from = 1): number => {
    let r = 0;
    for (let k = from; k <= n; k++) r += n % k;
    return r;
  };
  check(remainders(10) === 13 && remainders(20) === 61 && remainders(20, 11) === 45, 'p6：10 和 20');
  const c = 1 - Math.PI ** 2 / 12;
  near(remainders(million) / million ** 2, c, 2e-6, 'p6：极限');
  near(remainders(million, million / 2 + 1) / million ** 2, 1 / 8, 1e-5, 'p6：大的一半');
  near(1 / 16 / (1 / 4 - c), 0.862, 5e-4, 'p6：占了几成');
  // p7：Δ 在整数处的值
  const tau = tauTable(1e7);
  let s = 0;
  let squares = 0;
  let largest = 0;
  const rows: string[] = [];
  const at = new Map<number, number>();
  for (let x = 1; x <= 1e7; x++) {
    s += tau[x] as number;
    const delta = s - main(x);
    squares += delta * delta;
    largest = Math.max(largest, Math.abs(delta));
    if ([999997, 1000000, 1000008].includes(x)) at.set(x, delta);
    if ([1e4, 1e5, 1e6, 1e7].includes(x)) rows.push(`${Math.sqrt(squares / x).toFixed(1)}/${largest.toFixed(1)}`);
  }
  check([...at.values()].map((d) => d.toFixed(1)).join() === '12.0,92.1,128.4', 'p7：三个数');
  check([...at].map(([x, d]) => (Math.log(d) / Math.log(x)).toFixed(3)).join() === '0.180,0.327,0.351', 'p7：三个指数');
  check(rows.join() === '8.8/35.5,15.0/85.2,26.1/169.2,45.9/296.6', `p7：表 ${rows.join()}`);
  check((131 / 416).toFixed(4) === '0.3149' && (295 / 949).toFixed(4) === '0.3109', 'p7：纪录');
  // p8
  let first = 0;
  let second = 0;
  for (let n = 1; n <= million; n++) {
    const term = (-1) ** n / Math.sqrt(n);
    first += term;
    second += term * (1 + term);
  }
  check(first.toFixed(3) === '-0.604' && second.toFixed(1) === '13.8', 'p8：两个和');
  const b = (n: number): number => 1 / Math.sqrt(n) + (-1) ** n / n;
  check([1, 2, 3, 4].map((n) => b(n).toFixed(2)).join() === '0.00,1.21,0.24,0.75', 'p8：头几项');
  for (let n = 1; n < 1e5; n += 2) check(b(n + 1) > b(n), 'p8：奇数处往上走');
}

export const verification: Verification = {
  lesson: 'math.number-theory.partial-summation',
  notes: {
    p1: '主项代入 1000；真数逐对求最大公因数来数。',
    p2: '逐日逐只数铃声；另用 19 次除法。',
    p3: 'C、D 由两个前缀和相减推出；A、B、E 各给出满足条件的反例。',
    p4: '反解比例；对数从 1 到 250 逐个试。',
  },
  compute() {
    checkLesson();
    checkOtherNumbers();
    return {
      p1: { type: 'tuple', value: goodwyn(1000) },
      p2: { type: 'number', value: rings(365) },
      p3: { type: 'choice', value: derivable() },
      p4: { type: 'tuple', value: chartres() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
